/**
 * Edit these before you share the site. Every CTA reads from here.
 */
export const site = {
  displayName: "Ashwini Kumar",
  brand: "Ashwini Kumar",
  role: "Senior Product Engineer",
  tagline: "Full-Stack Development | AI Engineering | Test Automation",
  headline:
    "Building reliable software, intelligent AI applications, and scalable automation solutions.",
  summary:
    "I build scalable enterprise applications, full-stack products and AI-powered software solutions. With 5+ years of software engineering experience, I work across frontend, backend, AI integrations and automation to deliver practical, production-focused software.",
  email: "ashwin.17tha@outlook.com",
  emailSecondary: "ashwin.kumar90frd@gmail.com",
  emailAlt: "ashwin.17tha@gmail.com",
  /** Digits only, country code included */
  whatsapp: "918792124129",
  phoneDisplay: "+91 8792124129",
  linkedin: "https://www.linkedin.com/in/ashwini-kumar-318362148/",
  github: "https://github.com/ashwinikumar95",
  playwrightRepo: "https://github.com/ashwinikumar95/enterprise-playwright",
  playwrightCi: "https://github.com/ashwinikumar95/enterprise-playwright/actions",
  workflowRepo: "https://github.com/ashwinikumar95/workflow",
  resumePath: "/Ashwini-Kumar-Resume.pdf",
  portraitPath: "/profile.png",
  location: "Bengaluru, India",
  siteUrl: "https://portfolio.sarvmilan.com",
} as const;

export function whatsappHref(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Hi Ashwini, I saw your portfolio. I would like to discuss a software, AI, or Playwright automation project.",
  );
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

export const impactStats = [
  {
    value: "~50%",
    label: "Application performance improvement",
    detail:
      "Migrated Syncfusion-based components to reusable in-house frameworks across 15+ screens at Vxceed Software Solutions.",
  },
  {
    value: "~30%",
    label: "Licensing cost reduction",
    detail:
      "Reduced third-party UI licensing costs through the same in-house component migration at Vxceed.",
  },
  {
    value: "~60%",
    label: "Regression coverage improvement",
    detail:
      "Implemented Playwright end-to-end automation and improved regression coverage in collaboration with product, QA, and backend teams.",
  },
] as const;

export const experience = [
  {
    company: "Vxceed Software Solutions",
    title: "Senior Product Engineer",
    location: "Bengaluru, India",
    duration: "September 2022 – Present",
    summary: "Enterprise SaaS product development across frontend, automation, and delivery.",
    bullets: [
      "Architected and developed enterprise frontend solutions using Vue.js, React.js, Pinia, Redux and REST APIs.",
      "Delivered reusable frontend components and scalable business workflows across multiple modules.",
      "Migrated Syncfusion-based components to reusable in-house frameworks across 15+ screens.",
      "Improved application performance by approximately 50% and reduced licensing costs by approximately 30%.",
      "Implemented Playwright end-to-end automation and improved regression coverage by approximately 60%.",
      "Collaborated with product managers, designers, QA engineers and backend developers in Agile Scrum teams.",
    ],
  },
  {
    company: "Rhibhus Infosystem",
    title: "Software Engineer",
    location: "Bengaluru, India",
    duration: "December 2021 – August 2022",
    summary: "Responsive React applications and API-driven product features.",
    bullets: [
      "Developed responsive React.js applications using JavaScript.",
      "Built reusable component architecture, improving maintainability and accelerating feature delivery by approximately 30%.",
      "Integrated 10+ REST APIs and real-time data interfaces.",
      "Worked with backend teams to improve application responsiveness.",
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Programming",
    items: ["JavaScript", "TypeScript", "Python", "C#", "SQL"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Vue.js",
      "Redux",
      "Pinia",
      "React Native",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Vite",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Mongoose",
      "Prisma",
      "JWT",
    ],
  },
  {
    title: "AI Engineering",
    items: [
      "LangChain",
      "LangGraph",
      "OpenAI API",
      "RAG",
      "ChromaDB",
      "Embeddings",
      "Vector databases",
      "AI agents",
      "Prompt engineering",
      "Document intelligence",
    ],
  },
  {
    title: "Automation and tools",
    items: [
      "Playwright",
      "Git",
      "GitHub",
      "Docker",
      "Redis",
      "BullMQ",
      "Axios",
      "Jira",
      "CI/CD",
      "Agile Scrum",
    ],
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    detail: "Understand the problem, constraints, deadline, and success criteria.",
  },
  {
    step: "02",
    title: "Scope",
    detail: "Agree on deliverables, exclusions, timeline, and a written quotation.",
  },
  {
    step: "03",
    title: "Development",
    detail: "Implement the agreed solution with clear progress updates.",
  },
  {
    step: "04",
    title: "Testing",
    detail: "Validate functionality, quality, and the acceptance criteria before handoff.",
  },
  {
    step: "05",
    title: "Delivery",
    detail: "Provide source, documentation, deployment support, and a short walkthrough.",
  },
] as const;

export const packages = [
  {
    id: "rag",
    name: "RAG chatbot",
    blurb:
      "A document-based AI assistant that answers from your PDFs, docs, or website so teams stop repeating the same questions.",
    price: "From ₹8,000",
    delivery: "3 to 7 days",
    outcomes: [
      "PDF, DOCX, and URL ingestion for grounded answers",
      "Retrieval and semantic search over your content",
      "Simple web embed or shareable link",
      "One revision round included",
    ],
    cta: "Discuss Your Project",
  },
  {
    id: "playwright",
    name: "Playwright Automation Setup Pilot",
    blurb:
      "Framework setup for 5–10 agreed critical user journeys, with CI execution, Allure reporting, and handover.",
    price: "From ₹5,000",
    delivery: "Scoped after the brief",
    outcomes: [
      "Reusable Playwright + TypeScript framework",
      "Critical user journey automation with Page Object Model fixtures",
      "GitHub Actions CI runs plus Allure reports",
      "Source and handover notes your team can extend",
    ],
    cta: "Request a Quote",
  },
  {
    id: "web",
    name: "Small web app",
    blurb:
      "Frontend, backend APIs, database integration, and authentication when you need a focused product surface live quickly.",
    price: "From ₹7,000",
    delivery: "3 to 7 days",
    outcomes: [
      "Frontend and backend API implementation",
      "Database integration and authentication as scoped",
      "Testing support and source ownership",
      "Deployed on Vercel or your host",
    ],
    cta: "Start a Conversation",
  },
] as const;

export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectProofLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  visibility: "Public project" | "Private project";
  status: "Prototype" | "Open-source framework" | "Private application";
  stack: string;
  summary: string;
  problem: string;
  built: string;
  contribution: string;
  capabilities: readonly string[];
  evidence: string;
  outcome?: string;
  proofLinks?: readonly ProjectProofLink[];
  images?: readonly ProjectImage[];
  ctaMessage: string;
  ctaLabel: string;
};

