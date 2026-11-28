import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PhotoPlaceholderProps = {
  /** Describe the photo that is needed, e.g. "Students at a coding workshop in Monrovia". */
  caption: string;
  /** CSS aspect ratio class (default 4:3). */
  aspect?: "aspect-[4/3]" | "aspect-video" | "aspect-square" | "aspect-[3/4]";
  /**
   * A brand illustration to show instead of the striped box, already
   * rendered (see illustrationFor). The caption is then not shown; it stays
   * in the data as the brief for a future photo.
   */
  illustration?: ReactNode;
  className?: string;
};

/**
 * Stand-in for a real photo: a brand illustration when one exists,
 * otherwise a striped box with a caption describing the photo needed.
 * Replace with a real image of Liberian people, shot with consent
 * (ResponsiveImage), once one exists.
 */
export function PhotoPlaceholder({
  caption,
  aspect = "aspect-[4/3]",
  illustration,
  className,
}: PhotoPlaceholderProps) {
  if (illustration) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          // theme-paper: illustrations keep their paper colours inside ink bands too.
          "theme-paper flex w-full items-center justify-center overflow-hidden rounded-card border border-line bg-surface-2 p-3",
          aspect,
          className,
        )}
      >
        {illustration}
      </div>
    );
  }

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "bg-stripes flex w-full items-center justify-center rounded-card border border-line",
          aspect,
        )}
      >
        <span className="rounded-pill bg-night/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
          Photo needed
        </span>
      </div>
      <figcaption className="text-sm text-muted">
        <span className="sr-only">Photo needed: </span>
        {caption}
      </figcaption>
    </figure>
  );
}
