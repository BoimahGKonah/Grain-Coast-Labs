import { Section, SectionHeading } from "@/components/ui";
import { divisions } from "@/data/divisions";
import { DivisionCard } from "./DivisionCard";

export function DivisionsSection() {
  return (
    <Section id="divisions" labelledBy="divisions-heading">
      <SectionHeading
        id="divisions-heading"
        eyebrow="Six divisions · One company"
        title="More than an agency. A multidisciplinary technology company."
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {divisions.map((division) => (
          <DivisionCard key={division.id} division={division} />
        ))}
      </ul>
    </Section>
  );
}
