import Link from "next/link";
import BreadcrumbsJsonLd from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, postSeo } from "@/lib/posts";
import { EmailSignup } from "@/components/EmailSignup";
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
  const url = `https://productwithrohan.online/blogs/${slug}`;

  const seo = postSeo(post);

  return socialImages(post, {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: ["product management", "product manager", "AI for product managers", "PM career"],
    authors: [{ name: "Rohan Khullar" }],
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      images: ["/og"],
      type: "article",
      url: url,
      publishedTime: post.date,
      authors: ["Rohan Khullar"],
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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = loadPost(slug);

  return (
    <main className="flex-1 bg-white dark:bg-slate-950 px-6 py-16 sm:py-24">
      <article className="mx-auto max-w-3xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              dateModified: post.date,
              inLanguage: "en",
              url: `https://productwithrohan.online/blogs/${slug}`,
              mainEntityOfPage: `https://productwithrohan.online/blogs/${slug}`,
              ...(post.image && { image: new URL(post.image, "https://productwithrohan.online").toString() }),
              author: { "@id": "https://productwithrohan.online/#person" },
              publisher: { "@id": "https://productwithrohan.online/#person" },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <BreadcrumbsJsonLd
          items={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blogs" },
            { name: post.title, path: `/blogs/${slug}` },
          ]}
        />
        <Link href="/blogs" className="text-sm text-accent hover:underline">
          ← Back to blogs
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

        <div className="mt-12 rounded-xl border border-accent/40 bg-accent/5 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Free course week</p>
          <p className="mt-2 font-semibold text-navy dark:text-white">
            From PRD to Prototype: AI for Product Managers
          </p>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Learn how LLMs work, in plain words for PMs. Week 1 is free, in English and Hindi.
          </p>
          <Link
            href="/course"
            className="mt-3 inline-flex items-center text-sm font-semibold text-accent hover:underline"
          >
            Start week 1 free →
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
          <div>
            <p className="font-semibold text-navy dark:text-white">Rohan Khullar</p>
            <p className="mt-1 text-sm text-slate dark:text-slate-400">
              Product Manager working on monetization, platform and AI-led automation products.
            </p>
            <Link
              href="/#projects"
              className="mt-3 inline-flex items-center text-sm font-semibold text-accent hover:underline"
            >
              See my product work →
            </Link>
          </div>
        </div>

        <EmailSignup source="blog" />

        <ReadNext slug={slug} basePath="/blogs" />
        <ExploreMore />
      </article>
    </main>
  );
}
