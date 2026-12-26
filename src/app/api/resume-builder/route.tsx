import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { extractResumeText } from "@/lib/resume/parse";
import { correctLines, tailorResume } from "@/lib/resume/tailor";
import { createGuard, finalizeResume, replaceLines, textLines } from "@/lib/resume/guard";
import { ResumePdf } from "@/lib/resume/ResumePdf";
import { isRateLimited } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_RESUME_BYTES = 8 * 1024 * 1024;
const MAX_JD_CHARS = 10_000;

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "resume-builder", 5, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  try {
    const formData = await request.formData();

    const name = formData.get("name")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const targetRole = formData.get("targetRole")?.toString().trim();
    const targetCompany = formData.get("targetCompany")?.toString().trim();
    const targetIndustry = formData.get("targetIndustry")?.toString().trim();
    const jobDescription = formData.get("jobDescription")?.toString().trim();
    const file = formData.get("resume");
    const consent = formData.get("consent")?.toString();

    if (consent !== "true") {
      return NextResponse.json(
        { error: "You must confirm how your resume will be processed before submitting." },
        { status: 400 }
      );
    }

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    if (!targetRole) {
      return NextResponse.json(
        { error: "Target role is required." },
        { status: 400 }
      );
    }

    if (jobDescription && jobDescription.length > MAX_JD_CHARS) {
      return NextResponse.json(
        { error: `The job description is too long (max ${MAX_JD_CHARS.toLocaleString("en-US")} characters).` },
        { status: 400 }
      );
    }

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Please upload a resume file (PDF or DOCX)." },
        { status: 400 }
      );
    }

    if (file.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { error: "That resume file is too large (max 8MB)." },
        { status: 413 }
      );
    }

    let resumeText: string;
    try {
      resumeText = await extractResumeText(file);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Couldn't read the uploaded resume.";
      return NextResponse.json({ error: message }, { status: 400 });
    }
    if (!resumeText.trim()) {
      return NextResponse.json(
        { error: "Couldn't extract any text from the uploaded resume." },
        { status: 400 }
      );
    }

    let tailored = await tailorResume({
      resumeText,
      name,
      phone,
      email,
      targetRole,
      targetCompany: targetCompany || undefined,
      targetIndustry: targetIndustry || undefined,
      jobDescription: jobDescription || undefined,
    });

    // Give the model one chance to correct lines that go beyond the original.
    // If that fails, the final check still drops or flags them.
    const guard = createGuard(resumeText, jobDescription);
    const unsupportedLines = textLines(tailored)
      .map((line) => ({ line, terms: guard.unsupported(line) }))
      .filter(({ terms }) => terms.length > 0);
    if (unsupportedLines.length > 0) {
      try {
        tailored = replaceLines(tailored, await correctLines(unsupportedLines, resumeText));
      } catch (error) {
        console.error("resume-builder correction error:", error);
      }
    }
    const { resume, removedSkills, linesToCheck } = finalizeResume(tailored, guard);

    const pdfBuffer = await renderToBuffer(<ResumePdf resume={resume} />);

    // The page shows the text next to the download, so people can read every
    // line before they use it. Nothing is stored.
    return NextResponse.json(
      { resume, removedSkills, linesToCheck, pdf: pdfBuffer.toString("base64") },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("resume-builder error:", error);
    return NextResponse.json(
      { error: "Something went wrong while building your resume. Please try again." },
      { status: 500 }
    );
  }
}
