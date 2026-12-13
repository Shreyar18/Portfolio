// Content shapes for the whole site. Edit content in /content, not in components.
//
// Rich text: any string marked `Rich` may use **bold** and _italic_.
// Nothing else is parsed, so content stays plain and safe to edit.
export type Rich = string;

export type Link = { label: string; href: string; external?: boolean };

export type Image = {
  src: string;          // path under /public, e.g. "/img/prime/cover.jpg"
  alt: string;
  width: number;
  height: number;
  /** Optional: show no wider than this many CSS px (for small screenshots like dialogs). */
  maxWidth?: number;
};

/** Media shown on a work card: a real image, a short looping video, or a built-in illustration. */
export type CardMedia =
  | { kind: "image"; image: Image; background?: string }
  | { kind: "video"; src: string; poster?: string; label: string }
  | { kind: "mock"; mock: "insights" | "onboarding" | "wealth" | "transfer" };

export type WorkCard = {
  slug: string;
  title: string;
  /** One sentence under the title: what changed and what she owned. Her words only. */
  summary?: string;
  /** One real, verified result. Never invent numbers. Leave undefined if there is none yet. */
  result?: { value: string; label: string };
  media: CardMedia;
  /** Where the card goes. `case` = /work/<slug>; `external` = article; `soon` = no page yet (card is not a link). */
  target: { kind: "case" } | { kind: "external"; href: string } | { kind: "soon" };
  /** Lead card spans the full width. */
  lead?: boolean;
  /** Hidden cards stay in the file but don't show. */
  hidden?: boolean;
};

export type Role = { title: string; from: string; to: string };
export type Job = { company: string; roles: Role[] };

export type SideProject = { title: string; body: Rich; href: string; linkLabel: string };

export type Profile = {
  name: string;
  /** Hero, top to bottom: a small italic greeting, the big name line, a role line, then the intro. */
  greeting: string;
  title: string;
  role: Rich;
  intro: Rich;
  portrait: Image;
  /** Small round photo in the nav. */
  avatar: Image;
  /** Handwritten lines around the hero polaroid. Her words only. */
  portraitCaption?: string;
  portraitNote?: string;
  email: string;
  links: { linkedin: string; resume: string; medium: string; twitter: string; instagram: string };
};

// ── Case studies ────────────────────────────────────────────────
export type Block =
  | { type: "p"; text: Rich; lead?: boolean }
  /** id + menu: list this sub-heading under its section in the section menu. */
  | { type: "h3"; text: string; id?: string; menu?: string }
  | { type: "list"; items: Rich[] }
  /** caption: one sentence, "[what is on screen], so [who] can [do what]". */
    | { type: "figure"; images: Image[]; size?: "full" | "small"; caption?: string }
  /** Separate image cards side by side (one column on phones), each with its own background. */
  | { type: "figureCards"; cards: { images: Image[]; background?: string }[]; caption?: string }
  | { type: "roleTeam"; role: Rich; team: string[] }
  /** Project facts in one card: small label on top, value (or a list of values) below. */
  | { type: "facts"; items: { label: string; value: Rich | string[] }[] }
  | { type: "outcomes"; items: { value: string; label: string }[] }
  | { type: "decisions"; items: { art: DecisionArt; text: Rich }[] }
  | { type: "steps"; items: Step[] }
  /** Cards with a line drawing on top, a title and a line of text (e.g. user types). */
  | { type: "illustrated"; items: { art?: DecisionArt; image?: Image; title: string; text: Rich }[] }
  /** Numbered cards with a short title, e.g. constraints. */
  | { type: "cards"; items: { title: string; text: Rich }[] }
  /** Short muted looping video (e.g. a click-through prototype). */
  | { type: "video"; src: string; poster: string; label: string; width: number; height: number; caption?: string }
  /** Image still to come. Shows a grey box on localhost only; never rendered in a production build. */
  | { type: "placeholder"; label: string; caption?: string };

export type DecisionArt = "name" | "whitelist" | "limits" | "theme" | "yearly" | "badge" | "basicUser" | "primeUser" | "pricingFixed" | "lockRisk";

/** id: anchor for the section menu; menu: its short name there. */
export type Step = { id?: string; title: string; menu?: string; blocks: Block[] };

export type Section = {
  id: string;
  title: string;
  /** Short name for the section menu (defaults to title). */
  menu?: string;
  /** Hidden sections stay in the file but don't render (e.g. waiting on real numbers). */
  hidden?: boolean;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  /** false = draft: kept in content/ but no page is built. Drafts may hold [OPEN: …] notes; those never ship. */
  published?: boolean;
  title: string;
  description: string;   // for search engines / link previews only
  cover: Image & { background?: [string, string] };
  sections: Section[];
  /** The project teased at the end of the page. Links only if that case study is published. */
  next?: { slug: string; title: string };
};
