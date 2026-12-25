import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import DevelopApp from "@/components/studio/DevelopApp";

export const metadata: Metadata = {
  title: "Free Online Photo Library & Editor (Lightroom Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/develop" },
  description:
    "A free, Lightroom-lite photo library and developer in your browser: ratings and picks, white balance, exposure and tone, tone curve, HSL mixer, histogram and batch export.",
};

export default function DevelopPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["develop"]?.heading}>
        <DevelopApp />
      </ClientOnly>
      <ToolGuide slug="develop" />
    </>
  );
}