/**
 * Selected work must only list projects with real, non-placeholder evidence.
 * Placeholder PNGs under public/work must not be referenced as product screenshots.
 */
export const projects: readonly Project[] = [
  {
    slug: "playwright",
    name: "Playwright automation framework",
    visibility: "Public project",
    status: "Open-source framework",
    stack: "Playwright, TypeScript, GitHub Actions, Allure",
    summary:
      "A reusable multi-application Playwright automation framework for reliable end-to-end testing and CI reporting.",
    problem:
      "Teams need a maintainable way to automate critical journeys across applications without starting from a blank Playwright project each time.",
    built:
      "A multi-app framework with authentication and storage-state projects, Page Object Model fixtures, CSV-driven cases, Allure reporting, and GitHub Actions CI.",
    contribution:
      "Designed and implemented the reusable framework, smoke suites, CI workflow, and release evidence for local demo applications.",
    capabilities: [
      "Automation Demo: 8 smoke tests passed",
      "Support Desk: 7 smoke tests passed",
      "15 verified smoke tests across demo apps",
      "Authentication and storage-state projects",
      "Page Object Model fixtures",
      "CSV-driven test cases",
      "GitHub Actions CI and Allure reports",
      "Clean-clone bootstrap verification (release v0.2.0)",
    ],
    evidence:
      "Public repository with green GitHub Actions runs and Allure report screenshots captured from those smoke suites.",
    proofLinks: [
      {
        label: "Proof-of-work case study",
        href: "/proof-of-work/playwright-automation",
      },
      { label: "Public GitHub repo", href: site.playwrightRepo },
      { label: "GitHub Actions CI", href: site.playwrightCi },
    ],
    images: [
      {
        src: "/work/playwright/automation-allure.png",
        alt: "Allure report for Automation Demo: 8 test cases, 100% passed",
      },
      {
        src: "/work/playwright/support-desk-allure.png",
        alt: "Allure report for Support Desk: 7 test cases, 100% passed",
      },
      {
        src: "/work/playwright/github-actions.png",
        alt: "GitHub Actions workflow runs showing green CI for enterprise-playwright",
      },
    ],
    ctaMessage:
      "Hi Ashwini, I saw your Playwright automation framework. Can we discuss a Playwright Automation Setup Pilot?",
    ctaLabel: "Discuss Your Project",
  },
  {
    slug: "workflow",
    name: "Workflow Builder",
    visibility: "Public project",
    status: "Prototype",
    stack: "React, Vite, XYFlow, Node.js, Express.js, MongoDB, Mongoose, Redis, BullMQ",
    summary:
      "A full-stack workflow automation platform for drag-and-drop workflow creation, execution tracking, and background job processing.",
    problem:
      "Building multi-step automations needs a visual editor, durable job execution, and observable run history—not ad-hoc scripts alone.",
    built:
      "A visual workflow editor with draft/publish lifecycle, webhook and cron triggers, JWT-secured APIs, Redis/BullMQ workers, Slack notifications, and per-run step logs.",
    contribution:
      "Implemented the full-stack system: React/XYFlow editor, Express APIs, execution engine, queue worker, and scheduling.",
    capabilities: [
      "Visual workflow editor with XYFlow",
      "Draft, publish, and run lifecycle",
      "Webhook, cron, and manual triggers",
      "REST APIs with JWT authentication",
      "Background jobs with Redis and BullMQ",
      "HTTP, condition, delay, and Slack notify nodes",
      "Run history with step-level logs",
    ],
    evidence:
      "Public GitHub repository and genuine product screenshots from the project documentation. Resume notes approximately 40% improvement in asynchronous task execution efficiency for this build—an internal project outcome, not an independent benchmark.",
    outcome:
      "Public prototype with documented editor, trigger, and run-history flows. Not presented as a customer-facing production SaaS.",
    proofLinks: [{ label: "Public GitHub repo", href: site.workflowRepo }],
    images: [
      {
        src: "/work/workflow/09-canvas.png",
        alt: "Workflow Builder canvas with connected automation nodes",
      },
      {
        src: "/work/workflow/05-editor.png",
        alt: "Workflow Builder editor showing node configuration",
      },
      {
        src: "/work/workflow/12-runs.png",
        alt: "Workflow Builder run history with execution status",
      },
    ],
    ctaMessage:
      "Hi Ashwini, I saw your Workflow Builder project. Can we discuss a similar full-stack automation build?",
    ctaLabel: "Request a Quote",
  },
  {
    slug: "sarvdocs",
    name: "SarvDocs RAG application",
    visibility: "Private project",
    status: "Private application",
    stack: "Python, FastAPI, LangChain, LangGraph, ChromaDB, OpenAI, Docker",
    summary:
      "An AI-powered document question-answering application that retrieves relevant information from uploaded documents and websites to generate contextual responses.",
    problem:
      "Teams need accurate answers grounded in their own documents and websites rather than generic model responses.",
    built:
      "A RAG pipeline with PDF, DOCX, and URL ingestion, chunking, embeddings, vector search, LangGraph conversational memory, streaming responses, multi-tenant access keys, and Docker packaging.",
    contribution:
      "Designed and implemented the ingestion pipeline, retrieval stack, conversation memory, streaming API, tenant isolation keys, and containerized deployment configuration.",
    capabilities: [
      "PDF and DOCX ingestion",
      "Website URL ingestion",
      "Document chunking and embeddings",
      "Vector search with ChromaDB",
      "Contextual question answering",
      "LangGraph conversational memory",
      "Streaming responses",
      "Multi-tenant access keys",
      "Docker-based deployment",
    ],
    evidence:
      "Verified against the private implementation. Public repository and live demo links are intentionally omitted. A previous Railway deployment is no longer available.",
    outcome:
      "Private technical case study only. Not presented as a public live demo or client production deployment.",
    ctaMessage:
      "Hi Ashwini, I am interested in a RAG / document AI assistant similar to your SarvDocs work. Can we discuss scope?",
    ctaLabel: "Start a Conversation",
  },
] as const;

export const faqItems = [
  {
    q: "How do we start?",
    a: "Message on WhatsApp or email with your goal and deadline. We agree on scope and price in writing, then you pay 50% advance before work begins.",
  },
  {
    q: "What do you need from me?",
    a: "For a chatbot: PDFs or a site URL. For Playwright automation: the app URL, login approach, and 5–10 critical user journeys. For a web app: a short brief and any brand assets.",
  },
  {
    q: "How fast can you deliver?",
    a: "Most RAG and small web projects ship in 2 to 7 days once scope and advance are clear. A Playwright Automation Setup Pilot is scoped after the brief. Larger apps take longer and we say so upfront.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. Indian clients can pay by UPI or bank transfer. International work can go through Upwork or another agreed method.",
  },
  {
    q: "What if I am not happy with the result?",
    a: "Each package includes one revision round against the written scope. Extra changes are quoted before they start.",
  },
  {
    q: "Will I own the code?",
    a: "Yes. After final payment you own the deliverables for the agreed scope, unless we use a third party license that must stay attributed.",
  },
] as const;
