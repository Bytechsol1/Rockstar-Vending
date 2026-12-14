import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: businessConfig.indexable ? "/" : undefined, disallow: businessConfig.indexable ? ["/api/", "/campaigns/"] : "/" }, ...(businessConfig.indexable ? { sitemap: `${businessConfig.websiteUrl}/sitemap.xml` } : {}) }; }
