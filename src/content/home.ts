/** Homepage copy. */

export const hero = {
  badge: "Liberian-born · Building for Africa and the world",
  title: {
    lines: ["Engineering Intelligence.", "Building Solutions."],
    highlight: "Transforming Liberia.",
  },
  intro:
    "We leverage Artificial Intelligence, software engineering, and emerging technologies to solve real-world challenges, empower industries, and accelerate digital transformation across Liberia and Africa.",
  primaryCta: { label: "Explore Our Solutions", href: "/services" },
  secondaryCta: { label: "Partner With Us", href: "/contact?type=partner" },
  points: [
    "AI & Machine Learning",
    "Full-stack software",
    "Data & analytics",
    "Skills & training",
  ],
  constellationLabel:
    "A white lone star at the center of three orbits, circled by 15 connected nodes, one for each of Liberia's counties.",
  principles: [
    { title: "2G-first", text: "Pages and apps sized for costly data" },
    { title: "SMS · USSD", text: "Reaches feature phones, not only smartphones" },
    { title: "Offline-first", text: "Keeps working when power or signal drops" },
  ],
};

export const inclusive = {
  eyebrow: "Inclusive by design",
  title: "Technology That Creates Opportunities",
  intro:
    "We design for Liberia as it is today: intermittent power, expensive data, feature phones alongside smartphones, and many languages spoken at home. Building for those realities is how technology reaches everyone.",
  quote: {
    text: "If it only works in Monrovia on fast Wi-Fi, it isn't finished.",
    source: "Our engineering standard",
  },
  features: [
    {
      icon: "signal",
      title: "Low-bandwidth first",
      text: "Pages and apps built to load quickly on slow networks and use as little data as possible.",
    },
    {
      icon: "phone",
      title: "SMS, USSD & offline",
      text: "Services that reach feature phones and keep working when the signal drops, then sync later.",
    },
    {
      icon: "access",
      title: "Accessible to all",
      text: "Plain language, large touch targets and screen-reader support, built to WCAG AA standards.",
    },
    {
      icon: "language",
      title: "Local languages",
      text: "Interfaces and voice tools in the languages people speak at home.",
      note: "Roadmap: Liberian English, Kpelle, Bassa and more.",
    },
  ],
} as const;

export const exploring = {
  eyebrow: "Innovation lab",
  title: "What we're exploring",
  note: "These are internal concepts and research directions, not client work. Delivered projects will appear here with each client's permission.",
  cta: { label: "See all projects", href: "/projects" },
};

export const academyTeaser = {
  eyebrow: "The Academy · Coming soon",
  title: "Liberia's next generation of builders starts here.",
  intro:
    "Practical, project-based training in the skills Liberia's digital economy needs. Join the waitlist to hear first when cohorts open.",
  tracks: [
    { icon: "chip", name: "AI & Machine Learning" },
    { icon: "code", name: "Full-Stack Development" },
    { icon: "bars", name: "Data Science" },
    { icon: "phone", name: "Digital Skills" },
  ],
  primaryCta: { label: "Join the waitlist", href: "/academy#waitlist" },
  secondaryCta: { label: "Sponsor a cohort", href: "/contact?type=partner" },
  photo: "Young Liberians coding together on laptops, shot with consent.",
} as const;

export const partnerships = {
  eyebrow: "Partnerships",
  title: "Build Liberia's digital future with us.",
  audiences: [
    {
      name: "Government & public institutions",
      offer: "Digital public services, secure records and data systems, designed with your teams and built to last.",
    },
    {
      name: "Businesses & enterprises",
      offer: "Custom software, automation and analytics that cut costs and help you serve more customers.",
    },
    {
      name: "NGOs & development agencies",
      offer: "Field data tools, monitoring dashboards and digital programmes that work in hard-to-reach communities.",
    },
    {
      name: "Universities & researchers",
      offer: "Joint research, student projects and real Liberian problems worth studying together.",
    },
    {
      name: "Investors",
      offer: "An early partnership with a Liberian technology company building for the country's growing digital economy.",
    },
    {
      name: "International tech organizations",
      offer: "A local partner that knows the context, for pilots, localisation and delivery in Liberia.",
    },
  ],
  cta: {
    title: "Have a challenge worth solving? Let's talk.",
    label: "Partner With Us",
    href: "/contact?type=partner",
  },
};
