import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Suspense } from "react";
import { ContactForm, PrefilledContactForm } from "@/components/contact/ContactForm";
import { CopyButton } from "@/components/contact/CopyButton";
import { PageHero } from "@/components/sections/PageHero";
import { Card, Section } from "@/components/ui";
import { contactHero, contactSide } from "@/content/contact";
import { industries } from "@/data/industries";
import { contactInfo } from "@/data/navigation";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell Grain Coast Labs what you're trying to solve: projects, partnerships, investment, the Academy, research or careers.",
  path: "/contact",
});

const sectors = industries.map((i) => ({ value: i.id, label: i.name }));

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={contactHero.eyebrow} title={contactHero.title} lead={contactHero.lead} />

      <Section label="Contact form and details">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <Card>
            {/* The URL pre-fill (?type=, ?sector=) is read in the browser; the
                static page ships the same form without it. */}
            <Suspense fallback={<ContactForm sectors={sectors} />}>
              <PrefilledContactForm sectors={sectors} />
            </Suspense>
          </Card>

          <Card as="article" className="flex flex-col gap-6 lg:sticky lg:top-28">
            <h2 className="text-xl">{contactSide.title}</h2>
            <dl className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted">Email</dt>
                <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-medium break-all text-heading underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {contactInfo.email}
                  </a>
                  <CopyButton value={contactInfo.email} label="Copy email address" />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted">{contactSide.whatsappLabel}</dt>
                <dd>
                  <a
                    href={contactInfo.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-heading underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {contactInfo.phone}
                    <span className="sr-only"> (opens WhatsApp)</span>
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted">Location</dt>
                <dd className="font-medium text-heading">{contactInfo.location}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted">Hours</dt>
                <dd className="font-medium text-heading">{contactSide.hours}</dd>
              </div>
            </dl>
            <p className="rounded-tile border border-line bg-deep px-4 py-3 text-sm text-lead">
              {contactSide.slowConnection}
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
