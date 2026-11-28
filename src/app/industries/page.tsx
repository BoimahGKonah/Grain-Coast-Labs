import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { illustrationFor } from "@/components/illustrations/Illustration";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import {
  Button,
  Card,
  CheckList,
  Eyebrow,
  Note,
  PhotoPlaceholder,
  Section,
} from "@/components/ui";
import { HashHighlight } from "@/components/ui/HashHighlight";
import { industriesCta, industriesHero } from "@/content/industries";
import { industries } from "@/data/industries";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "How technology can help 14 sectors in Liberia, from agriculture and healthcare to energy, government and NGOs.",
  path: "/industries",
});

// The card matching the URL hash (e.g. /industries#energy) gets a cyan ring.
// HashHighlight sets data-highlight; CSS :target is not used because Next.js
// client-side navigation leaves it pointing at the previous hash.
const highlight =
  "data-[highlight=true]:border-accent data-[highlight=true]:ring-2 data-[highlight=true]:ring-accent/40";

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow={industriesHero.eyebrow}
        title={industriesHero.title}
        lead={industriesHero.lead}
      >
        <Note>{industriesHero.note}</Note>
      </PageHero>

      <Section label="Sectors">
        <HashHighlight />
        <ul className="grid gap-6 md:grid-cols-2">
          {industries.map((industry) => (
            <Card
              as="li"
              id={industry.id}
              key={industry.id}
              className={`flex flex-col gap-5 transition-shadow ${highlight}`}
            >
              <PhotoPlaceholder
                caption={industry.photo}
                aspect="aspect-video"
                illustration={illustrationFor(industry.id)}
              />
              <h2 className="text-2xl text-pretty">{industry.name}</h2>

              <div className="flex flex-col gap-2">
                <Eyebrow as="h3">The challenge</Eyebrow>
                <p className="text-lead">{industry.problem}</p>
              </div>

              <div className="flex flex-col gap-3">
                <Eyebrow as="h3" tone="green">
                  Potential solutions
                </Eyebrow>
                <CheckList items={industry.solutions} />
              </div>

              <div className="mt-auto pt-2">
                <Button
                  href={`/contact?sector=${industry.id}`}
                  variant="ghost"
                  size="sm"
                  icon="arrow"
                  aria-label={`Start a conversation about ${industry.name}`}
                >
                  Start a conversation
                </Button>
              </div>
            </Card>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={industriesCta.title}
        label={industriesCta.label}
        href={industriesCta.href}
      />
    </>
  );
}
