import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FINANCE_HOME, FOUNDERS, SITE } from "@/lib/site";
import { DIGITAL_HOME } from "@/lib/digital";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = pageMeta({
  title: "Azuma Solutions | Financial, Tax & Digital Solutions",
  description: "Azuma Solutions: U.S. tax, bookkeeping and financial planning, and digital services from SaaS and websites to Shopify, social media and ads.",
  path: "/",
  image: "/og/home.jpg",
  absolute: true,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#company`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/brand/azuma-logo-color.png`,
  email: SITE.email,
  telephone: "+1-920-473-1934",
  sameAs: SITE.social.map((x) => x.href),
  founder: FOUNDERS.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role })),
};

// Tells Google the site's name ("Azuma Solutions"), which it shows above the link in results.
const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: ["Azuma", "Azuma Tax and Financial Solutions", "Azuma Digital Solutions"],
  url: SITE.url,
  publisher: { "@id": `${SITE.url}/#company` },
};

const SIDES = [
  {
    href: FINANCE_HOME,
    className: s.chFin,
    photo: "/photos/hero-team.jpg",
    photoPosition: "center",
    title: "Financial & Tax Solutions",
    line: "U.S. tax, bookkeeping and CFO services for businesses and individuals.",
    chips: ["Tax returns", "Bookkeeping", "Fractional CFO", "Audit support"],
    go: "Explore finance & tax",
  },
  {
    href: DIGITAL_HOME,
    className: s.chDig,
    photo: null,
    photoPosition: "center",
    title: "Digital Solutions",
    line: "SaaS, websites and Shopify stores, and the marketing that grows them.",
    chips: ["SaaS", "Websites", "Shopify", "Social & ads"],
    go: "Explore digital",
  },
];

/**
 * The root URL: a choice between the two sides of Azuma. Each half is one large link; on wide screens the
 * half under the pointer opens wider. Neither side links to the other after this page.
 */
export default function ChooserPage() {
  return (
    <div className={`${s.root} ${s.chooser}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd).replace(/</g, "\\u003c") }} />
      <header className={s.chHead}>
        <h1>
          <Image src="/brand/azuma-mark-white.png" alt="Azuma Solutions" width={420} height={228} priority />
        </h1>
        <p>What can we help you with?</p>
      </header>
      <main className={s.chSplit} id="main">
        {SIDES.map((side) => (
          <Link key={side.href} href={side.href} className={`${s.chSide} ${side.className}`}>
            <div className={s.chArt} aria-hidden="true">
              {side.photo ? (
                <Image src={side.photo} alt="" fill priority sizes="(max-width: 900px) 100vw, 60vw" style={{ objectPosition: side.photoPosition }} />
              ) : (
                // Azuma concept screens in the digital gold theme (not client work).
                <div className={s.chShots}>
                  <Image src="/concepts/concept-landing.jpg" alt="" width={1600} height={1000} sizes="(max-width: 900px) 70vw, 34vw" />
                  <Image src="/concepts/concept-dashboard.jpg" alt="" width={1600} height={1000} priority sizes="(max-width: 900px) 80vw, 40vw" />
                  <Image src="/concepts/concept-store.jpg" alt="" width={1600} height={1000} sizes="(max-width: 900px) 70vw, 34vw" />
                </div>
              )}
            </div>
            <div className={s.chBody}>
              <span className={s.chKicker}>Azuma</span>
              <h2>{side.title}</h2>
              <p>{side.line}</p>
              <ul>
                {side.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <span className={s.chGo}>
                {side.go} <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </main>
      <footer className={s.chFoot}>
        <a href={SITE.tel}>{SITE.phone}</a>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <span>© {new Date().getFullYear()} {SITE.name}</span>
      </footer>
    </div>
  );
}
