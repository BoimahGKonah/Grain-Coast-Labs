import type { Metadata } from "next";
import { MarkdownPage } from "@/components/sections/MarkdownPage";
import { getMarkdownPage } from "@/lib/markdown-page";
import { pageMetadata } from "@/lib/site";

// Text lives in src/content/pages/privacy.md
const page = getMarkdownPage("privacy");

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/privacy",
});

export default function Page() {
  return <MarkdownPage slug="privacy" />;
}
