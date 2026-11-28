import type { Status } from "@/components/ui/StatusBadge";

/**
 * What we're building, labelled honestly.
 *
 * Every entry below is an internal concept or research direction, NOT client
 * work. There are no "live" projects yet.
 *
 * HOW TO ADD A LIVE PROJECT LATER
 * 1. Only when it is delivered and in real use by real people.
 * 2. Get the client's or partner's written permission to name them and
 *    describe the work. Without it, describe the project without naming them.
 * 3. Add an entry with status: "live", and describe what it actually does
 *    today in `approach`. Put any results you can evidence in `nextStep`
 *    (or add a field); never estimate or round up impact.
 * 4. Use a real photo taken with consent, not a stock image.
 */
export type Project = {
  id: string;
  title: string;
  status: Extract<Status, "concept" | "research" | "live">;
  /** One sentence for cards. */
  summary: string;
  /** Caption for the photo placeholder: the photo we need. */
  photo: string;
  problem: string;
  approach: string;
  nextStep: string;
  /** Technologies involved. */
  stack: string[];
  /** Shown in "What we're exploring" on the homepage. */
  showOnHome?: boolean;
};

export const projects: Project[] = [
  {
    id: "farm-advisory-ussd",
    title: "Farm advisory over USSD",
    status: "concept",
    summary:
      "Crop, weather and market-price tips that any phone can reach by dialling a short code.",
    photo: "A farmer dialling a USSD code on a basic phone in the field.",
    problem:
      "Many farmers have basic phones and patchy data, so apps and websites do not reach them, and useful advice arrives late or not at all.",
    approach:
      "A USSD and SMS service, reached by dialling a short code, offering crop calendars, weather alerts and market prices in plain language, with voice options planned.",
    nextStep:
      "Interview farmers and cooperatives in two counties to confirm which information they need, and when.",
    stack: ["USSD", "SMS gateway", "Next.js admin", "PostgreSQL"],
    showOnHome: true,
  },
  {
    id: "clinic-stockout-forecasting",
    title: "Clinic stock-out forecasting",
    status: "concept",
    summary:
      "Predicting when clinics will run short of essential medicines, so supplies arrive in time.",
    photo: "A pharmacy shelf at a county clinic, with a health worker checking stock.",
    problem:
      "Clinics often discover they have run out of essential medicines only when patients arrive, because stock records are kept on paper.",
    approach:
      "Simple digital stock records that work offline, combined with a forecasting model that warns county health teams before supplies run low.",
    nextStep:
      "Review existing stock registers with health workers to understand what data is already collected, and how.",
    stack: ["Offline-first web app", "Time-series forecasting", "Python", "SMS alerts"],
    showOnHome: true,
  },
  {
    id: "liberian-english-speech",
    title: "Liberian English speech recognition",
    status: "research",
    summary:
      "Exploring speech recognition that understands Liberian English, for voice services and accessibility.",
    photo: "A person recording a voice message on a phone, close-up.",
    problem:
      "Speech technology is trained mostly on other accents, so it struggles with Liberian English and is not available in local languages.",
    approach:
      "Investigate collecting consented, community-sourced voice recordings and adapting open speech models to Liberian English first.",
    nextStep:
      "Design a consent-first recording process and measure how well current open models handle Liberian English.",
    stack: ["Speech recognition", "Open-source models", "Python", "Consent tooling"],
    showOnHome: true,
  },
  {
    id: "sme-bookkeeping-mobile",
    title: "SME bookkeeping on mobile",
    status: "concept",
    summary:
      "A simple phone app for small businesses to record sales, expenses and stock, even offline.",
    photo: "A shopkeeper recording a sale on a phone at a market stall.",
    problem:
      "Many small businesses record sales in notebooks or not at all, which makes it hard to track profit or qualify for credit.",
    approach:
      "A lightweight phone app that records sales, expenses and stock offline, syncs when a connection returns, and imports mobile money records.",
    nextStep:
      "Test paper prototypes with market traders and shop owners in Monrovia to find the simplest workable flow.",
    stack: ["Progressive web app", "Offline sync", "Mobile money APIs"],
    showOnHome: true,
  },
  {
    id: "coastal-erosion-mapping",
    title: "Coastal erosion mapping",
    status: "research",
    summary:
      "Using satellite imagery to map how the coastline is changing and where communities are most at risk.",
    photo: "Waves reaching homes along an eroding stretch of coastline.",
    problem:
      "Erosion is reshaping parts of Liberia's coastline, but communities and planners lack up-to-date maps of where the risk is greatest.",
    approach:
      "Explore using freely available satellite imagery and machine learning to measure shoreline change over time.",
    nextStep:
      "Compare historical satellite images of selected coastal areas to test whether change can be measured reliably.",
    stack: ["Satellite imagery", "Geospatial analysis", "Machine learning", "Python"],
  },
];
