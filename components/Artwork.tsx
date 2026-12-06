import Image from "next/image";
import { artwork } from "@/content/site";
import s from "./Artwork.module.css";

// A strip of illustration and brand work that drifts past on its own.
// Pauses on hover; with reduced motion it becomes a row you can scroll.
// Where there's a reference photo, hovering (or focusing) a tile reveals it.
export default function Artwork() {
  const items = artwork.items;
  const dev = process.env.NODE_ENV !== "production";
  if (!items.length && !dev) return null;

  const tiles = items.length
    ? items.map((img) => (
        <figure key={img.src} className={`${s.tile} ${img.original ? s.hasOriginal : ""}`} tabIndex={img.original ? 0 : undefined}>
          <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="320px" />
          {img.original && (
            <Image className={s.original} src={img.original.src} alt={img.original.alt} width={img.original.width} height={img.original.height} sizes="320px" />
          )}
        </figure>
      ))
    : Array.from({ length: 6 }, (_, i) => (
        <figure key={i} className={`${s.tile} ${s.placeholder}`}>To come: artwork {i + 1}</figure>
      ));

  return (
    <section id="art" className={s.art} aria-labelledby="art-title">
      <h2 id="art-title" className="frame title-lg">{artwork.title}</h2>
      <div className={s.viewport}>
        <div className={s.track}>
          <div className={s.set}>{tiles}</div>
          {/* second copy makes the loop seamless; hidden from screen readers */}
          <div className={s.set} aria-hidden="true">{tiles}</div>
        </div>
      </div>
    </section>
  );
}
