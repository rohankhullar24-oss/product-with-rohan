import type { Metadata } from "next";
import Link from "next/link";
import DecisionWheel from "@/components/DecisionWheel";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Decision Maker Wheel: Spin a Yes or No Wheel Online" },
  description:
    "A free decision wheel: type your options, spin, and get a random pick. Use it as a yes or no wheel or a random name picker. No sign-up.",
  alternates: { canonical: "/projects/decision-dice/wheel" },
};

export default function DecisionWheelPage() {
  return (
    <main className="flex-1 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Decision maker wheel</h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
          Type your options, one per line, and spin. Every option has the same chance of being picked. Start with
          yes or no, or add up to 12 choices.
        </p>
        <div className="mt-10">
          <DecisionWheel />
        </div>

        <p className="mt-12 text-sm text-slate-600 dark:text-slate-400">
          Want a reasoned pick instead of a random one? Try{" "}
          <Link href="/projects/decision-dice" className="text-accent hover:underline">
            Decision Dice
          </Link>
          , which ranks your options using your priorities.
        </p>

        <FaqSection
          className="mt-10 max-w-2xl"
          items={[
            {
              q: "How does the decision wheel work?",
              a: "Type each option on its own line and click Spin the wheel. The wheel picks one option at random using your browser's secure random number generator, then spins to land on it.",
            },
            {
              q: "Is the yes or no wheel fair?",
              a: "Yes. Every option has an equal slice and an equal chance. The pick is made with a cryptographic random number, so no option is favoured.",
            },
            {
              q: "Can I use it as a random name picker?",
              a: "Yes. Type the names, one per line, up to 12, and spin to pick one.",
            },
            {
              q: "Do I need to sign up?",
              a: "No. It is free and runs in your browser. Your options are not saved or sent anywhere.",
            },
          ]}
        />
      </div>
    </main>
  );
}
