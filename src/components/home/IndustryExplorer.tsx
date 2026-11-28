"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckList } from "@/components/ui/CheckList";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Pill } from "@/components/ui/Pill";
import type { Industry } from "@/data/industries";

const noopSubscribe = () => () => {};

/** false on the server and in the first client render, true once hydrated. */
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

type IndustryExplorerProps = {
  industries: Industry[];
  /** Illustrations by industry id, rendered on the server (no drawing code ships to the browser). */
  art?: Record<string, ReactNode>;
};

/**
 * Sector pills + detail panel. Before JavaScript loads (or without it), the
 * pills are plain links to /industries#<id> and the panel shows the first
 * sector. Once hydrated, the pills become toggle buttons: arrow keys move
 * between them (one tab stop for the group), Enter or Space selects.
 */
export function IndustryExplorer({ industries, art = {} }: IndustryExplorerProps) {
  const hydrated = useHydrated();
  const [selected, setSelected] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = industries[selected];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = industries.length - 1;
    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
    }
    if (next === null) return;
    event.preventDefault();
    setFocusIndex(next);
    pillRefs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-8">
      <p id="industry-hint" className="sr-only">
        Use the arrow keys to move between sectors, then press Enter to show one.
      </p>
      <ul
        aria-label="Choose a sector"
        aria-describedby={hydrated ? "industry-hint" : undefined}
        className="flex flex-wrap gap-2"
      >
        {industries.map((industry, i) => (
          <li key={industry.id}>
            {hydrated ? (
              <Pill
                ref={(el) => {
                  pillRefs.current[i] = el;
                }}
                pressed={i === selected}
                aria-controls="industry-panel"
                tabIndex={i === focusIndex ? 0 : -1}
                onClick={() => {
                  setSelected(i);
                  setFocusIndex(i);
                }}
                onFocus={() => setFocusIndex(i)}
                onKeyDown={(event) => handleKeyDown(event, i)}
              >
                {industry.shortName}
              </Pill>
            ) : (
              <Pill href={`/industries#${industry.id}`} pressed={i === 0}>
                {industry.shortName}
              </Pill>
            )}
          </li>
        ))}
      </ul>

      {/* Announces the change to screen-reader users */}
      <p aria-live="polite" className="sr-only">
        {hydrated ? `Showing ${current.name}` : ""}
      </p>

      <div id="industry-panel">
        <Card
          key={current.id}
          className="grid animate-fade-in gap-8 motion-reduce:animate-none md:grid-cols-[1fr_1.2fr] md:items-start"
        >
          <PhotoPlaceholder caption={current.photo} illustration={art[current.id]} />

          <div className="flex flex-col gap-6">
            <h3 className="text-2xl text-pretty">{current.name}</h3>

            <div className="flex flex-col gap-2">
              <Eyebrow as="h4">The challenge</Eyebrow>
              <p className="text-lg text-lead">{current.problem}</p>
            </div>

            <div className="flex flex-col gap-3">
              <Eyebrow as="h4" tone="green">
                What we can build
              </Eyebrow>
              <CheckList items={current.solutions} />
            </div>

            <div>
              <Button
                href={`/contact?sector=${current.id}`}
                variant="ghost"
                size="sm"
                icon="arrow"
              >
                Discuss a project in this sector
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
