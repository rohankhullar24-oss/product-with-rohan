import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import VideoApp from "@/components/studio/VideoApp";

export const metadata: Metadata = {
  title: "Free Online Video Editor, No Watermark, No Sign-Up | Open Studio",
  alternates: { canonical: "/projects/studio/video" },
  description:
    "A free, Premiere-lite video editor in your browser: multi-track timeline with overlays, titles and music, trim, split, fades, markers and WebM export.",
};

export default function VideoPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["video"]?.heading}>
        <VideoApp />
      </ClientOnly>
      <ToolGuide slug="video" />
    </>
  );
}
