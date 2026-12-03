import {
  BoardSplit24Regular,
  Code24Regular,
  DataTrending24Regular,
  Sparkle24Regular,
  DocumentBulletList24Regular,
  PersonBoard24Regular,
  AppGeneric24Regular,
  PeopleStar24Regular,
} from "@fluentui/react-icons";

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: React.ComponentType;
  image?: string;
  /** Set when `image` is a spot illustration rather than a dashboard screenshot. Cards show
      illustrations whole instead of filling the image band with them. */
  imageIsIllustration?: boolean;
  /** ISO date (YYYY-MM-DD) the item was added. Drives the "What's new" section. */
  addedOn?: string;
  /** Optional demo video. Renders a "Play demo" action on the template card. */
  videoUrl?: string;
  /** Optional setup/walkthrough video. Renders a second "Watch setup" action. */
  setupVideoUrl?: string;
  /** Product family, used by the dedicated Template Library page "Type" filter. */
  type: "Copilot" | "Business" | "GitHub";
  /** Impact scope tags, used by the Template Library "Impact" filters. */
  impact: ("AI Impact" | "Org wide" | "Individual" | "Team")[];
  /** Thematic sections the template belongs to on the Template Library page. */
  collections: ("AI Business Value" | "Microsoft 365")[];
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: React.ComponentType;
  category: "Code" | "Prompts";
  image?: string;
  /** ISO date (YYYY-MM-DD) the item was added. Drives "New and Popular". */
  addedOn?: string;
  /** Technology tags, used by the home Sample Code section + page "Technology" filter. */
  tech: CodeTechTag[];
  /** Domain tags, used by the dedicated Sample Code page "Domain" filter. */
  domain: CodeDomainTag[];
  /** Sections this resource belongs to on the Sample Code page. */
  collections: ("Analytics" | "Export" | "Libraries")[];
}

export function isLibrary(item: ResourceItem): boolean {
  return item.collections.includes("Libraries");
}

export type CodeTechTag =
  | "Python"
  | "R"
  | "Power BI"
  | "AI-assisted";

export type CodeDomainTag =
  | "Adoption & Usage"
  | "Impact & ROI"
  | "Copilot & Agents"
  | "Advanced / ML";

export interface ResearchItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: React.ComponentType;
  /** Whether this item is a research report or an adoption/methodology playbook. */
  kind: "Research" | "Playbook";
  /** ISO date (YYYY-MM-DD) the item was added. Drives the "What's new" section. */
  addedOn?: string;
  /** Domain tags, used by the dedicated Research & Playbooks page "Domain" filter. */
  domain: ResearchDomainTag[];
  /** Content type tags, used by the Research & Playbooks page "Content type" filter. */
  contentType: ResearchContentTypeTag[];
}

export type ResearchDomainTag =
  | "Copilot Adoption"
  | "Agent Analytics"
  | "Business Value"
  | "Productivity"
  | "AI Transformation";

export type ResearchContentTypeTag =
  | "Org wide"
  | "Industry wide"
  | "Framework"
  | "Benchmark";

// "Domain" filter tags for the dedicated Research & Playbooks page ("All" shows all).
export const researchDomainFilters = [
  "All",
  "Copilot Adoption",
  "Agent Analytics",
  "Business Value",
  "Productivity",
  "AI Transformation",
] as const;
export type ResearchDomainFilter = (typeof researchDomainFilters)[number];

// "Content type" filter tags for the dedicated Research & Playbooks page ("All" shows all).
export const researchContentTypeFilters = [
  "All",
  "Org wide",
  "Industry wide",
  "Framework",
  "Benchmark",
] as const;
export type ResearchContentTypeFilter = (typeof researchContentTypeFilters)[number];

const base = import.meta.env.BASE_URL;

