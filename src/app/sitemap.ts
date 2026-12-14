import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
import { machines } from "@/data/machines";
export default function sitemap(): MetadataRoute.Sitemap { if (!businessConfig.indexable) return []; return ["", "/machines", "/accessories", ...machines.map(machine => `/machines/${machine.slug}`), "/about", "/support-guide", "/faq", "/contact", "/support", "/privacy-policy", "/terms"].map(path => ({ url:businessConfig.websiteUrl+path, changeFrequency:"monthly", priority:path === "" ? 1 : 0.7 })); }
