import { Card, Section, SectionHeading } from "@/components/ui";
import { partnerships } from "@/content/home";

export function PartnershipsSection() {
  return (
    <Section alt labelledBy="partnerships-heading">
      <SectionHeading
        id="partnerships-heading"
        eyebrow={partnerships.eyebrow}
        title={partnerships.title}
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {partnerships.audiences.map((audience) => (
          <Card as="li" key={audience.name} className="flex flex-col gap-3">
            <h3 className="text-lg text-pretty">{audience.name}</h3>
            <p className="text-lead">{audience.offer}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
