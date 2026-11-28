"use client";

import Link from "next/link";
import {
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";

type PillProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "children" | "type"
> & {
  children: ReactNode;
  /** Controlled toggle state. Passing this (or defaultPressed) makes the pill a toggle button. */
  pressed?: boolean;
  /** Uncontrolled starting state for a toggle pill. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Render as a link styled like a toggle pill (e.g. a no-JavaScript fallback). */
  href?: string;
  ref?: Ref<HTMLButtonElement>;
  className?: string;
};

const toggleBase =
  "inline-flex min-h-11 items-center rounded-pill border px-4 text-sm font-medium transition-colors";
const toggleOn = "border-heading bg-heading text-night";
const toggleOff =
  "border-line bg-surface text-lead hover:border-line-strong hover:text-heading";

/**
 * A static label; or, with pressed/defaultPressed/onPressedChange, a toggle
 * button with aria-pressed (e.g. filters); or, with href, a pill-shaped link.
 */
export function Pill({
  children,
  pressed,
  defaultPressed,
  onPressedChange,
  href,
  ref,
  className,
  onClick,
  ...buttonProps
}: PillProps) {
  const isToggle =
    pressed !== undefined ||
    defaultPressed !== undefined ||
    onPressedChange !== undefined;
  const [internal, setInternal] = useState(defaultPressed ?? false);
  const isPressed = pressed ?? internal;

  if (href) {
    return (
      <Link
        href={href}
        className={cn(toggleBase, isPressed ? toggleOn : toggleOff, className)}
      >
        {children}
      </Link>
    );
  }

  if (!isToggle) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-pill border border-line bg-surface px-3 py-1 text-sm text-lead",
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <button
      {...buttonProps}
      ref={ref}
      type="button"
      aria-pressed={isPressed}
      onClick={(event) => {
        const next = !isPressed;
        if (pressed === undefined) setInternal(next);
        onPressedChange?.(next);
        onClick?.(event);
      }}
      className={cn(toggleBase, isPressed ? toggleOn : toggleOff, className)}
    >
      {children}
    </button>
  );
}
