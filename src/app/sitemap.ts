import type { MetadataRoute } from "next";
import { ARTICLES, SITE, articleHref } from "@/lib/site";
import { DIGITAL_SERVICES, digitalServiceHref } from "@/lib/digital";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/finance", "/services", "/digital", "/digital/contact", "/about", "/insights", "/careers", "/contact", "/privacy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...DIGITAL_SERVICES.map((d) => ({ url: `${SITE.url}${digitalServiceHref(d.id)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}${articleHref(a.slug)}`, lastModified: a.isoDate, priority: 0.6 })),
  ];
}
