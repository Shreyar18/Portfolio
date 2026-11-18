"use client";

import { useEffect, useRef, useState } from "react";
import { Close } from "./Icons";
import s from "./CaseStudy.module.css";

// Click any image marked data-zoom to see it full size.
// Closes with the × button, Esc, or a click on the dark background.
export default function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLImageElement>("img[data-zoom]")];
    const open = (el: HTMLImageElement) => {
      setImg({ src: el.currentSrc || el.src, alt: el.alt });
      ref.current?.showModal();
      if (ref.current) ref.current.scrollTop = 0;
    };
    const cleanups = targets.map((el) => {
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", `Open image: ${el.alt}`);
      const onClick = () => open(el);
      const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el); } };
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
      {img && <img className={s.viewerImg} src={img.src} alt={img.alt} />}
    </dialog>
  );
}
