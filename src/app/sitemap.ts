import type { MetadataRoute } from "next";
import { ARTICLES, SITE, articleHref } from "@/lib/site";
import { DIGITAL_SERVICES, digitalServiceHref } from "@/lib/digital";

/**
 * When the site's pages last changed (titles, descriptions, content). Google uses <lastmod> to decide what to
 * re-crawl, so bump this date when you publish real page changes, and leave it alone otherwise.
 */
const PAGES_UPDATED = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/finance", "/services", "/digital", "/digital/contact", "/about", "/insights", "/careers", "/contact", "/privacy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: PAGES_UPDATED, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...DIGITAL_SERVICES.map((d) => ({ url: `${SITE.url}${digitalServiceHref(d.id)}`, lastModified: PAGES_UPDATED, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}${articleHref(a.slug)}`, lastModified: a.isoDate, priority: 0.6 })),
  ];
}
