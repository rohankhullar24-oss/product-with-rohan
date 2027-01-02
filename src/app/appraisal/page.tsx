import Link from "next/link";
import { Metadata } from "next";
import RateTool from "@/components/reviews/RateTool";

export const metadata: Metadata = {
  alternates: { canonical: "/appraisal" },
  title: "Appraisal talk sheet (free) | Product With Rohan",
  description:
    "What to say when you ask for a raise: your wins, your number, no budget, a low hike and more. Free one-page sheet, no sign-up.",
};

const situations: { title: string; asked: string; say: string[]; cue: string }[] = [
  {
    title: "Ask for the talk early",
    asked: "Hi, what did you want to discuss?",
    say: ["Can we set aside [30] minutes to talk about my pay?", "I’d like to do it before the budget is final."],
    cue: "Appraisal meeting ka wait mat karo. Budget band hone se pehle baat karo.",
  },
  {
    title: "What you did this year",
    asked: "So, how was your year?",
    say: ["I [did X]. It took [metric] from [A] to [B].", "I also took on [Y], which wasn’t part of my role before."],
    cue: "Apne 3 sabse bade kaam likh ke le jao. Number nahi hai? Banao mat, asar batao.",
  },
  {
    title: "The amount you want",
    asked: "What are you expecting?",
    say: [
      "I’m looking for [X] a year. Right now it’s [Y].",
      "That’s based on this work and the market pay for my role.",
    ],
    cue: "Sirf percent nahi, rupaye mein bolo. [X] se pehle market range check karo.",
  },
  {
    title: "When there’s no budget",
    asked: "I agree, but there’s no budget.",
    say: ["I understand. Is a one-time bonus possible instead?", "Can we fix a date now to look at this again?"],
    cue: "“Baad mein” par mat ruko. Date lo.",
  },
  {
    title: "When it’s “not yet”",
    asked: "You’re not at the next level yet.",
    say: ["What would I need to show to get there?", "How will we measure it, and by when?"],
    cue: "Bahas mat karo, jawab likh lo. Wahi aapka agla plan hai.",
  },
  {
    title: "The hike feels low",
    asked: "Your hike this year is [X]%.",
    say: [
      "Thanks for telling me. Can you help me understand how it was decided?",
      "Can I take [two days] and come back to you?",
    ],
    cue: "Gusse mein turant reply mat karo.",
  },
  {
    title: "After the talk",
    asked: "Okay, let me see what I can do.",
    say: ["Thanks for your time today. I’ll work on [goal], and we’ll talk again on [date]."],
    cue: "Ye line usi din email par bhejo, taaki baat likhit mein rahe.",
  },
];

const skip: { line: string; why: string }[] = [
  { line: "“My rent and EMI went up.”", why: "Apne kaam ki baat karo, kharche ki nahi." },
  { line: "“[Name] earns more than me.”", why: "Market range ki baat karo, colleague ki nahi." },
  { line: "“Give me this or I’ll quit.”", why: "Khaali dhamki se bharosa kam hota hai." },
];

// Plain links, not next/link: the route counts each tap, and prefetching would
// count people who never tapped.
function SaveButtons() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="/api/hr-call-sheet?sheet=appraisal"
        className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Save the sheet (PDF)
      </a>
      <a
        href="/api/hr-call-sheet?sheet=appraisal&type=png"
        className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
      >
        Open it as a picture
      </a>
    </div>
  );
}

export default function AppraisalPage() {
  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">Free, no sign-up</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">Appraisal talk sheet</h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          Hike chahiye? Ye lines bolo. Seven moments, from asking for the talk to the email after it, with the exact
          words to say. Fill the [brackets] with your own true details.
        </p>
        <SaveButtons />
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          PDF won&apos;t save inside Instagram? Open it as a picture, then press and hold.
        </p>

        <ol className="mt-10 space-y-5">
          {situations.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="font-semibold text-navy dark:text-white">
                {i + 1}. {s.title}
              </h2>
              <p className="mt-3 w-fit max-w-[85%] rounded-2xl rounded-bl-none bg-slate-100 px-4 py-2 text-slate dark:bg-slate-800 dark:text-slate-300">
                “{s.asked}”
              </p>
              {s.say.map((line) => (
                <p
                  key={line}
                  className="ml-auto mt-2 w-fit max-w-[85%] rounded-2xl rounded-br-none bg-accent-light px-4 py-2 font-medium text-[#0f172a]"
                >
                  {line}
                </p>
              ))}
              <p className="mt-3 text-sm text-teal-800 dark:text-teal-300">{s.cue}</p>
            </li>
          ))}
        </ol>

        <section className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-slate-900">
          <h2 className="font-semibold text-navy dark:text-white">Ye 3 baatein mat bolo</h2>
          <ul className="mt-3 space-y-3">
            {skip.map((s) => (
              <li key={s.line}>
                <p className="font-medium text-red-700 dark:text-red-300">{s.line}</p>
                <p className="text-sm text-slate dark:text-slate-400">{s.why}</p>
              </li>
            ))}
          </ul>
        </section>

        <SaveButtons />
        <RateTool tool="appraisal" />

        <section className="mt-12 rounded-2xl bg-[#0f172a] p-6 text-white">
          <h2 className="text-xl font-semibold">Before the talk, write your wins well.</h2>
          <p className="mt-2 text-slate-300">
            The Product Manager Handbook has a KPI list to pick your numbers from, and a formula for writing your work
            as results. You can read one full case free before you decide.
          </p>
          <Link
            href="/handbook"
            className="mt-4 inline-block rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-[#0f172a] hover:opacity-90"
          >
            See the Handbook
          </Link>
        </section>

        <p className="mt-6 text-sm text-slate dark:text-slate-400">
          Talking to a new company instead?{" "}
          <Link href="/hr-call" className="text-accent hover:underline">
            Get the free HR call script sheet
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
