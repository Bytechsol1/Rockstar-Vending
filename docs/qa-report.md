# Verification report

Verification history for Rockstar Vending. The current site is a machine catalogue; earlier support-only entries below are historical. No deployment was performed.

## Enhanced equipment imagery — 15 December 2026

Used built-in imagegen referenced-image edits to enhance the Tin Lifter installation photo and all five setup-step graphics. The shared coil guide now uses yellow annotation circles and labels in both Coil Sizing and Choose Your Configuration. Transparent cutouts remain transparent. Original source assets are retained; edited WebP files are stored under `public/images/machines/enhanced/`. Four former 600px-wide step images are now 1402px wide, the coil graphic is 1254px square, and the pouch installation photo is 1832px wide. These assets use quality 95 responsive image delivery.

Full ESLint, standalone TypeScript checking, and the production build (27 pages) passed. Browser checks at 1440px, 768px, and 390px on a 2x display verified all 21 image instances loaded from the enhanced paths with quality 95, the shared coil source matched, no horizontal overflow occurred, and no page errors were reported. The first capture reached the desktop review but timed out during a later navigation while the build was running; the completed capture waits for each target image to decode and passed all three sizes. Desktop and mobile screenshots were visually inspected for legible yellow labels, sharp detail, and clean transparency.

[Prompts and saved asset paths](equipment-image-enhancements.json), [browser results](equipment-image-browser-check.json), [all five steps](screenshots/enhanced-steps-1440.png), [yellow coil guide](screenshots/enhanced-coils-1440.png), and [pouch installation](screenshots/enhanced-pouches-1440.png). Local preview: http://127.0.0.1:4317.

## Consistent typography hierarchy — 15 December 2026

The hero now reaches 50px at semibold weight 600; the collection heading is 40px. Landing-page section and product headings use Manrope consistently, with smaller subsection titles and responsive sizes. Key descriptions use 17px regular text. Header styling, imagery, page structure, and the removed feature strip were not changed.

Full lint, standalone type checking, and the production build passed. The existing nine-width overflow test passed. Browser inspection confirmed Manrope and weight 600 across the hero, collection, equipment overview, process, features, coil guide, accessory spotlight, FAQ, and final CTA headings. Captures reported no browser errors.

Reviewed [hero and collection](screenshots/hero-tight-desktop.png), [equipment overview](screenshots/typography-equipment-overview.png), and [setup steps](screenshots/typography-process.png). Local preview: http://127.0.0.1:4317.

## Balanced hero composition — 15 December 2026

Header, hero, and collection now share a 1280px desktop alignment. The hero has a 40px gutter, centered copy, a complete 580px square photo, and lighter edge masks. Removed the image's height clamp so it no longer cuts off the lower scene. Product names stay together in the heading, the description has a shorter reading width, and the collection transition has less empty space. The four-feature strip remains absent.

Full lint, standalone type checking, and the production build passed. Existing browser checks passed at nine responsive widths and for automated accessibility across the tested pages. Desktop, tablet, and mobile screenshots were inspected; the capture reported no browser errors, zero feature strips, working collection scrolling, and visible content without JavaScript.

[Desktop preview](screenshots/hero-tight-desktop.png), [mobile preview](screenshots/hero-tight-mobile.png). Local preview: http://127.0.0.1:4317.

## Closed hero gap and removed feature strip — 15 December 2026

The photo now sits beside the text in a zero-gap grid rather than at the viewport's far-right edge. At 1920px it moves 360px left. Removed the four-feature equipment highlights strip from both Home and Machines, including the unused component and styles. The collection follows the hero directly.

Full lint and the production build passed. The existing nine-width responsive check passed. Desktop, tablet, and mobile captures reported zero browser errors and zero feature strips; the collection anchor and no-JavaScript content remain functional. [Desktop preview](screenshots/hero-tight-desktop.png).

## Blended hero image — 15 December 2026

The existing hero photo is enlarged, shifted toward the right edge, and layered behind the copy with CSS gradient masks. Left and bottom fades remove the rectangular boundary; a light top fade completes the transition. Original colors and image detail are retained. Typography, navigation, the highlights strip, and collection styling were not changed.

Full lint, standalone TypeScript checking, and the production build passed. The existing responsive scenario passed at all nine required widths. Desktop, 1024px, 768px, and mobile previews were visually inspected. The capture reported no page or console errors and confirmed the collection anchor, reduced-motion behavior, and no-JavaScript visibility still work.

[Implementation notes and previews](hero-image-blending.md). Local preview: http://127.0.0.1:4317.

## Full hero photo and balanced header — 15 December 2026

Restored the existing hero photo's complete 1:1 aspect ratio using natural image sizing instead of a cropped cover frame. The image renders at 540 × 540px on desktop and 350 × 350px at a 390px mobile viewport. Header height, logo, wordmark, navigation, and quote-button sizes were reduced; the hero and header now share the same centered content width. The equipment strip and collection styling are unchanged.

