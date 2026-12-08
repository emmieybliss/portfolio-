import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { getArticles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["/", "/about", "/projects", "/experience", "/skills", "/writing", "/contact", "/cv"].map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
  const projectPages = projects.map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: now, priority: 0.7 }));
  const articlePages = getArticles().map((a) => ({ url: absoluteUrl(`/writing/${a.slug}`), lastModified: a.date ? new Date(a.date) : now, priority: 0.6 }));
  return [...pages, ...projectPages, ...articlePages];
}
