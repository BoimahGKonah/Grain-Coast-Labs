import { Card, IconTile, Section, SectionHeading } from "@/components/ui";
import { inclusive } from "@/content/home";

export function InclusiveSection() {
  return (
    <Section labelledBy="inclusive-heading">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <SectionHeading
          id="inclusive-heading"
          eyebrow={inclusive.eyebrow}
          eyebrowTone="green"
          layout="stacked"
          title={inclusive.title}
          intro={inclusive.intro}
        />
        <figure className="flex flex-col gap-4 rounded-card border border-line border-l-4 border-l-green bg-surface p-6 md:p-8">
          <blockquote className="font-display text-xl font-semibold leading-snug text-heading md:text-2xl">
            <p>“{inclusive.quote.text}”</p>
          </blockquote>
          <figcaption className="text-sm text-muted">— {inclusive.quote.source}</figcaption>
        </figure>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {inclusive.features.map((feature) => (
          <Card as="li" key={feature.title} className="flex flex-col gap-4">
            <IconTile name={feature.icon} tone="green" />
            <h3 className="text-lg text-pretty">{feature.title}</h3>
            <p className="text-lead">{feature.text}</p>
            {"note" in feature ? (
              <p className="mt-auto text-sm text-muted">{feature.note}</p>
            ) : null}
          </Card>
        ))}
      </ul>
    </Section>
  );
}
