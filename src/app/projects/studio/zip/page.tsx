import type { Metadata } from "next";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import { TOOL_GUIDES } from "@/components/studio/guides";
import ZipApp from "@/components/studio/ZipApp";

export const metadata: Metadata = {
  title: "Open Zip Files Online, Including Password-Protected | Open Studio",
  alternates: { canonical: "/projects/studio/zip" },
  description:
    "Open, preview and extract zip files in your browser, including password-protected ones, and create new zips with optional AES-256 passwords. Nothing is uploaded.",
};

export default function ZipPage() {
  return (
    <>
      <ClientOnly title={TOOL_GUIDES["zip"]?.heading}>
        <ZipApp />
      </ClientOnly>
      <ToolGuide slug="zip" />
    </>
  );
}
