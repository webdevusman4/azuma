import Hero from "./Hero";
import Marquee from "./Marquee";
import Services from "./Services";
import Worldwide from "./Worldwide";
import Audiences from "./Audiences";
import Why from "./Why";
import { Work } from "./Digital";
import { BOOK_HREF } from "@/lib/site";
import { FINANCE_PROOF, FINANCE_WORK } from "@/lib/digital";
import { FinalCta, Founders } from "./Sections";

/**
 * Finance home (/finance): short, image-led and keyword-first, with a "Clients" section of finance work.
 * It never mentions the digital side. Detail (process, FAQ, insights, full service copy) lives on the inner pages.
 * Nav, footer and the rest of the chrome come from Shell, via app/(finance)/layout.tsx.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="main">
        <Marquee />
        <Services />
        <Audiences />
        <Worldwide />
        <Work
          eyebrow="Clients"
          title="Who we've worked with."
          proof={FINANCE_PROOF}
          items={FINANCE_WORK}
          cta={{ text: <><b>Your business next?</b> Tell us where your finances stand and we&apos;ll tell you what we&apos;d do.</>, label: "Book a call", href: BOOK_HREF }}
        />
        <Why />
        <Founders />
        <FinalCta />
      </main>
    </>
  );
}
