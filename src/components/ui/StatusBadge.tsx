import { cn } from "@/lib/cn";

export type Status = "concept" | "research" | "live" | "soon" | "planned";

const styles: Record<Status, { label: string; className: string }> = {
  concept: { label: "Concept", className: "bg-amber-bg text-amber" },
  research: {
    label: "Research direction",
    className: "border border-blue bg-blue/10 text-body",
  },
  live: { label: "Live", className: "bg-green/10 text-green" },
  planned: {
    label: "Planned",
    className: "border border-green/50 text-green",
  },
  soon: {
    label: "Coming soon",
    className: "border border-line-strong text-muted",
  },
};

type StatusBadgeProps = {
  status: Status;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, className: tone } = styles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        tone,
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-pill bg-current" />
      {label}
    </span>
  );
}
