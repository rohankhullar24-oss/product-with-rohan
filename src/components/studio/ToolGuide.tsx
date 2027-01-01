import Link from "next/link";
import StudioMaker from "./StudioMaker";
import { STUDIO_APPS } from "./apps";
import { TOOL_GUIDES } from "./guides";
import type { ToolGuide as Guide } from "./guides";

// Server-rendered how-to, features and FAQ shown under an Open Studio tool, so
// the page has real text for search engines and for visitors before the
// client-only editor loads.
export default function ToolGuide({
  slug,
  guide: override,
  related,
}: {
  slug: string;
  /** Task pages (such as "Compress PDF to 200 KB") pass their own text. */
  guide?: Guide;
  /** Extra links shown before the other tools, e.g. other task pages. */
  related?: { href: string; label: string }[];
}) {
  const guide = override ?? TOOL_GUIDES[slug];
  if (!guide) return null;
  const others = STUDIO_APPS.filter((a) => a.slug !== slug);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="border-t border-slate-800 bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 text-slate-300 sm:px-6">
        <h2 className="text-2xl font-bold text-white">{guide.heading}</h2>
        <p className="mt-3 leading-relaxed">{guide.intro}</p>

        <h3 className="mt-8 text-lg font-semibold text-white">How to use it</h3>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          {guide.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <h3 className="mt-8 text-lg font-semibold text-white">What it can do</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {guide.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <h3 className="mt-8 text-lg font-semibold text-white">Questions</h3>
        <div className="mt-3 space-y-4">
          {guide.faq.map((f) => (
            <div key={f.q}>
              <h4 className="font-medium text-white">{f.q}</h4>
              <p className="mt-1 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        {related && related.length > 0 && (
          <>
            <h3 className="mt-8 text-lg font-semibold text-white">Related</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-accent hover:underline">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <h3 className="mt-8 text-lg font-semibold text-white">More free tools in Open Studio</h3>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(override ? STUDIO_APPS : others).map((a) => (
            <li key={a.slug}>
              <Link href={`/projects/studio/${a.slug}`} className="text-accent hover:underline">
                {a.name}
              </Link>{" "}
              <span className="text-slate-400">· {a.tagline}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <StudioMaker where="tool" />
        </div>
      </div>
    </section>
  );
}
