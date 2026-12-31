import { getAllPosts } from "@/lib/posts";

const SITE = "https://productwithrohan.online";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain map of the site for AI assistants
// and AI search, so they can find and cite the right pages.
export function GET() {
  const posts = getAllPosts();
  const tools: [string, string][] = [
    ["pdf", "Free PDF editor: merge, split, rotate, sign, watermark"],
    ["ocr", "Free OCR: image or scan to text, 12 languages"],
    ["zip", "Open and create zip files, including password-protected"],
    ["docs", "Edit .docx files, convert to and from PDF"],
    ["sheets", "Edit .xlsx and CSV files"],
    ["slides", "Edit .pptx decks"],
    ["viewer", "View Word, PowerPoint and Excel files"],
    ["photo", "Photo editor with layers"],
    ["develop", "Photo library and developer"],
    ["vector", "Vector editor with SVG export"],
    ["video", "Multi-track video editor"],
    ["motion", "Motion graphics with keyframes"],
    ["design", "Page layout with PDF export"],
  ];

  const body = `# Product with Rohan

> Personal site of Rohan Khullar, a Product Manager in Gurugram, India (growth, platform, AI and automation). Writing on product management and AI, PM interview practice, company teardowns, and free browser-based tools where files never leave the device.

## Free tools (Open Studio)

- [Open Studio](${SITE}/projects/studio): 13 free creative and office apps in the browser, no install or account
${tools.map(([slug, d]) => `- [${slug}](${SITE}/projects/studio/${slug}): ${d}`).join("\n")}
- [AI resume builder](${SITE}/resume-builder): tailor a resume to a job description
- [Passport photo maker](${SITE}/passport-photo)
- [Survive as a PM](${SITE}/survive-as-a-pm): free phone game about 30 days as the only product manager at an invented startup

## Product management

- [Product Shots](${SITE}/productshot): daily PM practice questions, news and articles
- [Company teardowns](${SITE}/productshot/teardowns)
- [What I built in 2026](${SITE}/what-i-built-in-2026)
- [Projects and case studies](${SITE}/projects/all)
- [PM handbook](${SITE}/handbook)

## Blog

${posts.map((p) => `- [${p.title}](${SITE}/blogs/${p.slug}): ${p.description ?? ""}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
