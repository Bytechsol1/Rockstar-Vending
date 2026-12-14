import { CollectionHeader } from "@/components/ui/collection-header";
import { MachineCatalog } from "@/components/ui/machine-catalog";
import { CatalogHero, EquipmentOverview, MachineProcess, MachineFeatures, CoilGuide, AccessorySpotlight, MachineFAQ, MachineCTA } from "@/components/ui/machine-sections";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Vape Vending Machines for Sale", "Rockstar Vending sells touchscreen vending machines for vape pods, nicotine pouches, and pod refills. Compare wall-mounted machines, freestanding towers, and accessories.", "/");
export default function HomePage() { return <><CatalogHero /><MachineCatalog><CollectionHeader /></MachineCatalog><EquipmentOverview /><MachineProcess /><MachineFeatures /><CoilGuide /><AccessorySpotlight /><MachineFAQ /><MachineCTA /></>; }
