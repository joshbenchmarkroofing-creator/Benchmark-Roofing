import { site } from "@/config/site";
import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { areas } from "@/config/areas";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["/", "/services", "/materials", "/cost-estimator", "/gallery", ...(site.features.financing ? ["/financing"] : []), "/service-areas", "/about", "/faq", "/contact", "/schedule-inspection", "/privacy"];
  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : p === "/contact" ? 0.9 : 0.7 })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...areas.map((a) => ({ url: absoluteUrl(`/service-areas/${a.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: a.primary ? 0.8 : 0.6 })),
  ];
}
