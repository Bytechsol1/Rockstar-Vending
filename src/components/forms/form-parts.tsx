"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { businessConfig } from "@/config/business";
export function Field({ id, label, error, hint, full, children }: { id: string; label: string; error?: string; hint?: string; full?: boolean; children: React.ReactNode }) { return <div className={`field ${full ? "full" : ""}`}><label htmlFor={id}>{label}</label>{children}{hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}{error && <p role="alert" id={`${id}-error`} className="field-error">{error}</p>}</div>; }
export function UnavailableNotice({ configured }: { configured: boolean }) { return !configured ? <div className="form-alert" role="status">Online requests are temporarily unavailable. Please <a href={businessConfig.instagram} target="_blank" rel="noopener noreferrer">contact @rockstarvending on Instagram</a>, or use the contact details on your machine. This form will not report a request as sent until delivery is available.</div> : null; }
export function Success({ reference }: { reference: string }) { const heading = useRef<HTMLHeadingElement>(null); useEffect(() => { heading.current?.focus(); }, []); return <div className="form-success" role="status"><CheckCircle2 size={38} /><h2 ref={heading} tabIndex={-1}>Your request is in.</h2><p>Your support request has been accepted for delivery. Keep this reference for your records. A refund is subject to review and is not guaranteed.</p><span className="label">YOUR REFERENCE</span><code className="reference">{reference}</code><Link href="/" className="text-link">Back to Rockstar Vending</Link></div>; }
type TurnstileAPI = { render: (element: HTMLElement, options: Record<string, unknown>) => string; remove: (id: string) => void; reset: (id: string) => void };
declare global { interface Window { turnstile?: TurnstileAPI } }
export function SpamProtection({ onToken, resetKey }: { onToken: (token: string) => void; resetKey: number }) {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const node = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const callback = useRef(onToken);
  useEffect(() => { callback.current = onToken; }, [onToken]);
  function render() { if (key && node.current && window.turnstile && !widget.current) widget.current = window.turnstile.render(node.current, { sitekey: key, theme: "light", callback: (token: string) => callback.current(token), "expired-callback": () => callback.current(""), "error-callback": () => callback.current("") }); }
  useEffect(() => { if (widget.current) window.turnstile?.reset(widget.current); }, [resetKey]);
  useEffect(() => () => { if (widget.current) window.turnstile?.remove(widget.current); }, []);
  if (!key) return null;
  return <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={render} /><div ref={node} className="field full" aria-label="Spam protection" /></>;
}
export function useSubmission() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const began = useRef(0);
  const attempt = useRef({ fingerprint: "", requestId: "" });
  const inFlight = useRef(false);
  useEffect(() => { began.current = Date.now(); }, []);
  async function submit(data: unknown, website: string, photo?: File) {
    if (inFlight.current) return;
    inFlight.current = true; setPending(true); setError("");
    try {
      const fingerprint = JSON.stringify(data) + (photo ? `${photo.name}:${photo.size}:${photo.lastModified}` : "");
      if (fingerprint !== attempt.current.fingerprint) attempt.current = { fingerprint, requestId: crypto.randomUUID() };
      const payload = { data, website, startedAt: began.current, requestId: attempt.current.requestId, turnstileToken: token, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone };
      const body = new FormData(); body.set("payload", JSON.stringify(payload)); if (photo) body.set("photo", photo);
      const response = await fetch("/api/support", { method: "POST", body, signal: AbortSignal.timeout(25000) });
      const result = await response.json();
      if (!response.ok || !result.ok || typeof result.reference !== "string") { setError(result.error || "We couldn’t confirm delivery. Please try again."); return result.fields as Record<string, string[]> | undefined; }
      setReference(result.reference);
    } catch { setError("We couldn’t confirm delivery. Please keep your details and try again, or contact Rockstar Vending directly."); }
    finally { inFlight.current = false; setPending(false); setToken(""); setResetKey(value => value + 1); }
  }
  return { pending, error, reference, submit, setToken, resetKey };
}
export function PhotoField({ onChange }: { onChange: (file?: File) => void }) {
  const [error, setError] = useState("");
  return <Field id="photo" label="Photo (optional)" full hint="JPG, PNG, or WebP, up to 4 MB. Remove payment card details, faces, and other private information before attaching." error={error}><input id="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby={`photo-hint${error ? " photo-error" : ""}`} aria-invalid={Boolean(error)} onChange={event => { const file = event.target.files?.[0]; if (file && (file.size > 4 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type))) { setError("Choose a JPG, PNG, or WebP under 4 MB."); event.target.value = ""; onChange(undefined); } else { setError(""); onChange(file); } }} /></Field>;
}
