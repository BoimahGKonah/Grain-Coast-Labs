import { illustrationFor } from "@/components/illustrations/Illustration";
import {
  Button,
  IconTile,
  PhotoPlaceholder,
  Section,
  SectionHeading,
} from "@/components/ui";
import { academyTeaser } from "@/content/home";

export function AcademyTeaser() {
  return (
    <Section labelledBy="academy-heading">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="academy-heading"
            eyebrow={academyTeaser.eyebrow}
            eyebrowTone="green"
            layout="stacked"
            title={academyTeaser.title}
            intro={academyTeaser.intro}
          />

          <ul aria-label="Planned tracks" className="grid gap-3 sm:grid-cols-2">
            {academyTeaser.tracks.map((track) => (
              <li
                key={track.name}
                className="flex items-center gap-4 rounded-tile border border-line bg-surface p-4"
              >
                <IconTile name={track.icon} tone="green" />
                <span className="font-display font-semibold text-heading">
                  {track.name}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Button href={academyTeaser.primaryCta.href} variant="green" icon="arrow">
              {academyTeaser.primaryCta.label}
            </Button>
            <Button href={academyTeaser.secondaryCta.href} variant="ghost">
              {academyTeaser.secondaryCta.label}
            </Button>
          </div>
        </div>

        <PhotoPlaceholder
          caption={academyTeaser.photo}
          aspect="aspect-square"
          illustration={illustrationFor("academy")}
          className="mx-auto w-full max-w-md lg:max-w-none"
        />
      </div>
    </Section>
  );
}
