export interface Metric {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface Engagement {
  id: string;
  slug: string;
  title: string;
  role: string;
  period: string;
  category: "AI & Automation" | "Ventures" | "Enterprise & SaaS" | "IoT & Real-Time";
  url?: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  architecture: string[];
  outcomes: string[];
  stack: string[];
}

export interface AdvisoryPillar {
  code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface WorkflowStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  example: string;
}

export const SITE_META = {
  domain: "moohit.in",
  brand: "M O O H I T",
  name: "Mohit Gupta",
  title: "Fractional CTO & Executive AI / Automation Consultant",
  company: "WorksNet Tech Innovation",
  email: "moohitgupta1@gmail.com",
  businessEmail: "contact@worksnet.in",
  phone: "+91-83570-51635",
  linkedin: "https://www.linkedin.com/in/moohit-gupta/",
  github: "https://github.com/guptamohitofficial",
  location: "United States & India (Global Remote)",
};

export const IMPACT_METRICS: Metric[] = [
  {
    value: 20,
    suffix: "K+",
    label: "Daily Active Users",
    detail: "API latency reduced from 60s+ to under 3s",
  },
  {
    value: 95,
    suffix: "%",
    label: "ETL Cost Reduction",
    detail: "Data pipeline spend cut from $10,000 to $500/mo",
  },
  {
    value: 100,
    suffix: "K+",
    label: "Daily IoT Events",
    detail: "Real-time telemetry via RabbitMQ, Pulsar & WebRTC",
  },
  {
    value: 2,
    suffix: "M+",
    label: "Users Impacted",
    detail: "Across SaaS, EdTech, Eldercare & Enterprise systems",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Workflow Audit",
    subtitle: "Identify the bottleneck, not the hype",
    description:
      "Every engagement begins by mapping where manual data entry, disconnected CRMs, or legacy APIs slow down decisions. AI is only deployed where it creates measurable operational leverage.",
    example: "Auditing multi-system pipelines to cut ETL overhead from $10K to $500/mo.",
  },
  {
    step: "02",
    title: "Agentic Architecture",
    subtitle: "Bounded autonomy with human oversight",
    description:
      "Designing specialized AI agents that plan actions, query live databases, and retain operational context—while enforcing strict permission boundaries, error recovery, and auditability.",
    example: "Multi-step agents for automated reporting, triage, and customer operations.",
  },
  {
    step: "03",
    title: "System Integration",
    subtitle: "Connect intelligence to existing tools",
    description:
      "Wiring AI and automation directly into PostgreSQL, message queues (RabbitMQ, Pulsar, Kafka), payment gateways, and internal web/desktop apps without forcing teams to rebuild from scratch.",
    example: "10-minute cross-site chatbot & analytics integrations with real-time WebSockets.",
  },
  {
    step: "04",
    title: "Measurable Execution",
    subtitle: "Speed, reliability, and clear ROI",
    description:
      "Shipping production-grade systems backed by CI/CD, TDD/BDD, and observability—turning multi-month roadmaps into weeks and saving teams 5+ to 40+ hours weekly.",
    example: "Refactoring legacy platforms so engineering teams ship in weeks, not months.",
  },
];

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    code: "01",
    title: "Fractional CTO & Technical Strategy",
    tagline: "Executive engineering leadership for seed to growth-stage companies.",
    description:
      "I step in as your technical partner to define system architecture, hire and mentor engineering teams (4–15+ engineers), refactor legacy bottlenecks, and align technology roadmaps with commercial outcomes.",
    deliverables: [
      "Architecture & Low-Level Design (LLD) blueprints",
      "Engineering team hiring, structure & code governance",
      "Legacy codebase refactoring for rapid delivery",
      "Microservice detachment & multi-tenant scaling plans",
    ],
  },
  {
    code: "02",
    title: "Agentic AI & Custom Workflows",
    tagline: "Connecting intelligence directly to business execution.",
    description:
      "Moving organizations beyond standalone chatbots to specialized AI agents that execute multi-step workflows across CRMs, internal databases, email, and operational tools with reliable human oversight.",
    deliverables: [
      "Custom AI Agents & tool-calling orchestration",
      "Automated daily intelligence & executive reporting",
      "Context-aware customer & operations automation",
      "Guardrails, permission boundaries & error recovery",
    ],
  },
  {
    code: "03",
    title: "Automated Integrations & Data Pipelines",
    tagline: "High-throughput systems that eliminate manual glue work.",
    description:
      "Engineering resilient ETL pipelines, event-driven message brokers, real-time telemetry, and third-party integrations that slash infrastructure costs and turn weeks-old data into instant decisions.",
    deliverables: [
      "RabbitMQ, Apache Pulsar & Kafka event pipelines",
      "WebSockets & WebRTC real-time communication",
      "Cost-optimized ETL & analytics architectures",
      "Stripe, RazorPay, OAuth & compliance feeds (GBFS/MDS)",
    ],
  },
  {
    code: "04",
    title: "Multi-Tenant SaaS & Cloud Infrastructure",
    tagline: "0-to-1 product builds engineered to scale to 1,000+ tenants.",
    description:
      "End-to-end product architecture and delivery for web, PWA, and desktop platforms—backed by automated CI/CD, containerization, and cloud infrastructure across AWS, Azure, and GCP.",
    deliverables: [
      "Full-stack Next.js, React, Django & Node.js/NestJS builds",
      "Docker & Kubernetes orchestration with CI/CD",
      "Automated testing (TDD, BDD, ATDD) & monitoring",
      "0-to-1 MVP launches to enterprise-ready platforms",
    ],
  },
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: "worksnet",
    slug: "worksnet-tech-innovation",
    title: "WorksNet Tech Innovation",
    role: "Founder & CEO",
    period: "Apr 2024 – Present",
    category: "AI & Automation",
    headlineMetric: "End-to-End Enterprise AI & SaaS Practice",
    summary:
      "Founded a process-driven software and AI automation consultancy delivering 0-to-1 MVPs, multi-tenant SaaS platforms, and practical agentic AI workflows for startups and MSMEs.",
    challenge:
      "Growing businesses struggle with fragmented tools, slow agency delivery, and AI experiments that never connect to real operational workflows.",
    architecture: [
      "Standardized CI/CD, Git commit-linked transparent delivery, and automated TDD/BDD/ATDD pipelines.",
      "Modular multi-tenant SaaS foundations using Next.js, NestJS, Django, PostgreSQL, and Docker/Kubernetes.",
      "Custom AI agent workflows integrating internal databases, CRMs, and automated reporting.",
    ],
    outcomes: [
      "Delivered production SaaS, APIs, and intelligent automation systems across multiple industries.",
      "Established engineering rigor with full technical documentation and application performance monitoring.",
    ],
    stack: ["Next.js", "Django", "Node.js", "AI Agents", "PostgreSQL", "Docker", "Kubernetes", "AWS/Azure"],
  },
  {
    id: "slooze",
    slug: "slooze-supply-chain",
    title: "Slooze — Supply Chain Platform",
    role: "Engineering Manager (Platform)",
    period: "2025",
    category: "Enterprise & SaaS",
    headlineMetric: "Months-Long Roadmap -> Weeks",
    summary:
      "Led platform architecture, engineering hiring, and a major legacy refactor for a scalable supply chain management and CRM/CMS platform.",
    challenge:
      "A monolithic legacy codebase and high database latency were slowing feature velocity to a crawl while blocking future scalability.",
    architecture: [
      "Refactored core legacy modules and optimized database queries to eliminate systemic latency.",
      "Architected clean service boundaries for future microservice detachment without halting product delivery.",
      "Built and mentored the engineering team while instituting technical strategy and release standards.",
    ],
    outcomes: [
      "Delivered in weeks what previously took months of engineering effort.",
      "Significantly reduced system latency and established a scalable platform foundation.",
    ],
    stack: ["System Architecture", "Database Optimization", "Microservices", "CRM/CMS", "Team Leadership"],
  },
  {
    id: "learn-place",
    slug: "learn-place-edtech",
    title: "Learn Place",
    role: "Founder, CEO & CTO",
    period: "Jan 2024 – Dec 2024",
    category: "Ventures",
    url: "https://learnplace.in",
    headlineMetric: "2,500+ Students & 75+ Teachers in 3 Months",
    summary:
      "Built an AI-powered, multi-tenant EdTech and school management platform automating daily administration, attendance, finance, and social media workflows.",
    challenge:
      "Schools were bogged down by manual administrative work, disconnected communication, and rigid legacy software incapable of supporting NEP 2023 workflows.",
    architecture: [
      "Designed a multi-tenant web and mobile architecture capable of scaling to 1,000+ schools on a single core.",
      "Integrated AI automation for routine educator tasks, social media management, and personalized student workflows.",
      "Built end-to-end modules for financial management, attendance, and evaluation.",
    ],
    outcomes: [
      "Adopted by 5 major schools within 3 months of launch.",
      "Automated daily workflows for 75+ teachers and served 2,500+ students.",
    ],
    stack: ["Multi-Tenant SaaS", "React", "Python/Django", "AI Automation", "PostgreSQL", "Mobile"],
  },
  {
    id: "iot-etl-consulting",
    slug: "high-scale-iot-etl",
    title: "High-Scale IoT, Fleet & ETL Systems",
    role: "Principal Consultant & Architect",
    period: "2020 – 2024",
    category: "IoT & Real-Time",
    headlineMetric: "$10K -> $500/mo ETL & 100K+ Daily Events",
    summary:
      "Architected real-time telemetry, compliance data feeds, and high-throughput APIs for global clients across mobility, SaaS, and analytics.",
    challenge:
      "Clients faced 60+ second API timeouts under 20,000+ daily active users, $10,000/month ETL bills, and strict US mobility compliance requirements.",
    architecture: [
      "Re-architected APIs and caching/query layers, dropping response times from 60+ seconds to under 3 seconds.",
      "Replaced bloated ETL infrastructure with lean, event-driven pipelines using RabbitMQ and Apache Pulsar.",
      "Implemented WebSockets & WebRTC for 100K+ daily IoT events and USA GBFS/MDS feeds for an 8,000+ electric fleet.",
    ],
    outcomes: [
      "95% reduction in monthly ETL & data pipeline costs ($10,000 down to $500).",
      "20,000+ daily active users served at <3s latency; 100K+ daily IoT device events processed reliably.",
      "Automated Docker/Kubernetes/AWS/Azure deployments saving 5+ engineering hours every week.",
    ],
    stack: ["RabbitMQ", "Apache Pulsar", "WebSockets", "WebRTC", "GBFS/MDS", "Docker", "Kubernetes", "Stripe/RazorPay"],
  },
  {
    id: "smart-change-hub",
    slug: "smart-change-hub",
    title: "Smart Change Hub",
    role: "Lead Software Engineer",
    period: "Jan 2023 – Sep 2024",
    category: "Enterprise & SaaS",
    url: "https://emsource.co.uk",
    headlineMetric: "100,000+ Users · 1-Minute Reporting",
    summary:
      "Engineered a privacy-conscious organizational productivity platform combining a Next.js web suite, Node.js backend, and Python desktop telemetry tracker.",
    challenge:
      "Enterprises needed real-time, multi-level productivity insights across distributed teams without intrusive delays or heavy reporting overhead.",
    architecture: [
      "Built a lightweight Python desktop activity tracker paired with a Node.js ingestion API and Next.js analytics dashboard.",
      "Designed 3-tier productivity scoring and automated 1-minute reporting pipelines.",
    ],
    outcomes: [
      "Scaled to 100,000+ users across enterprise deployments.",
      "Delivered real-time decision support while prioritizing data privacy and security.",
    ],
    stack: ["Next.js", "Node.js", "Python Desktop", "OpenAI API", "Analytics", "LLD"],
  },
  {
    id: "align-av",
    slug: "align-av",
    title: "Align AV — Global Asset Platform",
    role: "Lead Software Engineer",
    period: "Apr 2023 – Feb 2024",
    category: "Enterprise & SaaS",
    url: "https://alignav.com",
    headlineMetric: "25% Lost Asset Value Recovered",
    summary:
      "Architected an all-in-one cross-continent asset management platform replacing scattered spreadsheets with real-time valuation and location tracking.",
    challenge:
      "Organizations operating across countries were losing track of high-value hardware and depreciation schedules due to fragmented manual tracking.",
    architecture: [
      "Engineered location-based monitoring, automated depreciation tracking, and current-value assessment engines.",
      "Built role-based user accessibility and audit trails for distributed operations.",
    ],
    outcomes: [
      "Recovered 25% of previously lost asset value for client organizations.",
      "Eliminated spreadsheet-based asset reconciliation across international teams.",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Geolocation", "LLD"],
  },
  {
    id: "haki-care",
    slug: "haki-care-eldercare",
    title: "Haki Care — Eldercare & Health Analytics",
    role: "Co-Founder & CTO",
    period: "Dec 2020 – Aug 2021",
    category: "Ventures",
    headlineMetric: "2x Improvement in Care Delivery Outcomes",
    summary:
      "Co-founded and built a 0-to-1 Django REST + React PWA eldercare platform featuring vital analytics, conflict-free scheduling, and 1-on-1 video consultations.",
    challenge:
      "Offline eldercare partners lacked unified patient vital tracking and remote doctor-to-care-center consultation tools.",
    architecture: [
      "Shipped 0-to-1 MVP using Django REST Framework and React Progressive Web App (PWA).",
      "Built a live appointment scheduler, vital-sign health analytics, and WebRTC-based 1-on-1 video consultancy.",
    ],
    outcomes: [
      "Partnered with a leading NGO in the offline eldercare market.",
      "Improved doctor comprehension and care delivery outcomes by 2x.",
    ],
    stack: ["Django REST", "React PWA", "WebRTC", "Health Analytics", "PostgreSQL"],
  },
  {
    id: "my-inbox",
    slug: "my-inbox-ai",
    title: "My Inbox — AI Daily Email Digest",
    role: "Creator & Architect",
    period: "2024",
    category: "AI & Automation",
    url: "https://myinbox.worksnet.in",
    headlineMetric: "Idea to Production in 24 Hours",
    summary:
      "Built and shipped an AI-powered daily email summarization tool with a 30-second signup flow, saving busy executives over an hour every day.",
    challenge:
      "Founders and operators drown in inbox noise and miss critical threads between meetings.",
    architecture: [
      "Rapid 24-hour end-to-end build with OAuth email ingestion and automated AI summarization pipelines.",
      "Zero-friction 30-second onboarding designed for immediate daily utility.",
    ],
    outcomes: [
      "Saves users 1+ hour daily while ensuring zero critical emails are missed.",
    ],
    stack: ["AI Summarization", "OAuth", "Automation", "Next.js", "Background Processing"],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    name: "Fractional CTO Retainer",
    cadence: "Monthly · Ongoing",
    idealFor: "Seed to Series A founders & MSMEs needing senior technical ownership.",
    includes: [
      "Architecture & roadmap ownership",
      "Engineering hiring, code reviews & sprint governance",
      "Weekly executive syncs & vendor/cloud optimization",
      "Direct Slack/async access for critical decisions",
    ],
  },
  {
    name: "AI & Architecture Audit Sprint",
    cadence: "2–3 Weeks · Fixed Scope",
    idealFor: "Teams with slow APIs, rising cloud/ETL bills, or unclear AI automation ROI.",
    includes: [
      "Deep-dive codebase, database & latency audit",
      "Agentic AI opportunity & workflow feasibility map",
      "Cost-reduction & microservice detachment blueprint",
      "Executive readout with prioritized 90-day execution plan",
    ],
  },
  {
    name: "0-to-1 Product & Automation Build",
    cadence: "4–12 Weeks · Milestone-Based",
    idealFor: "Launching a multi-tenant SaaS, custom AI agent system, or enterprise integration.",
    includes: [
      "Full-stack architecture & production delivery via WorksNet",
      "CI/CD, automated testing & technical documentation",
      "Custom integrations (CRMs, payments, IoT, webhooks)",
      "Clean handover or ongoing maintenance retainer",
    ],
  },
];

export const TECH_MATRIX = [
  {
    domain: "AI & Agentic Systems",
    items: ["OpenAI API", "Tool-Calling Agents", "Workflow Orchestration", "Automated Reporting", "Context Memory Patterns"],
  },
  {
    domain: "Backend & Data",
    items: ["Python", "Django REST Framework", "FastAPI / Flask", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "Elasticsearch"],
  },
  {
    domain: "Frontend & Platforms",
    items: ["Next.js", "React", "TypeScript", "Angular", "Progressive Web Apps (PWA)", "Python Desktop Apps"],
  },
  {
    domain: "Streaming, Cloud & DevOps",
    items: ["RabbitMQ", "Apache Pulsar", "Kafka", "WebSockets", "WebRTC", "Docker", "Kubernetes", "AWS / Azure / GCP", "CI/CD & TDD/BDD"],
  },
];