export const templates: TemplateItem[] = [
  {
    id: "valuelens",
    title: "ValueLens for Microsoft Copilot",
    description:
      "Measure AI business value, ROI and cost across your whole Copilot estate: hours saved, assisted value, adoption, agent governance and user feedback in one Power BI template. Ships with a sample dataset so you can explore it before connecting a tenant.",
    url: "https://github.com/microsoft/ValueLens-for-Microsoft-Copilot#-pick-a-deployment-path",
    icon: BoardSplit24Regular,
    image: `${base}images/card-valuelens.png`,
    addedOn: "2026-08-11",
    videoUrl: "https://github.com/microsoft/ValueLens-for-Microsoft-Copilot/raw/main/media/ValueLens-Demo.mp4",
    type: "Copilot",
    impact: ["AI Impact", "Org wide", "Team"],
    collections: ["AI Business Value"],
  },
  {
    id: "consumption-central",
    title: "Consumption Central for Microsoft Copilot",
    description:
      "One Power BI template for Microsoft Copilot credit consumption and cost: Cowork / Work IQ, Copilot Studio, GitHub Copilot and Azure AI Foundry together in a single view.",
    url: "https://github.com/microsoft/ConsumptionCentral-for-Microsoft-Copilot",
    icon: DataTrending24Regular,
    image: `${base}images/card-consumption-central.png`,
    addedOn: "2026-08-11",
    videoUrl: "https://github.com/microsoft/ConsumptionCentral-for-Microsoft-Copilot/raw/main/media/ConsumptionCentral-Demo.mp4",
    type: "Copilot",
    impact: ["Org wide", "Team"],
    collections: ["AI Business Value"],
  },
  {
    id: "aio-dashboard",
    title: "AI in One Dashboard",
    description:
      "Comprehensive Copilot and Agent analytics covering adoption, usage, impact, and ROI, all in a single Power BI dashboard.",
    url: "https://github.com/microsoft/AI-in-One-Dashboard#-dashboard-preview",
    icon: BoardSplit24Regular,
    image: `${base}images/spot/dashboard.svg`,
    imageIsIllustration: true,
    addedOn: "2026-07-05",
    videoUrl: `${base}media/AI-in-One-Overview.mp4`,
    setupVideoUrl: `${base}media/AI-in-One-Setup-Guide.mp4`,
    type: "Copilot",
    impact: ["AI Impact", "Org wide"],
    collections: ["AI Business Value"],
  },
  {
    id: "github-copilot-impact-org",
    title: "GitHub Copilot Impact Report (Org Level)",
    description:
      "Org-wide GitHub Copilot usage and productivity impact analysis with seat utilization and code completion metrics.",
    url: "https://github.com/microsoft/GitHubCopilotImpact#-github-copilot-impact",
    icon: DataTrending24Regular,
    image: `${base}images/spot/device-laptop.svg`,
    imageIsIllustration: true,
    addedOn: "2026-06-15",
    type: "GitHub",
    impact: ["AI Impact", "Org wide"],
    collections: ["AI Business Value"],
  },
  {
    id: "copilot-cli-personal-insights",
    title: "GitHub Copilot CLI Personal Insights Dashboard",
    description:
      "A local, personal dashboard for exploring GitHub Copilot CLI usage - tokens, estimated cost, models, providers, trends, and task patterns. Unlike organizational insights tools, it is designed for one person's private analysis and runs entirely from local session data.",
    url: "https://github.com/microsoft/ghc-cli-dashboard",
    icon: DataTrending24Regular,
    image: `${base}images/card-github-copilot-cli-personal.png`,
    addedOn: "2026-09-15",
    type: "GitHub",
    impact: ["Individual"],
    collections: ["AI Business Value"],
  },
  {
    id: "cowork-value-estimator",
    title: "Cowork Value Estimator",
    description:
      "Your personal Copilot Cowork impact report: research-anchored Time Saved, professional-services-equivalent value, and work mapped to Jobs, Business Processes, and the four Value Pillars.",
    url: "https://github.com/microsoft/What-I-did-with-Cowork#option-1--let-cowork-install-it-for-you-easiest",
    icon: Sparkle24Regular,
    image: `${base}images/spot/clock.svg`,
    imageIsIllustration: true,
    addedOn: "2026-08-07",
    videoUrl: `${base}media/Cowork-Value-Estimator-Demo.mp4`,
    type: "Copilot",
    impact: ["AI Impact", "Individual"],
    collections: ["AI Business Value"],
  },
  {
    id: "m365-copilot-personal",
    title: "Microsoft 365 Copilot Personal Insights",
    description:
      "Personal adoption and engagement dashboard tracking your Microsoft 365 Copilot usage journey and productivity gains.",
    url: "https://github.com/microsoft/Personal-Dashboard#copilot-agent-and-cowork-personal-dashboard",
    icon: PersonBoard24Regular,
    image: `${base}images/spot/sign-in.svg`,
    imageIsIllustration: true,
    addedOn: "2026-05-10",
    videoUrl: `${base}media/Personal-Dashboard-Demo.mp4`,
    type: "Copilot",
    impact: ["Individual"],
    collections: ["Microsoft 365"],
  },
  {
    id: "m365-app-usage",
    title: "Microsoft 365 App Usage Analytics",
    description:
      "Microsoft 365 app usage analytics and Copilot license recommendations across your tenant.",
    url: "https://github.com/microsoft/M365UsageAnalytics#m365-usage-dashboard",
    icon: AppGeneric24Regular,
    image: `${base}images/spot/web-multiple.svg`,
    imageIsIllustration: true,
    addedOn: "2026-04-15",
    type: "Business",
    impact: ["Org wide"],
    collections: ["Microsoft 365"],
  },
  {
    id: "cowork-chargeback-report",
    title: "Cowork Chargeback Report",
    description:
      "Monitor Cowork credit usage and chargebacks to track consumption, understand costs, and allocate spend across your organization.",
    url: "https://github.com/microsoft/CreditUsage",
    icon: DataTrending24Regular,
    image: `${base}images/spot/report.svg`,
    imageIsIllustration: true,
    addedOn: "2026-11-09",
    type: "Copilot",
    impact: ["Org wide", "Team"],
    collections: ["AI Business Value"],
  },
  {
    id: "cowork-team-report",
    title: "Cowork Team Report",
    description:
      "An anonymized team-level Cowork ROI dashboard that combines member summaries into hours saved, value delivered, work patterns, and a scheduled email newsletter.",
    url: "https://github.com/microsoft/CoworkDashboard#cowork-team-report--team-member-cowork-skill",
    icon: PeopleStar24Regular,
    image: `${base}images/card-cowork-team-report.gif`,
    addedOn: "2026-09-29",
    videoUrl: "https://github.com/microsoft/CoworkDashboard/raw/main/media/Team-Cowork-Skill-Overview.mp4",
    type: "Copilot",
    impact: ["AI Impact", "Team"],
    collections: ["AI Business Value"],
  },
  {
    id: "cowork-super-user",
    title: "Cowork Super User Report",
    description:
      "See who drives your Cowork credits, what power users do differently, whether growth comes from more tasks or heavier ones, and which scheduled automations to rethink. A Power BI template for Viva Insights Cowork exports with a synthetic sample dataset.",
    url: "https://github.com/microsoft/CoworkSuperUser",
    icon: PeopleStar24Regular,
    image: `${base}images/card-cowork-super-user.gif`,
    addedOn: "2026-12-03",
    type: "Copilot",
    impact: ["Org wide", "Team"],
    collections: ["AI Business Value"],
  },
  {
    id: "superuser-impact",
    title: "SuperUser Impact Report",
    description:
      "Analyze the work and productivity impact of superusers across your organization with detailed pattern analysis.",
    url: "https://github.com/microsoft/superuserimpact#superuser-impact-report",
    icon: PeopleStar24Regular,
    image: `${base}images/spot/trophy.svg`,
    imageIsIllustration: true,
    addedOn: "2026-03-30",
    type: "Business",
    impact: ["Team", "Org wide"],
    collections: ["AI Business Value"],
  },
];

