import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import HandbookDownloadButton from "@/components/HandbookDownloadButton";
import KitCheckout from "@/components/kits/KitCheckout";
import { fullSetChoice, getKit, kitOffer, kitPage, LISTED_KITS, topmateUrl } from "@/lib/kits-catalog";
import { seemsAbroad } from "@/lib/visitor";
import { checkToken, hasKitPurchase } from "@/lib/kits";
import Reviews from "@/components/reviews/Reviews";
import { FREE_COPY_PREFIX, reviewPath } from "@/lib/reviews";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return LISTED_KITS.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const kit = getKit((await params).slug);
  if (!kit) return {};
  if (kit.listed === false) return { title: `${kit.name} | Your download`, robots: { index: false } };
  return {
    alternates: { canonical: `/products/${kit.slug}` },
    title: `${kit.name} | Product With Rohan`,
    description: `${kit.tagline} Instant download, ₹${kit.priceInr}.`,
    openGraph: {
      type: "website",
      url: `https://productwithrohan.online/products/${kit.slug}`,
      title: kit.name,
      description: kit.tagline,
      images: [kit.previews[0].src],
    },
  };
}

export default async function KitPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<{ o?: string; t?: string }>;
}) {
  const kit = getKit((await params).slug);
  if (!kit) notFound();
  const { o: orderId = "", t: token = "" } = await searchParams;

  let paid = false;
  if (orderId && token) {
    try {
      paid = checkToken(kit.slug, orderId, token) && (await hasKitPurchase(kit.slug, orderId));
    } catch (error) {
      console.error("[kits] purchase check failed:", error);
    }
  }
  // Products with their own sales page only use this page to deliver files.
  if (!paid && kit.listed === false) redirect(kitPage(kit));
  const other = LISTED_KITS.find((k) => k.slug !== kit.slug);

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">{kit.name}</h1>
        <p className="mt-3 text-lg text-slate dark:text-slate-300">{kit.tagline}</p>

        {paid ? (
          <div className="mt-8 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
            <p className="font-semibold text-navy dark:text-white">
              {orderId.startsWith(FREE_COPY_PREFIX) ? "This free copy is yours." : "Payment confirmed."} Your files are below, and the
              link is in your email too.
            </p>
            <p className="mt-1 text-sm text-slate dark:text-slate-400">
              Bookmark this page to download again. Any updated version shows up here for free.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {kit.files.map((f) => (
                <HandbookDownloadButton
                  key={f.key}
                  href={`/api/kits/download?${new URLSearchParams({ slug: kit.slug, o: orderId, t: token, file: f.key })}`}
                  filename={f.filename}
                  label={f.label}
                  className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-accent disabled:opacity-70 dark:bg-slate-700"
                />
              ))}
            </div>
            <p className="mt-5 text-sm text-slate dark:text-slate-400">
              Used it already?{" "}
              <Link href={reviewPath(kit.slug, orderId)} className="text-accent hover:underline">
                Tell me how it was
              </Link>
              , good or bad.
            </p>
            <p className="mt-3 text-sm text-slate dark:text-slate-400">
              Want to build AI products, not just spec them? Week 1 of{" "}
              <Link href="/course" className="text-accent hover:underline">
                From PRD to Prototype: AI for Product Managers
              </Link>{" "}
              is free.
            </p>
          </div>
        ) : (
          <>
            {orderId && (
              <p className="mt-6 text-sm text-red-600 dark:text-red-400">
                That download link didn&apos;t work. Use &quot;Already bought?&quot; below to get a fresh one by email.
              </p>
            )}
            <KitCheckout
              slug={kit.slug}
              name={kit.name}
              priceInr={kit.priceInr}
              offer={kitOffer(kit.slug)}
              choiceLabel="Only this kit"
              fullSet={fullSetChoice(kit.slug)}
              abroadUrl={topmateUrl(kit.slug)}
              abroad={await seemsAbroad()}
            />
          </>
        )}

        <p className="mt-10 text-slate dark:text-slate-400">{kit.description}</p>

        <h2 className="mt-10 text-xl font-semibold text-navy dark:text-white">What you get</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate dark:text-slate-400">
          {kit.includes.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-semibold text-navy dark:text-white">Who it&apos;s for</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate dark:text-slate-400">
          {kit.forWho.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {kit.previews.map((p) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={910}
              height={1287}
              className="h-auto w-full rounded-xl border border-slate-200 dark:border-slate-700"
            />
          ))}
        </div>

        <Reviews product={kit.slug} />

        {other && (
          <p className="mt-10 text-sm text-slate dark:text-slate-400">
            Also see{" "}
            <Link href={`/products/${other.slug}`} className="text-accent hover:underline">
              {other.name}
            </Link>{" "}
            (₹{other.priceInr}).
          </p>
        )}

        <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
          Sold by Rohan Khullar, Gurugram, India. A digital download for personal use; nothing is shipped. Payments are
          processed by Razorpay. All sales are final once the files are delivered; if you were charged and got no file,
          email rohankhullar24@gmail.com with your payment ID within 7 days.
        </p>
      </div>
    </main>
  );
}
