/**
 * Design-system colors, listed for the /styleguide page.
 * The source of truth is src/app/globals.css (the @theme block for light
 * paper, and .theme-ink for near-black bands); keep these hex values in sync.
 */
export type ColorToken = {
  name: string;
  hex: string;
  /** Tailwind class that paints the swatch. */
  swatch: string;
  usage: string;
};

export type ColorGroup = {
  title: string;
  /** Render inside a .theme-ink panel, so swatches show the dark-band values. */
  ink?: boolean;
  colors: ColorToken[];
};

export const colorGroups: ColorGroup[] = [
  {
    title: "Paper (default)",
    colors: [
      { name: "night", hex: "#E7E7DB", swatch: "bg-night", usage: "Page background (warm paper)" },
      { name: "deep", hex: "#DCDBCC", swatch: "bg-deep", usage: "Sand band, quiet panels" },
      { name: "surface", hex: "#EFEFE6", swatch: "bg-surface", usage: "Cards" },
      { name: "surface-2", hex: "#DCDBCC", swatch: "bg-surface-2", usage: "Icon tiles, stripes" },
    ],
  },
  {
    title: "Lines",
    colors: [
      { name: "line", hex: "#C8C7B6", swatch: "bg-line", usage: "Hairlines and dividers" },
      { name: "line-strong", hex: "#A8A795", swatch: "bg-line-strong", usage: "Emphasised borders" },
      { name: "line-input", hex: "#7C7D70", swatch: "bg-line-input", usage: "Form field borders (3:1)" },
    ],
  },
  {
    title: "Text",
    colors: [
      { name: "heading", hex: "#161815", swatch: "bg-heading", usage: "Headings, black buttons" },
      { name: "body", hex: "#272924", swatch: "bg-body", usage: "Body text" },
      { name: "lead", hex: "#4A4C45", swatch: "bg-lead", usage: "Intro paragraphs" },
      { name: "muted", hex: "#5C5E56", swatch: "bg-muted", usage: "Captions, labels" },
    ],
  },
  {
    title: "Accents",
    colors: [
      { name: "accent", hex: "#0B6576", swatch: "bg-accent", usage: "Deep signal teal: links, highlights" },
      { name: "accent-ink", hex: "#F2F2EA", swatch: "bg-accent-ink", usage: "Text on the accent" },
      { name: "blue", hex: "#1D4ED8", swatch: "bg-blue", usage: "Research badge border" },
      { name: "green", hex: "#1E6B4C", swatch: "bg-green", usage: "Growth: Academy, impact" },
      { name: "amber", hex: "#6B4E00", swatch: "bg-amber", usage: "Concept badge text" },
      { name: "amber-bg", hex: "#F2E2A2", swatch: "bg-amber-bg", usage: "Concept badge background" },
      { name: "danger", hex: "#B42318", swatch: "bg-danger", usage: "Form error messages" },
      { name: "flag", hex: "#BF0A30", swatch: "bg-flag", usage: "11-stripe mark only" },
    ],
  },
  {
    title: "Ink bands (.theme-ink)",
    ink: true,
    colors: [
      { name: "night", hex: "#161815", swatch: "bg-night", usage: "Band background" },
      { name: "surface", hex: "#20221E", swatch: "bg-surface", usage: "Cards in bands" },
      { name: "heading", hex: "#F2F2EA", swatch: "bg-heading", usage: "Headings, light buttons" },
      { name: "lead", hex: "#BDBEB2", swatch: "bg-lead", usage: "Intro paragraphs" },
      { name: "accent", hex: "#38D6F5", swatch: "bg-accent", usage: "Signal cyan" },
      { name: "green", hex: "#34D399", swatch: "bg-green", usage: "Growth" },
    ],
  },
];

export const radii = [
  { name: "control", value: "2px", className: "rounded-control", usage: "Buttons, inputs" },
  { name: "tile", value: "2px", className: "rounded-tile", usage: "Small cards, icon tiles" },
  { name: "card", value: "3px", className: "rounded-card", usage: "Cards" },
  { name: "pill", value: "2px", className: "rounded-pill", usage: "Tags, badges" },
];
