"use client";

import { useEffect, useState } from "react";
import s from "./CaseStudy.module.css";

type Item = { id: string; title: string; children?: { id: string; title: string }[] };

// Section menu for a case study: highlights the section you're reading.
// A section's sub-items open beneath it while you're inside that section.
export default function Toc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [activeChild, setActiveChild] = useState<string | undefined>();

  useEffect(() => {
    let ticking = false;
    const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
    const pick = () => {
      ticking = false;
      const line = window.innerHeight * 0.3;
      let current = items[0];
      for (const it of items) if (top(it.id) <= line) current = it;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1];
      let child: string | undefined;
      for (const c of current?.children ?? []) if (top(c.id) <= line) child = c.id;
      setActive(current?.id);
      setActiveChild(child);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(pick); } };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // keep the active chip visible on the phone strip
  useEffect(() => {
    const el = document.querySelector<HTMLAnchorElement>(`[data-toc="${active}"]`);
    const bar = el?.closest("nav");
    if (el && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav className={s.toc} aria-label="Sections">
      {items.map((it, i) => {
        const on = it.id === active;
        return (
          <div key={it.id} className={s.tocGroup}>
            <a href={`#${it.id}`} data-toc={it.id} className={on ? s.tocActive : undefined} aria-current={on && !activeChild ? "true" : undefined}>
              <span className={s.tocNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {it.title}
            </a>
            {on && it.children && it.children.length > 0 && (
              <div className={s.tocSub}>
                {it.children.map((c) => (
                  <a key={c.id} href={`#${c.id}`} className={c.id === activeChild ? s.tocSubActive : undefined} aria-current={c.id === activeChild ? "true" : undefined}>
                    {c.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
