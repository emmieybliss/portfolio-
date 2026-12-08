import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { Article } from "@/lib/types";

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

type Frontmatter = Record<string, string>;

function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, content: raw };
  const data: Frontmatter = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, content: match[2] };
}

function readArticle(file: string): (Article & { draft: boolean }) | null {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
  const { data, content } = parseFrontmatter(raw);
  if (!data.title) return null;
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug: data.slug || file.replace(/\.md$/, ""),
    title: data.title,
    excerpt: data.excerpt || "",
    date: data.date || "",
    tags: data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    readingTime: Math.max(1, Math.round(words / 220)),
    html: marked.parse(content, { async: false }) as string,
    draft: data.draft === "true",
  };
}

/** Published articles, newest first. Files starting with "_" are ignored (templates). */
export function getArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readArticle)
    .filter((a): a is Article & { draft: boolean } => a !== null && !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function formatDate(date: string) {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
