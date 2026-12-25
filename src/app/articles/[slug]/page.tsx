import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, postSeo } from "@/lib/posts";
import { ExploreMore, ReadNext, articleMarkdownExtras, readingMinutes, socialImages } from "@/components/ArticleExtras";

// Unknown slugs 404 instead of throwing a 500 from readFileSync.
export const dynamicParams = false;

function loadPost(slug: string) {
  try {
    return getPostBySlug(slug);
  } catch {
    notFound();
  }
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = loadPost(slug);
  const url = `https://productwithrohan.online/articles/${slug}`;

  const seo = postSeo(post);

  return socialImages(post, {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: ["product management", "product manager", "AI for product managers", "PM career"],
    authors: [{ name: "Rohan Khullar" }],
    // Same post as /blogs/[slug]; point search engines at one URL.
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      type: "article",
      url: url,
      title: post.title,
      description: seo.description,
      siteName: "Product with Rohan",
    },
    twitter: {
      title: post.title,
      description: seo.description,
    },
  });
}

export default async function ArticlePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = loadPost(slug);

  return (
    <main className="flex-1 bg-white dark:bg-slate-950 px-6 py-16 sm:py-24">
      <article className="mx-auto max-w-3xl">
        <Link href="/articles" className="text-sm text-accent hover:underline">
          ← Back to articles
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          {post.date} · {readingMinutes(post.content)} min read
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-slate dark:text-slate-400">{post.description}</p>

        <div className="mt-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              ...articleMarkdownExtras,
              h1: (props) => <h1 className="mt-8 text-2xl font-semibold text-navy dark:text-white" {...props} />,
              h2: (props) => <h2 className="mt-8 text-xl font-semibold text-navy dark:text-white" {...props} />,
              h3: (props) => <h3 className="mt-6 text-lg font-semibold text-navy dark:text-white" {...props} />,
              p: (props) => <p className="mt-4 leading-relaxed text-slate dark:text-slate-400" {...props} />,
              ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-slate dark:text-slate-400" {...props} />,
              ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-slate dark:text-slate-400" {...props} />,
              li: (props) => <li className="leading-relaxed text-slate dark:text-slate-400" {...props} />,
              a: (props) => (
                <a className="text-accent underline hover:no-underline" target="_blank" rel="noopener noreferrer" {...props} />
              ),
              strong: (props) => <strong className="font-semibold text-navy dark:text-white" {...props} />,
              table: (props) => (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-sm" {...props} />
                </div>
              ),
              th: (props) => (
                <th className="border-b border-slate-200 dark:border-slate-700 px-3 py-2 text-left font-semibold text-navy dark:text-white" {...props} />
              ),
              td: (props) => <td className="border-b border-slate-100 dark:border-slate-800 px-3 py-2 text-slate dark:text-slate-400" {...props} />,
              hr: () => <hr className="my-8 border-slate-200 dark:border-slate-700" />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <ReadNext slug={slug} basePath="/articles" />
        <ExploreMore />
      </article>
    </main>
  );
}
