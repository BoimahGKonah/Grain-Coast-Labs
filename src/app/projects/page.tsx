import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHero } from "@/components/sections/PageHero";
import { Section, StatusBadge } from "@/components/ui";
import { projectsHero, statusKey } from "@/content/innovation";
import { projects } from "@/data/projects";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "What Grain Coast Labs is building, labelled honestly as concepts, research directions or live work.",
  path: "/projects",
});

export default function ProjectsPage() {
  const [featured, ...rest] = projects;

  return (
    <>
      <PageHero
        eyebrow={projectsHero.eyebrow}
        title={projectsHero.title}
        lead={projectsHero.lead}
      >
        <dl
          aria-label="What each status means"
          className="mt-2 grid w-full gap-4 md:grid-cols-3"
        >
          {statusKey.map((item) => (
            <div
              key={item.status}
              className="flex flex-col items-start gap-3 rounded-tile border border-line bg-surface p-4"
            >
              <dt>
                <StatusBadge status={item.status} />
              </dt>
              <dd className="text-sm text-lead">{item.text}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section label="Projects">
        <div className="flex flex-col gap-6">
          {featured ? <ProjectCard project={featured} featured /> : null}
          <div className="grid gap-6 lg:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
