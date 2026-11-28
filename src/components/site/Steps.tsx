"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROCESS } from "@/lib/site";
import { Tight } from "./Tight";
import s from "./site.module.css";

/**
 * "How it works": the heading and a photo stay pinned on the left while the steps scroll on the right.
 * A line fills down the steps as the reader scrolls, and each step lights up as it passes the reading line.
 */
type Step = { title: string; text: string; get?: string };

export default function Steps({
  title = "Four steps from first call to filed.",
  note = "One plan, one team and fees agreed up front, so you always know what happens next.",
  steps = PROCESS,
  image = "/photos/why-team.jpg",
  imageAlt = "The Azuma team reviewing results together around a laptop",
  id = "how",
}: {
  title?: string;
  note?: string;
  steps?: readonly Step[];
  image?: string;
  imageAlt?: string;
  id?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      const id = requestAnimationFrame(() => setActive(steps.length - 1));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const line = window.innerHeight * 0.6;
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        // The fill reads --p directly, so scrolling doesn't re-render React.
        el.style.setProperty("--p", Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(3));
        let a = -1;
        el.querySelectorAll<HTMLElement>("li").forEach((li, i) => {
          const b = li.getBoundingClientRect();
          if (b.top + 40 < line) a = i;
        });
        setActive(a);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps.length]);

  return (
    <section className={`${s.sec} ${s.band}`} id={id} aria-labelledby={`${id}-title`}>
      <div className={`${s.in} ${s.sideGrid}`}>
        <div className={s.stick}>
          <span className={s.eyebrow}>How it works</span>
          <h2 className={s.h2} id={`${id}-title`}><Tight>{title}</Tight></h2>
          <p className={s.headNote}>{note}</p>
          <div className={`${s.sidePhoto} ${s.sidePhotoWide}`}>
            <Image src={image} alt={imageAlt} fill sizes="(max-width: 900px) 92vw, 480px" />
          </div>
        </div>
        <ol className={s.stepsV} ref={ref}>
          <i className={s.stepsFill} aria-hidden="true" />
          {steps.map((p, i) => (
            <li key={p.title} className={i <= active ? s.stepOn : undefined}>
              <span className={s.stepNum} aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.get && <p className={s.stepGet}><b>You get:</b> {p.get}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
