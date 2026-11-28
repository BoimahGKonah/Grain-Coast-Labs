import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  intro?: ReactNode;
  /** id for the h2, so a Section can point aria-labelledby at it. */
  id?: string;
  /**
   * split (default): large headline left, intro right on wide screens.
   * stacked: intro under the headline, for headings inside a column.
   */
  layout?: "split" | "stacked";
  eyebrowTone?: "accent" | "green" | "muted";
  className?: string;
};

/** Editorial section heading: dot label over a hairline, then a large headline. */
export function SectionHeading({
  title,
  eyebrow,
  intro,
  id,
  layout = "split",
  eyebrowTone,
  className,
}: SectionHeadingProps) {
  const split = layout === "split" && Boolean(intro);
  return (
    <div className={cn("flex flex-col gap-6 md:gap-8", className)}>
      {eyebrow ? (
        <div className="border-b border-line pb-3">
          <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <div
        className={cn(
          "flex flex-col gap-5",
          split && "lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16",
        )}
      >
        <h2
          id={id}
          className={cn(
            "max-w-4xl text-4xl md:text-5xl",
            layout === "split" ? "lg:text-6xl" : "lg:text-5xl",
          )}
        >
          {title}
        </h2>
        {intro ? <p className="max-w-xl text-lg text-lead">{intro}</p> : null}
      </div>
    </div>
  );
}
