// The 3-email welcome series for people who join the Product Shots list
// without an account. Plain text, in Rohan's voice. Prices are left out on
// purpose: they change, and each link opens the live page.

const SITE = "https://productwithrohan.online";

export type WelcomeEmail = { subject: string; body: (unsubscribeUrl: string) => string };

// Days after the previous email that each next one goes out.
export const WELCOME_GAP_DAYS = [0, 2, 3];

const footer = (unsubscribeUrl: string) =>
  [
    ``,
    `Rohan`,
    ``,
    `You get this because you joined the Product Shots list on productwithrohan.online.`,
    `Unsubscribe from all emails: ${unsubscribeUrl}`,
  ].join("\n");

export const WELCOME_EMAILS: WelcomeEmail[] = [
  {
    subject: "You're in: how to get the most from Product Shots",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Thanks for joining. Each week you'll get one new Product Shot: a real PM interview or product sense question with a worked answer.`,
        ``,
        `The trick that makes them useful: write your own answer in 10 minutes before you reveal mine. Then compare where you went wide and where I went deep.`,
        ``,
        `Start with this week's Shot: ${SITE}/productshot/shots`,
        ``,
        `Over the next few days I'll send you two short emails: the answer structure I use for product sense questions, and where to go next if you're preparing for interviews.`,
        footer(u),
      ].join("\n"),
  },
  {
    subject: "The 4-part structure I use for product sense answers",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Most product sense answers fail the same way: they jump to features. Here's the structure I use instead.`,
        ``,
        `1. Goal: what is the company trying to move, and why now?`,
        `2. Users: pick one segment and say why that one.`,
        `3. Problems: list their top pains, then choose one to solve.`,
        `4. Solutions and the metric: two or three ideas, pick one, and name how you'd know it worked.`,
        ``,
        `Try it on this week's Shot: ${SITE}/productshot/shots`,
        ``,
        `If you want this worked through across dozens of real cases and company interview guides, it's all in The Product Manager Handbook: ${SITE}/handbook`,
        footer(u),
      ].join("\n"),
  },
  {
    subject: "Preparing for PM interviews? Here's where to go next",
    body: (u) =>
      [
        `Hi,`,
        ``,
        `Last email in this short series. After this you'll just get the weekly Shot.`,
        ``,
        `If you're preparing for PM interviews, here's what I'd pick, depending on where you are:`,
        ``,
        `- The Product Manager Handbook: product sense, execution and company guides, with worked cases. ${SITE}/handbook`,
        `- The PM Career Bundle: the Handbook plus the interview pack, resume kit, prompt pack and PRD kit together. ${SITE}/products/pm-career-bundle`,
        `- Moving into AI products: week 1 of my AI for PMs course is free. ${SITE}/course`,
        ``,
        `Hit reply and tell me which role you're preparing for. I read every reply.`,
        footer(u),
      ].join("\n"),
  },
];

export function unsubscribeUrlFor(email: string): string {
  return `${SITE}/unsubscribe?email=${encodeURIComponent(email)}`;
}
