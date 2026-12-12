import { getCollection } from "astro:content";

export const call =
  "mailto:sameer@automatethis.ca?subject=20-minute%20project%20call";
export const linkedin = "https://www.linkedin.com/in/sameerzaheer/";
export const companies = [
  { name: "Palantir", role: "Former employer", logo: "/art/palantir.svg", href: "https://www.palantir.com/", markOnly: true },
  { name: "UHN", role: "Consulting client", logo: "/logos/uhn.svg", href: "https://www.uhn.ca/" },
  { name: "EllisDon", logo: "/logos/ellisdon.svg", href: "https://www.ellisdon.com/" },
  { name: "CPCG", role: "Consulting client", logo: "/logos/cpcg.webp", href: "https://www.cpcgr.com/" },
  { name: "Actuality", role: "Co-founded", logo: "/logos/actuality.svg", href: "https://www.actuality.live/", markOnly: true },
  { name: "Pembina", logo: "/logos/pembina.svg", href: "https://www.pembina.com/" },
  { name: "SoundHound AI", role: "Former employer", logo: "/logos/soundhound.svg", href: "https://www.soundhound.com/" },
  { name: "Nidral", role: "Consulting client", logo: "/logos/nidral.webp", href: "https://nidral.com/" },
  { name: "4D Modern Construction", logo: "/logos/4d-modern.webp", href: "https://www.4dmodernconstruction.com/" },
];

export type Company = (typeof companies)[number];

