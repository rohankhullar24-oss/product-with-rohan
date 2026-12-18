import Link from "next/link";
import { Metadata } from "next";
import { COURSE, getWeek, isOpen, opensLabel } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { certificateId } from "@/lib/course/certificate";
import Certificate from "@/components/course/Certificate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Certificate of completion | ${COURSE.short}`,
  robots: { index: false },
};

export default async function CertificatePage() {
  const buyer = await courseAccess();
  const last = getWeek(6)!;
  const open = isOpen(last);

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/course" className="text-sm text-accent hover:underline print:hidden">
          ← {COURSE.short} course
        </Link>
        {!buyer ? (
          <section className="mt-6">
            <h1 className="text-3xl font-semibold text-navy dark:text-white">Certificate of completion</h1>
            <p className="mt-3 text-slate dark:text-slate-400">
              The certificate comes with the full course. If you bought it, open the course from the sign-in link in
              your email, or use &quot;Already bought?&quot; on the{" "}
              <Link href="/course#buy" className="text-accent hover:underline">
                course page
              </Link>
              .
            </p>
          </section>
        ) : !open ? (
          <section className="mt-6">
            <h1 className="text-3xl font-semibold text-navy dark:text-white">Your certificate opens {opensLabel(last)}</h1>
            <p className="mt-3 text-slate dark:text-slate-400">
              It unlocks when week 6, the capstone, opens. Finish the builds as they come out and you&apos;ll be ready.
            </p>
          </section>
        ) : (
          <Certificate
            course={COURSE.name}
            id={certificateId(buyer)}
            date={new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}
          />
        )}
      </div>
    </main>
  );
}
