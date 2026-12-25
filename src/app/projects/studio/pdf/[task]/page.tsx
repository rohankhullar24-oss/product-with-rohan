import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClientOnly from "@/components/studio/ClientOnly";
import ToolGuide from "@/components/studio/ToolGuide";
import PdfApp from "@/components/studio/PdfApp";
import { PDF_TASKS, getPdfTask } from "@/components/studio/pdfTasks";

export const dynamicParams = false;

export function generateStaticParams() {
  return PDF_TASKS.map((t) => ({ task: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ task: string }> }): Promise<Metadata> {
  const { task } = await params;
  const t = getPdfTask(task);
  if (!t) return {};
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: `/projects/studio/pdf/${t.slug}` },
  };
}

export default async function PdfTaskPage({ params }: { params: Promise<{ task: string }> }) {
  const { task } = await params;
  const t = getPdfTask(task);
  if (!t) notFound();
  const related = [
    { href: "/projects/studio/pdf", label: "Full PDF editor" },
    ...PDF_TASKS.filter((o) => o.slug !== t.slug).map((o) => ({ href: `/projects/studio/pdf/${o.slug}`, label: o.h1 })),
  ];
  return (
    <>
      <ClientOnly title={t.h1}>
        <PdfApp title={t.h1} blurb={t.blurb} initialTargetKb={t.targetKb} />
      </ClientOnly>
      <ToolGuide slug="pdf" guide={t.guide} related={related} />
    </>
  );
}
