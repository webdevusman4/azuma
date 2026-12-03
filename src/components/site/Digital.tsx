import Image from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowUpRight,
  Award,
  Layers,
  Lock,
  MessageCircleQuestion,
  ShoppingCart,
  Smartphone,
  Target,
  type LucideProps,
} from "lucide-react";
import { DIGITAL_CONCEPTS, DIGITAL_GROUPS, DIGITAL_SERVICES, digitalServiceHref, type DigitalIcon, type Proof, type WorkItem } from "@/lib/digital";
import { Tight } from "./Tight";
import s from "./site.module.css";

// Same icons as the HiScale site.
const DIGITAL_ICONS = {
  saas: Layers,
  web: AppWindow,
  store: ShoppingCart,
  social: Smartphone,
  ads: Target,
  linkedin: Award,
} satisfies Record<DigitalIcon, React.ComponentType<LucideProps>>;

export function DigitalGlyph({ name, ...props }: { name: DigitalIcon } & LucideProps) {
  const Glyph = DIGITAL_ICONS[name];
  return <Glyph aria-hidden="true" {...props} />;
}

/** Digital home: the six HiScale services in their two groups, each card opening its own page. */
export function DigitalServices() {
  return (
    <section className={s.sec} id="services" aria-labelledby="services-title">
      <div className={s.in}>
        <div className={s.head}>
          <div>
            <span className={s.eyebrow}>Services</span>
            <h2 className={s.h2} id="services-title"><Tight>{"Six services, one team."}</Tight></h2>
          </div>
        </div>
        {DIGITAL_GROUPS.map((g) => (
          <div key={g.name} className={s.dsGroup} id={g.anchor}>
            <h3 className={s.osGroup}>
              {g.name} <span>{g.title}</span>
            </h3>
            <div className={s.dsGrid}>
              {DIGITAL_SERVICES.filter((d) => d.group === g.name).map((d) => (
                <Link key={d.id} href={digitalServiceHref(d.id)} className={`${s.dsCard} ${s.glass}`}>
                  <span className={s.dsTop}>
                    <span className={s.osIcon}><DigitalGlyph name={d.icon} size={22} strokeWidth={1.8} /></span>
                    <span className={s.dsNum} aria-hidden="true">{d.n}</span>
                  </span>
                  <h4>{d.name}</h4>
                  <p>{d.tagline}</p>
                  <ul className={s.kw}>
                    {d.keywords.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                  <span className={s.dsMore}>
                    How it works <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SiteCard({ w }: { w: WorkItem }) {
  return (
    <article className={s.wkSite}>
      <div className={s.browser} aria-hidden="true">
        <i /><i /><i />
        <span>{w.client}</span>
      </div>
      <div className={`${s.shot} ${w.tone ? s[`tone_${w.tone}`] : ""}`}>
        {w.image ? (
          <Image src={w.image} alt={`${w.client} website home page`} fill sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 380px" />
        ) : (
          <b aria-hidden="true">{w.client}</b>
        )}
      </div>
      <div className={s.wkBody}>
        <span className={s.wkKind}>{w.kind}</span>
        <h3>{w.client}</h3>
        <p className={s.wkIndustry}>{w.industry}</p>
        <p>{w.what}</p>
      </div>
    </article>
  );
}

function NoteCard({ w }: { w: WorkItem }) {
  return (
    <article className={`${s.wkNote} ${s.glass}`}>
      <span className={s.wkKind}>{w.kind}</span>
      <h3>{w.client}</h3>
      <p className={s.wkIndustry}>{w.industry}</p>
      <p>{w.what}</p>
      <ul className={s.kw}>
        {w.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {w.confidential && (
        <p className={s.wkPrivate}><Lock size={14} aria-hidden="true" /> Client name kept private</p>
      )}
    </article>
  );
}

/**
 * "Clients & work": headline figures, website projects as browser frames, then other work as notes.
 * Each side passes its own items, so the finance side shows finance clients only.
 */
export function Work({
  items,
  proof,
  title,
  eyebrow = "Clients & work",
  cta,
}: {
  items: WorkItem[];
  proof: Proof[];
  title: string;
  eyebrow?: string;
  cta: { text: React.ReactNode; label: string; href: string };
}) {
  const sites = items.filter((w) => w.kind.startsWith("Website"));
  const notes = items.filter((w) => !w.kind.startsWith("Website"));
  return (
    <section className={s.sec} id="work" aria-labelledby="work-title">
      <div className={s.in}>
        <div className={s.head}>
          <div>
            <span className={s.eyebrow}>{eyebrow}</span>
            <h2 className={s.h2} id="work-title"><Tight>{title}</Tight></h2>
          </div>
        </div>
        <ul className={`${s.proof} ${s.glass}`}>
          {proof.map((p) => (
            <li key={p.label}>
              <b>{p.value}</b>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
        {sites.length > 0 && (
          <div className={s.wkGrid}>
            {sites.map((w) => (
              <SiteCard key={w.client} w={w} />
            ))}
          </div>
        )}
        {notes.length > 0 && (
          <div className={`${s.wkNotes} ${sites.length ? "" : s.wkFirst}`}>
            {notes.map((w) => (
              <NoteCard key={w.client} w={w} />
            ))}
          </div>
        )}
        <div className={`${s.notListed} ${s.glass}`}>
          <span><MessageCircleQuestion size={24} aria-hidden="true" /></span>
          <p>{cta.text}</p>
          <Link className={`${s.btn} ${s.btnN}`} href={cta.href}>{cta.label}</Link>
        </div>
      </div>
    </section>
  );
}

/**
 * "Concept designs": ten sample screens in a sideways-scrolling row. Labelled as concepts with made-up brands so
 * nobody mistakes them for client work.
 */
export function Concepts() {
  return (
    <section className={s.sec} id="concepts" aria-labelledby="concepts-title">
      <div className={s.in}>
        <div className={s.head}>
          <div>
            <span className={s.eyebrow}>Concept designs</span>
            <h2 className={s.h2} id="concepts-title"><Tight>{"Ten screens, designed in\u2011house."}</Tight></h2>
          </div>
          <p className={s.headNote}>
            Sample screens our team designed to show the range of what we build. The brands are made up: these are
            concepts, not client projects.
          </p>
        </div>
      </div>
      <div className={s.cxRow} tabIndex={0} role="region" aria-label="Concept designs, scroll sideways to see all ten">
        {DIGITAL_CONCEPTS.map((c) => (
          <figure key={c.brand} className={s.cxCard}>
            <div className={s.browser} aria-hidden="true">
              <i /><i /><i />
              <span>{c.brand}</span>
            </div>
            <div className={s.cxShot}>
              <Image src={c.image} alt={`Concept design: ${c.title.toLowerCase()} for ${c.brand}, a made-up brand`} fill sizes="(max-width: 640px) 84vw, 520px" />
            </div>
            <figcaption>
              <span className={s.wkKind}>{c.kind}</span>
              <b>{c.title}</b>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
