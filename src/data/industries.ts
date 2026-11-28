export type Industry = {
  /** Also the anchor on /industries and the ?sector= value on /contact. */
  id: string;
  name: string;
  /** Label for the explorer pills. */
  shortName: string;
  /** Caption for the photo placeholder: the photo we need. */
  photo: string;
  /** The challenge, in one sentence. */
  problem: string;
  /** Three things we can build. */
  solutions: [string, string, string];
};

export const industries: Industry[] = [
  {
    id: "agriculture",
    name: "Agriculture & Food Security",
    shortName: "Agriculture",
    photo: "A farmer checking crop prices on a basic phone at a rice or cocoa farm.",
    problem:
      "Most Liberians earn a living from the land, yet farmers rarely get timely prices, weather or pest warnings, and lose income at market.",
    solutions: [
      "SMS and USSD crop, weather and market-price advisory",
      "Phone-camera crop disease detection with computer vision",
      "Cooperative records and traceability for cocoa, rubber and rice",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Public Health",
    shortName: "Healthcare",
    photo: "A nurse at a county clinic entering patient details on a tablet.",
    problem:
      "Many clinics still run on paper registers, so stock-outs, disease outbreaks and missed follow-ups are spotted late.",
    solutions: [
      "Offline-first patient and immunisation records that sync when signal returns",
      "SMS appointment and medication reminders in plain language",
      "Medicine stock tracking with early stock-out alerts for county health teams",
    ],
  },
  {
    id: "education",
    name: "Education & Research",
    shortName: "Education",
    photo: "Secondary school students sharing a laptop in a classroom.",
    problem:
      "Schools have few textbooks, computers or trained teachers, and exam and attendance data reach decision-makers months late.",
    solutions: [
      "Low-data learning content that works offline on shared phones",
      "School records, attendance and results in one simple system",
      "Coding and digital-skills programmes for students and teachers",
    ],
  },
  {
    id: "finance",
    name: "Banking, Finance & Fintech",
    shortName: "Finance",
    photo: "A market trader receiving a mobile money payment from a customer.",
    problem:
      "Mobile money is widely used, but many people and small traders still have no savings history, credit record or access to affordable loans.",
    solutions: [
      "Credit scoring from mobile money and repayment data, with customer consent",
      "Agent and branch tools that keep working on weak connections",
      "Digital onboarding and fraud monitoring for mobile financial services",
    ],
  },
  {
    id: "government",
    name: "Government & Public Administration",
    shortName: "Government",
    photo: "A citizen being served at a public service counter in Monrovia.",
    problem:
      "Many public services still need repeated in-person visits, paper forms and cash payments, which costs citizens time and makes revenue hard to track.",
    solutions: [
      "Online and USSD access to permits, licences and certificates",
      "Digital revenue collection with receipts and audit trails",
      "Case and records management that replaces paper files",
    ],
  },
  {
    id: "transport",
    name: "Transportation & Logistics",
    shortName: "Transport",
    photo: "A truck driver loading goods for delivery outside Monrovia.",
    problem:
      "Many roads become hard to pass in the rainy season, and traders and transporters plan with little information on routes, loads or delays.",
    solutions: [
      "Road-condition reporting from drivers by SMS and app",
      "Fleet tracking and delivery management for small transport operators",
      "Cargo tracking for ports and warehouses to cut clearance delays",
    ],
  },
  {
    id: "energy",
    name: "Energy & Electricity",
    shortName: "Energy",
    photo: "A technician installing a solar panel on a community building.",
    problem:
      "Many homes and businesses have little or no grid power and depend on generators, so energy is costly and supply is unreliable.",
    solutions: [
      "Prepaid metering and mobile money payments for utilities and mini-grids",
      "Outage reporting and fault mapping for faster repairs",
      "Solar mini-grid monitoring and demand forecasting",
    ],
  },
  {
    id: "mining",
    name: "Mining & Natural Resources",
    shortName: "Mining",
    photo: "An environmental officer taking water samples near a mining area.",
    problem:
      "Mining brings revenue, but communities and regulators often lack clear, timely information on concessions, environmental impact and benefits.",
    solutions: [
      "Concession and licence mapping for regulators and the public",
      "Sensor-based water and air-quality monitoring near mine sites",
      "Predictive maintenance for equipment using machine data",
    ],
  },
  {
    id: "tourism",
    name: "Tourism & Hospitality",
    shortName: "Tourism",
    photo: "A local guide leading visitors along a beach or rainforest trail.",
    problem:
      "Liberia's beaches, rainforests and history are little known abroad, and small operators struggle to reach visitors and take bookings.",
    solutions: [
      "Booking and payment tools for guesthouses and tour operators",
      "Destination websites and digital guides for parks and heritage sites",
      "Visitor feedback and data to help operators improve",
    ],
  },
  {
    id: "telecoms",
    name: "Telecommunications",
    shortName: "Telecoms",
    photo: "A field engineer checking equipment at a rural cell tower.",
    problem:
      "Coverage gaps and data costs still leave many rural communities partly offline, and operators need clearer insight into where networks fall short.",
    solutions: [
      "Network-quality analytics from field and customer data",
      "USSD and SMS services built for feature phones",
      "Customer-support assistants in plain and Liberian English",
    ],
  },
  {
    id: "commerce",
    name: "Manufacturing & Commerce",
    shortName: "Commerce",
    photo: "A shop owner recording stock on a phone in a busy market.",
    problem:
      "Many traders and manufacturers track stock and sales by hand, so cash flow, waste and reordering are hard to control.",
    solutions: [
      "Inventory and point-of-sale apps that work offline",
      "Demand forecasting to plan production and imports",
      "Digital invoicing and supplier payments with mobile money",
    ],
  },
  {
    id: "environment",
    name: "Environment & Climate Change",
    shortName: "Environment",
    photo: "Community members measuring coastal erosion along the shoreline.",
    problem:
      "Liberia holds much of West Africa's remaining Upper Guinean rainforest, yet deforestation and coastal erosion threaten homes and livelihoods.",
    solutions: [
      "Satellite-based forest-cover monitoring and alerts",
      "Coastal erosion and flood-risk mapping for at-risk communities",
      "Community reporting tools for illegal logging and dumping",
    ],
  },
  {
    id: "smes",
    name: "Small & Medium Enterprises",
    shortName: "SMEs",
    photo: "A young entrepreneur running a small business from a phone.",
    problem:
      "Small businesses are the backbone of the economy, but few have digital records, an online presence or access to formal credit.",
    solutions: [
      "Simple bookkeeping and sales apps for phone-first businesses",
      "Websites and online shops that reach customers beyond the local market",
      "Practical digital-skills training for owners and staff",
    ],
  },
  {
    id: "ngos",
    name: "NGOs & Development Organizations",
    shortName: "NGOs",
    photo: "A field officer collecting survey data on a phone in a rural community.",
    problem:
      "Development programmes still collect much of their field data on paper, so reporting to donors is slow and hard to verify.",
    solutions: [
      "Offline mobile data collection with GPS and photo evidence",
      "Monitoring and evaluation dashboards for programmes and donors",
      "Beneficiary registration and payments via mobile money",
    ],
  },
];
