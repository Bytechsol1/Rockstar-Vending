import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
export function pageMetadata(title: string, description: string, path: string, unpublished = false): Metadata {
  return { title, description, alternates: { canonical: path }, openGraph: { title: `${title} | Rockstar Vending`, description, url: path, type: "website" }, ...(unpublished ? { robots: { index: false, follow: false } } : {}) };
}
export function organizationSchema() { return { "@context": "https://schema.org", "@type": "Organization", name: businessConfig.name, url: businessConfig.websiteUrl, sameAs: [businessConfig.instagram], ...(businessConfig.logo ? { logo: businessConfig.logo } : {}), ...(businessConfig.email ? { email: businessConfig.email } : {}), ...(businessConfig.phone ? { telephone: businessConfig.phone } : {}) }; }
