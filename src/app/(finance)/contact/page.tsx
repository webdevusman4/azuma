import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRight, Mail, Phone, Plus } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";
import { WhatsAppLogo } from "@/components/site/icons";
import { Tight } from "@/components/site/Tight";
import { FAQ, SITE } from "@/lib/site";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = pageMeta({
  title: "Contact & Book a Free Consultation",
  description: "Book a free consultation with Azuma Solutions. Call +1 (920) 473-1934, WhatsApp us, or email info@azumasolution.com.",
  path: "/contact",
  image: "/og/contact.jpg",
});

const CHANNELS = [
  { Icon: Phone, label: "Call", value: SITE.phone, href: SITE.tel, external: false },
  { Icon: WhatsAppLogo, label: "WhatsApp", value: "Chat with us", href: SITE.whatsapp, external: true },
  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, external: false },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk numbers."
        lede="Book a free, no-obligation consultation."
        chips={["Free first call", "Phone · WhatsApp · Email", "Clients across the U.S."]}
        image="/photos/audience-international.jpg"
        imageAlt="A business owner on a video call with his advisors"
        crumbs={[{ label: "Contact" }]}
        pill={{ big: "Free", small: "first consultation" }}
        actions={false}
      />
      <main id="main">
        <section className={s.sec} id="book" aria-labelledby="book-title">
          <div className={`${s.in} ${s.contactGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>Book a consultation</span>
              <h2 className={s.h2} id="book-title"><Tight>{"Tell us what you need."}</Tight></h2>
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
              <div className={s.socialRow}>
                {SITE.social.map((x) => (
                  <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className={`${s.sec} ${s.band}`} id="faq" aria-labelledby="faq-title">
          <div className={`${s.in} ${s.sideGrid}`}>
            <div className={s.stick}>
              <span className={s.eyebrow}>FAQ</span>
              <h2 className={s.h2} id="faq-title"><Tight>{"Questions, answered."}</Tight></h2>
              <p className={s.headNote}>Straight answers before you book a call. Anything else, just ask.</p>
              <a className={s.textLink} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                Ask us on WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              </a>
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
