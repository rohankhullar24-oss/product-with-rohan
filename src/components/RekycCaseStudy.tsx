import Link from "next/link";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-navy dark:text-white">{title}</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-slate dark:text-slate-400">{children}</div>
    </div>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-navy dark:text-white">{children}</strong>;
}

const RESULTS = [
  { measure: "Retailers who finished re-KYC without help", before: "5%", after: "50%" },
  { measure: "Shop photos rejected at review", before: "50%", after: "2%" },
];

export default function RekycCaseStudy() {
  return (
    <section className="bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link href="/projects/all" className="text-sm text-accent hover:underline">
          ← Back to all projects
        </Link>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent">
          Product Case Study
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy dark:text-white sm:text-4xl">
          Fixing a re-KYC flow that only 5% of retailers could finish
        </h1>

        <ul className="mt-6 space-y-1 text-sm text-slate dark:text-slate-400">
          <li><B>Role:</B> Product Manager, B2B onboarding and lifecycle, at a payments bank</li>
          <li><B>Users:</B> existing retailers due to verify their identity and shop again</li>
          <li><B>Status:</B> shipped</li>
        </ul>

        <p className="mt-6 text-lg leading-relaxed text-slate dark:text-slate-400">
          I took a broken re-KYC flow from 5% to 50% completion without help, and cut shop-photo
          rejections from 50% to 2%. Most of the work was finding what was failing and fixing it, one
          screen at a time.
        </p>

        <Section title="The problem">
          <p>
            A bank has to check from time to time that its customers&apos; details are still correct. For
            a small shopkeeper, that means proving who they are and what their shop looks like, again.
          </p>
          <p>Our flow for this was new, and it failed on nearly every screen:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><B>Blank pages:</B> some screens showed nothing at all.</li>
            <li><B>Generic errors:</B> the message didn&apos;t say what had gone wrong.</li>
            <li><B>Rejected photos:</B> the review step turned down half of all shop photos.</li>
          </ul>
          <p>
            Only 5% of retailers finished on their own. Most completed cases needed someone from sales or
            support to step in.
          </p>
        </Section>

        <Section title="My role">
          <p>
            I was the product manager for the merchant onboarding and lifecycle platform, which serves
            600K+ merchant and retailer partners. Re-KYC was part of it. I led the diagnosis and the
            fixes, working with engineering, design, operations and business teams.
          </p>
        </Section>

        <Section title="Three decisions">
          <ol className="list-decimal space-y-4 pl-5">
            <li>
              <B>Repair the flow before redesigning it.</B> I went through the journey screen by screen,
              listed where it failed, fixed those points and stitched the steps back together. The
              trade-off was living with the existing design for longer. But a new design on top of broken
              screens would have failed in the same places.
            </li>
            <li>
              <B>Count only the people who finished without help.</B> Counting assisted cases would have
              made the flow look healthier than it was. Unassisted completion gave us a much lower
              starting number, and an honest one.
            </li>
            <li>
              <B>Treat photo rejections as a process problem.</B> The answer wasn&apos;t only in the app.
              We changed the operating procedure for photo checks and gave the review team better
              visibility of what they were reviewing. That meant changing how a team worked, which is
              slower to agree on than a new screen.
            </li>
          </ol>
        </Section>

        <Section title="What shipped">
          <ul className="list-disc space-y-2 pl-5">
            <li>Fixes for the blank pages and unclear errors across the journey</li>
            <li>One connected flow that a retailer could complete alone</li>
            <li>A new operating procedure for shop-photo checks</li>
            <li>Better visibility for the photo review team</li>
          </ul>
        </Section>

        <Section title="Results">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900">
                <tr>
                  <th className="px-4 py-3 font-semibold text-navy dark:text-white">Measure</th>
                  <th className="px-4 py-3 font-semibold text-navy dark:text-white">Before</th>
                  <th className="px-4 py-3 font-semibold text-navy dark:text-white">After</th>
                </tr>
              </thead>
              <tbody>
                {RESULTS.map((r) => (
                  <tr key={r.measure} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-4 py-3">{r.measure}</td>
                    <td className="px-4 py-3">{r.before}</td>
                    <td className="px-4 py-3 text-base font-bold text-accent">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Completion went up ten times. It also means half still weren&apos;t finishing alone, so I
            don&apos;t call this solved.
          </p>
        </Section>

        <Section title="The version I'd build next">
          <p>
            I designed a shorter flow as a clickable prototype, which you can{" "}
            <a href="#prototype" className="text-accent hover:underline">try on this page</a>. It uses
            sample data, and the results above don&apos;t come from it.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>CKYC first, Aadhaar once:</B> you start with a CKYC one-time password. If you don&apos;t
              have it, you go straight to Aadhaar. Either way, you do the Aadhaar face or fingerprint
              check only once.
            </li>
            <li>
              <B>Less typing:</B> Aadhaar, PAN and most shop details are already filled in, and you edit
              what has changed.
            </li>
            <li>
              <B>Live photos only:</B> the shop photos are taken with the camera, not picked from the
              gallery.
            </li>
            <li>
              <B>Two working screens:</B> identity first, then the shop. There are no success messages in
              between.
            </li>
          </ul>
        </Section>

        <Section title="What I learned">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>Look for what&apos;s broken before asking what&apos;s missing.</B> A flow can lose nearly
              everyone without lacking a single feature.
            </li>
            <li>
              <B>Pick the measure that can embarrass you.</B> Unassisted completion showed how much work
              sales and support were quietly doing.
            </li>
            <li>
              <B>Some product problems belong to a team&apos;s process.</B> Half of our photos were failing
              at a review step, so the review had to change too.
            </li>
          </ul>
          <p>
            There&apos;s a full volume on product execution in{" "}
            <Link href="/handbook" className="text-accent hover:underline">The Product Manager Handbook</Link>.
          </p>
        </Section>
      </div>
    </section>
  );
}
