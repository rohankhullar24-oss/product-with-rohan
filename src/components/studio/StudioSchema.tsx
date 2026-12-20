"use client";

import { usePathname } from "next/navigation";
import BreadcrumbsJsonLd from "@/components/Breadcrumbs";

const SITE = "https://productwithrohan.online";

const TOOLS: Record<string, { name: string; description: string }> = {
  pdf: { name: "PDF Editor", description: "Merge, split, rotate, sign and watermark PDFs in the browser." },
  ocr: { name: "OCR", description: "Turn an image or scan into text, in 12 languages." },
  zip: { name: "Zip", description: "Open and create zip files, including password-protected ones." },
  docs: { name: "Docs", description: "Edit .docx files and convert to and from PDF." },
  sheets: { name: "Sheets", description: "Edit .xlsx and CSV files." },
  slides: { name: "Slides", description: "Edit .pptx decks." },
  viewer: { name: "Viewer", description: "View Word, PowerPoint and Excel files." },
  photo: { name: "Photo", description: "Photo editor with layers." },
  develop: { name: "Develop", description: "Photo library and developer." },
  vector: { name: "Vector", description: "Vector editor with SVG export." },
  video: { name: "Video", description: "Multi-track video editor." },
  motion: { name: "Motion", description: "Motion graphics with keyframes." },
  design: { name: "Design", description: "Page layout with PDF export." },
};

// Marks each Open Studio tool as a free web app and adds its breadcrumb trail.
export default function StudioSchema() {
  const pathname = usePathname() ?? "";
  const slug = pathname.split("/")[3];
  const tool = slug ? TOOLS[slug] : undefined;
  if (!tool) return null;

  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Open Studio ${tool.name}`,
    description: `${tool.description} Free, no account, and files never leave your device.`,
    url: `${SITE}/projects/studio/${slug}`,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@id": `${SITE}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Open Studio", path: "/projects/studio" },
          { name: tool.name, path: `/projects/studio/${slug}` },
        ]}
      />
    </>
  );
}
