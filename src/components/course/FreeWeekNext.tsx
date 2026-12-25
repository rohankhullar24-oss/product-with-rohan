import Link from "next/link";
import CourseWaitlist from "@/components/course/CourseWaitlist";

/** Shown on the free week's pages: keep the lessons by email, or see the full course. */
export default function FreeWeekNext() {
  return (
    <section className="mt-12 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-navy dark:text-white">Keep the free week in your inbox</h2>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        I&apos;ll send you the links to all five free lessons, then two short emails about the builds and the full
        course. Unsubscribe any time.
      </p>
      <div className="mt-4">
        <CourseWaitlist />
      </div>
      <p className="mt-4 text-sm text-slate dark:text-slate-400">
        Ready for weeks 2 to 6?{" "}
        <Link href="/course#buy" className="text-accent hover:underline">
          See the full course
        </Link>
      </p>
    </section>
  );
}
