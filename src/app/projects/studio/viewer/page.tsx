import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import ViewerApp from "@/components/studio/ViewerApp";

export const metadata: Metadata = {
  title: "Free Online DOCX, PPTX & XLSX Viewer | Open Studio",
  alternates: { canonical: "/projects/studio/viewer" },
  description:
    "View Word, PowerPoint and Excel files in your browser the way Office shows them, with layout, images and colors. Read-only and nothing is uploaded.",
};

export default function ViewerPage() {
  return (
    <>
      <ClientOnly>
        <ViewerApp />
      </ClientOnly>
      <ToolGuide slug="viewer" />
    </>
  );
}
