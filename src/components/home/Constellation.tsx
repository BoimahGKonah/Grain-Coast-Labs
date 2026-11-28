import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { polar, starPoints } from "@/lib/star";

const C = 260; // center of the 520 × 520 viewBox
const ORBITS = { inner: 118, middle: 170, outer: 232 };

// 15 nodes, one per Liberian county: 9 on the middle orbit, 6 on the outer.
const middleNodes = Array.from({ length: 9 }, (_, i) =>
  polar(C, C, ORBITS.middle, -70 + i * 40),
);
const outerNodes = Array.from({ length: 6 }, (_, i) =>
  polar(C, C, ORBITS.outer, -60 + i * 60),
);

type Point = { x: number; y: number };
type Link = [Point, Point];

// Faint links between neighbours: around each ring, plus each outer node to
// the closest middle node.
const links: Link[] = [
  ...middleNodes.map((p, i): Link => [p, middleNodes[(i + 1) % middleNodes.length]]),
  ...outerNodes.map((p, i): Link => [p, outerNodes[(i + 1) % outerNodes.length]]),
  ...outerNodes.map((p): Link => {
    const nearest = middleNodes.reduce((best, q) =>
      Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(best.x - p.x, best.y - p.y) ? q : best,
    );
    return [p, nearest];
  }),
];

const STAR = starPoints(C, C, 96);

// Rotate/scale around the SVG center, not the element's own box.
const aroundCenter: CSSProperties = {
  transformBox: "view-box",
  transformOrigin: `${C}px ${C}px`,
};

type ConstellationProps = {
  label: string;
  className?: string;
};

/**
 * The hero "constellation": the lone star with 15 county nodes orbiting it.
 * The orbit turns once every ~120s and pulses ripple from the star; both
 * are switched off when the visitor prefers reduced motion.
 */
export function Constellation({ label, className }: ConstellationProps) {
  return (
    <svg
      viewBox="0 0 520 520"
      role="img"
      aria-label={label}
      className={cn("h-auto w-full overflow-visible", className)}
    >
      {/* Ripples from the star (hidden entirely for reduced motion) */}
      <g className="motion-reduce:hidden" fill="none" strokeWidth="1.5">
        {[0, -2, -4].map((delay) => (
          <circle
            key={delay}
            cx={C}
            cy={C}
            r={96}
            className="animate-ripple stroke-accent opacity-0"
            style={{ ...aroundCenter, animationDelay: `${delay}s` }}
          />
        ))}
      </g>

      {/* Orbits, links and nodes: the slowly turning group */}
      <g className="animate-orbit motion-reduce:animate-none" style={aroundCenter}>
        <g fill="none" strokeWidth="1" className="stroke-line-strong">
          <circle cx={C} cy={C} r={ORBITS.inner} />
          <circle cx={C} cy={C} r={ORBITS.middle} />
          <circle cx={C} cy={C} r={ORBITS.outer} strokeDasharray="4 7" />
        </g>

        <g strokeWidth="1" className="stroke-accent/25">
          {links.map(([a, b], i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          ))}
        </g>

        <g strokeWidth="2" className="fill-surface stroke-accent">
          {middleNodes.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={8} />
          ))}
        </g>

        <g className="fill-green">
          {outerNodes.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={5} />
          ))}
        </g>
      </g>

      {/* The lone star stays still at the center */}
      <polygon points={STAR} className="fill-heading" />
    </svg>
  );
}
