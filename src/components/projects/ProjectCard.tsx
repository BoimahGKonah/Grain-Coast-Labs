import { illustrationFor } from "@/components/illustrations/Illustration";
import { Card, Eyebrow, PhotoPlaceholder, StatusBadge } from "@/components/ui";
import { Pill } from "@/components/ui/Pill";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  /** Large two-column layout for the lead project. */
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const details = [
    { label: "The problem", text: project.problem },
    { label: "Our approach", text: project.approach },
    { label: "Next step", text: project.nextStep },
  ];

  return (
    <Card
      as="article"
      className={cn(
        "grid gap-8",
        featured && "lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-12",
      )}
    >
      <PhotoPlaceholder
        caption={project.photo}
        aspect={featured ? "aspect-[4/3]" : "aspect-video"}
        illustration={illustrationFor(project.id)}
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-start gap-3">
          <StatusBadge status={project.status} />
          <h2
            className={cn(
              "text-pretty",
              featured ? "text-3xl md:text-4xl" : "text-2xl",
            )}
          >
            {project.title}
          </h2>
          <p className="text-lg text-lead">{project.summary}</p>
        </div>

        <dl className="flex flex-col gap-4">
          {details.map((d) => (
            <div key={d.label} className="flex flex-col gap-1">
              <dt>
                <Eyebrow as="p" tone="muted">
                  {d.label}
                </Eyebrow>
              </dt>
              <dd className="text-body">{d.text}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <li key={tag}>
              <Pill>{tag}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
