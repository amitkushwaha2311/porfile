export interface Project {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: 'Verification & Governance' | 'AI & Agents' | 'Full-Stack & Systems' | 'Hackathons';
  doors: string[];
  problem: string;
  description: string;
  architecture: string[];
  stack: string[];
  features: string[];
  contribution: string;
  githubUrl: string;
  liveUrl?: string;
  badge?: string;
  isFork?: boolean;
  accentColor: string;
}

export interface SkillDoor {
  id: string;
  index: string;
  title: string;
  plateLabel: string;
  tagline: string;
  description: string;
  doorColor: string;
  motif: 'nodes' | 'layers' | 'spark' | 'terminal' | 'grid';
  skills: string[];
  deliverables: string[];
  projectIds: string[];
}

export interface StoryMilestone {
  id: string;
  index: string;
  year: string;
  dateRange: string;
  phase: string;
  title: string;
  locationOrContext: string;
  summary: string;
  details: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    evidence: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  specialization?: string;
  score?: string;
  periodOrStatus: string;
  summary: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issuedDate?: string;
  credentialId?: string;
  focus: string;
  credentialUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year?: string;
  status: string;
  description: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface HackathonItem {
  id: string;
  event: string;
  projectTitle: string;
  roleOrType: string;
  summary: string;
  stack: string[];
  repoUrl: string;
}

export const PROFILE = {
  name: 'Amit Kushwaha',
  firstName: 'Amit',
  headline: "Hi, I'm Amit.",
  subheadline:
    'I build intelligent systems, software products, and experiences that solve real problems.',
  designations: [
    'AI/ML Developer',
    'Full-Stack Developer',
    'Software Engineer',
    'Generative AI Enthusiast',
    'Independent Project Builder',
  ],
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Parul University',
  },
  status: 'Open to AI/ML & Software Engineering Collaborations',
  location: 'India · Parul University',
  photoUrl: '/amit-kushwaha.jpg',
  github: 'https://github.com/amitkushwaha2311',
  linkedin: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  interests: [
    'Artificial Intelligence & Machine Learning',
    'Generative AI & AI Agents',
    'NLP & RAG',
    'Full-Stack Development',
    'Software Architecture',
    'System Design & Verification',
  ],
};

