import type { WorkCard } from "@/lib/types";

// Selected work, in the order shown. Only real, verified results go in `result`.
export const work: WorkCard[] = [
  {
    slug: "fyers-prime",
    title: "Prime: A Membership Program for FYERS",
    summary: "A yearly membership for active traders, with brokerage-free orders, higher limits and premium analytics. I designed it end to end.",
    media: {
      kind: "image",
      image: {
        src: "/img/prime/thumb.jpg",
        alt: "Prime, a membership program for FYERS: the Prime page and the member page on web, on a deep blue background",
        width: 2400,
        height: 1200,
      },
    },
    target: { kind: "case" },
  },
  {
    slug: "onboarding",
    title: "Rebuilding account opening at FYERS",
    summary: "I rebuilt the account opening journey around where people actually gave up.",
    result: { value: "27.5% → 45.9%", label: "lead-to-PAN" },
    media: { kind: "mock", mock: "onboarding" },
    target: { kind: "soon" },
  },
  {
    slug: "trading-insights",
    title: "Trading Insights for FYERS",
    summary: "Trading Insights turns a month of orders into plain-language patterns, including the habits quietly costing traders money.",
    media: { kind: "mock", mock: "insights" },
    target: { kind: "soon" },
  },
  {
    slug: "khelgully",
    title: "Designing an engaging quiz experience at Khelgully",
    summary: "Core web and mobile experiences for a fantasy gaming platform, plus an onboarding and tournament redesign.",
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
    summary: "A two-day teardown of a subscription funnel: where intent leaked between the free trial and the paid plan, and a redesign of that stretch.",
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
