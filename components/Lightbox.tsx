"use client";

import { useEffect, useRef, useState } from "react";
import { Close } from "./Icons";
import s from "./CaseStudy.module.css";

// Click any image or video marked data-zoom to see it full size.
// Closes with the × button, Esc, or a click on the dark background.
export default function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [img, setImg] = useState<{ src: string; alt: string; video?: boolean } | null>(null);

  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLImageElement | HTMLVideoElement>("[data-zoom]")];
    const open = (el: HTMLImageElement | HTMLVideoElement) => {
      if (el instanceof HTMLVideoElement) setImg({ src: el.currentSrc || el.src, alt: el.getAttribute("aria-label") ?? "", video: true });
      else setImg({ src: el.currentSrc || el.src, alt: el.alt });
      ref.current?.showModal();
      if (ref.current) ref.current.scrollTop = 0;
    };
    const cleanups = targets.map((el) => {
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", el instanceof HTMLVideoElement ? `Open video: ${el.getAttribute("aria-label") ?? ""}` : `Open image: ${el.alt}`);
      const onClick = () => open(el);
      const onKey = (e: Event) => { const k = (e as KeyboardEvent).key; if (k === "Enter" || k === " ") { e.preventDefault(); open(el); } };
      el.addEventListener("click", onClick);
      el.addEventListener("keydown", onKey);
      return () => { el.removeEventListener("click", onClick); el.removeEventListener("keydown", onKey); };
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <dialog
      ref={ref}
      className={s.viewer}
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
      onClose={() => setImg(null)}
    >
      <button type="button" className={s.viewerClose} aria-label="Close image" onClick={() => ref.current?.close()}>
        <Close />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {img && !img.video && <img className={s.viewerImg} src={img.src} alt={img.alt} />}
      {img?.video && (
        <video className={s.viewerImg} src={img.src} aria-label={img.alt} autoPlay muted loop playsInline controls />
      )}
    </dialog>
  );
}
