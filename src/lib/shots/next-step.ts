// The one product that goes deeper on a Shot's topic, shown under its answer
// and in the new-Shot email. Safe to import from Client Components.

import type { ShotQuestion, ShotType } from "@/types/database";

export type NextStep = { label: string; href: string; blurb: string; product: string };

const HANDBOOK: NextStep = {
  product: "handbook",
  label: "The Product Manager Handbook",
  href: "/handbook",
  blurb: "93 chapters on product sense, execution and company interview guides, with worked cases like this one.",
};
const PROMPT_PACK: NextStep = {
  product: "ai-prompt-pack",
  label: "The AI Prompt Pack for PMs",
  href: "/products/ai-prompt-pack",
  blurb: "50 copy-paste prompts for metrics, prioritisation and launches, so AI does the first draft of work like this.",
};
const COURSE: NextStep = {
  product: "course",
  label: "AI for PMs course (week 1 free)",
  href: "/course",
  blurb: "Build a working AI feature, its PRD and its evals in six weeks. Week 1 is free.",
};
const PRD_KIT: NextStep = {
  product: "ai-prd-eval-kit",
  label: "The AI PRD and Eval Kit",
  href: "/products/ai-prd-eval-kit",
  blurb: "The PRD and test plan an AI feature needs before you build it, with a filled-in example.",
};

const INTERVIEW_PACK: NextStep = {
  product: "ai-pm-interview-pack",
  label: "The AI PM Interview Pack",
  href: "/products/ai-pm-interview-pack",
  blurb: "60 practice questions with what a strong answer covers, 4 worked answers and a 14-day plan.",
};

const BY_TYPE: Record<ShotType, NextStep> = {
  product_sense: HANDBOOK,
  product_critique: HANDBOOK,
  behavioral: INTERVIEW_PACK,
  guesstimate: HANDBOOK,
  strategy_gtm: HANDBOOK,
  metrics_analytics: PROMPT_PACK,
  prioritization: PROMPT_PACK,
  root_cause_analysis: PROMPT_PACK,
};

const AI_WORDS = /\b(ai|llm|gpt|chatbot|genai|machine learning|copilot|agent)\b/i;

export function nextStepFor(shot: Pick<ShotQuestion, "type" | "question" | "domain">): NextStep {
  const text = `${shot.question} ${shot.domain ?? ""}`;
  if (AI_WORDS.test(text)) return shot.type === "metrics_analytics" ? PRD_KIT : COURSE;
  return BY_TYPE[shot.type] ?? HANDBOOK;
}
