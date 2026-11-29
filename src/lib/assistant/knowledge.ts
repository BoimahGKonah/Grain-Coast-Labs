import "server-only";
import { academyHero, conditions, tracks, waitlist } from "@/content/academy";
import { commitment, leadership, story, values } from "@/content/about";
import { company } from "@/content/company";
import { contactSide } from "@/content/contact";
import { inclusive, partnerships } from "@/content/home";
import { howWeWork } from "@/content/services";
import { divisions } from "@/data/divisions";
import { industries } from "@/data/industries";
import { contactInfo, mainNav } from "@/data/navigation";
import { projects } from "@/data/projects";
import { researchAreas } from "@/data/research-areas";
import { getAllInsights } from "@/lib/insights";

/**
 * Everything Ask Grain knows about the company, built from the same content
 * files as the website, so the two never disagree. Edit the content files,
 * not this one.
 *
 * The output must be deterministic (no dates, no random order): it is sent
 * as a cached prompt prefix, and any change invalidates the cache.
 */

/** "[hello@…]" style placeholders are not facts yet. */
const known = (value: string) =>
  value.trim().startsWith("[") ? "not published yet" : value;

const statusLabel: Record<string, string> = {
  concept: "Concept (an idea we have designed; not built or tested with users yet)",
  research: "Research direction (an open question we are investigating; no results yet)",
  live: "Live (delivered and in real use)",
};

function section(title: string, body: string) {
  return `## ${title}\n\n${body.trim()}\n`;
}

function buildKnowledge(): string {
  const parts: string[] = [];

  parts.push(
    section(
      "Company",
      [
        `Name: ${company.name}`,
        `Positioning: ${company.positioning}`,
        `Mission: ${company.mission}`,
        `Vision: ${company.vision}`,
        `What we believe: ${company.philosophy}`,
        `Based in: ${contactInfo.location}`,
        `Founder and CEO: ${known(story.founder.name)} (${story.founder.role}). ${story.founder.bio}`,
        `Name: ${story.name}`,
      ].join("\n"),
    ),
  );

  parts.push(section("Our story", story.paragraphs.join("\n\n")));

  parts.push(
    section(
      "Values",
      values.items.map((v) => `- ${v.name}: ${v.text}`).join("\n"),
    ),
  );

  parts.push(
    section(
      `${leadership.title} (leadership philosophy)`,
      leadership.paragraphs.join("\n\n"),
    ),
  );

  parts.push(
    section(commitment.title, commitment.items.map((c) => `- ${c}`).join("\n")),
  );

  parts.push(
    section(
      "Services: six divisions (page /services)",
      divisions
        .map(
          (d, i) =>
            `### ${i + 1}. ${d.name} (/services#${d.id})\n${d.summary}\n` +
            d.services.map((s) => `- ${s.name}: ${s.description}`).join("\n"),
        )
        .join("\n\n"),
    ),
  );

  parts.push(
    section(
      `${howWeWork.title}`,
      howWeWork.steps.map((s, i) => `${i + 1}. ${s.name}: ${s.text}`).join("\n"),
    ),
  );

  parts.push(
    section(
      "Industries we can help (page /industries). These are POTENTIAL solutions, not completed projects.",
      industries
        .map(
          (ind) =>
            `### ${ind.name} (/industries#${ind.id})\nChallenge: ${ind.problem}\nWhat we could build: ${ind.solutions.join("; ")}.`,
        )
        .join("\n\n"),
    ),
  );

  parts.push(
    section(
      `${inclusive.title}: inclusive by design`,
      [
        inclusive.intro,
        `Our engineering standard: "${inclusive.quote.text}"`,
        ...inclusive.features.map(
          (f) => `- ${f.title}: ${f.text}${"note" in f ? ` ${f.note}` : ""}`,
        ),
      ].join("\n"),
    ),
  );

  parts.push(
    section(
      "Projects (page /projects). There are NO live or client projects yet; everything below is internal.",
      projects
        .map(
          (p) =>
            `### ${p.title}\nStatus: ${statusLabel[p.status] ?? p.status}\n${p.summary}\nProblem: ${p.problem}\nApproach: ${p.approach}\nNext step: ${p.nextStep}\nTechnologies: ${p.stack.join(", ")}`,
        )
        .join("\n\n"),
    ),
  );

  parts.push(
    section(
      "Innovation lab research areas (page /innovation). All are research directions, not products.",
      researchAreas.map((r) => `- ${r.name}: ${r.text}`).join("\n"),
    ),
  );

  parts.push(
    section(
      "The Academy (page /academy). COMING SOON: nothing is running yet.",
      [
        academyHero.lead,
        "Planned tracks (all status: Planned):",
        ...tracks.items.map((t) => `- ${t.name}. For: ${t.audience}`),
        `${conditions.title}. ${conditions.intro}`,
        ...conditions.items.map((c) => `- ${c.name}: ${c.text}`),
        `${waitlist.datesAndFees} No dates or fees have been published yet.`,
        "To be notified, join the waitlist on /academy#waitlist (name, email, track, county).",
      ].join("\n"),
    ),
  );

  parts.push(
    section(
      "Who we partner with",
      partnerships.audiences.map((a) => `- ${a.name}: ${a.offer}`).join("\n"),
    ),
  );

  const insights = getAllInsights();
  parts.push(
    section(
      "Insights articles (page /insights)",
      insights
        .map(
          (a) =>
            `- ${a.title} (${a.topic}; ${a.status === "published" ? `published, /insights/${a.slug}` : "coming soon, not published yet"})`,
        )
        .join("\n"),
    ),
  );

  parts.push(
    section(
      "Contact (page /contact)",
      [
        "The best way to reach us is the contact form on /contact. It accepts projects, partnerships, investment, Academy/training, research collaboration and careers enquiries. Use /contact?type=partner for partnerships.",
        `Email: ${known(contactInfo.email)}`,
        `Phone / WhatsApp: ${known(contactInfo.phone)}. To chat on WhatsApp, use this link: [Chat on WhatsApp](${contactInfo.whatsapp})`,
        `Email link: [${contactInfo.email}](mailto:${contactInfo.email})`,
        `Location: ${contactInfo.location}`,
        `Hours: ${contactSide.hours}`,
        contactSide.slowConnection,
        "Newsletter: sign up at the bottom of any page.",
        "Privacy notice (what the forms and Ask Grain collect, and your rights): /privacy",
        "Accessibility statement (and how to report a problem): /accessibility",
      ].join("\n"),
    ),
  );

  parts.push(
    section(
      "Website pages",
      mainNav.map((l) => `- ${l.label}: ${l.href}`).join("\n"),
    ),
  );

  return `# Grain Coast Labs: knowledge base\n\n${parts.join("\n")}`;
}

/** Built once per server start (the content only changes on redeploy). */
export const knowledgeBase = buildKnowledge();
