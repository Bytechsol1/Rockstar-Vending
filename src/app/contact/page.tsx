import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/ui/shared";
import { MachineInquiry } from "@/components/forms/machine-inquiry";
import { businessConfig } from "@/config/business";
import { machines } from "@/data/machines";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Machine Enquiries & Contact", "Contact Rockstar Vending about machine models, equipment configurations, and accessories.", "/contact");
export default async function ContactPage({ searchParams }: { searchParams: Promise<{model?:string}> }) {
  const {model:slug} = await searchParams;
  const machine = machines.find(item => item.slug === slug);
  return <><Breadcrumbs items={[{label:"Contact"}]} /><PageIntro label="LET’S TALK MACHINES" title="Find your Rockstar setup." description="Ask about a machine, compare configurations, or discuss the accessories you need." /><div className="container inquiry-layout"><MachineInquiry selectedSlug={machine?.slug} /><aside className="inquiry-info">{machine && <Link className="selected-machine" href={`/machines/${machine.slug}`}><Image src={`/images/machines/gold/${machine.slug}.webp`} alt={machine.name} width={120} height={120} /><div><span>Your selected equipment</span><strong>{machine.name}</strong><span>View machine details →</span></div></Link>}<h2>Contact Rockstar Vending</h2><p>Share your preferred model, quantity, and delivery location. We can then discuss the machine configuration and ordering details.</p><a className="text-link" href={businessConfig.instagram} target="_blank" rel="noopener noreferrer">@rockstarvending on Instagram ↗</a>{businessConfig.email && <p><a href={`mailto:${businessConfig.email}`}>{businessConfig.email}</a></p>}{businessConfig.phone && <p><a href={`tel:${businessConfig.phone}`}>{businessConfig.phone}</a></p>}<div className="support-contact"><h2>Already have a machine?</h2><p>For an existing machine or transaction issue, include the location and machine identifier in a support request.</p><Link className="text-link" href="/support">Customer support →</Link></div></aside></div></>;
}
