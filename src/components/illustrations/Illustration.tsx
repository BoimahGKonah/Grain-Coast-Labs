import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Brand line illustrations used instead of photo placeholders until real
 * photos (of real people, taken with consent) exist. Each scene is drawn on a
 * 480×300 canvas, centred, so it fits any frame shape without cropping.
 *
 * Colours come from design tokens, so scenes work on paper and in ink bands:
 * ink lines (stroke-heading), plus teal, green and sand accent fills.
 * Decorative only: the text next to each scene carries the meaning.
 */

/* ── Building blocks ─────────────────────────────────────────────────── */

const Ground = ({ y = 244 }: { y?: number }) => <path d={`M30 ${y} H450`} />;

const Sun = ({ x = 404, y = 62, r = 22 }: { x?: number; y?: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} className="fill-amber-bg" />
);

/** A basic keypad phone, top-left at (x, y). `screen` draws inside the screen. */
function FeaturePhone({ x, y, screen }: { x: number; y: number; screen?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="62" height="112" rx="10" className="fill-surface" />
      <rect x="8" y="12" width="46" height="40" rx="3" className="fill-accent/15" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}${c}`} cx={17 + c * 14} cy={66 + r * 13} r="2.6" className="fill-heading stroke-none" />
        )),
      )}
      <g transform="translate(8 12)">{screen}</g>
    </g>
  );
}

/** A smartphone/tablet outline, top-left at (x, y). */
function Smartphone({ x, y, w = 70, h = 128, screen }: { x: number; y: number; w?: number; h?: number; screen?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="10" className="fill-surface" />
      <rect x="7" y="12" width={w - 14} height={h - 26} rx="3" className="fill-accent/10" />
      <path d={`M${w / 2 - 8} ${h - 7} h16`} />
      <g transform="translate(7 12)">{screen}</g>
    </g>
  );
}

/** Signal waves centred on (x, y). */
const Signal = ({ x, y }: { x: number; y: number }) => (
  <g className="stroke-accent">
    <path d={`M${x - 10} ${y - 10} a14 14 0 0 1 20 0`} />
    <path d={`M${x - 18} ${y - 18} a25 25 0 0 1 36 0`} />
    <path d={`M${x - 26} ${y - 26} a36 36 0 0 1 52 0`} />
  </g>
);

const Sprout = ({ x, y }: { x: number; y: number }) => (
  <g className="stroke-green">
    <path d={`M${x} ${y} v-20`} />
    <path d={`M${x} ${y - 9} q-10 -9 -17 -5`} />
    <path d={`M${x} ${y - 14} q10 -9 17 -5`} />
  </g>
);

const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 v-34" />
    <path d="M0 -26 L-20 -26 L0 -70 L20 -26 Z" className="fill-green/20" />
  </g>
);

const Box = ({ x, y, w = 26, h = 22, accent = "fill-green/20" }: { x: number; y: number; w?: number; h?: number; accent?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx="2" className={accent} />
);

const Bars = ({ x, y, heights }: { x: number; y: number; heights: number[] }) => (
  <g>
    {heights.map((h, i) => (
      <rect key={i} x={x + i * 12} y={y - h} width="7" height={h} rx="1" className="fill-accent/40" />
    ))}
  </g>
);

const Lines = ({ x, y, widths, gap = 9 }: { x: number; y: number; widths: number[]; gap?: number }) => (
  <g>
    {widths.map((w, i) => (
      <path key={i} d={`M${x} ${y + i * gap} h${w}`} />
    ))}
  </g>
);

const Pin = ({ x, y }: { x: number; y: number }) => (
  <g className="stroke-accent">
    <path d={`M${x} ${y} c-12 -14 -12 -32 0 -32 c12 0 12 18 0 32 Z`} className="fill-accent/20" />
    <circle cx={x} cy={y - 21} r="4" />
  </g>
);

const Check = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y} l5 5 l10 -11`} className="stroke-green" />
);

const Waves = ({ y }: { y: number }) => (
  <g className="stroke-accent">
    <path d={`M30 ${y} q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t20 0`} />
    <path d={`M30 ${y + 16} q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t20 0`} />
  </g>
);

