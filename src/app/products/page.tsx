import Link from "next/link";
import { Metadata } from "next";
import { COURSE, currentPriceInr } from "@/lib/course/content";
import { handbookPriceInr, kitOffer, kitPage, LISTED_KITS } from "@/lib/kits-catalog";

// Prices follow the date, so the page is made fresh for each visit.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Shop: course, Handbook and PM kits | Product With Rohan",
  description:
    "Everything you can buy from Product With Rohan: the AI for PMs course, The Product Manager Handbook and ready-to-use AI kits for product managers. Instant access.",
};

type Item = { href: string; name: string; price: string; was?: string; blurb: string; tag: string };

export default function ShopPage() {
  const courseOffer = kitOffer("ai-pm-course");
  const items: Item[] = [
    {
      href: "/course",
      name: COURSE.name,
      price: `₹${currentPriceInr().toLocaleString("en-IN")}`,
      was: courseOffer ? `₹${courseOffer.usualInr.toLocaleString("en-IN")}` : undefined,
      blurb: "Six self-paced weeks, no code needed. Comes with the Handbook and all four kits below. Week 1 is free.",
      tag: "Course",
    },
    {
      href: "/handbook",
      name: "The Product Manager Handbook",
      price: `₹${handbookPriceInr()}`,
      was: kitOffer("handbook") ? `₹${kitOffer("handbook")!.usualInr}` : undefined,
      blurb: "Five volumes and 93 chapters, from PM foundations to AI product management and interview guides.",
      tag: "Book",
    },
    ...LISTED_KITS.map((k) => ({
      href: kitPage(k),
      name: k.name,
      price: `₹${k.priceInr}`,
      was: k.valueInr ? `₹${k.valueInr.toLocaleString("en-IN")}` : undefined,
      blurb: k.tagline,
      tag: k.valueInr ? "Bundle" : "Kit",
    })),
  ];

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">Shop</h1>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">
          Courses, books and kits for product managers. Pay by UPI or card, and get access straight away. Your link
          also goes to your email, so you can come back on any device.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:border-accent dark:border-slate-700 dark:bg-slate-900"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">{i.tag}</span>
              <span className="mt-2 text-lg font-semibold text-navy group-hover:text-accent dark:text-white">{i.name}</span>
              <span className="mt-2 flex-1 text-sm text-slate dark:text-slate-400">{i.blurb}</span>
              <span className="mt-4 text-sm font-semibold text-navy dark:text-white">
                {i.price}
                {i.was && <span className="ml-2 font-normal text-slate-400 line-through">{i.was}</span>}
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-slate-400 dark:text-slate-500">
          Sold by Rohan Khullar, Gurugram, India. Digital products; nothing is shipped. Payments are processed by
          Razorpay. See the{" "}
          <Link href="/refund-policy" className="text-accent hover:underline">
            refund policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
