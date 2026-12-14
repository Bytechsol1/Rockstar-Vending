import { createHash } from "node:crypto";
import sharp from "sharp";
import { NextResponse } from "next/server";
import { businessConfig } from "@/config/business";
import { envelopeSchema, supportSchema } from "@/lib/schemas";
import { deliver, deliveryConfigured, newReference, type Attachment } from "./delivery";
import { get, put, rateLimit, remove } from "./store";

const MAX_BYTES = 5 * 1024 * 1024;
const json = (body: object, status = 200, extra: Record<string, string> = {}) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...extra } });
async function readBounded(request: Request) {
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES) throw new Error("size");
  const reader = request.body?.getReader(); if (!reader) throw new Error("body");
  const parts: Uint8Array[] = []; let size = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > MAX_BYTES) { await reader.cancel(); throw new Error("size"); } parts.push(value); }
  return Buffer.concat(parts);
}
export async function sanitizePhoto(file: File): Promise<Attachment> {
  if (file.size > 4 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Use a JPG, PNG, or WebP image smaller than 4 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const image = sharp(data, { limitInputPixels: 20000000, animated: false });
  const metadata = await image.metadata();
  if (!["jpeg", "png", "webp"].includes(metadata.format || "") || (metadata.pages || 1) > 1) throw new Error("Use a single JPG, PNG, or WebP image.");
  // Re-encode actual image bytes, strip metadata and names, bound dimensions. Never store uploads publicly.
  const output = await image.rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  return { filename: "attachment.webp", content: output.toString("base64"), contentType: "image/webp" };
}
export async function handleSubmission(request: Request) {
  // Compare with the configured public origin; Next may normalize an internal request URL to localhost.
  const expectedOrigin = new URL(process.env.SITE_ORIGIN || businessConfig.websiteUrl).origin;
  if (request.headers.get("origin") !== expectedOrigin) return json({ error: "This request could not be verified. Please reload the page." }, 403);
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json") && !contentType.includes("multipart/form-data")) return json({ error: "Unsupported request format." }, 415);
  let input: unknown; let photo: File | undefined;
  try {
    const bytes = await readBounded(request);
    if (contentType.includes("multipart/form-data")) {
      const data = await new Response(bytes, { headers: { "Content-Type": contentType } }).formData();
      input = JSON.parse(String(data.get("payload")));
      const attachment = data.get("photo"); if (attachment instanceof File && attachment.size) photo = attachment;
    } else input = JSON.parse(bytes.toString("utf8"));
  } catch (error) { return json({ error: error instanceof Error && error.message === "size" ? "Your attachment is too large. Use an image under 4 MB." : "Please check the form and try again." }, error instanceof Error && error.message === "size" ? 413 : 400); }
  const envelope = envelopeSchema.safeParse(input);
  if (!envelope.success) return json({ error: "Please reload the form and try again." }, 400);
  const { data, requestId, startedAt, website, turnstileToken, timezone } = envelope.data;
  if (website || Date.now() - startedAt < 1500 || Date.now() - startedAt > 24 * 60 * 60 * 1000) return json({ error: "Please reload the form and try again." }, 400);
  const validated = supportSchema.safeParse(data);
  if (!validated.success) return json({ error: "Please check the highlighted fields.", fields: validated.error.flatten().fieldErrors }, 422);
  if (!deliveryConfigured()) return json({ error: "Online requests are temporarily unavailable. Please contact Rockstar Vending on Instagram, or use the contact details displayed on your machine. Your request has not been sent." }, 503);
  let lockKey = "";
  try {
    // Hosting must overwrite x-forwarded-for; never deploy this app behind an untrusted forwarding proxy.
    const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
    const ipHash = createHash("sha256").update(ip).digest("hex");
    const key = `rv:support:${requestId}`;
    const fingerprint = createHash("sha256").update(JSON.stringify(validated.data)).update(photo ? Buffer.from(await photo.arrayBuffer()) : "").digest("hex");
    const previous = await get(key);
    if (previous) { const receipt = JSON.parse(previous); if (receipt.fingerprint !== fingerprint) return json({ error: "The form changed. Please try again." }, 409); return json({ ok: true, reference: receipt.reference }); }
    if (!await rateLimit(`rv:rate:${ipHash}`)) return json({ error: "Too many requests. Please wait a few minutes and try again." }, 429, { "Retry-After": "600" });
    if (process.env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) return json({ error: "Please complete the spam protection check." }, 400);
      const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: turnstileToken, remoteip: ip }), signal: AbortSignal.timeout(8000) });
      const result = await response.json(); if (!result.success || result.hostname !== new URL(expectedOrigin).hostname) return json({ error: "The spam protection check expired. Please try again." }, 400);
    }
    lockKey = `${key}:lock`;
    if (!await put(lockKey, "pending", 30, true)) { lockKey = ""; return json({ error: "This request is being processed. Please wait before trying again." }, 409); }
    let attachment: Attachment | undefined;
    if (photo) { try { attachment = await sanitizePhoto(photo); } catch { return json({ error: "Please use a valid JPG, PNG, or WebP photo under 4 MB. Do not attach payment card details." }, 422); } }
    // Stable reference makes retries safe at the receiving webhook or email provider, even after a timeout.
    const referenceKey = `${key}:reference`;
    const stored = await get(referenceKey);
    const attempt = stored ? JSON.parse(stored) : { reference: newReference(), fingerprint, createdAt: new Date().toISOString() };
    if (attempt.fingerprint !== fingerprint) return json({ error: "The form changed. Please try again with a new request." }, 409);
    if (!stored) await put(referenceKey, JSON.stringify(attempt), 86400);
    const reference = attempt.reference as string;
    await deliver({ reference, type: "support", createdAt: attempt.createdAt, status: "New", data: validated.data, timezone, attachment });
    await put(key, JSON.stringify({ reference, fingerprint }), 86400);
    return json({ ok: true, reference });
  } catch { return json({ error: "We couldn’t confirm delivery. Please keep your details and try again, or contact Rockstar Vending directly. No submission confirmation has been issued." }, 503); }
  finally { if (lockKey) { try { await remove(lockKey); } catch { /* Lock expires automatically. No customer data is logged. */ } } }
}
