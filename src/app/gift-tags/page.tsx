import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import GiftTagCheckout from "@/components/GiftTagCheckout";
import HandbookDownloadButton from "@/components/HandbookDownloadButton";
import { GIFT_TAGS_PRICE_INR, isPaidGiftTagOrder } from "@/lib/gift-tags";

export const metadata: Metadata = {
  alternates: { canonical: "/gift-tags" },
  title: "Christmas Gift Tag Pack (Printable) | Rohan Khullar",
  description: `32 printable Christmas gift tags in 4 colour styles. A4 PDF, ₹${GIFT_TAGS_PRICE_INR}, instant download.`,
};

export default async function GiftTagsPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string; payment_id?: string; signature?: string }>;
}) {
  const { order_id: orderId, payment_id: paymentId, signature } = await searchParams;

  let paid = false;
  if (orderId && paymentId && signature) {
    try {
      paid = await isPaidGiftTagOrder(orderId, paymentId, signature);
    } catch (error) {
      console.error("[gift-tags] payment check failed:", error);
    }
  }
  const params = new URLSearchParams({
    order_id: orderId ?? "",
    payment_id: paymentId ?? "",
    signature: signature ?? "",
  });

  return (
    <main className="flex-1 bg-white dark:bg-slate-950 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          Christmas Gift Tag Pack
        </h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          32 printable tags in 4 colour styles, with To and From lines. A 4-page A4 PDF: print on
          card paper, cut along the edges, punch the hole and tie. This is a digital download;
          nothing is shipped.
        </p>

        {paid ? (
          <div className="mt-8">
            <p className="font-semibold text-navy dark:text-white">
              Payment confirmed. Bookmark this page to download again.
            </p>
            <HandbookDownloadButton
              href={`/api/gift-tags/download?${params.toString()}`}
              filename="Christmas-Gift-Tag-Pack.pdf"
              label="Download your tags (PDF)"
              className="mt-4 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-accent disabled:opacity-70 dark:bg-slate-700"
            />
          </div>
        ) : (
          <GiftTagCheckout />
        )}

        <Image
          src="/gift-tags-preview.png"
          alt="Preview of one page of the Christmas gift tags"
          width={496}
          height={702}
          className="mt-8 h-auto w-full rounded-xl border border-slate-200 dark:border-slate-700"
        />

        <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
          Sold by Rohan Khullar, Gurugram, India. For personal use. Payments are processed by
          Razorpay. All sales are final on delivery; if you were charged and got no file, email
          rohankhullar24@gmail.com with your payment ID within 7 days.
        </p>
      </div>
    </main>
  );
}
