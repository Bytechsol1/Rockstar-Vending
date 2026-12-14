# Support integration

The only active submission endpoint is POST /api/support. It accepts application/json or multipart/form-data with a JSON payload field and optional photo field.

The payload contains a UUID requestId, startedAt timestamp, empty website honeypot, optional Turnstile token, browser timezone, and data matching src/lib/schemas.ts. Machine identifiers are untrusted text, limited to 80 permitted characters. A QR URL only prepopulates the form; it does not prove machine ownership or identity.

## Delivery options

1. HTTPS webhook: set SUPPORT_WEBHOOK_URL and optionally WEBHOOK_BEARER_TOKEN.
2. Resend: configure a verified MAIL_FROM, approved SUPPORT_EMAIL, and RESEND_API_KEY.

The delivered record has reference, type (support), createdAt, status (New), data, timezone, and optional attachment. Attachments have a generic filename and base64 WebP content. No attachment is written to a public folder.

The webhook must persist the record before returning 2xx and must deduplicate the Idempotency-Key header. The stable reference and creation time are reused after delivery timeouts. A changed payload cannot reuse an existing attempt reference. Resend receives the same stable idempotency header.

## Limits and security

- Exact Origin match; set SITE_ORIGIN explicitly in production.
- 5 MB bounded request parsing; one optional photo up to 4 MB.
- JPEG, PNG, and WebP only, decoded from actual bytes, at most 20 million input pixels.
- Image re-encoding strips metadata and limits dimensions to 1600 × 1600.
- No SVG, PDF, animated image, identity-document, or card-detail upload flow.
- Server validation rejects long card-number patterns in descriptions.
- Rate limit: five attempts per hashed IP in ten minutes.
- Shared Redis required in production; local memory is for development/testing only.
- Duplicate receipts and attempts expire after 24 hours.
- No form bodies or credentials are logged by application code.
- No advertising/analytics integration or campaign attribution.

Deploy behind a trusted proxy that overwrites x-forwarded-for. Configure Redis access to the minimum required scope and set provider retention/access policies. The app stores no customer account or public support ticket history.

## Responses

200 = provider accepted delivery; 400/422 = invalid request; 403 = origin mismatch; 409 = duplicate in progress or changed payload; 413 = oversized; 415 = unsupported format; 429 = rate limited; 503 = delivery unavailable/unconfirmed.

A successful response is acceptance for delivery, not proof that a human read or resolved the issue. No refund is promised.

## Verify with the real recipient before launch

Use an approved test message, verify the reference reaches the actual support workflow, retry to verify deduplication, and confirm provider retention. Current automated tests mock delivery and do not verify a real inbox or webhook.
