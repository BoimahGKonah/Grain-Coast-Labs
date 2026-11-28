import { Button, Section } from "@/components/ui";

type CtaBandProps = {
  title: string;
  label: string;
  href: string;
  /** Deep background instead of night. */
  alt?: boolean;
};

/** Bordered call-to-action band with a soft glow and one button. */
export function CtaBand({ title, label, href, alt = false }: CtaBandProps) {
  return (
    <Section compact alt={alt} labelledBy="cta-heading">
      <div className="theme-ink relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-card bg-night p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div
          aria-hidden="true"
          className="bg-hero-glow pointer-events-none absolute -top-1/2 -right-1/4 -z-10 size-[150%]"
        />
        <h2 id="cta-heading" className="max-w-2xl text-2xl md:text-3xl">
          {title}
        </h2>
        <Button href={href} icon="arrow" className="shrink-0">
          {label}
        </Button>
      </div>
    </Section>
  );
}
