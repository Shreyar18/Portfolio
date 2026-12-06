"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav, profile } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import s from "./Nav.module.css";

// Full-width bar at the top of the page; once you scroll it tucks into a pill.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${s.wrap} ${scrolled ? s.scrolled : ""}`}>
      <div className={s.pill}>
        <Link href="/" className={s.logo} aria-label={`${profile.name}, home`}>
          <Image className={s.avatar} src={profile.avatar.src} alt="" width={64} height={64} priority />
          Shreya
        </Link>
        <nav aria-label="Primary" className={s.links}>
          {nav.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <a className={s.resume} href={profile.links.resume} target="_blank" rel="noopener">
          Resume <ArrowUpRight size={12} />
        </a>
      </div>
    </header>
  );
}
