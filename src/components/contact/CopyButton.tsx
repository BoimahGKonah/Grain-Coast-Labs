"use client";

import { useState } from "react";

type CopyState = "idle" | "copied" | "failed";

/** Copies a value to the clipboard and confirms it in a live region. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<CopyState>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex min-h-11 items-center rounded-control border border-line-strong px-3 text-sm font-semibold text-heading transition-colors hover:border-accent hover:text-accent"
      >
        {state === "copied" ? "Copied" : "Copy"}
      </button>
      <span aria-live="polite" className="text-sm text-muted">
        {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Couldn't copy: please select it instead" : ""}
      </span>
    </span>
  );
}
