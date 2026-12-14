# Hero reference implementation — 15 December 2026

The supplied 1672 × 941 screenshot is the visual target for the homepage and machine-collection hero. The implementation uses a 94-pixel desktop header, a full-width split hero, a bold white/gold headline, two working calls to action, three equipment feature blocks, and a framed filter/search/sort toolbar below the image.

- Get a Quote opens the existing machine-enquiry page.
- Explore Machines scrolls to the catalogue.
- The first two desktop navigation entries expand to equipment links; Escape closes the active dropdown and restores focus.
- Search now includes the model's features as well as its name, format, and subtitle.
- Narrow screens stack the hero copy and photo, keep both actions available, and rearrange the filter controls.
- The original header logo and the catalogue's gold product backdrops are retained. The floating homepage contact dock is omitted to match the supplied layout.

The new photograph was created and refined with built-in imagegen using the supplied hero screenshot and existing Rockstar logo. The file is `public/images/machines/hero-reference.webp`; the prompts, source output, and save path are recorded in [hero-reference-image.json](hero-reference-image.json). The original hero photographs remain available.

Reviewed previews: [desktop](screenshots/hero-reference-desktop.png), [mobile](screenshots/hero-reference-mobile.png), and [complete mobile hero](screenshots/hero-reference-mobile-section.png).
