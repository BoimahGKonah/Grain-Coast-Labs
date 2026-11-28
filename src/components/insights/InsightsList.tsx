"use client";

import Link from "next/link";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pill } from "@/components/ui/Pill";
import { StatusBadge } from "@/components/ui/StatusBadge";

/** Serializable article summary (dates pre-formatted on the server). */
export type InsightListItem = {
  slug: string;
  title: string;
  topic: string;
  summary: string;
  status: "published" | "coming-soon";
  displayDate?: string;
  isoDate?: string;
};

const ALL = "All";

/** Article cards with single-choice topic filter pills. */
export function InsightsList({ items }: { items: InsightListItem[] }) {
  const topics = [ALL, ...Array.from(new Set(items.map((i) => i.topic)))];
  const [topic, setTopic] = useState(ALL);
  const visible = topic === ALL ? items : items.filter((i) => i.topic === topic);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h2 id="topics-label" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          Filter by topic
        </h2>
        <ul aria-labelledby="topics-label" className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t}>
              <Pill pressed={t === topic} onClick={() => setTopic(t)}>
                {t}
              </Pill>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="sr-only">
          {`Showing ${visible.length} ${visible.length === 1 ? "article" : "articles"}`}
        </p>
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const published = item.status === "published";
          return (
            <Card
              as="li"
              key={item.slug}
              interactive={published}
              className="relative flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <Eyebrow>{item.topic}</Eyebrow>
                {published ? null : <StatusBadge status="soon" />}
              </div>
              <h3 className="text-xl text-pretty">
                {published ? (
                  // The stretched link makes the whole card clickable.
                  <Link
                    href={`/insights/${item.slug}`}
                    className="rounded-control after:absolute after:inset-0 after:rounded-card hover:text-accent"
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </h3>
              <p className="text-lead">{item.summary}</p>
              {published && item.displayDate ? (
                <p className="mt-auto text-sm text-muted">
                  <time dateTime={item.isoDate}>{item.displayDate}</time>
                </p>
              ) : null}
            </Card>
          );
        })}
      </ul>
    </div>
  );
}
