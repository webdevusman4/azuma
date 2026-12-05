import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/site/PageHero";
import Steps from "@/components/site/Steps";
import { FinalCta } from "@/components/site/Sections";
import { Concepts, DigitalServices, Work } from "@/components/site/Digital";
import { DIGITAL_CONTACT, DIGITAL_HOME, DIGITAL_PROCESS, DIGITAL_PROOF, DIGITAL_SERVICES, DIGITAL_WORK } from "@/lib/digital";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Azuma Digital Solutions | SaaS, Web, Shopify & Ads",
  description: "SaaS development, websites and maintenance, Shopify stores, social media marketing, Meta and Google ads, and LinkedIn branding for growing businesses.",
  path: "/digital",
  image: "/og/digital.jpg",
  absolute: true,
});

const ld = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Azuma Digital Solutions services",
  provider: { "@type": "Organization", name: "Azuma Digital Solutions", url: `${SITE.url}${DIGITAL_HOME}` },
  itemListElement: DIGITAL_SERVICES.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d.name, description: d.tagline } })),
};

const primary = { label: "Start a project", href: DIGITAL_CONTACT };

/**
 * Digital home: hero, the six HiScale services (Build & Power / Market & Grow), delivered work, HiScale's
 * five-step process and a closing call to action. Content lives in src/lib/digital.ts.
 */
export default function DigitalHome() {
  return (
    <>
      <PageHero
        eyebrow="Azuma Digital Solutions"
        title="Build it right. Then grow it."
        lede="SaaS products, websites and Shopify stores built to sell, then grown with social media, ads and LinkedIn by the same team."
        chips={DIGITAL_SERVICES.map((d) => d.short)}
        image="/concepts/concept-dashboard.jpg"
        imageAlt="Concept design: an analytics dashboard in the Azuma Digital gold theme"
        imagePosition="left top"
        bg="/photos/hero-bg-digital.jpg"
        home={DIGITAL_HOME}
        pill={{ big: "10+ sites", small: "launched" }}
        primary={primary}
      />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <DigitalServices />
        <Work
          title="Work we've delivered."
          proof={DIGITAL_PROOF}
          items={DIGITAL_WORK}
          cta={{ text: <><b>Want yours next?</b> Tell us about your business and we&apos;ll show you what we&apos;d build.</>, label: "Start a project", href: DIGITAL_CONTACT }}
        />
        <Concepts />
        <Steps
          id="process"
          title="Five steps, no surprises."
          note="Scope, stack and success numbers agreed in writing before work starts, and a live staging link the whole way."
          steps={DIGITAL_PROCESS}
          image="/photos/audience-founders.jpg"
          imageAlt="A team planning a project at a whiteboard"
        />
        <FinalCta
          eyebrow="Start a project"
          title="Ready for a site that brings in work?"
          lede="Tell us about your business. We'll show you what we'd build, what it costs and how long it takes."
          primary={primary}
        />
      </main>
    </>
  );
}
