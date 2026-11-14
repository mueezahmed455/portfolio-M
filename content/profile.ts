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

export const profile = {
  name: 'Mueez Ahmed',
  alias: 'Mo',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-m.vercel.app',
  headline: 'AI systems · backend platforms · automation',
  thesis:
    'Computer science student at Keele. Independent builder of AI governance runtimes, backend platforms and workflow automation.',
  heroLineOne: 'I build the systems',
  heroLineTwo: 'between intent and action.',
  intro:
    'I work across the stack: policy at the agent/tool boundary, PostgreSQL-backed APIs, payment and order workflows, and the interfaces that make those states legible. The common thread is systems that can explain what they did.',
  currentFocus:
    'Current focus: Cognify OS, backend platforms and the automation layer around them.',
  location: 'United Kingdom',
  email: 'mueezahmad69@gmail.com',
  links: {
    github: 'https://github.com/mueezahmed455',
    linkedin: 'https://www.linkedin.com/in/mueezahmed/',
  },
  education: {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Keele University',
    period: '2025–2029',
  },
  recognition: [
    {
      title: 'Intel ISEF',
      context: 'National Champion',
    },
    {
      title: 'TEKNOFEST',
      context: 'Global Top-3',
    },
    {
      title: 'Hack Keele',
      context: 'Winning team',
    },
  ],
  recognitionNote:
    'Award project titles, categories and years are being verified against the original records and will be linked once confirmed.',
  frameworks: [
    {
      group: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C++ (Arduino)'],
    },
    {
      group: 'Product engineering',
      items: [
        'Next.js',
        'React',
        'Tailwind CSS',
        'Three.js',
        'GSAP',
        'Service workers',
        'i18n',
      ],
    },
    {
      group: 'Backend & data',
      items: [
        'PostgreSQL',
        'Supabase',
        'Drizzle ORM',
        'Flask',
        'REST APIs',
        'pgvector',
        'Firebase',
      ],
    },
    {
      group: 'Automation & messaging',
      items: ['Stripe', 'QStash', 'Resend', 'BullMQ', 'Webhooks', 'Order state machines'],
    },
    {
      group: 'AI & retrieval',
      items: [
        'Model Context Protocol',
        'Agent governance',
        'Retrieval evaluation',
        'Graph neural networks',
      ],
    },
    {
      group: 'Security & operations',
      items: [
        'JWT',
        'CSP / HSTS',
        'Rate limiting',
        'Firestore rules',
        'Sentry',
        'Docker',
        'Vitest / Jest',
      ],
    },
    {
      group: 'Embedded',
      items: ['ESP32', 'Arduino', 'Sensor fusion', 'I2C / SPI', 'Watchdog timers'],
    },
  ],
  projects: [
    {
      slug: 'cognify-os',
      code: 'SYS-01',
      name: 'Cognify OS',
      discipline: 'AI infrastructure',
      status: 'Active development',
      live: true,
      role: 'Founder & systems architect',
      tagline:
        'A control point between AI agents and the tools they call. Policy decisions, scoped identity, human approval and an auditable record sit on the execution path.',
      stack: ['TypeScript', 'Next.js', 'MCP', 'PostgreSQL', 'Drizzle', 'pgvector', 'Redis', 'Docker'],
      links: [
        { label: 'Open live web app', href: 'https://cognify-os-seven.vercel.app' },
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
      name: 'X.Group',
      discipline: 'Product engineering',
      status: 'Live web presence',
      live: true,
      role: 'Founder-led product',
      tagline:
        'An operating layer for growing firms: workflow automation, multi-tenant isolation and a real-time control plane.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'GSAP'],
      links: [
        { label: 'Visit the product site', href: 'https://xgroup-web.vercel.app' },
        { label: 'View source', href: 'https://github.com/mueezahmed455/xgroup' },
      ],
      problem:
        'Automation products tend to accumulate disconnected shortcuts. X.Group approaches automation as infrastructure: a coherent operating layer where workflow boundaries and customer isolation are explicit.',
      architecture:
        'The current web application is built with the Next.js App Router and TypeScript. The interface uses Tailwind CSS, with Three.js / React Three Fiber and motion tooling shaping the product’s visual experience.',
      tradeoff:
        'The product direction is broader than the current build. This case study judges the shipped web presence, not the roadmap, and individual capabilities should be read from what is exposed in the product today.',
      adr: {
        code: 'ADR-002',
        title: 'Tenant boundaries before workflow breadth',
        decision:
          'Establish workspace isolation and a control-plane model before expanding the automation catalogue.',
        consequence:
          'The current build demonstrates the product’s direction and interaction quality; integration depth should not be inferred from the broader vision.',
      },
      facts: [
        {
          label: 'Stack',
          items: [
            'Next.js App Router',
            'TypeScript',
            'Tailwind CSS',
            'Three.js + React Three Fiber',
            'GSAP + Framer Motion',
            'Lenis scroll interaction',
          ],
        },
        {
          label: 'Product themes',
          text: 'Workflow orchestration · tenant isolation · operational visibility · automation infrastructure',
        },
      ],
      scopeNote:
        'The site is live and the repository is public. Individual product capabilities should be judged by what is exposed in the current build, not inferred from the broader roadmap.',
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
        'A swipe-based phishing-awareness game that turns fictional email and SMS scenarios into short, explainable learning rounds.',
      stack: ['HTML', 'CSS', 'Vanilla JavaScript', 'Local storage', 'GitHub Pages workflow'],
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
      slug: 'auzbiz',
      code: 'SYS-03',
      name: 'AUZBIZ',
      discipline: 'Product engineering',
      status: 'Live platform',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'A travel-services application spanning enquiries, sample fare analysis, tours, visa information and content managed through an administrative interface.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'NextAuth'],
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
      slug: 'spectra-gnn',
      code: 'RES-01',
      name: 'SPECTRA-GNN',
      discipline: 'Applied research',
      status: 'Manuscript in progress',
      role: 'Research collaborator',
      tagline:
        'An academic research project exploring graph neural network methods, with a manuscript being developed through academic collaboration.',
      stack: [
        'Graph neural networks',
        'Relational learning',
        'Model evaluation',
        'Academic collaboration',
      ],
      links: [],
      problem:
        'The project reflects an interest in learning from relational structure: how entities, links and neighbourhood context can be represented for machine-learning tasks.',
      architecture:
        'The current work is a draft. As it matures, the research record can document the precise question, dataset and benchmark design, model formulation, ablation strategy and reproducible results — taken from the manuscript and experiments rather than assumed.',
      tradeoff:
        'No results, benchmarks or publication claims appear here. The research is documented at the level of direction until the manuscript and experiments are ready to share.',
      adr: {
        code: 'NOTE-001',
        title: 'Publish after validation',
        decision:
          'Keep this entry at research-note scope until the manuscript and experimental results are complete.',
        consequence:
          'The page documents direction and intent without presenting an unpublished draft as a peer-reviewed contribution.',
      },
      facts: [
        {
          label: 'Status',
          items: [
            'Manuscript in development',
            'Academic collaboration',
            'Not yet a peer-reviewed publication',
            'Results and citations to be added after validation',
          ],
        },
        {
          label: 'Research interest',
          text: 'Graph neural networks · relational learning · model evaluation · reproducible experimentation',
        },
      ],
      scopeNote:
        'This is research in progress, not a published paper or a peer-reviewed result. The entry will be expanded when the technical paper and validated experimental results are ready to share.',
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
        'A serverless vehicle-buying platform: PostgreSQL-backed valuations, JWT admin access, asynchronous email and production security controls.',
      stack: ['Python', 'Flask', 'PostgreSQL', 'JWT', 'Vercel', 'QStash', 'Redis', 'Sentry'],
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
        'A restaurant commerce system with server-verified pricing, Stripe webhook settlement, kitchen workflow and operational admin.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Stripe', 'Resend', 'Zod'],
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
      slug: 'geo-sense',
      code: 'EDGE-01',
      name: 'Geo-Sense Africa',
      discipline: 'Embedded systems',
      status: 'Hackathon prototype',
      role: 'Hardware & firmware engineer (team)',
      tagline:
        'A dual-board multi-hazard early-warning system built on ESP32 and Arduino, with local WiFi telemetry and autonomous alerts.',
      stack: ['C++', 'Arduino', 'ESP32', 'Sensor fusion', 'WiFi', 'WebServer', 'Chart.js'],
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
        'Hack Keele 2026 team prototype. The repository includes firmware, a wiring guide and build photographs. Award attribution is still being verified; this is not a certified, field-deployed safety system.',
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
        'The deterministic policy, retrieval, security and ledger core behind this site’s workbench — small enough to inspect, tested enough to trust.',
      stack: ['TypeScript', 'Vitest', 'Cosine similarity', 'Policy evaluation', 'Next.js'],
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
      slug: 'dragon-tech',
      code: 'COM-01',
      name: 'Dragon-Tech',
      discipline: 'Automation & commerce',
      status: 'Live storefront prototype',
      live: true,
      role: 'Storefront & frontend engineer',
      tagline:
        'A live 17-entry technology storefront with Firebase auth, synced carts, admin operations and a test-mode Stripe surface, built without a frontend framework.',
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
  ] satisfies Project[],
};

export const practiceAreas: PracticeArea[] = [
  {
    id: 'ai-systems',
    index: '01',
    title: 'AI systems & control planes',
    summary:
      'Policy at the tool-call boundary, scoped identity, approval routing and retrieval evaluation. Deterministic cores first; model calls behind explicit interfaces.',
    proof: 'Policy · retrieval · evidence',
    slugs: ['cognify-os', 'control-plane-lab'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & data platforms',
    summary:
      'Serverless Python and Next.js route handlers, PostgreSQL and Supabase, JWT and role-gated admin, payment webhooks, queues and object storage.',
    proof: 'Postgres · queues · webhooks',
    slugs: ['webuyanyvehicle', 'kebab-lab', 'auzbiz'],
  },
  {
    id: 'automation',
    index: '03',
    title: 'Automation & workflow',
    summary:
      'Order state machines, kitchen queues, asynchronous email, payment events, delivery rules and operational dashboards. Automation treated as state, not a chain of cron jobs.',
    proof: 'State machines · events · ops',
    slugs: ['kebab-lab', 'dragon-tech', 'webuyanyvehicle', 'x-group'],
  },
  {
    id: 'product',
    index: '04',
    title: 'Product & interface engineering',
    summary:
      'Next.js and React surfaces with a real design system, accessible interactions, Three.js scenes and print-ready output. Interfaces built around the system’s actual states.',
    proof: 'Next.js · design systems · interaction',
    slugs: ['x-group', 'auzbiz', 'phishswipe', 'dragon-tech'],
  },
  {
    id: 'research-edge',
    index: '05',
    title: 'Research & embedded systems',
    summary:
      'Graph learning, sensor fusion and local-first alerting. Experiments and hardware documented at their actual maturity, with the caveats attached.',
    proof: 'GNN · ESP32 · sensor fusion',
    slugs: ['spectra-gnn', 'geo-sense'],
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
      'An ESP32 + Arduino multi-hazard prototype with flood, drought, tilt and motion inputs, EMA risk logic, a local WiFi dashboard and autonomous alarms. A Hack Keele 2026 team build; award attribution is still being verified.',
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
    id: 'independent-practice',
    role: 'Independent software engineer',
    organization: 'Independent practice',
    period: '2022 — Present',
    kind: 'Independent practice',
    summary:
      'Public work dates to 2022. Since then I have designed, built and documented live systems across AI governance, backend platforms, commerce, security and embedded prototypes, with an emphasis on explicit boundaries and auditable state.',
    highlights: [
      'Shipped WeBuyAnyVehicle, a serverless Flask/PostgreSQL platform with JWT admin sessions, QStash email, Redis rate limits and production security headers.',
      'Built The Kebab Lab, a Next.js/Supabase commerce system with server-side re-pricing, signed Stripe webhooks and an order status history.',
      'Documented architecture, trade-offs, failure boundaries and evidence links for ten case studies instead of presenting roadmap work as shipped.',
      'Maintain nine original public repositories; forked tooling is excluded from the portfolio.',
    ],
    slugs: ['webuyanyvehicle', 'kebab-lab', 'dragon-tech'],
  },
  {
    id: 'cognify-os',
    role: 'Founder & systems architect',
    organization: 'Cognify OS',
    period: 'Ongoing',
    kind: 'Product',
    summary:
      'Building a control point between agents and the tools they call, with policy evaluation, scoped identity, human approval and append-only evidence on the execution path.',
    highlights: [
      'Designs the policy engine and approval model at the MCP tool-call boundary.',
      'Keeps the enforcement boundary explicit: governed calls pass through Cognify, while arbitrary MCP traffic is not claimed to be intercepted.',
      'Pairs the control plane with a deterministic reference implementation and Vitest coverage in Control Plane Lab.',
    ],
    slugs: ['cognify-os', 'control-plane-lab'],
  },
  {
    id: 'spectra-gnn',
    role: 'Research collaborator',
    organization: 'SPECTRA-GNN',
    period: 'Ongoing',
    kind: 'Research',
    summary:
      'Contributing to an academic graph-neural-network manuscript focused on relational learning and reproducible model evaluation. The work is documented as research in progress, not a published result.',
    highlights: [
      'Explores graph-neural-network methods for relational data and neighbourhood-aware learning.',
      'Keeps results, benchmarks and citations unpublished until the manuscript and experiments are validated.',
    ],
    slugs: ['spectra-gnn'],
  },
  {
    id: 'geo-sense',
    role: 'Hardware & firmware engineer',
    organization: 'Geo-Sense Africa / Hack Keele',
    period: '2026',
    kind: 'Team project',
    summary:
      'A Hack Keele 2026 team prototype for local-first multi-hazard sensing, built on an ESP32 master and an Arduino Uno slave.',
    highlights: [
      'Built the dual-board sensor telemetry path and EMA-smoothed risk logic for flood, drought, tilt and motion signals.',
      'Added a local WiFi dashboard, OLED/LCD displays, servo/relay/buzzer alerts and watchdog recovery.',
      'Award attribution is still being verified; the system is a prototype, not certified safety infrastructure.',
    ],
    slugs: ['geo-sense'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-systems',
    title: 'AI systems & policy',
    summary:
      'Deterministic controls around model and tool behaviour, plus retrieval and relational-learning experiments.',
    items: [
      'MCP',
      'Policy evaluation',
      'Scoped identity',
      'Approval routing',
      'Retrieval evaluation',
      'Graph neural networks',
    ],
    slugs: ['cognify-os', 'control-plane-lab', 'spectra-gnn'],
  },
  {
    id: 'backend-data',
    title: 'Backend & data',
    summary:
      'APIs, relational schemas and managed infrastructure with explicit auth and failure boundaries.',
    items: [
      'Python',
      'Flask',
      'PostgreSQL',
      'Supabase',
      'Firebase',
      'Redis',
      'REST APIs',
      'Pooled connections',
      'SQL',
    ],
    slugs: ['webuyanyvehicle', 'kebab-lab', 'dragon-tech'],
  },
  {
    id: 'automation-commerce',
    title: 'Automation & commerce',
    summary:
      'Order and payment state, asynchronous messaging and server-side validation for commerce flows.',
    items: [
      'Stripe',
      'Stripe.js',
      'Webhook verification',
      'Idempotency',
      'QStash',
      'Resend',
      'Order state machines',
      'Promo and delivery rules',
    ],
    slugs: ['kebab-lab', 'webuyanyvehicle', 'dragon-tech'],
  },
  {
    id: 'product-interface',
    title: 'Product & interface',
    summary:
      'Typed interfaces and interaction systems that keep complex state legible.',
    items: [
      'TypeScript',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Three.js / R3F',
      'GSAP',
      'i18n',
      'Service workers',
    ],
    slugs: ['x-group', 'auzbiz', 'dragon-tech', 'phishswipe'],
  },
  {
    id: 'security-reliability',
    title: 'Security & reliability',
    summary:
      'Defensive defaults, auth boundaries and tests that make failure modes visible.',
    items: [
      'JWT',
      'CSP / HSTS',
      'CSRF',
      'Rate limiting',
      'Firestore rules',
      'Structured logs',
      'Sentry',
      'Vitest',
    ],
    slugs: ['webuyanyvehicle', 'dragon-tech', 'control-plane-lab'],
  },
  {
    id: 'embedded-sensing',
    title: 'Embedded & sensing',
    summary:
      'Local-first firmware and sensor pipelines built for constrained hardware.',
    items: [
      'C++ (Arduino)',
      'ESP32',
      'Sensor fusion',
      'Serial telemetry',
      'EMA filtering',
      'Watchdog timers',
    ],
    slugs: ['geo-sense'],
  },
];
