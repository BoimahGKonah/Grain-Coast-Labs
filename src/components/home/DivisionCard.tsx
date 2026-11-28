import { ArrowLink, Card, IconTile } from "@/components/ui";
import { Pill } from "@/components/ui/Pill";
import type { Division } from "@/data/divisions";

export function DivisionCard({ division }: { division: Division }) {
  return (
    <Card as="li" interactive className="flex flex-col gap-5">
      <IconTile name={division.icon} tone={division.tone} />

      <div className="flex flex-col gap-2">
        <h3 className="text-xl text-pretty">{division.name}</h3>
        <p className="text-lead">{division.summary}</p>
      </div>

      <ul
        aria-label={`${division.name} services`}
        className="flex flex-wrap gap-2"
      >
        {division.services.map((service) => (
          <li key={service.name}>
            <Pill>{service.name}</Pill>
          </li>
        ))}
      </ul>

      <ArrowLink
        href={`/services#${division.id}`}
        srContext={`for ${division.name}`}
        className="mt-auto"
      >
        View services
      </ArrowLink>
    </Card>
  );
}
