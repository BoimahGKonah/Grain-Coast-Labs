import type { MetadataRoute } from "next";
import { mainNav, legalLinks } from "@/data/navigation";
import { getAllInsights } from "@/lib/insights";
import { siteUrl } from "@/lib/site";

/**
 * /sitemap.xml: every public page plus published articles.
 * The /styleguide page is intentionally left out (it is also noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...mainNav, ...legalLinks].map((link) => ({
    url: `${siteUrl}${link.href === "/" ? "" : link.href}`,
    changeFrequency: "monthly" as const,
    priority: link.href === "/" ? 1 : 0.7,
  }));

  const articles = getAllInsights()
    .filter((a) => a.status === "published")
    .map((a) => ({
      url: `${siteUrl}/insights/${a.slug}`,
      lastModified: a.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    }));

  return [...pages, ...articles];
}
