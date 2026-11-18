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
      return <h3 className={s.h3}>{b.text}</h3>;
    case "list":
      return (
        <ul className={s.list}>
          {b.items.map((t, i) => <li key={i}><RichText text={t} /></li>)}
        </ul>
      );
    case "figure":
      return (
        <figure className={`${s.figure} ${b.size === "small" ? s.small : ""}`}>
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
    case "steps":
      return (
        <ol className={s.steps}>
          {b.items.map((step, i) => (
            <li key={step.title} className={s.step}>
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
