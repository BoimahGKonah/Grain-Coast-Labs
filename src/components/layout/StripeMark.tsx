import { cn } from "@/lib/cn";

/**
 * The small 11-stripe signature mark (6 red, 5 white), a quiet nod to the
 * Liberian flag. The only place the flag red is used.
 */
export function StripeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 11"
      width="33"
      height="17"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0 rounded-[2px]", className)}
    >
      {Array.from({ length: 11 }, (_, i) => (
        <rect
          key={i}
          x="0"
          y={i}
          width="22"
          height="1"
          className={i % 2 === 0 ? "fill-flag" : "fill-heading"}
        />
      ))}
    </svg>
  );
}
