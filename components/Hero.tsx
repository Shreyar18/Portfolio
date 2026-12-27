import { profile, heroPattern } from "@/content/site";
import RichText from "./RichText";
import { ArrowUpRight } from "./Icons";
import AsciiRidge from "./AsciiRidge";
import TypedWord from "./TypedWord";
import s from "./Hero.module.css";

// "SHREYA IS" | text-art mountains with drifting clouds | a word that types itself (her pick, 15 Dec 2026).
export default function Hero() {
  const { lead, words, role, intro, links, email } = profile;
  const spoken = `${lead} ${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
  return (
    <section className={s.hero} data-pattern={heroPattern} aria-labelledby="hero-title">
      <div className={s.pattern} aria-hidden="true" />
      <div className={`frame ${s.text}`}>
        <h1 id="hero-title" className={`${s.line} rise`}>
          <span className="sr-only">{spoken}</span>
          <span className={s.lead} aria-hidden="true">{lead}</span>
          <AsciiRidge className={s.art} />
          <TypedWord words={words} className={s.typed} caretClass={s.caret} />
        </h1>
        <p className={`${s.intro} rise`} style={{ "--d": ".12s" } as React.CSSProperties}>
          <RichText text={role} />. <RichText text={intro} />
        </p>
        <div className={`${s.ctas} rise`} style={{ "--d": ".2s" } as React.CSSProperties}>
          <a className={`${s.btn} ${s.solid}`} href={links.linkedin} target="_blank" rel="noopener">
            Connect on LinkedIn <ArrowUpRight />
          </a>
          <a className={s.btn} href={`mailto:${email}`}>
            Email me <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
