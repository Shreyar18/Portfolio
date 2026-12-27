"use client";
import { useEffect, useState } from "react";

// Types each word, holds it, deletes it, then the next. Reduced motion: the first word, still.
export default function TypedWord({ words, className, caretClass }: { words: string[]; className?: string; caretClass?: string }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, n = words[0].length, deleting = false, timer = 0;
    const step = () => {
      const word = words[w];
      if (!deleting && n === word.length) { deleting = true; timer = window.setTimeout(step, 1900); return; }
      if (deleting && n === 0) { deleting = false; w = (w + 1) % words.length; timer = window.setTimeout(step, 260); return; }
      n += deleting ? -1 : 1;
      setText(words[w].slice(0, n));
      timer = window.setTimeout(step, deleting ? 45 : 95);
    };
    timer = window.setTimeout(step, 1900);
    return () => clearTimeout(timer);
  }, [words]);
  return (
    <span className={className} aria-hidden="true">
      <span>{text}<span className={caretClass} /></span>
    </span>
  );
}
