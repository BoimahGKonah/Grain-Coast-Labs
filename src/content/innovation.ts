/** Copy for the Innovation and Projects pages. */

export const innovationHero = {
  eyebrow: "Innovation lab",
  title: "Research that starts with Liberian problems.",
  lead: "Our lab explores the technologies Liberia will need next, and tests them in local conditions before anyone is asked to depend on them.",
};

export const researchIntro = {
  eyebrow: "Research areas",
  title: "Where we are looking",
  note: "These are research directions: open questions we are investigating, not finished products.",
};

export const labProcess = {
  eyebrow: "How the lab works",
  title: "From question to scale",
  steps: [
    {
      name: "Question",
      text: "Start with a real problem raised by communities, partners or our own fieldwork, and define what success would look like.",
    },
    {
      name: "Experiment",
      text: "Run small, low-cost tests with local data and users to learn quickly what works and what does not.",
    },
    {
      name: "Prototype",
      text: "Build a working version and pilot it with real users in real conditions, including outside Monrovia.",
    },
    {
      name: "Scale",
      text: "Turn what works into a reliable product or service, with partners who can carry it further.",
    },
  ],
};

export const innovationCta = {
  title: "Researcher, university or funder? Let's explore a collaboration.",
  label: "Explore a collaboration",
  href: "/contact",
};

export const projectsHero = {
  eyebrow: "Projects",
  title: "What we're building, labelled honestly.",
  lead: "Every project here carries a status, so you always know what is an idea, what is research and what is in real use.",
};

export const statusKey = [
  {
    status: "concept",
    text: "An idea we have designed and believe in, but have not yet built or tested with users.",
  },
  {
    status: "research",
    text: "An open question we are actively investigating. Results are not guaranteed.",
  },
  {
    status: "live",
    text: "Delivered and in real use, shown with the client's permission. None yet.",
  },
] as const;
