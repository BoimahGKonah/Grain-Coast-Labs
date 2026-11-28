import { cn } from "@/lib/cn";
import { starPoints } from "@/lib/star";

type LogoProps = {
  /** Star color inside the tile. */
  star?: "white" | "cyan";
  /** Hide the wordmark visually (it stays available to screen readers). */
  hideWordmark?: boolean;
  className?: string;
};

/** Five-pointed star on a 24px grid, nudged down to sit optically centered. */
const STAR_POINTS = starPoints(12, 12.9, 9);

/**
 * Lone-star tile + wordmark. The tile is always a near-black ink square
 * (via .theme-ink) so the signal-cyan star reads on light and dark pages.
 */
export function Logo({ star = "cyan", hideWordmark = false, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "theme-ink inline-flex size-10 shrink-0 items-center justify-center rounded-control border border-line-strong bg-night",
          star === "cyan" ? "text-accent" : "text-heading",
        )}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
          <polygon points={STAR_POINTS} fill="currentColor" />
        </svg>
      </span>
      <span
        className={cn(
          // Uppercase is visual only; screen readers still read "Grain Coast Labs".
          "font-display text-lg font-bold tracking-tight text-heading uppercase",
          hideWordmark && "sr-only",
        )}
      >
        Grain Coast Labs
      </span>
    </span>
  );
}
