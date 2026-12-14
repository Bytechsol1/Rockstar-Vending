import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./reference-theme.css";
import "./catalog.css";
import "./hero-reference.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Consent } from "@/components/layout/consent";
import { businessConfig } from "@/config/business";
import { organizationSchema } from "@/lib/seo";
export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.websiteUrl),
  title: { default: "Rockstar Vending | Vending Machines & Equipment", template: "%s | Rockstar Vending" },
  description: "Explore touchscreen vending machines, freestanding towers, wall-mounted equipment, and machine accessories at Rockstar Vending.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: "Rockstar Vending", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  robots: { index: businessConfig.indexable, follow: businessConfig.indexable },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><main id="main">{children}</main><Footer /><Consent /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()).replace(/</g, "\\u003c") }} /></body></html>;
}
