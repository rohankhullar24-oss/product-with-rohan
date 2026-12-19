// Automatic feedback on a buyer's weekly build and the week 6 capstone.
// It's a rule-based checker that runs on the site, with no AI model and no
// API key: each rubric line looks for the parts the week asks for, the
// specifics (numbers, tests, examples) and the structure, then picks feedback
// from templates. It's fast and free, but it can't judge quality the way a
// person can, and the page says so.

export const REVIEWS_PER_WEEK = 3;

export type ReviewCriterion = { name: string; score: number; comment: string };
export type BuildReview = {
  summary: string;
  criteria: ReviewCriterion[];
  overall: number;
  portfolioReady: boolean;
  strengths: string[];
  fixes: string[];
};

/** One thing the rubric looks for. A signal counts if any of its patterns match. */
type Signal = { label: string; patterns: RegExp[] };
type Check = {
  name: string;
  signals: Signal[];
  good: string;
  fix: string;
};

const s = (label: string, ...patterns: RegExp[]): Signal => ({ label, patterns });

const TESTED: Check = {
  name: "Tested on real inputs",
  signals: [
    s("test questions or cases", /\btest(s|ed|ing)?\b/i, /\bcases?\b/i, /\bquestions?\b/i),
    s("results written down", /\bpass(ed|es)?\b/i, /\bfail(ed|s|ures?)?\b/i, /\bresults?\b/i, /\d+\s*(\/|out of)\s*\d+/i, /\d+\s*%/),
    s("what you changed after testing", /\b(fix(ed)?|changed|improved|iterat\w*|version\s*\d|v\d)\b/i),
  ],
  good: "You tested it and wrote down what happened, which is what makes a build believable.",
  fix: "Add your test inputs and the results, for example how many of your 10 questions passed and what you fixed after.",
};

