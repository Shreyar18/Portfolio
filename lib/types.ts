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
  | { kind: "mock"; mock: "insights" | "onboarding" };

export type WorkCard = {
  slug: string;
  title: string;
  /** One real, verified result. Never invent numbers. Leave undefined if there is none yet. */
  result?: { value: string; label: string };
  media: CardMedia;
  /** Where the card goes. `case` = /work/<slug>; `external` = article; `soon` = no page yet (card is not a link). */
  target: { kind: "case" } | { kind: "external"; href: string } | { kind: "soon" };
  /** Lead card spans the full width. */
  lead?: boolean;
};

export type Role = { title: string; from: string; to: string };
export type Job = { company: string; roles: Role[] };

export type SideProject = { title: string; body: Rich; href: string; linkLabel: string };

export type Profile = {
  name: string;
  headline: { lines: string[]; emphasis: string };  // last word of the last line is set in italic
  intro: Rich;
  portrait: Image;
  email: string;
  links: { linkedin: string; resume: string; medium: string; twitter: string; instagram: string };
};

// ── Case studies ────────────────────────────────────────────────
export type Block =
  | { type: "p"; text: Rich; lead?: boolean }
  | { type: "h3"; text: string }
  | { type: "list"; items: Rich[] }
  | { type: "figure"; images: Image[]; size?: "full" | "small" }
  | { type: "roleTeam"; role: Rich; team: string[] }
  | { type: "outcomes"; items: { value: string; label: string }[] }
  | { type: "decisions"; items: { art: DecisionArt; text: Rich }[] }
  | { type: "steps"; items: Step[] };

export type DecisionArt = "name" | "whitelist" | "limits" | "theme" | "yearly" | "badge";

export type Step = { title: string; blocks: Block[] };

export type Section = {
  id: string;
  title: string;
  /** Hidden sections stay in the file but don't render (e.g. waiting on real numbers). */
  hidden?: boolean;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;   // for search engines / link previews only
  cover: Image & { background?: [string, string] };
  sections: Section[];
};
