"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { SIDES, type Side } from "@/lib/sides";
import s from "./site.module.css";

/** Floating glass pill nav. Tightens after a short scroll, like the HiScale nav. Links depend on the side. */
export default function Nav({ side }: { side: Side }) {
  const [shrunk, setShrunk] = useState(false);
  const path = usePathname() ?? "/";
  const cfg = SIDES[side];

  useEffect(() => {
    const onScroll = () => setShrunk(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={s.navWrap}>
      <nav className={`${s.nav} ${s.glass} ${shrunk ? s.navShrunk : ""}`} aria-label="Primary">
        <Link className={s.logo} href={cfg.home} aria-label={cfg.homeLabel}>
          <Image src={cfg.logo.src} alt={cfg.logo.alt} width={cfg.logo.width} height={cfg.logo.height} priority />
          {side === "digital" && <span className={s.logoTag}>Digital<br />Solutions</span>}
        </Link>
        <div className={s.links}>
          {cfg.nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={!l.href.includes("#") && (path === l.href || path.startsWith(l.href + "/")) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className={s.navRight}>
          <a className={s.navPhone} href={SITE.tel}>
            <Phone size={16} strokeWidth={2.4} aria-hidden="true" />
            {SITE.phone}
          </a>
          <Link className={`${s.btn} ${s.btnN}`} href={cfg.book.href}>
            <span className={s.ctaLong}>{cfg.book.long}</span>
            <span className={s.ctaShort}>{cfg.book.short}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
