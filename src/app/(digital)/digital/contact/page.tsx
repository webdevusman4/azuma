import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Mail, Phone, Plus } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";
import { WhatsAppLogo } from "@/components/site/icons";
import { Tight } from "@/components/site/Tight";
import { DIGITAL_HOME, DIGITAL_SERVICES } from "@/lib/digital";
import { SITE } from "@/lib/site";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = pageMeta({
  title: "Start a Project | Azuma Digital Solutions",
  description: "Tell us about your website, store, app or marketing. Call, WhatsApp or send the form and we'll reply with a scope and a fixed price.",
  path: "/digital/contact",
  image: "/og/digital-contact.jpg",
  absolute: true,
});

const CHANNELS = [
  { Icon: Phone, label: "Call", value: SITE.phone, href: SITE.tel, external: false },
  { Icon: WhatsAppLogo, label: "WhatsApp", value: "Chat with us", href: SITE.whatsapp, external: true },
  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, external: false },
];

// The first two answers are from the HiScale FAQ; prices are left out until they are confirmed for Azuma.
const FAQ = [
  { q: "Can you take over an existing codebase or store?", a: "Yes. We begin with a code audit to assess security, database tenancy, and dependencies before agreeing on an iterative roadmap." },
  { q: "Who owns the code and intellectual property?", a: "You do. 100% of all repositories, deployment environments, databases, and assets belong directly to your company." },
  { q: "Do you also run the marketing after launch?", a: "Yes. The same team can run your social media, ads and LinkedIn, so the site and the campaigns share one plan." },
];

export default function DigitalContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you want to build."
        lede="A short call, then a written scope and a fixed price."
        chips={["Free first call", "Fixed quotes", "You own the code"]}
        image="/photos/digital-contact.jpg"
        imageAlt="A video call with a team on a laptop beside a coffee mug"
        pill={{ big: "Free", small: "first call" }}
        home={DIGITAL_HOME}
        crumbs={[{ label: "Contact" }]}
        actions={false}
      />
      <main id="main">
        <section className={s.sec} id="start" aria-labelledby="start-title">
          <div className={`${s.in} ${s.contactGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>Start a project</span>
              <h2 className={s.h2} id="start-title"><Tight>{"Let's get it built."}</Tight></h2>
              <ul className={s.channels}>
                {CHANNELS.map(({ Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={s.glass}>
                      <span><Icon size={22} /></span>
                      <div><small>{label}</small><b>{value}</b></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm
              services={DIGITAL_SERVICES.map((d) => d.name)}
              submitLabel="Send project details"
              placeholder="What you have today, what you want built or grown, and any deadline."
            />
          </div>
        </section>

        <section className={`${s.sec} ${s.band}`} id="faq" aria-labelledby="faq-title">
          <div className={`${s.in} ${s.sideGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>FAQ</span>
              <h2 className={s.h2} id="faq-title"><Tight>{"Before you ask."}</Tight></h2>
            </div>
            <div className={s.faqList}>
              {FAQ.map((f, i) => (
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
      </main>
    </>
  );
}
