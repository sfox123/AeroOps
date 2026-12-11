import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Only the production deployment is indexable; previews/staging are blocked (brief 12.1). */
export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.ALLOW_INDEXING === "true";
  if (!isProd) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/contact/thank-you/"] }, sitemap: absoluteUrl("/sitemap.xml") };
}
