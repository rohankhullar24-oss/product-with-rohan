// The 3 emails for people who ask for the free week of the AI for PMs course.
// Plain text, in Rohan's voice. Email 3 reads the price and its end date from
// the catalog when it is sent, so it always matches the live page.

import { TOPICS, parseShareCode } from "@/lib/ai-pm-test";
import { currentPriceInr } from "@/lib/course/content";
import { kitOffer } from "@/lib/kits-catalog";
import type { WelcomeEmail } from "./welcome";

const SITE = "https://productwithrohan.online";
const LESSON = `${SITE}/course/week/1/lesson`;

// How sign-ups for this series are marked in email_subscribers.source.
export const COURSE_SOURCE = "course";
// People who joined at the end of the free test. Same series, different first email.
export const TEST_SOURCE = "course-test";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
function priceLine(): string {
  const offer = kitOffer("ai-pm-course");
  return offer
    ? `It's ${inr(currentPriceInr())} until ${offer.lastDay}, then ${inr(offer.usualInr)}. One payment.`
    : `It's ${inr(currentPriceInr())}, one payment.`;
}

const footer = (unsubscribeUrl: string) =>
  [
    ``,
    `Rohan`,
    ``,
    `You get this because you asked for the free lessons or the test emails on productwithrohan.online.`,
    `Unsubscribe from all emails: ${unsubscribeUrl}`,
  ].join("\n");

export const COURSE_EMAILS: WelcomeEmail[] = [
  {
    subject: "Your 5 free lessons: AI for PMs, week 1",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Here's week 1. Each lesson is a short video, in English or Hindi, with a written tutorial under it.`,
        ``,
        `1. Welcome, and what you'll build: ${LESSON}/1.1`,
        `2. What an LLM actually does: ${LESSON}/1.2`,
        `3. Context windows, and why chats forget: ${LESSON}/1.3`,
        `4. Picking a model: ${LESSON}/1.4`,
        `5. Where LLMs fail, and this week's build: ${LESSON}/1.5`,
        ``,
        `Short on time? Start with lesson 2, on what the model is really doing when it answers you.`,
        footer(u),
      ].join("\n"),
  },
  {
    subject: "The part of an AI PRD most PMs leave out",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Most first AI PRDs describe what the feature does when it's right. The useful ones say what happens when it's wrong.`,
        ``,
        `Try this on any AI feature you're planning. Write one line for each:`,
        ``,
        `1. What should it refuse to answer?`,
        `2. When does it hand over to a person?`,
        `3. What does the user see when it isn't sure?`,
        ``,
        `In the week 1 build you do this for a shoe store chatbot. Three of its 10 test questions should be refused or handed over: ${SITE}/course/week/1`,
        footer(u),
      ].join("\n"),
  },
  {
    subject: "What you'd have to show after six weeks",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Last email in this short series.`,
        ``,
        `If week 1 was useful, the full course takes the same chatbot further: better prompts, answers from your own files, tools with an approval step, a 30-question test set, and an AI PRD.`,
        ``,
        `You finish with three things you can show in an interview: the bot you tested, the spec and a one-page case study. You can do every build in an AI chat app, with no code. My PM Handbook and all four PM kits come with it.`,
        ``,
        `${priceLine()} See what's in each week: ${SITE}/course`,
        ``,
        `All sales are final, so finish the free week first and buy only if it helped.`,
        footer(u),
      ].join("\n"),
  },
];

// One short lesson for each topic of the test, for email 1.
const LESSONS: Record<string, string[]> = {
  fit: [
    `Take one AI feature you know. Split what it does into two lists.`,
    ``,
    `List 1: anything with one right answer. Sums, dates, totals, who is allowed to do what. Give these to normal code.`,
    `List 2: anything about wording. Explaining, summarising, understanding a messy question. Give these to the model.`,
    ``,
    `If something from list 1 sits with the model today, that's your first fix.`,
  ],
  prompt: [
    `Find one line in a spec or prompt that says "helpful", "accurate" or "friendly". Rewrite it so that two people would mark the same answer pass or fail.`,
    ``,
    `Before: "Answers should be helpful."`,
    `After: "Under 60 words, only from the returns policy, and it asks for the order number when it needs one."`,
    ``,
    `Then change one line at a time and run the same questions again.`,
  ],
  data: [
    `When an AI gets a fact wrong, ask two questions in this order.`,
    ``,
    `1. Did it find the right document?`,
    `2. Did it answer from that document?`,
    ``,
    `If the first is a no, fix the documents and the search: old copies, missing dates, two files that disagree. If only the second is a no, fix the instructions. A bigger model rarely fixes the first.`,
  ],
  agents: [
    `Write down every action your AI feature can take. Next to each, write what happens if it takes it by mistake.`,
    ``,
    `If you can undo it in a minute, let it act and keep a log.`,
    `If it touches money or a customer's account, make it ask a person first, and put that rule in the code.`,
    `If the mistake can't be undone, don't give it the action.`,
  ],
  launch: [
    `Before your next AI launch, write two lines and share them with the team:`,
    ``,
    `1. How many of 30 test questions must pass.`,
    `2. Which mistakes stop the launch, even if the score is fine. A false promise about money is a good first one.`,
    ``,
    `Write them before you see any results. After that, everyone finds a reason to launch.`,
  ],
};

/** Email 1 for someone who just took the test. Falls back to the usual first email. */
export function testFirstEmail(code: string | undefined): WelcomeEmail {
  const score = parseShareCode(code);
  if (!score) return COURSE_EMAILS[0];
  const weakest = TOPICS.map((t, i) => ({ ...t, right: score.points[i] })).sort((a, b) => a.right - b.right)[0];
  return {
    subject: `Your AI PM test: ${weakest.name.toLowerCase()}`,
    body: (u) =>
      [
        `Hi,`,
        ``,
        `You got ${score.total} out of 10. ${score.total === 10 ? `You made every call the way I would, so here's one to take further` : `This is the topic I'd work on first`}: ${weakest.name.toLowerCase()}. It takes about ten minutes.`,
        ``,
        ...LESSONS[weakest.key],
        ``,
        `If you'd like to see how these models work first, week 1 of my course is free, in English or Hindi:`,
        `1. Welcome, and what you'll build: ${LESSON}/1.1`,
        `2. What an LLM actually does: ${LESSON}/1.2`,
        `3. Context windows, and why chats forget: ${LESSON}/1.3`,
        `4. Picking a model: ${LESSON}/1.4`,
        `5. Where LLMs fail, and this week's build: ${LESSON}/1.5`,
        footer(u),
      ].join("\n"),
  };
}
