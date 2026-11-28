import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/ui";
import {
  formatInsightDate,
  getPublishedInsight,
  getPublishedSlugs,
} from "@/lib/insights";

/** Only published articles get a page; anything else is a 404. */
export function generateStaticParams() {
  return getPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedInsight(slug);
  if (!article) return { title: "Article not found" };
  return pageMetadata({
    title: article.meta.title,
    description: article.meta.summary,
    path: `/insights/${slug}`,
    type: "article",
  });
}

// params is awaited at the top (not inside <Suspense>) so that notFound()
// runs before streaming starts and unknown or coming-soon slugs get a real
// 404 status. instant = false allows this route to block on navigation;
// published articles are still prerendered via generateStaticParams.
export const instant = false;

export default async function InsightArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getPublishedInsight(slug);
  if (!article) notFound();
  const { meta, html } = article;

  return (
    <article>
      <header className="border-b border-line">
        <Container width="narrow" className="flex flex-col items-start gap-5 py-14 md:py-20">
          <Link
            href="/insights"
            className="inline-flex min-h-11 items-center gap-2 rounded-control text-sm font-semibold text-accent hover:underline"
          >
            <span aria-hidden="true">←</span> All insights
          </Link>
          <Eyebrow>{meta.topic}</Eyebrow>
          <h1 className="text-4xl text-pretty md:text-5xl">{meta.title}</h1>
          <p className="text-lg text-lead md:text-xl">{meta.summary}</p>
          {meta.date ? (
            <p className="text-sm text-muted">
              <time dateTime={meta.date}>{formatInsightDate(meta.date)}</time>
            </p>
          ) : null}
        </Container>
      </header>
      <Container width="narrow" className="py-12 md:py-16">
        {/* Markdown from this repository only; see src/lib/insights.ts */}
        <div className="prose-article" dangerouslySetInnerHTML={{ __html: html }} />
      </Container>
    </article>
  );
}
