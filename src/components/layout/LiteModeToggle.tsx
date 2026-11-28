"use client";

import { useSyncExternalStore } from "react";
import { LITE_EVENT, LITE_STORAGE_KEY } from "@/lib/lite-mode";

function subscribe(onChange: () => void) {
  window.addEventListener(LITE_EVENT, onChange);
  return () => window.removeEventListener(LITE_EVENT, onChange);
}
const isLite = () => document.documentElement.dataset.lite === "true";

/** Footer switch for Lite mode (see src/lib/lite-mode.ts). */
export function LiteModeToggle() {
  const on = useSyncExternalStore(subscribe, isLite, () => false);

  function toggle() {
    const next = !on;
    if (next) document.documentElement.setAttribute("data-lite", "true");
    else document.documentElement.removeAttribute("data-lite");
    try {
      localStorage.setItem(LITE_STORAGE_KEY, next ? "1" : "0");
    } catch {
      // Storage blocked (private mode, full quota): the choice lasts this visit only.
    }
    window.dispatchEvent(new Event(LITE_EVENT));
  }

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={toggle}
      title="Uses system fonts and turns off animations and decorative effects to save data"
      className="inline-flex min-h-11 items-center gap-2 rounded-control text-sm text-lead transition-colors hover:text-accent"
    >
      <span
        aria-hidden="true"
        className={`relative inline-block h-5 w-9 shrink-0 rounded-full border transition-colors ${
          on ? "border-green bg-green/25" : "border-line-strong bg-surface"
        }`}
      >
        <span
          className={`absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full transition-[left] ${
            on ? "left-[18px] bg-green" : "left-0.5 bg-muted"
          }`}
        />
      </span>
      Lite mode
      <span className="sr-only">: saves data by turning off custom fonts and animations</span>
    </button>
  );
}
