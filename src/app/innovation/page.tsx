import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { PageHero } from "@/components/sections/PageHero";
import { Card, Note, Section, SectionHeading, StatusBadge } from "@/components/ui";
import {
  innovationCta,
  innovationHero,
  labProcess,
  researchIntro,
} from "@/content/innovation";
import { researchAreas } from "@/data/research-areas";

export const metadata: Metadata = pageMetadata({
  title: "Innovation",
  description:
    "The Grain Coast Labs innovation lab: research directions in local-language AI, edge AI, geospatial AI, IoT, digital public infrastructure and responsible AI.",
  path: "/innovation",
});

// Backgrounds: hero (night) → research areas (deep) → process (night) → CTA (night card)
export default function InnovationPage() {
  return (
    <>
      <PageHero
        eyebrow={innovationHero.eyebrow}
        title={innovationHero.title}
        lead={innovationHero.lead}
      />

      <Section alt labelledBy="research-heading">
        <div className="flex flex-col gap-6">
          <SectionHeading
            id="research-heading"
            eyebrow={researchIntro.eyebrow}
            title={researchIntro.title}
          />
          <Note>{researchIntro.note}</Note>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((area) => (
            <Card as="li" key={area.id} className="flex flex-col items-start gap-4">
              <StatusBadge status="research" />
              <h3 className="text-xl text-pretty">{area.name}</h3>
              <p className="text-lead">{area.text}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section labelledBy="lab-heading">
        <SectionHeading
          id="lab-heading"
          eyebrow={labProcess.eyebrow}
          title={labProcess.title}
        />
        <div className="mt-12">
          <NumberedSteps steps={labProcess.steps} columns={4} />
        </div>
      </Section>

      <CtaBand
        title={innovationCta.title}
        label={innovationCta.label}
        href={innovationCta.href}
      />
    </>
  );
}
