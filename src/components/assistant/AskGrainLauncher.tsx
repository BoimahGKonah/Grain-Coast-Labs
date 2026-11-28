"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { starPoints } from "@/lib/star";

// The chat window's code is downloaded only the first time it is opened,
// so visitors who never use it pay nothing in data.
const AskGrainPanel = dynamic(
  () => import("./AskGrainPanel").then((m) => m.AskGrainPanel),
  { ssr: false },
);

const STAR = starPoints(12, 12.9, 9);

/** Floating "Ask Grain" button, bottom right on every page. */
export function AskGrainLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <>
      {loaded ? <AskGrainPanel open={open} onClose={close} /> : null}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="ask-grain-panel"
        onClick={() => {
          setLoaded(true);
          setOpen((v) => !v);
        }}
        className={`theme-ink fixed right-4 bottom-4 z-[55] inline-flex min-h-12 items-center gap-2 rounded-control border border-line-strong bg-night py-1.5 pr-4 pl-1.5 font-medium text-heading shadow-lg transition-colors hover:border-accent ${
          open ? "hidden" : ""
        }`}
      >
        <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-[1px] border border-line-strong text-accent">
          <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
            <polygon points={STAR} fill="currentColor" />
          </svg>
        </span>
        Ask Grain
      </button>
    </>
  );
}
