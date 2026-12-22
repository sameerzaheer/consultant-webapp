import { getCollection } from "astro:content";

export const call = "https://cal.com/sameer-zaheer-pgd2wm/automatethis";
export const linkedin = "https://www.linkedin.com/in/sameerzaheer/";
export const companies = [
  { name: "Palantir", logo: "/art/palantir.svg", href: "https://www.palantir.com/", markOnly: true },
  { name: "UHN", logo: "/logos/uhn.svg", href: "https://www.uhn.ca/" },
  { name: "EllisDon", logo: "/logos/ellisdon.svg", href: "https://www.ellisdon.com/" },
  { name: "CPCG", logo: "/logos/cpcg.webp", href: "https://www.cpcgr.com/" },
  { name: "Actuality", logo: "/logos/actuality.svg", href: "https://www.actuality.live/", markOnly: true },
  { name: "Pembina", logo: "/logos/pembina.svg", href: "https://www.pembina.com/" },
  { name: "SoundHound AI", logo: "/logos/soundhound.svg", href: "https://www.soundhound.com/" },
  { name: "Nidral", logo: "/logos/nidral.webp", href: "https://nidral.com/" },
  { name: "Fulger Transport", logo: "/logos/fulger-transport.png", href: "https://fulgertransport.com/" },
  { name: "4D Modern Construction", logo: "/logos/4d-modern.webp", href: "https://www.4dmodernconstruction.com/" },
];

export type Company = (typeof companies)[number];

export const services = {
  "computer-vision": {
    name: "Computer Vision",
    filter: "Computer Vision",
    intro: "Use your images and videos to cut costs and increase revenue",
    examples: [
      "Engineering blueprint and shop drawing analysis",
      "Image anonymization",
      "Video anonymization",
      "Inventory counting",
    ],
    headline: "Analyze drawings, anonymize footage, and count inventory with computer vision.",
    problem:
      "Searching drawing archives, redacting footage, and counting stock by hand all take time. We build software that extracts information from engineering drawings, obscures identifying details in images and video, and counts visible items from camera feeds.",
    builds: [
      [
        "Engineering blueprint and shop drawing analysis",
        "Extract dimensions and geometry from engineering blueprints and shop drawings so teams can search drawing archives and compare parts.",
      ],
      [
        "Anonymize images and video",
        "Detect and obscure faces and other identifying details in batches of images and across video frames before sharing them.",
      ],
      [
        "Count inventory",
        "Count visible items from camera feeds and flag discrepancies against warehouse records for review.",
      ],
    ],
    integration:
      "We test with samples from your drawing archive and camera feeds. Extracted drawing data can feed your engineering search tools, redacted files can go into your review workflow, and inventory counts can feed your warehouse system or ERP.",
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
// Listed alphabetically: the menu and the filter use this order.
export const industries = {
  automotive: "Automotive",
  construction: "Construction",
  energy: "Energy",
  healthcare: "Healthcare",
  logistics: "Logistics",
  manufacturing: "Manufacturing",
};
export type Industry = keyof typeof industries;
export const industryKeys = Object.keys(industries) as Industry[];
type Metadata = {
  slug: string;
  title: string;
  summary: string;
  // Main industry first.
  industries: Industry[];
  art: string;
  areas: Service[];
  additionalServices?: Service[];
  alsoRelated?: string[];
  showServiceLabel?: boolean;
  companyLabel?: string;
  metrics: [string, string][];
  home?: boolean;
};
export const catalog: Metadata[] = [
  {
    slug: "pipeline-scheduling-optimization",
    title: "Cutting pipeline scheduling labour by roughly 67%",
    industries: ["energy", "logistics"],
    art: "pipeline",
    areas: ["optimization"],
    alsoRelated: ["freight-invoice-proforma-automation"],
    home: true,
    summary:
      "Pembina used automated optimization to schedule transfers across 10+ pipelines and 100+ tanks.",
    metrics: [
      ["~67%", "Less pipeline scheduling labour"],
      ["~50%", "Less pipeline energy use"],
    ],
  },
  {
    slug: "blueprint-computer-vision-pipeline",
    title: "Finding interchangeable parts across roughly 20,000 drawings",
    industries: ["automotive", "manufacturing"],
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
    industries: ["healthcare"],
    art: "notes",
    areas: ["ai-automation", "computer-vision"],
    home: true,
    summary:
      "CPCG automated data entry from physician notes and intake forms. Staff now review only the fields the system flags.",
    metrics: [],
  },
  {
    slug: "freight-invoice-proforma-automation",
    title: "Automate US customs pro formas",
    industries: ["logistics"],
    art: "freight-invoice",
    areas: ["ai-automation"],
    showServiceLabel: true,
    companyLabel: "Company",
    home: true,
    summary:
      "An AI agent reads incoming invoices, fills a shipping portal and returns the pro forma, doing the work of three full-time staff.",
    metrics: [["3", "full-time roles' worth of work, automated"]],
  },
  {
    slug: "glazing-takeoff",
    title: "From architectural PDFs to material quantities",
    industries: ["construction"],
    art: "glazing-plans",
    areas: ["computer-vision", "ai-automation"],
    summary:
      "4D Modern Construction can count and measure windows, curtain walls and storefronts directly from architectural drawings.",
    metrics: [],
  },
  {
    slug: "geospatial-wind-siting-ml",
    title: "Screening wind farm sites in about an hour instead of a month",
    industries: ["energy"],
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
    industries: ["healthcare"],
    art: "video",
    areas: ["computer-vision"],
    summary:
      "Removing identifying features from video helped a stalled UHN study clear ethics review.",
    metrics: [],
  },
  {
    slug: "dg-regulatory-compliance-rag",
    title: "Cutting a 30+ minute dangerous goods check to minutes",
    industries: ["logistics"],
    art: "policy",
    areas: ["ai-automation"],
    summary:
      "Nidral’s app, made by AutomateThis, checks a package and its documents against IATA’s Dangerous Goods Checklist and flags issues.",
    metrics: [["30+ min → minutes", "Dangerous goods checklist"]],
  },
  {
    slug: "predictive-maintenance-autoclave",
    title: "Spotting autoclaves at risk before they break down",
    industries: ["healthcare", "manufacturing"],
    art: "signal",
    areas: ["optimization"],
    summary:
      "Maintenance teams could use early warnings from operating logs to prioritise equipment inspections.",
    metrics: [],
  },
  {
    slug: "actuality-0-to-1-engineering-build",
    title: "Automating RFP responses for large AEC firms",
    industries: ["construction"],
    art: "platform",
    areas: [],
    additionalServices: ["ai-automation", "computer-vision"],
    summary:
      "Actuality helps firms respond to more RFPs with less manual effort, using their existing proposal templates.",
    metrics: [
      ["200+", "Platform users"],
      ["40%", "More proposals in the first three months"],
    ],
  },
  {
    slug: "soundhound-wake-up-phrase",
    title: "Training voice assistants to recognise a wake-up phrase",
    industries: ["automotive"],
    art: "wake-phrase",
    areas: ["ai-automation"],
    summary:
      "At SoundHound, Sameer built a training pipeline for in-car voice assistants used by clients including PSA, Mercedes-Benz, Hyundai and Kia.",
    metrics: [["120+", "ML models delivered"]],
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
      foundry: null,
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
