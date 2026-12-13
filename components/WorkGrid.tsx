import Image from "next/image";
import Link from "next/link";
import { work } from "@/content/work";
import { getCaseStudy } from "@/content/case-studies";
import type { CardMedia, WorkCard as Card } from "@/lib/types";
import { ArrowUpRight } from "./Icons";
import { InsightsMock, OnboardingMock, TransferMock, WealthMock } from "./Mocks";
import s from "./WorkGrid.module.css";

export default function WorkGrid() {
  return (
    <section id="work" className="frame section" aria-labelledby="work-title">
      <h2 id="work-title" className="title-lg">Selected work</h2>
      <div className={s.grid}>
        {work.filter((c) => !c.hidden).map((card, i) => (
          <div key={card.slug} style={{ "--i": i } as React.CSSProperties}><WorkCard card={card} /></div>
        ))}
      </div>
    </section>
  );
}

function WorkCard({ card }: { card: Card }) {
  const cta =
    card.target.kind === "case" ? "Read case study" : card.target.kind === "external" ? "Read the article" : "Coming soon";
  const body = (
    <>
      <div className={s.media}><Media media={card.media} lead /></div>
      <div className={s.body}>
        <div className={s.text}>
          <h3 className={s.title}>{card.title}</h3>
          {card.summary && <p className={s.summary}>{card.summary}</p>}
          {card.result && (
            <p className={s.result}><b>{card.result.value}</b> {card.result.label}</p>
          )}
        </div>
        {card.target.kind === "soon" ? (
          <span className={s.soon}>{cta}</span>
        ) : (
          <span className={s.ctaLabel}>
            {cta}
            {card.target.kind === "external" && <ArrowUpRight size={14} />}
          </span>
        )}
      </div>
    </>
  );
  const cls = s.card;
  if (card.target.kind === "case") {
    // Fail the build rather than ship a card that leads to a 404.
    if (!getCaseStudy(card.slug)) throw new Error(`Work card "${card.slug}" links to a case study that doesn't exist in content/case-studies.`);
    return <Link href={`/work/${card.slug}/`} className={cls} data-card>{body}</Link>;
  }
  if (card.target.kind === "external") {
    return <a href={card.target.href} target="_blank" rel="noopener" className={cls} data-card>{body}</a>;
  }
  return <article className={`${cls} ${s.isSoon}`} data-card>{body}</article>;
}

function Media({ media, lead }: { media: CardMedia; lead?: boolean }) {
  if (media.kind === "video") {
    return (
      <video className={s.fill} src={media.src} poster={media.poster} autoPlay muted loop playsInline aria-label={media.label} />
    );
  }
  if (media.kind === "mock") {
    const M = { insights: InsightsMock, onboarding: OnboardingMock, wealth: WealthMock, transfer: TransferMock }[media.mock];
    return <div className={s.mock}><M /></div>;
  }
  const { image, background } = media;
  return (
    <div className={s.imageWrap} style={background ? { background } : undefined}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={background ? s.contain : s.fill}
        sizes={lead ? "(max-width: 760px) 100vw, 1000px" : "(max-width: 760px) 100vw, 500px"}
        priority={lead}
      />
    </div>
  );
}
