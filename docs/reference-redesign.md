# Machine catalogue redesign — 14 December 2026

The latest user instruction is authoritative: Rockstar Vending sells the vending machines, which dispense vape pods, nicotine pouches, and pod refills. The prior support-only site was the wrong interpretation and has been replaced.

## Reference and layout

The user provided the [VTM collection](https://vtmvending.com/collections/vape-vending-machines) and screenshots of the complete page. The implementation follows its compact navigation, split hero, horizontal filters, four-column collection, five-step timeline, equipment panels, coil cards, accessory feature, two-column FAQ, and footer. Rockstar's existing logo and black/gold interface remain. Product photos retain their original colours.

The ten hardware entries are Mini Wall, Slim Wall, Mega Wall 2.0, Slim Tower 2.0, WeatherWall, Pouch Stacker, Pedestal Stand, Custom Machine Wrap, Tin Lifter, and ID Scanner. Manufacturer photos are stored locally and their source URLs are recorded in machine-asset-sources.json. Michroma is locally hosted with its OFL licence.

Following the user's repeated screenshot instruction, the page was refined with locally hosted Roboto body typography, explicit machine-sales copy in the hero, direct model-specific enquiry actions on every card, manufacturer cutout images in the five-step timeline, the installed Tin Lifter photo, and the expandable buying guide shown in the reference structure. Prices remain omitted. The logo and black/gold interface remain unchanged. Roboto's OFL licence is stored alongside Michroma's.

Original website copy is used. No price fields, price filters, source-company customer reviews, sales counts, warehouse claims, shipping promises, or warranty claims have been transferred to Rockstar.

## Functional paths

- `/`: complete machine collection landing page.
- `/machines`: collection with live equipment-type filter, search, sort, empty state, and result count.
- `/accessories`: the same catalogue initially filtered to accessories.
- `/machines/[slug]`: ten equipment pages with two image views, factual specifications, and selected-model enquiries.
- `/contact?model=...`: message preparation and explicit Instagram contact flow. No automated message is sent and no checkout is simulated.
- Existing customer support remains secondary under `/support` and footer navigation.

## Local verification

Preview: http://127.0.0.1:4317. Desktop, mobile, and detail screenshots are in docs/screenshots/machine-catalog-* and machine-detail-desktop.png. Tests cover catalog filtering, sorting, search, model routes, enquiry selection, image loading, responsive overflow, metadata, navigation, and accessibility. Production build and scoped lint are included in the checks.

No deployment or external message was performed. Public-launch configuration is documented separately.
