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
  // Same character twice: a basic user, then the same person as a Prime member.
  basicUser: (
    <>
      <path className={s.fw} d="M78 162 C 80 84, 160 84, 162 162 Z" />
      <path d="M112 101 L120 112 L128 101" />
      <circle className={s.fw} cx="120" cy="70" r="24" />
      <path className={s.fk} d="M96 72 C 92 38, 148 38, 144 72 C 138 58, 116 50, 96 72 Z" />
      <circle className={s.fk} stroke="none" cx="111" cy="76" r="2.2" />
      <circle className={s.fk} stroke="none" cx="129" cy="76" r="2.2" />
      <path d="M113 85 Q120 89 127 85" />
      <circle className={s.fg} cx="172" cy="118" r="15" />
      <path strokeWidth="1.6" d="M165 118 h14 v10 h-14 z M168 118 v-4 a4 4 0 0 1 8 0 v4" />
    </>
  ),
  primeUser: (
    <>
      <path className={s.fk} d="M78 162 C 80 84, 160 84, 162 162 Z" />
      <path stroke="#fff" d="M112 101 L120 112 L128 101" />
      <circle className={s.fw} cx="120" cy="70" r="24" />
      <path className={s.fk} d="M96 72 C 92 38, 148 38, 144 72 C 138 58, 116 50, 96 72 Z" />
      <circle className={s.fk} stroke="none" cx="111" cy="76" r="2.2" />
      <circle className={s.fk} stroke="none" cx="129" cy="76" r="2.2" />
      <path d="M112 84 Q120 92 128 84" />
      <path className={s.fw} d="M105 50 l5 -16 l10 10 l10 -10 l5 16 z" />
      <path d="M172 40 v14 M165 47 h14 M64 92 v10 M59 97 h10 M180 104 v8 M176 108 h8" />
    </>
  ),
  // Constraint 1: one yearly plan, pinned in place (a calendar with a lock).
  pricingFixed: (
    <>
      <rect className={s.fw} x="58" y="30" width="112" height="104" rx="12" />
      <path d="M58 56 H170 M86 22 v16 M142 22 v16" />
      <g className={s.fg} stroke="none">
        {[74, 92, 110].flatMap((cy) => [82, 104, 126, 148].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />))}
      </g>
      <rect x="72" y="65" width="88" height="54" rx="18" />
      <circle className={s.fk} cx="172" cy="122" r="20" />
      <path stroke="#fff" strokeWidth="2" d="M163 122 h18 v12 h-18 z M167 122 v-5 a5 5 0 0 1 10 0 v5" />
    </>
  ),
  // Constraint 2: saved items above the new limit get locked.
  lockRisk: (
    <>
      <rect className={s.fw} x="64" y="16" width="112" height="128" rx="12" />
      <rect className={s.fg} stroke="none" x="80" y="32" width="80" height="14" rx="4" />
      <rect className={s.fg} stroke="none" x="80" y="54" width="80" height="14" rx="4" />
      <rect className={s.fg} stroke="none" x="80" y="76" width="80" height="14" rx="4" />
      <path d="M72 100 H168" strokeDasharray="4 5" />
      <g opacity=".35">
        <rect x="80" y="110" width="58" height="12" rx="4" />
        <path strokeWidth="1.6" d="M146 112 h12 v10 h-12 z M149 112 v-3 a3 3 0 0 1 6 0 v3" />
        <rect x="80" y="128" width="58" height="10" rx="4" />
      </g>
      <path d="M190 54 c0 -10 16 -10 16 0 c0 7 -8 7 -8 14 M198 76 v1" strokeWidth="2.4" />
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
