import type { Metadata, Viewport } from "next";
import Link from "next/link";
import PassportPhoto from "./PassportPhoto";
import { PASSPORT_PHOTO_PRICE_INR } from "@/lib/passport-photo/presets";
import FaqSection from "@/components/FaqSection";

const description = `Upload a selfie, get a passport photo: AI white background, optional suit, exact 35 × 45 mm crop, under 50 KB, plus a 6 × 4 in print sheet. ₹${PASSPORT_PHOTO_PRICE_INR} per photo.`;

export const metadata: Metadata = {
  alternates: { canonical: "/passport-photo" },
  title: "Passport Size Photo Maker Online: 35×45 mm, Under 50 KB",
  description,
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online/passport-photo",
    title: "AI Passport Photo Maker (India)",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function PassportPhotoPage() {
  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-slate-500 hover:text-teal-600 dark:text-slate-400">
          ← productwithrohan
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">AI Passport Photo Maker</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{description}</p>
        <PassportPhoto />
        <section className="mt-12 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">How it works</h2>
          <p>
            Your selfie goes to an AI image model that swaps the background for plain white and, if you
            ask, dresses you in formal wear. You line the head up inside the guide, pay once, and get the
            upload-ready JPEG (exact pixels, 300 DPI, compressed under the size limit) and a print sheet
            any photo shop or cyber cafe can print on 6 × 4 in paper.
          </p>
          <p>
            Nothing is stored. The edited photo is sealed and handed back to your browser, and it expires
            after 24 hours.
          </p>
          <p>
            Passport offices want a true likeness. For a passport application, &quot;Keep my clothes&quot; is
            the safest choice; the attire options suit job, exam and ID forms. Check the latest rules of
            the office you are applying to.
          </p>
          <p>
            Applying for a US visa or OCI? Use the{" "}
            <Link href="/passport-photo/oci-us-visa" className="text-teal-600 hover:underline">
              OCI and US visa photo maker
            </Link>
            , with the 2 × 2 inch size already selected.
          </p>
        </section>
        <FaqSection
          className="mt-12"
          items={[
            {
              q: "What size is an Indian passport photo?",
              a: "35 × 45 mm (3.5 × 4.5 cm, about 1.38 × 1.77 inches), on a plain white background. The digital file from this tool is 413 × 531 pixels at 300 DPI, compressed under 50 KB for online application forms. Check the latest rules of the office you are applying to.",
            },
            {
              q: "What is the passport size photo size in cm and pixels?",
              a: "For India: 3.5 cm wide and 4.5 cm tall, which this tool saves as 413 × 531 pixels. For a US visa or OCI: 5.1 × 5.1 cm (2 × 2 inches), saved as 600 × 600 pixels.",
            },
            {
              q: "Can I change the background of my passport photo to white?",
              a: "Yes. Upload any photo and the background is replaced with plain white automatically before you crop it.",
            },
            {
              q: "Can I make a passport size photo online from a selfie?",
              a: "Yes. Upload or take a selfie, the background is changed to white, you line your head up inside the guide, and you get an upload-ready JPEG plus a print sheet.",
            },
            {
              q: "Is it free?",
              a: `The preview is free. You pay ₹${PASSPORT_PHOTO_PRICE_INR} only when you download the final photo.`,
            },
            {
              q: "Does it make US visa and OCI photos?",
              a: "Yes. Choose US visa / OCI to get a 2 × 2 inch (51 × 51 mm) photo, 600 × 600 pixels, under 240 KB.",
            },
            {
              q: "How do I print passport photos?",
              a: "Download the print sheet and print it on 6 × 4 inch photo paper at any photo shop or cyber cafe, then cut out the photos.",
            },
            {
              q: "Is my photo stored?",
              a: "No. The edited photo is handed back to your browser and expires after 24 hours.",
            },
          ]}
        />
      </div>
    </main>
  );
}
