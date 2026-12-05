import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Steps from "@/components/site/Steps";
import { FinalCta } from "@/components/site/Sections";
import { DigitalGlyph } from "@/components/site/Digital";
import { Tight } from "@/components/site/Tight";
import { DIGITAL_CONTACT, DIGITAL_HOME, DIGITAL_SERVICES, digitalServiceHref } from "@/lib/digital";
import s from "@/components/site/site.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DIGITAL_SERVICES.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = DIGITAL_SERVICES.find((x) => x.id === slug);
  if (!d) return {};
  return pageMeta({
    title: `${d.name} | Azuma Digital Solutions`,
    absolute: true,
    description: d.metaDescription,
    path: digitalServiceHref(d.id),
    image: `/og/digital-${d.id}.jpg`,
  });
}

const primary = { label: "Start a project", href: DIGITAL_CONTACT };

/** One digital service, laid out like HiScale's service pages: what's included, steps, fit and FAQ. */
export default async function DigitalServicePage({ params }: Props) {
  const { slug } = await params;
  const d = DIGITAL_SERVICES.find((x) => x.id === slug);
  if (!d) notFound();
  const others = DIGITAL_SERVICES.filter((x) => x.id !== d.id);

  return (
    <>
      <PageHero
        eyebrow={d.group}
        title={d.name}
        lede={d.tagline}
        chips={d.keywords}
        image={d.image}
        imageAlt={d.imageAlt}
        imagePosition="left top"
        home={DIGITAL_HOME}
        crumbs={[{ label: "Services", href: "/digital#services" }, { label: d.short }]}
        primary={primary}
      />
      <main id="main">
        <section className={s.sec} aria-labelledby="included-title">
          <div className={s.in}>
            <div className={s.svcIntro}>
              <span className={s.osIcon}><DigitalGlyph name={d.icon} size={24} strokeWidth={1.8} /></span>
              <p>{d.body}</p>
            </div>
            <div className={s.head}>
              <div>
                <span className={s.eyebrow}>What&apos;s included</span>
                <h2 className={s.h2} id="included-title"><Tight>{"Everything it takes."}</Tight></h2>
              </div>
            </div>
            <div className={s.dsGrid} style={{ "--n": d.features.length } as React.CSSProperties}>
              {d.features.map((f) => (
                <article key={f.title} className={`${s.dsCard} ${s.glass}`}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Steps id="steps" title="How we do it." note="The same four stages on every project, with your sign-off at each one." steps={d.steps} image="/photos/audience-founders.jpg" imageAlt="A team planning a project at a whiteboard" />

        <section className={s.sec} aria-labelledby="fit-title">
          <div className={`${s.in} ${s.sideGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>Is it for you?</span>
              <h2 className={s.h2} id="fit-title"><Tight>{"Right for you if…"}</Tight></h2>
              <ul className={s.fitList}>
                {d.fit.map((f) => (
                  <li key={f}><Check size={18} strokeWidth={2.8} aria-hidden="true" />{f}</li>
                ))}
              </ul>
            </div>
            <div className={s.faqList}>
              {d.faq.map((f, i) => (
                <details key={f.q} className={s.glass} open={i === 0}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true"><Plus size={18} strokeWidth={2.4} /></span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={s.sec} aria-labelledby="more-title" style={{ paddingTop: 0 }}>
          <div className={s.in}>
            <h2 className={s.osGroup} id="more-title">Other services</h2>
            <ul className={s.svcOthers}>
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={digitalServiceHref(o.id)} className={s.glass}>
                    <span className={s.osIcon}><DigitalGlyph name={o.icon} size={20} strokeWidth={1.8} /></span>
                    {o.name}
                    <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCta
          eyebrow="Start a project"
          title={`Talk to us about ${d.short === "Web" ? "your website" : d.name}.`}
          lede="Tell us what you have and what you want it to do. We'll come back with a scope and a fixed price."
          primary={primary}
        />
      </main>
    </>
  );
}
