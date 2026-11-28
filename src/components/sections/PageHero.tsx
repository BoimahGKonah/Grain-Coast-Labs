import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Buttons shown under the lead text. */
  actions?: ReactNode;
  /** Anything else under the hero text, e.g. jump-link pills. */
  children?: ReactNode;
  eyebrowTone?: "accent" | "green";
};

/** Top-of-page hero for inner pages: eyebrow, H1, lead, optional buttons. */
export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  children,
  eyebrowTone,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-heading"
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="bg-hero-glow pointer-events-none absolute -top-1/3 right-[-15%] -z-10 size-[min(900px,120vw)]"
      />
      <Container className="flex flex-col items-start gap-6 py-16 md:py-24">
        <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
        <h1
          id="page-heading"
          className="max-w-5xl text-4xl leading-[1] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </h1>
        {lead ? (
          <p className="max-w-3xl border-t border-line pt-6 text-lg text-lead md:text-xl">
            {lead}
          </p>
        ) : null}
        {actions ? <div className="flex flex-wrap gap-4">{actions}</div> : null}
        {children}
      </Container>
    </section>
  );
}
