export type WorkbenchDomain = 'governance' | 'aiml' | 'security' | 'quant';

export const DISCIPLINES = [
  'AI infrastructure',
  'Backend engineering',
  'Automation & commerce',
  'Product engineering',
  'Security engineering',
  'Applied research',
  'Embedded systems',
] as const;

export type ProjectDiscipline = (typeof DISCIPLINES)[number];

export type RepoVisibility = 'public' | 'private';

export type PrimaryLanguage =
  | 'Rust'
  | 'TypeScript'
  | 'Python'
  | 'C++'
  | 'JavaScript';

export interface ProjectRepo {
  slug: string; // e.g. 'mueezahmed455/prism-gateway'
  visibility: RepoVisibility;
  href?: string; // set ONLY when visibility === 'public'
  primaryLanguage: PrimaryLanguage;
  note: string;
}

export type DiagramTier = 'ingress' | 'control' | 'compute' | 'storage';

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  tier: DiagramTier;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectDiagram {
  caption: string;
  boundaryLabel: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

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
  featured?: boolean;
  role: string;
  tagline: string;
  stack: string[];
  links: ProjectLink[];
  repo: ProjectRepo;
  diagram: ProjectDiagram;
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
    accentHex: '#d4f268',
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
    label: '03 // Security & Capability Isolation',
    short: 'Security',
    accentHex: '#fda4af',
    description:
      'Injection analysis, output-handling checks and explicit capability boundaries.',
  },
  quant: {
    label: '04 // Deterministic Finance',
    short: 'Ledger',
    accentHex: '#fcd34d',
    description:
      'Exact-integer double-entry settlement and order-matching invariants.',
  },
};

