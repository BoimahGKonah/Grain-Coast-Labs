import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { WaitlistForm } from "@/components/academy/WaitlistForm";
import { PageHero } from "@/components/sections/PageHero";
import {
  Button,
  Card,
  Eyebrow,
  IconTile,
  Note,
  Section,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { academyHero, conditions, tracks, waitlist } from "@/content/academy";

export const metadata: Metadata = pageMetadata({
  title: "Academy",
  description:
    "The Grain Coast Labs Academy (coming soon): planned training in AI, software, mobile, data and digital skills. Join the waitlist.",
  path: "/academy",
});

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow={academyHero.eyebrow}
        eyebrowTone="green"
        title={academyHero.title}
        lead={academyHero.lead}
        actions={
          <Button href={academyHero.cta.href} variant="green" icon="arrow">
            {academyHero.cta.label}
          </Button>
        }
      />

      <Section labelledBy="tracks-heading">
        <SectionHeading
          id="tracks-heading"
          eyebrow={tracks.eyebrow}
          eyebrowTone="green"
          title={tracks.title}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tracks.items.map((track) => (
            <Card as="li" key={track.name} className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <IconTile name={track.icon} tone="green" />
                <StatusBadge status="planned" />
              </div>
              <h3 className="text-xl text-pretty">{track.name}</h3>
              <div className="flex flex-col gap-1">
                <Eyebrow as="p" tone="muted">
                  Who it&apos;s for
                </Eyebrow>
                <p className="text-lead">{track.audience}</p>
              </div>
            </Card>
          ))}
        </ul>
      </Section>

      <Section alt labelledBy="conditions-heading">
        <SectionHeading
          id="conditions-heading"
          eyebrow={conditions.eyebrow}
          eyebrowTone="green"
          title={conditions.title}
          intro={conditions.intro}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {conditions.items.map((item) => (
            <li key={item.name} className="flex flex-col gap-3 border-t-2 border-green/60 pt-5">
              <h3 className="text-lg text-pretty">{item.name}</h3>
              <p className="text-lead">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="waitlist" labelledBy="waitlist-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="green">{waitlist.eyebrow}</Eyebrow>
            <h2 id="waitlist-heading" className="text-3xl md:text-4xl">
              {waitlist.title}
            </h2>
            <p className="text-lg text-lead">{waitlist.text}</p>
            <Note>{waitlist.datesAndFees}</Note>
          </div>
          <Card>
            <WaitlistForm />
          </Card>
        </div>
      </Section>
    </>
  );
}
