import type { IconName } from "@/components/ui/Icon";

export type DivisionService = {
  name: string;
  /** One sentence, shown on the Services page. */
  description: string;
};

export type Division = {
  /** Also the anchor on /services, e.g. /services#ai */
  id: string;
  icon: IconName;
  /** Icon tile color: cyan for most, green for education. */
  tone: "accent" | "green";
  name: string;
  /** Short label for jump-link pills. */
  shortName: string;
  summary: string;
  services: DivisionService[];
};

export const divisions: Division[] = [
  {
    id: "ai",
    icon: "chip",
    tone: "accent",
    name: "Artificial Intelligence & Machine Learning",
    shortName: "AI & Machine Learning",
    summary:
      "Intelligent systems that see, predict and act, tuned for African data and contexts.",
    services: [
      { name: "AI-powered applications", description: "Software with AI built in, so it can understand text, images or speech and help people get work done faster." },
      { name: "Machine learning solutions", description: "Models trained on your own data to classify, recommend or detect patterns that matter to your organisation." },
      { name: "Predictive analytics", description: "Forecasts of demand, risk or outcomes, so decisions can be made before problems arrive." },
      { name: "Computer vision", description: "Systems that read documents, count, inspect or recognise objects from photos and video." },
      { name: "Intelligent automation", description: "Repetitive, rules-based tasks handed to software, with people kept in charge of the exceptions." },
      { name: "AI agents & enterprise AI", description: "AI assistants connected safely to your systems and documents, with clear limits on what they can do." },
    ],
  },
  {
    id: "software",
    icon: "code",
    tone: "accent",
    name: "Software & Full-Stack Development",
    shortName: "Software",
    summary:
      "Reliable web, mobile and enterprise software, engineered to scale and to survive real-world conditions.",
    services: [
      { name: "Websites & web applications", description: "Fast, accessible websites and web apps that load well on low-cost phones and slow connections." },
      { name: "Mobile applications", description: "Android and iOS apps designed to work offline and sync when a connection returns." },
      { name: "Enterprise software", description: "Custom systems for the core work of an organisation, from case management to operations." },
      { name: "Database architecture", description: "Well-structured, secure databases that keep records accurate and easy to find as they grow." },
      { name: "API development & integration", description: "Connections between systems, including mobile money and SMS, so data moves without retyping." },
      { name: "Business management systems", description: "Tools for inventory, sales, staff and finance, shaped around how your business actually runs." },
    ],
  },
  {
    id: "transformation",
    icon: "cloud",
    tone: "accent",
    name: "Digital Transformation & IT Solutions",
    shortName: "Digital Transformation",
    summary:
      "Strategy and infrastructure that move institutions from paper to secure, connected systems.",
    services: [
      { name: "Digital transformation consulting", description: "A practical roadmap from paper and spreadsheets to digital services, sized to your budget and staff." },
      { name: "IT infrastructure", description: "Planning and setup of the networks, servers and devices an organisation depends on every day." },
      { name: "Cloud computing", description: "Moving systems to the cloud where it makes sense, with backups and costs kept under control." },
      { name: "Cybersecurity", description: "Assessments, safeguards and staff training to protect data and keep services running." },
      { name: "Network & systems integration", description: "Making separate systems and sites work together as one reliable whole." },
      { name: "Business process automation", description: "Redesigning slow, manual processes and automating the steps that do not need a person." },
    ],
  },
  {
    id: "data",
    icon: "bars",
    tone: "accent",
    name: "Data Science & Analytics",
    shortName: "Data & Analytics",
    summary: "Turning scattered records into evidence that leaders can act on.",
    services: [
      { name: "Data collection & management", description: "Digital tools and processes to gather clean, reliable data, including from the field and offline." },
      { name: "Business intelligence", description: "Dashboards and regular reports that show leaders what is happening across their organisation." },
      { name: "Data visualization", description: "Clear charts and maps that make complex information easy to understand and share." },
      { name: "Predictive modeling", description: "Statistical models that estimate what is likely to happen next, with the uncertainty stated plainly." },
      { name: "Research & decision support", description: "Analysis and evidence prepared to answer a specific policy or business question." },
    ],
  },
  {
    id: "research",
    icon: "flask",
    tone: "accent",
    name: "Innovation, Research & Emerging Technologies",
    shortName: "Innovation & Research",
    summary:
      "Our lab for testing what is next, and proving what works locally before it scales.",
    services: [
      { name: "Research & development", description: "Structured experiments to turn an idea into a working prototype and test it with real users." },
      { name: "Internet of Things", description: "Connected sensors and devices that monitor conditions such as water, power or crops and report back." },
      { name: "Smart systems", description: "Systems that combine sensors, data and automation to manage resources more efficiently." },
      { name: "Technology experimentation", description: "Small, low-risk pilots that show whether a new technology works in Liberian conditions." },
      { name: "Emerging technology adoption", description: "Independent advice on which new technologies are worth adopting, and how to do it well." },
    ],
  },
  {
    id: "education",
    icon: "cap",
    tone: "green",
    name: "Technology Education & Capacity Building",
    shortName: "Education & Training",
    summary:
      "Growing the Liberian engineers, analysts and founders who will build the next decade.",
    services: [
      { name: "Software engineering training", description: "Hands-on courses that take learners from first lines of code to building real applications." },
      { name: "AI & machine learning education", description: "Practical training in how AI works, how to build with it, and how to use it responsibly." },
      { name: "Coding bootcamps", description: "Intensive, project-based programmes that prepare learners for technology jobs." },
      { name: "Digital literacy programs", description: "Foundational computer and internet skills for people getting started with technology." },
      { name: "Youth technology empowerment", description: "Programmes that introduce young Liberians to technology careers and entrepreneurship." },
      { name: "Professional training", description: "Tailored training that helps staff in organisations use digital tools and data with confidence." },
    ],
  },
];
