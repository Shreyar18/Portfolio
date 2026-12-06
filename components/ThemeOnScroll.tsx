"use client";

import { useEffect } from "react";

// The page turns dark once Selected work reaches the top of the screen (the hero is gone),
// and light again as the section ends. Colours come from the tokens in globals.css.
export default function ThemeOnScroll({ target = "work" }: { target?: string }) {
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const root = document.documentElement;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      // Dark only once the section has reached the top (the hero has scrolled away),
      // and back to light when its end passes the middle of the screen.
      const dark = r.top <= window.innerHeight * 0.15 && r.bottom > window.innerHeight * 0.5;
      if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.theme;
    };
  }, [target]);
  return null;
}
