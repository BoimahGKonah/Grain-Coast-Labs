"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/cn";
import { mainNav } from "@/data/navigation";

type NavLinksProps = {
  variant: "desktop" | "mobile";
  /** Called when a link is clicked (used to close the mobile menu). */
  onNavigate?: () => void;
};

function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavList({
  variant,
  onNavigate,
  pathname,
}: NavLinksProps & { pathname: string | null }) {
  return (
    <ul
      className={cn(
        variant === "desktop" ? "flex items-center" : "flex flex-col gap-1",
      )}
    >
      {mainNav.map((link) => {
        const active = isActive(link.href, pathname);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 items-center rounded-control font-medium transition-colors",
                "decoration-accent decoration-2 underline-offset-8 hover:text-heading",
                "aria-[current=page]:text-heading aria-[current=page]:underline",
                variant === "desktop"
                  ? "px-2.5 text-sm text-lead"
                  : "px-3 text-lg text-body",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveNavList(props: NavLinksProps) {
  const pathname = usePathname();
  return <NavList {...props} pathname={pathname} />;
}

/**
 * Main navigation links. The current page gets aria-current="page" and a
 * cyan underline. The Suspense fallback (no highlight) keeps pages with
 * request-time params prerenderable under Cache Components.
 */
export function NavLinks(props: NavLinksProps) {
  return (
    <Suspense fallback={<NavList {...props} pathname={null} />}>
      <ActiveNavList {...props} />
    </Suspense>
  );
}
