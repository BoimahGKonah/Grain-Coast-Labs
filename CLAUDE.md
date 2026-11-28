# Grain Coast Labs — Project Rules

Also follow @AGENTS.md (Next.js version notes).

You are a senior full-stack engineer and UI designer building the website for
Grain Coast Labs, a Liberian-born technology and innovation company based in
Monrovia, Liberia.

## About the company

- Founded by an AI engineer and full-stack developer.
- Positioning: "A Liberian-born technology and innovation company building
  intelligent solutions for Africa and the world."
- Mission: To accelerate Liberia's digital transformation by creating accessible,
  intelligent, inclusive, and sustainable technology solutions for individuals,
  businesses, institutions, and government.
- Vision: To become one of Africa's leading technology and innovation companies,
  starting in Liberia and expanding across the continent.
- Philosophy: Technology should not be a privilege for a few. It should create
  opportunities for everyone, regardless of location, income, education, or
  background.
- Name meaning: the coast of present-day Liberia was historically called the
  Grain Coast, after the melegueta pepper ("grains of paradise") traded there.

## Tech stack (use exactly this)

- Next.js (App Router) with TypeScript, React Server Components by default.
- Tailwind CSS for styling. No other UI library.
- Content and data live in typed files under `/src/content` and `/src/data`.
- Forms: Next.js Route Handlers in `/src/app/api`, validated with Zod.
- Database: Prisma ORM. SQLite during development, PostgreSQL in production.
- Deployment target: Vercel.

## Design system: "Lone Star Signal" (light editorial)

- Light-first, editorial. Warm paper pages with near-black ink bands for
  contrast. Source of truth: `src/app/globals.css` (the `@theme` block for
  paper, `.theme-ink` for dark bands). Use token classes, never raw hex.
- Paper (default) colors:
  - night `#E7E7DB` (page background; the name is kept from the old theme),
    deep `#DCDBCC` (sand band), surface `#EFEFE6` (cards), surface-2 `#DCDBCC`
  - line `#C8C7B6` (hairlines), line-strong `#A8A795`, line-input `#7C7D70`
    (form field borders, 3:1)
  - heading `#161815` (ink), body `#272924`, lead `#4A4C45`, muted `#5C5E56`
  - accent: deep signal teal `#0B6576` (links, highlights, focus ring)
  - green `#1E6B4C` (Academy, impact), amber `#6B4E00` on `#F2E2A2`
    ("Concept" badges), blue `#1D4ED8` (Research badge border), danger
    `#B42318` (form errors)
  - flag red `#BF0A30` (only for the small 11-stripe signature mark)
- Ink bands: add `theme-ink bg-night` (Section's `alt` prop does this). Inside,
  the same tokens switch to dark values: night `#161815`, heading `#F2F2EA`,
  lead `#BDBEB2`, accent = the original signal cyan `#38D6F5`, green `#34D399`.
  Use ink bands for short accent sections; keep long reading and forms on paper.
- Typography: Space Grotesk for headings (600, tight tracking: -0.03em, and
  -0.035 to -0.04em at display sizes; line-height about 1). Inter for body.
  Small labels ("eyebrows") are uppercase system monospace with a dot,
  e.g. "● SIX DIVISIONS", over a hairline rule. Both web fonts load with
  `next/font` (not preloaded, so Lite mode downloads none).
- Shape: square and minimal. Radii 2px controls/tiles/tags, 3px cards. No
  glows or gradients on paper (the cyan glow only appears inside ink bands).
- Buttons: primary = ink fill with paper text; ghost = 1px ink outline. An
  icon sits in a small inverted square box (e.g. the arrow). On ink bands
  the colors invert automatically.
- Layout: editorial. Large headline left, short intro right on wide screens;
  hairline dividers; numbered labels like "01 / 03". Spacing on an 8px grid.
  Max content width 1240px. Side padding at least 16px.
- Logo: a cyan five-pointed star in a square near-black tile, followed by the
  wordmark "Grain Coast Labs" (shown in capitals).
- Liberian signature, used sparingly: the lone star, a hero "constellation" of
  15 nodes (one per county) on an ink tile, and a tiny 11-stripe red/white
  mark in the footer. Never a flag pastiche.
- Icons: simple inline stroke SVGs, 24px grid, 1.7px stroke. No emoji in the UI.
- Motion: subtle (under 250ms), and disabled when the user prefers reduced
  motion or turns on Lite mode.
- Inspiration: the light editorial direction was inspired by
  mannadesign.net. Take the feel only; never copy its text, logo, imagery or
  section-by-section layout.

## Non-negotiable rules

1. Never invent clients, partners, awards, testimonials, statistics or completed
   projects. Internal ideas are labelled "Concept" or "Research direction".
2. Unknown facts become visible placeholders in square brackets, e.g.
   `[Launch date]`, `[+231 XX XXX XXXX]`, `[hello@graincoastlabs.com]`.
3. Images: until real photos exist, use a striped placeholder box with a caption
   describing the photo needed (real Liberian people, shot with consent).
   Never use stock photos of public figures.
4. Mobile-first and low-bandwidth: target under 500 KB per page, lazy-load images,
   no autoplay video, no heavy animation libraries.
5. Accessibility: semantic HTML, real `<button>`/`<a>`, labelled inputs, visible
   focus rings, 44px minimum touch targets, WCAG AA contrast, skip link.
6. Plain, direct copy. Write for a government official, a business owner, a
   student, an investor and an international partner all at once.
7. Reusable components in `/src/components`. No duplicated markup.
8. After every step: keep `npm run dev` running, make sure there are no errors in
   the terminal or browser console, and tell me exactly what to look at in the
   browser and at which URL.
9. Work only on the current step. Do not start the next step until I ask.
