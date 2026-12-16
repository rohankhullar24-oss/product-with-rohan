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
