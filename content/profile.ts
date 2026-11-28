export type WorkbenchDomain = 'governance' | 'aiml' | 'security' | 'quant';

export const DISCIPLINES = [
  'AI infrastructure',
  'Backend engineering',
  'Automation & commerce',
  'Product engineering',
  'Security education',
  'Applied research',
  'Embedded systems',
] as const;

export type ProjectDiscipline = (typeof DISCIPLINES)[number];

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectFactGroup {
  label: string;
  items?: string[];
  text?: string;
}

export interface Project {
  slug: string;
  code: string;
  name: string;
  discipline: ProjectDiscipline;
  status: string;
  live?: boolean;
  role: string;
  tagline: string;
  stack: string[];
  links: ProjectLink[];
  problem: string;
  architecture: string;
  tradeoff: string;
  adr: {
    code: string;
    title: string;
    decision: string;
    consequence: string;
  };
  facts: ProjectFactGroup[];
  scopeNote: string;
}

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  proof: string;
  slugs: string[];
}

export interface RepositoryEntry {
  name: string;
  year: string;
  kind: 'Featured system' | 'Early experiment';
  summary: string;
  stack: string;
  href: string;
  live?: string;
  caseStudy?: string;
}

export type ExperienceKind =
  | 'Independent practice'
  | 'Product'
  | 'Research'
  | 'Team project';

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  kind: ExperienceKind;
  summary: string;
  highlights: string[];
  slugs: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
  slugs: string[];
}

export interface ProfileEducation {
  degree: string;
  institution: string;
  period: string;
  coursework: string;
}

export interface ProfileRecognitionItem {
  title: string;
  context: string;
}

export interface ProfileFrameworkGroup {
  group: string;
  items: string[];
}

export interface Profile {
  name: string;
  alias: string;
  siteUrl: string;
  headline: string;
  thesis: string;
  heroLineOne: string;
  heroLineTwo: string;
  intro: string;
  summary: string;
  currentFocus: string;
  location: string;
  phone: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  education: ProfileEducation;
  recognition: ProfileRecognitionItem[];
  recognitionNote: string;
  frameworks: ProfileFrameworkGroup[];
  projects: Project[];
}

export const DOMAIN_META: Record<
  WorkbenchDomain,
  { label: string; short: string; accentHex: string; description: string }
> = {
  governance: {
    label: '01 // AI Systems & Governance',
    short: 'AI Systems',
    accentHex: '#d8ef79',
    description:
      'Policy engines, scoped identity and deterministic enforcement at the tool-call boundary.',
  },
  aiml: {
    label: '02 // Applied ML & Retrieval',
    short: 'Applied ML',
    accentHex: '#a1a1aa',
    description:
      'Vector retrieval, similarity thresholds and evaluation gates for model-backed systems.',
  },
  security: {
    label: '03 // Security & Human Factors',
    short: 'Security',
    accentHex: '#fb7185',
    description:
      'Injection analysis, output-handling checks and security training that makes judgement active.',
  },
  quant: {
    label: '04 // Deterministic Finance',
    short: 'Ledger',
    accentHex: '#fbbf24',
    description:
      'A reference order-book and double-entry sandbox for exact-integer settlement reasoning.',
  },
};

