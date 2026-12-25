import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import OcrApp from "@/components/studio/OcrApp";

export const metadata: Metadata = {
  title: "Free Online OCR: Image to Text in 12 Languages | Open Studio",
  alternates: { canonical: "/projects/studio/ocr" },
  description:
    "Free OCR in your browser: turn a photo or scanned page into editable text in 12 languages, then copy it or save it as text, Word or a searchable PDF.",
};

export default function OcrPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["ocr"]?.heading}>
        <OcrApp />
      </ClientOnly>
      <ToolGuide slug="ocr" related={[{ href: "/projects/studio/ocr/hindi-image-to-text", label: "Hindi image to text" }]} />
    </>
  );
}
