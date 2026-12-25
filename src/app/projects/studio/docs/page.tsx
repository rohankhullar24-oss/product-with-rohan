import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import DocsApp from "@/components/studio/DocsApp";

export const metadata: Metadata = {
  title: "Free Online Word Editor: Edit DOCX, Convert to PDF | Open Studio",
  alternates: { canonical: "/projects/studio/docs" },
  description:
    "A free, Word-lite editor in your browser: open, write and save .docx files, bold and italic paragraphs, convert to and from PDF, and shrink Office files. Nothing is uploaded.",
};

export default function DocsPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["docs"]?.heading}>
        <DocsApp />
      </ClientOnly>
      <ToolGuide slug="docs" />
    </>
  );
}
