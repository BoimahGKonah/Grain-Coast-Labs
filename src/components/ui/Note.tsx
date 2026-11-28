import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A quiet bordered note, e.g. "These are concepts, not client work." */
export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "max-w-3xl rounded-tile border border-line bg-surface px-4 py-3 text-sm text-lead",
        className,
      )}
    >
      {children}
    </p>
  );
}
