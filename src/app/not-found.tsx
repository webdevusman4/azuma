import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import CategoryCards from "@/components/site/CategoryCards";
import Shell from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

// No canonical (the root layout's "/" would otherwise apply) and no indexing; Next.js adds noindex for 404s.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on the Azuma Solutions website. Try the home page, our services or the contact page.",
  alternates: {},
};

export default function NotFound() {
  return (
    <Shell side="finance">
      <PageHero eyebrow="404" title="This page doesn't add up." lede="It may have moved. Try one of these instead." crumbs={[{ label: "Not found" }]} actions={false} image="/photos/notfound-compass.jpg" imageAlt="A brass compass lying on a world map" />
      <main id="main">
        <section className={s.sec} aria-label="Popular pages">
          <div className={s.in}>
            <div className={s.cta} style={{ marginBottom: 32 }}>
              <Link className={`${s.btn} ${s.btnN}`} href="/">Go to the home page</Link>
              <Link className={`${s.btn} ${s.btnN}`} href="/contact">Contact us</Link>
            </div>
            <CategoryCards />
          </div>
        </section>
      </main>
    </Shell>
  );
}
