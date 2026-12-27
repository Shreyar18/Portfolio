"use client";
import { useEffect, useRef } from "react";

// A mountain range in text: ridges drawn with / and \, shaded faces dotted, snow left bare near
// the tops, a lower range in front. Small clouds drift across the sky and pass behind the peaks.
// Still with reduced motion; pauses when off screen.
const COLS = 92, ROWS = 21;
const BACK: [number, number][] = [[14, 11], [33, 20], [49, 15], [66, 18], [83, 11]];
const FRONT: [number, number][] = [[6, 5], [24, 8], [44, 6], [58, 9], [78, 7], [90, 4]];

function hb(peaks: [number, number][], b: number) {
  let h = 0;
  for (const [px, ph] of peaks) h = Math.max(h, ph - Math.abs(b - px));
  return h;
}
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const GRID: string[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(" "));
const SKY: boolean[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(true));

function range(peaks: [number, number][], shade: number, lit: number, snow: boolean) {
  for (let x = 0; x < COLS; x++) {
    const a = hb(peaks, x), b = hb(peaks, x + 1);
    const top = Math.max(a, b) - 1;
    const rising = b > a;
    for (let yb = 0; yb <= top; yb++) {
      const y = ROWS - 1 - yb;
      if (y < 0) continue;
      SKY[y][x] = false;
      let ch: string;
      if (yb === top) ch = a === b ? "_" : rising ? "/" : "\\";
      else if (snow && top >= 12 && top - yb <= 2) ch = !rising && hash(x, y) < 0.5 ? "." : " ";
      else if (!rising) ch = hash(x, y) < shade ? (hash(y, x) < 0.5 ? ":" : ".") : " ";
      else ch = hash(x, y) < lit ? "." : " ";
      GRID[y][x] = ch;
    }
  }
}
range(BACK, 0.75, 0.08, true);
for (let x = 0; x < COLS; x++) {
  const t = Math.max(hb(FRONT, x), hb(FRONT, x + 1)) - 1;
  for (let yb = 0; yb <= t; yb++) GRID[ROWS - 1 - yb][x] = " ";
}
range(FRONT, 0.9, 0.25, false);

const BIG = ["   .--.    ", " .(    ).  ", "(___.__)__)"];
const SMALL = ["  .-.   ", " (   ). ", "(__.__) "];
const CLOUDS = [
  { art: BIG, y: 1, speed: 1.1, off: 4 },
  { art: SMALL, y: 6, speed: 0.6, off: 52 },
  { art: BIG, y: 10, speed: 0.8, off: 78 },
];

function frame(t: number) {
  const g = GRID.map((r) => r.slice());
  for (const c of CLOUDS) {
    const w = c.art[0].length, span = COLS + w;
    const cx = Math.floor((c.off + t * c.speed) % span) - w;
    c.art.forEach((line, dy) => {
      for (let i = 0; i < line.length; i++) {
        const x = cx + i, y = c.y + dy;
        if (line[i] !== " " && x >= 0 && x < COLS && SKY[y][x]) g[y][x] = line[i];
      }
    });
  }
  // a faint twinkle on the shaded faces
  const k = Math.floor(t * 4);
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) {
      const ch = g[y][x];
      if ((ch === ":" || ch === ".") && !SKY[y][x] && hash(x + k, y * 5) < 0.04) g[y][x] = ch === ":" ? "." : ":";
    }
  return g.map((r) => r.join("")).join("\n");
}

export default function AsciiRidge({ className }: { className?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = frame(10);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, visible = true, last = 0;
    const start = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || now - last < 100) return;
      last = now;
      el.textContent = frame(10 + (now - start) / 1000);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <pre ref={ref} className={className} aria-hidden="true" />;
}
