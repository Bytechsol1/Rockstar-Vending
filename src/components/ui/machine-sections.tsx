import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CreditCard, Monitor, ShieldCheck, Settings2, MessageSquare, ClipboardList, PanelsTopLeft } from "lucide-react";
import { coilSizes, machineFAQs } from "@/data/machines";
import { FAQ } from "@/components/ui/faq";

export function CatalogHero() {
  return (
    <section className="catalog-hero reference-hero" aria-labelledby="catalog-heading">
      <div className="catalog-hero-copy">
        <p className="catalog-eyebrow">VAPE &amp; NICOTINE POUCH VENDING</p>
        <h1 id="catalog-heading">
          <span className="hero-heading-lead">Vape Vending Machines for</span>
          <span className="hero-heading-gold"><span className="hero-product-phrase">Vape Pods</span>, <span className="hero-product-phrase">Nicotine Pouches</span>, and <span className="hero-product-phrase">Pod Refills</span></span>
        </h1>
        <p className="hero-description">Rockstar Vending sells wall-mounted and freestanding vending machines for vape pods, nicotine pouches, and pod refills—with touchscreen displays, cashless payment hardware, and optional ID scanners.</p>
        <div className="hero-actions">
          <Link className="button hero-quote" href="/contact"><ClipboardList aria-hidden="true" /><span>Get a Quote</span><ArrowRight aria-hidden="true" /></Link>
          <Link className="button hero-explore" href="#catalog"><PanelsTopLeft aria-hidden="true" /><span>Explore Machines</span><ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="hero-photo">
        <Image src="/images/machines/hero-reference.webp" width={1254} height={1254} sizes="(max-width: 520px) 100vw, (max-width: 850px) 520px, (max-width: 1400px) 45vw, 580px" alt="Woman using a yellow touchscreen vending machine with Rockstar Vending branding" priority />
      </div>
    </section>
  );
}

