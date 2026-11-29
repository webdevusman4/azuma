import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CalendarCheck, Landmark, MapPin } from "lucide-react";
import { BOOK_HREF, HERO_KEYWORDS, SITE } from "@/lib/site";
import { WhatsAppLogo } from "./icons";
import LiveVisual from "./LiveVisual";
import { Tight } from "./Tight";
import s from "./site.module.css";

const TRUST = [
  { Icon: Landmark, big: "U.S. LLC", small: "registered firm" },
  { Icon: BadgeCheck, big: "Federal + state", small: "returns filed" },
  { Icon: MapPin, big: "Chicago, IL", small: "partner office" }, // CONFIRM
  { Icon: CalendarCheck, big: "Free", small: "first consultation" },
];

export default function Hero() {
  return (
    <header className={s.hero} id="top">
      {/* Dark living background: the Chicago skyline (partner office) under an ink shade, drifting teal glows
          and a fine ledger grid (decorative). */}
      <div className={s.heroBg} aria-hidden="true">
        <Image src="/photos/hero-bg-chicago.jpg" alt="" fill priority sizes="(max-width: 900px) 640px, 100vw" className={s.heroPhoto} />
        <span className={s.heroShade} />
      </div>
      <div className={`${s.in} ${s.heroGrid}`}>
        <section aria-labelledby="hero-title">
          <span className={s.eyebrow}>U.S. tax &amp; accounting firm</span>
          <h1 className={s.h1} id="hero-title">
            <span><Tight>{"Accurate."}</Tight></span>
            <span className={s.accent}><Tight>{"Compliant."}</Tight></span>
            <span><Tight>{"Affordable."}</Tight></span>
          </h1>
          <p className={s.lede}>Tax preparation, bookkeeping and financial planning for U.S. small businesses, individuals and international owners.</p>
          <div className={s.cta}>
            <Link className={`${s.btn} ${s.btnL}`} href={BOOK_HREF}>
              Book a free consultation
            </Link>
            <a className={`${s.btn} ${s.btnO}`} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppLogo size={19} />
              WhatsApp us
            </a>
          </div>
          <ul className={s.heroChips} aria-label="Services">
            {HERO_KEYWORDS.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>
        <LiveVisual />
      </div>

      <ul className={`${s.strip} ${s.glass}`}>
        {TRUST.map(({ Icon, big, small }) => (
          <li key={big}>
            <span><Icon size={22} aria-hidden="true" /></span>
            <div><b>{big}</b><small>{small}</small></div>
          </li>
        ))}
      </ul>
    </header>
  );
}
