import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import SheetsApp from "@/components/studio/SheetsApp";

export const metadata: Metadata = {
  title: "Free Online Excel Editor: Edit XLSX & CSV Files | Open Studio",
  alternates: { canonical: "/projects/studio/sheets" },
  description:
    "A free, Excel-lite grid editor in your browser: open, edit and save .xlsx or CSV, add and delete rows and columns, with other sheets kept intact. Nothing is uploaded.",
};

export default function SheetsPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["sheets"]?.heading}>
        <SheetsApp />
      </ClientOnly>
      <ToolGuide slug="sheets" />
    </>
  );
}
