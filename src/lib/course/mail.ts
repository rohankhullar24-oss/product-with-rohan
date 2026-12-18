// Server-only. Emails for course buyers.

import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { COURSE } from "./content";
import { LINK_TTL_MS, SITE_URL, signToken } from "./access";

const FROM = `${COURSE.short} course <${HANDBOOK_FROM_EMAIL}>`;
const OWNER = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;

function signInLink(email: string): string {
  return `${SITE_URL}/api/course/login?t=${encodeURIComponent(signToken("link", email, LINK_TTL_MS))}`;
}

export async function sendWelcome(email: string, paymentId: string) {
  const { error } = await getResend().emails.send({
    from: FROM,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: `You're in: ${COURSE.name}`,
    text: [
      `Thanks for buying ${COURSE.name}.`,
      ``,
      `Open the course on any device with this link (it works for 24 hours):`,
      signInLink(email),
      ``,
      `After that, go to ${SITE_URL}/course, choose "Already bought?" and enter this email. You'll get a fresh link.`,
      ``,
      `Weeks open one at a time. You get each new week as soon as it opens, at no extra cost.`,
      ``,
      `Payment ID: ${paymentId}`,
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
