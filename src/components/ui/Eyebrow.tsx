import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  tone?: "accent" | "green" | "muted";
  /** Render as a heading when the label names a block of content. */
  as?: "p" | "h2" | "h3" | "h4";
  className?: string;
};

const textTone = {
  accent: "text-heading",
  green: "text-green",
  muted: "text-muted",
};

const dotTone = {
  accent: "bg-accent",
  green: "bg-green",
  muted: "bg-muted",
};

/** Small monospace label with a dot, shown above headings ("● SIX DIVISIONS"). */
export function Eyebrow({ children, tone = "accent", as: Tag = "p", className }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em]",
        textTone[tone],
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", dotTone[tone])} />
      {children}
    </Tag>
  );
}
