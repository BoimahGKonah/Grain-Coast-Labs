/** Innovation lab research areas. All are research directions, not products. */
export type ResearchArea = {
  id: string;
  name: string;
  text: string;
};

export const researchAreas: ResearchArea[] = [
  {
    id: "local-language-ai",
    name: "Local-language AI",
    text: "Speech and text tools that understand Liberian English, Kpelle, Bassa and other languages spoken at home, so services reach people in their own words.",
  },
  {
    id: "edge-ai",
    name: "Low-bandwidth & edge AI",
    text: "Small, efficient models that run on low-cost phones and local devices, without needing a fast or constant connection.",
  },
  {
    id: "geospatial-ai",
    name: "Geospatial & satellite AI",
    text: "Satellite imagery and maps to track forest cover, coastal erosion, farmland and infrastructure across the counties.",
  },
  {
    id: "iot",
    name: "IoT for agriculture & energy",
    text: "Low-cost sensors that monitor soil, weather, water and power systems, and report back over SMS or weak networks.",
  },
  {
    id: "dpi",
    name: "Digital public infrastructure",
    text: "Shared building blocks such as digital identity, payments and data exchange that let public and private services work together securely.",
  },
  {
    id: "responsible-ai",
    name: "Responsible AI",
    text: "Ways to test AI for fairness, privacy and local relevance before it is used in decisions that affect people's lives.",
  },
];
