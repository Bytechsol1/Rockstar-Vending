# Rockstar Vending

A responsive Next.js vending-machine catalogue for Rockstar Vending. The business sells machines that dispense vape pods, nicotine pouches, and pod refills. The latest user correction supersedes the earlier support-only interpretation.

## Run locally

Use Node.js 22 or later and npm.

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:4317. On this workstation, the project includes an ignored portable Node runtime. You can use:

```powershell
.\start-local.ps1
```

The script runs the server in the current terminal. Use Ctrl+C to stop it.

## Build and checks

```powershell
npm run build
npm run start
npm run lint
npm run typecheck
npm run test:unit
npm test
```

Playwright uses a fresh, isolated Microsoft Edge session. If Edge is unavailable, change the channel in playwright.config.ts or install Playwright Chromium and omit the channel. Restricted Windows runners may require permission for local ports, browser launch, or esbuild's directory reads.

## Included

- Home, Machines, Accessories, ten equipment detail pages, About, Contact, FAQ, customer support, Privacy, and Terms.
- A four-column machine collection, split hero, setup timeline, equipment features, coil guide, accessory spotlight, two-column FAQ, and detailed footer based on the supplied VTM reference.
- Existing Rockstar logo and black/gold interface colours; actual manufacturer equipment photographs from the requested source.
- Mobile navigation with native dialog focus trapping and scroll locking.
- Equipment-type filters, search, alphabetical sorting, image galleries, and model-specific enquiry links. No machine prices are displayed.
- Machine enquiries prepare a message for the existing @rockstarvending Instagram profile. Copying does not send a message; the visitor explicitly sends it on Instagram.
- Support form with client/server validation, machine-ID links, issue preselection, optional image attachment, rate limiting, and duplicate-delivery protection.
- QR-ready URL format: /support?machine=YOUR_ACTUAL_MACHINE_ID.
- Metadata, social image, sitemap, robots, custom 404, security headers, reduced motion, keyboard support.
- Hardware catalogue and enquiry flow. No online checkout, fabricated stock/shipping promises, copied reviews, or advertising pixels.
- The legacy placement endpoint /api/inquiries returns HTTP 410; /machines and /accessories are active catalogues.

## Configure support delivery

Copy .env.example to .env.local. Never commit secrets.

Choose either an approved HTTPS SUPPORT_WEBHOOK_URL or Resend with RESEND_API_KEY, MAIL_FROM, and SUPPORT_EMAIL. Production also requires UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. SITE_ORIGIN must exactly match the public HTTPS origin.

The receiving webhook must durably accept requests and deduplicate Idempotency-Key (the support reference). Only a successful HTTP response produces a delivery confirmation. See [support integration](docs/support-integration.md).

Without delivery configuration, the form shows a clear unavailable message and never reports a successful submission. No real messages were sent while developing or testing.

## Content and brand

Edit src/config/business.ts for business details. Equipment records, machine FAQs, and coil sizes live in src/data/machines.ts. Support guidance lives in src/data/content.ts.

Machine asset provenance is recorded in [machine asset sources](docs/machine-asset-sources.json). Source model specifications are manufacturer reference facts, not assertions about Rockstar stock, warranties, or distribution agreements. Confirm equipment availability and publication rights before a public launch.

The logo image is an AI-assisted extraction/reconstruction from the supplied screenshot, not an authenticated original master file. Replace it with the original logo before publishing. Details and the exact prompt are in [asset manifest](docs/asset-manifest.json) and [brand assets](docs/brand-assets.md).

Unused earlier snack-vending concept images are kept outside the public directory in docs/archive/unused-concepts. They are not served by the site.

## Deployment

No deployment has been performed. See [deployment instructions](docs/deployment.md) and [launch requirements](docs/launch-requirements.md). Keep NEXT_PUBLIC_SITE_INDEXABLE=false until approved.

See [QA report](docs/qa-report.md) for actual verification results and screenshots.
