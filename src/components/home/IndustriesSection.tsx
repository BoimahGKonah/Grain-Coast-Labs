import { illustrationFor } from "@/components/illustrations/Illustration";
import { ArrowLink, Section, SectionHeading } from "@/components/ui";
import { industries } from "@/data/industries";
import { IndustryExplorer } from "./IndustryExplorer";

export function IndustriesSection() {
  return (
    <Section alt id="industries" labelledBy="industries-heading">
      <div className="flex flex-col gap-10">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries"
          title="Transforming Every Sector Through Technology"
          intro="Choose a sector to see the challenge it faces and what we can build for it."
        />
        <IndustryExplorer
          industries={industries}
          art={Object.fromEntries(industries.map((i) => [i.id, illustrationFor(i.id)]))}
        />
        <ArrowLink href="/industries">See all sectors in detail</ArrowLink>
      </div>
    </Section>
  );
}
