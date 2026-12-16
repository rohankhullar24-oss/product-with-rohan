import { getAllPosts } from "@/lib/posts";

const SITE = "https://productwithrohan.online";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const dynamic = "force-static";

// RSS feed of blog posts, for feed readers, newsletters aggregators and
// cross-posting tools (Substack, Medium, LinkedIn, dev.to import from RSS).
export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((post) => {
      const url = `${SITE}/blogs/${post.slug}`;
      const date = new Date(post.date);
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.description ?? "")}</description>${
        isNaN(date.getTime()) ? "" : `\n      <pubDate>${date.toUTCString()}</pubDate>`
      }${post.category ? `\n      <category>${escape(post.category)}</category>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Product with Rohan</title>
    <link>${SITE}/blogs</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Writing on AI agents, product management and technology by Rohan Khullar.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