const UNSURE: Check = {
  name: "Handles the AI being unsure or wrong",
  signals: [
    s("an 'I'm not sure' or fallback reply", /not sure/i, /\bfallback\b/i, /\bdon'?t know\b/i, /\buncertain\w*/i, /\bconfidence\b/i),
    s("a hand-off to a person", /\bhand-?off\b/i, /\bhuman\b/i, /\bagent\b/i, /\bescalat\w*/i, /\bsupport team\b/i),
    s("what it must never do", /\bnever\b/i, /\bmust not\b/i, /\bdon'?t\b/i, /\bguardrails?\b/i, /\brefus\w*/i),
  ],
  good: "You planned for when the AI is wrong, not only for when it works.",
  fix: "Say what the assistant does when it isn't sure, when it hands off to a person, and what it must never do.",
};

const DECISIONS: Check = {
  name: "Product decisions explained",
  signals: [
    s("who it's for", /\busers?\b/i, /\bcustomers?\b/i, /\bshoppers?\b/i, /\bpersona\b/i),
    s("why you chose this way", /\bbecause\b/i, /\bso that\b/i, /\bwhy\b/i, /\btrade-?offs?\b/i, /\binstead of\b/i, /\bchose\b/i),
    s("what you left out", /\bout of scope\b/i, /\bnot (in|for) v1\b/i, /\bleft out\b/i, /\blater\b/i, /\bnext\b/i, /\bnon-?goals?\b/i),
  ],
  good: "You explain your choices, which is what an interviewer wants to hear.",
  fix: "Add who it's for, why you built it this way and what you left out on purpose.",
};

const WEEK_CHECKS: Record<number, Check> = {
  1: {
    name: "This week's build: the chatbot",
    signals: [
      s("the chatbot or app", /\b(chat)?bot\b/i, /\bassistant\b/i, /\bapp\.py\b/i, /\bprompt\b/i),
      s("the shoe store questions", /\bshoes?\b/i, /\border\b/i, /\breturn\b/i, /\bsize\b/i, /\bstride\b/i),
      s("tokens, cost or the model used", /\btokens?\b/i, /\bcost\b/i, /\bmodel\b/i, /\b(claude|gpt|gemini)\b/i),
    ],
    good: "You built the week 1 chatbot and tried it on store questions.",
    fix: "Show the chatbot answering store questions, and note the model and roughly what each answer costs.",
  },
  2: {
    name: "This week's build: a structured prompt",
    signals: [
      s("a role", /\brole\b/i, /\byou are\b/i),
      s("an objective or context", /\bobjective\b/i, /\bgoal\b/i, /\bcontext\b/i),
      s("constraints or an output format", /\bconstraints?\b/i, /\bformat\b/i, /\boutput\b/i, /\brules?\b/i),
    ],
    good: "Your prompt has a clear structure, with a role, a goal and rules.",
    fix: "Rewrite the prompt with the six parts: role, objective, context, constraints, output format and how you'll judge it.",
  },
  3: {
    name: "This week's build: answers from your own data",
    signals: [
      s("policy files or documents", /\bpolic(y|ies)\b/i, /\bdocuments?\b/i, /\bfiles?\b/i, /\bknowledge base\b/i),
      s("sources shown under answers", /\bsources?\b/i, /\bcitations?\b/i, /\bcites?\b/i),
      s("how retrieval works or fails", /\bretriev\w*/i, /\bchunks?\b/i, /\bsearch\b/i, /\bembedding\w*/i, /\brag\b/i),
    ],
    good: "Your bot answers from the store's own policies and shows where each answer came from.",
    fix: "Show the bot answering from the policy files, with the source under each answer, and one case where retrieval missed.",
  },
  4: {
    name: "This week's build: a tool and an approval step",
    signals: [
      s("a tool such as order status", /\btools?\b/i, /\border status\b/i, /\bfunction call\w*/i, /\bapi\b/i),
      s("an approval step", /\bapprov\w*/i, /\bconfirm\w*/i, /\bpermission\b/i),
      s("the return flow", /\breturns?\b/i, /\brefunds?\b/i),
    ],
    good: "Your agent can use a tool, and a person approves the risky step.",
    fix: "Add the order-status tool, and an approval step before the bot can start a return.",
  },
  5: {
    name: "This week's build: evals and launch readiness",
    signals: [
      s("a test set", /\btest set\b/i, /\b\d{2,}\s*(examples|cases|questions)\b/i, /\beval(s|uation)?\b/i),
      s("a pass definition and pass rate", /\bpass\b/i, /\d+\s*%/, /\bthreshold\b/i, /\bscore\b/i),
      s("safety and cost", /\bsafety\b/i, /\brisks?\b/i, /\bcost\b/i, /\blaunch\b/i, /\breadiness\b/i),
    ],
    good: "You have a test set, a pass definition and a pass rate, so you know if it's ready.",
    fix: "Add your 30-example test set, what counts as a pass, your pass rate and the launch readiness sheet.",
  },
};

const CAPSTONE_CHECKS: Check[] = [
  {
    name: "Problem and users",
    signals: [
      s("the problem", /\bproblem\b/i, /\bpain\b/i, /\bwhy now\b/i),
      s("who has it", /\busers?\b/i, /\bcustomers?\b/i, /\bshoppers?\b/i, /\bpersona\b/i),
      s("how big it is today", /\d+\s*%/, /\b\d+\s*(minutes|mins|chats|tickets|hours)\b/i, /\btoday\b/i, /\bcurrently\b/i),
    ],
    good: "The problem, who has it and how big it is are clear.",
    fix: "Open with the problem, who has it and a number for how big it is today.",
  },
  {
    name: "What the assistant does and must never do",
    signals: [
      s("what it does", /\b(it )?(answers|handles|does|helps)\b/i, /\bscope\b/i, /\bcapabilit\w*/i),
      s("what it must never do", /\bnever\b/i, /\bmust not\b/i, /\bwon'?t\b/i, /\bguardrails?\b/i),
      s("an example conversation", /\bexample\b/i, /\be\.g\./i, /["“][^"”]{10,}["”]/),
    ],
    good: "You say what the assistant does and where its limits are.",
    fix: "List what the assistant does, what it must never do, and show one example conversation.",
  },
  {
    name: "Failure modes and hand-offs",
    signals: [
      s("when it's unsure", /not sure/i, /\buncertain\w*/i, /\bconfidence\b/i, /\bfallback\b/i),
      s("a hand-off to a person", /\bhand-?off\b/i, /\bhuman\b/i, /\bagent\b/i, /\bescalat\w*/i),
      s("named failure cases", /\bfail(ure|s)?\b/i, /\bwrong\b/i, /\bhallucinat\w*/i, /\bedge cases?\b/i),
    ],
    good: "You planned what happens when the AI is unsure or wrong.",
    fix: "Add a failure modes section: when the AI is unsure, the hand-off to a person and two or three named failure cases.",
  },
  {
    name: "Quality bar and evals",
    signals: [
      s("a test set", /\btest set\b/i, /\b\d{2,}\s*(examples|cases|questions|test)/i, /\bevals?\b/i),
      s("a pass definition", /\bpass\b/i, /\bcorrect\b/i, /\bgrad\w*/i),
      s("a launch threshold", /\d+\s*%/, /\bthreshold\b/i, /\blaunch at\b/i, /\bbar\b/i),
    ],
    good: "You set a quality bar you can measure before launch.",
    fix: "Add your test set size, what counts as a pass and the pass rate you need before launch.",
  },
  {
    name: "Cost, safety and rollout",
    signals: [
      s("cost per conversation", /\bcost\b/i, /(rs\.?|₹|\$|inr)\s*\d/i, /\bper (conversation|chat|request|answer)\b/i),
      s("the main risks", /\bsafety\b/i, /\brisks?\b/i, /\bprivacy\b/i, /\bpii\b/i, /\babuse\b/i),
      s("a staged rollout", /\brollout\b/i, /\broll out\b/i, /\b\d+\s*%\s*of\b/i, /\bpilot\b/i, /\bphase\w*/i, /\bbeta\b/i),
    ],
    good: "You covered cost, risks and how you'd roll it out safely.",
    fix: "Add the cost per conversation, the main risks and a staged rollout, for example 10% of chats for two weeks.",
  },
  {
    name: "Portfolio case",
    signals: [
      s("the decisions you made", /\bdecid\w*/i, /\bchose\b/i, /\btrade-?offs?\b/i, /\bbecause\b/i),
      s("your real numbers", /\bfrom \d+ to \d+\b/i, /\d+\s*%/, /\bcut\b/i, /\bimproved\b/i, /\breduced\b/i),
      s("what you'd do next", /\bnext\b/i, /\bwould add\b/i, /\bfuture\b/i, /\bv2\b/i),
    ],
    good: "Your portfolio case shows decisions, numbers and what comes next, which is what hiring managers look for.",
    fix: "Write the one-page case: the decisions you made, your real numbers before and after, and what you'd do next.",
  },
];

function score(check: Check, text: string): { score: number; found: string[]; missing: string[] } {
  const found: string[] = [];
  const missing: string[] = [];
  for (const sig of check.signals) (sig.patterns.some((p) => p.test(text)) ? found : missing).push(sig.label);
  // 0 of 3 signals = 1, 1 = 2, 2 = 3 or 4, 3 = 4 or 5, depending on how detailed the text is.
  const ratio = found.length / check.signals.length;
  const base = 1 + Math.round(ratio * 3);
  return { score: base, found, missing };
}

function list(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Scores one submission against the week's rubric. Runs instantly and never calls out. */
export function reviewBuild(input: { week: number; text: string; link?: string }): BuildReview {
  const text = input.text ?? "";
  const words = text.split(/\s+/).filter(Boolean).length;
  const numbers = (text.match(/\d+(\.\d+)?\s*(%|₹|rs|minutes|mins|seconds|ms|examples|cases|questions)?/gi) ?? []).length;
  const structured = (text.match(/^\s*(#{1,4}\s|\d+[.)]\s|[-*•]\s|[A-Z][\w &/]{2,40}:)/gm) ?? []).length;
  const capstone = input.week === 6;
  const checks = capstone ? CAPSTONE_CHECKS : [WEEK_CHECKS[input.week] ?? WEEK_CHECKS[1], TESTED, UNSURE, DECISIONS];

  // Detail bonus: longer, more specific and better structured work can reach 5.
  const detailed = words >= (capstone ? 600 : 200) && numbers >= (capstone ? 6 : 3) && structured >= (capstone ? 8 : 3);
  const thin = words < (capstone ? 200 : 60);

  const criteria: ReviewCriterion[] = [];
  const strengths: string[] = [];
  const fixes: string[] = [];
  for (const c of checks) {
    const r = score(c, text);
    let sc = r.score;
    if (detailed && r.missing.length === 0) sc = 5;
    if (thin) sc = Math.min(sc, 2);
    sc = Math.max(1, Math.min(5, sc));
    const comment =
      r.missing.length === 0
        ? c.good
        : r.found.length === 0
          ? `It doesn't show ${list(r.missing)} yet. ${c.fix}`
          : `You covered ${list(r.found)}, but it doesn't show ${list(r.missing)} yet.`;
    criteria.push({ name: c.name, score: sc, comment });
    if (sc >= 4) strengths.push(c.good);
    else fixes.push(c.fix);
  }

  // A rubric for the whole submission: specifics and structure.
  if (numbers < (capstone ? 6 : 3)) fixes.push("Add real numbers: test counts, pass rates, minutes saved or cost per conversation.");
  if (structured < (capstone ? 8 : 3)) fixes.push("Break it into short sections with headings or numbered points, so it's easy to scan.");
  if (input.link && words < 60) {
    fixes.unshift("Paste the text of your work here too. The checker can't open links.");
  }

  const avg = criteria.reduce((a, c) => a + c.score, 0) / criteria.length;
  const overall = Math.max(1, Math.min(10, Math.round(avg * 2)));
  const portfolioReady = capstone && overall >= 8 && criteria.every((c) => c.score >= 3);

  const summary = thin
    ? `This looks like a short start. Paste the full ${capstone ? "AI PRD and portfolio case" : "build"}, and the checker can give you more useful feedback.`
    : overall >= 8
      ? `This is strong work: it covers what week ${input.week} asks for, with specifics.${capstone ? (portfolioReady ? " It reads like a finished portfolio piece." : "") : ""}`
      : overall >= 6
        ? `A solid draft. It covers most of what week ${input.week} asks for, and the fixes below will make it stronger.`
        : `It's a start, but several parts week ${input.week} asks for are missing. Work through the fixes below in order.`;

  return {
    summary,
    criteria,
    overall,
    portfolioReady,
    strengths: strengths.slice(0, 3),
    fixes: fixes.slice(0, 5),
  };
}

/** The review as plain text, for the email to the learner. */
export function reviewText(week: number, r: BuildReview): string {
  return [
    `Your feedback on week ${week}${week === 6 ? " (capstone)" : ""}`,
    ``,
    r.summary,
    ``,
    `Overall: ${r.overall}/10${week === 6 ? (r.portfolioReady ? ", ready for your portfolio" : ", not portfolio-ready yet") : ""}`,
    ``,
    ...r.criteria.map((c) => `- ${c.name}: ${c.score}/5. ${c.comment}`),
    ``,
    r.strengths.length ? `What works:` : ``,
    ...r.strengths.map((x) => `- ${x}`),
    ``,
    r.fixes.length ? `What to fix next:` : ``,
    ...r.fixes.map((f, i) => `${i + 1}. ${f}`),
    ``,
    `Fix these and send it again from the week ${week} page. You can get ${REVIEWS_PER_WEEK} reviews for each week.`,
    `This feedback comes from an automatic checker that scores your work against the course rubric. It looks for what each part should cover, not for how good your ideas are.`,
  ]
    .filter((l, i, a) => l !== `` || a[i - 1] !== ``)
    .join("\n");
}
