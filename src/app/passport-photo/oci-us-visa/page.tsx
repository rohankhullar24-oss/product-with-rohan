import type { Metadata, Viewport } from "next";
import Link from "next/link";
import PassportPhoto from "../PassportPhoto";
import { PASSPORT_PHOTO_PRICE_INR, PRESETS } from "@/lib/passport-photo/presets";
import FaqSection from "@/components/FaqSection";

const us = PRESETS.us;
const description = `Make a 2 × 2 inch (51 × 51 mm) photo for a US visa or OCI application from a selfie: white background, ${us.width} × ${us.height} pixels, under ${us.maxKB} KB, plus a print sheet. ₹${PASSPORT_PHOTO_PRICE_INR} per photo, free preview.`;

export const metadata: Metadata = {
  alternates: { canonical: "/passport-photo/oci-us-visa" },
  title: { absolute: "OCI and US Visa Photo Maker Online: 2×2 Inch, 600×600 px" },
  description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function OciUsVisaPhotoPage() {
  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link href="/passport-photo" className="text-sm text-slate-500 hover:text-teal-600 dark:text-slate-400">
          ← Passport photo maker
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">OCI and US visa photo maker</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{description}</p>
        <PassportPhoto initialPreset="us" />
        <section className="mt-12 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">How it works</h2>
          <p>
            The US visa / OCI size is already selected. Upload or take a selfie, and the background is changed to
            plain white. You line your head up inside the guide, check the free preview, and pay once to download
            the square {us.width} × {us.height} pixel JPEG for the online form and a print sheet for 6 × 4 inch photo
            paper.
          </p>
          <p>
            Nothing is stored. The edited photo is handed back to your browser and expires after 24 hours. For an
            Indian passport instead, use the{" "}
            <Link href="/passport-photo" className="text-teal-600 hover:underline">
              35 × 45 mm passport photo maker
            </Link>
            .
          </p>
        </section>
        <FaqSection
          className="mt-12"
          items={[
            {
              q: "What size is an OCI or US visa photo?",
              a: `2 × 2 inches (51 × 51 mm), square, on a plain white background. This tool saves it as ${us.width} × ${us.height} pixels, under ${us.maxKB} KB. Check the latest rules of the office you are applying to.`,
            },
            {
              q: "Can I make an OCI photo from a selfie at home?",
              a: "Yes. Upload a clear, front-facing selfie in good light. The background is replaced with white, and you position your head inside the guide before downloading.",
            },
            {
              q: "How much does it cost?",
              a: `The preview is free. You pay ₹${PASSPORT_PHOTO_PRICE_INR} only when you download the final photo and print sheet.`,
            },
            {
              q: "Should I keep my own clothes?",
              a: "For a visa or OCI application, choose Keep my clothes. The formal attire options are meant for job, exam and ID forms.",
            },
          ]}
        />
      </div>
    </main>
  );
}