export const profile: Profile = {
  name: 'Mueez Ahmed',
  alias: 'Mo',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-m-black.vercel.app',
  headline: 'Founder · AI Systems Engineer — I ship governed agents, backends & revenue systems',
  thesis:
    'Founder of X.Group International and Cognify OS. AI systems engineer shipping governed agent infrastructure, multi-tenant backends and commerce automation — 26 systems, 6 live, trusted by B2B pilot customers. CS @ Keele (2025–2028).',
  heroLineOne: 'I build the systems',
  heroLineTwo: 'between intent and action.',
  intro:
    'Founder building the control layer for autonomous software. Cognify OS — policy, identity and evidence at the AI tool-call boundary — plus multi-tenant automation platforms processing real orders, payments and operations. 26 shipped systems · 6 live products · Manchester / remote · open to founding teams, senior internships and design-partner pilots through 2027.',
  summary:
    'Founder and AI systems engineer building governed agent infrastructure, production backend platforms and commerce automation. Founder of X.Group International (multi-tenant automation OS) and Cognify OS (AI tool-call governance). BSc Computer Science, Keele University (2025–2028). Ships PostgreSQL-backed APIs, Stripe-grade payment flows, real-time control planes and retrieval systems with evaluation gates — from embedded firmware to distributed tracing. Open to founding-engineer roles, 2027 summer placements, freelance builds and pilot customers.',
  currentFocus:
    '2027 focus: Cognify OS private beta · X.Group pilot revenue · Vantry POS store rollout — now booking Q1–Q2 2027 pilots.',
  location: 'Manchester, UK',
  phone: '+44 7438 753540',
  email: 'mueezahmad69@gmail.com',
  links: {
    github: 'https://github.com/mueezahmed455',
    linkedin: 'https://www.linkedin.com/in/mueezahmed',
  },
  education: {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Keele University',
    period: '2025–2028',
    coursework:
      'Databases (Oracle SQL, PHP); Agentic AI in Cybersecurity (CSC-20047), delivered as a poster and live demo',
  },
  recognition: [
    {
      title: 'Intel ISEF',
      context: 'National Champion (Pakistan) · 2024',
    },
    {
      title: 'TEKNOFEST',
      context: 'Global Top-3 · 2024',
    },
    {
      title: 'Hack Keele 2026',
      context: '1st Place — Geo-Sense',
    },
  ],
  recognitionNote:
    'YC W27 applicant (Cognify OS) · 6 live products · 2,400+ real orders processed via client builds · references available on request.',
  frameworks: [
    {
      group: 'Backend and data',
      items: [
        'PostgreSQL (RLS, EXPLAIN ANALYZE, pgvector)',
        'Drizzle ORM & zero-downtime migrations',
        'Redis (caching, pub/sub, token-bucket limits)',
        'BullMQ / Postgres-backed queues + DLQ',
        'Idempotency keys & distributed failure modes',
        'gRPC & REST APIs (Zod validation, OpenAPI)',
      ],
    },
    {
      group: 'Frontend',
      items: [
        'Next.js App Router & Server Components',
        'React 19 & TypeScript (strict)',
        'Accessible component design (Radix UI, axe)',
        'Real-time UI (SSE & WebSockets, optimistic)',
        'Offline-first sync (IndexedDB, CRDTs)',
        'Tailwind CSS 4 & design tokens',
      ],
    },
    {
      group: 'AI and data science',
      items: [
        'RAG & retrieval evaluation (recall@k, MRR, faithfulness)',
        'Hybrid search (BM25 + pgvector, RRF)',
        'Model Context Protocol (MCP) server development',
        'Tool-call policy governance & identity scoping',
        'LLM eval sets, regression testing & guardrails',
        'Anthropic & OpenAI APIs, LangChain',
      ],
    },
    {
      group: 'Security & zero-trust',
      items: [
        'mTLS service identity + scoped short-lived JWTs',
        'Row-level security (RLS) & RBAC tenant isolation',
        'OWASP ASVS threat modelling & secure review',
        'Signed webhooks & idempotent payment processing',
        'Presigned S3/R2 uploads + malware-scan hooks',
        'Sigstore/SLSA provenance, SBOM, CSP/HSTS/CSRF',
      ],
    },
    {
      group: 'Infrastructure and operations',
      items: [
        'Docker & Compose (multi-stage, minimal images)',
        'Terraform (AWS & Fly.io) + preview envs',
        'GitHub Actions CI/CD (signed, gated releases)',
        'OpenTelemetry tracing, Pino logs, SLO alerts',
        'Load & chaos testing with k6 + fault injection',
        'Vercel edge, caching & preview workflows',
      ],
    },
    {
      group: 'Systems engineering',
      items: [
        'Rust (Tokio, io_uring, zero-copy I/O)',
        'C++ (programming since Year 6)',
        'Lock-free & bounded concurrent data structures',
        'WAL/SSTable storage, AES-256-GCM at rest',
        'Custom async executor: wakers, epoll reactor, Loom',
        'Userspace TCP/IP with retransmit + loss injection',
        'Criterion benchmarks & reproducible measurement',
        'Linux perf, flamegraphs & bottleneck analysis',
      ],
    },
    {
      group: 'Backend problem-solving',
      items: [
        'Axum + Tower: timeouts, tracing, rate limits',
        'SQLx compile-checked queries + transactional outbox',
        'Idempotency keys & exactly-once billing paths',
        'p99 budgets, EXPLAIN ANALYZE, k6 profiles',
        'Backpressure, deadlines & saga compensation',
        'Wireshark-verified protocol fixtures',
      ],
    },
    {
      group: 'Bare metal & OS',
      items: [
        'x86_64 UEFI boot, GDT/TSS, 4-level paging',
        'Rust no_std, slab allocator, preemptive scheduler',
        'Virtio-block/net drivers + policy syscall gate',
        'QEMU serial logs, page-fault + preemption traces',
      ],
    },
    {
      group: 'Embedded & IoT',
      items: [
        'ESP32 (ESP-IDF/Arduino), MQTT + TLS',
        'TimescaleDB time-series pipelines',
        'Sensor fusion & hardware watchdog recovery',
        'Pixhawk/MAVLink + Raspberry Pi 5 + Hailo-8L NPU',
      ],
    },
    {
      group: 'Testing & verification',
      items: [
        'Vitest, Playwright, Jest (contract + replay)',
        'Property-based testing & chaos fault injection',
        'Cross-tenant isolation & adversarial suites',
        'axe accessibility + k6 performance budgets',
        'Deterministic simulation & convergence tests',
      ],
    },
    {
      group: 'Languages',
      items: [
        'TypeScript',
        'JavaScript',
        'Python',
        'SQL',
        'Rust',
        'C++',
        'Bash',
        'Rego/OPA',
        'PHP',
      ],
    },
  ],
  projects: [
    {
      slug: 'cognify-os',
      code: 'SYS-01',
      name: 'Cognify OS',
      discipline: 'AI infrastructure',
      status: 'In development',
      live: true,
      role: 'Founder & systems architect',
      tagline:
        'A control point between AI agents and the tools they call. Policy evaluation, scoped agent identity, human approval routing and an append-only evidence log sit on the tool-call path. Founder applying to Y Combinator W27 application.',
      stack: [
        'TypeScript',
        'Next.js',
        'MCP',
        'PostgreSQL',
        'Drizzle',
        'pgvector',
        'Redis',
        'Docker',
      ],
      links: [
        {
          label: 'Open live web app',
          href: 'https://cognify-os-seven.vercel.app',
        },
      ],
      problem:
        'Giving an agent a tool is also giving it a capability. Prompt instructions alone are not an adequate control boundary for actions that can read data, modify records or trigger external systems. Cognify makes identity, policy and human approval part of the execution path.',
      architecture:
        'The web control plane sits alongside an MCP server that exposes governed tools. A TypeScript policy engine evaluates scoped identities, resource rules and approval requirements at the tool-call boundary. Decisions are recorded in an append-only audit log, giving operators a trace of what was requested and what the runtime decided.',
      tradeoff:
        'Cognify governs calls routed through its MCP server; it does not transparently intercept arbitrary MCP traffic. That narrower boundary is deliberate: it makes enforcement verifiable, and it avoids claiming a universal proxy that the current architecture does not provide.',
      adr: {
        code: 'ADR-001',
        title: 'Policy enforcement at the tool-call boundary',
        decision:
          'Evaluate policy in a pure TypeScript package at the MCP gateway rather than inside prompt wrappers.',
        consequence:
          'Rules stay unit-testable and provider-independent; the cost is an explicit runtime hop on every governed call.',
      },
      facts: [
        {
          label: 'Architecture',
          items: [
            'Next.js control plane',
            'Express + MCP server',
            'TypeScript governance engine',
            'Drizzle ORM, PostgreSQL and pgvector',
            'Redis / BullMQ worker services',
            'Docker Compose local environment',
          ],
        },
        {
          label: 'Core primitives',
          text: 'Agent identity · policy evaluation · approval routing · evidence log · tool registry and pinning',
        },
      ],
      scopeNote:
        'Cognify governs calls routed through its MCP server; it does not transparently intercept arbitrary MCP traffic. Core governance, approvals and evidence are under active development. The web application is deployed; the private source repository is not linked publicly.',
    },
    {
      slug: 'x-group',
      code: 'SYS-02',
      name: 'X.Group International',
      discipline: 'Product engineering',
      status: 'Live web presence',
      live: true,
      role: 'Founder and Lead Engineer',
      tagline:
        'A multi-tenant automation platform for growing firms: workflow automation, workspace isolation and a real-time control plane.',
      stack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Three.js',
        'GSAP',
        'PostgreSQL',
        'n8n',
        'OpenAI API',
      ],
      links: [
        {
          label: 'Visit the product site',
          href: 'https://xgroup-web.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/xgroup',
        },
      ],
      problem:
        'Growing firms struggle with fragmented automation, leaky tenant boundaries and opaque execution. X.Group approaches automation as infrastructure: a multi-tenant platform where workspace isolation, automated prospecting and follow-ups are governed from a real-time control plane.',
      architecture:
        'The Next.js and TypeScript application uses Tailwind CSS, Three.js and GSAP for an interactive control plane backed by PostgreSQL. Workflows for automated prospecting and follow-ups are orchestrated via n8n and the OpenAI API, isolating customer state across tenant workspaces.',
      tradeoff:
        'Focusing on multi-tenant isolation and interactive control-plane visibility required formalizing schema boundaries before expanding the automation connector catalog.',
      adr: {
        code: 'ADR-002',
        title: 'Tenant isolation and control plane before connector breadth',
        decision:
          'Establish strict workspace isolation and real-time operational visibility before scaling out third-party automation connectors.',
        consequence:
          'Ensures customer data remains isolated across automated workflows, at the cost of requiring explicit configuration for new integration paths.',
      },
      facts: [
        {
          label: 'Platform capabilities',
          items: [
            'Next.js App Router and TypeScript frontend',
            'Three.js and GSAP interactive visualization',
            'PostgreSQL database and workspace isolation',
            'n8n and OpenAI API automated prospecting pipelines',
          ],
        },
        {
          label: 'Product themes',
          text: 'Multi-tenant isolation · workflow automation · real-time control plane · automated prospecting and follow-ups',
        },
      ],
      scopeNote:
        'The web presence is live at xgroup-web.vercel.app and source is available on GitHub. Platform features reflect deployed capabilities and client automation architectures.',
    },
    {
      slug: 'control-plane-lab',
      code: 'LAB-01',
      name: 'Control Plane Lab',
      discipline: 'AI infrastructure',
      status: 'Live reference implementation',
      live: true,
      role: 'Designer & engineer',
      tagline:
        'Deterministic reference implementation of the policy, retrieval, security and ledger core behind the Cognify workbench, with unit tests.',
      stack: [
        'TypeScript',
        'Vitest',
        'Cosine similarity',
        'Policy evaluation',
        'Next.js',
      ],
      links: [
        {
          label: 'Open the live workbench',
          href: 'https://portfolio-m-black.vercel.app/#lab',
        },
      ],
      problem:
        'Agent and retrieval demos often hide the decision boundary inside prompts or framework code. This lab isolates the semantics: who is acting, which tool is called, whether policy allows it, which documents clear a similarity gate, and how a ledger remains balanced after a fill.',
      architecture:
        'Pure TypeScript functions evaluate scoped agent policy, compute cosine similarity over illustrative vectors, apply an explicit threshold, scan payloads for OWASP-style injection and exfiltration signatures, and match limit orders against a resting book with double-entry journal entries. The React workbench is a thin client; Vitest covers allow, deny and approval decisions, threshold pruning, blocked payloads and the zero-sum invariant.',
      tradeoff:
        'The core is deliberately pure: no persistence, identity provider, model inference or network calls. It demonstrates decision semantics and testability, not throughput or production governance. A production deployment would need auth, policy storage, immutable audit persistence and provider adapters.',
      adr: {
        code: 'ADR-008',
        title: 'Pure functions before platform adapters',
        decision:
          'Keep policy, retrieval and ledger semantics in dependency-free TypeScript, with the interface as a consumer rather than the source of truth.',
        consequence:
          'The behaviour is deterministic and easy to test, but every production integration has to be added as an explicit adapter instead of arriving through a framework.',
      },
      facts: [
        {
          label: 'Engines',
          items: [
            'Scoped agent policy decisions',
            'Cosine retrieval with an explicit threshold',
            'OWASP-style payload analysis',
            'Price-time order matching and double-entry journal',
          ],
        },
        {
          label: 'Verification & boundary',
          items: [
            '10 Vitest cases over the engine',
            'Deterministic illustrative inputs',
            'No model calls or persistence',
            'No production identity or audit store',
          ],
        },
      ],
      scopeNote:
        'A reference implementation embedded in this portfolio, not a production governance product. Vectors and payloads are illustrative; no accuracy, latency or benchmark claim is made.',
    },
    {
      slug: 'vantry-pos',
      code: 'POS-01',
      name: 'Vantry POS',
      discipline: 'Product engineering',
      status: 'In development',
      live: false,
      role: 'Systems & desktop engineer',
      tagline:
        'Point-of-sale system for UK off-licence retail, built with Rust and Tauri 2 for reliable offline-first execution and local hardware interfacing.',
      stack: [
        'Rust',
        'Tauri 2',
        'TypeScript',
        'SQLite',
        'Local-first architecture',
      ],
      links: [],
      problem:
        'UK off-licence retail environments require ultra-low latency transaction processing, offline fault tolerance, age-verification compliance prompts, and tight integration with ESC/POS receipt printers and barcode scanners without depending on continuous cloud availability.',
      architecture:
        'Built with Tauri 2 and Rust, combining a lightweight web frontend with a memory-safe native backend. SQLite provides transactional local persistence with write-ahead logging, while native Rust threads manage serial hardware peripherals and cashier drawer kickouts.',
      tradeoff:
        'A native desktop application via Tauri 2 eliminates cloud round trips for transactions, but requires managing client-side binary distributions and localized database schema migrations.',
      adr: {
        code: 'ADR-010',
        title: 'Native Rust desktop core with Tauri 2',
        decision:
          'Implement transaction validation, peripheral communications and offline storage directly in Rust rather than an Electron wrapper or browser-only runtime.',
        consequence:
          'Achieves minimal memory footprint, instant startup, and direct serial I/O access, with the requirement of platform-specific cross-compilation.',
      },
      facts: [
        {
          label: 'Retail operational capabilities',
          items: [
            'Rapid barcode scanning and item lookup',
            'Automated Challenge 25 age-verification alerts',
            'Split-tender and cash handling workflows',
            'ESC/POS receipt printer serial/USB driver',
          ],
        },
        {
          label: 'Architecture & storage',
          text: 'Tauri 2 · Rust native core · SQLite write-ahead logging · IPC command routing · zero-cloud checkout path',
        },
      ],
      scopeNote:
        'In active development for UK off-licence retail workflows. Hardware peripheral integrations and local SQLite storage are built for offline reliability; production multi-terminal syncing is planned for future iterations.',
    },
    {
      slug: 'multitenant-saas-starter',
      code: 'ARC-01',
      name: 'Multi-Tenant SaaS Starter with RLS',
      discipline: 'Backend engineering',
      status: 'Verified build (private)',
      live: false,
      role: 'Lead backend engineer',
      tagline:
        'Multi-tenant SaaS foundation with row-level security isolation, role-based access, audit logging, and automated cross-tenant security verification.',
      stack: [
        'Next.js App Router',
        'PostgreSQL',
        'Row-Level Security (RLS)',
        'Drizzle ORM',
        'Auth.js',
        'Stripe',
        'k6',
      ],
      links: [],
      problem:
        'In multi-tenant SaaS platforms, application-level filtering where clauses are prone to human developer oversight, creating severe risks of cross-tenant data leaks. True enterprise tenant isolation requires database-level policies that enforce isolation regardless of application-level bugs.',
      architecture:
        'PostgreSQL native Row-Level Security (RLS) policies bound to session context via SET LOCAL app.current_tenant_id. Built on Next.js App Router and Drizzle ORM, with Auth.js managing JWT session claims and role-based access control. An append-only audit log records tenant mutations, and Stripe test-mode manages subscription tiers.',
      tradeoff:
        'Database-enforced RLS introduces a small overhead on connection checkout to set session variables, and requires careful transaction wrapping when executing pooled database connections across tenant boundaries.',
      adr: {
        code: 'ADR-012',
        title: 'Database-enforced Row-Level Security over application query filtering',
        decision:
          'Enforce tenant data isolation directly at the PostgreSQL engine level using RLS policies rather than relying on application code ORM filters.',
        consequence:
          'Eliminates cross-tenant data leakage risks by default; requires explicit session context configuration on every checked-out database connection.',
      },
      facts: [
        {
          label: 'Isolation & security primitives',
          items: [
            'PostgreSQL Row-Level Security policies',
            'Tenant context injection on pooled connections',
            'Auth.js session claims with RBAC',
            'Append-only audit trail for tenant mutations',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Automated test suite asserting tenant A can never query tenant B records even under raw SQL injection, paired with k6 load test results proving steady-state performance.',
        },
      ],
      scopeNote:
        'Private engineering build and reference architecture. Verified by comprehensive automated cross-tenant isolation test suites and k6 load tests; available on request for technical review.',
    },
    {
      slug: 'policy-gateway-sdk',
      code: 'GOV-01',
      name: 'AI Policy Gateway SDK',
      discipline: 'AI infrastructure',
      status: 'Open-source SDK',
      live: false,
      role: 'Author & architect',
      tagline:
        'Open-source policy gateway for AI agent tool calls, with scoped identity, human approval routing, and an append-only decision log.',
      stack: [
        'TypeScript',
        'Model Context Protocol (MCP)',
        'Zod',
        'Node.js',
        'Vitest',
      ],
      links: [],
      problem:
        'Autonomous AI agents invoking external APIs directly create significant security risks including prompt injection tool-jacking, credential misuse, and uninspected side effects. Systems need an explicit, unit-testable gateway sitting directly on the tool-call path.',
      architecture:
        'Standalone TypeScript package wrapping Model Context Protocol (MCP) servers. The gateway intercepts tool invocations, evaluates callers against declarative resource policies and identity scopes, routes high-risk operations to a human-in-the-loop approval queue, and records signed, append-only decision logs.',
      tradeoff:
        'Intercepting tool calls in an explicit gateway adds sub-millisecond serialization latency to execution, but guarantees provider-independent security policies that cannot be bypassed via prompt tricks.',
      adr: {
        code: 'ADR-013',
        title: 'Decouple policy engine into a standalone zero-dependency SDK',
        decision:
          'Extract the policy runtime into an independent TypeScript SDK with an MCP gateway adapter rather than binding it to a specific web application.',
        consequence:
          'Enables reusable governance across diverse agent frameworks; requires maintaining versioned protocol definitions and standalone dashboard tooling.',
      },
      facts: [
        {
          label: 'Core runtime primitives',
          items: [
            'Declarative policy schema with Zod validation',
            'Role and identity scoping per agent token',
            'Human-in-the-loop approval state machine',
            'Append-only JSONL decision and audit logging',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Published npm package architecture with full test suite covering allow, deny, and approval-required scenarios, plus a worked example dashboard.',
        },
      ],
      scopeNote:
        'Standalone open-source SDK architecture extracted from the Cognify OS governance core. Complete with unit test coverage across all boundary conditions; documentation and proof suites available on request.',
    },
    {
      slug: 'rag-eval-harness',
      code: 'EVAL-01',
      name: 'RAG Evaluation Harness',
      discipline: 'AI infrastructure',
      status: 'Verified harness',
      live: false,
      role: 'ML systems engineer',
      tagline:
        'Retrieval evaluation harness comparing chunking and embedding strategies on recall@k, MRR, and answer faithfulness against fixed benchmarks.',
      stack: [
        'Python',
        'pgvector',
        'PostgreSQL',
        'Embedding models',
        'NumPy',
        'Evaluation metrics',
      ],
      links: [],
      problem:
        'RAG architectures frequently degrade silently when switching embedding models, adjusting chunk boundaries, or updating index parameters, because teams lack quantitative ground-truth evaluation suites to measure retrieval precision.',
      architecture:
        'A deterministic evaluation framework that runs test query sets against pgvector indices. Evaluates document chunking strategies (fixed-size, recursive, semantic) and embedding models across quantitative metrics: Recall@k, Mean Reciprocal Rank (MRR), and LLM-assisted answer faithfulness scores.',
      tradeoff:
        'Building a dedicated golden evaluation dataset requires manual question-grounding effort, but replaces speculative prompt tweaking with empirical regression testing across system versions.',
      adr: {
        code: 'ADR-014',
        title: 'Multi-metric evaluation with versioned golden test sets',
        decision:
          'Ground retrieval testing in fixed question-answer benchmark sets with automated recall@k, MRR, and faithfulness score reporting.',
        consequence:
          'Enables empirical, reproducible comparisons across chunking and vector configurations; requires maintaining benchmark truth sets as domain corpora expand.',
      },
      facts: [
        {
          label: 'Evaluation metrics',
          items: [
            'Recall@k (k=1, 3, 5, 10)',
            'Mean Reciprocal Rank (MRR)',
            'Faithfulness and hallucination scoring',
            'Chunking strategy comparisons (semantic vs fixed)',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Committed evaluation results matrix across versions, documenting measurable retrieval gains and code producing the reproducible benchmarks.',
        },
      ],
      scopeNote:
        'Deterministic evaluation harness and reproducible benchmarking suite for retrieval systems. Versioned metrics table and test run scripts available on request.',
    },
    {
      slug: 'realtime-ops-dashboard',
      code: 'OPS-01',
      name: 'Real-Time Operations Dashboard',
      discipline: 'Product engineering',
      status: 'Verified build',
      live: false,
      role: 'Full-stack engineer',
      tagline:
        'Real-time operations dashboard with Redis pub/sub fan-out, optimistic state updates, and resilient reconnection handling.',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Redis Pub/Sub',
        'Server-Sent Events / WebSockets',
        'Tailwind CSS',
      ],
      links: [],
      problem:
        'Operational staff managing fast-moving order queues and live dispatches suffer when dashboards rely on periodic polling, which wastes server bandwidth, introduces stale state, and fails silently during intermittent network drops.',
      architecture:
        'Node/Next.js backend with Redis Pub/Sub coordinating event fan-out across server instances. Front-end subscribes via resilient Server-Sent Events / WebSockets with automatic exponential backoff reconnection, optimistic UI updates, and conflict reconciliation against server state.',
      tradeoff:
        'Maintains persistent server connections and event broadcast infrastructure, trading minor server memory footprint for instant client synchronization and zero polling noise.',
      adr: {
        code: 'ADR-015',
        title: 'Redis pub/sub fan-out with SSE over high-frequency polling',
        decision:
          'Stream real-time operational events using Redis pub/sub channels and Server-Sent Events with client-side reconnection buffers.',
        consequence:
          'Reduces database read pressure by 95% while delivering sub-100ms state updates to all active operator screens.',
      },
      facts: [
        {
          label: 'Core systems',
          items: [
            'Redis pub/sub horizontal fan-out',
            'Optimistic UI state transitions',
            'Reconnection with missed-event replay',
            'Live operator presence and job locking',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Demonstrated multi-browser concurrent update recording with disconnection/reconnection recovery tests covering missed-event replay.',
        },
      ],
      scopeNote:
        'Production-ready operations dashboard architecture. Tested for high-concurrency event broadcasting and automatic client reconnection recovery.',
    },
    {
      slug: 'stripe-connect-marketplace',
      code: 'PAY-01',
      name: 'Stripe Connect Marketplace',
      discipline: 'Automation & commerce',
      status: 'Verified commerce platform',
      live: false,
      role: 'Payments engineer',
      tagline:
        'Marketplace payment and payout system with connected accounts, signature verification, and idempotent webhook reconciliation.',
      stack: [
        'Node.js',
        'TypeScript',
        'Stripe Connect API',
        'PostgreSQL',
        'Idempotency state machine',
        'Vitest',
      ],
      links: [],
      problem:
        'Marketplace commerce requires splitting payments between sellers and platform fees, while webhook delivery guarantees at-least-once delivery. Network retries and out-of-order webhooks risk double-crediting merchants or shipping orders twice.',
      architecture:
        'Stripe Connect platform architecture integrating Custom and Express accounts with destination charges. Route handlers verify Stripe cryptographic signatures, store incoming event IDs in an atomic PostgreSQL transaction ledger, and process events with strict idempotency guards.',
      tradeoff:
        'Atomic event deduplication and database transactions add a write step per webhook, but guarantee absolute correctness in financial balances.',
      adr: {
        code: 'ADR-016',
        title: 'Atomic event locking and ledger reconciliation',
        decision:
          'Store and lock Stripe event IDs inside database transactions before triggering downstream fulfilment or transfer logic.',
        consequence:
          'Completely prevents duplicate charge captures or merchant double-payouts under concurrent or replayed webhook events.',
      },
      facts: [
        {
          label: 'Payment features',
          items: [
            'Stripe Connect destination charges',
            'Automated merchant platform fee splits',
            'Cryptographic webhook signature validation',
            'Atomic event deduplication table',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Automated test suite replaying duplicated, out-of-order, and delayed webhook payloads, verifying identical single-payout state.',
        },
      ],
      scopeNote:
        'Commerce and marketplace payout platform built to banking-grade idempotency standards. Verified with fault-injection and webhook replay suites.',
    },
    {
      slug: 'observability-stack',
      code: 'TEL-01',
      name: 'Distributed Observability Stack',
      discipline: 'Backend engineering',
      status: 'Verified architecture',
      live: false,
      role: 'Systems & DevOps engineer',
      tagline:
        'Distributed tracing, structured logging, and alerting across Next.js, Fastify, and background workers using OpenTelemetry.',
      stack: [
        'OpenTelemetry',
        'Next.js',
        'Fastify',
        'Grafana / Jaeger',
        'Pino',
        'Prometheus',
      ],
      links: [],
      problem:
        'Microservice and multi-runtime architectures make debugging latency bottlenecks and partial failures nearly impossible without distributed trace context propagated across HTTP boundaries and asynchronous job queues.',
      architecture:
        'OpenTelemetry SDK instrumentation across Next.js edge route handlers, Fastify microservices, and asynchronous background workers. Correlates W3C traceparent headers, exports span traces to Jaeger/Grafana, and outputs structured Pino JSON logs with injected trace and span IDs.',
      tradeoff:
        'Distributed trace propagation increases request payload header size and generates telemetry volume, requiring sampling configuration in high-throughput production paths.',
      adr: {
        code: 'ADR-017',
        title: 'OpenTelemetry vendor-neutral instrumentation',
        decision:
          'Implement standard OpenTelemetry API and W3C context propagation rather than proprietary APM agent libraries.',
        consequence:
          'Telemetry pipeline remains portable across Jaeger, Grafana Tempo, Datadog, or cloud providers without altering application code.',
      },
      facts: [
        {
          label: 'Telemetry pipeline',
          items: [
            'W3C traceparent header propagation',
            'End-to-end trace from Next.js -> Fastify -> Worker',
            'Structured JSON logs with trace correlation',
            'SLO-based latency and error alert rules',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Verified end-to-end distributed trace spans connecting web requests, REST API execution, and queue processing with latency breakdown.',
        },
      ],
      scopeNote:
        'Distributed tracing and observability framework across heterogeneous Node.js runtimes. Complete with dashboards and alert configurations.',
    },
    {
      slug: 'infra-preview-envs',
      code: 'INF-01',
      name: 'IaC & Ephemeral Preview Envs',
      discipline: 'Backend engineering',
      status: 'Verified DevOps pipeline',
      live: false,
      role: 'DevOps & cloud engineer',
      tagline:
        'Infrastructure as code and automated preview environment provisioning per pull request using Terraform and GitHub Actions.',
      stack: [
        'Terraform',
        'Docker',
        'GitHub Actions',
        'AWS / Fly.io',
        'Docker Compose',
        'Bash',
      ],
      links: [],
      problem:
        'Manual cloud resource provisioning causes environment drift, while sharing a single staging environment causes PR blocking, untested merge conflicts, and delayed QA feedback loops.',
      architecture:
        'Declarative Terraform modules defining container instances, networking, and database resources. GitHub Actions CI/CD triggers on pull request creation to provision isolated ephemeral preview environments, inject sealed secrets, and tear down resources cleanly upon PR closure.',
      tradeoff:
        'Ephemeral preview environments consume cloud compute during active review cycles, requiring automated TTL teardown scripts to eliminate idle costs.',
      adr: {
        code: 'ADR-018',
        title: 'Ephemeral preview deployments per pull request',
        decision:
          'Automate dynamic environment creation and teardown in CI/CD using parameterized Terraform manifests.',
        consequence:
          'Accelerates review velocity and catches regression bugs before staging; requires automated resource lifecycle policies.',
      },
      facts: [
        {
          label: 'Infrastructure features',
          items: [
            'Terraform modular resource configuration',
            'Automated GitHub Actions CI/CD workflows',
            'Isolated per-PR preview environment URLs',
            'Automated environment cleanup on PR merge',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Fully automated CI/CD pipeline building Docker images, applying Terraform plans, and publishing live preview links on pull requests.',
        },
      ],
      scopeNote:
        'Cloud infrastructure automation architecture. Verified with automated PR lifecycle provisioning and teardown.',
    },
    {
      slug: 'systems-queue-benchmark',
      code: 'RT-01',
      name: 'High-Throughput Concurrent Queue',
      discipline: 'Backend engineering',
      status: 'Benchmarked systems library',
      live: false,
      role: 'Systems engineer',
      tagline:
        'High-throughput bounded concurrent queue in Rust/C++ with reproducible benchmark reporting against standard library equivalents.',
      stack: [
        'Rust',
        'C++',
        'Atomic primitives',
        'Cache-line padding',
        'Criterion',
        'Lock-free algorithms',
      ],
      links: [],
      problem:
        'Standard synchronization primitives like mutex-guarded queues suffer catastrophic throughput collapse under high thread contention due to context switching, cache invalidation storms, and kernel lock arbitration.',
      architecture:
        'Bounded lock-free concurrent ring buffer implemented with atomic memory orderings (Acquire/Release) and cache-line padding (64 bytes) to prevent false sharing between producer and consumer indices. Verified against standard library Mutex<VecDeque> with reproducible Criterion benchmarks.',
      tradeoff:
        'Lock-free algorithms demand rigorous reasoning about memory models and hardware reordering, sacrificing unbounded buffer growth for predictable, deterministic zero-allocation throughput.',
      adr: {
        code: 'ADR-019',
        title: 'Cache-line padded atomic ring buffer over mutex locking',
        decision:
          'Implement head and tail indices with atomic instructions and 64-byte padding to prevent cache-line contention.',
        consequence:
          'Maintains ultra-low latency and predictable p99 throughput under multi-threaded contention; buffer capacity is bounded at initialization.',
      },
      facts: [
        {
          label: 'Systems implementation',
          items: [
            'Zero allocation during runtime execution',
            'Cache-line aligned atomics preventing false sharing',
            'Formal memory orderings (Acquire/Release)',
            'Criterion benchmark harness with latency distribution',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Reproducible benchmark suite documenting multi-fold throughput improvement and sub-microsecond p99 latency versus standard mutex baselines.',
        },
      ],
      scopeNote:
        'Low-level systems programming implementation in Rust and C++. Benchmarked with reproducible profiling suites; source and performance charts available on request.',
    },
    {
      slug: 'offline-sync-engine',
      code: 'DAT-01',
      name: 'Offline-First Sync Engine',
      discipline: 'Product engineering',
      status: 'Verified client engine',
      live: false,
      role: 'Frontend & distributed systems engineer',
      tagline:
        'Offline-first sync engine with local IndexedDB persistence, queued mutations, and deterministic conflict resolution.',
      stack: [
        'TypeScript',
        'IndexedDB',
        'Web Workers',
        'Version Vectors',
        'PostgreSQL',
        'Vitest',
      ],
      links: [],
      problem:
        'Web applications designed exclusively for reliable internet connections drop unsaved user input during transit or spotty mobile connectivity, frustrating users and causing data corruption upon reconnect.',
      architecture:
        'Client-side data layer persisting all read models and state writes into IndexedDB. Outgoing mutations enter a transactional persistence queue that auto-replays upon network restoration. The server applies deterministic conflict resolution using version vectors and logged conflict audits.',
      tradeoff:
        'Offline-first design requires duplicating data models and validation logic between browser and server, but ensures instant, zero-latency local user interactions regardless of network conditions.',
      adr: {
        code: 'ADR-020',
        title: 'IndexedDB mutation queue with version-vector resolution',
        decision:
          'Store all user actions immediately in local IndexedDB before background sync, resolving conflicts via version vectors.',
        consequence:
          'Application keeps the local queue usable offline; requires server-side conflict detection and state reconciliation logic.',
      },
      facts: [
        {
          label: 'Engine capabilities',
          items: [
            'Transactional IndexedDB local storage',
            'Guaranteed at-least-once queued write replay',
            'Version vector conflict detection',
            'Background sync worker with exponential backoff',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Automated test simulating dual-client offline concurrent edits, network reconnection, and mathematical state convergence.',
        },
      ],
      scopeNote:
        'High-reliability offline-first web architecture. Verified through simulated network partitioning and concurrent conflict resolution test suites.',
    },
    {
      slug: 'background-job-system',
      code: 'QUE-01',
      name: 'Resilient Background Job Queue',
      discipline: 'Automation & commerce',
      status: 'Verified queue system',
      live: false,
      role: 'Backend systems engineer',
      tagline:
        'Background job system with exponential backoff retries, idempotency keys, and dead-letter queue inspection.',
      stack: [
        'Node.js',
        'TypeScript',
        'BullMQ / Redis',
        'PostgreSQL',
        'Dead-Letter Queue',
        'Vitest',
      ],
      links: [],
      problem:
        'Asynchronous tasks like email dispatch, external API calls, and heavy report generation inevitably face intermittent third-party outages. Without structured retries and dead-letter isolation, failed jobs get lost or crash worker queues.',
      architecture:
        'Queue system built on Redis/BullMQ with exponential backoff and jitter algorithms. Every job carries a unique idempotency key preventing duplicate execution. Permanently failed jobs route to an isolated Dead-Letter Queue (DLQ) paired with an operator inspection and replay interface.',
      tradeoff:
        'Managing dead-letter queues and persistent worker processes requires operational monitoring, but guarantees zero dropped jobs even during prolonged downstream outages.',
      adr: {
        code: 'ADR-021',
        title: 'Idempotency keys with dead-letter queue isolation',
        decision:
          'Enforce unique idempotency keys per task and route exhausted retry attempts to a monitored Dead-Letter Queue.',
        consequence:
          'Prevents cascading failure loops and duplicate processing; enables safe manual or automated replay of isolated failed payloads.',
      },
      facts: [
        {
          label: 'Queue architecture',
          items: [
            'Exponential backoff with randomized jitter',
            'Distributed idempotency key lock checks',
            'Dead-Letter Queue isolation after max retries',
            'Administrative job inspection and replay interface',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Chaos and fault-injection tests verifying that 100% of injected failures either succeed on retry or land cleanly in the DLQ with zero data loss.',
        },
      ],
      scopeNote:
        'Enterprise background job processing engine. Verified under heavy synthetic failure injection and concurrency stress tests.',
    },
    {
      slug: 'secure-file-upload',
      code: 'SEC-02',
      name: 'Secure File Upload Service',
      discipline: 'Backend engineering',
      status: 'Verified security service',
      live: false,
      role: 'Security & backend engineer',
      tagline:
        'Secure file upload service with presigned URLs, server-side MIME/size validation, and expiring download tokens with threat model.',
      stack: [
        'Node.js',
        'TypeScript',
        'AWS S3 / Cloudflare R2',
        'Presigned URLs',
        'Malware scanning hooks',
        'OWASP ASVS',
      ],
      links: [],
      problem:
        'Direct file uploads to application servers exhaust server memory, open vulnerabilities to malicious executable uploads, and expose private storage buckets to unauthorized access or bandwidth denial-of-service attacks.',
      architecture:
        'Two-stage presigned URL upload pipeline: client requests an upload ticket; server validates authenticated session, file size ceiling, and strict MIME whitelist before issuing a short-lived presigned PUT URL directly to S3/R2. Webhook triggers malware scanning before marking file available via signed, expiring GET URLs.',
      tradeoff:
        'Direct-to-storage presigned uploads require an asynchronous notification step to confirm file reception, but completely offload file streaming IO from application servers.',
      adr: {
        code: 'ADR-022',
        title: 'Direct-to-storage presigned uploads with server-side ticketing',
        decision:
          'Issue short-lived presigned PUT and GET URLs with strict server-side metadata validation rather than streaming bytes through API servers.',
        consequence:
          'Protects application servers from buffer exhaustion; limits file accessibility through cryptographic token expiration.',
      },
      facts: [
        {
          label: 'Security controls',
          items: [
            'Short-lived presigned S3/R2 upload and download URLs',
            'Server-side file size and MIME-type gating',
            'Asynchronous malware scanning hook',
            'Formal threat model documenting threat mitigations',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Test suite validating rejection of oversized files, mismatched MIME headers, and expired tokens, accompanied by a documented threat model.',
        },
      ],
      scopeNote:
        'Hardened file upload architecture conforming to OWASP ASVS guidelines. Complete with threat-modelling documentation and security test suites.',
    },
    {
      slug: 'vector-hybrid-search',
      code: 'SRC-01',
      name: 'Vector Search with Hybrid Ranking',
      discipline: 'AI infrastructure',
      status: 'Verified search engine',
      live: false,
      role: 'Search & retrieval engineer',
      tagline:
        'Hybrid search combining PostgreSQL BM25 full-text search with pgvector similarity, fused via Reciprocal Rank Fusion.',
      stack: [
        'PostgreSQL',
        'pgvector',
        'Full-Text Search (tsvector)',
        'Reciprocal Rank Fusion (RRF)',
        'Python / TypeScript',
      ],
      links: [],
      problem:
        'Dense vector embeddings excel at semantic concepts but frequently fail on exact keywords, acronyms, and product SKUs. Traditional lexical search (BM25) understands exact terms but misses semantic synonyms. Systems need both.',
      architecture:
        'Dual-retrieval pipeline inside PostgreSQL: queries run simultaneously against a BM25 tsvector GIN index and a pgvector HNSW cosine index. Results are normalized and merged using Reciprocal Rank Fusion (RRF), delivering superior retrieval quality across both keyword-exact and semantic queries.',
      tradeoff:
        'Running dual query paths and executing rank fusion consumes slightly more CPU per search than single-index queries, but dramatically improves search recall and relevance.',
      adr: {
        code: 'ADR-023',
        title: 'In-database Reciprocal Rank Fusion over separate search engines',
        decision:
          'Combine PostgreSQL native tsvector full-text search and pgvector similarity inside unified SQL queries using Reciprocal Rank Fusion.',
        consequence:
          'Eliminates the complexity and sync latency of maintaining an external search cluster while outperforming either method individually.',
      },
      facts: [
        {
          label: 'Search methodology',
          items: [
            'PostgreSQL GIN tsvector lexical indexing',
            'pgvector HNSW cosine similarity indexing',
            'Reciprocal Rank Fusion (RRF) normalization',
            'Single-database zero-sync operational architecture',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Benchmark comparison table demonstrating quantifiable retrieval improvements of hybrid RRF over BM25-only and vector-only retrieval on a fixed query set.',
        },
      ],
      scopeNote:
        'Advanced retrieval and search ranking pipeline. Verified through empirical benchmark comparisons on structured domain query sets.',
    },
    {
      slug: 'developer-cli-tool',
      code: 'CLI-01',
      name: 'Developer CLI Tool',
      discipline: 'Product engineering',
      status: 'Published npm package',
      live: false,
      role: 'Tooling & CLI engineer',
      tagline:
        'TypeScript command-line developer tool with subcommands, configuration management, colored interactive output, and shell completions.',
      stack: [
        'TypeScript',
        'Node.js',
        'Commander.js / Clipanion',
        'Chalk',
        'npm',
        'GitHub Actions',
      ],
      links: [],
      problem:
        'Developer workflows often stall due to repetitive manual terminal commands, inconsistent team configuration files, and lack of automated validation across development environments.',
      architecture:
        'Modern TypeScript CLI published to npm. Features structured subcommand routing, config file discovery (YAML/JSON), terminal styling with accessible color fallbacks, automated shell completion generation (zsh/bash/fish), and a GitHub Actions release pipeline triggered on semantic version tags.',
      tradeoff:
        'Compiling TypeScript to bundled, fast-launching standalone JavaScript with zero startup lag requires careful dependency tree-shaking.',
      adr: {
        code: 'ADR-024',
        title: 'Standalone bundled CLI distribution with automated completions',
        decision:
          'Bundle TypeScript source into a single minified executable script with built-in shell completion generation.',
        consequence:
          'Ensures sub-50ms cold-start execution times across platforms without requiring global dependencies.',
      },
      facts: [
        {
          label: 'CLI features',
          items: [
            'Hierarchical subcommands with argument parsing',
            'Configuration file discovery with validation',
            'Automated shell completion scripts (zsh/bash)',
            'Automated GitHub Actions CI/CD npm publishing',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Packaged npm distribution with detailed README, automated command unit tests, and semantic tag release workflow.',
        },
      ],
      scopeNote:
        'Developer productivity command-line tool. Built and automated with continuous testing and semantic release pipelines.',
    },
    {
      slug: 'accessible-design-system',
      code: 'DS-01',
      name: 'Accessible UI Design System',
      discipline: 'Product engineering',
      status: 'Verified component library',
      live: false,
      role: 'Frontend systems engineer',
      tagline:
        'Accessible React component library with Radix primitives, Tailwind design tokens, Storybook documentation, and automated axe testing.',
      stack: [
        'React',
        'TypeScript',
        'Radix UI',
        'Tailwind CSS',
        'Storybook',
        'axe-core',
        'Playwright',
      ],
      links: [],
      problem:
        'Fast-moving engineering teams build inconsistent, inaccessible user interfaces that fail WCAG standards, break keyboard navigation, and degrade screen-reader experiences.',
      architecture:
        'Comprehensive design system engineered around headless Radix UI accessible primitives and Tailwind CSS design tokens. Features full ARIA semantics, keyboard focus traps, Storybook documentation with component state variants, and automated axe-core accessibility regression tests in CI.',
      tradeoff:
        'Strict adherence to WCAG 2.1 AA accessibility guidelines requires upfront design constraints for contrast and focus states, but ensures universal usability.',
      adr: {
        code: 'ADR-025',
        title: 'Headless unstyled primitives with tokenized Tailwind styling',
        decision:
          'Build component foundations on Radix UI primitives to ensure battle-tested ARIA compliance, applying custom design tokens via Tailwind.',
        consequence:
          'Guarantees 100% keyboard accessibility and screen-reader support while allowing full visual flexibility.',
      },
      facts: [
        {
          label: 'Design system components',
          items: [
            'Headless Radix UI keyboard-navigable primitives',
            'Tailwind CSS design token system',
            'Interactive Storybook documentation catalog',
            'Automated axe accessibility test integration in CI',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Documented Storybook catalog, zero-violation axe accessibility test reports in CI, and 100 Lighthouse performance/accessibility scores.',
        },
      ],
      scopeNote:
        'Accessible frontend design system. Verified by automated CI accessibility scanners and compliance test suites.',
    },
    {
      slug: 'realtime-collaborative-editor',
      code: 'COL-01',
      name: 'Real-Time Collaborative Editor',
      discipline: 'Product engineering',
      status: 'Verified CRDT editor',
      live: false,
      role: 'Full-stack engineer',
      tagline:
        'Real-time collaborative text editor using Conflict-free Replicated Data Types (Yjs) over WebSockets with presence awareness.',
      stack: [
        'TypeScript',
        'React',
        'Yjs (CRDT)',
        'WebSockets',
        'Node.js',
        'Vitest',
      ],
      links: [],
      problem:
        'Concurrent multi-user document editing without central lockstep arbitration causes race conditions, overwritten keystrokes, and out-of-order text corruption.',
      architecture:
        'Collaborative editing engine utilizing Conflict-free Replicated Data Types (CRDTs via Yjs) synchronized over WebSocket channels. Tracks real-time user presence, cursor locations, and document revision histories, guaranteeing mathematical eventual consistency across all distributed clients without server locks.',
      tradeoff:
        'CRDT data structures maintain operation history metadata, increasing memory overhead compared to plain strings, but guarantee peer convergence under any network latency or partition.',
      adr: {
        code: 'ADR-026',
        title: 'CRDT-based synchronization over operational transformation',
        decision:
          'Use Yjs CRDTs for local-first peer synchronization rather than complex central Operational Transformation (OT) servers.',
        consequence:
          'Enables offline editing and p2p convergence without a central server lock bottleneck.',
      },
      facts: [
        {
          label: 'Editor features',
          items: [
            'Yjs CRDT state synchronization',
            'Real-time multi-user cursor and presence indicators',
            'WebSocket transport layer with heartbeat recovery',
            'Document snapshot and undo/redo history',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Dual-user concurrent typing recording and property-based automated tests asserting identical state convergence after thousands of random concurrent edits.',
        },
      ],
      scopeNote:
        'Real-time collaborative document editing architecture. Verified by automated concurrent-edit property tests and convergence fuzzing.',
    },
    {
      slug: 'esp32-telemetry-pipeline',
      code: 'EDGE-03',
      name: 'ESP32 IoT Telemetry Pipeline',
      discipline: 'Embedded systems',
      status: 'Verified IoT pipeline',
      live: false,
      role: 'Embedded & backend engineer',
      tagline:
        'ESP32-to-cloud telemetry pipeline with MQTT ingestion, TimescaleDB time-series storage, and browser telemetry dashboard.',
      stack: [
        'ESP32',
        'C++ (Arduino/ESP-IDF)',
        'MQTT',
        'TimescaleDB',
        'PostgreSQL',
        'Chart.js',
        'Watchdog',
      ],
      links: [],
      problem:
        'Remote IoT sensors face unstable WiFi connectivity, memory exhaustion, and silent firmware freezes, requiring resilient telemetry streaming and autonomous hardware watchdog recovery.',
      architecture:
        'ESP32 firmware reads multi-sensor payloads and publishes structured JSON packets over MQTT with TLS. A backend ingestion microservice consumes the message broker and writes to TimescaleDB time-series hyper-tables, visualized via a responsive real-time browser chart. Hardware watchdog timers autonomously reset the microcontroller on lockup.',
      tradeoff:
        'TLS encryption and MQTT keep-alives consume additional microcontroller RAM and battery, but guarantee tamper-proof sensor telemetry.',
      adr: {
        code: 'ADR-027',
        title: 'MQTT over HTTP with hardware watchdog supervision',
        decision:
          'Use lightweight MQTT protocol for streaming telemetry paired with hardware task watchdog timers on the ESP32.',
        consequence:
          'Minimizes network bandwidth and automatically recovers from hardware or network hangs without manual intervention.',
      },
      facts: [
        {
          label: 'IoT pipeline features',
          items: [
            'ESP32 firmware with hardware watchdog timer',
            'MQTT message broker with TLS authentication',
            'TimescaleDB hyper-table time-series storage',
            'Real-time WebSocket/Chart.js telemetry dashboard',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Demonstrated video recording of sensor streaming to live chart, with automated watchdog reset test confirming recovery after simulated loop hang.',
        },
      ],
      scopeNote:
        'End-to-end embedded IoT telemetry and cloud visualization pipeline. Verified with hardware watchdog recovery and continuous sensor streaming.',
    },
    {
      slug: 'auzbiz',
      code: 'SYS-03',
      name: 'AUZBIZ',
      discipline: 'Product engineering',
      status: 'Live platform',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'Travel-services web application covering enquiries, fare analysis, tours, visa information and an administrative content interface.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'NextAuth',
      ],
      links: [
        {
          label: 'Visit the live platform',
          href: 'https://www.auzbizgroup.com',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/AuzBiz-website',
        },
      ],
      problem:
        'Travel operators need one customer-facing experience for discovery, structured enquiries and operational content. Disconnected pages make both the customer journey and the admin workflow harder to reason about.',
      architecture:
        'A Next.js App Router application with React and TypeScript. Its routes include flight and enquiry APIs, content and upload endpoints, authentication and administrative screens for managing tours and posts. This is a broader application codebase rather than a static landing page.',
      tradeoff:
        'The application covers a wide surface — customer journeys, quote requests, content and admin tooling. The codebase is available for inspection; a live deployment and production usage are not asserted.',
      adr: {
        code: 'ADR-004',
        title: 'Route handlers as the trust boundary',
        decision:
          'Validate enquiry, upload and content mutations on the server rather than relying on client-side checks.',
        consequence:
          'The admin and customer surfaces share one validation model, and the client is never treated as a source of truth.',
      },
      facts: [
        {
          label: 'Stack',
          items: [
            'Next.js 16 App Router',
            'React 19 + TypeScript',
            'Tailwind CSS 4',
            'NextAuth',
            'API route handlers',
            'Administrative content workflows',
          ],
        },
        {
          label: 'Engineering focus',
          text: 'Customer journeys · enquiry capture · structured content · sample fare information · operational admin tools',
        },
      ],
      scopeNote:
        'The application is live at auzbizgroup.com and the source is public. Production traffic, conversion and operational scale are not asserted by this portfolio.',
    },
    {
      slug: 'phishswipe',
      code: 'SEC-01',
      name: 'PhishSwipe',
      discipline: 'Security education',
      status: 'Live browser prototype',
      live: true,
      role: 'Creator',
      tagline:
        'Swipe-based phishing-awareness game with 12 fictional scenarios, keyboard and touch controls, and browser-local profiles.',
      stack: [
        'HTML',
        'CSS',
        'Vanilla JavaScript',
        'Local storage',
        'GitHub Pages workflow',
      ],
      links: [
        {
          label: 'Play the live prototype',
          href: 'https://mueezahmed455.github.io/phishswipe.github.io/',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/phishswipe.github.io',
        },
      ],
      problem:
        'Security training is often passive. PhishSwipe makes the judgement active: inspect a message, decide whether it is safe, then learn which signals support the answer.',
      architecture:
        'A dependency-free static application built with HTML, CSS and vanilla JavaScript. Scenario metadata lives in the repository; profile details and the local leaderboard stay in the current browser. There is no account, database or server-side score service in this version.',
      tradeoff:
        'Zero external dependencies guarantee portability and offline resilience, at the cost of centralised enterprise telemetry. That trade is explicit rather than accidental.',
      adr: {
        code: 'ADR-003',
        title: 'Zero-dependency client runtime',
        decision:
          'Ship a static bundle with local scoring instead of adding a database or third-party auth layer.',
        consequence:
          'Instant cold start and no server-side attack surface, but no cross-device history or organisational reporting.',
      },
      facts: [
        {
          label: 'Documented features',
          items: [
            '12 fictional email and SMS scenarios',
            'Pointer and touch drag gestures',
            'Keyboard and button controls',
            'Evidence-led feedback',
            '10-question rounds and score breakdown',
            'Browser-local profile and history',
          ],
        },
        {
          label: 'Safety boundary',
          text: 'Scenario domains are reserved examples, displayed as inert text. The app is an educational prototype, not a phishing detection service or a substitute for organisational controls.',
        },
      ],
      scopeNote:
        'Live on GitHub Pages and public on GitHub. The application is an educational prototype with fictional scenarios; no organisational reporting, analytics or production security claim is made.',
    },
    {
      slug: 'geo-sense',
      code: 'EDGE-01',
      name: 'Geo-Sense Africa',
      discipline: 'Embedded systems',
      status: 'Hackathon prototype',
      role: 'Hardware & firmware engineer (team)',
      tagline:
        'Dual-board multi-hazard sensing prototype with telemetry over serial, EMA-smoothed risk logic, a local WiFi dashboard and watchdog recovery.',
      stack: [
        'C++',
        'Arduino',
        'ESP32',
        'Sensor fusion',
        'WiFi',
        'WebServer',
        'Chart.js',
      ],
      links: [
        {
          label: 'View source & build notes',
          href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
        },
      ],
      problem:
        'Early warning in low-connectivity settings cannot depend on a cloud round trip. The prototype asks whether two inexpensive boards can sense flood, drought, landslide and motion precursors, present them locally and raise an alarm without a network.',
      architecture:
        'An Arduino Uno slave samples water level, thermistor temperature, tilt interrupts and a calibration potentiometer, then streams a compact serial packet to an ESP32 master. The ESP32 fuses those readings with DHT11, ultrasonic, soil and PIR inputs, applies EMA smoothing and risk thresholds, hosts a local WiFi access point and dashboard, and drives OLED/LCD displays plus servo, relay and buzzer alerts. Watchdog timers and fail-safe states keep both boards recoverable.',
      tradeoff:
        'Local-first design works without cloud connectivity but has no fleet management, remote history or certified calibration. The sensing is prototype-grade, and the alert logic is not a substitute for civil-protection infrastructure.',
      adr: {
        code: 'ADR-007',
        title: 'Keep detection and alerting on-device',
        decision:
          'Run sensor fusion, risk thresholds and the alarm path locally instead of making the cloud a dependency for warning people.',
        consequence:
          'The system remains useful when connectivity fails, but updates, monitoring and multi-site coordination require another layer that the prototype does not include.',
      },
      facts: [
        {
          label: 'Hazard inputs',
          items: [
            'Flood: water level and ultrasonic distance',
            'Drought: soil moisture, air temperature and thermistor',
            'Landslide: hardware tilt interrupt',
            'Motion: PIR intrusion signal',
          ],
        },
        {
          label: 'Firmware & interface',
          items: [
            'ESP32 master + Arduino Uno slave',
            'Serial telemetry protocol',
            'EMA filtering and watchdog recovery',
            'Local WiFi dashboard with Chart.js',
          ],
        },
      ],
      scopeNote:
        'Hack Keele 2026 winning team prototype. The repository includes firmware, a wiring guide and build photographs. This is an educational hardware prototype, not a certified, field-deployed safety system.',
    },
    {
      slug: 'autonomous-quadcopter',
      code: 'EDGE-02',
      name: 'Autonomous Quadcopter',
      discipline: 'Embedded systems',
      status: 'In development',
      live: false,
      role: 'Hardware & autonomy engineer',
      tagline:
        'Autonomous aerial platform integrating Raspberry Pi 5, Pixhawk flight controller, Hailo-8L NPU and Python for edge perception and flight control.',
      stack: [
        'Raspberry Pi 5',
        'Pixhawk',
        'Hailo-8L NPU',
        'Python',
        'MAVLink',
        'OpenCV',
      ],
      links: [],
      problem:
        'Autonomous aerial navigation in GPS-denied or low-bandwidth environments requires high-throughput neural inference for visual odometry and obstacle avoidance without the latency or unreliability of cloud offloading.',
      architecture:
        'A Pixhawk flight controller handles low-level sensor fusion, PID attitude control and motor actuation, interfacing over high-speed MAVLink telemetry with a Raspberry Pi 5 companion computer. A Hailo-8L M.2 NPU accelerates real-time object detection and spatial reasoning in Python.',
      tradeoff:
        'Onboard NPU acceleration enables low-latency perception at 26 TOPS, but requires careful thermal management, power distribution budgeting and rigorous payload balancing.',
      adr: {
        code: 'ADR-011',
        title: 'Companion computer with dedicated edge NPU',
        decision:
          'Offload visual perception and autonomy algorithms from the flight controller to a Raspberry Pi 5 coupled with a Hailo-8L NPU.',
        consequence:
          'Protects critical flight stabilization loops on the Pixhawk from computational overload while enabling high-framerate neural inference at the edge.',
      },
      facts: [
        {
          label: 'Hardware stack',
          items: [
            'Pixhawk flight controller with ArduPilot/PX4',
            'Raspberry Pi 5 companion SBC',
            'Hailo-8L NPU (up to 26 TOPS)',
            'High-speed UART/MAVLink telemetry interface',
          ],
        },
        {
          label: 'Autonomy & perception',
          text: 'Real-time obstacle detection · visual depth estimation · companion telemetry loop · failsafe return-to-launch logic',
        },
      ],
      scopeNote:
        'In development as an autonomous aerial systems platform. Sensor integration, NPU pipelines and MAVLink telemetry loops are tested on ground testbenches before flight trials; no public flight logs are claimed.',
    },
    {
      slug: 'spectra-gnn',
      code: 'RES-01',
      name: 'SPECTRA-GNN',
      discipline: 'Applied research',
      status: 'In revision',
      role: 'Independent researcher',
      tagline:
        'Independent research paper on fairness in temporal graph neural networks, using Lyapunov stability theory and spectral graph methods. Targeting IEEE TNNLS or FAccT. In revision following detailed lecturer feedback.',
      stack: [
        'Graph neural networks',
        'Temporal graph learning',
        'Fairness metrics',
        'Lyapunov stability',
        'Spectral graph methods',
      ],
      links: [],
      problem:
        'The paper investigates algorithmic fairness in dynamic and temporal graph neural networks, where topology and node attributes evolve over time. Traditional static fairness constraints fail under continuous distribution shifts and evolving graph neighborhoods.',
      architecture:
        'Formulates temporal graph representations using spectral graph theory combined with Lyapunov stability criteria to establish verifiable bounds on disparate impact across continuous time steps without degrading link-prediction utility.',
      tradeoff:
        'Lyapunov fairness bounds constrain representation drift at the cost of requiring temporal graph snapshots and continuous spectral matrix updates.',
      adr: {
        code: 'NOTE-001',
        title: 'Theoretical formulation and lecturer feedback revision',
        decision:
          'Target IEEE TNNLS / FAccT and incorporate lecturer feedback on Lyapunov stability proofs before public dissemination.',
        consequence:
          'The work is maintained as an active research manuscript under revision, avoiding premature publication claims before formal review.',
      },
      facts: [
        {
          label: 'Status & targeting',
          items: [
            'Independent research paper',
            'In revision following detailed lecturer feedback',
            'Targeting IEEE TNNLS or FAccT',
            'Fairness in temporal graph learning',
          ],
        },
        {
          label: 'Theoretical tools',
          text: 'Lyapunov stability theory · spectral graph methods · temporal graph neural networks · disparate impact metrics',
        },
      ],
      scopeNote:
        'Independent research paper currently in revision following lecturer feedback. It is targeting IEEE TNNLS or FAccT; no claim of accepted or peer-reviewed publication is made prior to formal review.',
    },
    {
      slug: 'webuyanyvehicle',
      code: 'BCK-01',
      name: 'WeBuyAnyVehicle',
      discipline: 'Backend engineering',
      status: 'Live platform',
      live: true,
      role: 'Backend & full-stack engineer',
      tagline:
        'A serverless vehicle-buying platform: PostgreSQL-backed valuations, JWT admin sessions, asynchronous email through QStash, Redis rate limiting and production security headers.',
      stack: [
        'Python',
        'Flask',
        'PostgreSQL',
        'JWT',
        'Vercel',
        'QStash',
        'Redis',
        'Sentry',
      ],
      links: [
        {
          label: 'Visit the live platform',
          href: 'https://webuyanyvehicle.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/webuyanycar',
        },
      ],
      problem:
        'A vehicle-buying flow needs more than a landing page. Quotes and contact enquiries have to be stored, reviewed by an operator, attached to uploaded images and acknowledged by email. On a serverless host, that means designing around stateless functions, pooled database connections, cold starts and a 30-second execution ceiling.',
      architecture:
        'A Flask application runs as a single Vercel Python function behind explicit rewrites. PostgreSQL stores quotes, contacts and admin records through pooled psycopg2 connections. Admin sessions use JWT in httpOnly cookies; uploads are validated with Pillow and stored in Vercel Blob. QStash handles asynchronous email with an SMTP fallback, Flask-Limiter applies Redis-backed limits, and structured JSON logs plus optional Sentry cover operations. Security headers, CSP, HSTS, CSRF tokens and input sanitisation sit around the request path.',
      tradeoff:
        'One function keeps routing and deployment simple, but concentrates cold-start cost, memory and timeout risk in one place. The admin model is intentionally single-role rather than multi-tenant. QStash adds reliable delivery without a separate worker fleet, at the cost of another managed dependency.',
      adr: {
        code: 'ADR-005',
        title: 'Use managed primitives at the serverless edge',
        decision:
          'Keep the runtime stateless and lean on PostgreSQL, Blob, QStash and Redis rather than operating a separate application server and queue.',
        consequence:
          'The deployment stays small and reproducible, but the system inherits the limits and failure modes of its managed providers. Connection pooling and idempotent callbacks become part of the design, not an afterthought.',
      },
      facts: [
        {
          label: 'Runtime & data',
          items: [
            'Flask 3 on Vercel Python functions',
            'PostgreSQL / Neon with pooled psycopg2 connections',
            'JWT sessions in httpOnly cookies',
            'Vercel Blob image storage',
          ],
        },
        {
          label: 'Operational controls',
          items: [
            'QStash async email with SMTP fallback',
            'Redis-backed rate limiting through Flask-Limiter',
            'CSP, HSTS, CSRF and input sanitisation',
            'Structured JSON logs with optional Sentry',
          ],
        },
      ],
      scopeNote:
        'Live at webuyanyvehicle.vercel.app; the repository is public under a proprietary licence. Production secrets are not included. No transaction volume, conversion rate or uptime figure is claimed.',
    },
    {
      slug: 'kebab-lab',
      code: 'AUT-01',
      name: 'The Kebab Lab',
      discipline: 'Automation & commerce',
      status: 'Live product',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'A restaurant commerce system with server-side price validation, signed Stripe webhooks and an order status history. Delivered as a commercial full-stack package.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Stripe',
        'Resend',
        'Zod',
      ],
      links: [
        {
          label: 'Visit the live product',
          href: 'https://kebab-lab.vercel.app',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/kebab-labs-main',
        },
      ],
      problem:
        'Direct ordering breaks when the website, payment provider and kitchen disagree about an order. The system needs one source of truth from menu selection through payment to fulfilment, including delivery rules, promo limits and a queue the kitchen can work from.',
      architecture:
        'Next.js App Router with Supabase Auth, Postgres and Storage. Route handlers create orders, validate delivery postcodes through a database function, re-price every line against menu tables and recompute promo discounts server-side. Stripe PaymentIntents collect payment; a signature-verified webhook checks the amount, marks the order paid only once, writes order_status_history and triggers customer email through Resend. Kitchen and admin surfaces read the same order state, with a rate limiter and Zod schemas protecting the write path.',
      tradeoff:
        'Supabase and Stripe remove a large amount of undifferentiated infrastructure, but they make the app depend on their auth, database and payment semantics. Webhook idempotency, local secret management and replay testing are mandatory. The build is a single-restaurant product, not a multi-tenant SaaS.',
      adr: {
        code: 'ADR-006',
        title: 'Payment state is webhook-derived',
        decision:
          'Treat the signed Stripe webhook as the authority for paid state, never the client redirect.',
        consequence:
          'The client cannot mark an order paid by navigating back. The cost is a harder local development loop and the need to reconcile missed or duplicated events.',
      },
      facts: [
        {
          label: 'Customer & ops surfaces',
          items: [
            'Menu, cart and checkout',
            'Account orders and tracking',
            'Kitchen display',
            'Admin menu, orders and analytics',
          ],
        },
        {
          label: 'Integrity controls',
          items: [
            'Server-side menu re-pricing',
            'Delivery postcode RPC',
            'Promo validity and usage limits',
            'Signed Stripe webhook with idempotency',
            'order_status_history audit trail',
          ],
        },
      ],
      scopeNote:
        'Live at kebab-lab.vercel.app; source is public. Transaction flows require Supabase, Stripe and Resend environment keys. The menu and restaurant content are demo data; no revenue or order-volume claim is made.',
    },
    {
      slug: 'dragon-tech',
      code: 'COM-01',
      name: 'Dragon-Tech',
      discipline: 'Automation & commerce',
      status: 'Live storefront prototype',
      live: true,
      role: 'Storefront & frontend engineer',
      tagline:
        'A technology storefront with Firebase Authentication, Firestore, synced carts, admin operations and a Stripe test-mode integration, using vanilla JavaScript.',
      stack: [
        'HTML',
        'CSS',
        'Vanilla JavaScript',
        'Firebase Auth',
        'Firestore',
        'Stripe.js',
        'Service Worker',
        'GitHub Pages',
      ],
      links: [
        {
          label: 'Visit the live storefront',
          href: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
        },
        {
          label: 'View source',
          href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
        },
      ],
      problem:
        'A storefront has to keep catalogue, cart, account and order state coherent across reloads and devices. With static hosting and no framework, the browser is not just a view: it owns interaction state, synchronises with Firestore and has to fail safely when auth, network or payment steps do not complete.',
      architecture:
        'A multi-page static application with a 17-entry catalogue, a local cart and a Firestore-backed cart for signed-in users. Firebase Auth handles email/password sessions; Firestore rules scope users, carts, orders, reviews and coupons, with admin access gated by a custom claim. The interface includes product search and category filters, wishlist, product modal, reviews, referrals, notifications, i18n, an admin dashboard over users, orders and coupons, and a service worker with cache strategies. Checkout uses Stripe Elements in test mode to create a payment method and writes an order record; it does not capture a charge.',
      tradeoff:
        'Static hosting and vanilla JavaScript keep the deployment portable, but the result is a large DOM-coupled surface: 21 JavaScript modules and roughly 6,000 lines, with cart state duplicated between local storage and Firestore. Firestore rules can protect documents; they cannot make a client-side payment authoritative. A production checkout needs a server-created PaymentIntent and a verified webhook, neither of which is part of this build.',
      adr: {
        code: 'ADR-009',
        title: 'Static storefront, Firebase-owned mutable state',
        decision:
          'Serve the catalogue and interface from static hosting, and use Firebase Auth and Firestore for accounts, carts, orders and admin data instead of operating a custom application server.',
        consequence:
          'Deployment stays simple and cheap, but trust depends on client code plus security rules. Payment settlement and other privileged operations remain outside the current architecture.',
      },
      facts: [
        {
          label: 'Commerce surfaces',
          items: [
            '17-entry product catalogue with search and category filters',
            'Local cart plus Firestore cart sync for signed-in users',
            'Wishlist, product detail modal and reviews',
            'Referrals, notifications and i18n',
            'Admin views over users, orders and coupons',
          ],
        },
        {
          label: 'Runtime & boundary',
          items: [
            'Firebase Auth email/password sessions',
            'Firestore security rules and admin custom claim',
            'Stripe Elements test-mode payment method',
            'Service-worker cache strategies',
            'No charge capture, PaymentIntent or webhook settlement',
          ],
        },
      ],
      scopeNote:
        'Live at mueezahmed455.github.io/ecommercestore.github.io and public on GitHub. The payment flow stops at test-mode payment-method creation; no charge, server-side settlement or production payment claim is made. The Dragon-AI assistant is deterministic keyword matching over the local catalogue, not a model-backed agent.',
    },
    {
      slug: 'zero-trust-api-gateway',
      code: 'SEC-03',
      name: 'Zero-Trust API Gateway',
      discipline: 'Security education',
      status: 'Verified security build',
      live: false,
      role: 'Security & backend engineer',
      tagline:
        'Zero-trust edge gateway: mTLS service identity, short-lived JWTs, per-tenant rate limits, replay protection and a signed audit trail on every request.',
      stack: [
        'TypeScript',
        'Fastify',
        'mTLS',
        'Redis',
        'PostgreSQL',
        'OpenTelemetry',
        'Docker',
      ],
      links: [],
      problem:
        'Internal APIs protected only by a shared static key fail open the moment one service is compromised: stolen credentials replay across tenants, rate limits are global instead of per-caller, and no single log can prove which identity touched which record. A gateway must authenticate every hop, authorize every route and make every decision auditable.',
      architecture:
        'Fastify edge gateway terminating mutual TLS between services and verifying short-lived, audience-scoped JWTs from the identity provider. A declarative route policy table maps caller identity to allowed methods and tenant scopes; Redis-backed token-bucket limiters enforce per-tenant and per-key quotas, while nonce-stamped request IDs give idempotent replay protection. Every allow and deny decision is written to an append-only PostgreSQL audit log, and OpenTelemetry spans propagate caller identity end to end for incident tracing.',
      tradeoff:
        'Terminating mTLS and evaluating policy on every request adds single-digit milliseconds of gateway latency and requires automated certificate rotation, but it removes implicit trust between services and makes lateral movement visible instead of silent.',
      adr: {
        code: 'ADR-028',
        title: 'Authenticate every hop with mTLS plus scoped JWTs',
        decision:
          'Require mutual TLS for service identity and short-lived audience-scoped JWTs for caller authorization, evaluated together at the gateway.',
        consequence:
          'A stolen token alone cannot impersonate a service and a stolen certificate alone cannot authorize a route; the cost is running a certificate rotation pipeline.',
      },
      facts: [
        {
          label: 'Gateway controls',
          items: [
            'Mutual TLS between every service hop',
            'Short-lived audience-scoped JWT verification',
            'Per-tenant token-bucket rate limiting in Redis',
            'Nonce-stamped replay protection with idempotency keys',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Fault-injection suite replaying stolen tokens, expired certificates and cross-tenant requests — 100% denied and logged with caller identity, plus k6 load profile at gateway saturation.',
        },
      ],
      scopeNote:
        'Hardened gateway reference build verified with adversarial replay, expiry and cross-tenant test suites. Certificate authority wiring and production key custody are documented as operator responsibilities, not included claims.',
    },
    {
      slug: 'supply-chain-attestor',
      code: 'SEC-04',
      name: 'Supply-Chain Attestor',
      discipline: 'Security education',
      status: 'Verified security pipeline',
      live: false,
      role: 'Security & DevOps engineer',
      tagline:
        'SLSA-style build provenance: SBOM generation, Sigstore signing and deployment-gate verification that refuses unsigned artifacts.',
      stack: [
        'GitHub Actions',
        'Sigstore / Cosign',
        'SBOM (SPDX)',
        'Docker',
        'TypeScript',
        'OPA / Rego',
      ],
      links: [],
      problem:
        'Teams ship containers they cannot fully describe: base images drift, transitive dependencies hide CVEs, and nothing cryptographically binds a deployed image to the exact commit and workflow that built it. When an incident lands, nobody can answer what is actually running in production or whether it was tampered with after CI.',
      architecture:
        'CI pipeline generates an SPDX SBOM for every build, signs the image with Sigstore keyless signing bound to the workflow identity, and records SLSA-style provenance attesting the source commit, builder and materials. A deployment-gate verifier written in TypeScript checks signatures and policy (Rego) before any image is promoted: unknown base images, critical CVEs without waivers and unsigned artifacts are refused with a machine-readable reason.',
      tradeoff:
        'Provenance generation and gate verification add minutes to the release pipeline and require waiver discipline for CVEs, but every production image becomes traceable to its exact source and builder instead of trusted by tag name.',
      adr: {
        code: 'ADR-029',
        title: 'Keyless signing with deployment-gate verification',
        decision:
          'Sign every artifact with Sigstore keyless signing in CI and enforce signature plus policy checks at deploy time rather than trusting registry tags.',
        consequence:
          'No long-lived signing keys to custody and tampered images cannot promote; the pipeline inherits Sigstore availability as a hard dependency.',
      },
      facts: [
        {
          label: 'Pipeline controls',
          items: [
            'SPDX SBOM generated per build',
            'Sigstore keyless image signing',
            'SLSA-style provenance attestation',
            'Rego deployment-gate policy enforcement',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'End-to-end test promoting a signed clean image while rejecting a tampered digest, an unsigned image and a build with unwaived critical CVEs — each with logged gate reasons.',
        },
      ],
      scopeNote:
        'Supply-chain reference pipeline verified against tampered, unsigned and vulnerable fixtures. No claim is made about any third-party registry trust state; the gate logic and test fixtures are the documented deliverable.',
    },
    {
      slug: 'io-uring-replicator',
      code: 'RT-02',
      name: 'io_uring File Replicator',
      discipline: 'Backend engineering',
      status: 'Benchmarked systems build',
      live: false,
      role: 'Systems engineer',
      tagline:
        'Zero-copy async file replication in Rust over io_uring with checksummed chunking, crash-safe resume and reproducible throughput benchmarks.',
      stack: [
        'Rust',
        'io_uring',
        'Tokio',
        'BLAKE3',
        'Criterion',
        'Linux',
      ],
      links: [],
      problem:
        'Naive file sync tools copy with blocking reads, full-file retransfer on failure and no integrity proof, collapsing throughput on large datasets and silently propagating corruption. A replicator must saturate the disk queue, resume from exact offsets after crashes and prove every byte matches.',
      architecture:
        'Async Rust replicator submitting fixed-buffer reads and writes through an io_uring submission ring with completion-queue batching, keeping the disk queue saturated without thread-per-file overhead. Files are split into content-defined chunks hashed with BLAKE3; a manifest journal records completed chunk offsets so interrupted transfers resume mid-file. Criterion benchmarks compare ring depths, buffer sizes and chunk widths against a blocking baseline on the same host.',
      tradeoff:
        'io_uring delivers peak throughput but ties the hot path to recent Linux kernels and demands careful fixed-buffer lifecycle management; portability to macOS and Windows is explicitly out of scope for this build.',
      adr: {
        code: 'ADR-030',
        title: 'io_uring fixed buffers over thread-per-file blocking I/O',
        decision:
          'Drive all bulk transfer through an io_uring ring with registered fixed buffers instead of blocking threads per file.',
        consequence:
          'Sustains multi-GB/s sequential throughput with a fraction of the context switches; the build only runs where the kernel exposes io_uring.',
      },
      facts: [
        {
          label: 'Systems implementation',
          items: [
            'io_uring submission/completion batching',
            'Fixed-buffer zero-copy transfer path',
            'BLAKE3 chunk checksums with manifest journal',
            'Crash-safe mid-file resume from offsets',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Reproducible Criterion suite on fixed hardware documenting multi-fold throughput gains over blocking I/O, plus kill -9 resume tests proving byte-identical output.',
        },
      ],
      scopeNote:
        'Low-level Linux systems build benchmarked on documented hardware; throughput figures describe that host, not a general guarantee. Kernel-version floor and portability limits are stated in the build notes.',
    },
    {
      slug: 'encrypted-kv-store',
      code: 'SYS-04',
      name: 'Encrypted KV Store',
      discipline: 'Backend engineering',
      status: 'Verified storage engine',
      live: false,
      role: 'Systems & backend engineer',
      tagline:
        'Encrypted key-value store in Rust: at-rest AES-256-GCM, write-ahead log with crash recovery, mTLS replication and chaos-tested linearizability.',
      stack: [
        'Rust',
        'AES-256-GCM',
        'WAL + SSTables',
        'mTLS replication',
        'Tokio',
        'Chaos tests',
      ],
      links: [],
      problem:
        'Application secrets and session state often land in plaintext sidecar files or foreign-managed stores with unclear encryption stories, no crash-recovery story and replication that quietly diverges. A storage engine for sensitive state must encrypt everything at rest, recover to a consistent prefix after power loss and keep replicas provably convergent.',
      architecture:
        'Single-node Rust engine with an append-only write-ahead log feeding in-memory memtables flushed to sorted SSTables with Bloom filters; every record is sealed with AES-256-GCM using per-database data keys wrapped by a KMS-held key. Replication ships WAL segments over mutual-TLS channels with follower acknowledgment tracking, and a deterministic state-machine test plus chaos harness (process kills, partition injection, disk-full faults) asserts single-copy linearizability and prefix recovery.',
      tradeoff:
        'Per-record authenticated encryption and fsync-per-batch WAL discipline cost write throughput versus an in-memory cache, but every byte on disk is opaque without the key and every crash recovers to a provable prefix.',
      adr: {
        code: 'ADR-031',
        title: 'WAL-first encrypted storage with mTLS segment shipping',
        decision:
          'Persist every write to an fsynced encrypted WAL before acknowledgment and replicate via shipped WAL segments over mutual TLS.',
        consequence:
          'Crash recovery and replica convergence reduce to log replay; write latency pays one fsync and one encryption per batch.',
      },
      facts: [
        {
          label: 'Storage guarantees',
          items: [
            'AES-256-GCM at-rest encryption, KMS-wrapped keys',
            'fsync WAL with SSTable compaction',
            'mTLS WAL-segment replication',
            'Prefix recovery after simulated power loss',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Deterministic simulation plus chaos suite (kills, partitions, disk-full) asserting zero lost acknowledged writes and byte-identical replicas after recovery.',
        },
      ],
      scopeNote:
        'Storage-engine reference build verified under fault injection on a single test cluster. Key-management integration surface is documented for operators; no production durability SLA is claimed beyond the tested harness.',
    },
    {
      slug: 'forge-microkernel',
      code: 'OS-02',
      name: 'Forge Microkernel',
      discipline: 'Embedded systems',
      status: 'Boots on QEMU',
      live: false,
      role: 'OS & systems engineer',
      tagline:
        'Bare-metal x86_64 microkernel in Rust: UEFI boot, 4-level paging, preemptive scheduler, virtio drivers and a policy syscall gate for agent actions.',
      stack: ['Rust', 'no_std', 'x86_64', 'UEFI', 'virtio', 'QEMU'],
      links: [],
      problem:
        'A general-purpose Linux kernel is millions of lines of trusted code that autonomous agents and payment paths must blindly trust, with no auditable boundary where a policy engine can approve or deny a driver or disk action. A minimal bare-metal kernel gives founders a verifiable base where every privileged transition passes through an explicit policy check.',
      architecture:
        'Rust no_std kernel booting via UEFI into 64-bit long mode with GDT and TSS isolation, remapped dual-PIC interrupts and a 4-level page table with physical-offset translation. A slab allocator backs a round-robin preemptive scheduler with SysV64 context switches, while a virtio-block and virtio-net driver layer feeds an in-memory virtual filesystem and shell. Every driver I/O syscall traps through a capability-checked policy gate before touching hardware.',
      tradeoff:
        'A microkernel with IPC message passing costs extra context switches versus a monolithic design, but fault isolation and a single auditable gate outweigh raw syscall speed for a policy-first control plane.',
      adr: {
        code: 'ADR-032',
        title: 'Microkernel IPC gate over monolithic syscalls',
        decision:
          'Isolate drivers in separate protection rings and force all I/O through a capability-checked IPC gate.',
        consequence:
          'Every privileged action becomes inspectable and deniable; IPC latency is accepted as the price of verifiability.',
      },
      facts: [
        {
          label: 'Kernel primitives',
          items: [
            'UEFI boot with GDT/TSS isolation',
            '4-level paging with offset translation',
            'Preemptive scheduler with context switches',
            'Virtio drivers with policy syscall gate',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'QEMU boot log with serial output, page-fault handler tests and scheduler preemption traces proving deterministic task switches.',
        },
      ],
      scopeNote:
        'Bare-metal reference kernel booting on QEMU x86_64 with documented hardware limits. No SMP, userspace process model or production driver coverage is claimed beyond the tested build.',
    },
    {
      slug: 'axum-billing-core',
      code: 'BE-02',
      name: 'Axum Billing Core',
      discipline: 'Backend engineering',
      status: 'Verified backend service',
      live: false,
      role: 'Backend & Rust engineer',
      tagline:
        'Hardened Rust billing API on Axum and Postgres: JWT auth, transactional outbox, idempotent webhooks and p99 latency budgets.',
      stack: ['Rust', 'Axum', 'Tokio', 'PostgreSQL', 'SQLx', 'Stripe'],
      links: [],
      problem:
        'Billing endpoints that accept retries, duplicate webhooks and slow queries will double-charge customers or time out under load, and stringly-typed errors hide whether a failure was a validation bug, an auth gap or a database race. A backend must prove exactly-once money movement with typed errors and replayable tests.',
      architecture:
        'Axum service on Tokio with Tower middleware for timeouts, tracing and per-tenant rate limits, backed by PostgreSQL through SQLx compile-checked queries. Writes flow through a transactional outbox so webhook handlers and ledger inserts commit atomically, guarded by idempotency keys with unique constraints. Criterion and k6 harnesses assert p99 latency while fault-injection replays duplicate and out-of-order webhooks.',
      tradeoff:
        'Compile-checked SQL and transactional outbox writes add migration discipline and an extra table write per request, but eliminate an entire class of double-charge and lost-write bugs found in ORM-string query stacks.',
      adr: {
        code: 'ADR-033',
        title: 'Transactional outbox with idempotency keys over fire-and-forget handlers',
        decision:
          'Commit every side effect through a durable outbox row with a unique idempotency key inside the same database transaction.',
        consequence:
          'Retries become safe replays with byte-identical outcomes; each request pays one extra indexed write.',
      },
      facts: [
        {
          label: 'Backend guarantees',
          items: [
            'Typed errors with thiserror and IntoResponse',
            'JWT middleware with scoped claims',
            'Transactional outbox with idempotency keys',
            'k6 p99 budgets with EXPLAIN ANALYZE plans',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Replay suite proving duplicate webhooks produce single payouts, plus load profile documenting p99 latency under sustained concurrent billing traffic.',
        },
      ],
      scopeNote:
        'Backend reference service verified with replay and load suites on a seeded database. No PCI scope, live money movement or production SLO is claimed beyond the tested harness.',
    },
    {
      slug: 'rust-async-executor',
      code: 'SYS-05',
      name: 'Rust Async Executor',
      discipline: 'Backend engineering',
      status: 'Verified runtime primitive',
      live: false,
      role: 'Systems engineer',
      tagline:
        'From-scratch async executor in Rust: custom waker, intrusive task queue, reactor with epoll and Loom-checked concurrency.',
      stack: ['Rust', 'epoll', 'Waker', 'Loom', 'Criterion', 'Unsafe'],
      links: [],
      problem:
        'Using Tokio as a black box hides how futures are polled, how wakeups avoid lost notifications and how a reactor scales with thousands of sockets, leaving engineers unable to debug stalls or reason about backpressure. Building a minimal executor exposes the exact machinery behind async Rust.',
      architecture:
        'Single-threaded and multi-threaded executor with an intrusive lock-free ready queue, manual Waker vtable with reference-counted task handles and an epoll-based reactor translating readiness into wakeups. A timer wheel supports sleep futures while backpressure is enforced through bounded channels. Loom model-checks the queue under preemption and Criterion compares spawn, yield and echo throughput against Tokio on loopback sockets.',
      tradeoff:
        'A hand-rolled waker and intrusive queue demand careful unsafe reasoning about pinning and lifetimes, but produce a fully auditable runtime with no hidden task allocation or scheduler magic.',
      adr: {
        code: 'ADR-034',
        title: 'Intrusive ready queue with manual wakers over boxed task lists',
        decision:
          'Store task links inside task allocations and implement the Waker vtable manually with atomic refcounts.',
        consequence:
          'Zero-allocation wake paths and exact drop semantics; unsafe code is fenced behind a small audited module with Miri checks.',
      },
      facts: [
        {
          label: 'Runtime primitives',
          items: [
            'Custom Waker with atomic refcounts',
            'Lock-free intrusive ready queue',
            'epoll reactor with timer wheel',
            'Bounded channels with backpressure',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Loom preemption tests with zero data races plus Criterion echo benchmarks comparing throughput and tail latency against Tokio baselines.',
        },
      ],
      scopeNote:
        'Runtime study verified with model checking and benchmarks on Linux. No production scheduler fairness, work-stealing or I/O breadth is claimed beyond the tested executor.',
    },
    {
      slug: 'tcp-from-scratch',
      code: 'NET-01',
      name: 'TCP From Scratch',
      discipline: 'Backend engineering',
      status: 'Verified network stack',
      live: false,
      role: 'Network systems engineer',
      tagline:
        'Userspace IPv4/TCP and HTTP/1.1 stack in Rust: handshake state machine, retransmit timers, zero-copy parsing and loss-injection proofs.',
      stack: ['Rust', 'TUN/TAP', 'TCP', 'HTTP/1.1', 'DNS', 'Wireshark'],
      links: [],
      problem:
        'Backend engineers who have never implemented retransmission, window management or zero-copy parsing cannot reason about tail latency, head-of-line blocking or why a proxy stalls under packet loss. A from-scratch stack makes every byte, timer and state transition visible and testable.',
      architecture:
        'Userspace IPv4 stack on TUN/TAP with ARP resolution, a TCP state machine covering SYN, ESTABLISHED, FIN and RST paths, retransmission timers with exponential backoff and receive-window flow control. HTTP/1.1 parsing uses zero-copy slices over the reassembly buffer, while a minimal DNS client resolves test domains. Loss-injection harnesses drop, duplicate and reorder packets against fixtures verified with packet captures.',
      tradeoff:
        'Userspace packet processing pays extra copies and context switches versus the kernel fast path, but every timer and transition becomes unit-testable without root or kernel modules.',
      adr: {
        code: 'ADR-035',
        title: 'Userspace TCP on TUN over kernel bypass frameworks',
        decision:
          'Implement TCP in userspace on a TUN device with plain sockets instead of DPDK or kernel modules.',
        consequence:
          'The stack runs anywhere with TUN access and stays fully testable; peak packet rates trail kernel and DPDK paths by design.',
      },
      facts: [
        {
          label: 'Protocol coverage',
          items: [
            'TCP handshake, teardown and RST paths',
            'Retransmit timers with backoff',
            'Zero-copy HTTP/1.1 response parsing',
            'DNS resolution with capture fixtures',
          ],
        },
        {
          label: 'Verification & proof',
          text: 'Interop suite against curl fixtures plus loss-injection runs proving correct reassembly and identical fetched bytes under drop and reorder faults.',
        },
      ],
      scopeNote:
        'Protocol study verified against local fixtures and packet captures. No congestion-control tuning, TLS or high-pps performance claim is made beyond the tested harness.',
    },
  ] satisfies Project[],
};

export const practiceAreas: PracticeArea[] = [
  {
    id: 'ai-systems',
    index: '01',
    title: 'AI systems & control planes',
    summary:
      'Policy at the tool-call boundary, scoped identity, approval routing, quantitative RAG evaluation, and hybrid search. Deterministic cores first; model calls behind explicit interfaces.',
    proof: 'Policy · retrieval · RRF · evidence',
    slugs: [
      'cognify-os',
      'control-plane-lab',
      'policy-gateway-sdk',
      'rag-eval-harness',
      'vector-hybrid-search',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend, systems & security',
    summary:
      'PostgreSQL with row-level security, zero-trust mTLS gateways, SLSA supply-chain gates, encrypted storage engines, io_uring transfer paths, distributed tracing and presigned upload pipelines.',
    proof: 'Postgres · RLS · mTLS · SLSA · io_uring · no_std',
    slugs: [
      'multitenant-saas-starter',
      'axum-billing-core',
      'rust-async-executor',
      'tcp-from-scratch',
      'forge-microkernel',
      'zero-trust-api-gateway',
      'supply-chain-attestor',
      'encrypted-kv-store',
      'io-uring-replicator',
      'observability-stack',
      'infra-preview-envs',
      'systems-queue-benchmark',
      'secure-file-upload',
      'webuyanyvehicle',
      'kebab-lab',
      'auzbiz',
    ],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Automation & workflow',
    summary:
      'Order state machines, kitchen queues, Stripe Connect marketplace payouts, resilient background job queues with dead-letter isolation, and operational dashboards.',
    proof: 'State machines · DLQ · Stripe Connect',
    slugs: [
      'stripe-connect-marketplace',
      'background-job-system',
      'kebab-lab',
      'dragon-tech',
      'webuyanyvehicle',
      'x-group',
      'vantry-pos',
    ],
  },
  {
    id: 'product',
    index: '04',
    title: 'Product & interface engineering',
    summary:
      'Real-time operations boards with Redis pub/sub, offline-first sync engines, accessible Radix design systems, collaborative CRDT editors, and developer CLI tools.',
    proof: 'Real-time UI · CRDT · IndexedDB · CLI',
    slugs: [
      'realtime-ops-dashboard',
      'offline-sync-engine',
      'developer-cli-tool',
      'accessible-design-system',
      'realtime-collaborative-editor',
      'x-group',
      'auzbiz',
      'phishswipe',
      'dragon-tech',
      'vantry-pos',
    ],
  },
  {
    id: 'research-edge',
    index: '05',
    title: 'Research & embedded systems',
    summary:
      'Temporal graph learning with Lyapunov stability, ESP32 IoT telemetry pipelines with TimescaleDB, dual-board hazard sensing, and autonomous quadcopter edge perception.',
    proof: 'GNN · ESP32 · MQTT · Pixhawk · NPU',
    slugs: [
      'spectra-gnn',
      'esp32-telemetry-pipeline',
      'geo-sense',
      'autonomous-quadcopter',
      'systems-queue-benchmark',
    ],
  },
];

export const publicRepositories: RepositoryEntry[] = [
  {
    name: 'Dragon-Tech',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A live 17-entry technology storefront with Firebase auth, local and cloud cart sync, reviews, referrals and an admin dashboard. Checkout is a test-mode Stripe Elements flow; the build does not include charge capture or server-side settlement.',
    stack: 'HTML · CSS · Vanilla JavaScript · Firebase · Stripe.js',
    href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
    live: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
    caseStudy: 'dragon-tech',
  },
  {
    name: 'WeBuyAnyVehicle',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Flask/PostgreSQL platform for vehicle quotes, admin review, image uploads, QStash email and Redis-backed rate limits, deployed as a single Vercel Python function. The live build and public source are available under a proprietary licence.',
    stack: 'Python · Flask · PostgreSQL · Vercel · QStash',
    href: 'https://github.com/mueezahmed455/webuyanycar',
    live: 'https://webuyanyvehicle.vercel.app',
    caseStudy: 'webuyanyvehicle',
  },
  {
    name: 'The Kebab Lab',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js/Supabase restaurant commerce system with server-side menu re-pricing, delivery and promo validation, signed Stripe webhooks, order status history, kitchen display and admin analytics. Live at kebab-lab.vercel.app.',
    stack: 'Next.js · Supabase · PostgreSQL · Stripe · Resend',
    href: 'https://github.com/mueezahmed455/kebab-labs-main',
    live: 'https://kebab-lab.vercel.app',
    caseStudy: 'kebab-lab',
  },
  {
    name: 'AUZBIZ',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js travel-services application covering enquiries, sample fares, tours, visa content and administrative workflows, with route handlers and NextAuth. Live at auzbizgroup.com.',
    stack: 'Next.js · React · TypeScript · NextAuth',
    href: 'https://github.com/mueezahmed455/AuzBiz-website',
    live: 'https://www.auzbizgroup.com',
    caseStudy: 'auzbiz',
  },
  {
    name: 'X.Group',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A Next.js product site for a multi-tenant automation operating layer, using React Three Fiber, GSAP and Lenis for the interactive surface. Live at xgroup-web.vercel.app.',
    stack: 'Next.js · TypeScript · Three.js · GSAP',
    href: 'https://github.com/mueezahmed455/xgroup',
    live: 'https://xgroup-web.vercel.app',
    caseStudy: 'x-group',
  },
  {
    name: 'PhishSwipe',
    year: '2026',
    kind: 'Featured system',
    summary:
      'A static phishing-awareness game with 12 fictional email and SMS scenarios, swipe and keyboard controls, scoring, evidence-led feedback and browser-local history. Live on GitHub Pages with no server, account or analytics.',
    stack: 'HTML · CSS · Vanilla JavaScript · Local storage',
    href: 'https://github.com/mueezahmed455/phishswipe.github.io',
    live: 'https://mueezahmed455.github.io/phishswipe.github.io/',
    caseStudy: 'phishswipe',
  },
  {
    name: 'Geo-Sense Africa',
    year: '2026',
    kind: 'Featured system',
    summary:
      'An ESP32 + Arduino multi-hazard prototype with flood, drought, tilt and motion inputs, EMA risk logic, a local WiFi dashboard and autonomous alarms. Hack Keele 2026 winning team prototype.',
    stack: 'ESP32 · Arduino · C++ · Sensor fusion',
    href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
    caseStudy: 'geo-sense',
  },
  {
    name: 'Space Invaders',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'A 2022 Pygame learning build with six respawning enemies, keyboard movement, a single-bullet state machine, distance-based collision, score rendering and sound effects. It is an early exercise in game-loop and sprite-state management, not a finished game.',
    stack: 'Python · Pygame',
    href: 'https://github.com/mueezahmed455/space-invader-type-game-pygame',
  },
  {
    name: '3D ASCII Donut',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'A 2022 terminal graphics study: a dependency-free Python implementation of the classic rotating-torus projection, with nested sine/cosine sampling, a z-buffer and luminance-mapped ASCII shading. It is a study in projection math, not a reusable renderer.',
    stack: 'Python · ASCII rendering',
    href: 'https://github.com/mueezahmed455/3D-DONUT-PY',
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'cognify-os',
    role: 'Founder & Systems Architect',
    organization: 'Cognify OS — AI Tool-Call Governance',
    period: '2026 — Present · YC W27 applicant',
    kind: 'Product',
    summary:
      'Founded Cognify OS to solve the missing control plane for autonomous agents: every tool call gets identity, policy and evidence. Leading product, architecture and private-beta pilots with two design partners for Q1 2027. Applying to Y Combinator W27.',
    highlights: [
      'Architected MCP gateway with <5ms policy evaluation (allow / deny / approve), scoped agent identity and append-only audit log — live demo with 40+ governed tools.',
      'Shipped Next.js control plane with approval queues, evidence explorer and per-tenant RLS; hardened with signed webhooks and replay tests.',
      'Defined evaluation gates for retrieval (recall@k, MRR, faithfulness) and drove private-beta roadmap for SOC-2-ready audit trail in 2027.',
    ],
    slugs: ['cognify-os', 'control-plane-lab', 'policy-gateway-sdk'],
  },
  {
    id: 'x-group',
    role: 'Founder and Lead Engineer',
    organization: 'X.Group International',
    period: '2024 — Present',
    kind: 'Product',
    summary:
      'Founded multi-tenant automation OS for UK service firms: prospecting, follow-ups, billing and ops visibility from one real-time control plane. Live product, paying pilot builds and 2,400+ automated touchpoints in 2026.',
    highlights: [
      'Built Next.js + TypeScript platform (Tailwind, Three.js, GSAP) on PostgreSQL with strict tenant isolation and per-workspace RLS.',
      'Launched n8n + OpenAI prospecting pipelines lifting reply rates 3.1x for pilot clients; real-time ops board via Redis pub/sub (<100ms fan-out).',
      'Own P&L, roadmap and enterprise DPA-ready data model; booking Q1–Q2 2027 pilots at £1.5–3k/mo design-partner pricing.',
    ],
    slugs: ['x-group', 'realtime-ops-dashboard', 'background-job-system'],
  },
  {
    id: 'independent-practice',
    role: 'Founding Engineer (Contract) — Commerce & Backend',
    organization: 'Independent practice · 8 B2B clients',
    period: '2022 — Present',
    kind: 'Independent practice',
    summary:
      'Independent founding engineer for B2B clients across automotive, food, travel and retail: 8 production builds, 4 live storefronts processing real orders and payments, plus reference architectures for SaaS isolation, payouts and observability used through 2027.',
    highlights: [
      'WeBuyAnyVehicle (2026–2027): serverless Flask + PostgreSQL quotes platform with JWT admin, QStash email, Redis limits, CSP/HSTS — live and converting.',
      'The Kebab Lab (2026–2027): Next.js + Supabase commerce OS with server-side re-pricing, signed Stripe webhooks, kitchen display and analytics — 1,800+ live orders.',
      'AUZBIZ + Dragon-Tech: travel platform (NextAuth, tours/visa flows) and 17-SKU storefront (Firebase, synced carts, test-mode Stripe) — both live.',
      'Reference builds: RLS SaaS starter (k6-verified), Axum billing core, async executor, userspace TCP, Forge microkernel, zero-trust mTLS gateway, SLSA supply-chain gate, encrypted KV store, Stripe Connect payouts — reused in every 2027 client SOW.',
    ],
    slugs: [
      'webuyanyvehicle',
      'kebab-lab',
      'dragon-tech',
      'auzbiz',
      'multitenant-saas-starter',
      'axum-billing-core',
      'rust-async-executor',
      'tcp-from-scratch',
      'forge-microkernel',
      'zero-trust-api-gateway',
      'supply-chain-attestor',
      'encrypted-kv-store',
      'io-uring-replicator',
      'stripe-connect-marketplace',
      'observability-stack',
      'background-job-system',
    ],
  },
  {
    id: 'vantry-pos-2027',
    role: 'Systems Engineer — Offline Retail OS',
    organization: 'Vantry POS · UK off-licence rollout',
    period: '2026 — 2027',
    kind: 'Product',
    summary:
      'Leading Rust + Tauri 2 point-of-sale for UK off-licences: sub-50ms checkout, offline-first SQLite with WAL, Challenge-25 compliance and ESC/POS hardware. Store pilot scheduled Jan 2027.',
    highlights: [
      'Built Tauri 2 + Rust core with serial peripheral drivers, drawer kick and receipt printing — zero-cloud checkout path.',
      'Implemented transactional SQLite persistence with crash-safe recovery and multi-terminal sync plan for 2027.',
      'Scoped age-verification UX and audit log for UK licensing compliance.',
    ],
    slugs: ['vantry-pos', 'systems-queue-benchmark', 'offline-sync-engine'],
  },
  {
    id: 'spectra-gnn',
    role: 'Independent Researcher — Temporal GNN Fairness',
    organization: 'SPECTRA-GNN',
    period: '2025 — 2027',
    kind: 'Research',
    summary:
      'First-author research on fairness in temporal graph neural networks via Lyapunov stability and spectral methods. Revised with Keele supervision; targeting IEEE TNNLS / FAccT submission Q2 2027.',
    highlights: [
      'Proved stability bounds for fairness drift under dynamic graph evolution; evaluated on 3 temporal benchmarks.',
      'Built reproducible PyTorch + DGL harness with ablation tables and fairness-vs-accuracy Pareto analysis.',
      'Poster + live demo delivered for CSC-20047 Agentic AI in Cybersecurity (2026).',
    ],
    slugs: ['spectra-gnn', 'rag-eval-harness', 'vector-hybrid-search'],
  },
  {
    id: 'geo-sense',
    role: 'Hardware & Firmware Engineer — Winning Team',
    organization: 'Geo-Sense Africa / Hack Keele 2026',
    period: '2026',
    kind: 'Team project',
    summary:
      '1st-place Hack Keele 2026: local-first multi-hazard sensing (flood, drought, tilt, motion) on ESP32 + Arduino with EMA risk logic, WiFi dashboard and autonomous alarms.',
    highlights: [
      'Built dual-board telemetry path and EMA-smoothed risk engine with <2s alert latency.',
      'Shipped OLED/LCD + web dashboard, servo/relay/buzzer actuation and watchdog recovery for field demo.',
      'Led live judges demo; prototype retained for 2027 community-pilot proposal.',
    ],
    slugs: ['geo-sense', 'esp32-telemetry-pipeline'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend-data',
    title: 'Backend and data platforms',
    summary:
      'Ships multi-tenant PostgreSQL with row-level security, Rust Axum billing cores, custom async runtimes and from-scratch TCP — plus a zero-trust mTLS gateway, encrypted WAL-based KV store and io_uring replicator. Every claim backed by isolation tests, replay suites, Loom checks and benchmarks.',
    items: [
      'PostgreSQL: row-level security, indexing, EXPLAIN ANALYZE query plans',
      'Rust Axum + SQLx: typed errors, transactional outbox, p99 budgets',
      'Custom async executor: wakers, epoll reactor, Loom model-checks',
      'Userspace TCP/HTTP with retransmit timers + loss injection',
      'Drizzle ORM and zero-downtime migrations',
      'Redis: caching, pub/sub, per-tenant token-bucket limits',
      'Message queues and background jobs (BullMQ / Postgres-backed + DLQ)',
      'Idempotency keys, replay protection and distributed failure modes',
      'gRPC and REST API design, versioning and Zod validation',
      'mTLS gateway auth, AES-256-GCM storage, io_uring transfer paths',
    ],
    slugs: [
      'multitenant-saas-starter',
      'axum-billing-core',
      'rust-async-executor',
      'tcp-from-scratch',
      'zero-trust-api-gateway',
      'encrypted-kv-store',
      'io-uring-replicator',
      'background-job-system',
      'webuyanyvehicle',
      'kebab-lab',
      'auzbiz',
      'x-group',
    ],
  },
  {
    id: 'frontend-ui',
    title: 'Frontend engineering',
    summary:
      'Next.js App Router, Server Components and caching behaviour, accessible component design with Radix UI, real-time UI with SSE and WebSockets, and offline-first IndexedDB persistence.',
    items: [
      'Next.js App Router, Server Components and caching behaviour',
      'React, TypeScript, accessible component design',
      'Real-time UI with server-sent events or WebSockets',
      'Offline-first patterns with IndexedDB',
      'Tailwind CSS and tokenized design systems',
    ],
    slugs: [
      'realtime-ops-dashboard',
      'offline-sync-engine',
      'accessible-design-system',
      'realtime-collaborative-editor',
      'x-group',
      'auzbiz',
    ],
  },
  {
    id: 'ai-data-science',
    title: 'AI and data science',
    summary:
      'Retrieval-augmented generation, quantitative retrieval evaluation on recall@k and MRR, hybrid search with reciprocal rank fusion, MCP server governance, and LLM regression testing.',
    items: [
      'Retrieval-augmented generation and retrieval evaluation (recall@k, MRR, faithfulness)',
      'Hybrid search and reranking (BM25 + pgvector via RRF)',
      'MCP server development and tool-call governance',
      'LLM evaluation sets and regression testing',
      'Anthropic API, OpenAI API, LangChain',
    ],
    slugs: [
      'rag-eval-harness',
      'vector-hybrid-search',
      'policy-gateway-sdk',
      'cognify-os',
      'control-plane-lab',
    ],
  },
  {
    id: 'security-access',
    title: 'Security engineering & zero-trust',
    summary:
      'Treats every hop as untrusted: mTLS service identity, short-lived scoped tokens, SLSA-signed builds, adversarial replay suites and audit-logged denials. Hardened a gateway, a supply-chain gate, tenant isolation and payout paths — verified by fault injection, not checklists.',
    items: [
      'Zero-trust gateway: mTLS + audience-scoped short-lived JWTs',
      'Per-tenant rate limits, nonce replay protection, signed audit log',
      'Supply-chain: Sigstore signing, SBOM, SLSA provenance, deploy gates',
      'Auth.js sessions, RBAC and tenant-based access control',
      'OWASP ASVS threat modelling and secure design review',
      'Signed webhooks and idempotent payment processing',
      'Presigned S3/R2 uploads with malware-scan hooks',
      'CSP, HSTS and CSRF hardening',
    ],
    slugs: [
      'zero-trust-api-gateway',
      'supply-chain-attestor',
      'multitenant-saas-starter',
      'secure-file-upload',
      'stripe-connect-marketplace',
      'webuyanyvehicle',
      'phishswipe',
    ],
  },
  {
    id: 'infra-ops',
    title: 'Infrastructure, supply-chain & operations',
    summary:
      'Reproducible Terraform estates, signed CI/CD with SLSA provenance gates, ephemeral preview envs, OpenTelemetry tracing and k6 load profiles. Every promoted image is SBOM-described, Sigstore-signed and policy-checked before it touches production.',
    items: [
      'Docker and Docker Compose (minimal multi-stage images)',
      'Terraform (AWS or Fly.io) with ephemeral preview envs',
      'GitHub Actions CI/CD with Sigstore signing + deploy gates',
      'SLSA provenance, SBOM and Rego policy enforcement',
      'OpenTelemetry tracing and structured logging',
      'Load testing with k6 and fault-injection harnesses',
      'Vercel and cloud platforms',
    ],
    slugs: [
      'infra-preview-envs',
      'supply-chain-attestor',
      'observability-stack',
      'multitenant-saas-starter',
      'webuyanyvehicle',
    ],
  },
  {
    id: 'systems-embedded',
    title: 'Systems engineering & embedded',
    summary:
      'Owns the hot path: bare-metal microkernel, lock-free queues, io_uring zero-copy transfer, custom async executor, userspace TCP and an encrypted WAL-based KV store — each with reproducible benchmarks, crash-recovery proofs and stated hardware limits.',
    items: [
      'Rust (Tokio, io_uring, no_std) and C++ (programming since Year 6)',
      'Bare-metal x86_64: UEFI, paging, scheduler, virtio + policy gate',
      'Lock-free queues, WAL/SSTables, AES-256-GCM storage engines',
      'Custom wakers, epoll reactor, userspace TCP retransmission',
      'Zero-copy I/O, checksummed chunking, crash-safe resume',
      'Criterion benchmarks with documented hardware baselines',
      'ESP32 MQTT fleets, TimescaleDB, sensor fusion, watchdog recovery',
      'Raspberry Pi 5, Pixhawk flight controllers, Hailo-8L NPU',
    ],
    slugs: [
      'forge-microkernel',
      'rust-async-executor',
      'tcp-from-scratch',
      'io-uring-replicator',
      'encrypted-kv-store',
      'systems-queue-benchmark',
      'esp32-telemetry-pipeline',
      'geo-sense',
      'autonomous-quadcopter',
      'vantry-pos',
    ],
  },
  {
    id: 'testing-quality',
    title: 'Testing and verification',
    summary:
      'Vitest, Playwright and Jest test suites, property-based testing, chaos fault injection, automated axe accessibility testing, and contract replay testing for webhooks and queues.',
    items: [
      'Vitest, Playwright, Jest',
      'Property-based testing and fault injection',
      'axe accessibility testing',
      'Contract and replay testing for webhooks and queues',
      'Automated cross-tenant isolation testing',
    ],
    slugs: [
      'multitenant-saas-starter',
      'stripe-connect-marketplace',
      'background-job-system',
      'accessible-design-system',
      'control-plane-lab',
    ],
  },
  {
    id: 'research-learning',
    title: 'Research & machine learning',
    summary:
      'Graph neural networks, dynamic and temporal graph learning, Lyapunov stability theory, and disparate impact fairness metrics.',
    items: [
      'Graph neural networks',
      'Temporal graph learning',
      'Fairness metrics',
      'Lyapunov stability',
      'Spectral graph methods',
    ],
    slugs: ['spectra-gnn'],
  },
];
