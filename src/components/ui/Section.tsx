import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  /** id of the heading that names this section. */
  labelledBy?: string;
  /** Accessible name when the section has no single visible heading. */
  label?: string;
  /** Near-black band (.theme-ink) to separate neighbouring sections. */
  alt?: boolean;
  /** Less vertical padding, e.g. for a call-to-action band. */
  compact?: boolean;
  className?: string;
};

/** Page section with consistent vertical padding and a centered container. */
export function Section({
  children,
  id,
  labelledBy,
  label,
  alt = false,
  compact = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn(
        compact ? "py-12 md:py-16" : "py-16 md:py-24",
        alt && "theme-ink bg-night",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
