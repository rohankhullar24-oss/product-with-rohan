import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import PdfApp from "@/components/studio/PdfApp";

export const metadata: Metadata = {
  title: "Free PDF Editor Online: Merge, Split, Sign, Rotate PDFs | Open Studio",
  alternates: { canonical: "/projects/studio/pdf" },
  description:
    "A free, Acrobat-lite PDF tool in your browser: merge, reorder, rotate, extract and split pages, add text, highlights and signatures, page numbers and watermarks. Files never leave your device.",
};

export default function PdfPage() {
  return (
    <>
      <ClientOnly>
        <PdfApp />
      </ClientOnly>
      <ToolGuide slug="pdf" />
    </>
  );
}
