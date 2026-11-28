import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  /** Extra words for screen readers when the visible text is generic. */
  srContext?: string;
  className?: string;
};

/** Cyan text link with a trailing arrow, e.g. "View services →". */
export function ArrowLink({ href, children, srContext, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 self-start rounded-control font-semibold text-accent decoration-2 underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      {srContext ? <span className="sr-only"> {srContext}</span> : null}
      <Icon name="arrow" size={18} />
    </Link>
  );
}