export function EquipmentOverview() {
  return <section className="container equipment-overview"><h2>Find the right machine for your setup</h2><p>Compare the format, interface, and accessories that work for your space.</p><div className="equipment-highlight-panel">{[
    { Icon: Monitor, title: "Touchscreen displays", text: "Compact wall units through to full-height touchscreen towers." },
    { Icon: CreditCard, title: "Cashless payment hardware", text: "Nayax card readers on the machine models in this collection." },
    { Icon: ShieldCheck, title: "Optional ID scanning", text: "Add scanner hardware to a compatible machine configuration." },
  ].map(({Icon,title,text}) => <article key={title}><Icon aria-hidden="true" size={27} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>;
}

const setupSteps = [
  { title: "Choose Your Machine", text: "Compare wall-mounted and freestanding machines, touchscreen sizes, and cabinet dimensions. Add a pedestal stand or custom wrap to suit your installation.", image: "machine-lineup", alt: "Manufacturer examples of wall-mounted and freestanding vending machines" },
  { title: "Purchase & Onboard", text: "Contact Rockstar Vending with your selected model and quantity. Confirm your equipment specification, included accessories, and delivery arrangements before placing your order.", image: "machine-unboxing", alt: "Manufacturer example of a vending machine being unpacked" },
  { title: "Choose Your Configuration", text: "Match the dispensing hardware to the package dimensions your machine will handle. Compare coil sizes and confirm any adapters or scanner hardware with your chosen model.", image: "coil-guide", alt: "Vending machine interior showing coil hardware options" },
  { title: "Configure & Test", text: "Prepare the mounting, power, and network connections. Follow the setup instructions for your machine and check the touchscreen, payment reader, and dispensing hardware before use.", image: "machine-configure", alt: "Manufacturer demonstration of a machine being configured" },
  { title: "Put Your Machine to Work", text: "Once your equipment is installed and checked, keep its model and machine identifier handy. Use the support resources whenever your setup needs attention.", image: "machine-live", alt: "Manufacturer demonstration of an installed touchscreen machine" },
];
export function MachineProcess() {
  return <section className="machine-process section" id="how-it-works"><div className="container"><p className="catalog-eyebrow">HOW IT WORKS</p><h2>From Purchase to Setup in 5 Steps</h2><div className="machine-timeline">{setupSteps.map((step,index) => <article className="machine-step" key={step.title}><div className="step-image step-image-cutout"><Image src={`/images/machines/enhanced/${step.image}.webp`} width={step.image === "coil-guide" ? 1254 : 1402} height={step.image === "coil-guide" ? 1254 : 1122} quality={95} sizes="(max-width:600px) 210px, (max-width:1000px) 190px, 280px" alt={step.alt} /></div><div className="timeline-node" aria-hidden="true"><span /></div><div className="step-copy"><h3>{index + 1}. {step.title}</h3><p>{step.text}</p>{index === 2 && <Link className="small-outline-link" href="/contact">Discuss your machine <ArrowRight size={14} aria-hidden="true" /></Link>}</div></article>)}</div></div></section>;
}

export function MachineFeatures() {
  return <section className="container machine-features" id="equipment"><div className="center-heading"><p className="catalog-eyebrow">ROCKSTAR VENDING EQUIPMENT</p><h2>Touchscreen Vending Machines<br /><em>FOR SALE</em></h2><p>Explore equipment for vape pods, nicotine pouches, and pod refills. Choose a compact wall unit, a freestanding tower, or a dedicated pouch machine, then configure the hardware to suit your installation.</p></div><div className="feature-stat-row"><div><strong>6</strong><span>MACHINE MODELS</span></div><div><strong>Wall &amp; Tower</strong><span>CABINET FORMATS</span></div><div><strong>Touchscreen</strong><span>USER INTERFACE</span></div><div><strong>4</strong><span>ACCESSORY OPTIONS</span></div></div><div className="machine-spec-panels"><article><h3>Explore the machine hardware</h3><ul><li><div><strong>Touchscreen interface</strong><span>Display sizes vary by model</span></div><Monitor size={23} aria-hidden="true" /></li><li><div><strong>Cashless card readers</strong><span>Nayax hardware across the machine collection</span></div><CreditCard size={23} aria-hidden="true" /></li><li><div><strong>Dispensing configuration</strong><span>Coil systems or a dedicated conveyor model</span></div><Settings2 size={23} aria-hidden="true" /></li><li><div><strong>ID scanner option</strong><span>For compatible machine configurations</span></div><ShieldCheck size={23} aria-hidden="true" /></li></ul></article><article><h3>Complete your setup</h3><Link className="configuration-card" href="/machines/pedestal-stand"><span>Freestanding flexibility</span><strong>Pedestal stands</strong><p>A mounting option for compatible wall units.</p><ArrowRight aria-hidden="true" /></Link><Link className="configuration-card" href="/machines/machine-wrap"><span>Your machine. Your identity.</span><strong>Custom exterior wraps</strong><p>Explore model-specific graphic finishes.</p><ArrowRight aria-hidden="true" /></Link></article></div></section>;
}

export function CoilGuide() {
  return <section className="container coil-section" id="coil-guide"><div className="coil-intro"><div><p className="catalog-eyebrow">COIL SIZING</p><h2>Coils</h2><p>Different package dimensions need different dispensing configurations. Compare the available coil sizes and aisle capacities for the coil-based machines in this collection.</p><div className="coil-stats"><div><strong>6</strong><span>coil sizes</span></div><div><strong>22–70 mm</strong><span>spiral range</span></div><div><strong>Up to 18</strong><span>slots per aisle</span></div></div><Link href="/contact" className="button button-gold">Discuss your machine configuration</Link></div><Image src="/images/machines/enhanced/coil-guide.webp" width={1254} height={1254} quality={95} sizes="(max-width:600px) calc(100vw - 32px), (max-width:850px) calc(100vw - 48px), 590px" alt="Open vending machine showing different coil configurations" /></div><div className="coil-grid">{coilSizes.map(coil => <article key={coil.size}><Image src={`/images/machines/coil-${coil.size}.webp?v=20261214`} width={700} height={210} sizes="(max-width:650px) 80vw, 330px" alt={`${coil.size} millimeter dispensing coil`} /><h3>{coil.size} mm</h3><dl>{["Mini Wall (350 mm)", "Slim & Mega Wall (380 mm)", "Slim Tower 2.0 (450 mm)"].map((label,index) => <div key={label}><dt>{label}</dt><dd>{coil.slots[index] === "—" ? "Not supported" : `${coil.slots[index]} slots / aisle`}</dd></div>)}</dl></article>)}</div><p className="coil-footnote">Nominal slots per aisle. Confirm package fit and the final configuration for your selected model.</p></section>;
}

export function AccessorySpotlight() {
  return <section className="container accessory-spotlight"><div><p className="catalog-eyebrow">ACCESSORY SPOTLIGHT</p><h2>Meet the <span>Tin Lifter.</span><br />An Insert for Pouch Vending Machines.</h2><p>A drop-in adapter designed to raise round pouch tins within a compatible dispensing coil. Explore the insert, its recommended coil pairing, and the equipment it fits.</p><div className="hero-facts"><div><strong>35 mm</strong><span>Recommended coil</span></div><div><strong>Drop-in</strong><span>Insert format</span></div><div><strong>Compact</strong><span>Hardware accessory</span></div></div><Link href="/machines/tin-lifter" className="button button-gold">Explore the Tin Lifter <ArrowRight size={17} aria-hidden="true" /></Link></div><Link href="/machines/tin-lifter" aria-label="View Tin Lifter accessory"><Image src="/images/machines/enhanced/tin-lifter-installed.webp" width={1832} height={859} quality={95} sizes="(max-width:600px) calc(100vw - 32px), (max-width:850px) calc(100vw - 48px), 615px" alt="Tin Lifter adapters installed beneath round tins in a vending machine's dispensing coils" /></Link></section>;
}

export function MachineFAQ() { return <section className="container machine-faq" id="faq"><details className="buying-guide"><summary>Buying a Vending Machine: Models, ID Scanners and Payments</summary><div><p>Start with the machine format and cabinet dimensions, then compare the dispensing system, screen size, and optional hardware. Ask Rockstar Vending to confirm the complete configuration, payment-provider arrangements, and delivery details for your order.</p><Link className="text-link" href="/contact">Discuss your machine order →</Link></div></details><div className="center-heading"><p className="catalog-eyebrow">COMMON QUESTIONS</p><h2>FAQ</h2></div><FAQ items={machineFAQs} /></section>; }

export function MachineCTA() { return <section className="container machine-cta"><div><p className="catalog-eyebrow">LET’S FIND YOUR MACHINE</p><h2>Ready to talk equipment?</h2><p>Tell us the model and configuration you have in mind.</p></div><Link className="button button-gold" href="/contact">Contact Rockstar <ArrowRight size={17} aria-hidden="true" /></Link></section>; }

export function ContactDock() { return <aside className="contact-dock" aria-label="Quick contact"><Link href="/machines">Machines <Monitor size={16} aria-hidden="true" /></Link><Link href="/contact"><MessageSquare size={17} aria-hidden="true" /><span>Enquire now<small>Rockstar Vending</small></span></Link></aside>; }
