import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { InsightsList, type InsightListItem } from "@/components/insights/InsightsList";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui";
import { insightsHero } from "@/content/insights-page";
import { formatInsightDate, getAllInsights } from "@/lib/insights";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Ideas, field notes and research from Grain Coast Labs on AI, software and digital transformation in Liberia.",
  path: "/insights",
});

export default function InsightsPage() {
  const items: InsightListItem[] = getAllInsights().map((a) => ({
    slug: a.slug,
    title: a.title,
    topic: a.topic,
    summary: a.summary,
    status: a.status,
    isoDate: a.date,
    displayDate: a.date ? formatInsightDate(a.date) : undefined,
  }));

  return (
    <>
      <PageHero
        eyebrow={insightsHero.eyebrow}
        title={insightsHero.title}
        lead={insightsHero.lead}
      />
      <Section label="Articles">
        <InsightsList items={items} />
      </Section>
    </>
  );
}
