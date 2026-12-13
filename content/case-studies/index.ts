import type { CaseStudy } from "@/lib/types";
import { fyersPrime } from "./fyers-prime";
import { onboarding } from "./onboarding";
import { tradingInsights } from "./trading-insights";
import { wealthView } from "./wealth-view";

// Every case study file, drafts included. Add new files here.
export const allCaseStudies: CaseStudy[] = [fyersPrime, onboarding, tradingInsights, wealthView];

// Only published ones get a page. A work card with target "case" must match one of these.
// On localhost (npm run dev) drafts get a page too, at /work/<slug>, so she can read them. Never in the built site.
const isDev = process.env.NODE_ENV === "development";
export const caseStudies = allCaseStudies.filter((c) => c.published !== false || isDev);

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
