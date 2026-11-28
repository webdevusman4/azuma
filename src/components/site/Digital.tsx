import Image from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowUpRight,
  Clapperboard,
  Lock,
  Megaphone,
  MonitorSmartphone,
  SearchCheck,
  ShoppingBag,
  Target,
  type LucideProps,
} from "lucide-react";
import { BOOK_HREF } from "@/lib/site";
import { DIGITAL_GROUPS, DIGITAL_SERVICES, PROOF, WORK, type DigitalIcon, type WorkItem } from "@/lib/digital";
import { Tight } from "./Tight";
import s from "./site.module.css";

const DIGITAL_ICONS = {
  web: MonitorSmartphone,
  store: ShoppingBag,
  app: AppWindow,
  seo: SearchCheck,
  social: Megaphone,
  ads: Target,
  video: Clapperboard,
} satisfies Record<DigitalIcon, React.ComponentType<LucideProps>>;

export function DigitalGlyph({ name, ...props }: { name: DigitalIcon } & LucideProps) {
  const Glyph = DIGITAL_ICONS[name];
  return <Glyph aria-hidden="true" {...props} />;
}

/**
 * Home: the one-stop pitch. Finance stays the core; this panel says the same team also builds and markets
 * websites, and lists every digital service, grouped Build / Grow like the HiScale site.
 */
export function OneStop() {
  return (
    <section className={s.sec} id="digital" aria-labelledby="digital-title" style={{ paddingTop: 24 }}>
      <div className={s.in}>
        <div className={`${s.oneStop} ${s.glass}`}>
          <div className={s.osIntro}>
            <span className={s.eyebrow}>Also from Azuma</span>
            <h2 className={s.h2} id="digital-title"><Tight>{"One partner for the whole business."}</Tight></h2>
            <p className={s.osLede}>
              As a one-stop solution, we&apos;re a complete package for your company. Need a website? We&apos;ll build it.
              Need a digital marketing team? We&apos;re that too.
            </p>
            <div className={s.osActions}>
              <Link className={`${s.btn} ${s.btnN}`} href="/digital">See digital services</Link>
              <Link className={s.textLink} href="#work">
                See our work <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={s.osGroups}>
            {DIGITAL_GROUPS.map((g) => (
              <div key={g.name}>
                <h3 className={s.osGroup}>
                  {g.name} <span>{g.line}</span>
                </h3>
                <ul className={s.osList}>
                  {DIGITAL_SERVICES.filter((d) => d.group === g.name).map((d) => (
                    <li key={d.id}>
                      <Link href={`/digital#${d.id}`}>
                        <span className={s.osIcon}><DigitalGlyph name={d.icon} size={20} strokeWidth={2} /></span>
                        <span>
                          <b>{d.name}</b>
                          <small>{d.line}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** /digital: every service as a card with its outcome and keywords, in the two groups. */
export function DigitalServices() {
  return (
    <>
      {DIGITAL_GROUPS.map((g) => (
        <section key={g.name} className={s.sec} id={g.name.toLowerCase()} aria-labelledby={`${g.name}-title`} style={{ paddingBottom: 24 }}>
          <div className={s.in}>
            <div className={s.head}>
              <div>
                <span className={s.eyebrow}>{g.name}</span>
                <h2 className={s.h2} id={`${g.name}-title`}><Tight>{g.name === "Build" ? "Sites, stores and apps." : "Get found, followed and chosen."}</Tight></h2>
              </div>
            </div>
            <div className={s.dsGrid} style={{ "--n": DIGITAL_SERVICES.filter((d) => d.group === g.name).length } as React.CSSProperties}>
              {DIGITAL_SERVICES.filter((d) => d.group === g.name).map((d) => (
                <article key={d.id} id={d.id} className={`${s.dsCard} ${s.glass}`}>
                  <span className={s.osIcon}><DigitalGlyph name={d.icon} size={22} strokeWidth={2} /></span>
                  <h3>{d.name}</h3>
                  <p>{d.line}</p>
                  <ul className={s.kw}>
                    {d.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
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

const FINANCE_KINDS = new Set(["Bookkeeping", "Tax"]);

function NoteCard({ w }: { w: WorkItem }) {
  return (
    <article className={`${s.wkNote} ${s.glass}`}>
      <span className={`${s.wkKind} ${FINANCE_KINDS.has(w.kind) ? s.wkFin : ""}`}>{w.kind}</span>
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
 * "Clients & work": headline figures, website projects as browser frames, then social and finance work.
 * The home page shows three sites; /digital shows them all.
 */
export function Work({ sites = WORK.length, more = true }: { sites?: number; more?: boolean }) {
  const siteWork = WORK.filter((w) => w.kind.startsWith("Website")).slice(0, sites);
  const notes = WORK.filter((w) => !w.kind.startsWith("Website"));
  return (
    <section className={s.sec} id="work" aria-labelledby="work-title">
      <div className={s.in}>
        <div className={s.head}>
          <div>
            <span className={s.eyebrow}>Clients &amp; work</span>
            <h2 className={s.h2} id="work-title"><Tight>{"Work we've delivered."}</Tight></h2>
          </div>
          {more && (
            <Link className={s.textLink} href="/digital#work">
              All projects <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          )}
        </div>
        <ul className={`${s.proof} ${s.glass}`}>
          {PROOF.map((p) => (
            <li key={p.label}>
              <b>{p.value}</b>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
        <div className={s.wkGrid}>
          {siteWork.map((w) => (
            <SiteCard key={w.client} w={w} />
          ))}
        </div>
        <div className={s.wkNotes}>
          {notes.map((w) => (
            <NoteCard key={w.client} w={w} />
          ))}
        </div>
        <div className={`${s.notListed} ${s.glass}`}>
          <span><MonitorSmartphone size={24} aria-hidden="true" /></span>
          <p>
            <b>Want yours next?</b> Tell us about your business and we&apos;ll show you what we&apos;d build.
          </p>
          <Link className={`${s.btn} ${s.btnN}`} href={BOOK_HREF}>Talk to us</Link>
        </div>
      </div>
    </section>
  );
}
