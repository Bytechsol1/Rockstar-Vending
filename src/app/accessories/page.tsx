import { MachineCatalog } from "@/components/ui/machine-catalog";
import { MachineCTA } from "@/components/ui/machine-sections";
import { Breadcrumbs, PageIntro } from "@/components/ui/shared";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Vending Machine Accessories", "Explore pedestal stands, custom wraps, coil inserts, and ID scanner hardware for compatible vending machines.", "/accessories");
export default function AccessoriesPage() { return <><Breadcrumbs items={[{label:"Accessories"}]} /><PageIntro label="BUILD YOUR SETUP" title="Machine accessories." description="Stands, wraps, coil inserts, and scanner hardware to complete your configuration." /><MachineCatalog initialCategory="Accessories" /><MachineCTA /></>; }
