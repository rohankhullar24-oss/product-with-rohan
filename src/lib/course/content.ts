// Course content for "From PRD to Prototype: AI for Product Managers".
// Week 1 is free and lives in src/content/course/week-1.json. Weeks 2 to 6 are
// paid: only their outline is in this public repo (outline.ts); the full weeks
// load from the database for buyers (paid.ts).

import week1 from "@/content/course/week-1.json";
import { PAID_OUTLINE } from "./outline";

export type Lang = "en" | "hi";

export type Segment = { scene: Record<string, unknown> & { type: string }; en: string; hi: string };

export type Tutorial = {
  intro: string;
  steps: { title: string; body: string }[];
  example?: { title: string; body: string };
  realWorld: { title: string; body: string; source: string; url?: string };
  takeaways: string[];
};

export type QuizQuestion = { q: string; options: string[]; answer: number; why: string };

export type Lesson = {
  id: string; // e.g. "1.2"
  title: string;
  titleHi: string;
  minutes: number;
  summary: string;
  summaryHi: string;
  // Narration script for the video renderer. Not needed by the pages.
  segments?: Segment[];
  tutorial: Tutorial;
  quiz: QuizQuestion[];
  // Animated video files. Missing means "being animated".
  video?: { en: string; hi: string };
};

export type CaseStudy = {
  company: string;
  role: string;
  setup: string;
  steps: { prompt: string; options: { text: string; score: number; feedback: string }[] }[];
  debrief: string;
};

export type ToolId = "token-cost" | "prompt-builder" | "chunk-picker" | "autonomy-ladder" | "eval-grader" | "prd-builder";

export type Week = {
  number: number;
  title: string;
  titleHi: string;
  outcome: string;
  build: string;
  tool: ToolId;
  // "free": open to everyone. "full": part of the paid course.
  status: "free" | "full";
  lessons: Lesson[];
  case: CaseStudy;
  buildSteps: string[];
  // Copy-ready templates for the week's build (prompts, sheets, PRD sections).
  templates?: { title: string; body: string }[];
};

export type LessonOutline = Pick<Lesson, "id" | "title" | "titleHi" | "minutes" | "summary" | "summaryHi">;

export type WeekOutlineData = Pick<Week, "number" | "title" | "titleHi" | "outcome" | "build" | "tool"> & {
  lessons: LessonOutline[];
};

export type WeekOutline = WeekOutlineData & {
  status: Week["status"];
  // When a paid week opens to buyers (ISO time). Week 1 is open now.
  opensAt: string;
};

export const COURSE = {
  name: "From PRD to Prototype: AI for Product Managers",
  short: "AI for PMs",
  tagline:
    "A self-paced course for product managers. Learn how LLMs really work, then build a working AI prototype, an AI PRD and an eval plan.",
  taglineHi:
    "Product managers के लिए self-paced course. LLMs असल में कैसे काम करते हैं, ये समझिए, फिर एक चलता हुआ AI prototype, AI PRD और eval plan बनाइए.",
  languages: ["English", "हिंदी"],
  // What a buyer pays now (the founding price), and the later full price.
  priceInr: 4999,
  foundingPriceInr: 2999,
  priceUsd: 79,
};

// The founding price stays on with no end date (Rohan's choice, Dec 2026).
export function isFoundingPrice(): boolean {
  return true;
}

/** What a new buyer pays today. */
export function currentPriceInr(): number {
  return COURSE.foundingPriceInr;
}

// Bonus: Rohan's portfolio review of the capstone, for the first buyers only.
export const CAPSTONE_REVIEW_LIMIT = 30;
// Capstones for the portfolio review come in by this date (60 days after week 6 opens).
export const CAPSTONE_DEADLINE_LABEL = "March 16, 2027";

// Razorpay order note that marks a course purchase.
export const COURSE_PRODUCT = "ai-pm-course";

// Weeks open one at a time, at midnight India time. Change a date here to move it.
const OPENS_AT: Record<number, string> = {
  1: "2026-12-17T00:00:00+05:30",
  2: "2026-12-18T00:00:00+05:30",
  3: "2026-12-25T00:00:00+05:30",
  4: "2027-01-01T00:00:00+05:30",
  5: "2027-01-08T00:00:00+05:30",
  6: "2027-01-15T00:00:00+05:30",
};

