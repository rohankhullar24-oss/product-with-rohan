import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTeardown, getTeardowns } from "@/content/teardowns";
import { TEARDOWN_TEXT } from "@/content/teardown-text";
import { TEARDOWN_FAQ } from "@/content/teardown-faq";
import FaqSection from "@/components/FaqSection";

export function generateStaticParams() {
  return getTeardowns().map((teardown) => ({ slug: teardown.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const teardown = getTeardown(slug);

  if (!teardown) return { title: "Teardown | Product Shots" };

  return {
    title: `${teardown.company} Business Model: Product Teardown${teardown.publishedDate ? ` (${teardown.publishedDate.slice(0, 4)})` : ""}`,
    description: teardown.dek,
    alternates: { canonical: `/productshot/teardowns/${slug}` },
    openGraph: { type: "article", title: `${teardown.company} teardown`, description: teardown.dek },
  };
}

export default async function TeardownPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const teardown = getTeardown(slug);

  if (!teardown) notFound();
  const others = getTeardowns().filter((t) => t.slug !== slug);
  const text = TEARDOWN_TEXT[slug];
  // The first section repeats the page headline, eyebrow and dek already shown above.
  const shown = new Set([teardown.headline, teardown.dek]);
  const body = text
    ? text.sections.map((sec, i) =>
        i === 0
          ? { ...sec, points: sec.points.filter((p) => !shown.has(p) && !/^product teardown/i.test(p)) }
          : sec,
      ).filter((sec, i) => i > 0 || sec.points.length > 0)
    : [];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: teardown.headline,
    description: teardown.dek,
    image: teardown.image,
    ...(teardown.publishedDate ? { datePublished: teardown.publishedDate } : {}),
    author: { "@id": "https://productwithrohan.online/#person" },
    about: { "@type": "Organization", name: teardown.company },
    mainEntityOfPage: `https://productwithrohan.online/productshot/teardowns/${slug}`,
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto w-full max-w-3xl px-6 py-10 md:pt-16">
        <Link
          href="/productshot/teardowns"
          className="text-sm text-accent hover:underline"
        >
          ← Back to teardowns
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          {teardown.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
          {teardown.headline}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          {teardown.dek}
        </p>

        <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={teardown.image}
            alt={`${teardown.company} teardown infographic: ${teardown.headline}`}
            className="w-full"
          />
        </div>

        {text && (
          <article className="mt-10 space-y-8 text-slate-700 dark:text-slate-300">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              {teardown.company} teardown: the full breakdown
            </h2>
            {text.metrics.length > 0 && (
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {text.metrics.map((m, mi) => (
                  <div key={mi} className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                    <dt className="text-sm text-slate-500 dark:text-slate-400">{m.label}</dt>
                    <dd className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {body.map((sec, i) => (
              <section key={`${i}-${sec.heading}`}>
                {i > 0 || sec.heading !== teardown.headline ? (
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{sec.heading}</h3>
                ) : null}
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                  {sec.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>
              </section>
            ))}
            {text.sources.length > 0 && (
              <p className="text-sm text-slate-500 dark:text-slate-400">Sources: {text.sources.join(" · ")}</p>
            )}
          </article>
        )}

        {TEARDOWN_FAQ[slug] && (
          <FaqSection className="mt-10" heading={`${teardown.company}: common questions`} items={TEARDOWN_FAQ[slug]} />
        )}

        <nav aria-label="More teardowns" className="mt-12">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">More company teardowns</h2>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {others.map((t) => (
              <li key={t.slug}>
                <Link href={`/productshot/teardowns/${t.slug}`} className="text-accent hover:underline">
                  {t.company} teardown
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
