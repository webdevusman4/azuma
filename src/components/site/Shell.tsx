import Nav from "./Nav";
import { Footer } from "./Sections";
import Reveal from "./Reveal";
import TabBar from "./TabBar";
import { WhatsAppLogo } from "./icons";
import { SITE } from "@/lib/site";
import type { Side } from "@/lib/sides";
import s from "./site.module.css";

/**
 * Everything every page on one side shares: living background, nav, footer, WhatsApp button, phone tab bar,
 * scroll reveal. The digital side swaps the teal accent for gold (see .sideDigital in site.module.css).
 */
export default function Shell({ side, children }: { side: Side; children: React.ReactNode }) {
  return (
    <div className={`${s.root} ${side === "digital" ? s.sideDigital : ""}`}>
      <div className={s.field} aria-hidden="true" />
      <a className={s.skip} href="#main">
        Skip to main content
      </a>
      <Nav side={side} />
      {children}
      <Footer side={side} />
      <a className={s.fab} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Azuma on WhatsApp">
        <WhatsAppLogo size={28} />
      </a>
      <TabBar side={side} />
      <Reveal />
    </div>
  );
}
