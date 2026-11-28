import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  id?: string;
  as?: "div" | "article" | "li";
  /**
   * md: standard card. compact: same radius, fixed 24px padding (for
   * narrow grids). sm: small card with 14px radius and tighter padding.
   */
  size?: "md" | "compact" | "sm";
  /** Adds a subtle border highlight on hover (for cards that contain a link). */
  interactive?: boolean;
  className?: string;
};

const sizes = {
  md: "rounded-card p-6 md:p-8",
  compact: "rounded-card p-6",
  sm: "rounded-tile p-4",
};

export function Card({
  children,
  id,
  as: Tag = "div",
  size = "md",
  interactive = false,
  className,
}: CardProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "border border-line bg-surface",
        sizes[size],
        interactive && "transition-colors hover:border-line-strong",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
