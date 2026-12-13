"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { artwork, artworkBackdrop } from "@/content/site";
import s from "./Artwork.module.css";

type Item = (typeof artwork.items)[number];

// Illustration work as a spiral-bound sketchbook in a painted garden.
// When the garden scrolls into view it plays once, in order: the garden
// fades in, a closed book settles on the lawn, the cover opens, then the
// illustrations appear. The arrows (or ← →) turn the page with a page-flip.
// Two pages per spread, one on phones. Illustrations drawn from a photo have
// a folded corner: click it, or the picture, to see the original photo.

const PHONE = "(max-width: 640px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(PHONE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const usePhone = () => useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches, () => false);
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Turn = { dir: "next" | "prev"; to: number };

const decoded = new Map<string, Promise<void>>();
function decode(src: string) {
  let p = decoded.get(src);
  if (!p) {
    const img = new window.Image();
    img.src = src;
    p = img.decode().catch(() => undefined);
    decoded.set(src, p);
  }
  return p;
}
/** 0 waiting · 1 garden · 2 closed book · 3 cover opening · 4 open, art showing */
type Stage = 0 | 1 | 2 | 3 | 4;

export default function Artwork() {
  const items = artwork.items;
  const phone = usePhone();
  const per = phone ? 1 : 2;
  const [start, setStart] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [stage, setStage] = useState<Stage>(0);
  const garden = useRef<HTMLDivElement>(null);

  // Play the opening once, when the garden is well into view.
  useEffect(() => {
    const el = garden.current;
    if (!el) return;
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      setStage(4);
      return;
    }
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setStage(1);
        timers.push(window.setTimeout(() => setStage(2), 650));
        timers.push(window.setTimeout(() => setStage(3), 1350));
        timers.push(window.setTimeout(() => setStage(4), 2550));
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  // Once the book is opening, quietly load every picture so page turns never wait on the network.
  useEffect(() => {
    if (stage < 3) return;
    items.forEach((it) => { decode(it.src); if (it.original) decode(it.original.src); });
  }, [stage, items]);

  // Keep the spread aligned when switching between one and two pages.
  const at = per === 2 ? start - (start % 2) : start;
  const last = Math.max(0, Math.ceil(items.length / per) * per - per);

  const go = useCallback(
    (dir: "next" | "prev") => {
      if (turn || stage < 4) return;
      const to = dir === "next" ? at + per : at - per;
      if (to < 0 || to > last) return;
      if (reduceMotion()) return setStart(to);
      // Wait until the pictures it lands on are decoded, so nothing pops in mid-turn
      const srcs = items.slice(Math.min(to, at), Math.max(to, at) + per).map((it) => it.src);
      Promise.all(srcs.map(decode)).then(() => setTurn((cur) => cur ?? { dir, to }));
    },
    [at, per, last, turn, stage, items],
  );

  const finish = () => {
    if (!turn) return;
    setStart(turn.to);
    setTurn(null);
  };

  useEffect(() => setTurn(null), [per]);

  if (!items.length) return null;

  const toggle = (src: string) => setShown((m) => ({ ...m, [src]: !m[src] }));
  const page = (i: number, interactive = true) =>
    items[i] ? <Plate item={items[i]} original={!!shown[items[i].src]} onToggle={interactive ? () => toggle(items[i].src) : undefined} /> : <div className={s.blank} />;

  // While a leaf is turning, the pages underneath already show where it lands.
  const left = turn?.dir === "prev" ? turn.to : at;
  const right = turn?.dir === "next" ? turn.to + 1 : at + 1;
  const solo = turn ? (turn.dir === "next" ? turn.to : at) : at;

  return (
    <section id="art" className={s.art} aria-labelledby="art-title">
      <h2 id="art-title" className="frame title-lg">{artwork.title}</h2>
      <div
        ref={garden}
        className={s.garden}
        data-backdrop={artworkBackdrop}
        data-stage={stage}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go("next");
          if (e.key === "ArrowLeft") go("prev");
        }}
      >
        <div className={s.scene} aria-hidden="true" />
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="wireGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f5f7" />
              <stop offset="0.45" stopColor="#a3a7ae" />
              <stop offset="0.7" stopColor="#5b5f66" />
              <stop offset="1" stopColor="#c4c7cc" />
            </linearGradient>
          </defs>
        </svg>
        <Butterflies />
        <div className={s.lawn}>
          <div className={`${s.book} ${per === 1 ? s.single : ""}`} data-turning={turn?.dir}>
            <div className={s.stack} aria-hidden="true" />
            {per === 2 ? (
              <>
                <div className={`${s.page} ${s.left}`}>{page(left)}</div>
                <div className={`${s.page} ${s.right}`}>{page(right)}</div>
                {turn && (
                  <div className={`${s.leaf} ${turn.dir === "next" ? s.leafNext : s.leafPrev}`} onAnimationEnd={finish} aria-hidden="true">
                    <div className={`${s.face} ${s.front}`}>{page(turn.dir === "next" ? at + 1 : at, false)}</div>
                    <div className={`${s.face} ${s.back}`}>{page(turn.dir === "next" ? turn.to : turn.to + 1, false)}</div>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className={`${s.page} ${s.solo}`}>{page(solo)}</div>
                {turn && (
                  <div className={`${s.leaf} ${s.leafSolo} ${turn.dir === "next" ? s.soloNext : s.soloPrev}`} onAnimationEnd={finish} aria-hidden="true">
                    <div className={`${s.face} ${s.front}`}>{page(turn.dir === "next" ? at : turn.to, false)}</div>
                    <div className={`${s.face} ${s.back}`} />
                  </div>
                )}
              </>
            )}
            <div className={s.spiral} aria-hidden="true">
              {Array.from({ length: per === 2 ? 17 : 13 }, (_, i) => (
                <svg key={i} className={s.ring} viewBox="0 0 40 14">
                  <circle className={s.hole} cx="5" cy="10" r="2.2" />
                  <circle className={s.hole} cx="35" cy="10" r="2.2" />
                  <path className={s.wireShadow} d="M5 11.5 C5 4, 35 4, 35 11.5" />
                  <path className={s.wire} d="M5 10 C5 1.5, 35 1.5, 35 10" />
                </svg>
              ))}
            </div>
            {stage < 4 && (
              <div className={s.cover} aria-hidden="true">
                <div className={`${s.face} ${s.coverFront}`}>
                  <div className={s.coverTitle}>
                    <Emblem />
                    <span>Sireya.design</span>
                  </div>
                </div>
                <div className={`${s.face} ${s.coverBack}`} />
              </div>
            )}
          </div>
        </div>

        <div className={s.controls}>
          <button type="button" className={s.turn} onClick={() => go("prev")} disabled={at === 0 || stage < 4} aria-label="Previous page">
            <Arrow dir="left" />
          </button>
          <button type="button" className={s.turn} onClick={() => go("next")} disabled={at >= last || stage < 4} aria-label="Next page">
            <Arrow dir="right" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {per === 2 ? `Pages ${at + 1} and ${Math.min(at + 2, items.length)} of ${items.length}` : `Page ${at + 1} of ${items.length}`}
        </p>
      </div>
    </section>
  );
}

function Plate({ item, original, onToggle }: { item: Item; original: boolean; onToggle?: () => void }) {
  const has = !!item.original;
  return (
    <figure className={`${s.plate} ${has && original ? s.showOriginal : ""}`}>
      <div className={s.frameImg} onClick={has ? onToggle : undefined} style={has && onToggle ? { cursor: "pointer" } : undefined}>
        <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 640px) 80vw, 460px" loading="eager" />
        {item.original && (
          <Image
            className={s.original}
            src={item.original.src}
            alt={original ? item.original.alt : ""}
            width={item.original.width}
            height={item.original.height}
            sizes="(max-width: 640px) 80vw, 460px"
          />
        )}
      </div>
      {has && onToggle && (
        <button type="button" className={s.corner} onClick={onToggle} aria-pressed={original} aria-label={original ? "Show the illustration" : "Show the original photo"}>
          <span className={s.cornerFold} aria-hidden="true">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 5.5h2l1.2-1.8h4.6l1.2 1.8h2v7h-11z" />
              <circle cx="8" cy="9" r="2.2" />
            </svg>
          </span>
        </button>
      )}
    </figure>
  );
}

