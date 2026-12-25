// The 3 emails for people who ask for the free week of the AI for PMs course.
// Plain text, in Rohan's voice. The price is left out on purpose: it can
// change, and the link opens the live page.

import type { WelcomeEmail } from "./welcome";

const SITE = "https://productwithrohan.online";
const LESSON = `${SITE}/course/week/1/lesson`;

// How sign-ups for this series are marked in email_subscribers.source.
export const COURSE_SOURCE = "course";

const footer = (unsubscribeUrl: string) =>
  [
    ``,
    `Rohan`,
    ``,
    `You get this because you asked for the free lessons on productwithrohan.online/course.`,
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
        `You finish with three things you can show in an interview: a working prototype, the PRD and the test plan behind it. The Handbook, the Prompt Pack and the PRD and Eval Kit come with it.`,
        ``,
        `See what's in each week, and the price today: ${SITE}/course#curriculum`,
        ``,
        `All sales are final, so finish the free week first and buy only if it helped.`,
        footer(u),
      ].join("\n"),
  },
];