Full lint, standalone TypeScript checking, and the production build passed. Mobile navigation and nine-width overflow checks passed. The first responsive run exceeded its 60-second limit while reaching the support page; rerunning with a 180-second limit passed without changing application code. Final desktop/mobile captures reported no page or console errors, and the hero asset checksum is unchanged. An initial capture-only hydration warning caused by Playwright hiding the input caret was resolved by preserving the caret during screenshots.

Reviewed [desktop](screenshots/hero-balance-desktop.png), [mobile](screenshots/hero-balance-mobile.png), and [complete mobile photo](screenshots/hero-photo-mobile.png). Local preview: http://127.0.0.1:4317.

## Compact hero and collection enhancement — 15 December 2026

The home and machine collection pages now have a smaller, vertically centered hero, a four-item equipment highlights strip, and an editorial collection introduction. Existing filters have moved below the collection heading. The existing hero photo, logo, product imagery, and filtering logic are retained. This supersedes the earlier framed hero-toolbar design below.

Full ESLint, standalone TypeScript checking, and the production build passed; all 27 pages generated successfully. Four existing browser scenarios passed: filtering/search/sorting/reset, mobile navigation and focus restoration, nine responsive widths without horizontal overflow, and automated accessibility checks. The final mobile heading wrap was visually checked after these scenarios.

Desktop and mobile screenshots were visually reviewed. The capture check confirmed that the View Equipment anchor places the grid below the sticky header, viewport entrance animations activate, and new content remains visible with reduced motion and with JavaScript disabled. No page or console errors were observed. The existing hero image checksum is unchanged.

Local preview: http://127.0.0.1:4317. [Implementation notes and screenshots](hero-collection-enhancement.md).

## Hero reference redesign — 15 December 2026

The wide hero, header, action buttons, feature blocks, and framed catalogue toolbar now follow the latest user-supplied screenshot. The reference-sized desktop preview and mobile hero were visually reviewed. The local browser capture reported no page or console errors, and the desktop equipment dropdown was checked with mouse and Escape.

The production build, TypeScript validation for all 27 pages, and scoped ESLint passed. Four existing browser scenarios passed: catalogue filtering/search/sorting, mobile navigation/focus restoration, nine responsive widths without overflow, and automated accessibility checks. The preview remains at http://127.0.0.1:4317.

Implementation and previews: [hero reference notes](hero-reference-redesign.md). Built-in imagegen prompts and the saved asset path: [image manifest](hero-reference-image.json).

## Image edits — 15 December 2026

Changed 19 mint product-photo backdrops to muted warm gold, including alternate views. The blue Tin Lifter installation photo is unchanged. The hero now shows a different fictional adult and a Rockstar Vending sign in place of Nevada Gold. All edits use built-in imagegen; originals remain available, and the saved paths and prompts are in [the edit manifest](image-edits-2026-12-15.json).

The production build, TypeScript validation for all 27 pages, and scoped ESLint passed. The existing gallery/detail/enquiry browser scenario passed. Five refreshed screenshots were captured with zero browser errors, and desktop/mobile previews were visually reviewed. The local preview is http://127.0.0.1:4317.
## Machine catalogue correction — 14 December 2026

Latest screenshot refinement: production build, scoped ESLint, and six targeted browser scenarios passed after the typography, machine-enquiry actions, timeline imagery, and buying-guide updates. These scenarios cover catalogue interaction, selected-model details/enquiries, mobile navigation, nine responsive widths, image/link resolution, and accessibility. Five refreshed screenshots were captured with zero browser errors.

The latest user correction replaces the prior support-only homepage with a machine sales catalogue. Six machines and four accessories now have real reference photos and working detail pages. The existing logo and black/gold interface are retained. No catalogue prices are displayed.

- Production compilation and TypeScript validation passed for all 27 generated pages, including the ten equipment pages.
- Scoped ESLint passed for the implementation.
- All 15 Playwright scenarios passed across the main run and targeted reruns. The first run exposed two test-harness issues: a status selector also matched Next's development indicator, and automated support entry beat the server's 1.5-second anti-bot window. Both assertions were corrected and their reruns passed. No support-backend behaviour was weakened.
- Equipment filtering, search, sorting, reset/empty state, all model routes, image gallery switching, and selected-model enquiries were checked.
- Responsive overflow checks passed at 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels.
- Automated WCAG 2 A/AA, 2.1 AA, and 2.2 AA checks passed on Home, a machine detail, Contact, Support, and FAQ. These are automated checks, not a claim of full accessibility certification.
- The capture check decoded every visible image and reported no page or browser console errors.
- Machine enquiry preparation uses the known Instagram profile and clearly distinguishes copying from sending. No external message was sent. Existing support delivery remains unconfigured and never falsely confirms delivery.

Reviewed screenshots: [desktop](screenshots/machine-catalog-desktop.png), [full page](screenshots/machine-catalog-full.png), [mobile](screenshots/machine-catalog-mobile.png), [machine detail](screenshots/machine-detail-desktop.png).