// A small pressed flower on the cloth cover.
function Emblem() {
  return (
    <svg viewBox="0 0 60 60" width="40" height="40" fill="none" stroke="#d9c48f" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="30" cy="30" r="26" opacity="0.6" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="30" cy="20" rx="5" ry="9" transform={`rotate(${r} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="3.5" fill="#d9c48f" stroke="none" />
    </svg>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "left" ? <path d="M12 4.5 6.5 10l5.5 5.5" /> : <path d="M8 4.5l5.5 5.5L8 15.5" />}
    </svg>
  );
}

// A few butterflies drifting over the garden. Two fly behind the book, two in front.
const WINGS: [string, string][] = [["#f2d27a", "#c9a24a"], ["#f6f1e6", "#b8b0a0"], ["#a9c3e8", "#6f8fbf"], ["#f0b593", "#c98463"]];

function Butterflies() {
  return (
    <div className={s.flutter} aria-hidden="true">
      {WINGS.map(([fill, edge], i) => (
        <span key={i} className={`${s.fly} ${s[`fly${i}`]}`}>
          <span className={s.bob}>
            <svg className={s.butterfly} viewBox="-20 -16 40 32">
              <g className={s.wingL}>
                <path d="M-1 -1 C-8 -15, -20 -13, -17 -3 C-15 2, -7 2, -1 1 Z" fill={fill} stroke={edge} strokeWidth="0.8" />
                <path d="M-1 1 C-9 3, -15 11, -9 13 C-5 14, -2 8, -1 2 Z" fill={fill} stroke={edge} strokeWidth="0.8" />
                <circle cx="-11" cy="-6" r="1.6" fill={edge} opacity="0.55" />
              </g>
              <g className={s.wingR}>
                <path d="M1 -1 C8 -15, 20 -13, 17 -3 C15 2, 7 2, 1 1 Z" fill={fill} stroke={edge} strokeWidth="0.8" />
                <path d="M1 1 C9 3, 15 11, 9 13 C5 14, 2 8, 1 2 Z" fill={fill} stroke={edge} strokeWidth="0.8" />
                <circle cx="11" cy="-6" r="1.6" fill={edge} opacity="0.55" />
              </g>
              <ellipse cx="0" cy="1" rx="1.1" ry="7" fill="#3b3128" />
              <path d="M-0.5 -5.5 C-2 -9, -4 -11, -5 -12 M0.5 -5.5 C2 -9, 4 -11, 5 -12" stroke="#3b3128" strokeWidth="0.6" fill="none" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
