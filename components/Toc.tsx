"use client";

import { useEffect, useState } from "react";
import s from "./CaseStudy.module.css";

// Section menu for a case study: highlights the section you're reading.
export default function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let ticking = false;
    const pick = () => {
      ticking = false;
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1]?.id;
      setActive(current);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(pick); } };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // keep the active chip visible on the phone strip
  useEffect(() => {
    const el = document.querySelector<HTMLAnchorElement>(`[data-toc="${active}"]`);
    const bar = el?.parentElement;
    if (el && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav className={s.toc} aria-label="Sections">
      {items.map((it, i) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          data-toc={it.id}
          className={it.id === active ? s.tocActive : undefined}
          aria-current={it.id === active ? "true" : undefined}
        >
          <span className={s.tocNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          {it.title}
        </a>
      ))}
    </nav>
  );
}
