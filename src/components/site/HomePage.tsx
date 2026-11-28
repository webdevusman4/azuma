import Hero from "./Hero";
import Marquee from "./Marquee";
import Services from "./Services";
import Worldwide from "./Worldwide";
import Audiences from "./Audiences";
import Why from "./Why";
import { OneStop, Work } from "./Digital";
import { FinalCta, Founders } from "./Sections";

/**
 * Azuma home page: short, image-led and keyword-first. Finance is the core; the digital side (websites,
 * SEO, social, ads, video) follows the finance services as a one-stop add-on, and "Clients & work" shows
 * delivered projects on both sides. Detail (process, FAQ, insights, full service copy) lives on the inner pages. Nav, footer and the rest of the chrome come from Shell (app/layout.tsx).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="main">
        <Marquee />
        <Services />
        <OneStop />
        <Audiences />
        <Worldwide />
        <Work sites={3} />
        <Why />
        <Founders />
        <FinalCta />
      </main>
    </>
  );
}
