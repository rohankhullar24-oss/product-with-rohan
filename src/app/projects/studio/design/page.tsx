import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import DesignApp from "@/components/studio/DesignApp";

export const metadata: Metadata = {
  title: "Free Online Page Layout Tool (InDesign Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/design" },
  description:
    "A free, InDesign-lite page layout tool in your browser: multi-page documents, margins and column guides, snapping text and image frames, and real PDF export.",
};

export default function DesignPage() {
  return (
    <>
      <ClientOnly>
        <DesignApp />
      </ClientOnly>
      <ToolGuide slug="design" />
    </>
  );
}
