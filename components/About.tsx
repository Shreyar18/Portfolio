"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { about } from "@/content/site";
import s from "./About.module.css";

// On wide screens About pins while you scroll, and her trek photos slide past on the right
// as scrapbook prints. Narrow screens and reduced motion get a row you can swipe.
const TILT = [-4, 3, -2, 5, -3, 2];
const DROP = [0, 8, -4, 6, -6, 4]; // vh, so the prints don't sit on one straight line

export default function About() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current!, tr = track.current!;
    const mq = window.matchMedia("(max-width: 860px), (prefers-reduced-motion: reduce)");
    let travel = 0, raf = 0;

    function measure() {
      if (mq.matches) { sec.style.height = ""; tr.style.transform = ""; return; }
      travel = Math.max(0, tr.scrollWidth - tr.parentElement!.clientWidth);
      sec.style.height = `${travel + window.innerHeight}px`;
      update();
    }
    function update() {
      raf = 0;
      if (mq.matches) return;
      const p = travel ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / travel)) : 0;
      tr.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
      // Each print drifts a little at its own speed
      const mid = tr.parentElement!.getBoundingClientRect();
      const cx = mid.left + mid.width / 2;
      tr.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${(r.left + r.width / 2 - cx) * Number(el.dataset.depth)}px 0`;
      });
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section ref={section} id="about" className={s.about} aria-labelledby="about-title">
      <div className={s.pin}>
        <div className={s.scape} aria-hidden="true">
          <Image className={s.valley} src="/img/coast-mountains.jpg" alt="" width={1536} height={864} sizes="100vw" />
        </div>
        <div className={`frame ${s.inner}`}>
          <div className={s.text}>
            <h2 id="about-title" className="title-lg">{about.title}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? s.lead : s.p}>{p}</p>
            ))}
            <dl className={s.facts}>
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={s.window}>
          <div ref={track} className={s.track}>
            {about.photos.map((ph, i) => (
              <figure
                key={ph.src}
                className={s.print}
                data-wide={ph.width >= ph.height || undefined}
                data-depth={i % 2 ? "0.05" : "-0.04"}
                style={{ rotate: `${TILT[i % TILT.length]}deg`, marginTop: `${DROP[i % DROP.length]}vh` }}
              >
                {i % 2 === 1 && <span className={s.tape} aria-hidden="true" />}
                <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 860px) 60vw, 22vw" style={{ objectPosition: ph.focus }} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
