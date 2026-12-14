import { CollectionHeader } from "@/components/ui/collection-header";
import { MachineCatalog } from "@/components/ui/machine-catalog";
import { CatalogHero, MachineCTA } from "@/components/ui/machine-sections";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Vending Machines & Accessories", "Explore wall-mounted and freestanding vending machines, dedicated pouch machines, and equipment accessories from Rockstar Vending.", "/machines");
export default function MachinesPage() { return <><CatalogHero /><MachineCatalog><CollectionHeader /></MachineCatalog><MachineCTA /></>; }
