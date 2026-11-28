import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Simple content pages written in Markdown (src/content/pages/*.md), such as
 * Privacy and Accessibility. Front matter: title, description, eyebrow.
 * The Markdown comes only from this repository (trusted authors), so the
 * generated HTML is rendered as-is. Files are read synchronously, which
 * Cache Components treats as predictable: pages are built statically.
 */
export function getMarkdownPage(slug: string) {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "src", "content", "pages", `${slug}.md`),
    "utf8",
  );
  const { data, content } = matter(raw);
  for (const key of ["title", "description", "eyebrow"] as const) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`src/content/pages/${slug}.md is missing front matter "${key}".`);
    }
  }
  return {
    title: data.title as string,
    description: data.description as string,
    eyebrow: data.eyebrow as string,
    html: marked.parse(content, { async: false }),
  };
}
