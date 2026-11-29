import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import CategoryCards from "@/components/site/CategoryCards";
import Shell from "@/components/site/Shell";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = { title: "Page not found" };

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
