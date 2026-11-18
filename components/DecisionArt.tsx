import type { DecisionArt as Art } from "@/lib/types";
import s from "./CaseStudy.module.css";

// Line drawings for the "Decisions made upfront" cards. Black strokes, white and
// grey fills, black for anything that belongs to Prime. Same style as the footer drawing.
const ART: Record<Art, React.ReactNode> = {
  name: (
    <>
      <path d="M42 34 C 30 50, 34 66, 54 78" />
      <g transform="rotate(-6 120 80)">
        <path className={s.fw} d="M66 54 H172 a10 10 0 0 1 10 10 V96 a10 10 0 0 1 -10 10 H66 L44 80 Z" />
        <circle cx="60" cy="80" r="4" />
        <text x="122" y="86" className={s.word}>FYERS One</text>
      </g>
      <path d="M196 30 v14 M189 37 h14 M204 112 v10 M199 117 h10" />
    </>
  ),
  whitelist: (
    <>
      <rect className={s.fw} x="60" y="18" width="120" height="126" rx="12" />
      <circle cx="80" cy="42" r="7" /><path d="M96 42 H140" /><path strokeWidth="2.5" d="M152 42 l5 5 l9 -10" />
      <circle cx="80" cy="70" r="7" /><path d="M96 70 H132" /><path strokeWidth="2.5" d="M152 70 l5 5 l9 -10" />
      <g opacity=".3"><circle cx="80" cy="98" r="7" /><path d="M96 98 H136" /><circle cx="80" cy="124" r="7" /><path d="M96 124 H128" /></g>
      <path opacity=".3" d="M152 96 h14 v10 h-14 z M155 96 v-4 a4 4 0 0 1 8 0 v4" />
    </>
  ),
  limits: (
    <>
      <path d="M40 132 H200" />
      <path opacity=".3" d="M40 72 H200" strokeDasharray="5 6" />
      <rect className={s.fg} x="62" y="104" width="26" height="28" rx="4" />
      <rect className={s.fg} x="104" y="88" width="26" height="44" rx="4" />
      <rect className={s.fk} x="146" y="42" width="26" height="90" rx="4" />
      <path d="M159 32 V12 M151 20 l8 -8 l8 8" />
    </>
  ),
  theme: (
    <>
      <rect className={s.fw} x="56" y="24" width="64" height="116" rx="12" />
      <path d="M70 46 H106 M70 58 H96" /><rect className={s.fg} x="70" y="72" width="36" height="24" rx="4" stroke="none" />
      <rect className={s.fk} x="122" y="16" width="64" height="116" rx="12" />
      <g stroke="#fff"><path d="M136 46 H172 M136 58 H162" /><rect x="136" y="72" width="36" height="24" rx="4" /></g>
      <path className={s.fw} stroke="#fff" strokeWidth="1.5" d="M146 28 l4 4 l4 -6 l4 6 l4 -4 v6 h-16 z" />
      <path d="M200 30 v12 M194 36 h12" />
    </>
  ),
  yearly: (
    <>
      <rect className={s.fw} x="62" y="28" width="116" height="108" rx="12" />
      <path d="M62 54 H178 M90 20 v16 M150 20 v16" />
      <g className={s.fg} stroke="none">
        {[74, 94, 114].flatMap((cy) => [86, 109, 132, 155].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />))}
      </g>
      <rect x="72" y="63" width="97" height="62" rx="20" />
    </>
  ),
  badge: (
    <>
      <rect className={s.fw} x="34" y="42" width="78" height="92" rx="12" />
      <circle cx="73" cy="74" r="12" /><path d="M58 104 H88 M62 116 H84" />
      <rect className={s.fk} x="128" y="30" width="78" height="104" rx="12" />
      <g stroke="#fff"><circle cx="167" cy="76" r="12" /><path d="M152 106 H182 M156 118 H178" /></g>
      <path className={s.fw} stroke="#fff" strokeWidth="1.5" d="M157 46 l5 6 l5 -8 l5 8 l5 -6 v10 h-20 z" />
    </>
  ),
};

export default function DecisionArt({ art }: { art: Art }) {
  return (
    <svg className={s.decArt} viewBox="0 0 240 160" aria-hidden="true">
      {ART[art]}
    </svg>
  );
}
