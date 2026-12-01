import type { CaseStudy } from "@/lib/types";

// DRAFT, not published. Outline follows the case-study rules in AGENTS.md.
// Verified: Trading Insights reads a month of a trader's orders and states patterns in plain language,
// including habits that cost them money. Nothing else is confirmed yet.
// Everything marked [OPEN: …] needs her answer before this can be published.
export const tradingInsights: CaseStudy = {
  slug: "trading-insights",
  published: false,
  title: "[OPEN: headline with a number or timeframe]",
  description: "Case study: Trading Insights for FYERS, turning a month of orders into patterns a trader can act on.",
  cover: { src: "/img/trading-insights/cover.jpg", alt: "[OPEN: cover image]", width: 1600, height: 900 },
  sections: [
    {
      id: "context",
      title: "First, a little context",
      blocks: [
        { type: "h3", text: "What is Trading Insights?" },
        {
          type: "p",
          text: "It reads a month of a trader's orders and states the patterns in plain language, including the habits that cost them money.",
        },
        { type: "roleTeam", role: "[OPEN: your role]", team: ["[OPEN: name (designation)]"] },
      ],
    },
    { id: "outcomes", title: "Outcomes", hidden: true, blocks: [{ type: "p", text: "[OPEN: three scoped stats, or none]" }] },
    { id: "problem", title: "[OPEN: what traders did before, as observed behaviour]", hidden: true, blocks: [] },
    { id: "research", title: "[OPEN: who you spoke to or what data you used]", hidden: true, blocks: [] },
    { id: "crux", title: "[OPEN: the single sharpest problem]", hidden: true, blocks: [] },
    { id: "constraints", title: "[OPEN: two constraints]", hidden: true, blocks: [] },
    { id: "decisions", title: "[OPEN: design decisions with screens]", hidden: true, blocks: [] },
    { id: "iterations", title: "[OPEN: a direction that failed]", hidden: true, blocks: [] },
    { id: "next", title: "What I would do differently next time", hidden: true, blocks: [] },
  ],
};
