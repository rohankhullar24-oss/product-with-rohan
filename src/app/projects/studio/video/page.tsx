import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import VideoApp from "@/components/studio/VideoApp";

export const metadata: Metadata = {
  title: "Free Online Video Editor (Premiere Pro Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/video" },
  description:
    "A free, Premiere-lite video editor in your browser: multi-track timeline with overlays, titles and music, trim, split, fades, markers and WebM export.",
};

export default function VideoPage() {
  return (
    <>
      <ClientOnly>
        <VideoApp />
      </ClientOnly>
      <ToolGuide slug="video" />
    </>
  );
}
