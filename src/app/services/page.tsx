import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { PageHero } from "@/components/sections/PageHero";
import {
  Card,
  Eyebrow,
  IconTile,
  Section,
  SectionHeading,
} from "@/components/ui";
import { Pill } from "@/components/ui/Pill";
import { howWeWork, servicesCta, servicesHero } from "@/content/services";
import { divisions } from "@/data/divisions";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Six divisions, one accountable team: AI, software, digital transformation, data, research and technology education.",
  path: "/services",
});

// Backgrounds: hero (night), then divisions alternate deep / night,
// "How we work" (deep), CTA (night).
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesHero.eyebrow}
        title={servicesHero.title}
        lead={servicesHero.lead}
      >
        <nav aria-label="Jump to a division" className="pt-2">
          <ul className="flex flex-wrap gap-2">
            {divisions.map((division) => (
              <li key={division.id}>
                <Pill href={`#${division.id}`}>{division.shortName}</Pill>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {divisions.map((division, i) => (
        <Section
          key={division.id}
          id={division.id}
          alt={i % 2 === 0}
          labelledBy={`${division.id}-heading`}
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            {/* Stays in view on desktop while the service cards scroll past */}
            <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
              <IconTile name={division.icon} tone={division.tone} />
              <Eyebrow tone={division.tone === "green" ? "green" : "accent"}>
                Division {i + 1} of {divisions.length}
              </Eyebrow>
              <h2
                id={`${division.id}-heading`}
                className="text-3xl text-pretty md:text-4xl"
              >
                {division.name}
              </h2>
              <p className="text-lg text-lead">{division.summary}</p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {division.services.map((service) => (
                <Card
                  as="li"
                  size="compact"
                  key={service.name}
                  className="flex flex-col gap-2"
                >
                  <h3 className="text-lg text-pretty">{service.name}</h3>
                  <p className="text-lead">{service.description}</p>
                </Card>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section alt labelledBy="process-heading">
        <SectionHeading
          id="process-heading"
          eyebrow={howWeWork.eyebrow}
          title={howWeWork.title}
        />
        <div className="mt-12">
          <NumberedSteps steps={howWeWork.steps} columns={5} />
        </div>
      </Section>

      <CtaBand
        title={servicesCta.title}
        label={servicesCta.label}
        href={servicesCta.href}
      />
    </>
  );
}
