import Image from "next/image";
import { profile } from "@/content/site";
import RichText from "./RichText";
import { ArrowUpRight } from "./Icons";
import s from "./Hero.module.css";

export default function Hero() {
  const { headline, intro, portrait, links, email } = profile;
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
      <figure className={`${s.photo} rise`} style={{ "--d": ".08s" } as React.CSSProperties}>
        <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} priority />
      </figure>
    </section>
  );
}