const Satellite = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-25)`}>
    <rect x="-9" y="-9" width="18" height="18" rx="2" className="fill-surface" />
    <rect x="-44" y="-7" width="30" height="14" className="fill-accent/20" />
    <rect x="14" y="-7" width="30" height="14" className="fill-accent/20" />
    <path d="M0 9 v10" />
  </g>
);

const Laptop = ({ x, y, s = 1, screen }: { x: number; y: number; s?: number; screen?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="10" y="0" width="100" height="64" rx="4" className="fill-surface" />
    <rect x="17" y="7" width="86" height="50" rx="2" className="fill-accent/10" />
    <path d="M0 64 h120 l-8 10 h-104 Z" className="fill-surface" />
    <g transform="translate(17 7)">{screen}</g>
  </g>
);

const House = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 v-36 l26 -22 l26 22 v36" className="fill-surface" />
    <rect x="19" y="-20" width="14" height="20" />
  </g>
);

/* ── Scenes ──────────────────────────────────────────────────────────── */

const scenes: Record<string, ReactNode> = {
  agriculture: (
    <>
      <Sun />
      <path d="M40 200 Q240 168 440 200" className="stroke-green" />
      <path d="M30 222 Q240 190 450 222" className="stroke-green" />
      <Ground />
      {[220, 262, 304, 346, 388].map((x) => <Sprout key={x} x={x} y={190} />)}
      {[200, 245, 290, 335, 380, 425].map((x) => <Sprout key={x} x={x} y={214} />)}
      <FeaturePhone x={72} y={96} screen={<Bars x={6} y={34} heights={[10, 18, 26]} />} />
    </>
  ),
  healthcare: (
    <>
      <Ground />
      <path d="M244 244 V126 h176 v118" className="fill-surface" />
      <path d="M232 128 L332 84 L432 128" />
      <rect x="312" y="196" width="40" height="48" />
      <path d="M332 102 v20 M322 112 h20" className="stroke-accent" />
      <rect x="62" y="112" width="130" height="132" className="fill-surface" />
      <Lines x={62} y={156} widths={[130, 130]} gap={44} />
      <Box x={74} y={130} /> <Box x={106} y={130} accent="fill-accent/20" /> <Box x={138} y={130} />
      <Box x={74} y={174} accent="fill-amber-bg" /> <Box x={138} y={174} accent="fill-accent/20" />
      <Box x={106} y={218} /> <Box x={138} y={218} accent="fill-amber-bg" />
    </>
  ),
  education: (
    <>
      <rect x="96" y="44" width="288" height="112" className="fill-surface" />
      <Lines x={120} y={76} widths={[150, 110, 180]} gap={22} />
      <path d="M330 74 l18 18 M348 74 l-18 18" className="stroke-accent" />
      <Ground />
      <path d="M120 206 h96 M168 206 v38 M264 206 h96 M312 206 v38" />
      <Laptop x={124} y={170} s={0.75} />
      <Laptop x={268} y={170} s={0.75} />
    </>
  ),
  finance: (
    <>
      <Ground />
      <path d="M260 120 h170 l-12 26 h-146 Z" className="fill-accent/20" />
      <path d="M272 146 v98 M418 146 v98 M272 196 h146" />
      <Box x={290} y={174} w={22} accent="fill-amber-bg" /> <Box x={320} y={174} w={22} /> <Box x={350} y={174} w={22} accent="fill-amber-bg" />
      <Smartphone x={70} y={84} screen={<><path d="M14 30 h28 l-7 -7 M42 30 l-7 7" className="stroke-accent" /><path d="M42 64 h-28 l7 -7 M14 64 l7 7" className="stroke-green" /><circle cx="28" cy="94" r="8" className="fill-amber-bg" /></>} />
      <path d="M160 150 q40 -40 84 -10" strokeDasharray="4 7" className="stroke-accent" />
    </>
  ),
  government: (
    <>
      <Ground />
      <path d="M180 116 L280 70 L380 116 Z" className="fill-surface" />
      <path d="M184 116 h192 M184 244 v-8 h192 v8" />
      {[204, 244, 284, 324, 356].map((x) => <path key={x} d={`M${x} 124 v104`} />)}
      <rect x="66" y="110" width="82" height="108" rx="3" className="fill-surface" />
      <Lines x={80} y={132} widths={[54, 40, 54, 30]} gap={16} />
      <Check x={82} y={196} />
    </>
  ),
  transport: (
    <>
      <path d="M30 236 H450" />
      <path d="M60 210 C150 160 300 250 420 180" strokeDasharray="4 8" className="stroke-accent" />
      <Pin x={420} y={176} />
      <rect x="120" y="170" width="120" height="60" rx="3" className="fill-surface" />
      <path d="M240 186 h34 l20 22 v22 h-54 Z" className="fill-accent/15" />
      <circle cx="152" cy="236" r="12" className="fill-night" />
      <circle cx="270" cy="236" r="12" className="fill-night" />
    </>
  ),
  energy: (
    <>
      <Sun x={96} y={70} r={26} />
      <Ground />
      <path d="M150 210 l40 -60 h120 l-40 60 Z" className="fill-accent/15" />
      <path d="M170 180 h120 M210 150 l-20 60 M250 150 l-20 60" />
      <path d="M230 210 v34" />
      <path d="M380 244 V96 M352 110 h56 M360 130 h40" />
      <path d="M380 110 q-60 30 -116 44" strokeDasharray="4 7" />
      <path d="M380 190 a14 14 0 1 1 0.1 0" className="fill-amber-bg" />
    </>
  ),
  mining: (
    <>
      <path d="M30 244 L130 130 L200 196 L280 104 L450 244 Z" className="fill-surface" />
      <path d="M262 160 l18 -20 l18 20" className="stroke-accent" />
      <path d="M120 204 c-12 -16 -12 -28 0 -40 c12 12 12 24 0 40 Z" className="fill-accent/30" />
      <rect x="360" y="150" width="22" height="64" rx="6" className="fill-surface" />
      <path d="M360 186 h22" />
      <rect x="360" y="186" width="22" height="28" rx="0" className="fill-accent/20" />
      <Signal x={371} y={146} />
    </>
  ),
  tourism: (
    <>
      <Sun x={380} y={70} />
      <Waves y={214} />
      <path d="M30 244 H450" />
      <path d="M130 244 q8 -70 -6 -126" />
      <path d="M124 118 q-40 -6 -60 18 M124 118 q-30 -26 -64 -18 M124 118 q34 -26 66 -14 M124 118 q40 4 52 30" className="stroke-green" />
      <Pin x={300} y={170} />
    </>
  ),
  telecoms: (
    <>
      <Ground />
      <path d="M240 244 L264 92 L288 244 M248 196 h32 M254 150 h20" />
      <Signal x={264} y={82} />
      <House x={70} y={244} s={1} />
      <House x={360} y={244} s={0.9} />
      <FeaturePhone x={140} y={150} screen={<Signal x={23} y={32} />} />
    </>
  ),
  commerce: (
    <>
      <Ground />
      <path d="M90 110 h220 l-14 30 h-192 Z" className="fill-amber-bg" />
      <path d="M104 140 v104 M296 140 v104" />
      <Box x={124} y={210} w={36} h={34} /> <Box x={168} y={210} w={36} h={34} accent="fill-accent/20" /> <Box x={146} y={176} w={36} h={34} />
      <Smartphone x={340} y={110} w={64} h={116} screen={<><Lines x={8} y={16} widths={[34, 26, 34, 20]} gap={13} /><path d="M8 74 h34" className="stroke-green" /></>} />
    </>
  ),
  environment: (
    <>
      <Satellite x={392} y={62} />
      <path d="M392 82 l-40 60" strokeDasharray="4 7" className="stroke-accent" />
      <Tree x={70} y={222} /> <Tree x={110} y={222} s={1.2} /> <Tree x={152} y={222} /> <Tree x={190} y={222} s={0.9} />
      <path d="M30 222 H230 q30 0 50 22" />
      <Waves y={226} />
    </>
  ),
  smes: (
    <>
      <Ground />
      <House x={70} y={244} s={1.3} />
      <path d="M62 170 h84" className="stroke-amber" />
      <Smartphone x={262} y={84} screen={<><Bars x={8} y={84} heights={[20, 34, 26, 48]} /><path d="M8 26 h40" /></>} />
      <path d="M180 196 q34 -40 76 -54" strokeDasharray="4 7" className="stroke-accent" />
    </>
  ),
  ngos: (
    <>
      <Ground />
      <House x={300} y={244} s={0.9} /> <House x={366} y={244} s={0.8} />
      <rect x="70" y="86" width="96" height="130" rx="4" className="fill-surface" />
      <path d="M100 86 v-8 h36 v8" />
      <Check x={84} y={118} /> <Lines x={106} y={118} widths={[44]} />
      <Check x={84} y={146} /> <Lines x={106} y={146} widths={[36]} />
      <Check x={84} y={174} /> <Lines x={106} y={174} widths={[44]} />
      <Pin x={232} y={196} />
    </>
  ),
  "farm-advisory-ussd": (
    <>
      <Sun x={110} y={70} />
      <Ground />
      {[260, 300, 340, 380, 420].map((x) => <Sprout key={x} x={x} y={244} />)}
      <FeaturePhone
        x={140}
        y={96}
        screen={<text x="23" y="26" textAnchor="middle" className="fill-heading stroke-none font-mono text-[11px]">*123#</text>}
      />
      <Signal x={171} y={86} />
    </>
  ),
  "clinic-stockout-forecasting": (
    <>
      <path d="M60 244 H420 M60 244 V70" />
      <path d="M60 110 L140 128 L220 150 L300 196 L380 224" className="stroke-accent" />
      <path d="M300 196 L380 224" strokeDasharray="4 7" className="stroke-flag" />
      <path d="M60 210 H420" strokeDasharray="2 8" />
      <circle cx="380" cy="224" r="7" className="fill-amber-bg" />
      <Box x={90} y={160} w={30} h={26} /> <Box x={124} y={160} w={30} h={26} accent="fill-accent/20" /> <Box x={107} y={134} w={30} h={26} accent="fill-amber-bg" />
    </>
  ),
  "liberian-english-speech": (
    <>
      <path d="M90 60 h200 a14 14 0 0 1 14 14 v60 a14 14 0 0 1 -14 14 h-150 l-26 22 v-22 h-24 a14 14 0 0 1 -14 -14 v-60 a14 14 0 0 1 14 -14 Z" className="fill-surface" />
      <path
        d={`M100 104 ${[8, 22, 34, 18, 40, 26, 12, 30, 44, 20, 32, 14, 24, 8]
          .map((h, i) => `M${110 + i * 12} ${104 - h / 2} v${h}`)
          .join(" ")}`}
        className="stroke-accent"
      />
      <Smartphone x={330} y={96} w={62} h={116} />
      <rect x="350" y="128" width="22" height="34" rx="11" className="fill-accent/20" />
      <path d="M342 156 a19 19 0 0 0 38 0 M361 175 v12" />
    </>
  ),
  "sme-bookkeeping-mobile": (
    <>
      <Ground />
      <Smartphone x={92} y={76} w={84} h={150} screen={<><Lines x={8} y={16} widths={[54, 54, 54, 54, 54]} gap={18} /><Check x={8} y={110} /></>} />
      <path d="M250 244 v-12 h80 v12" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx="290" cy={226 - i * 12} rx="34" ry="8" className="fill-amber-bg" />
      ))}
      <Bars x={360} y={232} heights={[24, 40, 56]} />
    </>
  ),
  "coastal-erosion-mapping": (
    <>
      <Satellite x={400} y={60} />
      <rect x="60" y="90" width="300" height="160" className="fill-surface" />
      <path d="M60 130 h300 M60 170 h300 M60 210 h300 M120 90 v160 M180 90 v160 M240 90 v160 M300 90 v160" className="stroke-line" />
      <path d="M60 250 C120 210 170 220 210 180 S300 130 360 140" className="stroke-green" />
      <path d="M60 250 C120 226 170 236 220 200 S300 160 360 166" strokeDasharray="5 7" className="stroke-accent" />
      <path d="M400 80 l-40 40" strokeDasharray="4 7" className="stroke-accent" />
    </>
  ),
  academy: (
    <>
      <path d="M240 46 l7 16 h17 l-14 10 l5 17 l-15 -10 l-15 10 l5 -17 l-14 -10 h17 Z" className="fill-accent/30" />
      <Laptop x={70} y={110} s={0.95} screen={<text x="43" y="32" textAnchor="middle" className="fill-accent stroke-none font-mono text-[16px]">{"</>"}</text>} />
      <Laptop x={250} y={110} s={0.95} screen={<Lines x={10} y={14} widths={[50, 34, 60, 26]} gap={9} />} />
      <circle cx="137" cy="232" r="14" className="fill-surface" />
      <path d="M113 270 a24 24 0 0 1 48 0" />
      <circle cx="318" cy="232" r="14" className="fill-surface" />
      <path d="M294 270 a24 24 0 0 1 48 0" />
    </>
  ),
};

export function hasIllustration(name: string | undefined): boolean {
  return Boolean(name && name in scenes);
}

type IllustrationProps = {
  name: string;
  className?: string;
};

/** Draws the named scene (see `scenes`), or nothing if the name is unknown. */
export function Illustration({ name, className }: IllustrationProps) {
  const scene = scenes[name];
  if (!scene) return null;
  return (
    <svg
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
    >
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-heading"
      >
        {scene}
      </g>
    </svg>
  );
}

/**
 * The rendered scene for a name, or undefined if there is none, so
 * PhotoPlaceholder falls back to its striped box. Call this on the server
 * and pass the result down, so the drawings never ship as JavaScript.
 */
export function illustrationFor(name: string): ReactNode | undefined {
  return hasIllustration(name) ? <Illustration name={name} /> : undefined;
}

/** Every scene name (industry ids, project ids, "academy"), for the style guide. */
export const illustrationNames = Object.keys(scenes);
