import { Breadcrumbs, PageIntro } from "@/components/ui/shared";
import { FAQ } from "@/components/ui/faq";
import { MachineCTA } from "@/components/ui/machine-sections";
import { machineFAQs } from "@/data/machines";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Vending Machine FAQs", "Answers about choosing a vending machine, equipment configurations, card readers, accessories, and ordering.", "/faq");
export default function FAQPage() { return <><Breadcrumbs items={[{label:"FAQ"}]} /><PageIntro label="COMMON QUESTIONS" title="Let’s talk equipment." description="A few useful answers before you choose your vending machine." /><section className="container machine-faq"><FAQ items={machineFAQs} /></section><MachineCTA /></>; }
