import type { Metadata } from "next";
import DecisionDice from "@/components/DecisionDice";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  alternates: { canonical: "/projects/decision-dice" },
  title: "Decision Dice | Beat Analysis Paralysis",
  description:
    "Break analysis paralysis: enter your options, answer priority questions, and get ranked recommendations with rationale. Perfect for career, product, and life decisions.",
  keywords: ["decision making", "decision tool", "analysis paralysis", "recommendation engine"],
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online/projects/decision-dice",
    title: "Decision Dice | Beat Analysis Paralysis",
    description: "Get ranked recommendations for your toughest decisions.",
  },
};

export default function DecisionDicePage() {
  return (
    <main className="flex-1">
      <DecisionDice />
      <div className="px-6 pb-16">
        <p className="mx-auto mb-8 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Just need a random pick? Spin the{" "}
          <Link href="/projects/decision-dice/wheel" className="text-accent hover:underline">
            decision maker wheel
          </Link>
          , a yes or no wheel you can fill with your own options.
        </p>
        <FaqSection
          className="mx-auto max-w-2xl"
          heading="About Decision Dice"
          items={[
            {
              q: "What is Decision Dice?",
              a: "A free decision maker for when you are stuck between options. List your options, answer a few questions about what matters to you, and get them ranked with a reason for each.",
            },
            {
              q: "Is it random?",
              a: "Partly, on purpose. Your answers push options up or down, and an element of chance breaks ties. It is a nudge to get you moving, not a calculation of the right answer.",
            },
            {
              q: "What can I use it for?",
              a: "Everyday choices like what to do this weekend, as well as career, product and life decisions where you have overthought it and need a push.",
            },
          ]}
        />
      </div>
    </main>
  );
}
