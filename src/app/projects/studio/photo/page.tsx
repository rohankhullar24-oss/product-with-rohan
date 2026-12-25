import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import PhotoApp from "@/components/studio/PhotoApp";

export const metadata: Metadata = {
  title: "Free Online Photo Editor with Layers (Photoshop Alternative) | Open Studio",
  alternates: { canonical: "/projects/studio/photo" },
  description:
    "A free, Photoshop-lite photo editor that runs in your browser: layers with blend modes, brush and eraser, text, crop, rotate and non-destructive adjustments. Nothing is uploaded.",
};

export default function PhotoPage() {
  return (
    <>
      <ClientOnly>
        <PhotoApp />
      </ClientOnly>
      <ToolGuide slug="photo" />
    </>
  );
}