export const services = {
  "computer-vision": {
    name: "Computer Vision & Inspection",
    filter: "Computer Vision",
    intro: "Automate visual inspection and analysis at scale.",
    examples: [
      "Quality inspection",
      "Engineering drawing analysis",
      "Inventory counting",
      "Image and video analysis",
    ],
    headline: "Catch defects before the next production step.",
    problem:
      "A camera can capture every part on a line. An inspector may only have time to check a sample. We build software that flags visible defects, shows the evidence and directs uncertain cases to an inspector.",
    builds: [
      [
        "Inspect production runs",
        "Compare each image with the expected part or assembly. Highlight missing components, surface defects and placement errors for quality control.",
      ],
      [
        "Search drawing archives",
        "Read dimensions, part identifiers and geometry from engineering drawings. Give purchasing teams a shortlist of possible substitutes for engineering review.",
      ],
      [
        "Count stock and review video",
        "Reconcile camera counts with warehouse records, or obscure identifiable people in research footage before review.",
      ],
    ],
    integration:
      "We start with sample footage from your cameras or files from your drawing archive. We test against real lighting, angles and part variants, then send flagged images and item IDs to your quality system or ERP. Reviewers can trace a decision back to the source frame.",
  },
  optimization: {
    name: "Optimization & Predictive Analytics",
    filter: "Optimization & Predictive Analytics",
    intro: "Make better operational decisions under complex constraints.",
    examples: [
      "Production scheduling",
      "Routing and logistics",
      "Resource allocation",
      "Demand forecasting",
      "Predictive maintenance",
    ],
    headline: "Build a schedule that holds up on the floor.",
    problem:
      "A late shipment or an idle machine can undo hours of planning. We help operators compare feasible schedules, see the cost of each trade-off and adjust when conditions change.",
    builds: [
      [
        "Plan production and deliveries",
        "Sequence jobs around changeovers, crew availability and energy prices. Compare routes against vehicle capacity and delivery windows.",
      ],
      [
        "Allocate scarce resources",
        "Forecast demand by location, then compare staffing or stock allocations against service targets and carrying costs.",
      ],
      [
        "Prevent avoidable downtime",
        "Look for patterns in operating logs that precede equipment failures. Give maintenance crews a prioritised list of machines to check.",
      ],
    ],
    integration:
      "We combine ERP orders, machine telemetry and planner spreadsheets. Historical runs let us compare a proposed plan with what actually happened. Planners can lock commitments, adjust assumptions and approve a schedule before it goes back into the dispatch system.",
  },
  "ai-automation": {
    name: "AI & Workflow Automation",
    filter: "AI & Workflow Automation",
    intro: "Eliminate repetitive work and connect fragmented business systems.",
    examples: [
      "Intelligent document processing",
      "ERP integration",
      "Regulatory and compliance verification",
      "AI assistants",
      "Business process automation",
    ],
    headline: "Move work from inbox to ERP without retyping it.",
    problem:
      "Staff often spend more time copying an order between systems than resolving the exceptions that need their judgement. We automate the routine steps and give reviewers the source document when something looks wrong.",
    builds: [
      [
        "Process incoming documents",
        "Extract line items from PDFs, scans and handwritten forms. Match fields to existing records and flag uncertain values for review.",
      ],
      [
        "Check compliance answers",
        "Build assistants that retrieve the relevant policy, draft a response and check the answer against the source before it reaches a customer.",
      ],
      [
        "Connect business systems",
        "Give ERP implementation partners a way to handle legacy portals and custom approval steps without changing the core ERP.",
      ],
    ],
    integration:
      "We map fields and permissions with your team, use existing APIs where available and use browser automation for older portals. Duplicate checks, audit logs and a retry queue help staff resolve failed transfers without creating a second order.",
  },
};
export type Service = keyof typeof services;
export const serviceKeys = Object.keys(services) as Service[];
type Metadata = {
  slug: string;
  title: string;
  summary: string;
  industry: string;
  art: string;
  areas: Service[];
  metrics: [string, string][];
  home?: boolean;
};
export const catalog: Metadata[] = [
  {
    slug: "pipeline-scheduling-optimization",
    title: "Cutting pipeline scheduling labour by roughly 67%",
    industry: "Energy",
    art: "pipeline",
    areas: ["optimization"],
    home: true,
    summary:
      "Operators could test schedules against tank capacity, power use and commodity value before committing to a plan.",
    metrics: [
      ["~67%", "Less pipeline scheduling labour"],
      ["~50%", "Less pipeline energy use"],
    ],
  },
  {
    slug: "blueprint-computer-vision-pipeline",
    title: "Finding interchangeable parts across roughly 20,000 drawings",
    industry: "Automotive",
    art: "drawing",
    areas: ["computer-vision"],
    home: true,
    summary:
      "A manufacturer could search roughly 20,000 blueprints for potential substitutes when a part was in short supply.",
    metrics: [["~20,000", "Engineering blueprints processed"]],
  },
  {
    slug: "physician-notes-document-extraction",
    title: "Replacing manual transcription with targeted review",
    industry: "Healthcare",
    art: "notes",
    areas: ["ai-automation", "computer-vision"],
    home: true,
    summary:
      "CPCG automated data entry from physician notes and intake forms. Staff now review only the fields the system flags.",
    metrics: [],
  },
  {
    slug: "geospatial-wind-siting-ml",
    title: "Screening wind farm sites in about an hour instead of a month",
    industry: "Renewables",
    art: "wind",
    areas: ["optimization", "ai-automation"],
    summary:
      "A power generator could rank sites and see how weather, terrain and grid data informed each recommendation.",
    metrics: [
      ["~1 month → ~1 hour", "Wind farm site screening"],
    ],
  },
  {
    slug: "video-anonymizer-hospital-research",
    title: "Clearing a privacy hurdle for hospital research",
    industry: "Healthcare",
    art: "video",
    areas: ["computer-vision"],
    summary:
      "Removing identifying features from video helped a stalled UHN study clear ethics review.",
    metrics: [],
  },
  {
    slug: "dg-regulatory-compliance-rag",
    title: "Checking dangerous goods answers against the regulations",
    industry: "Logistics",
    art: "policy",
    areas: ["ai-automation"],
    summary:
      "Nidral automated replies to compliance questions and added a source check before each answer reaches a customer.",
    metrics: [],
  },
  {
    slug: "predictive-maintenance-autoclave",
    title: "Spotting autoclaves at risk before they break down",
    industry: "Medical equipment",
    art: "signal",
    areas: ["optimization"],
    summary:
      "Maintenance teams could use early warnings from operating logs to prioritise equipment inspections.",
    metrics: [],
  },
  {
    slug: "actuality-0-to-1-engineering-build",
    title: "Growing Actuality from a prototype to 200+ users",
    industry: "Software",
    art: "platform",
    areas: [],
    summary:
      "As co-founder and CTO, Sameer built a five-person engineering team and launched a production platform.",
    metrics: [["200+", "Actuality users"]],
  },
  {
    slug: "soundhound-wake-up-phrase",
    title: "Training voice assistants to recognise a wake-up phrase",
    industry: "Automotive",
    art: "wake-phrase",
    areas: ["ai-automation"],
    summary:
      "At SoundHound, Sameer built a training pipeline for in-car voice assistants used by clients including PSA, Mercedes-Benz, Hyundai and Kia.",
    metrics: [["120+", "Wake-up phrase (WUP) ML models delivered"]],
  },
];
export async function projects() {
  const entries = await getCollection("caseStudies");
  for (const e of entries)
    if (!catalog.some((p) => p.slug === e.slug))
      throw Error("Add case study to catalog: " + e.slug);
  return catalog.map((item) => {
    const entry = entries.find((e) => e.slug === item.slug);
    if (!entry) throw Error("Missing case study: " + item.slug);
    const attribution = {
      foundry: "At Palantir",
      consulting: "AutomateThis",
      founder: "Actuality co-founder",
      soundhound: "At SoundHound",
    }[entry.data.category];
    const customer = companies.find(c => c.name === entry.data.client);
    const employerName = { foundry: "Palantir", soundhound: "SoundHound AI", consulting: null, founder: null }[entry.data.category];
    const employer = companies.find(c => c.name === employerName);
    return { ...item, entry, attribution, customer, employer, href: "/work/" + item.slug + "/" };
  });
}
export type Project = Awaited<ReturnType<typeof projects>>[number];
