import Link from "next/link";

/** Sends readers of an article or the Handbook page straight into the first free lesson. */
export default function FreeLessonCard() {
  return (
    <div className="mt-12 rounded-xl border border-accent/40 bg-accent/5 p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Free lesson · 2 minutes</p>
      <p className="mt-2 font-semibold text-navy dark:text-white">Could you build the AI feature, not only spec it?</p>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        My AI course for PMs takes you from PRD to a working prototype. Week 1 is free, in English and Hindi, with no
        sign-up.
      </p>
      <Link
        href="/course/week/1/lesson/1.1"
        className="mt-3 inline-flex items-center text-sm font-semibold text-accent hover:underline"
      >
        Watch the first lesson →
      </Link>
      <p className="mt-3 text-sm text-slate dark:text-slate-400">
        Not sure where you stand?{" "}
        <Link href="/ai-pm-test" className="text-accent hover:underline">
          Take the free AI product manager test
        </Link>
        . Ten decisions, about three minutes.
      </p>
    </div>
  );
}
