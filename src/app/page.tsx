import { AcademyTeaser } from "@/components/home/AcademyTeaser";
import { DivisionsSection } from "@/components/home/DivisionsSection";
import { ExploringSection } from "@/components/home/ExploringSection";
import { Hero } from "@/components/home/Hero";
import { InclusiveSection } from "@/components/home/InclusiveSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PartnershipsSection } from "@/components/home/PartnershipsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatementStrip } from "@/components/sections/StatementStrip";
import { company } from "@/content/company";
import { partnerships } from "@/content/home";
import { defaultDescription, homeTitle, pageMetadata, siteName, siteUrl } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  absoluteTitle: true,
  description: defaultDescription,
  path: "/",
});

/** schema.org Organization data for search engines. Only confirmed facts:
 *  no placeholder email, phone or social links. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/apple-icon`,
  description: defaultDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Monrovia",
    addressCountry: "LR",
  },
  areaServed: ["LR", "Africa"],
};

// Backgrounds alternate night / deep down the page (alt = deep).
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify of our own constant; "<" is escaped so it can't close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, String.raw`\u003c`),
        }}
      />
      <Hero />
      <StatementStrip
        label="Mission, vision and beliefs"
        items={[
          { label: "Mission", text: company.mission },
          { label: "Vision", text: company.vision },
          { label: "What we believe", text: company.philosophy },
        ]}
      />
      <DivisionsSection />
      <IndustriesSection />
      <InclusiveSection />
      <ExploringSection />
      <AcademyTeaser />
      <PartnershipsSection />
      <CtaBand
        title={partnerships.cta.title}
        label={partnerships.cta.label}
        href={partnerships.cta.href}
      />
    </>
  );
}
