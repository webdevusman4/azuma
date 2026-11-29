import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BOOK_HREF, FINANCE_HOME, SITE } from "@/lib/site";
import { WhatsAppLogo } from "./icons";
import { Tight } from "./Tight";
import s from "./site.module.css";

type Crumb = { label: string; href?: string };

/**
 * Inner-page hero: the home hero's dark living background, breadcrumbs, a short title and one line,
 * keyword chips, and a photo that slowly zooms with a floating proof pill.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  chips = [],
  image,
  imageAlt = "",
  crumbs,
  pill,
  actions = true,
  imagePosition,
  home = FINANCE_HOME,
  primary = { label: "Book a free consultation", href: BOOK_HREF },
  bg,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  chips?: readonly string[];
  image?: string;
  imageAlt?: string;
  /** Breadcrumbs after "Home". Leave out on a side's home page. */
  crumbs?: Crumb[];
  pill?: { big: string; small: string };
  actions?: boolean;
  /** CSS object-position for the photo, e.g. "left top" for a website screenshot. */
  imagePosition?: string;
  /** Where "Home" in the breadcrumb points: the home page of this side of the site. */
  home?: string;
  primary?: { label: string; href: string };
  /** Background photo behind the dark hero. Without it, the page's own photo is used, blurred. */
  bg?: string;
}) {
  const bgPhoto = bg ?? image;
  const trail = [{ label: "Home", href: home }, ...(crumbs ?? [])];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.href ? `${SITE.url}${c.href}` : undefined })),
  };
  return (
    <header className={`${s.hero} ${s.pageHero}`} id="top">
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
      <div className={s.heroBg} aria-hidden="true">
        {bgPhoto && (
          <Image src={bgPhoto} alt="" fill loading="eager" sizes="(max-width: 900px) 640px, 100vw" className={`${s.heroPhoto} ${bg ? "" : s.heroPhotoSoft}`} />
        )}
        <span className={s.heroShade} />
      </div>
      <div className={`${s.in} ${image ? s.phGrid : s.phSolo}`}>
        <section>
          {crumbs && (
          <nav aria-label="Breadcrumb">
            <ol className={s.crumbs}>
              {trail.map((c, i) => (
                <li key={c.label}>
                  {c.href && i < trail.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  {i < trail.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </nav>
          )}
          <span className={s.eyebrow}>{eyebrow}</span>
          <h1 className={s.h1p}><Tight>{title}</Tight></h1>
          {lede && <p className={s.lede}>{lede}</p>}
          {actions && (
            <div className={s.cta}>
              <Link className={`${s.btn} ${s.btnL}`} href={primary.href}>{primary.label}</Link>
              <a className={`${s.btn} ${s.btnO}`} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppLogo size={19} />
                WhatsApp us
              </a>
            </div>
          )}
          {chips.length > 0 && (
            <ul className={s.heroChips}>
              {chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </section>
        {image && (
          <div className={s.phVisual}>
            <div className={s.phFrame}>
              <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 900px) 92vw, 520px" className={s.frameImg} style={imagePosition ? { objectPosition: imagePosition } : undefined} />
            </div>
            {pill && (
              <div className={`${s.pill} ${s.phPill} ${s.glass}`} aria-hidden="true">
                <b>{pill.big}</b>
                <span>{pill.small}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
