import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  children: ReactNode;
  /** "narrow" = reading width (768px) for articles. */
  width?: "site" | "narrow";
  className?: string;
};

/** Centers content at the 1240px max width with at least 16px side padding. */
export function Container({ children, width = "site", className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        width === "narrow" ? "max-w-3xl" : "max-w-site",
        className,
      )}
    >
      {children}
    </div>
  );
}
