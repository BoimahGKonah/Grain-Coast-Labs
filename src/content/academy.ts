/** Copy for the Academy page. Nothing here is running yet: all tracks are planned. */

export const academyHero = {
  eyebrow: "The Academy · Coming soon",
  title: "Learn to build the technology Liberia needs.",
  lead: "Practical, project-based training for the engineers, analysts and digital workers Liberia's economy needs. The first cohorts are being planned now.",
  cta: { label: "Join the waitlist", href: "#waitlist" },
};

export const tracks = {
  eyebrow: "Planned tracks",
  title: "Six ways in",
  items: [
    {
      icon: "chip",
      name: "AI & Machine Learning",
      audience: "Learners with some programming experience who want to build and deploy AI models responsibly.",
    },
    {
      icon: "code",
      name: "Full-Stack Web Development",
      audience: "Beginners and self-taught coders ready to build complete web applications, from interface to database.",
    },
    {
      icon: "phone",
      name: "Mobile Development",
      audience: "Developers who want to build apps that work offline and run well on low-cost phones.",
    },
    {
      icon: "bars",
      name: "Data Science & Analytics",
      audience: "Students, analysts and public servants who work with data and want to turn it into decisions.",
    },
    {
      icon: "access",
      name: "Digital Literacy",
      audience: "Anyone getting started with computers, smartphones and the internet, including staying safe online.",
    },
    {
      icon: "cap",
      name: "Professional & Corporate Training",
      audience: "Organisations that want to build their teams' skills in digital tools, data and AI.",
    },
  ],
} as const;

export const conditions = {
  eyebrow: "Built for real conditions",
  title: "Designed around how Liberians actually learn",
  intro: "How we plan to run the Academy:",
  items: [
    {
      name: "Offline lesson packs",
      text: "Course materials you download once and study without a connection, on a phone or a laptop.",
    },
    {
      name: "Hybrid format",
      text: "Online learning combined with in-person sessions, so you can join from anywhere and still learn alongside others.",
    },
    {
      name: "Mentorship from working engineers",
      text: "Guidance and code reviews from people who build software for a living.",
    },
    {
      name: "Partner-funded scholarships",
      text: "Scholarships funded by partners, focused on young women and learners outside Monrovia.",
    },
  ],
};

export const waitlist = {
  eyebrow: "Waitlist",
  title: "Be first to hear when cohorts open",
  text: "Join the waitlist and we'll contact you when applications open for your track. No spam, and you can leave the list at any time.",
  datesAndFees: "Cohort dates and fees will be announced to the waitlist first.",
  trackOptions: [
    "AI & Machine Learning",
    "Full-Stack Web Development",
    "Mobile Development",
    "Data Science & Analytics",
    "Digital Literacy",
    "Professional & Corporate Training",
    "Not sure yet",
  ],
  success: "Thanks, you're on the waitlist. We'll be in touch when applications open.",
};
