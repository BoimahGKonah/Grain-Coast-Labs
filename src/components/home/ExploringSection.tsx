import { illustrationFor } from "@/components/illustrations/Illustration";
import {
  Button,
  Card,
  Note,
  PhotoPlaceholder,
  Section,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { exploring } from "@/content/home";
import { projects } from "@/data/projects";

export function ExploringSection() {
  return (
    <Section alt labelledBy="exploring-heading">
      <div className="flex flex-col gap-6">
        <SectionHeading
          id="exploring-heading"
          eyebrow={exploring.eyebrow}
          title={exploring.title}
        />
        <Note>{exploring.note}</Note>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {projects
          .filter((project) => project.showOnHome)
          .map((project) => (
            <Card
              as="li"
              size="compact"
              key={project.id}
              className="flex flex-col gap-4"
            >
              <PhotoPlaceholder
                caption={project.photo}
                aspect="aspect-video"
                illustration={illustrationFor(project.id)}
              />
              <StatusBadge status={project.status} className="self-start" />
              <h3 className="text-lg text-pretty">{project.title}</h3>
              <p className="text-lead">{project.summary}</p>
            </Card>
          ))}
      </ul>

      <div className="mt-10">
        <Button href={exploring.cta.href} variant="ghost" icon="arrow">
          {exploring.cta.label}
        </Button>
      </div>
    </Section>
  );
}
