import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { StatementStrip } from "@/components/sections/StatementStrip";
import {
  Card,
  CheckList,
  Eyebrow,
  IconTile,
  PhotoPlaceholder,
  Section,
  SectionHeading,
} from "@/components/ui";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import {
  aboutHero,
  commitment,
  leadership,
  story,
  values,
} from "@/content/about";
import { company } from "@/content/company";
import { founderPhotoPath } from "@/lib/founder-photo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Grain Coast Labs is a Liberian-born technology and innovation company building for the problems Liberia actually has.",
  path: "/about",
});

// Backgrounds: hero (night) → story (deep) → strip (night) → values (deep) → leadership (night)
export default function AboutPage() {
  // Drop a photo at public/images/founder.jpg (or .png/.webp) and it replaces the placeholder.
  const founderPhoto = founderPhotoPath();
  const founderName = story.founder.name.startsWith("[")
    ? null
    : story.founder.name;
  const founderAlt = founderName
    ? `${founderName}, founder of Grain Coast Labs`
    : "The founder of Grain Coast Labs";

  return (
    <>
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        lead={aboutHero.lead}
      />

      <Section alt labelledBy="story-heading">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <h2 id="story-heading" className="text-3xl md:text-4xl">
              {story.title}
            </h2>
            {story.paragraphs.map((p) => (
              <p key={p} className="text-lg text-lead">
                {p}
              </p>
            ))}
            <Card size="compact" className="mt-2 flex flex-col gap-2">
              <h3 className="text-lg">{story.nameTitle}</h3>
              <p className="text-lead">{story.name}</p>
            </Card>
          </div>

          <div className="flex flex-col gap-3">
            {founderPhoto ? (
              <ResponsiveImage
                src={founderPhoto}
                alt={founderAlt}
                aspect="aspect-[3/4]"
                focus="top"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            ) : (
              <PhotoPlaceholder
                caption={story.founder.photo}
                aspect="aspect-[3/4]"
              />
            )}
            <p className="font-display font-semibold text-heading">
              {story.founder.name}
            </p>
            <p className="-mt-2 font-mono text-xs tracking-[0.12em] text-muted uppercase">
              {story.founder.role}
            </p>
            <p className="text-lead">{story.founder.bio}</p>
          </div>
        </div>
      </Section>

      <StatementStrip
        alt={false}
        label="Mission, vision and positioning"
        items={[
          { label: "Mission", text: company.mission },
          { label: "Vision", text: company.vision },
          { label: "Positioning", text: company.positioning },
        ]}
      />

      <Section alt labelledBy="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow={values.eyebrow}
          title={values.title}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.items.map((value) => (
            <Card as="li" key={value.name} className="flex flex-col gap-4">
              <IconTile name={value.icon} />
              <h3 className="text-xl">{value.name}</h3>
              <p className="text-lead">{value.text}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section labelledBy="leadership-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <Eyebrow>{leadership.eyebrow}</Eyebrow>
            <h2 id="leadership-heading" className="text-3xl md:text-4xl">
              {leadership.title}
            </h2>
            {leadership.paragraphs.map((p) => (
              <p key={p} className="text-lg text-lead">
                {p}
              </p>
            ))}
          </div>

          <Card className="flex flex-col gap-6">
            <h2 className="text-2xl">{commitment.title}</h2>
            <CheckList items={commitment.items} size="lg" />
          </Card>
        </div>
      </Section>
    </>
  );
}
