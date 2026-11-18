import type { WorkCard } from "@/lib/types";

// Selected work, in the order shown. Only real, verified results go in `result`.
export const work: WorkCard[] = [
  {
    slug: "fyers-prime",
    title: "Prime Membership for FYERS",
    lead: true,
    media: {
      kind: "image",
      background: "linear-gradient(90deg, #111112 50%, #2332e2 50%)",
      image: {
        src: "/img/prime/cover.jpg",
        alt: "FYERS Prime promo: Unlock FYERS Prime, a premium membership with trading advantages, beside an open gift box with a glowing gold coin",
        width: 1072,
        height: 540,
      },
    },
    target: { kind: "case" },
  },
  {
    slug: "onboarding",
    title: "Rebuilding account opening at FYERS",
    result: { value: "27.5% → 45.9%", label: "lead-to-PAN" },
    media: { kind: "mock", mock: "onboarding" },
    target: { kind: "soon" },
  },
  {
    slug: "trading-insights",
    title: "Trading Insights for FYERS",
    media: { kind: "mock", mock: "insights" },
    target: { kind: "soon" },
  },
  {
    slug: "khelgully",
    title: "Designing an engaging quiz experience at Khelgully",
    result: { value: "30×", label: "weekly tournament activity" },
    media: {
      kind: "image",
      image: { src: "/img/khelgully.png", alt: "Khelgully quiz experience on mobile", width: 2880, height: 1412 },
    },
    target: {
      kind: "external",
      href: "https://medium.com/@shreyar18/khelgully-designing-an-engaging-experience-to-drive-quiz-ui-ux-case-study-fc293f592536",
    },
  },
  {
    slug: "cultfit",
    title: "Increasing Cult.fit's subscription conversion",
    media: {
      kind: "image",
      image: { src: "/img/cultfit.png", alt: "Cult.fit subscription conversion case study screens", width: 2204, height: 1004 },
    },
    target: {
      kind: "external",
      href: "https://bootcamp.uxdesign.cc/case-study-increasing-cult-fits-subscription-conversion-rate-in-48-hours-eb1a8e8a8b81",
    },
  },
];
