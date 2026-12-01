import Image from "next/image";
import { profile } from "@/content/site";
import RichText from "./RichText";
import { ArrowUpRight } from "./Icons";
import s from "./Hero.module.css";

export default function Hero() {
  const { headline, intro, portrait, portraitCaption, portraitNote, links, email } = profile;
  return (
    <section className={`frame ${s.hero}`} aria-labelledby="hero-title">
      <div className={s.text}>
        <h1 id="hero-title" className={`${s.title} rise`}>
          {headline.lines.map((line, i) => (
            <span key={i} className={s.line}>
              {line}
              {i === headline.lines.length - 1 && (
                <> <em>{headline.emphasis}</em>.</>
              )}
            </span>
          ))}
        </h1>
        <p className={`${s.intro} rise`} style={{ "--d": ".12s" } as React.CSSProperties}>
          <RichText text={intro} />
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
      <div className={s.photoWrap}>
        {portraitNote && (
          <p className={`${s.note} rise`} style={{ "--d": ".5s" } as React.CSSProperties}>
            {portraitNote}
            <svg className={s.arrow} viewBox="0 0 60 70" aria-hidden="true">
              <path d="M8 4 C 6 28, 22 46, 46 58" />
              <path d="M36 60 L 47 59 L 43 48" />
            </svg>
          </p>
        )}
        <figure className={`${s.polaroid} rise`} style={{ "--d": ".08s" } as React.CSSProperties}>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} priority sizes="(max-width: 760px) 70vw, 320px" />
          {portraitCaption && <figcaption>{portraitCaption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
