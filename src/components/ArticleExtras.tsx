import Link from "next/link";
import type { ComponentProps } from "react";
import type { Metadata } from "next";
import { getAllPosts, type Post } from "@/lib/posts";

export function readingMinutes(markdown: string): number {
  const text = markdown.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\]\([^)]*\)/g, "]");
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / 220));
}

// Link preview images, from the post's frontmatter `image`. Posts without one
// get the site's default card (/og).
export function previewMetadata(post: { title: string; image?: string }): {
  images?: { url: string; alt: string }[];
  card: "summary" | "summary_large_image";
} {
  if (!post.image) return { images: [{ url: "/og", alt: post.title }], card: "summary_large_image" };
  return { images: [{ url: post.image, alt: post.title }], card: "summary_large_image" };
}

export const socialImages = (post: { title: string; image?: string }, meta: Metadata): Metadata => {
  const { images, card } = previewMetadata(post);
  return {
    ...meta,
    openGraph: { ...meta.openGraph, ...(images && { images }) },
    twitter: { ...meta.twitter, card, ...(images && { images }) },
  };
};

// Tailwind's preflight strips blockquote styling, and images need spacing.
export const articleMarkdownExtras = {
  img: ({ alt, src }: ComponentProps<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ""} loading="lazy" className="mt-6 h-auto w-full rounded-xl border border-slate-200 dark:border-slate-700" />
  ),
  blockquote: ({ children }: ComponentProps<"blockquote">) => (
    <blockquote className="mt-6 rounded-r-xl border-l-4 border-accent bg-slate-50 px-5 pb-5 pt-1 dark:bg-slate-900">
      {children}
    </blockquote>
  ),
};

// The three posts published before this one, wrapping to the newest at the end,
// so every article links somewhere different.
function nextPosts(slug: string): Post[] {
  const posts = getAllPosts();
  const at = posts.findIndex((p) => p.slug === slug);
  const rotated = [...posts.slice(at + 1), ...posts.slice(0, Math.max(at, 0))];
  return rotated.slice(0, 3);
}

export function ReadNext({ slug, basePath }: { slug: string; basePath: "/blogs" | "/articles" }) {
  const posts = nextPosts(slug);
  if (posts.length === 0) return null;
  return (
    <nav aria-label="Read next" className="mt-12">
      <h2 className="text-xl font-semibold text-navy dark:text-white">Read next</h2>
      <ul className="mt-4 space-y-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`${basePath}/${p.slug}`}
              className="block rounded-xl border border-slate-200 p-4 hover:border-accent dark:border-slate-700"
            >
              <span className="font-semibold text-navy dark:text-white">{p.title}</span>
              <span className="mt-1 block text-sm text-slate dark:text-slate-400">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Links from every article to the site's evergreen hubs, so search engines
// (and readers) find the teardowns and free tools from any post.
const EXPLORE: { href: string; label: string; note: string }[] = [
  { href: "/productshot/teardowns", label: "Company teardowns", note: "Zepto, CRED, Razorpay, Figma and more, from a PM lens" },
  { href: "/productshot/shots", label: "PM interview practice", note: "Weekly product-sense questions with full answers" },
  { href: "/handbook", label: "The Product Manager Handbook", note: "Foundations, product sense, execution and AI PM" },
  { href: "/resume-builder", label: "Free AI resume builder for PMs", note: "Tailor your resume to a role in seconds" },
  { href: "/projects/studio", label: "Open Studio", note: "13 free browser tools: PDF editor, image to text and more" },
];

export function ExploreMore() {
  return (
    <nav aria-label="Explore more" className="mt-12">
      <h2 className="text-xl font-semibold text-navy dark:text-white">Explore more</h2>
      <ul className="mt-4 space-y-2">
        {EXPLORE.map((e) => (
          <li key={e.href}>
            <Link href={e.href} className="font-medium text-accent hover:underline">
              {e.label}
            </Link>
            <span className="text-sm text-slate dark:text-slate-400"> · {e.note}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