// Lessons with a rendered video. Week 1 is free, so its videos ship in
// public/. Paid weeks' videos live in the private Storage bucket below and
// play through /api/course/video, which checks access first. Add a lesson id
// to a list once its English and Hindi files are uploaded.
export const VIDEO_BUCKET = "course-videos";
const PUBLIC_READY = ["1.1", "1.2", "1.3", "1.4", "1.5"];
const PRIVATE_READY: string[] = [
  "2.1", "2.2", "2.3", "2.4", "2.5", "3.1", "3.2", "3.3", "3.4", "3.5", "4.1", "4.2", "4.3", "4.4", "4.5", "5.1", "5.2", "5.3", "5.4", "5.5", "6.1", "6.2", "6.3", "6.4", "6.5",
];
type VideoPair = { en: string; hi: string };
const videoPair = (base: string, id: string): [string, VideoPair] => {
  const f = `${base}/lesson-${id.replace(".", "-")}`;
  return [id, { en: `${f}-en.mp4`, hi: `${f}-hi.mp4` }];
};
const VIDEOS: Record<string, VideoPair> = Object.fromEntries([
  ...PUBLIC_READY.map((id) => videoPair("/course/videos", id)),
  ...PRIVATE_READY.map((id) => videoPair("/api/course/video", id)),
]);

export function withVideos(raw: unknown, status: Week["status"]): Week {
  const w = raw as Omit<Week, "status">;
  return {
    ...w,
    status,
    lessons: w.lessons.map((l) => (VIDEOS[l.id] ? { ...l, video: VIDEOS[l.id] } : l)),
  };
}

export const FREE_WEEK: Week = withVideos(week1, "free");

const outline = (w: WeekOutlineData, status: Week["status"]): WeekOutline => ({
  number: w.number,
  title: w.title,
  titleHi: w.titleHi,
  outcome: w.outcome,
  build: w.build,
  tool: w.tool,
  lessons: w.lessons.map(({ id, title, titleHi, minutes, summary, summaryHi }) => ({
    id,
    title,
    titleHi,
    minutes,
    summary,
    summaryHi,
  })),
  status,
  opensAt: OPENS_AT[w.number],
});

export const WEEKS: WeekOutline[] = [outline(FREE_WEEK, "free"), ...PAID_OUTLINE.map((w) => outline(w, "full"))];

export function getWeek(n: number): WeekOutline | undefined {
  return WEEKS.find((w) => w.number === n);
}

export function isOpen(week: WeekOutline, now = Date.now()): boolean {
  return now >= Date.parse(week.opensAt);
}

/** e.g. "25 December" */
export function opensLabel(week: WeekOutline): string {
  return new Date(week.opensAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    timeZone: "Asia/Kolkata",
  });
}

// Files a learner downloads for each week's build.
export const STARTERS: Record<number, { label: string; href: string }[]> = {
  1: [{ label: "app.py (shoe store chatbot)", href: "/projects/week1-shoe-store/app.py" }],
  2: [{ label: "app.py from week 1", href: "/projects/week1-shoe-store/app.py" }],
  3: [
    { label: "app.py (policy bot)", href: "/projects/week3-policy-bot/app.py" },
    { label: "policies/returns.md", href: "/projects/week3-policy-bot/policies/returns.md" },
    { label: "policies/delivery.md", href: "/projects/week3-policy-bot/policies/delivery.md" },
    { label: "policies/sizes.md", href: "/projects/week3-policy-bot/policies/sizes.md" },
    { label: "policies/payments.md", href: "/projects/week3-policy-bot/policies/payments.md" },
  ],
  4: [{ label: "app.py (order tools and approval step)", href: "/projects/week4-order-tools/app.py" }],
  5: [
    { label: "stride-test-set.csv", href: "/projects/week5-eval-sheet/stride-test-set.csv" },
    { label: "readiness-sheet.md", href: "/projects/week5-eval-sheet/readiness-sheet.md" },
  ],
  6: [{ label: "ai-prd-template.md", href: "/projects/week6-prd/ai-prd-template.md" }],
};
