# Hero image integration

15 December 2026. Local preview: http://127.0.0.1:4317.

## Current composition

Header, hero, and collection now share a centered 1280px desktop alignment. The hero uses a 40px gutter, a 660px text column, and a 580px photo at full size. On smaller desktop widths the columns scale proportionally with a 32px gutter. The photo is no longer constrained by a shorter clipping box: its complete square proportions remain visible, with lighter fades confined to the edges. The copy is vertically centered against the photo.

The hero heading scales up to 50px at weight 600, with product names kept together to prevent splitting “Nicotine Pouches.” The collection heading is 40px; section headings use the same Manrope family, with smaller subsection titles. Key descriptions use 17px regular text with a 1.65 line height. Supporting hero copy has a 590px reading width. Collection top spacing is reduced to 48px, and mobile text gutters align at 20px (24px on tablet). The four-feature strip remains removed.

Current previews: [desktop](screenshots/hero-tight-desktop.png), [1024px](screenshots/hero-tight-1024.png), [mobile](screenshots/hero-tight-mobile.png).

## Earlier gap correction

The image now participates in the hero grid beside a 660px text column with no grid gap, instead of being anchored to the viewport's far-right edge. At 1920px, this moves the photo 360px left, adjacent to the text. A shorter left fade and a subtle right fade preserve the background blend. The complete Touchscreen / Cashless Payments / ID Scanner / Flexible Formats strip has been removed from both the homepage and machine collection page, along with its unused component and styles. The collection now follows the hero directly.

Current previews: [desktop](screenshots/hero-tight-desktop.png), [1024px](screenshots/hero-tight-1024.png), [mobile](screenshots/hero-tight-mobile.png).

The description below records the preceding image-blending implementation; the correction above supersedes its far-right placement and highlights-strip references.

Only the hero image presentation and its responsive image-size hint changed. Existing typography, copy, actions, navigation, equipment highlights, and collection styling remain intact.

On desktop, the image occupies an independent layer behind the copy and extends to the hero's right edge. Its width grows from the previous 540px to up to 660px, with a 24px top offset. The hero retains its 588px desktop height and existing text alignment. The image's lower edge fades into the background inside the hero.

Intersecting CSS gradient masks provide a horizontal left fade and a vertical top/bottom fade. Standard and WebKit mask declarations are included. There are no image borders, corner radii, padding, blur, color filters, glow, or added lighting. The original photo file is unchanged. The text layer is above the photo, and the photo does not intercept pointer events.

At 850px and below, the photo moves into the document flow beneath the copy, keeps its natural square proportions, and uses gentler edge fades. It extends to the right edge without introducing horizontal scrolling.

Reviewed previews:

- [Desktop](screenshots/hero-blend-desktop.png)
- [1024px layout](screenshots/hero-blend-1024.png)
- [768px layout](screenshots/hero-blend-768.png)
- [Mobile](screenshots/hero-blend-mobile.png)
- [Mobile photo blend](screenshots/hero-blend-photo-mobile.png)

This update supersedes the separate rectangular photo treatment described in the preceding hero-balance notes. Verification is recorded in [the QA report](qa-report.md).
