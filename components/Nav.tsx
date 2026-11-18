import Link from "next/link";
import { nav, profile } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import s from "./Nav.module.css";

export default function Nav() {
  return (
    <header className={s.wrap}>
      <div className={s.pill}>
        <Link href="/" className={s.logo} aria-label={`${profile.name}, home`}>
          sr<span className={s.dot} aria-hidden="true" />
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
