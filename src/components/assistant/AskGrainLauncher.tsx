"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { starPoints } from "@/lib/star";

// The chat window's code is downloaded only the first time it is opened,
// so visitors who never use it pay nothing in data.
const AskGrainPanel = dynamic(
  () => import("./AskGrainPanel").then((m) => m.AskGrainPanel),
  { ssr: false },
);

const STAR = starPoints(12, 12.9, 9);

/** Seconds after arrival before the welcome message appears. */
const GREETING_DELAY_MS = 4000;
/** Shown once per visit (browser tab session), so it never nags. */
const GREETED_KEY = "gcl-ask-greeted";

function alreadyGreeted() {
  try {
    return sessionStorage.getItem(GREETED_KEY) === "1";
  } catch {
    return false;
  }
}

function markGreeted() {
  try {
    sessionStorage.setItem(GREETED_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the greeting then shows once per page load.
  }
}

type AskGrainLauncherProps = {
  /** False until Ask Grain's AI is set up (see src/lib/assistant/client.ts).
   *  Then the welcome points to Services and Contact, and there is no chat. */
  aiEnabled: boolean;
};

/** Floating "Ask Grain" button, bottom right on every page, with a one-time welcome. */
export function AskGrainLauncher({ aiEnabled }: AskGrainLauncherProps) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Welcome the visitor a few seconds after they arrive, once per visit.
  // Plain text only: no AI call is made until they actually ask something.
  useEffect(() => {
    if (alreadyGreeted()) return;
    const timer = window.setTimeout(() => {
      markGreeted();
      setGreeting(true);
    }, GREETING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function openChat() {
    setGreeting(false);
    markGreeted();
    setLoaded(true);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  function dismissGreeting() {
    setGreeting(false);
    buttonRef.current?.focus();
  }

  const primaryButton =
    "inline-flex min-h-11 items-center rounded-control bg-heading px-4 text-sm font-semibold text-night hover:bg-body";
  const ghostButton =
    "inline-flex min-h-11 items-center rounded-control border border-heading px-4 text-sm font-semibold text-heading hover:bg-deep";

  return (
    <>
      {aiEnabled && loaded ? (
        <AskGrainPanel open={open} onClose={close} />
      ) : null}

      {greeting && !open ? (
        <div
          role="status"
          aria-label={
            aiEnabled ? "Welcome message from Ask Grain" : "Welcome message"
          }
          onKeyDown={(e) => {
            if (e.key === "Escape") dismissGreeting();
          }}
          className="ask-grain-greeting fixed right-4 bottom-[8.5rem] z-[55] w-[min(320px,calc(100vw-2rem))] rounded-card border border-line-strong bg-surface shadow-lg"
        >
          <div className="flex items-start justify-between gap-2 py-2 pr-1 pl-4">
            <p className="pt-2.5 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
              <span aria-hidden="true" className="text-accent">
                ●{" "}
              </span>
              {aiEnabled ? "Ask Grain" : "Welcome"}
            </p>
            <button
              type="button"
              onClick={dismissGreeting}
              aria-label="Dismiss welcome message"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-control text-muted hover:text-heading"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          {aiEnabled ? (
            <>
              <p className="px-4 text-[15px] leading-relaxed text-body">
                Welcome to Grain Coast Labs. I&apos;m Ask Grain, our AI
                assistant. Ask me about our services, the industries we work in,
                the Academy, or how to work with us.
              </p>
              <div className="flex flex-wrap gap-2 px-4 pt-3 pb-4">
                <button
                  type="button"
                  onClick={openChat}
                  className={primaryButton}
                >
                  Ask a question
                </button>
                <button
                  type="button"
                  onClick={dismissGreeting}
                  className={ghostButton}
                >
                  Not now
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="px-4 text-[15px] leading-relaxed text-body">
                Welcome to Grain Coast Labs. We build AI, software and data
                solutions for Liberia and Africa. See what we do, or tell us
                about your project.
              </p>
              <div className="flex flex-wrap gap-2 px-4 pt-3 pb-4">
                <Link
                  href="/services"
                  onClick={() => setGreeting(false)}
                  className={primaryButton}
                >
                  Our services
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setGreeting(false)}
                  className={ghostButton}
                >
                  Contact us
                </Link>
              </div>
            </>
          )}
        </div>
      ) : null}

      {aiEnabled ? (
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="ask-grain-panel"
          onClick={() => {
            if (open) {
              setOpen(false);
            } else {
              openChat();
            }
          }}
          className={`theme-ink fixed right-4 bottom-4 z-[55] inline-flex min-h-12 items-center gap-2 rounded-control border border-line-strong bg-night py-1.5 pr-4 pl-1.5 font-medium text-heading shadow-lg transition-colors hover:border-accent ${
            open ? "hidden" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-9 items-center justify-center rounded-[1px] border border-line-strong text-accent"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
              <polygon points={STAR} fill="currentColor" />
            </svg>
          </span>
          Ask Grain
        </button>
      ) : null}
    </>
  );
}
