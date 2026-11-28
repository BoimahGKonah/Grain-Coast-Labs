import type { Metadata } from "next";
import { company } from "@/content/company";

/**
 * The site's public address, used for canonical links, the sitemap, robots
 * and share previews. Set SITE_URL in production (see .env.example); on
 * Vercel the production domain is used if SITE_URL is missing.
 */
export const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const siteName = company.name;
export const homeTitle = "Grain Coast Labs — Engineering Intelligence for Liberia";
export const defaultDescription = company.positioning;

/** The generated share image (src/app/opengraph-image.tsx). */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Grain Coast Labs: Engineering Intelligence. Building Solutions. Transforming Liberia.",
};

type PageMetadataInput = {
  /** Page name, shown as "<title> — Grain Coast Labs". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/about". */
  path: string;
  /** Use the title as-is, without the " — Grain Coast Labs" suffix. */
  absoluteTitle?: boolean;
  /** Keep the page out of search results. */
  noIndex?: boolean;
  type?: "website" | "article";
};

/**
 * Complete metadata for one page: title, description, canonical URL, and
 * Open Graph + Twitter tags with the shared image. (A page that sets
 * openGraph replaces the layout's openGraph entirely, so every page builds
 * the full set here.)
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  type = "website",
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${siteName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName,
      title: fullTitle,
      description,
      url: path,
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
