import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import OcrApp from "@/components/studio/OcrApp";

const H1 = "Hindi image to text";

export const metadata: Metadata = {
  title: { absolute: "Hindi Image to Text Converter: Free Hindi OCR Online" },
  description:
    "Copy Hindi (Devanagari) text from a photo, screenshot or scan. Free Hindi OCR in your browser: save as text or Word, with no upload and no sign-up.",
  alternates: { canonical: "/projects/studio/ocr/hindi-image-to-text" },
};

export default function HindiOcrPage() {
  return (
    <>
      <ClientOnly title={H1}>
        <OcrApp
          initialLang="hin"
          title={H1}
          blurb="Hindi is already selected. Choose a photo, screenshot or scan, and copy the text or save it as Word. Recognition runs in your browser."
        />
      </ClientOnly>
      <ToolGuide
        slug="ocr"
        related={[{ href: "/projects/studio/ocr", label: "Image to text in 12 languages" }]}
        guide={{
          heading: "How to convert a Hindi image to text",
          intro:
            "Turn Hindi text in a photo, screenshot or scanned page into text you can copy, edit or save. It reads Devanagari script, so it works for printed Hindi documents, notices, certificates and book pages. The image is read on your device and never uploaded.",
          steps: [
            "Choose a photo or screenshot, or take a picture with your phone's camera.",
            "Check that Hindi is selected as the language (it is by default on this page).",
            "Wait a few seconds while the text is recognised. The first time, your browser downloads the Hindi language data.",
            "Copy the text, or save it as a .txt file, a Word document or a searchable PDF.",
          ],
          features: [
            "Reads printed Hindi in Devanagari script",
            "Photo, screenshot or camera capture",
            "Copy, or save as .txt, Word or searchable PDF",
            "No upload, no sign-up",
          ],
          faq: [
            { q: "Can I copy Hindi text from an image?", a: "Yes. Open the image here with Hindi selected, and the recognised text appears in a box you can copy from or edit." },
            { q: "Can I convert a Hindi PDF to text or Word?", a: "The tool reads images, not PDFs. Take a screenshot of each PDF page, open it here, and save the text as Word or .txt." },
            { q: "Does it read handwritten Hindi?", a: "It is built for printed text. Handwriting, blurry photos and pages shot at an angle give weaker results. A clear, straight, well-lit photo works best." },
            { q: "Is my image uploaded?", a: "No. The text is recognised in your browser on your device. Only the Hindi language data is downloaded, once." },
          ],
        }}
      />
    </>
  );
}
