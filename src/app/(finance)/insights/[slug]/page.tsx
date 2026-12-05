import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lightbulb } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { FinalCta } from "@/components/site/Sections";
import { ARTICLES, BOOK_HREF, FOUNDERS, SITE, articleHref } from "@/lib/site";
import s from "@/components/site/site.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta({
    title: a.title,
    absolute: true,
    description: a.description,
    path: articleHref(slug),
    image: `/og/insights-${slug}.jpg`,
    type: "article",
    article: { publishedTime: a.isoDate, authors: [a.author] },
  });
}

/** Anchor id for an article heading, used by the "In this article" list. */
const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const author = FOUNDERS.find((f) => f.name === a.author);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.isoDate,
    author: { "@type": "Person", name: a.author, jobTitle: author?.role },
    publisher: { "@id": `${SITE.url}/#org` },
    image: `${SITE.url}${a.image}`,
  };

  return (
    <>
      <PageHero
        eyebrow={a.category}
        title={a.title}
        crumbs={[{ label: "Insights", href: "/insights" }, { label: "Article" }]}
        bg={a.image}
        actions={false}
      />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <div className={`${s.in} ${s.artLayout}`}>
        <article className={s.article}>
          <div className={s.byline}>
            {author && (
              <span className={s.byAvatar}>
                <Image src={author.photo} alt="" fill sizes="48px" />
              </span>
            )}
            <div>
              <b>{a.author}</b>
              <small>{author?.role} · <time dateTime={a.isoDate}>{a.date}</time></small>
            </div>
          </div>
          <div className={s.artHero}>
            <Image src={a.image} alt="Tax forms and a pen on a desk" fill priority sizes="(max-width: 900px) 92vw, 760px" />
          </div>
          <div className={s.prose}>
            {a.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} id={headingId(b.text)}>{b.text}</h2>;
              if (b.type === "ul") return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
              if (b.type === "tip") return <p key={i} className={s.tip}><Lightbulb size={20} aria-hidden="true" />{b.text}</p>;
              return <p key={i}>{b.text}</p>;
            })}
            <p className={s.disclaimerNote}>This article is general information, not tax advice for your situation. Book a consultation for advice on your own taxes.</p>
          </div>
        </article>
        <aside className={s.artAside} aria-label="Article tools">
          <div className={s.stick}>
            <nav className={`${s.toc} ${s.glass}`} aria-label="In this article">
              <h2>In this article</h2>
              <ol>
                {a.body.filter((b) => b.type === "h2").map((b) => (
                  <li key={b.text}><a href={`#${headingId(b.text)}`}>{b.text}</a></li>
                ))}
              </ol>
            </nav>
            <div className={s.asideCta}>
              <b>Want this done for you?</b>
              <p>We&apos;ll look at your numbers and show you what applies.</p>
              <Link className={`${s.btn} ${s.btnN}`} href={BOOK_HREF}>Book a free consultation</Link>
            </div>
          </div>
        </aside>
        </div>
        <FinalCta />
      </main>
    </>
  );
}
