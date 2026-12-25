// A visible, server-rendered FAQ plus matching FAQPage structured data.
export type FaqItem = { q: string; a: string };

export default function FaqSection({ items, heading = "Questions", className = "" }: {
  items: FaqItem[];
  heading?: string;
  className?: string;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className={`space-y-4 text-sm text-slate-600 dark:text-slate-400 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">{heading}</h2>
      {items.map((f) => (
        <div key={f.q}>
          <h3 className="font-medium text-slate-900 dark:text-slate-100">{f.q}</h3>
          <p className="mt-1 leading-relaxed">{f.a}</p>
        </div>
      ))}
    </section>
  );
}
