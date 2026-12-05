import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { ArrowUpRight, Banknote, Eye, FileBarChart, Layers, Network, SearchCheck, ShieldCheck, Target, type LucideIcon } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Why from "@/components/site/Why";
import { FinalCta } from "@/components/site/Sections";
import { Tight } from "@/components/site/Tight";
import { ABOUT, FOUNDERS, TRACK_RECORD } from "@/lib/site";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = pageMeta({
  title: "About the Firm & Partners",
  description: "A U.S.-registered tax and accounting firm with offices in Chicago and Pakistan, led by partners Arsalan Zahid, Umair Mughal and Shahzeb Khan.",
  path: "/about",
  image: "/og/about.jpg",
});

const RECORD_ICONS: Record<(typeof TRACK_RECORD.items)[number]["icon"], LucideIcon> = {
  report: FileBarChart,
  erp: Network,
  cash: Banknote,
  consolidate: Layers,
  risk: ShieldCheck,
  audit: SearchCheck,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Qualified accountants. Global reach."
        lede="A U.S.-registered tax and accounting firm, serving clients across the country."
        chips={["U.S. LLC", "Chicago partner office", "8+ years of experience"]}
        image="/photos/hero-team.jpg"
        imageAlt="Professionals discussing reports around a table in a modern office"
        crumbs={[{ label: "About" }]}
        pill={{ big: "8+ years", small: "in corporate finance" }}
      />
      <main id="main">
        <section className={s.sec} aria-labelledby="story-title">
          <div className={`${s.in} ${s.story}`}>
            <div>
              <span className={s.eyebrow}>Our story</span>
              <h2 className={s.h2} id="story-title"><Tight>{"Built to make good accounting accessible."}</Tight></h2>
            </div>
            <div className={s.storyText}>
              {ABOUT.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className={`${s.in} ${s.mv}`}>
            <article className={s.glass}>
              <span><Eye size={24} aria-hidden="true" /></span>
              <h3>Vision</h3>
              <p>{ABOUT.vision}</p>
            </article>
            <article className={s.mvDark}>
              <span><Target size={24} aria-hidden="true" /></span>
              <h3>Mission</h3>
              <p>{ABOUT.mission}</p>
            </article>
          </div>
        </section>

        <section className={s.sec} id="experience" aria-labelledby="record-title">
          <div className={`${s.in} ${s.sideGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>Track record</span>
              <h2 className={s.h2} id="record-title"><Tight>{"Experience you can lean on."}</Tight></h2>
              <p className={s.headNote}>{TRACK_RECORD.intro}</p>
              <div className={s.sidePhoto}>
                <Image src="/photos/service-structure.jpg" alt="Finance leaders in a boardroom meeting" fill sizes="(max-width: 900px) 92vw, 480px" />
              </div>
            </div>
            <div>
            <ul className={s.incl} data-cols="2">
              {TRACK_RECORD.items.map((r) => {
                const Icon = RECORD_ICONS[r.icon];
                return (
                  <li key={r.title} className={s.glass}>
                    <span><Icon size={24} aria-hidden="true" /></span>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </li>
                );
              })}
            </ul>
            <div className={`${s.expertise} ${s.glass}`}>
              <h3>Core expertise</h3>
              <ul>
                {TRACK_RECORD.expertise.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </section>

        <section className={`${s.sec} ${s.band}`} id="team" aria-labelledby="founders-title">
          <div className={s.in}>
            <div className={s.head}>
              <div>
                <span className={s.eyebrow}>Leadership</span>
                <h2 className={s.h2} id="founders-title"><Tight>{"The partners."}</Tight></h2>
              </div>
            </div>
            <div className={s.bios}>
              {FOUNDERS.map((f) => (
                <article key={f.name} className={`${s.bio} ${s.glass}`}>
                  <div className={s.bioPhoto}>
                    <Image src={f.photo} alt={`${f.name}, ${f.role}`} fill sizes="(max-width: 640px) 92vw, 240px" />
                  </div>
                  <div className={s.bioBody}>
                    {f.credentials && <span className={s.badge}>{f.credentials}</span>}
                    <h3>{f.name}</h3>
                    <p className={s.role}>{f.role}</p>
                    <p>{f.bio}</p>
                    {f.linkedin && (
                      <a className={s.textLink} href={f.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Why />
        <FinalCta />
      </main>
    </>
  );
}
