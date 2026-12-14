import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { machines } from "@/data/machines";
import { MachineGallery } from "@/components/ui/machine-gallery";
import { MachineCTA } from "@/components/ui/machine-sections";
import { Breadcrumbs } from "@/components/ui/shared";
import { pageMetadata } from "@/lib/seo";
export function generateStaticParams() { return machines.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const machine = machines.find(item => item.slug === slug); return machine ? pageMetadata(machine.name, machine.description, `/machines/${slug}`) : {}; }
export default async function MachinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const machine = machines.find(item => item.slug === slug);
  if (!machine) notFound();
  return <><Breadcrumbs items={[{label:"Machines",href:"/machines"},{label:machine.name}]} /><section className="container machine-detail"><MachineGallery slug={slug} name={machine.name} /><div className="machine-detail-copy"><p className="catalog-eyebrow">{machine.category}</p><h1>{machine.name}</h1><p className="machine-subtitle">{machine.subtitle}</p><p>{machine.description}</p><ul className="machine-feature-list">{machine.features.map(feature => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul><Link className="button button-gold" href={`/contact?model=${slug}`}>Enquire about this {machine.category === "Accessories" ? "accessory" : "machine"} <ArrowRight size={17} aria-hidden="true" /></Link><p className="detail-note">Confirm your configuration, availability, and delivery details with Rockstar Vending.</p><details className="spec-details" open><summary>Equipment specifications</summary><dl>{machine.specs.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></details><p className="detail-note">Specifications describe the pictured manufacturer model. Accessories and example contents shown may vary with the selected configuration.</p></div></section><MachineCTA /></>;
}
