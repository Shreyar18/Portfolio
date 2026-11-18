import type { CaseStudy } from "@/lib/types";
import { fyersPrime } from "./fyers-prime";

// Every case study with its own page. Add a file in this folder, then list it here.
// A work card with target "case" must have a matching slug in this list.
export const caseStudies: CaseStudy[] = [fyersPrime];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
