import Image from "next/image";
import { profile, heroPattern } from "@/content/site";
import RichText from "./RichText";
import { ArrowUpRight } from "./Icons";
import s from "./Hero.module.css";

export default function Hero() {
  const { greeting, title, role, intro, portrait, portraitCaption, links, email } = profile;
  return (
    <section className={s.hero} data-pattern={heroPattern} aria-labelledby="hero-title">
      <div className={s.pattern} aria-hidden="true" />
      <div className={`frame ${s.text}`}>
        <figure className={`${s.polaroid} rise`}>
          <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} priority sizes="(max-width: 760px) 160px, 320px" />
          {portraitCaption && (
            <figcaption>
              {portraitCaption.split(/(?<=\.) /).map((l) => <span key={l}>{l}</span>)}
            </figcaption>
          )}
        </figure>
        <h1 id="hero-title" className="rise">
          <span className={s.greeting}>{greeting}</span>
          <span className={s.title}>
            {title} <span className={s.wave} aria-hidden="true">👋</span>
          </span>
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