export const profile: Profile = {
  name: 'Mueez Ahmed',
  alias: 'Mo',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-m-black.vercel.app',
  headline:
    'AI Infrastructure & Systems Engineer — Founder of Cognify OS & X.Group',
  thesis:
    'Computer Science student at Keele University building deterministic control planes for AI agents, Rust backend infrastructure, and production web platforms.',
  heroLineOne: 'I build the control systems',
  heroLineTwo: 'between intent and action.',
  intro:
    'Founder of Cognify OS (tool-call governance for AI agents) and X.Group International (multi-tenant automation platform). My engineering focuses on explicit trust boundaries: Rust inference gateways, WebAssembly capability sandboxes, exact-integer ledgers, and PostgreSQL-backed production software. Studying BSc Computer Science at Keele University (2025–2028).',
  summary:
    'AI infrastructure and systems engineer focused on governed agent runtimes, Rust/PostgreSQL backend systems, and multi-tenant product engineering. Founder of Cognify OS and X.Group International. BSc (Hons) Computer Science student at Keele University (2025–2028). Public repositories are linked directly to GitHub; systems whose source is staged locally are marked explicitly as private repositories.',
  currentFocus:
    'Active focus: Cognify OS private beta, Rust infrastructure repositories staged for upload (prism-gateway, aegis-sandbox, meridian-ledger, quorum-kv), and Vantry POS pilot preparation.',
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
      title: 'Hack Keele',
      context: '1st Place — Geo-Sense · 2026',
    },
  ],
  recognitionNote:
    'Public source repositories and live deployments are separated from private repositories staged for upload. References and technical walkthroughs available on request.',
  frameworks: [
    {
      group: 'Languages',
      items: ['Rust', 'TypeScript', 'Python', 'SQL', 'C++', 'JavaScript'],
    },
    {
      group: 'AI & Agent Infrastructure',
      items: [
        'Model Context Protocol (MCP)',
        'Wasmtime / WASI capability sandboxing',
        'pgvector + BM25 hybrid retrieval (RRF)',
        'SSE inference proxying & circuit breakers',
        'Deterministic policy & evaluation gates',
      ],
    },
    {
      group: 'Backend & Distributed Systems',
      items: [
        'Axum & Tokio (async Rust)',
        'PostgreSQL (RLS, SQLx, row locking)',
        'Redis (Lua token buckets, rate limits)',
        'Raft replication & WAL/LSM storage',
        'Double-entry settlement & outbox pattern',
      ],
    },
    {
      group: 'Product & Frontend',
      items: [
        'Next.js App Router',
        'React 19',
        'Tailwind CSS 4',
        'Tauri 2 (offline desktop)',
        'Three.js / WebGL',
      ],
    },
    {
      group: 'Security & Verification',
      items: [
        'Scoped identity & signed webhooks',
        'OpenTelemetry (W3C traceparent)',
        'proptest / deterministic simulation',
        'Vitest & k6 load profiles',
        'CSP, HSTS, CSRF hardening',
      ],
    },
    {
      group: 'Embedded & Hardware',
      items: [
        'ESP32 & Arduino Uno (serial fusion)',
        'Pixhawk / MAVLink UART',
        'Raspberry Pi 5 & Hailo-8L NPU',
        'SQLite WAL & ESC/POS serial I/O',
      ],
    },
  ],
  projects: [
    // -------------------------------------------------------------------------
    // Featured Flagships (7)
    // -------------------------------------------------------------------------
    {
      slug: 'cognify-os',
      code: 'SYS-01',
      name: 'Cognify OS',
      discipline: 'AI infrastructure',
      status: 'Private beta · Live app',
      live: true,
      featured: true,
      role: 'Founder & systems architect',
      tagline:
        'Deterministic control plane sitting between AI agents and MCP tools: scoped identity, policy evaluation, human approval routing and hash-chained evidence logs.',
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
      repo: {
        slug: 'mueezahmed455/cognify-os',
        visibility: 'private',
        primaryLanguage: 'TypeScript',
        note: 'Private monorepo — active beta; source upload staged',
      },
      diagram: {
        caption: 'Enforced MCP boundary: every tool invocation resolves through identity, policy and approval state before execution.',
        boundaryLabel: 'Trust boundary: MCP gateway',
        nodes: [
          {
            id: 'agent',
            label: 'Agent Client',
            detail: 'Scoped bearer token',
            tier: 'ingress',
          },
          {
            id: 'gate',
            label: 'Policy Engine',
            detail: 'ALLOW / APPROVE / DENY',
            tier: 'control',
          },
          {
            id: 'approval',
            label: 'Approval Queue',
            detail: 'Human sign-off state',
            tier: 'control',
          },
          {
            id: 'tools',
            label: 'MCP Tool Host',
            detail: 'Pinned tool schemas',
            tier: 'compute',
          },
          {
            id: 'audit',
            label: 'Evidence Log',
            detail: 'Append-only Postgres',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'agent', to: 'gate', label: 'MCP JSON-RPC' },
          { from: 'gate', to: 'approval', label: 'REQUIRE_APPROVAL' },
          { from: 'gate', to: 'tools', label: 'signed grant' },
          { from: 'gate', to: 'audit', label: 'hash-chained event' },
          { from: 'tools', to: 'audit', label: 'execution receipt' },
        ],
      },
      problem:
        'Granting an autonomous agent a tool credential is granting it an execution capability. Prompt instructions alone cannot serve as a security boundary for actions that read tenant data, mutate records, or trigger external APIs. Cognify moves identity verification, declarative policy checks, and human sign-off directly into the runtime execution path.',
      architecture:
        'A Next.js control plane pairs with a dedicated MCP server exposing pinned tool schemas. A pure TypeScript policy package evaluates caller scope, resource selectors, and approval rules on every invocation. High-impact mutations transition into an explicit pending-approval state machine before dispatching to downstream workers, and every decision writes a hash-chained row to an append-only PostgreSQL evidence table.',
      tradeoff:
        'Cognify governs traffic explicitly routed through its MCP server rather than acting as a transparent universal network proxy. That narrower deployment contract adds an explicit gateway hop on governed tool calls, but makes every policy decision inspectable and unit-testable outside prompt wrappers.',
      adr: {
        code: 'ADR-001',
        title: 'Enforce policy at the tool-call boundary, not in prompts',
        decision:
          'Evaluate scoped identity and declarative resource rules in a pure TypeScript module inside the MCP gateway before executing any tool handler.',
        consequence:
          'Policy logic stays provider-independent and deterministically testable; every governed call incurs an explicit gateway hop and schema check.',
      },
      facts: [
        {
          label: 'Runtime layers',
          items: [
            'Next.js operator control plane',
            'Express + Model Context Protocol server',
            'Pure TypeScript policy evaluation engine',
            'Hash-chained append-only PostgreSQL log',
            'Redis / BullMQ async approval routing',
          ],
        },
        {
          label: 'Core primitives',
          text: 'Scoped agent identity · tool pinning · ALLOW / REQUIRE_APPROVAL / DENY verdicts · tamper-evident evidence trace',
        },
      ],
      scopeNote:
        'Web control plane is deployed at cognify-os-seven.vercel.app. The monorepo is currently private; it governs calls routed through its MCP server rather than intercepting arbitrary external traffic.',
    },
    {
      slug: 'prism-gateway',
      code: 'AI-02',
      name: 'Prism Gateway',
      discipline: 'AI infrastructure',
      status: 'Private repo · Code staging',
      live: false,
      featured: true,
      role: 'Systems architect',
      tagline:
        'Low-overhead multi-provider LLM inference gateway in Rust: zero-copy SSE stream framing, atomic Redis Lua token budgets, circuit-breaker failover and OpenTelemetry spans.',
      stack: [
        'Rust',
        'Axum',
        'Tokio',
        'Redis Lua',
        'OpenTelemetry',
        'SSE',
        'k6',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/prism-gateway',
        visibility: 'private',
        primaryLanguage: 'Rust',
        note: 'Private repository — uploading Rust/Axum proxy & k6 harness',
      },
      diagram: {
        caption: 'Pre-first-token failover protects callers before SSE headers commit; atomic Redis Lua enforces tenant TPM budgets.',
        boundaryLabel: 'Control: Pre-TTFT failover boundary',
        nodes: [
          {
            id: 'client',
            label: 'App Clients',
            detail: 'OpenAI-compat HTTP',
            tier: 'ingress',
          },
          {
            id: 'budget',
            label: 'Token Limiter',
            detail: 'Redis Lua sliding window',
            tier: 'control',
          },
          {
            id: 'router',
            label: 'Circuit Router',
            detail: 'Pre-TTFT failover',
            tier: 'compute',
          },
          {
            id: 'upstreams',
            label: 'Model Providers',
            detail: 'Anthropic / OpenAI / vLLM',
            tier: 'compute',
          },
          {
            id: 'otel',
            label: 'OTel Collector',
            detail: 'gen_ai.* trace spans',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'client', to: 'budget', label: 'POST /v1/chat' },
          { from: 'budget', to: 'router', label: 'reservation ok' },
          { from: 'router', to: 'upstreams', label: 'zero-copy SSE' },
          { from: 'router', to: 'otel', label: 'W3C traceparent' },
          { from: 'upstreams', to: 'budget', label: 'usage reconcile' },
        ],
      },
      problem:
        'Production LLM applications fail silently when upstream providers throttle, stall mid-stream, or change error formats, while naive Python proxy wrappers add serialization jitter and lose token accounting when clients disconnect early. Teams need a predictable edge gateway that enforces hard tenant budgets and clean failover semantics without buffering full completions.',
      architecture:
        'Built on Rust, Axum, and Tokio using zero-copy byte-slice SSE framing to inspect usage chunks without buffering response bodies. A Redis Lua script performs atomic sliding-window token-per-minute reservations pre-flight and reconciles actual output tokens on stream completion or drop. Per-upstream circuit breakers track error ratios and TTFT latency, exporting W3C OpenTelemetry gen_ai.* spans.',
      tradeoff:
        'Once HTTP 200 SSE headers and the first token flush to the caller, retrying transparently on another provider would splice incompatible completions together. The gateway therefore splits recovery cleanly: automatic provider failover applies strictly before first byte, while mid-stream failures emit structured terminal events and reconcile partial token usage.',
      adr: {
        code: 'ADR-002',
        title: 'Separate pre-first-token failover from mid-stream cancellation',
        decision:
          'Allow transparent upstream retries and fallback routing only prior to receiving the first SSE chunk; treat post-header stalls as explicit terminal errors.',
        consequence:
          'Prevents corrupted hybrid outputs from two models while keeping token ledgers accurate on aborted streams; callers must handle explicit mid-stream retry markers.',
      },
      facts: [
        {
          label: 'Gateway mechanics',
          items: [
            'Zero-copy SSE framing & disconnect reconciliation',
            'Atomic Redis Lua sliding-window TPM quotas',
            'Per-upstream circuit breakers & TTFT tracking',
            'W3C OpenTelemetry gen_ai.* span export',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository. Source code and k6 saturation harness will be linked automatically once pushed publicly.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Architecture and design decisions are documented here ahead of public release; no unverified production latency numbers are asserted.',
    },
    {
      slug: 'aegis-sandbox',
      code: 'SEC-01',
      name: 'Aegis Sandbox',
      discipline: 'Security engineering',
      status: 'Private repo · Code staging',
      live: false,
      featured: true,
      role: 'Security & systems engineer',
      tagline:
        'Capability-gated WebAssembly (Wasmtime WASI) runtime for isolating untrusted AI agent plugins and generated code with deterministic fuel metering and zero ambient access.',
      stack: [
        'Rust',
        'Wasmtime',
        'WASI',
        'Capability Security',
        'JSONL Replay',
        'Tokio',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/aegis-sandbox',
        visibility: 'private',
        primaryLanguage: 'Rust',
        note: 'Private repository — uploading Wasmtime host & capability suites',
      },
      diagram: {
        caption: 'Deny-by-default WASI host: modules receive zero ambient sockets or filesystem paths outside explicit per-invocation grants.',
        boundaryLabel: 'Isolation: Wasmtime linear memory + fuel',
        nodes: [
          {
            id: 'caller',
            label: 'Agent Orchestrator',
            detail: 'Task + manifest',
            tier: 'ingress',
          },
          {
            id: 'grants',
            label: 'Capability Policy',
            detail: 'Fuel, RAM & preopens',
            tier: 'control',
          },
          {
            id: 'wasm',
            label: 'Wasmtime Isolate',
            detail: 'WASI guest module',
            tier: 'compute',
          },
          {
            id: 'trap',
            label: 'Fuel Watchdog',
            detail: 'Deterministic trap',
            tier: 'control',
          },
          {
            id: 'transcript',
            label: 'Replay Transcript',
            detail: 'I/O + exit record',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'caller', to: 'grants', label: 'plugin manifest' },
          { from: 'grants', to: 'wasm', label: 'scoped preopen' },
          { from: 'trap', to: 'wasm', label: 'epoch / fuel cap' },
          { from: 'wasm', to: 'transcript', label: 'deterministic I/O' },
        ],
      },
      problem:
        'Executing LLM-synthesized scripts or third-party tool plugins directly inside a host Node.js or Python worker exposes environment secrets, open network sockets, and host filesystems. Spinning up full Docker containers per ephemeral tool call trades security for high cold-start overhead and daemon privileges that are awkward in multi-tenant agent runtimes.',
      architecture:
        'A Rust host runtime embeds Wasmtime to execute guest modules compiled to WASI under strict deny-by-default capabilities. Every invocation receives a hard linear-memory ceiling, an instruction-fuel budget enforced deterministically by the engine, zero ambient networking, and explicitly mapped virtual directory preopens. All stdin/stdout frames and host calls record into an inspectable replay transcript.',
      tradeoff:
        'WebAssembly guests cannot load arbitrary native C extensions or rely on full Linux syscall compatibility without explicit host bindings. Restricting plugins to WASI narrows ecosystem convenience in exchange for predictable memory bounds, unprivileged host execution, and deterministic fuel-based termination.',
      adr: {
        code: 'ADR-003',
        title: 'Choose WASI capability isolates over per-call OCI containers',
        decision:
          'Run untrusted tool plugins inside embedded Wasmtime sandboxes with explicit fuel budgets and zero ambient OS handles instead of invoking container runtimes.',
        consequence:
          'Removes privileged container daemon exposure and enables reproducible fuel traps; native OS binaries outside WASI must run in separate isolated services.',
      },
      facts: [
        {
          label: 'Isolation controls',
          items: [
            'Deny-by-default WASI host bindings',
            'Hard linear-memory ceiling per instance',
            'Instruction-fuel & epoch interruption caps',
            'Per-call scoped filesystem preopens',
            'Structured I/O replay transcript capture',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository. Host crate and adversarial escape-test fixtures are queued for GitHub upload.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Formal microVM isolation remains recommended for native binary execution; Aegis targets untrusted WASI-compiled tool code.',
    },
    {
      slug: 'meridian-ledger',
      code: 'BCK-01',
      name: 'Meridian Ledger',
      discipline: 'Backend engineering',
      status: 'Private repo · Code staging',
      live: false,
      featured: true,
      role: 'Backend & systems engineer',
      tagline:
        'Immutable double-entry financial ledger and settlement core in Rust: exact 64-bit minor units, deadlock-free account locking, transactional outbox payouts and proptest invariants.',
      stack: [
        'Rust',
        'Axum',
        'SQLx',
        'PostgreSQL',
        'Transactional Outbox',
        'proptest',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/meridian-ledger',
        visibility: 'private',
        primaryLanguage: 'Rust',
        note: 'Private repository — uploading SQLx settlement core & proptest suite',
      },
      diagram: {
        caption: 'Balanced journal entries commit atomically with an outbox record; workers lease pending payouts via SKIP LOCKED.',
        boundaryLabel: 'Invariant: Σ debits == Σ credits per tx',
        nodes: [
          {
            id: 'api',
            label: 'Axum Transfer API',
            detail: 'Idempotency-Key guard',
            tier: 'ingress',
          },
          {
            id: 'lock',
            label: 'Ordered Locker',
            detail: 'Lexicographic row locks',
            tier: 'control',
          },
          {
            id: 'tx',
            label: 'Journal Posting',
            detail: 'i64 minor-unit entries',
            tier: 'storage',
          },
          {
            id: 'outbox',
            label: 'Outbox Worker',
            detail: 'SKIP LOCKED relay',
            tier: 'compute',
          },
          {
            id: 'psp',
            label: 'Stripe Payouts',
            detail: 'Signed webhook sync',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'api', to: 'lock', label: 'SQLx tx begin' },
          { from: 'lock', to: 'tx', label: 'ordered SELECT FOR UPDATE' },
          { from: 'tx', to: 'outbox', label: 'atomic outbox insert' },
          { from: 'outbox', to: 'psp', label: 'idempotent transfer' },
        ],
      },
      problem:
        'Mutable balance columns break under concurrent retries, floating-point rounding drift, and partial failures between database commits and external payout webhooks. Without immutable journal lines, idempotency enforcement, and deadlock-free locking, racing transfers silently corrupt account state.',
      architecture:
        'Compile-checked SQLx queries run inside strict PostgreSQL transactions using exact 64-bit integer minor units. Before inserting debit and credit legs, the posting engine sorts participating account IDs lexicographically prior to acquiring row locks, preventing AB-BA deadlocks. Outbound Stripe payouts write into a transactional outbox table consumed by workers via FOR UPDATE SKIP LOCKED.',
      tradeoff:
        'Lexicographically ordered row locks serialize transfers touching the same hot clearing account and add one indexed outbox row per settlement. That intentional contention guarantees mathematically exact zero-sum balances and crash-safe replay semantics without distributed two-phase commit.',
      adr: {
        code: 'ADR-004',
        title: 'Immutable journal lines with ordered row locking and outbox relay',
        decision:
          'Derive account state from balanced append-only postings inside one Postgres transaction using sorted account locks and a durable outbox.',
        consequence:
          'Eliminates rounding bugs, AB-BA deadlocks, and lost payout side effects under retries; single hot accounts serialize at the Postgres lock layer.',
      },
      facts: [
        {
          label: 'Financial guarantees',
          items: [
            'Exact i64 minor-unit arithmetic (no floats)',
            'Lexicographically sorted account row locking',
            'Request idempotency key state machine',
            'FOR UPDATE SKIP LOCKED payout outbox',
            'proptest invariants asserting zero-sum balance',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository. Migrations, Axum service, and property-based concurrency tests are queued for upload.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Engineered as a deterministic settlement reference core with test-mode payout integration rather than a licensed banking system.',
    },
    {
      slug: 'x-group',
      code: 'PRD-01',
      name: 'X.Group International',
      discipline: 'Product engineering',
      status: 'Live platform',
      live: true,
      featured: true,
      role: 'Founder & lead engineer',
      tagline:
        'Multi-tenant workflow automation platform for growing service firms: workspace schema isolation, PostgreSQL operational state, and n8n + LLM prospecting pipelines.',
      stack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'PostgreSQL',
        'n8n',
        'OpenAI API',
        'Three.js',
      ],
      links: [
        {
          label: 'Visit live platform',
          href: 'https://xgroup-web.vercel.app',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/xgroup',
        },
      ],
      repo: {
        slug: 'mueezahmed455/xgroup',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/xgroup',
        primaryLanguage: 'TypeScript',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Tenant-scoped automation pipelines isolate customer state inside PostgreSQL while orchestrating outbound n8n workflows.',
        boundaryLabel: 'Isolation: workspace tenant context',
        nodes: [
          {
            id: 'web',
            label: 'Client Workspace',
            detail: 'Next.js App Router',
            tier: 'ingress',
          },
          {
            id: 'scope',
            label: 'Tenant Guard',
            detail: 'Workspace isolation',
            tier: 'control',
          },
          {
            id: 'n8n',
            label: 'Workflow Engine',
            detail: 'n8n + OpenAI API',
            tier: 'compute',
          },
          {
            id: 'db',
            label: 'PostgreSQL',
            detail: 'Leads & audit state',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'web', to: 'scope', label: 'authenticated HTTPS' },
          { from: 'scope', to: 'n8n', label: 'scoped webhook' },
          { from: 'n8n', to: 'db', label: 'status + trace write' },
          { from: 'db', to: 'web', label: 'live workspace view' },
        ],
      },
      problem:
        'Service firms frequently stitch together fragile spreadsheets, unmonitored webhook chains, and shared automation credentials. When workflows silently stall or bleed state between clients, operators lose visibility into what was actually sent or queued.',
      architecture:
        'A Next.js and TypeScript web platform backed by PostgreSQL coordinates tenant-isolated automation workflows orchestrated through n8n and the OpenAI API. Prospecting, qualification, and follow-up stages write explicit execution states back to the database so operators inspect queue health from a single interface.',
      tradeoff:
        'Prioritizing clean workspace boundaries and observable state before adding dozens of third-party integrations slowed early connector breadth, but kept client automation flows predictable and easier to debug.',
      adr: {
        code: 'ADR-005',
        title: 'Formalize tenant isolation before expanding connector count',
        decision:
          'Anchor every workflow run and lead record inside strict workspace boundaries in PostgreSQL before adding additional third-party adapters.',
        consequence:
          'Client records stay isolated across automated runs; onboarding each new external connector requires an explicit schema mapping.',
      },
      facts: [
        {
          label: 'Platform layers',
          items: [
            'Next.js App Router & TypeScript interface',
            'Workspace-scoped PostgreSQL data model',
            'n8n + OpenAI API workflow orchestration',
            'Three.js / GSAP interactive product surface',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Deployed at xgroup-web.vercel.app with public source at github.com/mueezahmed455/xgroup.',
        },
      ],
      scopeNote:
        'Live web presence and public GitHub repository. Platform scope reflects deployed product architecture without publishing confidential client revenue figures.',
    },
    {
      slug: 'vantry-pos',
      code: 'PRD-02',
      name: 'Vantry POS',
      discipline: 'Product engineering',
      status: 'Private repo · Pilot prep',
      live: false,
      featured: true,
      role: 'Systems & desktop engineer',
      tagline:
        'Offline-first point-of-sale terminal for UK off-licence retail built with Rust, Tauri 2 and SQLite WAL: zero-cloud checkout, native serial hardware I/O and Challenge-25 logging.',
      stack: [
        'Rust',
        'Tauri 2',
        'SQLite WAL',
        'TypeScript',
        'ESC/POS Serial',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/vantry-pos',
        visibility: 'private',
        primaryLanguage: 'Rust',
        note: 'Private repository — Rust/Tauri core & serial drivers staged for upload',
      },
      diagram: {
        caption: 'All checkout mutations commit locally to SQLite WAL with zero network dependency while dedicated threads drive serial hardware.',
        boundaryLabel: 'Fault model: zero-cloud local checkout',
        nodes: [
          {
            id: 'cashier',
            label: 'Tauri Cashier UI',
            detail: 'Barcode + Challenge-25',
            tier: 'ingress',
          },
          {
            id: 'ipc',
            label: 'Rust IPC Commands',
            detail: 'Typed checkout rules',
            tier: 'control',
          },
          {
            id: 'hw',
            label: 'Peripheral Thread',
            detail: 'ESC/POS + drawer kick',
            tier: 'compute',
          },
          {
            id: 'sqlite',
            label: 'SQLite (WAL)',
            detail: 'Crash-safe local ledger',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'cashier', to: 'ipc', label: 'Tauri invoke' },
          { from: 'ipc', to: 'sqlite', label: 'ACID WAL commit' },
          { from: 'ipc', to: 'hw', label: 'receipt / pulse cmd' },
        ],
      },
      problem:
        'Browser-only POS apps stall whenever shop broadband drops, add awkward print-dialog friction for thermal receipts, and struggle with low-latency barcode bursts or UK Challenge-25 compliance prompts during busy retail hours.',
      architecture:
        'Tauri 2 pairs a lightweight TypeScript operator surface with a native Rust backend handling business rules, SQLite write-ahead-logged persistence, and dedicated serial/USB worker threads for ESC/POS receipt printing and cash-drawer kickout signals. Every checkout finishes locally without waiting on a remote API.',
      tradeoff:
        'Shipping a native desktop binary eliminates cloud round-trips and reduces memory footprint compared to Electron, at the cost of platform-specific packaging and explicit local schema migration discipline across terminals.',
      adr: {
        code: 'ADR-006',
        title: 'Local-first Rust core over cloud-dependent web POS',
        decision:
          'Execute pricing, age-verification audit logging, SQLite persistence, and serial I/O inside a native Rust/Tauri 2 process.',
        consequence:
          'Keeps the till operational through ISP outages with direct hardware access; multi-terminal synchronization must be layered cleanly as an async replica job.',
      },
      facts: [
        {
          label: 'Retail workflows',
          items: [
            'High-speed barcode scan & SKU lookup',
            'Mandatory Challenge-25 verification audit log',
            'Split-tender cash and card tracking',
            'Direct USB/serial ESC/POS printer driver',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository under active development ahead of store pilot testing.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Single-terminal offline checkout and local persistence are the primary scope; multi-terminal sync is planned as a subsequent phase.',
    },
    {
      slug: 'quorum-kv',
      code: 'BCK-02',
      name: 'Quorum KV',
      discipline: 'Backend engineering',
      status: 'Private repo · Code staging',
      live: false,
      featured: true,
      role: 'Systems engineer',
      tagline:
        'Encrypted distributed key-value storage engine in Rust: CRC32-framed WAL, LSM SSTable compaction, AES-256-GCM envelope encryption and deterministic Raft partition testing.',
      stack: [
        'Rust',
        'WAL + LSM',
        'AES-256-GCM',
        'Raft',
        'Bloom Filters',
        'Tokio',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/quorum-kv',
        visibility: 'private',
        primaryLanguage: 'Rust',
        note: 'Private repository — uploading WAL/LSM engine & Raft simulator',
      },
      diagram: {
        caption: 'Writes append to a CRC32-framed encrypted WAL across a Raft quorum before acknowledging clients and compacting into SSTables.',
        boundaryLabel: 'Durability: Raft quorum + fsync WAL',
        nodes: [
          {
            id: 'cli',
            label: 'KV Client',
            detail: 'Linearizable put/get',
            tier: 'ingress',
          },
          {
            id: 'raft',
            label: 'Raft Consensus',
            detail: '3-node log replication',
            tier: 'control',
          },
          {
            id: 'crypto',
            label: 'Block Cipher',
            detail: 'AES-256-GCM envelope',
            tier: 'compute',
          },
          {
            id: 'wal',
            label: 'CRC32 WAL',
            detail: 'Torn-write truncation',
            tier: 'storage',
          },
          {
            id: 'lsm',
            label: 'SSTable LSM',
            detail: 'Bloom filter + compact',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'cli', to: 'raft', label: 'RPC proposal' },
          { from: 'raft', to: 'crypto', label: 'committed entry' },
          { from: 'crypto', to: 'wal', label: 'fsync frame' },
          { from: 'wal', to: 'lsm', label: 'memtable flush' },
        ],
      },
      problem:
        'Plaintext embedded stores leave sensitive operational state exposed at rest, while unverified replication code silently drops acknowledged writes during leader elections, network partitions, or mid-write power loss.',
      architecture:
        'A Rust LSM storage engine fronts an append-only Write-Ahead Log framed with CRC32 checksums so torn tail frames truncate cleanly on reboot. In-memory skiplist memtables flush to sorted immutable SSTables indexed with Bloom filters. Every disk block is sealed via envelope AES-256-GCM encryption, and a 3-node Raft layer replicates entries under a seeded deterministic partition simulator.',
      tradeoff:
        'Per-batch fsync durability, CRC verification, and authenticated block encryption trade peak write throughput for verifiable recoverability and opacity on disk. Compaction requires bounded background I/O headroom.',
      adr: {
        code: 'ADR-007',
        title: 'Deterministic simulation harness before live cluster tuning',
        decision:
          'Drive Raft elections, packet drops, clock skew, and torn WAL frames through a seeded single-process simulator before optimizing network transport.',
        consequence:
          'Every discovered safety bug reproduces deterministically from one integer seed; raw TCP benchmark tuning waits until correctness invariants pass.',
      },
      facts: [
        {
          label: 'Storage primitives',
          items: [
            'CRC32-framed WAL with torn-write recovery',
            'Skiplist memtable → Bloom-filtered SSTables',
            'AES-256-GCM envelope block encryption',
            '3-node Raft quorum replication',
            'Seeded deterministic fault simulator',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository. Storage crate, compaction tests, and simulation seeds are queued for upload.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Focused on storage-engine correctness and crash-recovery semantics; no production SLA claim is made.',
    },

    // -------------------------------------------------------------------------
    // Complete Archive Systems (9)
    // -------------------------------------------------------------------------
    {
      slug: 'chronicle-eval',
      code: 'AI-03',
      name: 'Chronicle Eval',
      discipline: 'AI infrastructure',
      status: 'Private repo · Code staging',
      live: false,
      role: 'ML systems engineer',
      tagline:
        'Hybrid PostgreSQL retrieval (BM25 tsvector + pgvector HNSW fused via RRF) paired with a deterministic golden-dataset CI gate measuring Recall@k, MRR and NDCG@10.',
      stack: [
        'Python',
        'PostgreSQL',
        'pgvector',
        'tsvector',
        'RRF',
        'GitHub Actions',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/chronicle-eval',
        visibility: 'private',
        primaryLanguage: 'Python',
        note: 'Private repository — uploading hybrid RRF SQL & GitHub Actions eval gate',
      },
      diagram: {
        caption: 'Lexical and dense vector searches execute inside a single PostgreSQL query and fuse via Reciprocal Rank Fusion before CI scoring.',
        boundaryLabel: 'Gate: PR retrieval regression check',
        nodes: [
          {
            id: 'golden',
            label: 'Golden Query Set',
            detail: 'Versioned JSONL truth',
            tier: 'ingress',
          },
          {
            id: 'sql',
            label: 'Hybrid SQL Engine',
            detail: 'BM25 + pgvector HNSW',
            tier: 'storage',
          },
          {
            id: 'rrf',
            label: 'RRF Fusion',
            detail: 'Rank normalization',
            tier: 'compute',
          },
          {
            id: 'gate',
            label: 'CI Eval Gate',
            detail: 'Recall@k / MRR / NDCG',
            tier: 'control',
          },
        ],
        edges: [
          { from: 'golden', to: 'sql', label: 'fixed query batch' },
          { from: 'sql', to: 'rrf', label: 'top-N candidates' },
          { from: 'rrf', to: 'gate', label: 'metric delta report' },
        ],
      },
      problem:
        'Retrieval pipelines degrade quietly whenever chunk widths, embedding models, or HNSW parameters change. Pure vector search misses exact SKUs and identifiers, while teams without automated golden-set gates rely on anecdotal spot checks.',
      architecture:
        'Combines PostgreSQL GIN tsvector lexical ranking with pgvector HNSW cosine similarity inside unified SQL queries merged using Reciprocal Rank Fusion (RRF). A Python harness runs versioned question-to-passage truth sets in GitHub Actions and emits Recall@{1,5,10}, MRR, and NDCG@10 diffs alongside a pass/fail regression threshold.',
      tradeoff:
        'Maintaining a curated golden evaluation corpus requires domain labeling effort, and running dual retrieval legs increases query CPU slightly. In exchange, ranking changes become empirical and reviewable on pull requests rather than guessed.',
      adr: {
        code: 'ADR-008',
        title: 'In-database Reciprocal Rank Fusion over separate search clusters',
        decision:
          'Fuse PostgreSQL tsvector and pgvector rankings directly in SQL instead of deploying and synchronizing a separate search cluster.',
        consequence:
          'Eliminates cross-store index drift and operational sprawl while capturing both exact lexical hits and semantic matches.',
      },
      facts: [
        {
          label: 'Evaluation metrics',
          items: [
            'Recall@1, Recall@5, Recall@10',
            'Mean Reciprocal Rank (MRR)',
            'NDCG@10 & chunk-strategy comparison',
            'Groundedness regression diffs in CI',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository. SQL migrations, benchmark corpus schema, and CI workflow are staged for upload.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Metrics evaluate fixed domain test sets; scores are dataset-specific and not presented as universal model benchmarks.',
    },
    {
      slug: 'kebab-lab',
      code: 'COM-01',
      name: 'The Kebab Lab',
      discipline: 'Automation & commerce',
      status: 'Live product',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'Full-stack restaurant commerce platform on Next.js 16, Supabase and Stripe PaymentIntents with server-side re-pricing, postcode RPCs, signed webhooks and kitchen queue.',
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
          label: 'Visit live product',
          href: 'https://kebab-lab.vercel.app',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/kebab-labs-main',
        },
      ],
      repo: {
        slug: 'mueezahmed455/kebab-labs-main',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/kebab-labs-main',
        primaryLanguage: 'TypeScript',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Prices recompute on the server and paid state transitions exclusively via signature-verified Stripe webhooks.',
        boundaryLabel: 'Authority: signed webhook state',
        nodes: [
          {
            id: 'store',
            label: 'Storefront UI',
            detail: 'Menu, cart & tracking',
            tier: 'ingress',
          },
          {
            id: 'price',
            label: 'Order API + Zod',
            detail: 'Server re-pricing',
            tier: 'control',
          },
          {
            id: 'stripe',
            label: 'Stripe Webhook',
            detail: 'HMAC-verified event',
            tier: 'control',
          },
          {
            id: 'db',
            label: 'Supabase Postgres',
            detail: 'order_status_history',
            tier: 'storage',
          },
          {
            id: 'kds',
            label: 'Kitchen Queue',
            detail: 'Live prep + Resend',
            tier: 'compute',
          },
        ],
        edges: [
          { from: 'store', to: 'price', label: 'POST order draft' },
          { from: 'price', to: 'db', label: 'validated totals' },
          { from: 'stripe', to: 'db', label: 'idempotent paid mark' },
          { from: 'db', to: 'kds', label: 'queue dispatch' },
        ],
      },
      problem:
        'Direct ordering breaks when client carts, payment redirects, and kitchen displays disagree about totals or paid state. Client-submitted prices cannot be trusted, and browser redirects cannot confirm settlement.',
      architecture:
        'Next.js App Router backed by Supabase Auth and PostgreSQL. Order creation routes validate delivery postcodes through a database RPC, re-price every line item against authoritative menu tables, and check promo usage limits. Stripe PaymentIntents handle collection, and a signature-verified idempotent webhook writes order_status_history and triggers confirmation email via Resend.',
      tradeoff:
        'Relying on managed Supabase and Stripe minimizes operational overhead, while binding auth and webhook replay testing to those providers. The codebase is intentionally single-restaurant rather than multi-tenant.',
      adr: {
        code: 'ADR-009',
        title: 'Payment state is derived exclusively from signed webhooks',
        decision:
          'Treat verified Stripe webhook deliveries—never client redirect callbacks—as the single authority transitioning orders to paid state.',
        consequence:
          'Clients cannot spoof paid status by manipulating return URLs; local development requires explicit webhook forwarding and replay tests.',
      },
      facts: [
        {
          label: 'Surfaces & integrity',
          items: [
            'Menu, cart, checkout & order tracking',
            'Kitchen display & admin menu analytics',
            'Server-side menu re-pricing & postcode RPC',
            'Idempotent signed Stripe webhooks',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Live at kebab-lab.vercel.app; public source on GitHub.',
        },
      ],
      scopeNote:
        'Live deployment with public source. Menu items represent demo data; transactional email and payment settlement require Supabase, Stripe, and Resend credentials.',
    },
    {
      slug: 'webuyanyvehicle',
      code: 'BCK-03',
      name: 'WeBuyAnyVehicle',
      discipline: 'Backend engineering',
      status: 'Live platform',
      live: true,
      role: 'Backend & full-stack engineer',
      tagline:
        'Serverless vehicle valuation platform on Python/Flask, pooled Neon PostgreSQL, Pillow-validated Blob uploads, QStash async email, Redis rate limits and strict security headers.',
      stack: [
        'Python',
        'Flask',
        'PostgreSQL',
        'JWT',
        'QStash',
        'Redis',
        'Vercel Blob',
      ],
      links: [
        {
          label: 'Visit live platform',
          href: 'https://webuyanyvehicle.vercel.app',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/webuyanycar',
        },
      ],
      repo: {
        slug: 'mueezahmed455/webuyanycar',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/webuyanycar',
        primaryLanguage: 'Python',
        note: 'Public repository on GitHub (proprietary license)',
      },
      diagram: {
        caption: 'Stateless Python function validates uploads, persists quotes via pooled Postgres connections, and offloads email to QStash.',
        boundaryLabel: 'Edge: CSP, HSTS, CSRF & Redis limits',
        nodes: [
          {
            id: 'web',
            label: 'Quote / Admin UI',
            detail: 'JWT httpOnly cookie',
            tier: 'ingress',
          },
          {
            id: 'guard',
            label: 'Flask Security Layer',
            detail: 'CSRF, Limiter, Pillow',
            tier: 'control',
          },
          {
            id: 'qstash',
            label: 'QStash Email',
            detail: 'Async + SMTP fallback',
            tier: 'compute',
          },
          {
            id: 'pg',
            label: 'Neon Postgres + Blob',
            detail: 'Pooled psycopg2 + images',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'web', to: 'guard', label: 'HTTPS POST' },
          { from: 'guard', to: 'pg', label: 'pooled write' },
          { from: 'guard', to: 'qstash', label: 'async enqueue' },
        ],
      },
      problem:
        'A vehicle quote workflow requires durable storage, operator review, validated photo uploads, and reliable notification emails within stateless serverless execution limits and cold-start constraints.',
      architecture:
        'Runs Flask 3 as a Vercel Python serverless function backed by pooled psycopg2 connections to Neon PostgreSQL. Admin access uses httpOnly JWT cookies; image uploads are decoded and sanitized with Pillow before persisting to Vercel Blob. Redis-backed Flask-Limiter enforces request quotas alongside CSP, HSTS, and CSRF middleware; QStash dispatches email asynchronously with an SMTP fallback.',
      tradeoff:
        'Consolidating routes into a single serverless Python function keeps deployment reproducible, though cold-start latency and timeout headroom stay coupled to one bundle. Admin privileges are single-role by design.',
      adr: {
        code: 'ADR-010',
        title: 'Managed edge primitives instead of a persistent worker fleet',
        decision:
          'Keep the Flask runtime stateless and delegate durable state, media, limits, and async email to Neon, Blob, Redis, and QStash.',
        consequence:
          'Zero long-running server administration; connection pooling and upstream fallback paths must be handled explicitly.',
      },
      facts: [
        {
          label: 'Operational controls',
          items: [
            'Flask 3 serverless API on Vercel',
            'Pooled PostgreSQL (Neon) + Vercel Blob',
            'QStash async email with SMTP fallback',
            'Redis rate limits, CSP, HSTS, CSRF',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Live at webuyanyvehicle.vercel.app; source visible under proprietary licence.',
        },
      ],
      scopeNote:
        'Live deployment with public repository access. Production secrets are excluded; no transaction volume or uptime SLA is asserted.',
    },
    {
      slug: 'spectra-gnn',
      code: 'RES-01',
      name: 'SPECTRA-GNN',
      discipline: 'Applied research',
      status: 'Manuscript in revision',
      live: false,
      role: 'Independent researcher',
      tagline:
        'Independent research paper deriving Lyapunov stability bounds and spectral graph constraints on fairness drift in temporal graph neural networks.',
      stack: [
        'Python',
        'Graph Neural Networks',
        'Lyapunov Stability',
        'Spectral Methods',
        'PyTorch',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/spectra-gnn',
        visibility: 'private',
        primaryLanguage: 'Python',
        note: 'Private research repository — code releasing alongside manuscript submission',
      },
      diagram: {
        caption: 'Discrete-time spectral snapshots feed a Lyapunov energy constraint to bound fairness drift across evolving graph steps.',
        boundaryLabel: 'Constraint: Lyapunov stability bound',
        nodes: [
          {
            id: 'snapshots',
            label: 'Temporal Graphs',
            detail: 'Evolving adjacency G(t)',
            tier: 'ingress',
          },
          {
            id: 'spectral',
            label: 'Spectral Encoder',
            detail: 'Eigen-structure layers',
            tier: 'compute',
          },
          {
            id: 'lyap',
            label: 'Lyapunov Gate',
            detail: 'Fairness drift bound',
            tier: 'control',
          },
          {
            id: 'eval',
            label: 'Pareto Evaluation',
            detail: 'Utility vs. disparity',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'snapshots', to: 'spectral', label: 'snapshot stream' },
          { from: 'spectral', to: 'lyap', label: 'embedding state' },
          { from: 'lyap', to: 'eval', label: 'bounded disparity' },
        ],
      },
      problem:
        'Static fairness regularizers break on dynamic graphs because node neighborhoods and attribute distributions shift over time. Without stability criteria, interventions that satisfy parity at step t can amplify disparate impact at step t+k.',
      architecture:
        'Formulates temporal message passing using spectral graph representations paired with discrete-time Lyapunov stability conditions to constrain fairness drift across consecutive snapshots while monitoring link-prediction utility.',
      tradeoff:
        'Enforcing Lyapunov bounds requires tracking spectral snapshots across time windows and accepts tighter representation drift at the cost of extra matrix update work during training.',
      adr: {
        code: 'NOTE-001',
        title: 'Revise theoretical proofs before public preprint release',
        decision:
          'Address detailed lecturer feedback on the stability assumptions and experimental protocol before publishing code or claiming acceptance.',
        consequence:
          'Kept explicitly labeled as an active manuscript in revision targeting IEEE TNNLS or FAccT.',
      },
      facts: [
        {
          label: 'Research scope',
          items: [
            'Fairness in temporal graph neural networks',
            'Lyapunov stability drift bounds',
            'Spectral graph regularization',
            'In revision following lecturer feedback',
          ],
        },
        {
          label: 'Publication status',
          text: 'Targeting IEEE TNNLS or FAccT. No peer-reviewed acceptance is claimed.',
        },
      ],
      scopeNote:
        'Independent research manuscript currently in revision. The experiment repository stays private until submission artifacts are finalized.',
    },
    {
      slug: 'talon-flight-edge',
      code: 'EMB-01',
      name: 'Talon Flight Edge',
      discipline: 'Embedded systems',
      status: 'Private repo · Bench testing',
      live: false,
      role: 'Hardware & autonomy engineer',
      tagline:
        'Autonomous quadcopter companion stack isolating real-time Pixhawk stabilization from Raspberry Pi 5 + Hailo-8L NPU perception over supervised MAVLink UART.',
      stack: [
        'C++',
        'Python',
        'Pixhawk',
        'MAVLink',
        'Raspberry Pi 5',
        'Hailo-8L NPU',
      ],
      links: [],
      repo: {
        slug: 'mueezahmed455/talon-flight-edge',
        visibility: 'private',
        primaryLanguage: 'C++',
        note: 'Private repository — uploading MAVLink telemetry bridge & Hailo-8L pipeline',
      },
      diagram: {
        caption: 'Hard-real-time attitude loops stay isolated on Pixhawk; companion perception runs asynchronously with heartbeat-supervised RTL.',
        boundaryLabel: 'Safety: isolated flight controller',
        nodes: [
          {
            id: 'cam',
            label: 'Camera / Sensors',
            detail: 'Onboard video feed',
            tier: 'ingress',
          },
          {
            id: 'npu',
            label: 'Pi 5 + Hailo-8L',
            detail: '26 TOPS edge inference',
            tier: 'compute',
          },
          {
            id: 'mav',
            label: 'MAVLink Watchdog',
            detail: 'Heartbeat + RTL gate',
            tier: 'control',
          },
          {
            id: 'fc',
            label: 'Pixhawk FC',
            detail: 'PID attitude & ESCs',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'cam', to: 'npu', label: 'MIPI CSI' },
          { from: 'npu', to: 'mav', label: 'nav waypoints' },
          { from: 'mav', to: 'fc', label: 'UART MAVLink' },
        ],
      },
      problem:
        'Running neural vision workloads directly alongside flight-stabilization loops risks scheduling jitter that can destabilize an aircraft, while GPS-denied environments prevent relying on cloud inference links.',
      architecture:
        'Separates safety-critical PID stabilization onto a Pixhawk controller running ArduPilot/PX4 while delegating visual perception to a Raspberry Pi 5 companion computer accelerated by a Hailo-8L M.2 NPU. Communication crosses a supervised MAVLink UART bridge enforcing heartbeat timeouts and fallback return-to-launch behavior.',
      tradeoff:
        'Adding a dedicated companion computer and NPU increases payload mass, power draw, and thermal design requirements, but keeps neural crashes completely decoupled from flight attitude control.',
      adr: {
        code: 'ADR-011',
        title: 'Hardware-separate perception from real-time stabilization',
        decision:
          'Never run vision inference on the flight controller MCU; treat companion commands as advisory inputs gated by MAVLink heartbeats.',
        consequence:
          'Vision process crashes degrade autonomy gracefully to stabilized hover or RTL rather than risking attitude-loop starvation.',
      },
      facts: [
        {
          label: 'Hardware & telemetry',
          items: [
            'Pixhawk flight controller (PID / ESCs)',
            'Raspberry Pi 5 companion SBC',
            'Hailo-8L NPU (26 TOPS nominal)',
            'Heartbeat-supervised MAVLink UART link',
          ],
        },
        {
          label: 'Repository stage',
          text: 'Private staging repository validated on ground testbenches prior to field flight trials.',
        },
      ],
      scopeNote:
        'Private repository staged for upload. Tested on bench rigs; no public flight-hour logs or autonomous certification claims are asserted.',
    },
    {
      slug: 'geo-sense',
      code: 'EMB-02',
      name: 'Geo-Sense Africa',
      discipline: 'Embedded systems',
      status: '1st Place · Hack Keele 2026',
      live: false,
      role: 'Hardware & firmware engineer (team)',
      tagline:
        'Dual-board ESP32 + Arduino multi-hazard early-warning prototype with serial sensor fusion, EMA risk filtering, watchdog recovery and an offline local WiFi dashboard.',
      stack: [
        'C++',
        'ESP32',
        'Arduino Uno',
        'Serial Fusion',
        'EMA Filter',
        'Chart.js',
      ],
      links: [
        {
          label: 'View GitHub source & build notes',
          href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
        },
      ],
      repo: {
        slug: 'mueezahmed455/hack-keele-hackathon',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
        primaryLanguage: 'C++',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Dual-board sensing runs completely offline: Arduino samples sensors, ESP32 applies EMA risk logic and drives local alarms.',
        boundaryLabel: 'Resilience: zero-cloud local AP',
        nodes: [
          {
            id: 'uno',
            label: 'Arduino Uno Slave',
            detail: 'Water, tilt & thermistor',
            tier: 'ingress',
          },
          {
            id: 'esp',
            label: 'ESP32 Master',
            detail: 'EMA fusion + watchdog',
            tier: 'control',
          },
          {
            id: 'act',
            label: 'Physical Alarms',
            detail: 'OLED, servo, relay, buzzer',
            tier: 'compute',
          },
          {
            id: 'ap',
            label: 'Local WiFi Dashboard',
            detail: 'On-device Chart.js',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'uno', to: 'esp', label: 'serial packet' },
          { from: 'esp', to: 'act', label: 'threshold alarm' },
          { from: 'esp', to: 'ap', label: 'local HTTP' },
        ],
      },
      problem:
        'Early warning for flood, drought, and landslide precursors in low-connectivity regions cannot depend on a cloud round trip before alerting nearby residents.',
      architecture:
        'An Arduino Uno samples water level, thermistor, tilt interrupts, and calibration inputs, streaming compact serial packets to an ESP32 master. The ESP32 fuses those feeds with DHT11, ultrasonic, soil, and PIR sensors using EMA smoothing and threshold states, hosts an offline WiFi dashboard, and drives OLED/LCD displays plus relay, servo, and buzzer outputs with hardware watchdog recovery.',
      tradeoff:
        'Keeping detection and alerting strictly on-device removes network dependencies, though it omits fleet telemetry, long-term cloud archives, and field-certified sensor calibration.',
      adr: {
        code: 'ADR-012',
        title: 'Run sensor fusion and alarm logic strictly on-device',
        decision:
          'Process hazard precursors and trigger physical alarms locally on the ESP32 master without requiring internet access.',
        consequence:
          'Alerts stay functional during connectivity loss; multi-site coordination would require an optional upstream gateway.',
      },
      facts: [
        {
          label: 'Hazard channels',
          items: [
            'Flood: water level + ultrasonic distance',
            'Drought: soil moisture + temperature',
            'Landslide: hardware tilt interrupt',
            'Motion: PIR intrusion trigger',
          ],
        },
        {
          label: 'Recognition',
          text: '1st Place winning team prototype at Hack Keele 2026.',
        },
      ],
      scopeNote:
        'Public hackathon prototype with firmware, wiring notes, and build photographs. Educational hardware prototype, not certified civil-protection equipment.',
    },
    {
      slug: 'auzbiz',
      code: 'PRD-03',
      name: 'AUZBIZ',
      discipline: 'Product engineering',
      status: 'Live platform',
      live: true,
      role: 'Full-stack engineer',
      tagline:
        'Travel-services web application built with Next.js 16, React 19, TypeScript and NextAuth covering enquiries, fare views, tours, visa content and admin management.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'NextAuth',
      ],
      links: [
        {
          label: 'Visit live platform',
          href: 'https://www.auzbizgroup.com',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/AuzBiz-website',
        },
      ],
      repo: {
        slug: 'mueezahmed455/AuzBiz-website',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/AuzBiz-website',
        primaryLanguage: 'TypeScript',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Unified App Router boundary handles both customer enquiry flows and authenticated administrative content mutations.',
        boundaryLabel: 'Boundary: NextAuth + route validation',
        nodes: [
          {
            id: 'user',
            label: 'Customer UI',
            detail: 'Tours, fares & enquiries',
            tier: 'ingress',
          },
          {
            id: 'auth',
            label: 'NextAuth Guard',
            detail: 'Admin session boundary',
            tier: 'control',
          },
          {
            id: 'routes',
            label: 'API Route Handlers',
            detail: 'Enquiry & upload APIs',
            tier: 'compute',
          },
          {
            id: 'cms',
            label: 'Content Store',
            detail: 'Tours, posts & visas',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'user', to: 'routes', label: 'POST enquiry' },
          { from: 'auth', to: 'routes', label: 'verified session' },
          { from: 'routes', to: 'cms', label: 'server mutation' },
        ],
      },
      problem:
        'Travel agencies often scatter tour listings, visa guides, quote forms, and content administration across disconnected tools, making updates slow and customer enquiries inconsistent.',
      architecture:
        'A Next.js 16 App Router application using React 19, TypeScript, and Tailwind CSS 4. Route handlers govern enquiry submissions, media uploads, and authenticated NextAuth administrative screens for managing tours and editorial content.',
      tradeoff:
        'Combining public discovery pages and admin tooling inside a single Next.js deployment simplifies validation and hosting, while coupling admin bundle hygiene to the main repository.',
      adr: {
        code: 'ADR-013',
        title: 'Treat server route handlers as the mutation trust boundary',
        decision:
          'Validate enquiry, upload, and admin content mutations inside server route handlers rather than trusting client-side form checks.',
        consequence:
          'Public and internal surfaces share one server validation model with consistent error handling.',
      },
      facts: [
        {
          label: 'Application modules',
          items: [
            'Customer tours, visa guides & fare views',
            'Validated enquiry & upload route handlers',
            'NextAuth-protected admin management views',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Live at auzbizgroup.com with public GitHub repository.',
        },
      ],
      scopeNote:
        'Live deployment and public source. No traffic, booking volume, or revenue metrics are published.',
    },
    {
      slug: 'phishswipe',
      code: 'SEC-02',
      name: 'PhishSwipe',
      discipline: 'Security engineering',
      status: 'Live prototype',
      live: true,
      role: 'Creator',
      tagline:
        'Zero-dependency browser security trainer with 12 fictional email/SMS inspection scenarios, keyboard and touch controls, and signal-level feedback.',
      stack: [
        'JavaScript',
        'HTML',
        'CSS',
        'LocalStorage',
        'GitHub Pages',
      ],
      links: [
        {
          label: 'Open live prototype',
          href: 'https://mueezahmed455.github.io/phishswipe.github.io/',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/phishswipe.github.io',
        },
      ],
      repo: {
        slug: 'mueezahmed455/phishswipe.github.io',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/phishswipe.github.io',
        primaryLanguage: 'JavaScript',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Pure client-side execution: inert scenario fixtures stay local with zero external API calls or analytics.',
        boundaryLabel: 'Boundary: zero-network static runtime',
        nodes: [
          {
            id: 'fixtures',
            label: 'Scenario Bank',
            detail: '12 inert message samples',
            tier: 'storage',
          },
          {
            id: 'input',
            label: 'Gesture / Key Input',
            detail: 'Swipe, click or arrows',
            tier: 'ingress',
          },
          {
            id: 'eval',
            label: 'Signal Evaluator',
            detail: 'Evidence-led breakdown',
            tier: 'control',
          },
          {
            id: 'local',
            label: 'Browser Storage',
            detail: 'Local score history',
            tier: 'storage',
          },
        ],
        edges: [
          { from: 'fixtures', to: 'eval', label: 'static JSON' },
          { from: 'input', to: 'eval', label: 'verdict choice' },
          { from: 'eval', to: 'local', label: 'score persist' },
        ],
      },
      problem:
        'Compliance slide decks rarely build active judgement when inspecting suspicious sender headers, urgent pretexts, or deceptive URLs.',
      architecture:
        'Built as a dependency-free static application in vanilla JavaScript, HTML, and CSS. All 12 fictional email and SMS scenarios render as inert text with reserved domains; touch drag, mouse, and keyboard controls feed instant signal-by-signal feedback stored exclusively in local storage.',
      tradeoff:
        'Eliminating backend infrastructure yields instant cold start and zero server attack surface, at the cost of no cross-device persistence or enterprise reporting dashboard.',
      adr: {
        code: 'ADR-014',
        title: 'Zero-dependency static runtime with inert scenario domains',
        decision:
          'Ship the trainer as static assets with browser-local state and non-clickable reserved example URLs.',
        consequence:
          'Portable, safe to run offline, and free of tracking overhead; unsuitable for centralized organizational compliance tracking.',
      },
      facts: [
        {
          label: 'Interactive features',
          items: [
            '12 fictional email and SMS scenarios',
            'Keyboard, pointer, and touch gesture input',
            'Evidence-based feedback per message',
            'Local-only score history',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Live on GitHub Pages with public source.',
        },
      ],
      scopeNote:
        'Educational prototype running entirely in the browser. Not an automated phishing detection product.',
    },
    {
      slug: 'dragon-tech',
      code: 'COM-02',
      name: 'Dragon-Tech',
      discipline: 'Automation & commerce',
      status: 'Live storefront prototype',
      live: true,
      role: 'Frontend engineer',
      tagline:
        'Static 17-SKU technology storefront with Firebase Auth, Firestore cart sync, custom security rules, service-worker caching and test-mode Stripe Elements checkout.',
      stack: [
        'JavaScript',
        'Firebase Auth',
        'Firestore',
        'Stripe.js',
        'Service Worker',
      ],
      links: [
        {
          label: 'Visit live storefront',
          href: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
        },
        {
          label: 'View GitHub source',
          href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
        },
      ],
      repo: {
        slug: 'mueezahmed455/ecommercestore.github.io',
        visibility: 'public',
        href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
        primaryLanguage: 'JavaScript',
        note: 'Public repository on GitHub',
      },
      diagram: {
        caption: 'Static storefront syncs cart and admin state to Firestore behind security rules; checkout stops at test-mode payment methods.',
        boundaryLabel: 'Boundary: Firestore rules (test-mode)',
        nodes: [
          {
            id: 'browser',
            label: 'Static Storefront',
            detail: '17-SKU catalog + SW',
            tier: 'ingress',
          },
          {
            id: 'rules',
            label: 'Firebase Rules',
            detail: 'Auth + admin claim',
            tier: 'control',
          },
          {
            id: 'fs',
            label: 'Firestore',
            detail: 'Carts, reviews & orders',
            tier: 'storage',
          },
          {
            id: 'stripe',
            label: 'Stripe Elements',
            detail: 'Test-mode method only',
            tier: 'compute',
          },
        ],
        edges: [
          { from: 'browser', to: 'rules', label: 'ID token' },
          { from: 'rules', to: 'fs', label: 'scoped read/write' },
          { from: 'browser', to: 'stripe', label: 'tokenize (test)' },
        ],
      },
      problem:
        'Maintaining coherent catalog, cart, account, and admin views across reloads on static hosting requires careful synchronization between local browser storage and cloud security rules.',
      architecture:
        'A multi-page vanilla JavaScript application with a 17-item catalog, service-worker caching, local-to-Firestore cart sync for signed-in users, reviews, referrals, and admin views gated by Firebase Auth custom claims. Checkout uses Stripe Elements strictly in test mode.',
      tradeoff:
        'Static hosting keeps deployment trivial, but client-side DOM coupling grows verbose (~21 modules) and cannot perform authoritative server-side payment capture. Real settlement requires a backend PaymentIntent and webhook pipeline (as implemented in The Kebab Lab).',
      adr: {
        code: 'ADR-015',
        title: 'Keep static prototype strictly bounded at test-mode checkout',
        decision:
          'Stop the client-only Stripe Elements flow at payment-method tokenization without faking server-side charge capture.',
        consequence:
          'Demonstrates Firebase rules and cart synchronization honestly while flagging real settlement as out of scope for static hosting.',
      },
      facts: [
        {
          label: 'Storefront scope',
          items: [
            '17-SKU searchable catalog & filters',
            'Local + Firestore cart synchronization',
            'Admin views gated by custom claim',
            'Service-worker cache strategies',
          ],
        },
        {
          label: 'Source & deployment',
          text: 'Live on GitHub Pages with public source on GitHub.',
        },
      ],
      scopeNote:
        'Live storefront prototype. Checkout runs strictly in Stripe test mode with no live charges or webhook settlement.',
    },
  ] satisfies Project[],
};

export const practiceAreas: PracticeArea[] = [
  {
    id: 'ai-systems',
    index: '01',
    title: 'AI infrastructure & control planes',
    summary:
      'Deterministic policy at the MCP tool-call boundary, low-overhead Rust inference proxying with pre-TTFT failover, WASI plugin isolation, and CI-gated hybrid retrieval evaluation.',
    proof: 'MCP · Axum SSE · Wasmtime · RRF eval',
    slugs: [
      'cognify-os',
      'prism-gateway',
      'aegis-sandbox',
      'chronicle-eval',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & distributed systems',
    summary:
      'Exact-integer double-entry settlement cores, deadlock-free Postgres locking, encrypted WAL/LSM storage with Raft replication, and hardened serverless APIs.',
    proof: 'Rust · SQLx · Postgres · Raft · Outbox',
    slugs: [
      'meridian-ledger',
      'quorum-kv',
      'webuyanyvehicle',
      'kebab-lab',
    ],
  },
  {
    id: 'product',
    index: '03',
    title: 'Product & commerce engineering',
    summary:
      'Multi-tenant B2B automation workflows, offline-first Rust/Tauri retail terminals, server-repriced ordering platforms, and authenticated operations interfaces.',
    proof: 'Next.js · Tauri 2 · SQLite WAL · Stripe',
    slugs: [
      'x-group',
      'vantry-pos',
      'kebab-lab',
      'auzbiz',
      'dragon-tech',
    ],
  },
  {
    id: 'research-edge',
    index: '04',
    title: 'Research, security & embedded',
    summary:
      'Lyapunov stability analysis for temporal GNN fairness, zero-dependency security judgement tools, dual-board hazard telemetry, and edge NPU flight companion stacks.',
    proof: 'GNN · ESP32 · MAVLink · Hailo-8L',
    slugs: [
      'spectra-gnn',
      'talon-flight-edge',
      'geo-sense',
      'phishswipe',
    ],
  },
];

export const publicRepositories: RepositoryEntry[] = [
  {
    name: 'X.Group International',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Next.js and TypeScript multi-tenant workflow automation platform backed by PostgreSQL, n8n and OpenAI API prospecting pipelines. Live at xgroup-web.vercel.app.',
    stack: 'TypeScript · Next.js · PostgreSQL · n8n',
    href: 'https://github.com/mueezahmed455/xgroup',
    live: 'https://xgroup-web.vercel.app',
    caseStudy: 'x-group',
  },
  {
    name: 'The Kebab Lab',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Full-stack Next.js and Supabase restaurant commerce system with server-side menu re-pricing, postcode validation RPC, signed idempotent Stripe webhooks and kitchen display.',
    stack: 'TypeScript · Next.js · Supabase · Stripe',
    href: 'https://github.com/mueezahmed455/kebab-labs-main',
    live: 'https://kebab-lab.vercel.app',
    caseStudy: 'kebab-lab',
  },
  {
    name: 'WeBuyAnyVehicle',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Serverless Python/Flask vehicle valuation platform with pooled Neon PostgreSQL, Pillow-validated Blob uploads, QStash async email, Redis rate limits and strict headers.',
    stack: 'Python · Flask · PostgreSQL · QStash · Redis',
    href: 'https://github.com/mueezahmed455/webuyanycar',
    live: 'https://webuyanyvehicle.vercel.app',
    caseStudy: 'webuyanyvehicle',
  },
  {
    name: 'Geo-Sense Africa',
    year: '2026',
    kind: 'Featured system',
    summary:
      'ESP32 and Arduino Uno dual-board multi-hazard early-warning prototype with serial sensor fusion, EMA risk filtering, watchdog recovery and offline WiFi dashboard. Hack Keele 2026 1st Place.',
    stack: 'C++ · ESP32 · Arduino · Sensor fusion',
    href: 'https://github.com/mueezahmed455/hack-keele-hackathon',
    caseStudy: 'geo-sense',
  },
  {
    name: 'AUZBIZ',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Next.js 16 travel-services web application covering enquiries, fare views, tours, visa content and NextAuth-protected admin management workflows. Live at auzbizgroup.com.',
    stack: 'TypeScript · Next.js 16 · React 19 · NextAuth',
    href: 'https://github.com/mueezahmed455/AuzBiz-website',
    live: 'https://www.auzbizgroup.com',
    caseStudy: 'auzbiz',
  },
  {
    name: 'PhishSwipe',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Zero-dependency browser phishing-awareness trainer with 12 fictional email and SMS scenarios, touch and keyboard controls, evidence-led feedback and browser-local storage.',
    stack: 'JavaScript · HTML · CSS · LocalStorage',
    href: 'https://github.com/mueezahmed455/phishswipe.github.io',
    live: 'https://mueezahmed455.github.io/phishswipe.github.io/',
    caseStudy: 'phishswipe',
  },
  {
    name: 'Dragon-Tech',
    year: '2026',
    kind: 'Featured system',
    summary:
      'Static 17-SKU technology storefront with Firebase Auth, Firestore cart sync, custom security rules, service-worker caching and test-mode Stripe Elements checkout.',
    stack: 'JavaScript · Firebase · Firestore · Stripe.js',
    href: 'https://github.com/mueezahmed455/ecommercestore.github.io',
    live: 'https://mueezahmed455.github.io/ecommercestore.github.io/',
    caseStudy: 'dragon-tech',
  },
  {
    name: 'Space Invaders',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'An early 2022 Pygame learning exercise implementing enemy wave respawning, keyboard movement, single-bullet state transitions, collision checks and basic sound playback.',
    stack: 'Python · Pygame',
    href: 'https://github.com/mueezahmed455/space-invader-type-game-pygame',
  },
  {
    name: '3D ASCII Donut',
    year: '2022',
    kind: 'Early experiment',
    summary:
      'A 2022 terminal graphics study: dependency-free Python rotating-torus projection using nested trigonometric sampling, a z-buffer and luminance-mapped ASCII shading.',
    stack: 'Python · ASCII rendering',
    href: 'https://github.com/mueezahmed455/3D-DONUT-PY',
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'cognify-os',
    role: 'Founder & Systems Architect',
    organization: 'Cognify OS',
    period: '2026 — Present',
    kind: 'Product',
    summary:
      'Building the deterministic control plane between autonomous AI agents and MCP tools. Leading architecture across policy evaluation, scoped identity, human approval queues and tamper-evident evidence logging.',
    highlights: [
      'Designed the MCP gateway boundary with pure TypeScript policy evaluation (ALLOW / REQUIRE_APPROVAL / DENY) and pinned tool schemas.',
      'Built the Next.js operator plane with approval workflows and hash-chained append-only PostgreSQL audit logs.',
      'Staged companion Rust infrastructure crates (prism-gateway, aegis-sandbox) isolating inference proxying and WASI tool execution.',
    ],
    slugs: ['cognify-os', 'prism-gateway', 'aegis-sandbox', 'chronicle-eval'],
  },
  {
    id: 'x-group',
    role: 'Founder & Lead Engineer',
    organization: 'X.Group International',
    period: '2024 — Present',
    kind: 'Product',
    summary:
      'Built a multi-tenant workflow automation platform for UK service firms, pairing workspace-isolated PostgreSQL state with n8n and OpenAI API prospecting and follow-up pipelines.',
    highlights: [
      'Engineered Next.js and TypeScript web platform with strict workspace tenant separation before expanding external connectors.',
      'Automated multi-step prospecting and qualification runs with visible database-backed execution state.',
      'Published live product presence and public GitHub source repository.',
    ],
    slugs: ['x-group'],
  },
  {
    id: 'independent-practice',
    role: 'Independent Software & Systems Engineer',
    organization: 'Client Builds & Private Systems R&D',
    period: '2022 — Present',
    kind: 'Independent practice',
    summary:
      'Delivered live full-stack web platforms and commerce systems for B2B clients alongside Rust systems engineering builds in financial ledgers, encrypted storage and offline retail POS.',
    highlights: [
      'Shipped live production apps for The Kebab Lab (Next.js/Supabase/Stripe webhooks), WeBuyAnyVehicle (Flask/Neon/QStash) and AUZBIZ (Next.js/NextAuth).',
      'Developing Vantry POS (Rust/Tauri 2/SQLite WAL) for offline-first UK off-licence retail with native serial peripheral threads.',
      'Authored private Rust staging repositories for Meridian Ledger (double-entry settlement core) and Quorum KV (encrypted WAL/LSM + Raft simulator).',
    ],
    slugs: [
      'kebab-lab',
      'webuyanyvehicle',
      'auzbiz',
      'dragon-tech',
      'vantry-pos',
      'meridian-ledger',
      'quorum-kv',
    ],
  },
  {
    id: 'spectra-gnn',
    role: 'Independent Researcher',
    organization: 'SPECTRA-GNN',
    period: '2025 — Present',
    kind: 'Research',
    summary:
      'Formulating discrete-time Lyapunov stability bounds and spectral graph constraints on fairness drift in temporal graph neural networks, currently in revision following Keele lecturer feedback.',
    highlights: [
      'Derived theoretical constraints bounding disparity across evolving graph snapshots.',
      'Delivered Agentic AI in Cybersecurity (CSC-20047) coursework poster and live demonstration.',
      'Targeting IEEE TNNLS or FAccT once revision experiments conclude.',
    ],
    slugs: ['spectra-gnn'],
  },
  {
    id: 'geo-sense',
    role: 'Hardware & Firmware Engineer',
    organization: 'Geo-Sense Africa · Hack Keele 2026',
    period: '2026',
    kind: 'Team project',
    summary:
      '1st Place winning team at Hack Keele 2026. Built a dual-board ESP32 + Arduino Uno early-warning prototype operating completely offline with EMA risk filtering and watchdog recovery.',
    highlights: [
      'Implemented serial telemetry fusion linking flood, soil moisture, tilt and PIR sensors.',
      'Built an on-device WiFi dashboard alongside physical OLED, relay, servo and buzzer alerts.',
      'Published complete firmware, wiring documentation and build notes on GitHub.',
    ],
    slugs: ['geo-sense', 'talon-flight-edge'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-infra',
    title: 'AI infrastructure & sandboxing',
    summary:
      'Policy gates at the MCP boundary, zero-copy SSE inference routing in Rust, Wasmtime WASI capability sandboxes, and hybrid pgvector + BM25 retrieval evaluation.',
    items: [
      'Model Context Protocol (MCP) gateways',
      'Axum / Tokio SSE proxying & failover',
      'Wasmtime WASI fuel & memory isolation',
      'pgvector + tsvector Reciprocal Rank Fusion',
      'Recall@k, MRR & NDCG@10 CI gates',
    ],
    slugs: ['cognify-os', 'prism-gateway', 'aegis-sandbox', 'chronicle-eval'],
  },
  {
    id: 'backend-systems',
    title: 'Backend & storage systems',
    summary:
      'Immutable double-entry financial ledgers, deadlock-free Postgres locking, Raft-replicated LSM storage engines, transactional outboxes, and hardened serverless Python APIs.',
    items: [
      'Rust (Tokio, Axum, SQLx, proptest)',
      'PostgreSQL (row locking, RLS, pooled Neon)',
      'Redis (Lua token buckets, rate limiting)',
      'WAL/LSM storage, Bloom filters, AES-256-GCM',
      'Stripe signed webhooks & idempotency keys',
    ],
    slugs: ['meridian-ledger', 'quorum-kv', 'webuyanyvehicle', 'kebab-lab'],
  },
  {
    id: 'product-engineering',
    title: 'Product & desktop engineering',
    summary:
      'Production Next.js App Router platforms, multi-tenant workflow tools, offline-first Rust/Tauri 2 desktop POS terminals, and Firebase-backed static storefronts.',
    items: [
      'Next.js 16 App Router & React 19',
      'TypeScript (strict) & Tailwind CSS 4',
      'Tauri 2 + SQLite WAL offline checkout',
      'NextAuth, Supabase Auth & Firebase Rules',
      'n8n & OpenAI API automation pipelines',
    ],
    slugs: ['x-group', 'vantry-pos', 'kebab-lab', 'auzbiz', 'dragon-tech'],
  },
  {
    id: 'embedded-research',
    title: 'Embedded, security & research',
    summary:
      'Offline-first ESP32/Arduino telemetry, Pixhawk MAVLink companion architectures with Hailo-8L NPUs, security training tools, and temporal GNN fairness theory.',
    items: [
      'ESP32, Arduino Uno & serial sensor fusion',
      'Pixhawk, MAVLink UART & Raspberry Pi 5',
      'Hailo-8L NPU edge perception pipelines',
      'Lyapunov stability & spectral graph methods',
      'Zero-dependency browser security trainers',
    ],
    slugs: ['geo-sense', 'talon-flight-edge', 'spectra-gnn', 'phishswipe'],
  },
];
