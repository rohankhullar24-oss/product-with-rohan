import { shownReviews } from "@/lib/reviews";

/** Real reviews for one product. Renders nothing until there is at least one. */
export default async function Reviews({ product }: { product: string }) {
  const { count, average, items } = await shownReviews(product);
  if (!count) return null;
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold text-navy dark:text-white">What people say</h2>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        {count >= 3 && `${average.toFixed(1)} out of 5 from ${count} reviews. `}
        From buyers and people who got a free copy, good or bad, in their own words.
      </p>
      <ul className="mt-4 space-y-4">
        {items.map((r) => (
          <li key={r.id} className="rounded-xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-semibold text-accent">{r.rating} out of 5</p>
            <p className="mt-2 whitespace-pre-line break-words text-navy dark:text-white">{r.message}</p>
            <p className="mt-3 text-sm text-slate dark:text-slate-400">
              {r.name || "A reader"}
              {r.role && `, ${r.role}`}
              {r.free_copy ? " · Got a free copy" : " · Bought it"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
