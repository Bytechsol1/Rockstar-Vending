# Brand asset provenance

Active image: public/images/rockstar-brand-reference.webp (1000 × 1000 WebP).

Source: the user's supplied Instagram-profile screenshot. A built-in imagegen edit was used to isolate/reconstruct the mark from the rightmost post, followed by local WebP resizing/compression.

This is a screenshot-derived reference, not an authenticated original vector or master image. AI processing can change small details. Replace it with the original authorized logo file before public launch.

Original generated output was copied to public/images/rockstar-brand-reference.png. The PNG is ignored by Git; the WebP is the site asset.

## Exact final imagegen prompt

Use case: precise-object-edit. The reference is a user-provided screenshot of the Rockstar Vending Instagram profile. Extract only the existing square black-background company logo from the far-right post (the orange sunset, palms, crown, white ROCKSTAR lettering and gold VENDING lettering). Preserve the existing logo exactly, without redesigning, adding copy, adding products, changing colors, or making an advertisement. Remove all surrounding Instagram interface and other posts. Output the isolated original square logo on its existing black background, suitable as a source-reference brand image in a neutral company-information and customer-support website. No promotional claims or product imagery beyond what is already part of the supplied company mark.

Tool: built-in imagegen. Transparent background: false. Input: most recent user-provided profile screenshot.

## Generated support illustrations

Three original support illustrations were added on 12 December 2026 using the built-in image_gen tool:

- public/images/support-machine-overview.webp
- public/images/support-payment-terminal.webp
- public/images/support-machine-id.webp

Each is 1200 x 900 pixels, optimized to WebP with Sharp. Full-resolution PNG copies are also saved in public/images and ignored by Git. The original generated outputs remain in the Codex generated-images directory.

These show generic equipment for identifying parts when reporting an issue; they are not actual Rockstar Vending equipment or installations. The homepage labels them as AI-generated illustrations. The example identifier DEMO-001 is fictional. Exact prompts and generation mode are recorded in [support image prompts](support-image-prompts.json).

## Fonts and icons

Space Grotesk and Manrope are locally served through Fontsource packages. Their licenses are copied into docs/licenses. Lucide supplies interface icons. The favicon is a temporary typographic r. mark; replace it with an owner-approved favicon.

## Retired images

Earlier generated snack-machine and workplace concepts are archived under docs/archive/unused-concepts, outside public. They are not used by the final site and are not actual company equipment or installations.
