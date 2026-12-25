import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import MotionApp from "@/components/studio/MotionApp";

export const metadata: Metadata = {
  title: "Free Online Motion Graphics Maker (After Effects Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/motion" },
  description:
    "A free, After Effects-lite motion graphics tool in your browser: text, shape and image layers, keyframes with easing, animation presets and WebM export.",
};

export default function MotionPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["motion"]?.heading}>
        <MotionApp />
      </ClientOnly>
      <ToolGuide slug="motion" />
    </>
  );
}
