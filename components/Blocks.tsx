import Image from "next/image";
import type { Block } from "@/lib/types";
import RichText from "./RichText";
import DecisionArt from "./DecisionArt";
import s from "./CaseStudy.module.css";

// Renders case study content. One component per block type in lib/types.ts.
export default function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => <BlockView key={i} block={b} />)}</>;
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case "p":
      return <p className={b.lead ? s.lead : s.p}><RichText text={b.text} /></p>;
    case "h3":
      return <h3 id={b.id} className={`${s.h3} ${b.id ? s.anchor : ""}`}>{b.text}</h3>;
    case "list":
      return (
        <ul className={s.list}>
          {b.items.map((t, i) => <li key={i}><RichText text={t} /></li>)}
        </ul>
      );
    case "figure":
      return (
        <figure className={s.figureWrap}>
          <div className={`${s.figure} ${b.size === "small" ? s.small : ""}`}>
            {b.images.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                data-zoom
                sizes={b.size === "small" ? "(max-width: 760px) 90vw, 480px" : "(max-width: 760px) 100vw, 800px"}
                style={img.maxWidth ? { maxWidth: `min(100%, ${img.maxWidth}px)` } : undefined}
              />
            ))}
          </div>
          {b.caption && <figcaption className={s.caption}>{b.caption}</figcaption>}
        </figure>
      );
    case "figureCards":
      return (
        <figure className={s.figureWrap}>
          <div className={s.figCards}>
            {b.cards.map((card, ci) => (
              <div key={ci} className={s.figCard} style={card.background ? { background: card.background } : undefined}>
                {card.images.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    data-zoom
                    sizes="(max-width: 760px) 90vw, 400px"
                    style={img.maxWidth ? { maxWidth: `min(100%, ${img.maxWidth}px)` } : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
          {b.caption && <figcaption className={s.caption}>{b.caption}</figcaption>}
        </figure>
      );
    case "roleTeam":
      return (
        <div className={s.roleTeam}>
          <div>
            <h3 className={s.h3}>Role</h3>
            <p className={s.p}><RichText text={b.role} /></p>
          </div>
          <div>
            <h3 className={s.h3}>Team</h3>
            <ul className={s.team}>{b.team.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      );
    case "facts":
      return (
        <dl className={s.factCard}>
          {b.items.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              {Array.isArray(f.value)
                ? f.value.map((v) => <dd key={v}>{v}</dd>)
                : <dd><RichText text={f.value} /></dd>}
            </div>
          ))}
        </dl>
      );
    case "outcomes":
      return (
        <ul className={s.outcomes}>
          {b.items.map((o) => <li key={o.label}><strong>{o.value}</strong><span>{o.label}</span></li>)}
        </ul>
      );
    case "decisions":
      return (
        <ol className={s.decisions}>
          {b.items.map((d, i) => (
            <li key={i} className={s.dec}>
              <DecisionArt art={d.art} />
              <p><RichText text={d.text} /></p>
            </li>
          ))}
        </ol>
      );
    case "illustrated":
      return (
        <ul className={s.illustrated}>
          {b.items.map((d) => (
            <li key={d.title} className={s.dec}>
              {d.image ? (
                <Image className={s.decImg} src={d.image.src} alt={d.image.alt} width={d.image.width} height={d.image.height} sizes="(max-width: 760px) 50vw, 400px" />
              ) : d.art ? (
                <DecisionArt art={d.art} />
              ) : null}
              <div className={s.illBody}>
                <h3 className={s.illTitle}>{d.title}</h3>
                <p><RichText text={d.text} /></p>
              </div>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <ol className={s.cards}>
          {b.items.map((c, i) => (
            <li key={c.title} className={s.cardItem}>
              <span className={s.cardNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={s.cardTitle}>{c.title}</h3>
              <p className={s.p}><RichText text={c.text} /></p>
            </li>
          ))}
        </ol>
      );
    case "video":
      return (
        <figure className={s.figureWrap}>
          <div className={`${s.figure} ${s.videoBox}`}>
            <video
              src={b.src}
              poster={b.poster}
              width={b.width}
              height={b.height}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={b.label}
              data-zoom
            />
          </div>
          {b.caption && <figcaption className={s.caption}>{b.caption}</figcaption>}
        </figure>
      );
    case "placeholder":
      if (process.env.NODE_ENV === "production") return null;
      return (
        <figure className={s.figureWrap}>
          <div className={s.placeholder}>To come: {b.label}</div>
          {b.caption && <figcaption className={s.caption}>{b.caption}</figcaption>}
        </figure>
      );
    case "steps":
      return (
        <ol className={s.steps}>
          {b.items.map((step, i) => (
            <li key={step.title} id={step.id} className={`${s.step} ${s.anchor}`}>
              <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
              <div className={s.stepBody}>
                <h3 className={s.stepTitle}>{step.title}</h3>
                <Blocks blocks={step.blocks} />
              </div>
            </li>
          ))}
        </ol>
      );
  }
}
