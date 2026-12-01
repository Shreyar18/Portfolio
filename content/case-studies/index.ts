import type { CaseStudy } from "@/lib/types";
import { fyersPrime } from "./fyers-prime";
import { onboarding } from "./onboarding";
import { tradingInsights } from "./trading-insights";

// Every case study file, drafts included. Add new files here.
export const allCaseStudies: CaseStudy[] = [fyersPrime, onboarding, tradingInsights];

// Only published ones get a page. A work card with target "case" must match one of these.
export const caseStudies = allCaseStudies.filter((c) => c.published !== false);

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
