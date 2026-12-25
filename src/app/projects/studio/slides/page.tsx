import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import SlidesApp from "@/components/studio/SlidesApp";

export const metadata: Metadata = {
  title: "Free Online PowerPoint Editor: Edit PPTX Files | Open Studio",
  alternates: { canonical: "/projects/studio/slides" },
  description:
    "A free, PowerPoint-lite outliner in your browser: open .pptx decks, edit slide titles and bullets, pick a theme and save a real .pptx. Nothing is uploaded.",
};

export default function SlidesPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["slides"]?.heading}>
        <SlidesApp />
      </ClientOnly>
      <ToolGuide slug="slides" />
    </>
  );
}
