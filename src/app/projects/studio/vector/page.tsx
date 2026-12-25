import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import VectorApp from "@/components/studio/VectorApp";

export const metadata: Metadata = {
  title: "Free Online Vector Editor & SVG Maker (Illustrator Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/vector" },
  description:
    "A free, Illustrator-lite vector editor in your browser: pen and pencil, shapes, text, gradients, boolean operations, alignment, and SVG/PNG export.",
};

export default function VectorPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["vector"]?.heading}>
        <VectorApp />
      </ClientOnly>
      <ToolGuide slug="vector" />
    </>
  );
}
