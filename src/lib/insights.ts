import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Insights articles live as Markdown files in src/content/insights.
 * Front matter: title, date (YYYY-MM-DD, published only), topic, summary,
 * status (published | coming-soon). Coming-soon entries have no body and
 * no page of their own.
 *
 * Files are read synchronously, which Cache Components treats as
 * predictable: the output is baked into the static pages at build time.
 */
const DIR = path.join(process.cwd(), "src", "content", "insights");

export type InsightStatus = "published" | "coming-soon";

export type InsightMeta = {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD), published articles only. */
  date?: string;
  topic: string;
  summary: string;
  status: InsightStatus;
};

function toIsoDate(value: unknown): string | undefined {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return undefined;
}

function readFile(slug: string) {
  const raw = fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);

  const status = data.status === "published" ? "published" : "coming-soon";
  for (const key of ["title", "topic", "summary"] as const) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`Insight "${slug}.md" is missing front matter "${key}".`);
    }
  }
  const date = toIsoDate(data.date);
  if (status === "published" && !date) {
    throw new Error(`Published insight "${slug}.md" needs a date (YYYY-MM-DD).`);
  }

  const meta: InsightMeta = {
    slug,
    title: data.title,
    date,
    topic: data.topic,
    summary: data.summary,
    status,
  };
  return { meta, content };
}

function slugs() {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

/** All articles: published first (newest first), then coming soon. */
export function getAllInsights(): InsightMeta[] {
  const all = slugs().map((slug) => readFile(slug).meta);
  const published = all
    .filter((a) => a.status === "published")
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const soon = all.filter((a) => a.status === "coming-soon");
  return [...published, ...soon];
}

export function getPublishedSlugs(): string[] {
  return getAllInsights()
    .filter((a) => a.status === "published")
    .map((a) => a.slug);
}

/**
 * A published article with its body rendered to HTML, or null.
 * The Markdown comes only from files in this repository (trusted authors),
 * so the generated HTML is rendered as-is.
 */
export function getPublishedInsight(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug) || !slugs().includes(slug)) return null;
  const { meta, content } = readFile(slug);
  if (meta.status !== "published") return null;
  const html = marked.parse(content, { async: false });
  return { meta, html };
}

/** "27 November 2026" */
export function formatInsightDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
