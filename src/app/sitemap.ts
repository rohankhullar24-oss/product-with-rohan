import { PDF_TASKS } from "@/components/studio/pdfTasks";
import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { getTeardowns } from "@/content/teardowns";
import { LISTED_KITS } from "@/lib/kits-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://productwithrohan.online";
  const posts = getAllPosts();

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // /articles/[slug] and /productshot/articles/[slug] serve the same posts and
  // carry a canonical to /blogs/[slug], so only the canonical URL is listed.

  // Case studies and demos. Internal links (href starting with "/") point at
  // their own route; everything else is served from /projects/[slug].
  // Pages that carry a noindex tag on purpose must stay out of the sitemap, or
  // Search Console reports them as errors. Their /projects/[slug] page is listed.
  const noindexPaths = ["/journey", "/carbecho", "/issue-check"];
  const projectPaths = new Set<string>();
  for (const p of projects) {
    if (p.href?.startsWith("/") && !p.href.includes("dashboard") && !noindexPaths.some((n) => p.href!.startsWith(n))) projectPaths.add(p.href.split("#")[0]);
    projectPaths.add(`/projects/${p.slug}`);
  }
  projectPaths.add("/projects/sms-sorter/switch");
  projectPaths.add("/projects/decision-dice/wheel");
  projectPaths.add("/projects/studio/ocr/hindi-image-to-text");
  projectPaths.add("/passport-photo/oci-us-visa");
  const projectRoutes = [...projectPaths].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Open Studio: free browser tools, the pages most likely to be found by search.
  const studioTools = ["pdf", "ocr", "zip", "docs", "sheets", "slides", "viewer", "photo", "develop", "vector", "video", "motion", "design"];
  const studioRoutes = [
    { url: `${baseUrl}/projects/studio`, changeFrequency: "monthly" as const, priority: 0.9 },
    ...studioTools.map((t) => ({
      url: `${baseUrl}/projects/studio/${t}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PDF_TASKS.map((t) => ({
      url: `${baseUrl}/projects/studio/pdf/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const teardownRoutes = getTeardowns().map((t) => ({
    url: `${baseUrl}/productshot/teardowns/${t.slug}`,
    ...(t.publishedDate && { lastModified: new Date(t.publishedDate) }),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/what-i-built-in-2026`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/projects/all`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/productshot/teardowns`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/course`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resume-builder`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/passport-photo`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-pm-test`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hr-call`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/appraisal`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/handbook`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...LISTED_KITS.map((k) => ({
      url: `${baseUrl}/products/${k.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/gift-tags`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/productshot`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/productshot/shots`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/productshot/news`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];

  const seen = new Set<string>();
  return [...staticRoutes, ...studioRoutes, ...blogRoutes, ...teardownRoutes, ...projectRoutes].filter((r) => {
    if (seen.has(r.url)) return false;
    seen.add(r.url);
    return true;
  });
}
