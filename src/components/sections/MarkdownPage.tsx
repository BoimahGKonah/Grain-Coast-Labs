import { Container } from "@/components/ui";
import { getMarkdownPage } from "@/lib/markdown-page";
import { PageHero } from "./PageHero";

/** A page whose text lives in src/content/pages/<slug>.md. */
export function MarkdownPage({ slug }: { slug: string }) {
  const page = getMarkdownPage(slug);
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.description} />
      <Container width="narrow" className="py-12 md:py-16">
        {/* Markdown from this repository only; see src/lib/markdown-page.ts */}
        <div className="prose-article" dangerouslySetInnerHTML={{ __html: page.html }} />
      </Container>
    </>
  );
}