// Impact filter tags for the home "Template Library" section ("Featured" shows all).
export const templateImpactFilters = ["Featured", "AI Impact", "Org wide", "Individual", "Team"] as const;
export type TemplateImpactFilter = (typeof templateImpactFilters)[number];

// "Type" filter tags for the dedicated Template Library page ("All" shows all).
export const templateTypeFilters = ["All", "Copilot", "Business", "GitHub"] as const;
export type TemplateTypeFilter = (typeof templateTypeFilters)[number];

// "Impact" filter tags for the dedicated Template Library page. "team wide" is the
// display label for the canonical "Team" impact tag; "All" shows all.
export const templatePageImpactFilters = ["All", "AI Impact", "Org wide", "team wide", "Individual"] as const;
export type TemplatePageImpactFilter = (typeof templatePageImpactFilters)[number];

// Maps a page "Impact" filter label to the canonical impact tag stored on templates.
export function pageImpactToTag(filter: TemplatePageImpactFilter): TemplateItem["impact"][number] | null {
  if (filter === "All") return null;
  if (filter === "team wide") return "Team";
  return filter;
}

export const resources: ResourceItem[] = [
  {
    id: "vivainsights-r",
    title: "vivainsights (R)",
    description:
      "Use the open-source R package to validate Analyst portal query exports, calculate Copilot usage metrics, and explore collaboration networks.",
    url: "https://microsoft.github.io/vivainsights/",
    icon: Code24Regular,
    category: "Code",
    image: `${base}images/spot/dashboard.svg`,
    addedOn: "2026-11-26",
    tech: ["R"],
    domain: ["Adoption & Usage", "Impact & ROI", "Copilot & Agents"],
    collections: ["Libraries"],
  },
  {
    id: "vivainsights-py",
    title: "vivainsights (Python)",
    description:
      "Use the open-source Python package to work with Analyst portal query exports in pandas and explore Copilot usage and collaboration in notebooks.",
    url: "https://microsoft.github.io/vivainsights-py/",
    icon: Code24Regular,
    category: "Code",
    image: `${base}images/spot/device-laptop.svg`,
    addedOn: "2026-11-26",
    tech: ["Python"],
    domain: ["Adoption & Usage", "Impact & ROI", "Copilot & Agents"],
    collections: ["Libraries"],
  },
  {
    id: "viva-insights-essentials",
    title: "Business Analytics Analysis - Essentials",
    description:
      "Get started with R & Python utility scripts: exploratory data analysis, standard visualisations (bar charts, trend lines, network diagrams), and custom KPI generation from Business Analytics data.",
    url: "https://microsoft.github.io/viva-insights-sample-code/essentials/",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/report.svg`,
    addedOn: "2026-04-20",
    tech: ["Python", "R"],
    domain: ["Adoption & Usage"],
    collections: ["Analytics"],
  },
  {
    id: "advanced-analytics",
    title: "Advanced Analytics",
    description:
      "Machine learning & statistical modelling: Random Forest models for top-performer prediction, Information Value for feature selection, and pairwise chi-square tests for hypothesis testing.",
    url: "https://microsoft.github.io/viva-insights-sample-code/advanced/",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/search.svg`,
    addedOn: "2026-05-12",
    tech: ["Python", "R"],
    domain: ["Impact & ROI", "Advanced / ML"],
    collections: ["Analytics"],
  },
  {
    id: "copilot-analytics",
    title: "Copilot Analytics",
    description:
      "Copilot-specific scripts: usage volume & breadth analysis, habituality scoring, Power User vs Habitual User segmentation, and adoption trend tracking across your organisation.",
    url: "https://microsoft.github.io/viva-insights-sample-code/copilot/",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/data-flow.svg`,
    addedOn: "2026-07-01",
    tech: ["Python", "R"],
    domain: ["Adoption & Usage", "Copilot & Agents"],
    collections: ["Analytics"],
  },
  {
    id: "frontier-analytics",
    title: "Frontier Analytics",
    description:
      "AI-assisted, export-first toolkit: ready-to-paste prompts for coding agents, schema docs for person queries & Purview audit logs, and sample specs for ROI estimation dashboards.",
    url: "https://microsoft.github.io/viva-insights-sample-code/frontier-analytics/",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/chat.svg`,
    addedOn: "2026-06-18",
    tech: ["Power BI", "AI-assisted"],
    domain: ["Impact & ROI", "Copilot & Agents", "Advanced / ML"],
    collections: ["Export"],
  },
  {
    id: "portable-audit-exporter",
    title: "Portable Audit eXporter (PAX)",
    description:
      "Portable exporter utilities for Purview audit data - parse, normalize, and prepare audit logs for downstream analytics and dashboarding.",
    url: "https://github.com/microsoft/PAX",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/file.svg`,
    addedOn: "2026-06-22",
    tech: ["Power BI", "AI-assisted"],
    domain: ["Copilot & Agents", "Impact & ROI"],
    collections: ["Export"],
  },
  {
    id: "network-analysis",
    title: "Network Analysis",
    description:
      "Organisational Network Analysis (ONA): visualise collaboration flows, identify influencers & connectors, map cross-team silos, and track M&A integration or remote-work patterns.",
    url: "https://microsoft.github.io/viva-insights-sample-code/network/",
    icon: DocumentBulletList24Regular,
    category: "Code",
    image: `${base}images/spot/plan.svg`,
    addedOn: "2026-06-05",
    tech: ["Python", "R", "Power BI"],
    domain: ["Adoption & Usage", "Impact & ROI"],
    collections: ["Analytics"],
  },
  {
    id: "copilot-causal-toolkit",
    title: "Copilot Causal Toolkit",
    description:
      "Estimate the causal effect of Copilot usage on workplace outcomes with Python and Jupyter notebooks using double machine learning.",
    url: "https://microsoft.github.io/viva-insights-sample-code/copilot-causal-toolkit/",
    icon: DocumentBulletList24Regular,
    image: `${base}images/spot/data-workflow.svg`,
    category: "Code",
    addedOn: "2026-08-06",
    tech: ["Python", "AI-assisted"],
    domain: ["Impact & ROI", "Copilot & Agents", "Advanced / ML"],
    collections: ["Analytics"],
  },
];

// Technology tag filters for the home "Sample Code" section. "Featured" (default)
// shows all; mirrors the Template Library home impact chips.
export const codeHomeTechFilters = [
  "Featured",
  "Python",
  "R",
  "Power BI",
  "AI-assisted",
] as const;
export type CodeHomeTechFilter = (typeof codeHomeTechFilters)[number];

// "Technology" filter tags for the dedicated Sample Code page ("All" shows all).
export const codeTechFilters = [
  "All",
  "Python",
  "R",
  "Power BI",
  "AI-assisted",
] as const;
export type CodeTechFilter = (typeof codeTechFilters)[number];

// "Domain" filter tags for the dedicated Sample Code page ("All" shows all).
export const codeDomainFilters = [
  "All",
  "Adoption & Usage",
  "Impact & ROI",
  "Copilot & Agents",
  "Advanced / ML",
] as const;
export type CodeDomainFilter = (typeof codeDomainFilters)[number];

export const research: ResearchItem[] = [
  {
    id: "agent-assisted-hours",
    title: "Agent assisted Hours",
    description:
      "Understand agent-assisted hours: how much time agents are helping teams reclaim, with a breakdown of impact across the organization.",
    url: `${base}agent-assisted-hours.html`,
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-07-23",
    domain: ["Business Value", "Productivity", "Agent Analytics"],
    contentType: ["Org wide", "Framework"],
  },
  {
    id: "new-agent-assisted-hours",
    title: "New Assisted Hours",
    description:
      "The refreshed agent-assisted hours view, an updated breakdown of the time agents are helping teams reclaim across the organization.",
    url: `${base}new-agent-assisted-hours.html`,
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-07-24",
    domain: ["Business Value", "Productivity", "Agent Analytics"],
    contentType: ["Org wide", "Framework"],
  },
  {
    id: "adoption-playbook",
    title: "Customer Adoption Playbook",
    description:
      "Microsoft Business Analytics adoption guide with best practices for rolling out analytics across your organization.",
    url: "https://adoption.microsoft.com/en-us/viva/insights/",
    icon: DocumentBulletList24Regular,
    kind: "Playbook",
    addedOn: "2026-06-30",
    domain: ["Copilot Adoption", "Productivity", "AI Transformation"],
    contentType: ["Org wide", "Framework"],
  },
  {
    id: "cowork-value-estimator",
    title: "Cowork Value Estimator Methodology",
    description:
      "Explore the methodology behind the Cowork Value Estimator for measuring collaboration impact.",
    url: "/CopilotAnalyticsLabs/Cowork_Methodology_2026-09.pdf",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-09-08",
    domain: ["Business Value", "Productivity", "AI Transformation"],
    contentType: ["Framework", "Benchmark"],
  },
  {
    id: "work-trend-index-2026",
    title: "Microsoft Work Trend Index Report 2026",
    description:
      "The latest annual Work Trend Index report: data-driven insights on how AI is reshaping work, productivity, and the future of organizations.",
    url: "https://assets-c4akfrf5b4d3f4b7.z01.azurefd.net/assets/2026/05/2026_Work_Trend_Index_Annual_Report_050526-7_69fc5b1c4e265.pdf",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-07-02",
    domain: ["AI Transformation", "Productivity"],
    contentType: ["Industry wide", "Benchmark"],
  },
  {
    id: "copilot-advanced-analytics",
    title: "Advanced Analysis Examples with Copilot Analytics",
    description:
      "A recipe book of analysis and visualisation examples for measuring Copilot adoption and impact, built for analytics leaders and data scientists.",
    url: "https://aka.ms/CopilotAdvancedAnalytics",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-06-20",
    domain: ["Copilot Adoption", "Agent Analytics", "Business Value"],
    contentType: ["Org wide", "Framework"],
  },
  {
    id: "getting-started-custom-analysis",
    title: "Getting Started with Custom Analysis in Copilot Analytics",
    description:
      "A tactical playbook for custom analysis, from planning your measurement programme and setting up Business Analytics to running queries and building an analysis playbook.",
    url: "https://adoption.microsoft.com/files/copilot/GettingStartedWithCustomAnalysisInCopilotAnalytics.pptx",
    icon: DocumentBulletList24Regular,
    kind: "Playbook",
    addedOn: "2026-06-10",
    domain: ["Copilot Adoption", "Productivity"],
    contentType: ["Org wide", "Framework"],
  },
  {
    id: "new-future-of-work",
    title: "The New Future of Work",
    description:
      "A research hub from Microsoft: controlled studies, real-world signals, and researcher perspectives on how AI is changing work.",
    url: "https://microsoft.github.io/nfw-reader/",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-05-15",
    domain: ["AI Transformation", "Productivity"],
    contentType: ["Industry wide"],
  },
  {
    id: "causal-impact-copilot-word",
    title: "How Copilot Changed the Pace of Work in Word",
    description:
      "A study of 72,000+ Word users reveals how sustained Copilot adoption changed the pace of work and introduces a new method to measure AI impact as products and people evolve together.",
    url: "https://microsoft.github.io/nfw-reader/posts/causal-impact-copilot",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-06-28",
    domain: ["Business Value", "Productivity"],
    contentType: ["Industry wide", "Benchmark"],
  },
  {
    id: "when-ai-met-the-meeting",
    title: "When AI Met the Meeting",
    description:
      "An in-depth exploration of how AI is transforming meetings, from preparation and real-time assistance to post-meeting insights and action items.",
    url: "https://microsoft.github.io/viva-insights-sample-code/articles/when-ai-met-the-meeting/",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-07-06",
    domain: ["Productivity", "AI Transformation"],
    contentType: ["Industry wide"],
  },
  {
    id: "ai-transformation-invisible-work",
    title: "AI and the Transformation of Invisible Work",
    description:
      "Interviews with 24 professionals show how AI is changing the communication, mentoring, feedback, and relationship-building work that formal job descriptions rarely capture.",
    url: "https://microsoft.github.io/nfw-reader/posts/beyond-the-org-chart",
    icon: DocumentBulletList24Regular,
    kind: "Research",
    addedOn: "2026-08-06",
    domain: ["AI Transformation", "Productivity"],
    contentType: ["Industry wide"],
  },
];
