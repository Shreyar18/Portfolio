import type { CaseStudy } from "@/lib/types";

// DRAFT, not published. Outline follows the case-study rules in AGENTS.md.
// Verified (her figures): lead-to-PAN 27.5% → 45.9%; 31% finished eSign, up from ~15%;
// KYC approval held at 95%+; FYERS Force Award; she was UX Designer 2 at FYERS (Aug 2023 – Apr 2025).
// Everything marked [OPEN: …] needs her answer before this can be published.
export const onboarding: CaseStudy = {
  slug: "onboarding",
  published: false,
  // [OPEN: confirm headline and the time window for the numbers]
  title: "Rebuilding account opening at FYERS: lead-to-PAN went from 27.5% to 45.9%",
  description: "Case study: how Shreya R rebuilt account opening at FYERS around the steps where people gave up.",
  cover: { src: "/img/onboarding/cover.jpg", alt: "[OPEN: cover image]", width: 1600, height: 900 },
  sections: [
    {
      id: "context",
      title: "First, a little context",
      blocks: [
        { type: "h3", text: "What is FYERS?" },
        {
          type: "p",
          text: "An Indian stock broker with 1M+ users, built for people who take trading seriously.",
        },
        { type: "h3", text: "What changed" },
        { type: "p", text: "[OPEN: one or two sentences on what the old flow was and what you rebuilt]" },
        { type: "roleTeam", role: "[OPEN: your role, in one sentence]", team: ["[OPEN: name (designation)]"] },
      ],
    },
    {
      id: "outcomes",
      title: "Outcomes",
      blocks: [
        {
          type: "outcomes",
          items: [
            { value: "27.5% → 45.9%", label: "Lead-to-PAN, account opening flow [OPEN: time window]" },
            { value: "31%", label: "Finished eSign, up from about 15% [OPEN: time window]" },
            { value: "95%+", label: "KYC approval rate, held through the change" },
          ],
        },
      ],
    },
    { id: "problem", title: "[OPEN: where people gave up, as observed behaviour]", hidden: true, blocks: [] },
    { id: "research", title: "[OPEN: who you spoke to or what data you used, and how much]", hidden: true, blocks: [] },
    { id: "constraints", title: "[OPEN: two constraints, e.g. KYC / regulatory steps that could not change]", hidden: true, blocks: [] },
    { id: "decisions", title: "[OPEN: the 5 to 8 design decisions, each with the problem it solved]", hidden: true, blocks: [] },
    { id: "iterations", title: "[OPEN: a direction that failed, what exposed it, what changed]", hidden: true, blocks: [] },
    {
      id: "impact",
      title: "Impact",
      hidden: true,
      blocks: [{ type: "p", text: "The work earned the FYERS Force Award. [OPEN: what the award is for, and when]" }],
    },
    { id: "next", title: "What I would do differently next time", hidden: true, blocks: [{ type: "p", text: "[OPEN: one real weakness]" }] },
  ],
};
