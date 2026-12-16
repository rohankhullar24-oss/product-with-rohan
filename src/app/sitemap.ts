import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { getTeardowns } from "@/content/teardowns";

const baseUrl = "https://productwithrohan.online";

const STUDIO_APPS = [
  "photo",
  "vector",
  "video",
  "develop",
  "motion",
  "design",
  "pdf",
  "docs",
  "sheets",
  "slides",
  "viewer",
  "ocr",
  "zip",
];

type Entry = MetadataRoute.Sitemap[number];

function route(
  path: string,
  changeFrequency: Entry["changeFrequency"],
  priority: number,
  lastModified: Date = new Date()
): Entry {
  return { url: `${baseUrl}${path}`, lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  // Posts are also served at /articles/<slug> and /productshot/articles/<slug>,
  // but those canonicalize to /blogs/<slug>, so only the blog URL is listed.
  const blogRoutes = posts.map((post) => route(`/blogs/${post.slug}`, "monthly", 0.7, new Date(post.date)));

  const projectRoutes = projects.map((p) => route(`/projects/${p.slug}`, "monthly", 0.6));

  const teardownRoutes = getTeardowns().map((t) =>
    route(
      `/productshot/teardowns/${t.slug}`,
      "monthly",
      0.6,
      t.publishedDate ? new Date(t.publishedDate) : undefined
    )
  );

  const studioRoutes = STUDIO_APPS.map((app) => route(`/projects/studio/${app}`, "monthly", 0.5));

  const staticRoutes: MetadataRoute.Sitemap = [
    route("", "weekly", 1),
    route("/blogs", "weekly", 0.8),
    route("/articles", "weekly", 0.5),
    route("/projects/all", "monthly", 0.8),
    route("/projects/studio", "monthly", 0.6),
    route("/course", "monthly", 0.7),
    route("/resume-builder", "monthly", 0.7),
    route("/passport-photo", "monthly", 0.7),
    route("/handbook", "monthly", 0.7),
    route("/gift-tags", "monthly", 0.7),
    route("/productshot", "weekly", 0.8),
    route("/productshot/dashboard", "daily", 0.7),
    route("/productshot/shots", "daily", 0.7),
    route("/productshot/articles", "weekly", 0.6),
    route("/productshot/news", "daily", 0.7),
    route("/productshot/teardowns", "weekly", 0.7),
    route("/privacy", "yearly", 0.2),
    route("/terms", "yearly", 0.2),
    route("/refund-policy", "yearly", 0.2),
  ];

  return [...staticRoutes, ...blogRoutes, ...projectRoutes, ...teardownRoutes, ...studioRoutes];
}