export const SKILL_DOORS: SkillDoor[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    plateLabel: 'AI & MACHINE\nLEARNING',
    tagline: 'DETERMINISTIC REASONING & CAUSAL MODELS',
    description:
      'Intelligent systems that move beyond black-box predictions—combining semantic contracts, causal dependency modeling, and verifiable evidence.',
    doorColor: '#1E2D44',
    motif: 'nodes',
    skills: ['Python', 'Machine Learning', 'NLP', 'Causal Modeling', 'Semantic Verification'],
    deliverables: [
      'Intent discovery & semantic contract compilation',
      'Causal dependency & cascade failure modeling',
      'NLP & federated climate intelligence pipelines',
      'Deterministic, provenance-aware verification',
      'Reproducible evaluation & safety guardrails',
    ],
    projectIds: ['sva', 'causal', 'aero-brics'],
  },
  {
    id: 'full-stack',
    index: '02',
    title: 'Full-Stack Development',
    plateLabel: 'FULL-STACK\nDEVELOPMENT',
    tagline: 'END-TO-END FROM API SCHEMA TO LIVE PRODUCT',
    description:
      'Web platforms, APIs, and interactive products built end to end: from async database schemas and RBAC to responsive TypeScript interfaces.',
    doorColor: '#442B40',
    motif: 'layers',
    skills: ['TypeScript', 'React 18/19', 'Next.js 15/16', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    deliverables: [
      'Next.js 15/16 & React 18/19 TypeScript interfaces',
      'FastAPI async backends & REST API architecture',
      'PostgreSQL 16, Prisma & SQLAlchemy 2.0 schemas',
      'Authentication, RBAC & atomic transactions',
      'CI/CD deployment on Vercel & Netlify',
    ],
    projectIds: ['inkloom-sentinel', 'life-os', 'saas-kit', 'bricsss'],
  },
  {
    id: 'genai-agents',
    index: '03',
    title: 'Generative AI & Agents',
    plateLabel: 'GENERATIVE AI\n& AGENTS',
    tagline: 'RAG PIPELINES & GOVERNED AUTONOMY',
    description:
      'Governed AI agents, retrieval pipelines, and multi-provider routing layers engineered with runtime scope attenuation and safety guardrails.',
    doorColor: '#5B6D56',
    motif: 'spark',
    skills: ['Generative AI', 'RAG', 'AI Agents', 'Agent Authorization', 'Multi-Provider Routing'],
    deliverables: [
      'Retrieval-Augmented Generation & citation grounding',
      'Runtime scope attenuation for delegated agents',
      'Real-time fintech PII & prompt-injection defense',
      'Multi-provider LLM routing & fallback orchestration',
      'Autonomous customer & developer workflow agents',
    ],
    projectIds: ['delegate-x', 'sentinel-ai', 'projectpilot'],
  },
  {
    id: 'software-eng',
    index: '04',
    title: 'Software Engineering',
    plateLabel: 'SOFTWARE\nENGINEERING',
    tagline: 'CLEAN BOUNDARIES, RBAC & TESTABLE CODE',
    description:
      'Modular software architecture with Alembic migrations, least-privilege RBAC, append-only audit trails, and automated test suites.',
    doorColor: '#8B4E32',
    motif: 'terminal',
    skills: ['Python', 'Java', 'C++', 'SQL', 'Pytest / Unittest', 'REST APIs'],
    deliverables: [
      'Modular domain boundaries & RFC 7807 error handling',
      'Server-enforced least-privilege RBAC',
      'Append-only security & governance audit trails',
      'Sequential Alembic database migrations',
      'Automated Pytest, Unittest & Vitest suites',
    ],
    projectIds: ['delegate-x', 'sva', 'inkloom-sentinel'],
  },
  {
    id: 'system-arch',
    index: '05',
    title: 'System Architecture',
    plateLabel: 'SYSTEM\nARCHITECTURE',
    tagline: 'RESILIENCE GRAPHS & CONTAINERIZED INFRA',
    description:
      'Cyber-physical simulation engines, fail-closed verification pipelines, and Dockerized enterprise platforms.',
    doorColor: '#2B313B',
    motif: 'grid',
    skills: ['System Design', 'Verification Architecture', 'Docker', 'PostgreSQL 16', 'Odoo 20.0'],
    deliverables: [
      'Fail-closed verification & provenance pipelines',
      'Cyber-physical resilience & counterfactual graphs',
      'Docker & Docker Compose V2 containerization',
      'Operational liveness & readiness health probes',
      'Enterprise ERP & subscription state modeling',
    ],
    projectIds: ['causal', 'sva', 'brightloop'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'sva',
    repoName: 'SVA',
    title: 'SVA — Semantic Verification Architecture',
    subtitle: 'Deterministic, provenance-aware software verification pipeline',
    category: 'Verification & Governance',
    doors: ['ai-ml', 'system-arch'],
    problem:
      'Conventional test suites only confirm whether code executes or predefined assertions pass—they do not verify whether a software system actually fulfills its intended semantics across code, configuration, APIs, and documentation.',
    description:
      'SVA is a deterministic, provenance-aware verification architecture that analyzes a repository, discovers software intent, compiles explicit semantic contracts, collects observable evidence, and executes verification under fail-closed security constraints to produce explainable results.',
    architecture: [
      'Intent Discovery & Explicit Semantic Representation',
      'Semantic Contract Compilation & Ambiguity Detection',
      'Provenance-Aware Evidence Collection Pipeline',
      'Fail-Closed Rule-Based Verification Engine',
    ],
    stack: ['Python', 'Deterministic Rule Engine', 'Semantic Contracts', 'Vercel'],
    features: [
      'Deterministic verification without probabilistic guesswork',
      'Explicit semantic representations across code, docs, and config',
      'Provenance-aware evidence linking every verdict to source artifacts',
      'Fail-closed security behavior with explainable verification outputs',
    ],
    contribution:
      'Designed and implemented the end-to-end Semantic Verification Architecture, verification pipeline, and deployed the live SVA web application.',
    githubUrl: 'https://github.com/amitkushwaha2311/SVA',
    liveUrl: 'https://sva-gpoy3udbh-amitkushwaha2311.vercel.app/',
    badge: 'Live Demo',
    accentColor: '#B0924F',
  },
  {
    id: 'inkloom-sentinel',
    repoName: 'Inkloom_S',
    title: 'Inkloom Sentinel',
    subtitle: 'Full-stack AI brand governance & policy compliance platform',
    category: 'Verification & Governance',
    doors: ['full-stack', 'software-eng'],
    problem:
      'Marketing and corporate teams lack an evidence-backed pre-release gate to verify content against versioned brand guidelines and regulatory policies.',
    description:
      'Inkloom Sentinel is a modular, multi-phase brand governance platform combining a deterministic rule engine, semantic review workflows, immutable submission revision history, and provenance audit analytics.',
    architecture: [
      'FastAPI v1 REST Layer with Request ID Tracing & Rate Limiting',
      'Async SQLAlchemy 2.0 + Alembic Sequential Migrations (Phases 1–8)',
      'SSRF-Protected Evidence Fetching & RFC 7807 Error Envelope',
      'React 18 + TypeScript + Vite + Tailwind CSS Governance Dashboard',
    ],
    stack: ['Python 3.11+', 'FastAPI', 'SQLAlchemy 2.0', 'Pydantic v2', 'Alembic', 'React 18', 'TypeScript', 'Tailwind CSS'],
    features: [
      'Workspace CRUD with RBAC membership management',
      'Versioned brand policy lifecycle & guideline management',
      'Immutable submission revision history & deterministic rule verification',
      'Semantic review engine, unified corrections, and audit analytics timeline',
    ],
    contribution:
      'Architected and built the complete multi-phase backend (auth, workspaces, policies, verification, evidence, audit) and React/TypeScript frontend.',
    githubUrl: 'https://github.com/amitkushwaha2311/Inkloom_S',
    liveUrl: 'https://inkloom-s.vercel.app/',
    badge: 'Live Demo',
    accentColor: '#8B6F47',
  },
  {
    id: 'causal',
    repoName: 'CASAUL',
    title: 'CAUSAL — Causal Resilience & Intervention Engine',
    subtitle: '"See the cascade before it happens" — cyber-physical resilience platform',
    category: 'Full-Stack & Systems',
    doors: ['ai-ml', 'software-eng', 'system-arch'],
    problem:
      'Interconnected cyber-physical infrastructures (power, water, telecom, transport) suffer cascading failures that reactive monitoring detects too late.',
    description:
      'CAUSAL is a domain-independent intelligence platform designed to observe infrastructure dependencies, model causal relationships, predict cascading failures, and simulate counterfactual interventions with strict human oversight.',
    architecture: [
      'Monorepo: Next.js 15 App Router Web + FastAPI Python 3.13 API',
      'PostgreSQL 16 + Async SQLAlchemy 2 + Alembic + Shared TS Types',
      'Server-Enforced Least-Privilege RBAC (VIEWER, ANALYST, APPROVER, ADMIN)',
      'Append-Only Security Audit Trail & Operational Health Probes',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript 5', 'Python 3.13', 'FastAPI', 'PostgreSQL 16', 'Three.js / R3F', 'Tailwind CSS'],
    features: [
      'Observe → Understand → Cause → Predict → Counterfactual → Verify workflow',
      'Authentic principal derivation discarding client-supplied identity claims',
      'Strictly simulation-only interventions requiring human approval',
      'Real liveness (/health/live) and database readiness (/health/ready) probes',
    ],
    contribution:
      'Engineered Phases 1–9 covering identity, RBAC, append-only audit integrity, causal simulation workflows, and full-stack monorepo infrastructure.',
    githubUrl: 'https://github.com/amitkushwaha2311/CASAUL',
    liveUrl: 'https://casaul-psi.vercel.app/',
    badge: 'Live Demo',
    accentColor: '#5B7065',
  },
  {
    id: 'delegate-x',
    repoName: 'Delegate',
    title: 'DELEGATE-X',
    subtitle: 'Runtime authorization layer for delegated AI-agent actions',
    category: 'AI & Agents',
    doors: ['genai-agents', 'software-eng'],
    problem:
      'Autonomous AI agents often operate with overly broad permissions, lacking deterministic runtime scope attenuation and revocable delegation chains.',
    description:
      'Built for Coderelay 5.0, DELEGATE-X provides a deterministic delegation engine, FastAPI backend, React/TypeScript control dashboard, and a Solidity delegation registry starter to enforce least-privilege agent authority.',
    architecture: [
      'Deterministic Python Delegation Engine & FastAPI Service',
      'React + TypeScript Authorization & Audit Dashboard',
      'Solidity Delegation Registry Smart Contract Starter',
      'Automated Unittest Suite for Scope Attenuation & Revocation Cascade',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Solidity', 'Unittest'],
    features: [
      'Controller approval and least-privilege scope attenuation',
      'Expiry enforcement and cascading revocation across delegated chains',
      'Interactive demo scenario walkthrough and audit event stream',
      'Unit-tested delegation authority and boundary checks',
    ],
    contribution:
      'Built the deterministic delegation engine, REST API, unit tests, and React/TypeScript dashboard for Coderelay 5.0.',
    githubUrl: 'https://github.com/amitkushwaha2311/Delegate',
    liveUrl: 'https://delegate-chi-indol.vercel.app/app',
    badge: 'Live Demo',
    accentColor: '#7A5C43',
  },
  {
    id: 'brightloop',
    repoName: 'odoo-flux-hackathon-2026',
    title: 'Brightloop — Subscription Intelligence',
    subtitle: 'Enterprise subscription management platform on Odoo 20.0',
    category: 'Hackathons',
    doors: ['system-arch', 'full-stack'],
    problem:
      'Managing recurring subscription lifecycles, billing state, and operational intelligence requires tight ERP integration and reproducible deployment.',
    description:
      'Built during the Odoo Flux Hackathon 2026, Brightloop is a subscription intelligence platform engineered on Odoo 20.0 Community Edition, backed by PostgreSQL 16 and orchestrated with Docker Compose V2.',
    architecture: [
      'Odoo 20.0 Community Edition Application Server',
      'PostgreSQL 16 Persistent Relational Store',
      'Docker & Docker Compose V2 Containerized Stack',
    ],
    stack: ['Python', 'Odoo 20.0', 'PostgreSQL 16', 'Docker', 'Docker Compose V2'],
    features: [
      'Containerized, reproducible development and deployment workflow',
      'Subscription lifecycle modeling inside Odoo 20.0',
      'Environment-isolated credential and database configuration',
    ],
    contribution:
      'Developed the Brightloop subscription intelligence implementation and containerized Odoo 20.0 + PostgreSQL 16 architecture.',
    githubUrl: 'https://github.com/amitkushwaha2311/odoo-flux-hackathon-2026',
    badge: 'Odoo Flux Hackathon 2026',
    accentColor: '#6D5A72',
  },
  {
    id: 'life-os',
    repoName: 'LIFE-OS',
    title: 'LIFE//OS — RPG Life Progression System',
    subtitle: 'Server-authoritative gamified productivity & habit engine',
    category: 'Full-Stack & Systems',
    doors: ['full-stack'],
    problem:
      'Traditional habit trackers lack engaging feedback loops and atomic state consistency when turning daily goals into long-term progression.',
    description:
      'LIFE//OS transforms real-world quests and habits into an RPG progression system with XP, Gold, leveling, personal boss battles, behavioral traits, and cosmetics—powered by atomic Prisma transactions.',
    architecture: [
      'Next.js 16 App Router + React 19 + TypeScript',
      'Server-Authoritative RPG Engine via Atomic Prisma Transactions',
      'PostgreSQL + NextAuth.js (bcrypt Credentials Provider)',
      'Vanilla CSS Design Tokens + Framer Motion',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'NextAuth.js', 'Framer Motion'],
    features: [
      'Real-life quests, habit streaks, XP & Gold economy',
      'Personal boss battles and unlockable behavioral traits',
      'Cosmetic shop with seeded database items and atomic state updates',
    ],
    contribution:
      'Designed and built the full-stack Next.js 16 application, Prisma schema/seed, NextAuth authentication, and server-authoritative RPG engine.',
    githubUrl: 'https://github.com/amitkushwaha2311/LIFE-OS',
    liveUrl: 'https://life-os-alpha-seven.vercel.app/',
    badge: 'Live Demo',
    accentColor: '#9A6B4C',
  },
  {
    id: 'saas-kit',
    repoName: 'Saas-kit',
    title: 'LaunchAI — AI SaaS Starter Kit',
    subtitle: 'Production-ready React, TypeScript & Vite AI SaaS foundation',
    category: 'Full-Stack & Systems',
    doors: ['full-stack'],
    problem:
      'Shipping an AI SaaS product from scratch requires rebuilding streaming chat UI, auth flows, billing screens, and usage telemetry every time.',
    description:
      'LaunchAI is a full-featured React, TypeScript, and Vite SaaS starter kit providing a polished dashboard, streaming AI chat interface, auth pages, project management views, and SVG latency analytics.',
    architecture: [
      'React + TypeScript + Vite Modular SaaS Architecture',
      'Decoupled authService & AI Streaming Abstractions',
      'Project Management Grid/Table & Endpoint Modal',
      'Responsive SVG Usage & Latency Telemetry Charts',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Streaming AI chat with Markdown, syntax highlighting & keyboard shortcuts',
      'Complete auth flows (/login, /register, /forgot-password, /reset-password)',
      'Usage & latency analytics with responsive SVG charts',
    ],
    contribution:
      'Built the complete LaunchAI SaaS starter kit and deployed the live web application on Vercel.',
    githubUrl: 'https://github.com/amitkushwaha2311/Saas-kit',
    liveUrl: 'https://saas-kit-flame.vercel.app/',
    badge: 'Live Demo',
    accentColor: '#6A5B7B',
  },
  {
    id: 'bricsss',
    repoName: 'BRICS',
    title: 'BRICS InfraPulse AI',
    subtitle: 'Citizen-aligned infrastructure intelligence & Digital Public Good',
    category: 'Full-Stack & Systems',
    doors: ['full-stack'],
    problem:
      'Consolidating multilingual citizen infrastructure requests and aligning them with national deficit indices and public investment plans is fragmented.',
    description:
      'A scalable Digital Public Good platform concept that ingests citizen feedback across voice, text, and messaging channels and surfaces infrastructure demand hotspots for policymakers.',
    architecture: [
      'Omnichannel Multilingual Feedback Ingestion Concept',
      'Infrastructure Deficit & Hotspot Alignment Engine',
      'Interactive Policy & Priority Visualization UI',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Netlify'],
    features: [
      'Multilingual ingestion framing across 8+ regional languages',
      'Demand hotspot surfacing against infrastructure deficit indices',
      'Live web deployment on Netlify',
    ],
    contribution:
      'Designed and built the BRICS InfraPulse AI web platform and deployed it on Netlify.',
    githubUrl: 'https://github.com/amitkushwaha2311/BRICS',
    liveUrl: 'https://bricsss.netlify.app/',
    badge: 'Live Demo',
    accentColor: '#567568',
  },
  {
    id: 'omniroute',
    repoName: 'OmniRoute',
    title: 'OmniRoute — Free AI Gateway',
    subtitle: 'Unified TypeScript AI endpoint routing across 350+ providers',
    category: 'AI & Agents',
    doors: ['genai-agents'],
    problem:
      'Developers juggling multiple LLM providers and free-tier quotas face fragmented SDKs, rate-limit interruptions, and high token overhead.',
    description:
      'Forked and explored open-source MIT AI gateway providing a single unified endpoint across 350+ providers (90+ free tiers) with auto-fallback, 19 routing strategies, and token compression.',
    architecture: [
      'Unified TypeScript AI Proxy & Routing Layer',
      'Multi-Provider Auto-Fallback & Pool Budget Catalog',
      'Dashboard for Free-Tier Pool & Routing Observability',
    ],
    stack: ['TypeScript', 'AI Gateway', 'Multi-LLM Routing', 'MIT Open Source'],
    features: [
      'Single endpoint compatible with Claude Code, Codex, Cursor, and Cline',
      'Auto-fallback and 19 routing strategies across free-tier pools',
      'Token compression and recurring pool budget tracking',
    ],
    contribution:
      'Forked and studied the OmniRoute TypeScript gateway architecture for multi-provider LLM routing and free-tier orchestration.',
    githubUrl: 'https://github.com/amitkushwaha2311/OmniRoute',
    badge: 'Forked / Open Source',
    isFork: true,
    accentColor: '#52687A',
  },
  {
    id: 'projectpilot',
    repoName: 'Promptwar',
    title: 'ProjectPilot AI',
    subtitle: 'AI project idea generator & mentor for engineering students',
    category: 'AI & Agents',
    doors: ['full-stack', 'genai-agents'],
    problem:
      'Final-year engineering students struggle to conceive, scope, document, and defend complete software projects with structured guidance.',
    description:
      'ProjectPilot AI helps engineering students generate viable project ideas, plan architectures, and navigate implementation milestones—deployed live on Netlify.',
    architecture: [
      'Next.js 15 + TypeScript Frontend Application',
      'GitHub Actions CI Workflow & Netlify Deployment',
    ],
    stack: ['Next.js 15', 'TypeScript', 'CI/CD', 'Netlify'],
    features: [
      'Structured final-year project ideation and planning',
      'Automated CI pipeline via GitHub Actions',
      'Live production deployment on Netlify',
    ],
    contribution:
      'Built and deployed ProjectPilot AI with Next.js 15, TypeScript, and GitHub Actions CI.',
    githubUrl: 'https://github.com/amitkushwaha2311/Promptwar',
    liveUrl: 'https://projectpilotai.netlify.app',
    badge: 'Live Demo',
    accentColor: '#6E668A',
  },
  {
    id: 'sentinel-ai',
    repoName: 'Sentinal-Ai',
    title: 'Sentinel AI — Fintech Risk & Governance',
    subtitle: 'Real-time PII scrubbing & prompt-injection defense for fintech',
    category: 'Verification & Governance',
    doors: ['genai-agents', 'software-eng'],
    problem:
      'Fintech AI workflows risk exposing sensitive payment identifiers (UPI VPAs, PAN, Aadhaar, API keys) or succumbing to adversarial prompt injections.',
    description:
      'Sentinel AI is an AI risk governance and threat detection prototype tailored for fintech payment workflows, featuring real-time PII/token scrubbing and adversarial prompt trapping.',
    architecture: [
      'Real-Time Fintech PII & Token Scrubber',
      'Adversarial Prompt Injection & Limit Trapper',
      'Compliance-Oriented Safety Scoring Interface',
    ],
    stack: ['JavaScript', 'HTML/CSS', 'AI Safety', 'PII Detection'],
    features: [
      'Detects and masks UPI VPAs, Indian PAN, Aadhaar IDs, and live API keys',
      'Blocks adversarial prompt injections targeting refund/limit workflows',
      'Real-time governance telemetry and safety scoring',
    ],
    contribution:
      'Created Sentinel AI and designed the fintech-specific PII masking and prompt-defense rules.',
    githubUrl: 'https://github.com/amitkushwaha2311/Sentinal-Ai',
    accentColor: '#4A6B6E',
  },
  {
    id: 'aero-brics',
    repoName: 'clean-air',
    title: 'AERO-BRICS — Federated Climate AI',
    subtitle: 'Decentralized intelligence for hyper-local & cross-border air quality',
    category: 'Hackathons',
    doors: ['ai-ml', 'full-stack'],
    problem:
      'Sparse regulatory monitoring stations miss hyper-local nocturnal industrial venting, agricultural stubble burning, and trans-boundary smog plumes.',
    description:
      'AERO-BRICS is a federated climate action platform concept built with React 19, TypeScript 5, and Vite 8 to model hyper-local and cross-border air quality governance across BRICS nations.',
    architecture: [
      'React 19 + TypeScript 5.0 + Vite 8.0 Web Platform',
      'Federated Climate AI Mesh Architecture Concept',
    ],
    stack: ['React 19', 'TypeScript 5.0', 'Vite 8.0', 'Climate AI'],
    features: [
      'Models nocturnal flare bypasses, stubble burning, and trans-boundary plumes',
      'Federated intelligence framing for cross-border governance',
    ],
    contribution:
      'Built the AERO-BRICS frontend platform and climate governance architecture.',
    githubUrl: 'https://github.com/amitkushwaha2311/clean-air',
    badge: 'BRICS Initiative',
    accentColor: '#4D7258',
  },
];

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'future',
    index: '01',
    year: '2026',
    dateRange: '2026 — NOW',
    phase: 'Now & Next',
    title: 'Deterministic AI & Verification Systems',
    locationOrContext: 'Independent Project Builder · Parul University',
    summary:
      'Building SVA (Semantic Verification Architecture), Inkloom Sentinel, and CAUSAL—combining deterministic verification, RBAC security, and full-stack engineering.',
    details:
      'Focused on provenance-aware AI systems, governed agents, and production TypeScript/Python architectures across 31+ public GitHub repositories.',
    highlights: ['SVA (Live on Vercel)', 'CAUSAL (Phases 1–9)', 'Inkloom Sentinel (Phases 1–8)'],
  },
  {
    id: 'hackathons',
    index: '02',
    year: '2026',
    dateRange: '2026',
    phase: 'Hackathons',
    title: 'Hackathons & Rapid Prototyping',
    locationOrContext: 'Odoo Flux 2026 · Coderelay 5.0 · BRICS',
    summary:
      'Built Brightloop Subscription Intelligence on Odoo 20.0 + Docker for Odoo Flux Hackathon 2026 and DELEGATE-X for Coderelay 5.0.',
    details:
      'Also designed BRICS climate and digital public good prototypes (AERO-BRICS and BRICS InfraPulse AI) for hyper-local air quality and infrastructure intelligence.',
    highlights: ['Brightloop (Odoo Flux 2026)', 'DELEGATE-X (Coderelay 5.0)', 'AERO-BRICS & InfraPulse AI'],
  },
  {
    id: 'ai-immersion',
    index: '03',
    year: '2026',
    dateRange: 'CERTIFICATIONS',
    phase: 'AI & Cloud',
    title: 'Generative AI, Cloud & Systems Credentials',
    locationOrContext: 'Google Cloud · Red Hat · Certiport',
    summary:
      'Completed Google Cloud Gen AI Academy APAC 2026 (Cohort 3) and Red Hat System Administration.',
    details:
      'Earned Certiport IT Specialist credentials in Artificial Intelligence and HTML & CSS, strengthening foundations across cloud AI, Linux, and web engineering.',
    highlights: [
      'Google Cloud Gen AI Academy APAC 2026 — Cohort 3',
      'Red Hat System Administration',
      'Certiport IT Specialist (AI & HTML/CSS)',
    ],
  },
  {
    id: 'parul',
    index: '04',
    year: 'B.Tech',
    dateRange: 'PARUL UNIVERSITY',
    phase: 'University',
    title: 'B.Tech CSE (Artificial Intelligence & Machine Learning)',
    locationOrContext: 'Parul University',
    summary:
      'Pursuing Computer Science & Engineering with a specialization in Artificial Intelligence & Machine Learning.',
    details:
      'Combining core computer science fundamentals—data structures, algorithms, operating systems, and databases—with applied ML, NLP, RAG, and system architecture.',
    highlights: ['B.Tech CSE (AI & ML)', 'Software Architecture', 'Applied ML & NLP'],
  },
  {
    id: 'foundations',
    index: '05',
    year: 'Start',
    dateRange: 'FOUNDATIONS',
    phase: 'Foundations',
    title: 'First Lines of Code & Web Craft',
    locationOrContext: 'Early College & Self-Study',
    summary:
      'Started with HTML, CSS, JavaScript, Python, Java, and C++—building my first web projects and core programming utilities.',
    details:
      'Built foundational web interfaces and backend exercises in Python, Java, C++, and SQL before expanding into full-stack AI systems.',
    highlights: ['HTML, CSS & JavaScript', 'Python, Java & C++', 'SQL & Web Fundamentals'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages verified across repositories',
    items: [
      { name: 'Python', evidence: 'SVA, Inkloom Sentinel, CAUSAL, DELEGATE-X' },
      { name: 'TypeScript', evidence: 'CAUSAL, LIFE//OS, Inkloom Sentinel, AERO-BRICS' },
      { name: 'JavaScript', evidence: 'Sentinel AI, DecisionForge, Aura AI, BRICS' },
      { name: 'Java', evidence: 'Core CS & OOP foundations' },
      { name: 'C++', evidence: 'Algorithms & systems programming' },
      { name: 'SQL', evidence: 'PostgreSQL 16, SQLAlchemy 2.0, Prisma' },
    ],
  },
  {
    id: 'web',
    title: 'Web & Full-Stack',
    subtitle: 'Frontend frameworks, APIs & persistence',
    items: [
      { name: 'React 18 / 19', evidence: 'Inkloom Sentinel, CAUSAL, AERO-BRICS, Aura AI' },
      { name: 'Next.js 15 / 16', evidence: 'CAUSAL, LIFE//OS, ProjectPilot AI' },
      { name: 'FastAPI', evidence: 'Inkloom Sentinel, CAUSAL, DELEGATE-X' },
      { name: 'Tailwind CSS', evidence: 'Inkloom Sentinel, CAUSAL, Portfolio' },
      { name: 'HTML & CSS', evidence: 'Certiport IT Specialist Certified' },
      { name: 'PostgreSQL & Prisma / SQLAlchemy', evidence: 'CAUSAL, LIFE//OS, Inkloom Sentinel' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI, ML & Verification',
    subtitle: 'Intelligent, governed & verifiable systems',
    items: [
      { name: 'Machine Learning', evidence: 'B.Tech CSE (AI & ML), Certiport AI' },
      { name: 'Generative AI & LLMs', evidence: 'Google Cloud Gen AI Academy APAC 2026' },
      { name: 'NLP & RAG', evidence: 'Aura AI, Semantic Review Engines' },
      { name: 'AI Agents & Governance', evidence: 'DELEGATE-X, Sentinel AI, OmniRoute' },
      { name: 'Semantic Verification', evidence: 'SVA — Semantic Verification Architecture' },
      { name: 'Causal Resilience Modeling', evidence: 'CAUSAL Intervention Engine' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Infrastructure, DevOps & system administration',
    items: [
      { name: 'Git & GitHub', evidence: '31+ repositories & GitHub Actions CI' },
      { name: 'Docker & Compose V2', evidence: 'Brightloop (Odoo 20.0), CAUSAL' },
      { name: 'Google Cloud', evidence: 'Gen AI Academy APAC 2026 — Cohort 3' },
      { name: 'Linux / Red Hat', evidence: 'Red Hat System Administration' },
      { name: 'Alembic & Pydantic v2', evidence: 'Inkloom Sentinel, CAUSAL' },
      { name: 'Pytest / Vitest / Unittest', evidence: 'CAUSAL, DELEGATE-X test suites' },
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'parul-btech',
    institution: 'Parul University',
    credential: 'B.Tech — Computer Science & Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    periodOrStatus: 'Ongoing · Undergraduate',
    summary:
      'Pursuing a Bachelor of Technology in Computer Science & Engineering with a specialization in Artificial Intelligence & Machine Learning—combining core CS theory with applied AI systems, verification architectures, and full-stack software engineering.',
    highlights: [
      'Data Structures & Algorithms',
      'Operating Systems & DBMS',
      'Machine Learning & NLP',
      'Generative AI & System Design',
    ],
  },
  {
    id: 'hsc-12',
    institution: 'Higher Secondary Certificate (HSC — 12th)',
    credential: 'Class XII Academic Qualification',
    score: '76%',
    periodOrStatus: 'Completed',
    summary:
      'Completed senior secondary education with a strong foundation in mathematics, physics, and analytical problem solving.',
    highlights: ['Score: 76%', 'Senior Secondary'],
  },
  {
    id: 'ssc-10',
    institution: 'Secondary School Certificate (SSC — 10th)',
    credential: 'Class X Academic Qualification',
    score: '77%',
    periodOrStatus: 'Completed',
    summary:
      'Completed secondary schooling with consistent academic performance across core science and mathematics subjects.',
    highlights: ['Score: 77%', 'Secondary School'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'gcp-genai',
    title: 'Google Gen AI Academy APAC — Cohort 3',
    issuer: 'Google Cloud',
    category: 'Generative AI & Cloud',
    issuedDate: '2026',
    focus: 'Applied Generative AI architectures, foundation models, and cloud AI workflows.',
    credentialUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  },
  {
    id: 'redhat',
    title: 'Red Hat System Administration',
    issuer: 'Red Hat',
    category: 'Systems & Infrastructure',
    focus: 'Linux system administration, permissions, process management, and operational reliability.',
    credentialUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  },
  {
    id: 'certiport-ai',
    title: 'Certiport IT Specialist — Artificial Intelligence',
    issuer: 'Certiport (Pearson VUE)',
    category: 'Artificial Intelligence',
    focus: 'Core AI/ML concepts, supervised & unsupervised learning, and responsible AI foundations.',
    credentialUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  },
  {
    id: 'certiport-html',
    title: 'Certiport IT Specialist — HTML and CSS',
    issuer: 'Certiport (Pearson VUE)',
    category: 'Web Foundations',
    focus: 'Semantic HTML5 markup, responsive CSS architecture, and accessible web structure.',
    credentialUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  },
  {
    id: 'coursera-data-analytics',
    title: 'Data Analytics',
    issuer: 'Coursera',
    category: 'Data & Analytics',
    focus: 'Structured data analysis, exploratory reasoning, and data-driven problem solving.',
    credentialUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ge-healthcare',
    title: 'GE Healthcare Hackathon — Final Round Selection',
    organization: 'GE Healthcare',
    status: 'Selected for Final Round',
    description:
      'Selected for the final round of the GE Healthcare Hackathon based on technical problem-solving and solution design.',
    evidenceUrl: 'https://www.linkedin.com/in/amit-kushwaha-710690392',
    evidenceLabel: 'LinkedIn Profile',
  },
  {
    id: 'codesprint-2026-ach',
    title: 'CodeSprint 2026 — Top 500 Rank (15,000+ Participants)',
    organization: 'Elite Coders',
    year: '2026',
    status: 'Certificate of Appreciation',
    description:
      'Ranked in the Top 500 among 15,000+ participants in CodeSprint 2026.',
  },
  {
    id: 'codeaxis-round3-ach',
    title: 'CodeAxis — Round 3 Completion',
    organization: 'WeCodeCoders',
    year: '14 Nov 2026',
    status: 'ID: CXR-29ADMS',
    description:
      'Completed Round 3 of the CodeAxis competitive programming challenge.',
    evidenceUrl: 'https://wecodecoders.in/verify/CXR-29ADMS',
    evidenceLabel: 'Verify Credential',
  },
  {
    id: 'tata-imagination-ach',
    title: 'Tata Imagination Challenge 2026',
    organization: 'Tata Group / Unstop · Parul University',
    year: '2026',
    status: 'Certificate of Participation',
    description:
      'Participated in the Tata Imagination Challenge 2026 representing Parul University.',
  },
  {
    id: 'promptwar-ach',
    title: 'Promptwar',
    organization: 'Google for Developers',
    status: 'Competition Recognition',
    description:
      'Built ProjectPilot AI for Promptwar with Next.js 15, TypeScript, and GitHub Actions CI.',
    evidenceUrl: 'https://github.com/amitkushwaha2311/Promptwar',
    evidenceLabel: 'GitHub Repository',
  },
  {
    id: 'odoo-flux-2026',
    title: 'Brightloop Subscription Intelligence',
    organization: 'Odoo Flux Hackathon 2026',
    year: '2026',
    status: 'Hackathon Build',
    description:
      'Engineered a containerized subscription management platform on Odoo 20.0 Community Edition backed by PostgreSQL 16 and Docker Compose V2.',
    evidenceUrl: 'https://github.com/amitkushwaha2311/odoo-flux-hackathon-2026',
    evidenceLabel: 'GitHub Repository',
  },
  {
    id: 'coderelay-5',
    title: 'DELEGATE-X — Runtime Agent Authorization',
    organization: 'Coderelay 5.0',
    status: 'Competition Prototype',
    description:
      'Built a deterministic runtime authorization layer for delegated AI-agent actions featuring scope attenuation, revocation cascades, and a Solidity registry starter.',
    evidenceUrl: 'https://github.com/amitkushwaha2311/Delegate',
    evidenceLabel: 'GitHub Repository',
  },
  {
    id: 'github-systems',
    title: '31+ Public Repositories & Deployed Systems',
    organization: 'GitHub · Independent Engineering',
    year: '2026',
    status: 'Verified Portfolio',
    description:
      'Designed, built, and deployed end-to-end software architectures including SVA, Inkloom Sentinel, CAUSAL, DELEGATE-X, LIFE//OS, LaunchAI, and BRICS InfraPulse AI.',
    evidenceUrl: 'https://github.com/amitkushwaha2311',
    evidenceLabel: 'GitHub Profile',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'odoo-flux',
    event: 'Odoo Flux Hackathon 2026',
    projectTitle: 'Brightloop Subscription Intelligence',
    roleOrType: 'Full-Stack & ERP Architecture',
    summary:
      'Engineered a containerized subscription management platform on Odoo 20.0 Community Edition with PostgreSQL 16 and Docker Compose V2.',
    stack: ['Odoo 20.0', 'PostgreSQL 16', 'Docker Compose V2', 'Python'],
    repoUrl: 'https://github.com/amitkushwaha2311/odoo-flux-hackathon-2026',
  },
  {
    id: 'coderelay',
    event: 'Coderelay 5.0',
    projectTitle: 'DELEGATE-X',
    roleOrType: 'AI Agent Security Prototype',
    summary:
      'Built a deterministic runtime authorization layer for delegated AI-agent actions featuring scope attenuation, revocation cascades, and a Solidity registry starter.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Solidity'],
    repoUrl: 'https://github.com/amitkushwaha2311/Delegate',
  },
  {
    id: 'brics-climate',
    event: 'BRICS Climate & Digital Public Good Initiatives',
    projectTitle: 'AERO-BRICS & BRICS InfraPulse AI',
    roleOrType: 'AI & Civic Intelligence Prototypes',
    summary:
      'Designed federated air-quality governance (AERO-BRICS) and multilingual citizen infrastructure intelligence (BRICS InfraPulse AI) prototypes.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'JavaScript'],
    repoUrl: 'https://github.com/amitkushwaha2311/clean-air',
  },
];
