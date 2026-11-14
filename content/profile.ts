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
      items: ['Next.js', 'React', 'Tailwind CSS', 'Three.js', 'GSAP'],
    },
    {
      group: 'Backend & data',
      items: ['PostgreSQL', 'Supabase', 'Drizzle ORM', 'Flask', 'REST APIs', 'pgvector'],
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
      items: ['JWT', 'CSP / HSTS', 'Rate limiting', 'Sentry', 'Docker', 'Vitest / Jest'],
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
      status: 'Browser prototype',
      role: 'Creator',
      tagline:
        'A swipe-based phishing-awareness game that turns fictional email and SMS scenarios into short, explainable learning rounds.',
      stack: ['HTML', 'CSS', 'Vanilla JavaScript', 'Local storage', 'GitHub Pages workflow'],
      links: [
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
        'Source and product documentation are public. A production deployment is not claimed here. The application is an educational prototype with fictional scenarios.',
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
    slugs: ['kebab-lab', 'webuyanyvehicle', 'x-group'],
  },
  {
    id: 'product',
    index: '04',
    title: 'Product & interface engineering',
    summary:
      'Next.js and React surfaces with a real design system, accessible interactions, Three.js scenes and print-ready output. Interfaces built around the system’s actual states.',
    proof: 'Next.js · design systems · interaction',
    slugs: ['x-group', 'auzbiz', 'phishswipe'],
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
