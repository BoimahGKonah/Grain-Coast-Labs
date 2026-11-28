"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
// Direct imports (not the @/components/ui index) keep unrelated components
// out of the JavaScript every page downloads.
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { partnerCta } from "@/data/navigation";
import { NavLinks } from "./NavLinks";

const NAV_BREAKPOINT = "(min-width: 73.75rem)"; // 1180px, matches the `nav:` variant

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on Escape (returning focus to the toggle) and when the window
  // grows past the breakpoint where the full nav shows.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    const wide = window.matchMedia(NAV_BREAKPOINT);
    function onResize() {
      if (wide.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-night/85 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center rounded-control"
          onClick={close}
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden nav:block">
          <NavLinks variant="desktop" />
        </nav>

        <div className="flex items-center gap-2">
          {/* Wrapper handles visibility; Button's own display class can't be overridden */}
          <div className="hidden sm:block">
            <Button href={partnerCta.href} size="sm" onClick={close}>
              {partnerCta.label}
            </Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-control border border-line-strong text-heading transition-colors hover:border-accent hover:text-accent nav:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-night nav:hidden"
      >
        <Container className="flex flex-col gap-6 py-6">
          <nav aria-label="Main">
            <NavLinks variant="mobile" onNavigate={close} />
          </nav>
          <div className="flex sm:hidden">
            <Button href={partnerCta.href} onClick={close}>
              {partnerCta.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
