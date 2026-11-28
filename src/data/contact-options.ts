/** "I'm reaching out about" options for the contact form. */
export const contactTypes = [
  { value: "project", label: "A project or service" },
  { value: "partnership", label: "A partnership" },
  { value: "investment", label: "Investment" },
  { value: "academy", label: "The Academy / training" },
  { value: "research", label: "Research collaboration" },
  { value: "careers", label: "Careers" },
  { value: "other", label: "Something else" },
] as const;

export type ContactType = (typeof contactTypes)[number]["value"];

/** URL ?type= values that map onto a contact type (e.g. ?type=partner). */
export const contactTypeAliases: Record<string, ContactType> = {
  partner: "partnership",
};

/** URL ?sector= shorthands that map onto an industry id (e.g. ?sector=health). */
export const sectorAliases: Record<string, string> = {
  health: "healthcare",
};
