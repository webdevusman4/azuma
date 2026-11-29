import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BOOK_HREF, FOUNDERS, SITE } from "@/lib/site";
import { SIDES, type Side } from "@/lib/sides";
import { WhatsAppLogo } from "./icons";
import { Tight } from "./Tight";
import s from "./site.module.css";

/** Compact leadership row: photo, name, credentials, role. Bios live on the About page. */
export function Founders() {
  return (
    <section className={s.sec} id="team" aria-labelledby="team-title" style={{ paddingTop: 16 }}>
      <div className={s.in}>
        <div className={`${s.leaders} ${s.glass}`}>
          <div>
            <span className={s.eyebrow}>Leadership</span>
            <h2 className={s.h3x} id="team-title"><Tight>{"Meet the partners."}</Tight></h2>
            <Link className={s.textLink} href="/about">
              About Azuma <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          </div>
          {FOUNDERS.map((f) => (
            <article key={f.name} className={s.leader}>
              <div className={s.avatar}>
                <Image src={f.photo} alt={`${f.name}, ${f.role}`} fill sizes="96px" />
              </div>
              <div>
                <h3>{f.name}</h3>
                {f.credentials && <p className={s.cred}>{f.credentials}</p>}
                <p className={s.role}>{f.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({
  title = "Get your numbers right, this year and every year.",
  lede = "Tell us where your finances stand. We'll tell you, plainly, what needs doing and what it will cost.",
  eyebrow = "Free consultation",
  primary = { label: "Book a free consultation", href: BOOK_HREF },
}: {
  title?: string;
  lede?: string;
  eyebrow?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className={s.sec} id="book" aria-labelledby="book-title" style={{ padding: "24px 0 48px" }}>
      <div className={s.in}>
        <div className={s.cta2}>
          <Image src="/photos/cta-desk.jpg" alt="" fill sizes="(max-width: 1200px) 100vw, 1180px" className={s.ctaImg} />
          <span className={s.eyebrow}>{eyebrow}</span>
          <h2 id="book-title"><Tight>{title}</Tight></h2>
          <p>{lede}</p>
          <div className={s.ctaRow}>
            <Link className={`${s.btn} ${s.btnL}`} href={primary.href}>{primary.label}</Link>
            <a className={`${s.btn} ${s.btnO}`} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppLogo size={18} />
              WhatsApp us
            </a>
            <a className={`${s.btn} ${s.btnO}`} href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ side }: { side: Side }) {
  const cfg = SIDES[side];
  return (
    <footer className={`${s.footer} ${s.glass}`}>
      <div className={s.fg}>
        <div>
          <Link className={s.logo} href={cfg.home} aria-label={cfg.homeLabel}>
            <Image src={cfg.logo.src} alt={cfg.logo.alt} width={cfg.logo.width} height={cfg.logo.height} />
            {side === "digital" && <span className={s.logoTag}>Digital<br />Solutions</span>}
          </Link>
          <p className={s.blurb}>{cfg.blurb}</p>
          <div className={s.socials}>
            {SITE.social.map((x) => (
              <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>
            ))}
          </div>
        </div>
        <div>
          <h4>Services</h4>
          {cfg.footerServices.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          {cfg.footerCompany.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={SITE.tel}>{SITE.phone}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <Link href={cfg.book.href}>{cfg.book.long}</Link>
        </div>
      </div>
      <div className={s.fb}>
        <span>© {new Date().getFullYear()} {side === "digital" ? SITE.name : SITE.legalName}</span>
        <span>
          {side === "finance" && <>{SITE.offices} · </>}
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          {side === "finance" && <> · <Link href="/disclaimer">Disclaimer</Link></>}
        </span>
        {side === "finance" && (
          <p className={s.disclaimer}>The information on this site is general and isn&apos;t tax, legal or financial advice for your situation.</p>
        )}
      </div>
    </footer>
  );
}
