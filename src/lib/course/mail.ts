// Server-only. Emails for course buyers.

import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { COURSE } from "./content";
import { LINK_TTL_MS, SITE_URL, signToken } from "./access";

const FROM = `${COURSE.short} course <${HANDBOOK_FROM_EMAIL}>`;
const OWNER = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;

function signInLink(email: string): string {
  return `${SITE_URL}/api/course/login?t=${encodeURIComponent(signToken("link", email, LINK_TTL_MS))}`;
}

/** paymentId is null for a free copy. */
export async function sendWelcome(email: string, paymentId: string | null) {
  const { error } = await getResend().emails.send({
    from: FROM,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: `You're in: ${COURSE.name}`,
    text: [
      paymentId ? `Thanks for buying ${COURSE.name}.` : `Here's your free copy of ${COURSE.name}.`,
      ``,
      `Open the course on any device with this link (it works for 24 hours):`,
      signInLink(email),
      ``,
      `After that, go to ${SITE_URL}/course, choose "Already bought?" and enter this email. You'll get a fresh link.`,
      ``,
      `Weeks open one at a time. You get each new week as soon as it opens, at no extra cost.`,
      ``,
      `The Handbook, all four PM kits and the steps for every build without code are here once you're signed in:`,
      `${SITE_URL}/course/bonuses`,
      ``,
      ...(paymentId ? [`Payment ID: ${paymentId}`] : []),
      `Questions? Just reply to this email.`,
      ``,
      `Rohan`,
    ].join("\n"),
  });
  if (error) throw new Error(error.message);
}

export async function sendSignInLink(email: string) {
  const { error } = await getResend().emails.send({
    from: FROM,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: `Your sign-in link for ${COURSE.short}`,
    text: [
      `Here's your link to open ${COURSE.name}. It works for 24 hours:`,
      signInLink(email),
      ``,
      `If you didn't ask for this, you can ignore this email.`,
    ].join("\n"),
  });
  if (error) throw new Error(error.message);
}

export async function notifySale(email: string, amountPaise: number, paymentId: string) {
  const { error } = await getResend().emails.send({
    from: FROM,
    to: OWNER,
    subject: `Course sale: ₹${(amountPaise / 100).toLocaleString("en-IN")} from ${email}`,
    text: `New sale of ${COURSE.name}.\n\nBuyer: ${email}\nAmount: ₹${amountPaise / 100}\nPayment ID: ${paymentId}\n`,
  });
  if (error) throw new Error(error.message);
}

export async function notifyFeedback(f: {
  kind: "build" | "testimonial";
  week: number | null;
  email: string;
  name?: string;
  role?: string;
  link?: string;
  message: string;
  consent?: boolean;
  aiReview?: string | null;
}) {
  const subject =
    f.kind === "build"
      ? `Build for feedback: week ${f.week ?? "?"} from ${f.email}`
      : `Course testimonial${f.week ? ` (week ${f.week})` : ""} from ${f.name || f.email}`;
  const lines = [
    f.kind === "build" ? `A buyer sent their week ${f.week ?? "?"} build for feedback.` : `A learner sent a testimonial.`,
    ``,
    `From: ${f.name ? `${f.name} ` : ""}<${f.email}>`,
    f.role ? `Role: ${f.role}` : ``,
    f.link ? `Link: ${f.link}` : ``,
    ``,
    f.message,
    ``,
    f.kind === "testimonial"
      ? f.consent
        ? `They said it's OK to show their name and words on the site.`
        : `They did NOT agree to show it on the site. Keep it private.`
      : f.aiReview
        ? `They got this automatic rubric feedback by email. No reply needed.\n\n${f.aiReview}`
        : `The automatic feedback didn't run for this one. Reply to this email if you want to send feedback yourself.`,
  ].filter((l, i, a) => l !== `` || a[i - 1] !== ``);
  const { error } = await getResend().emails.send({
    from: FROM,
    to: OWNER,
    replyTo: f.email,
    subject,
    text: lines.join("\n"),
  });
  if (error) throw new Error(error.message);
}

/** Sends a buyer the automatic feedback on their build. */
export async function sendBuildReview(email: string, week: number, text: string) {
  const { error } = await getResend().emails.send({
    from: FROM,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: `Your week ${week} feedback: ${COURSE.short}`,
    text: `${text}\n\nOpen the course: ${SITE_URL}/course/week/${week}\n`,
  });
  if (error) throw new Error(error.message);
}
