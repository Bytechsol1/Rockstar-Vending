import { Suspense } from "react";
import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/ui/shared";
import { SupportForm } from "@/components/forms/support-form";
import { deliveryConfigured } from "@/lib/server/delivery";
import { businessConfig } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata("Customer Support", "Report a machine issue or request a transaction review. Include the machine location, identifier, date, and local time.", "/support");
export default function SupportPage() { return <><Breadcrumbs items={[{label:"Customer support"}]} /><PageIntro label="LET’S GET THE DETAILS" title="Need a hand? Start here." description="A payment question, an item that did not dispense, or a machine that needs attention. Describe the issue so it can be reviewed." /><div className="container contact-layout"><aside className="contact-aside"><h2>Keep the useful details handy.</h2><p>Look for the machine identifier and operator contact information. A QR link can fill in the identifier automatically.</p><p>{businessConfig.supportPolicy || "Support arrangements and response times have not been confirmed for this website. Check the contact details displayed on your machine."}</p><div className="aside-links"><Link href="/support-guide" className="text-link">Read the support guide</Link><Link href="/contact" className="text-link">Contact information</Link></div><p className="aside-note">Never send full payment card numbers, security codes, banking credentials, or identity documents. Refund requests are subject to review.</p></aside><Suspense fallback={<p>Loading support form…</p>}><SupportForm configured={deliveryConfigured()} /></Suspense></div></>; }