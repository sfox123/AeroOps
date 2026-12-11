import type { MetadataRoute } from "next";
import { divisions } from "@/content/divisions";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/services/",
    ...divisions.flatMap((d) => [
      `/services/${d.slug}/`,
      ...d.services.filter((s) => s.hasPage).map((s) => `/services/${d.slug}/${s.slug}/`),
    ]),
    "/digital-solutions/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
    "/disclaimer/",
    "/cookies/",
    "/intellectual-property/",
  ];
  return paths.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
