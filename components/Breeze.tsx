"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Footer.module.css";

// The footer drawing, with a breeze: every 7s a gust bends the plant, the lock
// of hair and the cat's tail. Each frame redraws the picture on a canvas and
// shifts only the pixels inside three areas, by amounts read from grey "maps"
// (/img/breeze-*.png: mid-grey = still, brighter = moves more).
// The plain image stays visible if the canvas can't draw (or motion is reduced).

const SRC_W = 1380;
const SRC_H = 720;
const CYCLE = 7000;
const CURVES: Record<"plant" | "hair" | "tail", [number, number][]> = {
  plant: [[0, 0], [0.12, 34], [0.2, 18], [0.28, 28], [0.4, -6], [0.52, 4], [0.62, 0], [1, 0]],
  hair: [[0, 0], [0.08, 0], [0.2, 26], [0.28, 14], [0.36, 21], [0.48, -4], [0.58, 0], [1, 0]],
  tail: [[0, 0], [0.14, 0], [0.22, -30], [0.3, 20], [0.38, -22], [0.46, 9], [0.54, 0], [0.8, 0], [0.85, -14], [0.9, 0], [1, 0]],
};
const ease = (t: number) => t * t * (3 - 2 * t);
function at(curve: [number, number][], t: number) {
  for (let i = 1; i < curve.length; i++) {
    const [t1, v1] = curve[i];
    if (t <= t1) {
      const [t0, v0] = curve[i - 1];
      return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0 || 1));
    }
  }
  return 0;
}
const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = fail;
    im.src = src;
  });

export default function Breeze() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let W = 0, H = 0, raf = 0, running = false, visible = false, cancelled = false;
    let src: ImageData | null = null, out: ImageData | null = null;
    let idx = new Uint32Array(0), wP = new Float32Array(0), wH = wP, wT = wP;
    let imgs: Record<"art" | "plant" | "hair" | "tail", HTMLImageElement> | null = null;

    const weights = (map: HTMLImageElement) => {
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const g = c.getContext("2d")!;
      g.drawImage(map, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data;
      const w = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) { const v = (d[i * 4] - 128) / 127; w[i] = Math.abs(v) < 0.01 ? 0 : v; }
      return w;
    };

    const draw = (now: number) => {
      if (!src || !out) return;
      const t = (now % CYCLE) / CYCLE, k = W / SRC_W;
      const p = at(CURVES.plant, t) * k, h = at(CURVES.hair, t) * k, tl = at(CURVES.tail, t) * k;
      const sd = src.data, o = out.data;
      for (let n = 0; n < idx.length; n++) {
        const i = idx[n], y = (i / W) | 0, x = i - y * W;
        let sx = x - (wP[i] * p + wH[i] * h + wT[i] * tl);
        if (sx < 0) sx = 0; else if (sx > W - 1.001) sx = W - 1.001;
        const x0 = sx | 0, f = sx - x0, a = (y * W + x0) * 4, b = a + 4, j = i * 4;
        o[j] = sd[a] + (sd[b] - sd[a]) * f;
        o[j + 1] = sd[a + 1] + (sd[b + 1] - sd[a + 1]) * f;
        o[j + 2] = sd[a + 2] + (sd[b + 2] - sd[a + 2]) * f;
        o[j + 3] = sd[a + 3] + (sd[b + 3] - sd[a + 3]) * f;
      }
      ctx.putImageData(out, 0, 0);
    };

    const setup = () => {
      const box = canvas.getBoundingClientRect().width;
      if (box < 40 || !imgs) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(box * dpr);
      H = Math.round((W * SRC_H) / SRC_W);
      canvas.width = W; canvas.height = H;
      ctx.fillStyle = getComputedStyle(canvas.closest("footer") ?? document.body).backgroundColor;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(imgs.art, 0, 0, W, H);
      src = ctx.getImageData(0, 0, W, H);
      out = ctx.createImageData(W, H);
      out.data.set(src.data);
      wP = weights(imgs.plant); wH = weights(imgs.hair); wT = weights(imgs.tail);
      const list: number[] = [];
      for (let i = 0; i < W * H; i++) if (wP[i] || wH[i] || wT[i]) list.push(i);
      idx = Uint32Array.from(list);
      draw(performance.now());
      // Some browsers blank canvas read-back; only switch over if the drawing is really there.
      let bright = 0;
      for (let k = 0; k < src.data.length; k += 16) if (src.data[k] > 180 && src.data[k + 1] > 180) bright++;
      setLive(bright >= 500);
      return true;
    };

    const frame = (now: number) => { if (!running) return; draw(now); raf = requestAnimationFrame(frame); };
    const sync = () => {
      const go = visible && !!src;
      if (go && !running) { running = true; raf = requestAnimationFrame(frame); }
      if (!go) { running = false; cancelAnimationFrame(raf); }
    };

    let ro: ResizeObserver | undefined, io: IntersectionObserver | undefined, lastW = 0;
    Promise.all(["/img/footer-desk.png", "/img/breeze-plant.png", "/img/breeze-hair.png", "/img/breeze-tail.png"].map(load))
      .then(([art, plant, hair, tail]) => {
        if (cancelled) return;
        imgs = { art, plant, hair, tail };
        const refit = () => {
          const w = canvas.getBoundingClientRect().width;
          if (Math.abs(w - lastW) < 2) return;
          if (setup()) { lastW = w; sync(); }
        };
        refit();
        ro = new ResizeObserver(refit);
        ro.observe(canvas.parentElement!);
        io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
        io.observe(canvas);
      })
      .catch(() => { /* the still picture stays */ });

    return () => { cancelled = true; running = false; cancelAnimationFrame(raf); ro?.disconnect(); io?.disconnect(); };
  }, []);

  return (
    <figure className={`${s.art} ${live ? s.live : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={s.still}
        src="/img/footer-desk.png"
        alt="Line drawing of me at my laptop, chin in hand, with a plant on one side and a cat asleep on a stack of books on the other"
        width={SRC_W}
        height={SRC_H}
        loading="lazy"
      />
      <canvas ref={canvasRef} className={s.canvas} width={SRC_W} height={SRC_H} aria-hidden="true" />
    </figure>
  );
}
