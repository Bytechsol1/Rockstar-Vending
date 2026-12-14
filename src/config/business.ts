/** Business context: supplied Instagram screenshot and user clarification on 14 December 2026. */
export const businessConfig = {
  name: "Rockstar Vending",
  description: "Vending machines and equipment for vape pods, nicotine pouches, and pod refills.",
  logo: "/images/rockstar-brand-reference.webp",
  logoStatus: "Screenshot-derived reference; replace with the original logo file before public launch.",
  phone: null as string | null,
  email: null as string | null,
  instagram: "https://www.instagram.com/rockstarvending/",
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:4317",
  approved: process.env.NEXT_PUBLIC_BUSINESS_APPROVED === "true",
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true" && process.env.NEXT_PUBLIC_BUSINESS_APPROVED === "true",
  supportPolicy: null as string | null,
};
export const navigation = [
  { label: "Vape Vending Machines", href: "/machines" }, { label: "Accessories", href: "/accessories" },
  { label: "How It Works", href: "/#how-it-works" }, { label: "FAQ", href: "/faq" }, { label: "About", href: "/about" },
];