The preview remains at http://127.0.0.1:4317. Reference photo sources are documented in machine-asset-sources.json.

## Reference-style redesign — 14 December 2026

The production build and TypeScript validation passed. All 13 existing Playwright regression tests passed against the running development preview, covering routes and metadata, mobile navigation, support forms, retries, invalid attachments, responsive overflow, links/images, and automated accessibility on Home, Support, and FAQ. Backend behavior did not change; the earlier unit results below were not rerun for this visual update.

The additional layout check verifies all four topic filters, alphabetical sorting, the retained Rockstar logo source, absence of price/cart UI, and viewport widths 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920. The homepage returns HTTP 200 at http://127.0.0.1:4317. The local server remains running as requested.

- [Redesigned desktop homepage](screenshots/reference-style-desktop.png)
- [Redesigned desktop hero](screenshots/reference-style-hero.png)
- [Redesigned mobile homepage](screenshots/reference-style-mobile.png)
- [Redesigned mobile support page](screenshots/reference-style-support-mobile.png)

The supplied reference was assessed through its public page structure and styles. Its live embedded browser preview was unavailable. See [design adaptation notes](reference-redesign.md) for scope and provenance.

## Initial results — 12 December 2026

| Check | Result |
| --- | --- |
| Production build and Next.js TypeScript validation | Passed |
| ESLint | Passed |
| Backend unit tests | 10 passed, 0 failed |
| Playwright browser tests | 13 passed, 0 failed |
| Automated axe checks | No violations in the tested WCAG A/AA rule sets on Home, Support, and FAQ |
| Responsive overflow checks | Passed at 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels; support form also checked at 320 pixels |

Browser testing used an isolated Microsoft Edge session against the production build at http://127.0.0.1:4317. The other project already using port 3000 was left untouched. The test server is stopped after testing.

## What was verified

- Eight public pages return 200, have unique titles and one H1, and expose the expected canonical path and staging noindex metadata.
- Staging robots blocks crawling. The sitemap route responds. Retired catalog/placement pages return 404 and the retired inquiry endpoint returns 410.
- Homepage support shortcuts preselect the requested issue. Machine identifiers populate from a QR-ready URL.
- Mobile menu opens as a dialog, locks background scrolling, closes with Escape, restores focus, and navigates.
- Client and server validation reject missing required information, missing reply details, missing consent, invalid identifiers, card-number patterns, and unsupported attachment formats.
- An unconfigured support destination displays an unavailable response and never issues a success receipt.
- Mocked accepted delivery shows a reference once; a simulated network failure preserves the same request identifier for a retry.
- Backend tests check exact public-origin verification even when Next.js uses a different internal hostname, HTTPS delivery, failed-provider handling, stable reference reuse, changed-payload conflicts, and request rate limiting.
- Image tests decode and re-encode actual image bytes, resize output, strip metadata, and reject disguised or oversized files.
- FAQ keyboard interaction and essential-only preferences work. Homepage images and internal links resolve, with no observed page errors or advertising scripts.
- Desktop homepage, mobile homepage, and mobile support screenshots were visually reviewed for typography, spacing, contrast, alignment, and legibility. Screenshot capture used reduced motion.

## Screenshots

- [Desktop hero](screenshots/hero-desktop.png)
- [Full desktop homepage](screenshots/home-desktop.png)
- [Mobile hero](screenshots/hero-mobile.png)
- [Full mobile homepage](screenshots/home-mobile.png)
- [Mobile support form](screenshots/support-mobile.png)

## Support image update — 12 December 2026

Added three labeled AI-generated illustrations to the homepage visual support guide. Lint and TypeScript checks passed after the change. An isolated Edge check against the running development server confirmed all three images decode, have descriptive alternative text, and include the visible illustration disclosure. No page errors or horizontal overflow were observed at 320, 375, 390, 768, 1024, and 1440 pixels. Desktop and mobile gallery screenshots were captured; the full homepage screenshots were refreshed.

- [Support images on desktop](screenshots/support-images-desktop.png)
- [Support images on mobile](screenshots/support-images-mobile.png)

The local development CSP now permits React's debugging evaluation only when NODE_ENV is development, as required by the installed Next.js guide. Direct configuration checks confirmed the allowance is present in development and absent in production; the final browser check found no console errors. The earlier production-build and full-suite results above predate this update; they were not rerun for the update.

## Remaining verification before launch

Delivery tests use mocks. A real recipient, production Redis, optional Turnstile, real-device Safari/Firefox testing, screen-reader testing, hosted performance measurement, and public-domain verification have not been completed. Automated accessibility tests are not a full accessibility audit. No Lighthouse score or performance certification is claimed.

The embedded browser host was unavailable in this environment; the screenshots and browser results above came from Playwright with Edge.

The screenshot-derived logo must be replaced by the authorized original. The owner must confirm support contacts, policies, privacy details, and the other items in [launch requirements](launch-requirements.md). Live publishing and real support delivery remain unconfigured.
