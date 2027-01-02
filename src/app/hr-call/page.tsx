import Link from "next/link";
import { Metadata } from "next";
import RateTool from "@/components/reviews/RateTool";

export const metadata: Metadata = {
  alternates: { canonical: "/hr-call" },
  title: "HR call script sheet (free) | Product With Rohan",
  description:
    "What to say when HR calls: expected CTC, notice period, a low offer and four more. Free one-page sheet, no sign-up.",
};

const situations: { title: string; asked: string; say: string[]; cue: string }[] = [
  {
    title: "HR calls while you’re at work",
    asked: "Hi, is this a good time to talk?",
    say: [
      "Thanks for calling. I can’t talk right now. Can I call you at [6:30]?",
      "Could you send me the job description?",
    ],
    cue: "Phir us time par khud call karo. JD pehle padh lo.",
  },
  {
    title: "Why you want to move",
    asked: "Why are you looking for a change?",
    say: ["I’ve worked on [X]. Next I want to do more of [Y], and this role has it."],
    cue: "Asli wajah batao, par apni company ki burai mat karo.",
  },
  {
    title: "Your pay today",
    asked: "What’s your current CTC?",
    say: ["It’s [X] in total: [Y] fixed and [Z] variable."],
    cue: "Sach bolo. Recruiter proof maang sakte hain.",
  },
  {
    title: "The pay you want",
    asked: "What’s your expected CTC?",
    say: ["What range is set for this role?", "I’m looking at [X] to [Y], based on the scope."],
    cue: "Pehle range poocho. [X] wahi rakho jo aapko chalega.",
  },
  {
    title: "When you can join",
    asked: "What’s your notice period?",
    say: ["It’s [90] days, as per my contract.", "I can ask for an early release, once I have your offer."],
    cue: "Joining date ka vaada tabhi karo, jab apni company se likhit mein mile.",
  },
  {
    title: "Before you hang up",
    asked: "Anything you want to ask?",
    say: ["How many rounds are there, and what does each one check?", "When should I expect to hear back?"],
    cue: "Jawab likh lo. Date nikal jaaye to follow up karo.",
  },
  {
    title: "The offer feels low",
    asked: "We’re happy to offer you [amount].",
    say: ["Based on the scope, could we look at [X]?", "If the fixed can’t move, is a joining bonus possible?"],
    cue: "Haan bolne se pehle poora offer likhit mein lo: fixed, bonus, joining date.",
  },
];

// Plain links, not next/link: the route counts each tap, and prefetching would
// count people who never tapped.
function SaveButtons() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="/api/hr-call-sheet"
        className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Save the sheet (PDF)
      </a>
      <a
        href="/api/hr-call-sheet?type=png"
        className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
      >
        Open it as a picture
      </a>
    </div>
  );
}

export default function HrCallPage() {
  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">Free, no sign-up</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">HR call script sheet</h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          HR ka call aaye, to ye lines bolo. Seven moments from the first call to the offer, with the exact words to
          say. Fill the [brackets] with your own true details.
        </p>
        <SaveButtons />
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          Came from Instagram and the PDF won&apos;t save? Open it as a picture, then press and hold.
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

        <SaveButtons />
        <RateTool tool="hr-call" />

        <section className="mt-12 rounded-2xl bg-[#0f172a] p-6 text-white">
          <h2 className="text-xl font-semibold">After the HR call, the PM rounds begin.</h2>
          <p className="mt-2 text-slate-300">
            The Product Manager Handbook has 14 company interview guides and 19 solved cases. You can read one full case
            free before you decide.
          </p>
          <Link
            href="/handbook"
            className="mt-4 inline-block rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-[#0f172a] hover:opacity-90"
          >
            See the Handbook
          </Link>
        </section>

        <p className="mt-6 text-sm text-slate dark:text-slate-400">
          Asking for a raise where you work now?{" "}
          <Link href="/appraisal" className="text-accent hover:underline">
            Get the free appraisal talk sheet
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
