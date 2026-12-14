# Hero and collection enhancement

15 December 2026. Local preview: http://127.0.0.1:4317.

The home and machine collection pages use a balanced split hero with centered copy, Manrope headings, solid yellow actions, and the existing lifestyle photo. The latest refinement restores the photo's complete square proportions: it renders at 540 × 540px on a 1920px desktop and 350 × 350px on a 390px mobile screen, without cropping. The desktop hero is 588px tall. The previous three feature blocks and framed filter bar have been removed from the hero.

The desktop header is now 80px tall with a 62px logo, 25px wordmark, 16px navigation, and a 46px quote button. Header and hero share a centered maximum width of 1440px. Mobile scales down the header and keeps the complete photo below the copy. These changes leave the highlights strip and collection design intact.

`EquipmentHighlights` adds a single full-width specification strip immediately below the hero. It uses four columns on desktop and two on tablet/mobile, with Lucide outline icons and subtle separators. `CollectionHeader` introduces the catalog with the requested heading, description, and a keyboard-accessible link to the equipment grid.

The existing `MachineCatalog` receives the collection header through a content slot. Its original category, search, sorting, count, and reset behavior remain in place. Controls now sit directly above the products without a surrounding decorative panel. Product headings use H3 below the collection H2; standalone accessory listings retain H2 titles.

Entrances use CSS and a small IntersectionObserver wrapper without new dependencies. Content is visible in server-rendered HTML and with reduced motion enabled. Hero and product image assets are unchanged. The hero image SHA-256 is `91223549FEF69F3FDDE43D1F20905678171E31E7927BADA18D7DD9B9617E4A2E`.

Reviewed previews:

- [Desktop hero, highlights, and collection](screenshots/hero-balance-desktop.png)
- [Mobile hero](screenshots/hero-balance-mobile.png)
- [Complete mobile photo](screenshots/hero-photo-mobile.png)
- [Mobile equipment strip](screenshots/equipment-highlights-mobile.png)
- [Mobile collection transition](screenshots/collection-transition-mobile.png)

The capture script is `scripts/capture-collection-enhancement.mjs`. Verification results are recorded in [the QA report](qa-report.md).
