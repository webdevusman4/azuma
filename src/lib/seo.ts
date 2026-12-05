import type { Metadata } from "next";
import { SITE } from "./site";

type PageMetaInput = {
  /** Page title. Gets " | Azuma Solutions" added unless `absolute` is set. Keep the full title under ~60 characters. */
  title: string;
  /** Meta and social description. Keep under ~155 characters so Google doesn't cut it off. */
  description: string;
  /** Canonical path, e.g. "/about". */
  path: string;
  /** Social preview image in public/og (1200x630), e.g. "/og/about.jpg". */
  image: string;
  /** Use the title exactly as given, without the " | Azuma Solutions" suffix. */
  absolute?: boolean;
  type?: "website" | "article";
  /** Extra Open Graph fields for articles. */
  article?: { publishedTime?: string; authors?: string[] };
};

/**
 * Per-page metadata: title, description, canonical URL and the Open Graph / Twitter tags that WhatsApp, LinkedIn,
 * Facebook and X read for link previews. Open Graph is replaced (not merged) per page in Next.js, so every field is
 * set here rather than inherited from the root layout.
 */
export function pageMeta({ title, description, path, image, absolute = false, type = "website", article }: PageMetaInput): Metadata {
  const fullTitle = absolute ? title : `${title} | ${SITE.name}`;
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE.name, locale: "en_US", title: fullTitle, description, url: path, images, ...article },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
