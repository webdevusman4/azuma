import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import Steps from "@/components/site/Steps";
import { FinalCta } from "@/components/site/Sections";
import { DigitalServices, Work } from "@/components/site/Digital";
import { DIGITAL_PROCESS, DIGITAL_SERVICES } from "@/lib/digital";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Services: Websites, SEO, Social Media & Ads",
  description:
    "Website design and development, e-commerce stores, SEO, social media management, Meta and Google ads, and video editing, from the same team that keeps your books.",
  alternates: { canonical: "/digital" },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Azuma Solutions digital services",
  provider: { "@id": `${SITE.url}/#org` },
  itemListElement: DIGITAL_SERVICES.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d.name, description: d.line } })),
};

/**
 * The digital side of Azuma, in the HiScale site's format: services grouped Build / Grow, delivered work,
 * a four-step process and a closing call to action. Content lives in src/lib/digital.ts.
 */
export default function DigitalPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital"
        title="Websites and marketing, from your finance team."
        lede="We build your site, get it found and keep your social channels busy, so one team looks after your numbers and your growth."
        chips={["Websites", "E-commerce", "SEO", "Social media", "Ads", "Video"]}
        image="/work/alis-twin-tower.jpg"
        imageAlt="The Ali's Twin Tower website, built by our team"
        imagePosition="left top"
        crumbs={[{ label: "Digital" }]}
        pill={{ big: "10+ sites", small: "launched" }}
      />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <DigitalServices />
        <Work more={false} />
        <Steps
          title="From first call to live site."
          note="One scope, one fixed price and a preview link at every stage, so you always know where things stand."
          steps={DIGITAL_PROCESS}
          image="/photos/audience-founders.jpg"
          imageAlt="A team planning a project at a whiteboard"
        />
        <FinalCta
          title="Ready for a website that brings in work?"
          lede="Tell us about your business. We'll show you what we'd build, what it costs and how long it takes."
        />
      </main>
    </>
  );
}
