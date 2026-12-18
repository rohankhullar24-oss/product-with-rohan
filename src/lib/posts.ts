import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "src/content/blog");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  category?: string;
  image?: string;
  // Optional search-result title and description. Google cuts titles at about
  // 60 characters and descriptions at about 158, so long article titles get a
  // short seoTitle here while the page heading keeps the full title.
  seoTitle?: string;
  seoDescription?: string;
};

export type Post = PostFrontmatter & {
  slug: string;
};

export type PostWithContent = Post & {
  content: string;
};

// Teardowns (category: "teardown") are infographic-only surfaces living in
// src/content/teardowns.ts + /productshot/teardowns, not blog articles. As of
// 2026-08-15 the pipeline no longer writes a blog .md file for a teardown at
// all, but this filter is defense in depth in case one slips through — a
// teardown post must never surface on /blogs, /productshot/articles, or the
// sitemap's blog/article routes (all three read this function).
export function getAllPosts(): Post[] {
  const filenames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".md"));

  const posts = filenames
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const fileContents = fs.readFileSync(path.join(postsDirectory, filename), "utf8");
      const { data } = matter(fileContents);
      return { slug, ...(data as PostFrontmatter) };
    })
    .filter((post) => post.category !== "teardown");

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/i;

export function getPostBySlug(slug: string): PostWithContent {
  // Only plain slugs: a decoded param like "../../x" must never reach the filesystem.
  if (!SLUG_RE.test(slug)) throw new Error(`Invalid post slug: ${slug}`);
  const fileContents = fs.readFileSync(path.join(postsDirectory, `${slug}.md`), "utf8");
  const { data, content } = matter(fileContents);
  return { slug, content, ...(data as PostFrontmatter) };
}

const SEO_TITLE_MAX = 60;
const SEO_DESCRIPTION_MAX = 158;

// Shortens text to whole sentences that fit, or else to whole words plus "…".
function fitText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  let out = "";
  for (const s of clean.split(/(?<=[.!?])\s+/)) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) break;
    out = next;
  }
  if (out.length >= 70) return out;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]+$/, "") + "…";
}

// The <title> and meta description for an article's search result.
export function postSeo(post: PostFrontmatter): { title: string; description: string } {
  const base = post.seoTitle ?? post.title;
  const branded = `${base} | Rohan Khullar`;
  const title = branded.length <= SEO_TITLE_MAX ? branded : fitText(base, SEO_TITLE_MAX);
  const description = post.seoDescription ?? fitText(post.description, SEO_DESCRIPTION_MAX);
  return { title, description };
}
