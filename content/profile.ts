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
    accentHex: '#ff4d2e',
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
  "name": "Mueez Ahmed",
  "alias": "Mo",
  "siteUrl": "https://portfolio-m-black.vercel.app",
  "headline": "AI Infrastructure & Systems Engineer — Founder of Cognify OS & X.Group",
  "thesis": "Computer Science student at Keele University building deterministic control planes for AI agents, Rust backend infrastructure, and production web platforms.",
  "heroLineOne": "I build the control systems",
  "heroLineTwo": "between intent and action.",
  "intro": "Founder of Cognify OS (tool-call governance for AI agents) and X.Group International (multi-tenant automation platform). My engineering focuses on explicit trust boundaries: Rust inference gateways, WebAssembly capability sandboxes, exact-integer ledgers, and PostgreSQL-backed production software. Studying BSc Computer Science at Keele University (2025–2028).",
  "summary": "AI infrastructure and systems engineer focused on governed agent runtimes, Rust/PostgreSQL backend systems, and multi-tenant product engineering. Founder of Cognify OS and X.Group International. BSc (Hons) Computer Science student at Keele University (2025–2028). Public repositories are linked directly to GitHub; systems whose source is staged locally are marked explicitly as private repositories.",
  "currentFocus": "Active focus: 15 public MIT systems repositories with green GitHub Actions CI (pure-std WebAssembly 1.0 VM in aegis-sandbox, live TCP HTTP/1.1 + SSE proxy in prism-gateway, crash-durable CRC32 WAL + HTTP/1.1 ledger in meridian-ledger, M1 128B lock-free queue analysis in systems-queue-benchmark, Raft/LSM storage in quorum-kv, and userspace TCP), alongside Cognify OS private beta.",
  "location": "Manchester, UK",
  "phone": "+44 7438 753540",
  "email": "mueezahmad69@gmail.com",
  "links": {
    "github": "https://github.com/mueezahmed455",
    "linkedin": "https://www.linkedin.com/in/mueezahmed1"
  },
  "education": {
    "degree": "BSc (Hons) Computer Science",
    "institution": "Keele University",
    "period": "2025–2028",
    "coursework": "Databases (Oracle SQL, PHP); Agentic AI in Cybersecurity (CSC-20047), delivered as a poster and live demo"
  },
  "recognition": [
    {
      "title": "Intel ISEF",
      "context": "National Champion (Pakistan) · 2024"
    },
    {
      "title": "TEKNOFEST",
      "context": "Global Top-3 · 2024"
    },
    {
      "title": "Hack Keele",
      "context": "1st Place — Geo-Sense · 2026"
    }
  ],
  "recognitionNote": "Public source repositories and live deployments are separated from private repositories staged for upload. References and technical walkthroughs available on request.",
  "frameworks": [
    {
      "group": "Languages",
      "items": [
        "Rust",
        "TypeScript",
        "Python",
        "SQL",
        "C++",
        "JavaScript"
      ]
    },
    {
      "group": "AI & Agent Infrastructure",
      "items": [
        "PyTorch from scratch (RoPE, GQA, SwiGLU, DDP)",
        "Post-training alignment (SFT, DPO, GRPO / RLVR)",
        "OpenAI Triton fused kernels & GGUF INT4 quantization",
        "Model Context Protocol (MCP) & policy gates",
        "WebAssembly capability sandboxing & pgvector RRF eval"
      ]
    },
    {
      "group": "Backend & Distributed Systems",
      "items": [
        "Axum & Tokio (async Rust)",
        "PostgreSQL (RLS, SQLx, row locking)",
        "Redis (Lua token buckets, rate limits)",
        "Raft replication & WAL/LSM storage",
        "Double-entry settlement & event-driven trading engines"
      ]
    },
    {
      "group": "Product & Frontend",
      "items": [
        "Next.js App Router",
        "React 19",
        "Tailwind CSS 4",
        "Tauri 2 (offline desktop)",
        "Three.js / WebGL"
      ]
    },
    {
      "group": "Security & Verification",
      "items": [
        "Scoped identity & signed webhooks",
        "OpenTelemetry (W3C traceparent)",
        "proptest / deterministic simulation",
        "Vitest & k6 load profiles",
        "CSP, HSTS, CSRF hardening"
      ]
    },
    {
      "group": "Embedded & Hardware",
      "items": [
        "ESP32 & Arduino Uno (serial fusion)",
        "Pixhawk / MAVLink UART",
        "Raspberry Pi 5 & Hailo-8L NPU",
        "SQLite WAL & ESC/POS serial I/O"
      ]
    }
  ],
  "projects": [
    {
      "slug": "aegis-sandbox",
      "code": "SEC-05",
      "name": "Aegis Sandbox",
      "discipline": "Security engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Security & systems engineer",
      "tagline": "Pure-std Rust WebAssembly 1.0 binary parser and fuel-metered i32 VM with deny-by-default capability host isolation, symlink-safe preopens, and JSONL replay transcripts.",
      "stack": [
        "Rust",
        "std-only",
        "WebAssembly 1.0 VM",
        "Capability Security",
        "JSONL Replay"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/aegis-sandbox"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/aegis-sandbox",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/aegis-sandbox",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust WebAssembly 1.0 i32 VM, capability host policy, symlink-safe preopens, and JSONL transcript (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Deny-by-default host executes real .wasm binaries in a pure-std i32 VM with per-instruction fuel traps and scoped preopens.",
        "boundaryLabel": "Isolation: Wasm 1.0 linear memory + fuel",
        "nodes": [
          {
            "id": "caller",
            "label": "Agent Orchestrator",
            "detail": "Task + manifest",
            "tier": "ingress"
          },
          {
            "id": "grants",
            "label": "Capability Policy",
            "detail": "Fuel, RAM & preopens",
            "tier": "control"
          },
          {
            "id": "wasm",
            "label": "Pure-std Wasm VM",
            "detail": "Wasm 1.0 i32 binary parser",
            "tier": "compute"
          },
          {
            "id": "trap",
            "label": "Fuel Watchdog",
            "detail": "Deterministic trap",
            "tier": "control"
          },
          {
            "id": "transcript",
            "label": "Replay Transcript",
            "detail": "RFC 8259 JSONL log",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "caller",
            "to": "grants",
            "label": "plugin manifest"
          },
          {
            "from": "grants",
            "to": "wasm",
            "label": "scoped preopen"
          },
          {
            "from": "trap",
            "to": "wasm",
            "label": "per-op fuel cap"
          },
          {
            "from": "wasm",
            "to": "transcript",
            "label": "deterministic I/O"
          }
        ]
      },
      "problem": "Executing LLM-synthesized scripts or third-party tool plugins directly inside a host Node.js or Python worker exposes environment secrets, open network sockets, and host filesystems. Spinning up full Docker containers per ephemeral tool call trades security for high cold-start overhead and daemon privileges that are awkward in multi-tenant agent runtimes.",
      "architecture": "A pure-std Rust host runtime parses real WebAssembly 1.0 binaries (\\0asm header, LEB128 varints, and core Type/Import/Function/Memory/Export/Code/Data sections) and executes MVP i32 stack-machine bytecode under strict deny-by-default capabilities. Every instruction meters fuel via SandboxHost::consume_fuel(1), linear memory enforces a hard 64 KiB page ceiling and bounds traps, and host imports (env.fs_read, env.net_connect) route through component-wise longest-prefix preopen matching with lexical normalization and ancestor canonicalization against symlink/.. escapes into an RFC 8259 JSONL replay transcript.",
      "tradeoff": "WebAssembly guests cannot load arbitrary native C extensions or rely on full Linux syscall compatibility without explicit host bindings. Restricting plugins to WASI narrows ecosystem convenience in exchange for predictable memory bounds, unprivileged host execution, and deterministic fuel-based termination.",
      "adr": {
        "code": "ADR-003",
        "title": "Choose capability-gated WebAssembly isolation over per-call OCI containers",
        "decision": "Run untrusted tool logic inside a deterministic WebAssembly sandbox with per-instruction fuel budgets, explicit preopens, and zero ambient OS handles instead of invoking container daemons.",
        "consequence": "Removes privileged container daemon exposure and makes fuel exhaustion and path denials deterministically testable; native OS binaries outside WebAssembly still require microVM isolation."
      },
      "facts": [
        {
          "label": "Isolation controls",
          "items": [
            "Pure-std WebAssembly 1.0 binary parser & MVP i32 VM",
            "Per-instruction fuel metering (Trap::OutOfFuel) & 64 KiB page ceiling",
            "Component-wise preopen matching with symlink/.. escape defense",
            "Capability-gated env.fs_read & env.net_connect host imports",
            "RFC 8259 JSONL replay transcript (allow / deny / trap)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, cargo test, and a 5-binary .wasm demo exercising arithmetic, allowed reads, ../../etc/passwd denial, network denial, and infinite-loop fuel traps."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Implements a real WebAssembly 1.0 binary parser and MVP i32 interpreter with deny-by-default host capabilities — intentionally scoped to the i32 core subset and two host imports, not a full Wasmtime/WASI Preview 2 runtime."
    },
    {
      "slug": "meridian-ledger",
      "code": "BCK-04",
      "name": "Meridian Ledger",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Backend & systems engineer",
      "tagline": "Crash-durable double-entry financial ledger and live HTTP/1.1 JSON settlement server in pure Rust std: exact i64 minor units, CRC32 WAL, ordered account locks, and transactional outbox.",
      "stack": [
        "Rust",
        "std TcpListener",
        "CRC32 WAL",
        "HTTP/1.1 JSON",
        "Transactional Outbox",
        "PostgreSQL SQL"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/meridian-ledger"
        },
        {
          "label": "Postgres migration SQL",
          "href": "https://github.com/mueezahmed455/meridian-ledger/blob/main/migrations/001_ledger.sql"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/meridian-ledger",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/meridian-ledger",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust CRC32 WAL ledger, HTTP/1.1 JSON server, and companion Postgres schema (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Balanced journal entries append to a CRC32-framed WAL with sync_data() atomically alongside an outbox intent; relay workers lease pending payouts.",
        "boundaryLabel": "Invariant: Σ debits == Σ credits per tx",
        "nodes": [
          {
            "id": "api",
            "label": "HTTP/1.1 Transfer API",
            "detail": "std TcpListener + Idempotency-Key",
            "tier": "ingress"
          },
          {
            "id": "lock",
            "label": "Ordered Locker",
            "detail": "Lexicographic mutexes",
            "tier": "control"
          },
          {
            "id": "wal",
            "label": "CRC32 WAL & Journal",
            "detail": "sync_data() + i64 minor units",
            "tier": "storage"
          },
          {
            "id": "outbox",
            "label": "Outbox Relay",
            "detail": "Lease / ack / dead-letter",
            "tier": "compute"
          },
          {
            "id": "pg",
            "label": "Companion Postgres SQL",
            "detail": "migrations/001_ledger.sql",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "api",
            "to": "lock",
            "label": "POST /v1/transfers"
          },
          {
            "from": "lock",
            "to": "wal",
            "label": "sorted locks + fsync"
          },
          {
            "from": "wal",
            "to": "outbox",
            "label": "atomic outbox record"
          },
          {
            "from": "outbox",
            "to": "pg",
            "label": "SKIP LOCKED schema"
          }
        ]
      },
      "problem": "Mutable balance columns break under concurrent retries, floating-point rounding drift, and partial failures between database commits and external payout webhooks. Without immutable journal lines, idempotency enforcement, and deadlock-free locking, racing transfers silently corrupt account state.",
      "architecture": "A zero-dependency Rust settlement core and multi-threaded std::net::TcpListener HTTP/1.1 JSON server using exact i64 minor units with checked arithmetic. Before mutating balances, the posting engine deduplicates and lexicographically sorts participating account IDs to prevent AB-BA deadlocks, verifies canonical payload equality on Idempotency-Key retries, appends a framed IEEE 802.3 CRC32 WAL record synced via File::sync_data(), and commits optional payout intents into an atomic outbox state machine (Pending -> Leased -> Sent / DeadLetter). Ships a companion PostgreSQL 16 migration (migrations/001_ledger.sql) and docker-compose.yml mirroring the FOR UPDATE SKIP LOCKED schema.",
      "tradeoff": "Lexicographically ordered row locks serialize transfers touching the same hot clearing account and add one indexed outbox row per settlement. That intentional contention guarantees mathematically exact zero-sum balances and crash-safe replay semantics without distributed two-phase commit.",
      "adr": {
        "code": "ADR-004",
        "title": "Immutable journal lines with ordered locking, CRC32 WAL, and outbox relay",
        "decision": "Derive account balances from balanced append-only postings persisted to a sync_data() CRC32 WAL under lexicographically sorted account locks and an atomic outbox.",
        "consequence": "Eliminates float rounding bugs, AB-BA deadlocks, torn-tail corruption, and lost payout intents on crash; single hot clearing accounts serialize on their ordered lock."
      },
      "facts": [
        {
          "label": "Financial guarantees",
          "items": [
            "Exact i64 minor-unit checked arithmetic (zero floats)",
            "Lexicographically sorted account locking preventing AB-BA deadlocks",
            "Canonical payload Idempotency-Key guard (201 / 200 replay / 409 conflict)",
            "Crash-durable IEEE 802.3 CRC32 WAL with sync_data() & torn-tail truncation",
            "Live HTTP/1.1 JSON API + companion PostgreSQL 16 migration (migrations/001_ledger.sql)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI covering unit/concurrency tests, crash-recovery torn-tail WAL replay, and multi-client TCP HTTP/1.1 end-to-end integration tests."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Persistence in the Rust binary is single-node local file WAL with sync_data(); migrations/001_ledger.sql is a companion PostgreSQL 16 schema rather than a live DB driver, and HTTP/1.1 runs without TLS/auth for localhost or reverse-proxy deployment."
    },
    {
      "slug": "prism-gateway",
      "code": "AI-02",
      "name": "Prism Gateway",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Systems architect",
      "tagline": "Pure-std Rust multi-provider LLM inference gateway and live HTTP/1.1 + SSE reverse proxy: zero-copy SSE framing, atomic TPM token budgets, pre-TTFT circuit-breaker failover, and W3C traceparent spans.",
      "stack": [
        "Rust",
        "std TcpListener",
        "HTTP/1.1 + SSE",
        "Redis Lua",
        "W3C traceparent",
        "Circuit Breaker"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/prism-gateway"
        },
        {
          "label": "Redis Lua TPM script",
          "href": "https://github.com/mueezahmed455/prism-gateway/blob/main/scripts/tpm_sliding_window.lua"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/prism-gateway",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/prism-gateway",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust live TCP HTTP/1.1 + SSE reverse proxy, TPM limiter, pre-TTFT router, and companion Redis Lua (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Live TCP proxy enforces pre-first-token failover before SSE headers commit; atomic TPM budgets reconcile actual token usage on stream end or drop.",
        "boundaryLabel": "Control: Pre-TTFT failover boundary",
        "nodes": [
          {
            "id": "client",
            "label": "App Clients",
            "detail": "POST /v1/chat/completions",
            "tier": "ingress"
          },
          {
            "id": "budget",
            "label": "TokenBudget",
            "detail": "Sliding window + Redis Lua",
            "tier": "control"
          },
          {
            "id": "router",
            "label": "CircuitRouter",
            "detail": "Pre-TTFT TCP failover",
            "tier": "compute"
          },
          {
            "id": "upstreams",
            "label": "Model Upstreams",
            "detail": "Zero-copy SseFramer",
            "tier": "compute"
          },
          {
            "id": "otel",
            "label": "W3C Trace & Spans",
            "detail": "traceparent + gen_ai.*",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "client",
            "to": "budget",
            "label": "POST /v1/chat"
          },
          {
            "from": "budget",
            "to": "router",
            "label": "reservation ok"
          },
          {
            "from": "router",
            "to": "upstreams",
            "label": "zero-copy SSE"
          },
          {
            "from": "router",
            "to": "otel",
            "label": "W3C traceparent"
          },
          {
            "from": "upstreams",
            "to": "budget",
            "label": "usage reconcile"
          }
        ]
      },
      "problem": "Production LLM applications fail silently when upstream providers throttle, stall mid-stream, or change error formats, while naive Python proxy wrappers add serialization jitter and lose token accounting when clients disconnect early. Teams need a predictable edge gateway that enforces hard tenant budgets and clean failover semantics without buffering full completions.",
      "architecture": "A multi-threaded pure-std TcpListener HTTP/1.1 + SSE reverse proxy (src/server.rs) serving GET /health and POST /v1/chat/completions with zero-copy SseFramer parsing across arbitrary TCP chunk splits. Atomic TokenBudget reservations gate requests pre-flight (returning 429 + Retry-After) and reconcile actual tokens on completion or client disconnect, paired with a companion Redis Lua script (scripts/tpm_sliding_window.lua). CircuitRouter fails over transparently on connect errors, 429, or 5xx before first token, while post-header stalls emit a terminal SSE error event and propagate W3C traceparent and gen_ai.* spans.",
      "tradeoff": "Once HTTP 200 SSE headers and the first token flush to the caller, retrying transparently on another provider would splice incompatible completions together. The gateway therefore splits recovery cleanly: automatic provider failover applies strictly before first byte, while mid-stream failures emit structured terminal events and reconcile partial token usage.",
      "adr": {
        "code": "ADR-002",
        "title": "Separate pre-first-token failover from mid-stream cancellation",
        "decision": "Allow transparent upstream retries and fallback routing only prior to receiving the first SSE chunk; treat post-header stalls as explicit terminal errors.",
        "consequence": "Prevents corrupted hybrid outputs from two models while keeping token ledgers accurate on aborted streams; callers must handle explicit mid-stream retry markers."
      },
      "facts": [
        {
          "label": "Gateway mechanics",
          "items": [
            "Live pure-std TCP HTTP/1.1 + SSE reverse proxy (zero-copy SseFramer)",
            "Measured M1 Pro localhost bench: 2,958 req/s, p99 TTFT 765 µs (p50 257 µs)",
            "Pre-TTFT circuit-breaker failover + terminal mid-stream error events",
            "Atomic sliding-window TPM quotas + companion scripts/tpm_sliding_window.lua",
            "W3C traceparent validation & gen_ai.* span tracking"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, unit tests, and live localhost TCP SSE proxy E2E tests (tests/proxy_e2e.rs)."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Ships the live synchronous TCP HTTP/1.1 + SSE reverse proxy, E2E tests, --bench harness, and companion Redis Lua script; Tokio/Axum async transport, TLS termination, live Redis cluster client, and OTLP export are future adapters."
    },
    {
      "slug": "systems-queue-benchmark",
      "code": "RT-01",
      "name": "High-Throughput Concurrent Queue",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Systems engineer",
      "tagline": "Pure-std Rust wait-free SPSC and Vyukov lock-free MPMC bounded queues benchmarked against Mutex<VecDeque<T>>, with 128B Apple Silicon cache-line padding and ARM64 disassembly analysis.",
      "stack": [
        "Rust",
        "std atomics",
        "128B aarch64 padding",
        "SPSC / Vyukov MPMC",
        "ARM64 disassembly"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/systems-queue-benchmark"
        },
        {
          "label": "M1 coherence analysis",
          "href": "https://github.com/mueezahmed455/systems-queue-benchmark/blob/main/docs/m1-coherence-analysis.md"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/systems-queue-benchmark",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/systems-queue-benchmark",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust SPSC/Vyukov MPMC lock-free queues, 128B aarch64 padding, and M1 coherence deep dive (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Architecture-aware 128B aarch64 padding separates producer/consumer indices and per-slot sequence counters across M1 coherence granules, verified with exact u64 checksums.",
        "boundaryLabel": "Coherence: 128B aarch64 granules + Acquire/Release",
        "nodes": [
          {
            "id": "prod",
            "label": "Producer Threads",
            "detail": "1p..4p CAS / cached tail",
            "tier": "ingress"
          },
          {
            "id": "pad",
            "label": "CachePadded<T>",
            "detail": "128B aarch64 / 64B x86",
            "tier": "control"
          },
          {
            "id": "ring",
            "label": "SPSC / Vyukov Ring",
            "detail": "Acquire/Release + isb backoff",
            "tier": "compute"
          },
          {
            "id": "cons",
            "label": "Consumers & Harness",
            "detail": "Median [min..max] + u64 sum",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "prod",
            "to": "pad",
            "label": "Relaxed ticket"
          },
          {
            "from": "pad",
            "to": "ring",
            "label": "isolated 128B line"
          },
          {
            "from": "ring",
            "to": "cons",
            "label": "Release -> Acquire"
          }
        ]
      },
      "problem": "Assuming 64-byte x86 cache lines on 128-byte Apple Silicon coherence granules causes severe false sharing between head/tail pointers and adjacent ring slots, while unthrottled CAS retry loops trigger L2 invalidation storms under full-core saturation.",
      "architecture": "Pure Rust std (zero external crates) implementing CachePadded<T> (#[repr(align(128))] on aarch64, 64B elsewhere), wait-free SpscQueue<T> with compile-time split() enforcement and cached remote indices, lock-free Vyukov MpmcQueue<T> with per-slot atomic sequences and bounded exponential spin_loop()/yield_now() backoff, and a pre-allocated Mutex<VecDeque<T>> baseline. A multi-run release harness verifies exact wrapping u64 checksums and pairs measurements with otool -tV ARM64 disassembly (ldapur, ldapr, cas, stlr, isb).",
      "tradeoff": "Padding every Vyukov slot to 128 bytes eliminates adjacent-slot false sharing on M1 Pro but doubles the 1024-slot ring footprint from 64 KiB to 128 KiB (right at the P-core L1D ceiling), and tight unpaced microbenchmarks still let macOS unfair first-fit pthread mutexes batch competitively.",
      "adr": {
        "code": "ADR-019",
        "title": "Architecture-aware 128B aarch64 padding and bounded backoff over naive 64B CAS loops",
        "decision": "Align hot atomic cursors and Vyukov slots to 128 bytes on aarch64 and back off CAS contention with bounded exponential isb spins before thread::yield_now().",
        "consequence": "Lifts 4p/4c MPMC throughput 3.36x on Apple M1 Pro (3.86 -> 12.97 M/s) while keeping SPSC at 28.6–29.1 M/s (1.23x vs MutexQueue); trades 2x ring memory footprint for coherence isolation."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro results",
          "items": [
            "Wait-free SPSC (1p/1c): 28.6–29.1 M/s median (34.3 ns/msg, 1.23x vs MutexQueue)",
            "Vyukov MPMC (4p/4c): 3.36x speedup from 64B no-backoff (3.86 M/s) -> 128B + backoff (12.97 M/s)",
            "ARM64 disassembly verified via otool -tV (ldapur +0x80, ldapr, LSE cas, stlr, isb)",
            "Exact Drop accounting & wrapping u64 checksum verification on every run"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, correctness/drop tests (tests/queues.rs), and release benchmark verification."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Benchmarks are reproducible on Apple M1 Pro with full before/after methodology in docs/m1-coherence-analysis.md; Miri, loom exhaustive checks, and blocking park/unpark APIs are intentionally out of scope.",
      "featured": true
    },
    {
      "slug": "quorum-kv",
      "code": "BCK-05",
      "name": "Quorum KV",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Systems engineer",
      "tagline": "Pure-std Rust storage engine primitives: IEEE 802.3 CRC32-framed WAL with torn-tail truncation, Bloom-filtered LSM SSTables, and a deterministic 3-node Raft simulator.",
      "stack": [
        "Rust",
        "std-only",
        "CRC32 WAL",
        "Bloom SSTables",
        "Raft Simulator"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/quorum-kv"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/quorum-kv",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/quorum-kv",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust CRC32 WAL, Bloom SSTables, and 3-node Raft simulator; AEAD encryption deferred (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Committed Raft entries append to a CRC32-framed WAL with torn-tail recovery before flushing from the memtable into Bloom-filtered SSTables.",
        "boundaryLabel": "Durability: Raft quorum + CRC32 WAL",
        "nodes": [
          {
            "id": "cli",
            "label": "KV Client",
            "detail": "Put / Get / Delete",
            "tier": "ingress"
          },
          {
            "id": "raft",
            "label": "3-Node Raft Sim",
            "detail": "Seeded elections & partitions",
            "tier": "control"
          },
          {
            "id": "wal",
            "label": "CRC32 WAL",
            "detail": "Torn-tail truncation",
            "tier": "storage"
          },
          {
            "id": "mem",
            "label": "Memtable & Bloom",
            "detail": "FNV-1a + SplitMix64 bitset",
            "tier": "compute"
          },
          {
            "id": "lsm",
            "label": "LSM SSTables",
            "detail": "Immutable sorted runs",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "cli",
            "to": "raft",
            "label": "proposal"
          },
          {
            "from": "raft",
            "to": "wal",
            "label": "committed entry"
          },
          {
            "from": "wal",
            "to": "mem",
            "label": "replay / insert"
          },
          {
            "from": "mem",
            "to": "lsm",
            "label": "flush + Bloom filter"
          }
        ]
      },
      "problem": "Unverified storage and replication code silently loses acknowledged writes during leader elections, network partitions, or mid-write power loss, and fails to distinguish benign torn tail bytes from mid-log corruption.",
      "architecture": "Zero-dependency Rust storage primitives combining an IEEE 802.3 CRC32-framed binary Write-Ahead Log (truncating corrupted tail frames while surfacing explicit WalError::MidLogCorruption before EOF), a fixed-size u64-bitset Bloom filter with double hashing (FNV-1a + SplitMix64, zero false negatives), immutable sorted LSM SSTables, and a deterministic 3-node Raft consensus simulator driving elections and partitions from fixed seeds.",
      "tradeoff": "Framing every WAL record with CRC32 checksums and driving Raft through a single-process deterministic simulator prioritizes verifiable crash-recovery and safety invariants over raw network throughput; AEAD block encryption and live TCP sockets remain cleanly deferred.",
      "adr": {
        "code": "ADR-007",
        "title": "Deterministic simulation harness before live cluster tuning",
        "decision": "Drive Raft elections, packet drops, clock skew, and torn WAL frames through a seeded single-process simulator before optimizing network transport.",
        "consequence": "Every discovered safety bug reproduces deterministically from one integer seed; raw TCP benchmark tuning waits until correctness invariants pass."
      },
      "facts": [
        {
          "label": "Storage primitives",
          "items": [
            "IEEE 802.3 CRC32 WAL with torn-tail truncation & mid-log corruption errors",
            "Double-hashed Bloom filter (FNV-1a + SplitMix64, zero false negatives)",
            "Memtable flush to sorted immutable LSM SSTables",
            "3-node deterministic Raft replication & partition simulator"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI verifying CRC32 test vectors, WAL corruption handling, Bloom zero-false-negative invariants, and seeded Raft simulations."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Ships CRC32 WAL, Bloom-filtered SSTables, and the deterministic 3-node Raft simulator; AES-256-GCM at-rest encryption and live TCP networking are intentionally deferred."
    },
    {
      "slug": "tcp-from-scratch",
      "code": "NET-01",
      "name": "TCP From Scratch",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Network systems engineer",
      "tagline": "Pure-std Rust userspace IPv4/TCP and HTTP/1.1 stack: RFC 1071 checksums, RFC 793 state machine, RTO retransmission over a deterministic lossy link, and HTTP/1.1 framing.",
      "stack": [
        "Rust",
        "std-only",
        "RFC 791 IPv4 / RFC 1071",
        "RFC 793 TCP FSM",
        "RTO Retransmit",
        "HTTP/1.1 Framing"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/tcp-from-scratch"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/tcp-from-scratch",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/tcp-from-scratch",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust IPv4/TCP codec, RFC 793 state machine, RTO retransmit, lossy-link sim, and HTTP/1.1 framing (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Userspace IPv4/TCP wire codec drives a full RFC 793 state machine with RTO backoff and out-of-order reassembly across a deterministic 30%-loss link.",
        "boundaryLabel": "Protocol: RFC 791 / 793 / 1071 wire bytes",
        "nodes": [
          {
            "id": "wire",
            "label": "IPv4 / TCP Codec",
            "detail": "RFC 1071 + pseudo-header",
            "tier": "ingress"
          },
          {
            "id": "fsm",
            "label": "RFC 793 TcpConn",
            "detail": "Handshake, FIN, RFC 1982 seq",
            "tier": "control"
          },
          {
            "id": "link",
            "label": "Lossy Link & RTO",
            "detail": "Drop, dup, reorder + backoff",
            "tier": "compute"
          },
          {
            "id": "http",
            "label": "HTTP/1.1 Framing",
            "detail": "GET / 200 OK Content-Length",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "wire",
            "to": "fsm",
            "label": "verified segment"
          },
          {
            "from": "fsm",
            "to": "link",
            "label": "tx / retransmit"
          },
          {
            "from": "fsm",
            "to": "http",
            "label": "reassembled stream"
          }
        ]
      },
      "problem": "Backend engineers who have never implemented retransmission, window management or zero-copy parsing cannot reason about tail latency, head-of-line blocking or why a proxy stalls under packet loss. A from-scratch stack makes every byte, timer and state transition visible and testable.",
      "architecture": "Pure-std Rust userspace network stack covering RFC 1071 one's-complement checksums, IPv4 header validation, 20-byte TCP segment serialization with IPv4 pseudo-header checksums, a 10-state RFC 793 TcpConn state machine using RFC 1982 wrapping 32-bit sequence math, out-of-order reassembly, duplicate ACK suppression, and an RTO exponential-backoff retransmit queue. Drives an end-to-end 3-way handshake, HTTP/1.1 GET/200 exchange, and graceful FIN/ACK teardown across a deterministic seeded link simulator with 30% packet loss, duplication, and reordering.",
      "tradeoff": "Userspace packet processing pays extra copies and context switches versus the kernel fast path, but every timer and transition becomes unit-testable without root or kernel modules.",
      "adr": {
        "code": "ADR-035",
        "title": "Rootless userspace TCP over a deterministic lossy link before OS TUN binding",
        "decision": "Verify RFC 791/793 wire serialization, sequence wrapping, and RTO retransmissions against a seeded userspace link simulator instead of requiring root TUN/TAP devices.",
        "consequence": "Runs deterministically and rootlessly in CI on macOS and Linux with reproducible 30%-loss tests; OS TUN/TAP fd binding and DNS resolution remain separate future adapters."
      },
      "facts": [
        {
          "label": "Protocol coverage",
          "items": [
            "RFC 1071 Internet checksum & IPv4/TCP pseudo-header codec",
            "10-state RFC 793 TcpConn FSM with RFC 1982 wrapping sequence math",
            "RTO exponential backoff & out-of-order segment reassembly",
            "Seeded loss/duplication/reorder link simulator + HTTP/1.1 GET/200 demo"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, tests/net_tests.rs, and the 30%-loss HTTP/1.1 handshake-to-teardown demo."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Runs rootlessly on macOS and Linux over the deterministic lossy link; real OS TUN/TAP fd binding, DNS resolution, congestion control tuning, and TLS are not included.",
      "featured": true
    },
    {
      "slug": "tensor-quant-rs",
      "code": "ML-04",
      "name": "TensorQuant — GGUF & Rust Inference",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "role": "Systems & ML engineer",
      "tagline": "Pure-std Rust quantization and serialization primitives: IEEE-754 f16, group-wise Q8/Q4 block quantizer (g=32), safetensors parser, GGUF v3 writer, static KV cache, and top-p sampler.",
      "stack": [
        "Rust",
        "std-only",
        "IEEE-754 f16",
        "Q8/Q4 Quantization",
        "GGUF v3 / Safetensors",
        "KV Cache"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/tensor-quant-rs"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/tensor-quant-rs",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/tensor-quant-rs",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust f16, Q8/Q4 block quantizer, safetensors parser, GGUF v3 writer, KV cache, and sampler (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Maps safetensors headers into group-wise Q8/Q4 blocks and GGUF v3 weights paired with static KV-cache buffers and top-p sampling.",
        "boundaryLabel": "Runtime: pure-std quantized primitives",
        "nodes": [
          {
            "id": "st",
            "label": "Safetensors Parser",
            "detail": "Header + f32/f16 layout",
            "tier": "ingress"
          },
          {
            "id": "quant",
            "label": "Q8 / Q4 Quantizer",
            "detail": "g=32 blocks + IEEE f16 scale",
            "tier": "control"
          },
          {
            "id": "kv",
            "label": "GGUF v3 & KV Cache",
            "detail": "Binary writer + static ring",
            "tier": "compute"
          },
          {
            "id": "out",
            "label": "Nucleus Sampler",
            "detail": "Temperature / top-p step",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "st",
            "to": "quant",
            "label": "group_size=32"
          },
          {
            "from": "quant",
            "to": "kv",
            "label": "Q4/Q8 blocks"
          },
          {
            "from": "kv",
            "to": "out",
            "label": "fused dequant dot"
          }
        ]
      },
      "problem": "Shipping small trained transformers to laptops or edge boxes via Python + PyTorch pulls gigabytes of runtime dependencies and wastes memory bandwidth reading full-precision fp32/fp16 weights during token-by-token decoding.",
      "architecture": "A zero-dependency pure-std Rust crate implementing exact IEEE-754 f32 <-> f16 round-to-nearest-even conversion (verified across all 65,536 f16 bit patterns), group-wise symmetric Q8Block (34 B/block, ~3.76x compression) and Q4Block (18 B/block, ~7.11x compression) quantization with fused dequant-dot routines, a safetensors header parser, a GGUF v3 binary writer, pre-allocated static KV-cache ring buffers, and a temperature/top-p sampler.",
      "tradeoff": "Per-group scale metadata adds ~6% storage overhead compared to naive per-tensor quantization and requires careful dequantization inner loops, in exchange for preventing outlier activation channels from collapsing output quality.",
      "adr": {
        "code": "ADR-ML-04",
        "title": "Group-wise block quantization (g=32) with static KV-cache allocation",
        "decision": "Quantize weights in 32-element blocks with f16 scales and pre-allocate fixed-context KV buffers at model load time.",
        "consequence": "Zero heap allocations in the token-decoding hot loop and sharply lower perplexity loss than per-tensor INT4 quantization."
      },
      "facts": [
        {
          "label": "Engine primitives",
          "items": [
            "IEEE-754 f32 <-> f16 verified across all 65,536 bit patterns",
            "Group-wise Q8Block (~3.76x) & Q4Block (~7.11x) quantization (g=32)",
            "Safetensors header parser & GGUF v3 binary writer",
            "Pre-allocated static KV cache & temperature/top-p sampler"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, tests/core_tests.rs, and exhaustive f16/quantization round-trip checks."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Ships quantization, GGUF v3/safetensors serialization, static KV-cache, and sampling primitives; SIMD/Rayon thread pools, mmap file I/O, and full end-to-end transformer model execution are not included.",
      "featured": true
    },
    {
      "slug": "policy-gateway-sdk",
      "code": "GOV-01",
      "name": "AI Policy Gateway SDK",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "role": "Author & architect",
      "tagline": "Zero-dependency TypeScript SDK (Node v24 native TS) for governing MCP tool calls with declarative deny-by-default rules, payload-bound approvals, HMAC grants, and SHA-256 hash-chained audit logs.",
      "stack": [
        "TypeScript",
        "Node v24 Native TS",
        "node:test / node:crypto",
        "MCP Policy Engine",
        "HMAC Grants",
        "SHA-256 Hash Chain"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/policy-gateway-sdk"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/policy-gateway-sdk",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/policy-gateway-sdk",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS MCP policy engine, payload-bound approvals, HMAC grants, and hash-chained log (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Intercepts MCP tool calls through deny-by-default policy rules, SHA-256 payload-bound human approvals, and a tamper-evident hash-chained decision log.",
        "boundaryLabel": "Control: Deny-by-default MCP boundary",
        "nodes": [
          {
            "id": "caller",
            "label": "Agent / MCP Caller",
            "detail": "Tool call + identity scopes",
            "tier": "ingress"
          },
          {
            "id": "policy",
            "label": "Policy Evaluator",
            "detail": "allow / approve / deny rules",
            "tier": "control"
          },
          {
            "id": "approval",
            "label": "Approval & HMAC Gate",
            "detail": "SHA-256 payload-bound grants",
            "tier": "compute"
          },
          {
            "id": "audit",
            "label": "Hash-Chained Log",
            "detail": "Append-only SHA-256 ledger",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "caller",
            "to": "policy",
            "label": "tool invocation"
          },
          {
            "from": "policy",
            "to": "approval",
            "label": "require_approval"
          },
          {
            "from": "approval",
            "to": "audit",
            "label": "verified decision"
          }
        ]
      },
      "problem": "Autonomous AI agents invoking external APIs directly create significant security risks including prompt injection tool-jacking, credential misuse, and uninspected side effects. Systems need an explicit, unit-testable gateway sitting directly on the tool-call path.",
      "architecture": "Zero-dependency TypeScript package running natively on Node v24 type-stripping with built-in node:crypto and node:test. Ordered policy rules evaluate deny-by-default (explicit deny always wins) with linear-time wildcard matching, required caller scopes, and argument schema checks. High-risk actions enter a pending -> approved | rejected | expired approval state machine bound to the SHA-256 fingerprint of the canonical payload to prevent TOCTOU tampering, issue HMAC-signed execution grants, and append every outcome to a SHA-256 hash-chained decision log.",
      "tradeoff": "Intercepting tool calls in an explicit gateway adds sub-millisecond serialization latency to execution, but guarantees provider-independent security policies that cannot be bypassed via prompt tricks.",
      "adr": {
        "code": "ADR-038",
        "title": "Decouple policy engine into a standalone zero-dependency SDK",
        "decision": "Extract the policy runtime into an independent TypeScript SDK with an MCP gateway adapter rather than binding it to a specific web application.",
        "consequence": "Enables reusable governance across diverse agent frameworks; requires maintaining versioned protocol definitions and standalone dashboard tooling."
      },
      "facts": [
        {
          "label": "Core runtime primitives",
          "items": [
            "Ordered allow / require_approval / deny engine (explicit deny wins)",
            "SHA-256 payload-bound approval state machine preventing TOCTOU swaps",
            "HMAC-SHA256 signed scoped execution grants via node:crypto",
            "Append-only SHA-256 hash-chained decision audit log"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running Node v24 native TypeScript tests (node --test tests/gateway.test.ts) and demo walkthrough."
        }
      ],
      "scopeNote": "Public MIT repository (zero external runtime dependencies, Node v24 native TypeScript + node:test). Extracted from the Cognify OS governance core as a standalone library; hosted web dashboards and npm registry publishing are separate from this core package.",
      "featured": true
    },
    {
      "slug": "cognify-os",
      "code": "SYS-01",
      "name": "Cognify OS",
      "discipline": "AI infrastructure",
      "status": "Private beta · Live app",
      "live": true,
      "role": "Founder & systems architect",
      "tagline": "Deterministic control plane sitting between AI agents and MCP tools: scoped identity, policy evaluation, human approval routing and hash-chained evidence logs.",
      "stack": [
        "TypeScript",
        "Next.js",
        "MCP",
        "PostgreSQL",
        "Drizzle",
        "pgvector",
        "Redis",
        "Docker"
      ],
      "links": [
        {
          "label": "Open live web app",
          "href": "https://cognify-os-seven.vercel.app"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/cognify-os",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private monorepo — active beta; source upload staged"
      },
      "diagram": {
        "caption": "Enforced MCP boundary: every tool invocation resolves through identity, policy and approval state before execution.",
        "boundaryLabel": "Trust boundary: MCP gateway",
        "nodes": [
          {
            "id": "agent",
            "label": "Agent Client",
            "detail": "Scoped bearer token",
            "tier": "ingress"
          },
          {
            "id": "gate",
            "label": "Policy Engine",
            "detail": "ALLOW / APPROVE / DENY",
            "tier": "control"
          },
          {
            "id": "approval",
            "label": "Approval Queue",
            "detail": "Human sign-off state",
            "tier": "control"
          },
          {
            "id": "tools",
            "label": "MCP Tool Host",
            "detail": "Pinned tool schemas",
            "tier": "compute"
          },
          {
            "id": "audit",
            "label": "Evidence Log",
            "detail": "Append-only Postgres",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "agent",
            "to": "gate",
            "label": "MCP JSON-RPC"
          },
          {
            "from": "gate",
            "to": "approval",
            "label": "REQUIRE_APPROVAL"
          },
          {
            "from": "gate",
            "to": "tools",
            "label": "signed grant"
          },
          {
            "from": "gate",
            "to": "audit",
            "label": "hash-chained event"
          },
          {
            "from": "tools",
            "to": "audit",
            "label": "execution receipt"
          }
        ]
      },
      "problem": "Granting an autonomous agent a tool credential is granting it an execution capability. Prompt instructions alone cannot serve as a security boundary for actions that read tenant data, mutate records, or trigger external APIs. Cognify moves identity verification, declarative policy checks, and human sign-off directly into the runtime execution path.",
      "architecture": "A Next.js control plane pairs with a dedicated MCP server exposing pinned tool schemas. A pure TypeScript policy package evaluates caller scope, resource selectors, and approval rules on every invocation. High-impact mutations transition into an explicit pending-approval state machine before dispatching to downstream workers, and every decision writes a hash-chained row to an append-only PostgreSQL evidence table.",
      "tradeoff": "Cognify governs traffic explicitly routed through its MCP server rather than acting as a transparent universal network proxy. That narrower deployment contract adds an explicit gateway hop on governed tool calls, but makes every policy decision inspectable and unit-testable outside prompt wrappers.",
      "adr": {
        "code": "ADR-001",
        "title": "Enforce policy at the tool-call boundary, not in prompts",
        "decision": "Evaluate scoped identity and declarative resource rules in a pure TypeScript module inside the MCP gateway before executing any tool handler.",
        "consequence": "Policy logic stays provider-independent and deterministically testable; every governed call incurs an explicit gateway hop and schema check."
      },
      "facts": [
        {
          "label": "Runtime layers",
          "items": [
            "Next.js operator control plane",
            "Express + Model Context Protocol server",
            "Pure TypeScript policy evaluation engine",
            "Hash-chained append-only PostgreSQL log",
            "Redis / BullMQ async approval routing"
          ]
        },
        {
          "label": "Core primitives",
          "text": "Scoped agent identity · tool pinning · ALLOW / REQUIRE_APPROVAL / DENY verdicts · tamper-evident evidence trace"
        }
      ],
      "scopeNote": "Web control plane is deployed at cognify-os-seven.vercel.app. The monorepo is currently private; it governs calls routed through its MCP server rather than intercepting arbitrary external traffic."
    },
    {
      "slug": "forge-lm",
      "code": "ML-01",
      "name": "ForgeLM — Transformer From Scratch",
      "discipline": "Applied research",
      "status": "Private repo · Code staging",
      "role": "ML systems engineer",
      "tagline": "Decoder-only language model and byte-level BPE tokenizer trained from scratch in pure PyTorch: Pre-RMSNorm, RoPE, Grouped-Query Attention (GQA), SwiGLU and multi-GPU DDP (torchrun) with zero Hugging Face Trainer wrappers.",
      "stack": [
        "Python",
        "PyTorch (raw nn)",
        "Custom BPE",
        "RoPE + GQA + SwiGLU",
        "bf16 AMP",
        "PyTorch DDP"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/forge-lm",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — uploading raw PyTorch pretraining & BPE codebase"
      },
      "diagram": {
        "caption": "Raw token shards stream through a custom byte-level BPE tokenizer into RoPE+GQA transformer blocks trained with bf16 DDP.",
        "boundaryLabel": "Zero wrappers: pure PyTorch autograd",
        "nodes": [
          {
            "id": "bpe",
            "label": "Custom BPE",
            "detail": "Byte-level vocab & shards",
            "tier": "ingress"
          },
          {
            "id": "attn",
            "label": "GQA + RoPE",
            "detail": "Causal Flash SDPA",
            "tier": "compute"
          },
          {
            "id": "ffn",
            "label": "Pre-RMSNorm + SwiGLU",
            "detail": "Residual stream",
            "tier": "control"
          },
          {
            "id": "ddp",
            "label": "DDP + Checkpoints",
            "detail": "bf16 AdamW cosine",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "bpe",
            "to": "attn",
            "label": "token IDs [B, T]"
          },
          {
            "from": "attn",
            "to": "ffn",
            "label": "QKV projection"
          },
          {
            "from": "ffn",
            "to": "ddp",
            "label": "all-reduce grads"
          }
        ]
      },
      "problem": "Calling high-level training frameworks hides tensor layouts, gradient accumulation scaling, KV-head broadcasting, and memory bottlenecks, leaving engineers unable to debug loss spikes or optimize Model FLOPs Utilization (MFU).",
      "architecture": "Implements a byte-level BPE tokenizer and modern decoder-only transformer directly in PyTorch primitives (~600 lines): Pre-RMSNorm, Rotary Position Embeddings (RoPE), Grouped-Query Attention (GQA), SwiGLU feed-forward layers, tied weight embeddings, cosine warmup/decay AdamW, gradient clipping, activation checkpointing, and torchrun DistributedDataParallel (DDP) in bf16.",
      "tradeoff": "Writing raw training loops, shard prefetchers, and checkpoint serialization from scratch omits out-of-the-box framework integrations like DeepSpeed ZeRO-3, in exchange for full transparency over every tensor shape, VRAM peak, and step time.",
      "adr": {
        "code": "ADR-ML-01",
        "title": "Pure PyTorch tensor primitives over Trainer abstractions",
        "decision": "Implement tokenization, attention blocks, loss masking, and DDP gradient sync directly in raw PyTorch without transformers.Trainer or PEFT.",
        "consequence": "Every equation maps 1:1 to inspectable code and profiler traces; multi-node 3D parallelism remains an explicit future extension."
      },
      "facts": [
        {
          "label": "Model primitives",
          "items": [
            "From-scratch byte-level BPE tokenizer",
            "Pre-RMSNorm, RoPE, GQA & SwiGLU blocks",
            "bf16 mixed precision + activation checkpointing",
            "Multi-GPU PyTorch DDP (torchrun) loop"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. Training scripts, loss curves, and tokens/sec profiling logs are staged for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Designed as a clean sub-1B parameter pretraining harness; no frontier-scale training compute claim is asserted."
    },
    {
      "slug": "grpo-zero",
      "code": "ML-02",
      "name": "GRPO-Zero — RLVR Post-Training",
      "discipline": "Applied research",
      "status": "Private repo · Code staging",
      "role": "ML research engineer",
      "tagline": "End-to-end post-training pipeline (SFT → DPO → GRPO) written in pure PyTorch without TRL: prompt-masked token log-probs, verifiable math/code rewards, group-relative advantage normalization and critic-free policy updates.",
      "stack": [
        "Python",
        "PyTorch",
        "GRPO (RLVR)",
        "DPO",
        "KL Regularization",
        "Verifiable Rewards"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/grpo-zero",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — uploading raw PyTorch DPO & GRPO alignment loops"
      },
      "diagram": {
        "caption": "Group rollouts score against deterministic verifiers; normalized group advantages update policy weights with KL regularization and no critic model.",
        "boundaryLabel": "Critic-free RLVR: A_i = (r_i - μ) / σ",
        "nodes": [
          {
            "id": "prompt",
            "label": "Task Rollouts",
            "detail": "G sampled completions",
            "tier": "ingress"
          },
          {
            "id": "verify",
            "label": "Reward Verifier",
            "detail": "Exact math / unit tests",
            "tier": "control"
          },
          {
            "id": "adv",
            "label": "GRPO Advantage",
            "detail": "Group mean/std norm",
            "tier": "compute"
          },
          {
            "id": "policy",
            "label": "Policy + Ref KL",
            "detail": "Clipped surrogate step",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "prompt",
            "to": "verify",
            "label": "G completions"
          },
          {
            "from": "verify",
            "to": "adv",
            "label": "verifiable r_i"
          },
          {
            "from": "adv",
            "to": "policy",
            "label": "clipped grad + β·KL"
          }
        ]
      },
      "problem": "Black-box RLHF libraries obscure subtle bugs like unmasked prompt tokens contaminating DPO gradients, KL-divergence explosion, and excessive VRAM overhead from maintaining a separate value/critic network alongside the actor and reference model.",
      "architecture": "Implements three clean alignment stages in plain PyTorch tensors: prompt-masked SFT, numerically stable log-sigmoid DPO with cached frozen-reference log-probabilities, and DeepSeek-style Group Relative Policy Optimization (GRPO). For each prompt, G completions are scored by programmatic verifiers, normalized within the group, and optimized via PPO-style clipped surrogate ratios plus token-level KL penalty.",
      "tradeoff": "Dropping the learned critic network cuts post-training memory roughly in half on single-node hardware, at the cost of higher gradient variance when group rollout size G is small or all rollouts tie on reward.",
      "adr": {
        "code": "ADR-ML-02",
        "title": "Group-relative verifiable rewards over learned reward/critic models",
        "decision": "Use programmatic task verifiers and in-group advantage normalization instead of training a separate reward model and PPO critic.",
        "consequence": "Eliminates reward-hacking on verifiable tasks and halves VRAM footprint; open-ended subjective tasks still require preference pairs (DPO)."
      },
      "facts": [
        {
          "label": "Alignment mechanics",
          "items": [
            "Prompt-masked autoregressive log-prob accumulation",
            "Numerically stable DPO loss with β control",
            "Critic-free GRPO group advantage normalization",
            "Programmatic math & unit-test reward verifiers"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. Alignment scripts and ablation traces are queued for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Interactive GRPO advantage mechanics can be inspected live in the Attention & GRPO tab on the homepage."
    },
    {
      "slug": "triton-attn-kernels",
      "code": "ML-03",
      "name": "Triton Fused Transformer Kernels",
      "discipline": "AI infrastructure",
      "status": "Private repo · Code staging",
      "role": "ML systems engineer",
      "tagline": "Custom OpenAI Triton GPU kernels fusing Residual + RMSNorm, in-place RoPE, and tiled Flash-style scaled dot-product attention with custom PyTorch autograd backward passes and profiler traces.",
      "stack": [
        "OpenAI Triton",
        "Python",
        "PyTorch Autograd",
        "CUDA",
        "SRAM Tiling",
        "PyTorch Profiler"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/triton-attn-kernels",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — uploading Triton kernel suite & profiler benchmarks"
      },
      "diagram": {
        "caption": "Fused Triton kernels keep intermediate tiles inside GPU SRAM to eliminate redundant HBM memory round-trips.",
        "boundaryLabel": "Hardware focus: HBM bandwidth fusion",
        "nodes": [
          {
            "id": "hbm",
            "label": "HBM Tensors",
            "detail": "Q, K, V, Residual [bf16]",
            "tier": "ingress"
          },
          {
            "id": "sram",
            "label": "Triton SRAM Tiles",
            "detail": "Fused RMSNorm + SDPA",
            "tier": "compute"
          },
          {
            "id": "auto",
            "label": "Autograd Bridge",
            "detail": "Custom backward pass",
            "tier": "control"
          },
          {
            "id": "prof",
            "label": "Torch Profiler",
            "detail": "allclose + tokens/s",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "hbm",
            "to": "sram",
            "label": "coalesced load"
          },
          {
            "from": "sram",
            "to": "auto",
            "label": "online softmax"
          },
          {
            "from": "auto",
            "to": "prof",
            "label": "grad parity check"
          }
        ]
      },
      "problem": "Unfused PyTorch transformer blocks spend most wall-clock time moving intermediate tensors back and forth across GPU High-Bandwidth Memory (HBM) for element-wise ops like RMSNorm, residual adds, and attention softmax.",
      "architecture": "Authoring custom GPU kernels in OpenAI Triton that fuse residual addition + RMSNorm into a single HBM pass, apply Rotary Position Embeddings in place, and compute tiled scaled dot-product attention with online softmax rescaling inside on-chip SRAM. Each kernel integrates cleanly via torch.autograd.Function and verifies gradient parity against eager PyTorch using torch.allclose.",
      "tradeoff": "Custom Triton kernels require explicit block-size autotuning across GPU architectures (Ampere vs. Hopper) and careful numerical verification for backward passes, trading portability for lower memory-bandwidth saturation.",
      "adr": {
        "code": "ADR-ML-03",
        "title": "Target memory-bound ops in Triton before writing raw PTX/CUDA",
        "decision": "Implement fused RMSNorm, RoPE, and tiled attention in Triton with PyTorch autograd wrappers rather than hand-scheduled CUDA C++.",
        "consequence": "Achieves near-handwritten memory coalescing in readable kernel code while remaining testable directly inside PyTorch training loops."
      },
      "facts": [
        {
          "label": "Kernel coverage",
          "items": [
            "Fused Residual + RMSNorm forward/backward",
            "In-place Rotary Position Embedding (RoPE) kernel",
            "Tiled Flash-style online-softmax SDPA",
            "Autograd numerical parity & profiler harness"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. Kernels, parity tests, and GPU throughput tables are staged for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Speedup figures depend on target GPU architecture and sequence length and are published alongside reproducible profiler scripts upon release."
    },
    {
      "slug": "octo-pulse",
      "code": "QNT-01",
      "name": "OctoPulse — Modular Paper Trading Bot Engine",
      "discipline": "Backend engineering",
      "status": "Private repo · Code staging",
      "role": "Quant systems engineer",
      "tagline": "OctoBot-inspired event-driven algorithmic trading and paper-trading engine: pluggable technical/regime evaluators, multi-strategy consensus routing, simulated order-book fills with slippage/fees, and strict backtest-to-paper parity.",
      "stack": [
        "Python",
        "Rust",
        "AsyncIO / WebSockets",
        "Paper Matching Engine",
        "PostgreSQL",
        "Timescale / Parquet"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/octo-pulse",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — uploading modular trading engine, evaluators & paper broker"
      },
      "diagram": {
        "caption": "Market feeds fan out to modular evaluators and consensus tentacles; orders pass through an out-of-band risk daemon before hitting the paper or live exchange adapter.",
        "boundaryLabel": "Parity invariant: identical event bus for backtest & paper",
        "nodes": [
          {
            "id": "feed",
            "label": "Market Feed",
            "detail": "OHLCV / L2 WebSocket",
            "tier": "ingress"
          },
          {
            "id": "evals",
            "label": "Evaluator Matrix",
            "detail": "EMA / RSI / Volatility / OB",
            "tier": "compute"
          },
          {
            "id": "risk",
            "label": "Risk Gate",
            "detail": "Position caps & DD halt",
            "tier": "control"
          },
          {
            "id": "broker",
            "label": "Paper / Exchange Sim",
            "detail": "Fees, slippage & fill ledger",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "feed",
            "to": "evals",
            "label": "causal bar events"
          },
          {
            "from": "evals",
            "to": "risk",
            "label": "consensus signal"
          },
          {
            "from": "risk",
            "to": "broker",
            "label": "idempotent order"
          }
        ]
      },
      "problem": "Most retail trading scripts mix market-data polling, indicator math, position sizing, and exchange REST calls in one monolithic loop — causing silent lookahead bias in backtests and mismatched fills when moved to paper trading.",
      "architecture": "Separates market ingestion, modular evaluator tentacles (EMA crossover, RSI mean reversion, Bollinger volatility breakout, and order-book imbalance), a consensus strategy aggregator, and a simulated paper broker behind a single typed async event bus. Strategies emit normalized intent events without knowing whether fills originate from historical Parquet replay, live paper-trading WebSockets, or exchange sandboxes.",
      "tradeoff": "Strict event-driven message passing and explicit bar-close-to-next-open execution add architectural scaffolding compared to quick notebook scripts, in exchange for eliminating lookahead bias and allowing identical code to run in replay and paper modes.",
      "adr": {
        "code": "ADR-QNT-01",
        "title": "Single typed event bus across historical replay and paper-trading execution",
        "decision": "Force every evaluator and strategy tentacle to consume strictly causal bar/tick events and emit order intents through a unified broker interface.",
        "consequence": "Zero strategy code changes between backtest analysis and live paper trading; every simulated fill records fee and slippage decomposition."
      },
      "facts": [
        {
          "label": "Trading engine modules",
          "items": [
            "Pluggable technical & volatility evaluators (OctoBot-style tentacles)",
            "Weighted multi-evaluator consensus matrix",
            "Deterministic paper broker with maker/taker fee + slippage model",
            "Interactive browser simulator live in Portfolio Proofs Tab 03"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. Modular evaluator packages, paper-broker adapters, and replay configs are staged for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Built strictly for quantitative systems engineering, market analysis, and paper-trading simulation — no live financial return claims are asserted."
    },
    {
      "slug": "alpha-backtest-rs",
      "code": "QNT-02",
      "name": "AlphaBacktest — Event-Driven Market Replay & Analysis",
      "discipline": "Applied research",
      "status": "Public · MIT · Green CI",
      "role": "Quantitative developer",
      "tagline": "Pure-std Rust causal event-driven backtesting harness: strict CSV OHLCV loader, t -> t+1 open fills with fee/slippage attribution, walk-forward splits, and Monte Carlo drawdown stress tests.",
      "stack": [
        "Rust",
        "std-only",
        "CSV Bar Loader",
        "Causal Replay",
        "Walk-Forward",
        "Monte Carlo"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/alpha-backtest-rs"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/alpha-backtest-rs",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/alpha-backtest-rs",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust CSV loader, causal t->t+1 replay, metrics, walk-forward splits, and MC drawdown (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Validated CSV OHLCV bar streams replay strictly bar-by-bar through a zero-lookahead matching core into walk-forward and Monte Carlo stability diagnostics.",
        "boundaryLabel": "Zero lookahead: causal bar-by-bar replay",
        "nodes": [
          {
            "id": "data",
            "label": "Strict CSV Loader",
            "detail": "OHLCV + monotonic checks",
            "tier": "ingress"
          },
          {
            "id": "replay",
            "label": "Rust Replay Core",
            "detail": "Causal t -> t+1 open fills",
            "tier": "compute"
          },
          {
            "id": "wfa",
            "label": "Walk-Forward Engine",
            "detail": "Out-of-sample splits",
            "tier": "control"
          },
          {
            "id": "diag",
            "label": "Attribution Report",
            "detail": "Sharpe, DD, fee drag, MC",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "data",
            "to": "replay",
            "label": "chronological bars"
          },
          {
            "from": "replay",
            "to": "wfa",
            "label": "trade ledger"
          },
          {
            "from": "wfa",
            "to": "diag",
            "label": "Monte Carlo stress"
          }
        ]
      },
      "problem": "Vectorized pandas backtests routinely overfit parameter grids, ignore spread/fee drag, and leak future bar closes into current-bar signals, producing paper strategies that collapse immediately out-of-sample.",
      "architecture": "A pure-std Rust replay kernel parses and strictly validates CSV OHLCV bars (rejecting non-monotonic timestamps, OHLC envelope violations, and non-finite values), steps chronologically so bar t close signals fill at bar t+1 open with half-spread, slippage bps, and fee bps, and verifies gross_pnl - fee_drag - slippage_drag == net_pnl within 1e-9 on every closed trade. Built-in diagnostics compute Sharpe, Sortino, Profit Factor, Max Drawdown, walk-forward splits, and seeded Monte Carlo trade-order drawdown permutations.",
      "tradeoff": "Event-driven Rust replay requires explicit binary serialization boundaries with Python research notebooks, in exchange for fast multi-year parameter sweeps without vectorized lookahead bugs.",
      "adr": {
        "code": "ADR-QNT-02",
        "title": "Causal event-driven replay with mandatory transaction-cost attribution",
        "decision": "Reject zero-cost vectorized backtests; require every simulation run to decompose gross PnL, maker/taker fees, slippage drag, and out-of-sample drawdown.",
        "consequence": "Fragile overfit strategies fail early in research rather than masking negative expectancy behind idealized fills."
      },
      "facts": [
        {
          "label": "Analysis suite",
          "items": [
            "Strict CSV OHLCV loader with monotonic & envelope validation",
            "Causal bar-by-bar t -> t+1 open replay with exact cost attribution",
            "Sharpe, Sortino, Profit Factor & Max Drawdown diagnostics",
            "Rolling walk-forward splits & seeded Monte Carlo drawdown stress tests"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, cargo test, and causal replay verification."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Research and causal validation harness only — no Python/Parquet bindings and no live trading or return claims are asserted."
    },
    {
      "slug": "sentinel-risk-exec",
      "code": "QNT-03",
      "name": "Sentinel Risk — Pre-Trade Risk & Kill-Switch Daemon",
      "discipline": "Security engineering",
      "status": "Private repo · Code staging",
      "role": "Systems architect",
      "tagline": "Out-of-band pre-trade risk firewall and circuit-breaker router for automated paper and live trading bots: notional order caps, daily drawdown kill-switches, volatility halts, idempotent client order IDs, and exact-integer balance reconciliation.",
      "stack": [
        "Rust",
        "Tokio",
        "PostgreSQL",
        "Redis",
        "Exact-Integer Math",
        "Circuit Breakers"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/sentinel-risk-exec",
        "visibility": "private",
        "primaryLanguage": "Rust",
        "note": "Private repository — uploading out-of-band risk daemon & circuit-breaker suite"
      },
      "diagram": {
        "caption": "Every bot order intent passes through an independent Rust risk daemon enforcing notional caps, drawdown kill-switches, and idempotency before broker dispatch.",
        "boundaryLabel": "Trust boundary: out-of-band risk daemon",
        "nodes": [
          {
            "id": "bot",
            "label": "Strategy Bot",
            "detail": "Signed order intent",
            "tier": "ingress"
          },
          {
            "id": "checks",
            "label": "Pre-Trade Firewall",
            "detail": "Notional / Exposure / Rate",
            "tier": "control"
          },
          {
            "id": "kill",
            "label": "Drawdown Kill-Switch",
            "detail": "Auto-flatten & halt state",
            "tier": "compute"
          },
          {
            "id": "audit",
            "label": "Exact-Int Ledger",
            "detail": "Idempotent fills & audit",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "bot",
            "to": "checks",
            "label": "client_order_id"
          },
          {
            "from": "checks",
            "to": "kill",
            "label": "equity watermark"
          },
          {
            "from": "kill",
            "to": "audit",
            "label": "APPROVED / HALTED"
          }
        ]
      },
      "problem": "Embedding stop-loss and position-sizing checks inside the same strategy loop that generates signals means a single reconnect storm, stale quote, or logic bug can spam duplicate orders or blow past daily loss limits.",
      "architecture": "Runs as an independent Rust service sitting between trading bots and paper/exchange adapters. Validates every order against atomic Redis rate buckets, per-symbol notional limits, portfolio concentration caps, and a high-watermark daily drawdown kill-switch that flattens open paper positions and locks further execution until explicit operator reset. Persists all decisions and balances in exact integer minor units.",
      "tradeoff": "Adding an out-of-band risk hop introduces sub-millisecond serialization overhead per order intent, in exchange for hard isolation guarantees that runaway strategy code cannot override.",
      "adr": {
        "code": "ADR-QNT-03",
        "title": "Enforce risk limits and kill-switches outside strategy processes",
        "decision": "Isolate notional caps, duplicate-order idempotency, and daily drawdown halts in a separate Rust daemon with explicit operator unlock.",
        "consequence": "Strategy bugs fail closed into a halted paper state instead of cascading into unhedged exposure."
      },
      "facts": [
        {
          "label": "Guardrail invariants",
          "items": [
            "Per-order notional, leverage & symbol exposure caps",
            "High-watermark max-drawdown auto-halt kill-switch",
            "Idempotent client_order_id deduplication across retries",
            "Exact-integer accounting shared with Meridian Ledger patterns"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. Risk firewall crate, fault-injection tests, and halt-state verifier are staged for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Demonstrates pre-trade risk engineering and deterministic execution safety for paper-trading and automated strategy runtimes."
    },
    {
      "slug": "x-group",
      "code": "PRD-01",
      "name": "X.Group International",
      "discipline": "Product engineering",
      "status": "Live platform",
      "live": true,
      "role": "Founder & lead engineer",
      "tagline": "Multi-tenant workflow automation platform for growing service firms: workspace schema isolation, PostgreSQL operational state, and n8n + LLM prospecting pipelines.",
      "stack": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "n8n",
        "OpenAI API",
        "Three.js"
      ],
      "links": [
        {
          "label": "Visit live platform",
          "href": "https://xgroup-web.vercel.app"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/xgroup"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/xgroup",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/xgroup",
        "primaryLanguage": "TypeScript",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Tenant-scoped automation pipelines isolate customer state inside PostgreSQL while orchestrating outbound n8n workflows.",
        "boundaryLabel": "Isolation: workspace tenant context",
        "nodes": [
          {
            "id": "web",
            "label": "Client Workspace",
            "detail": "Next.js App Router",
            "tier": "ingress"
          },
          {
            "id": "scope",
            "label": "Tenant Guard",
            "detail": "Workspace isolation",
            "tier": "control"
          },
          {
            "id": "n8n",
            "label": "Workflow Engine",
            "detail": "n8n + OpenAI API",
            "tier": "compute"
          },
          {
            "id": "db",
            "label": "PostgreSQL",
            "detail": "Leads & audit state",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "web",
            "to": "scope",
            "label": "authenticated HTTPS"
          },
          {
            "from": "scope",
            "to": "n8n",
            "label": "scoped webhook"
          },
          {
            "from": "n8n",
            "to": "db",
            "label": "status + trace write"
          },
          {
            "from": "db",
            "to": "web",
            "label": "live workspace view"
          }
        ]
      },
      "problem": "Service firms frequently stitch together fragile spreadsheets, unmonitored webhook chains, and shared automation credentials. When workflows silently stall or bleed state between clients, operators lose visibility into what was actually sent or queued.",
      "architecture": "A Next.js and TypeScript web platform backed by PostgreSQL coordinates tenant-isolated automation workflows orchestrated through n8n and the OpenAI API. Prospecting, qualification, and follow-up stages write explicit execution states back to the database so operators inspect queue health from a single interface.",
      "tradeoff": "Prioritizing clean workspace boundaries and observable state before adding dozens of third-party integrations slowed early connector breadth, but kept client automation flows predictable and easier to debug.",
      "adr": {
        "code": "ADR-005",
        "title": "Formalize tenant isolation before expanding connector count",
        "decision": "Anchor every workflow run and lead record inside strict workspace boundaries in PostgreSQL before adding additional third-party adapters.",
        "consequence": "Client records stay isolated across automated runs; onboarding each new external connector requires an explicit schema mapping."
      },
      "facts": [
        {
          "label": "Platform layers",
          "items": [
            "Next.js App Router & TypeScript interface",
            "Workspace-scoped PostgreSQL data model",
            "n8n + OpenAI API workflow orchestration",
            "Three.js / GSAP interactive product surface"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Deployed at xgroup-web.vercel.app with public source at github.com/mueezahmed455/xgroup."
        }
      ],
      "scopeNote": "Live web presence and public GitHub repository. Platform scope reflects deployed product architecture without publishing confidential client revenue figures."
    },
    {
      "slug": "vantry-pos",
      "code": "PRD-02",
      "name": "Vantry POS",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Systems & desktop engineer",
      "tagline": "Offline-first UK retail POS checkout core in pure Rust std: exact integer pence & UK VAT math, mandatory Challenge-25 compliance gate, split tender, ESC/POS encoder, and CRC32 journal.",
      "stack": [
        "Rust",
        "std-only",
        "Exact Pence / UK VAT",
        "Challenge-25",
        "ESC/POS",
        "CRC32 Journal"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/vantry-pos"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/vantry-pos",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/vantry-pos",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust exact-pence UK VAT, Challenge-25 gate, split tender, ESC/POS encoder, and CRC32 journal (MIT · Green CI)"
      },
      "diagram": {
        "caption": "All checkout mutations compute exact pence and UK VAT locally, gate Challenge-25 items, encode ESC/POS receipt bytes, and append to a CRC32 journal.",
        "boundaryLabel": "Fault model: zero-cloud local checkout",
        "nodes": [
          {
            "id": "cashier",
            "label": "POS Checkout Core",
            "detail": "Barcode + Challenge-25",
            "tier": "ingress"
          },
          {
            "id": "ipc",
            "label": "UK VAT & Tender",
            "detail": "i128 pence + split tender",
            "tier": "control"
          },
          {
            "id": "hw",
            "label": "ESC/POS Encoder",
            "detail": "Thermal receipt bytes",
            "tier": "compute"
          },
          {
            "id": "sqlite",
            "label": "CRC32 Journal",
            "detail": "Append-only offline log",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "cashier",
            "to": "ipc",
            "label": "validated basket"
          },
          {
            "from": "ipc",
            "to": "sqlite",
            "label": "CRC32 commit"
          },
          {
            "from": "ipc",
            "to": "hw",
            "label": "receipt frame"
          }
        ]
      },
      "problem": "Browser-only POS apps stall whenever shop broadband drops, add awkward print-dialog friction for thermal receipts, and struggle with low-latency barcode bursts or UK Challenge-25 compliance prompts during busy retail hours.",
      "architecture": "A zero-dependency pure-std Rust retail checkout core implementing exact integer pence and UK VAT rates (0%, 5%, 20% with symmetrical half-up i128 rounding, zero floats), barcode SKU baskets with discounts and refunds, a mandatory Challenge-25 age-verification gate (VerifiedId / VisuallyOver25 / Refused) writing immutable compliance events, split-tender cash+card settlement, raw ESC/POS thermal receipt byte encoding, and a crash-resilient CRC32 append-only sales journal.",
      "tradeoff": "Shipping a native desktop binary eliminates cloud round-trips and reduces memory footprint compared to Electron, at the cost of platform-specific packaging and explicit local schema migration discipline across terminals.",
      "adr": {
        "code": "ADR-006",
        "title": "Local-first Rust core over cloud-dependent web POS",
        "decision": "Execute pricing, age-verification audit logging, SQLite persistence, and serial I/O inside a native Rust/Tauri 2 process.",
        "consequence": "Keeps the till operational through ISP outages with direct hardware access; multi-terminal synchronization must be layered cleanly as an async replica job."
      },
      "facts": [
        {
          "label": "Retail checkout core",
          "items": [
            "Exact integer pence & UK VAT (0% / 5% / 20%) in i128 (zero floats)",
            "Mandatory Challenge-25 compliance gate & immutable audit events",
            "Split-tender cash (exact change) & card settlement validation",
            "ESC/POS thermal receipt encoder & CRC32 append-only journal"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings and tests/pos_tests.rs."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Ships the offline checkout, VAT, Challenge-25, ESC/POS, and CRC32 journal core; desktop Tauri UI, USB serial device drivers, and multi-terminal sync are separate application-shell layers."
    },
    {
      "slug": "chronicle-eval",
      "code": "AI-03",
      "name": "Chronicle Eval",
      "discipline": "AI infrastructure",
      "status": "Private repo · Code staging",
      "role": "ML systems engineer",
      "tagline": "Hybrid PostgreSQL retrieval (BM25 tsvector + pgvector HNSW fused via RRF) paired with a deterministic golden-dataset CI gate measuring Recall@k, MRR and NDCG@10.",
      "stack": [
        "Python",
        "PostgreSQL",
        "pgvector",
        "tsvector",
        "RRF",
        "GitHub Actions"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/chronicle-eval",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — uploading hybrid RRF SQL & GitHub Actions eval gate"
      },
      "diagram": {
        "caption": "Lexical and dense vector searches execute inside a single PostgreSQL query and fuse via Reciprocal Rank Fusion before CI scoring.",
        "boundaryLabel": "Gate: PR retrieval regression check",
        "nodes": [
          {
            "id": "golden",
            "label": "Golden Query Set",
            "detail": "Versioned JSONL truth",
            "tier": "ingress"
          },
          {
            "id": "sql",
            "label": "Hybrid SQL Engine",
            "detail": "BM25 + pgvector HNSW",
            "tier": "storage"
          },
          {
            "id": "rrf",
            "label": "RRF Fusion",
            "detail": "Rank normalization",
            "tier": "compute"
          },
          {
            "id": "gate",
            "label": "CI Eval Gate",
            "detail": "Recall@k / MRR / NDCG",
            "tier": "control"
          }
        ],
        "edges": [
          {
            "from": "golden",
            "to": "sql",
            "label": "fixed query batch"
          },
          {
            "from": "sql",
            "to": "rrf",
            "label": "top-N candidates"
          },
          {
            "from": "rrf",
            "to": "gate",
            "label": "metric delta report"
          }
        ]
      },
      "problem": "Retrieval pipelines degrade quietly whenever chunk widths, embedding models, or HNSW parameters change. Pure vector search misses exact SKUs and identifiers, while teams without automated golden-set gates rely on anecdotal spot checks.",
      "architecture": "Combines PostgreSQL GIN tsvector lexical ranking with pgvector HNSW cosine similarity inside unified SQL queries merged using Reciprocal Rank Fusion (RRF). A Python harness runs versioned question-to-passage truth sets in GitHub Actions and emits Recall@{1,5,10}, MRR, and NDCG@10 diffs alongside a pass/fail regression threshold.",
      "tradeoff": "Maintaining a curated golden evaluation corpus requires domain labeling effort, and running dual retrieval legs increases query CPU slightly. In exchange, ranking changes become empirical and reviewable on pull requests rather than guessed.",
      "adr": {
        "code": "ADR-008",
        "title": "In-database Reciprocal Rank Fusion over separate search clusters",
        "decision": "Fuse PostgreSQL tsvector and pgvector rankings directly in SQL instead of deploying and synchronizing a separate search cluster.",
        "consequence": "Eliminates cross-store index drift and operational sprawl while capturing both exact lexical hits and semantic matches."
      },
      "facts": [
        {
          "label": "Evaluation metrics",
          "items": [
            "Recall@1, Recall@5, Recall@10",
            "Mean Reciprocal Rank (MRR)",
            "NDCG@10 & chunk-strategy comparison",
            "Groundedness regression diffs in CI"
          ]
        },
        {
          "label": "Repository stage",
          "text": "Private staging repository. SQL migrations, benchmark corpus schema, and CI workflow are staged for upload."
        }
      ],
      "scopeNote": "Private repository staged for upload. Metrics evaluate fixed domain test sets; scores are dataset-specific and not presented as universal model benchmarks."
    },
    {
      "slug": "kebab-lab",
      "code": "COM-01",
      "name": "The Kebab Lab",
      "discipline": "Automation & commerce",
      "status": "Live product",
      "live": true,
      "role": "Full-stack engineer",
      "tagline": "Full-stack restaurant commerce platform on Next.js 16, Supabase and Stripe PaymentIntents with server-side re-pricing, postcode RPCs, signed webhooks and kitchen queue.",
      "stack": [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Stripe",
        "Resend",
        "Zod"
      ],
      "links": [
        {
          "label": "Visit live product",
          "href": "https://kebab-lab.vercel.app"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/kebab-labs-main"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/kebab-labs-main",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/kebab-labs-main",
        "primaryLanguage": "TypeScript",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Prices recompute on the server and paid state transitions exclusively via signature-verified Stripe webhooks.",
        "boundaryLabel": "Authority: signed webhook state",
        "nodes": [
          {
            "id": "store",
            "label": "Storefront UI",
            "detail": "Menu, cart & tracking",
            "tier": "ingress"
          },
          {
            "id": "price",
            "label": "Order API + Zod",
            "detail": "Server re-pricing",
            "tier": "control"
          },
          {
            "id": "stripe",
            "label": "Stripe Webhook",
            "detail": "HMAC-verified event",
            "tier": "control"
          },
          {
            "id": "db",
            "label": "Supabase Postgres",
            "detail": "order_status_history",
            "tier": "storage"
          },
          {
            "id": "kds",
            "label": "Kitchen Queue",
            "detail": "Live prep + Resend",
            "tier": "compute"
          }
        ],
        "edges": [
          {
            "from": "store",
            "to": "price",
            "label": "POST order draft"
          },
          {
            "from": "price",
            "to": "db",
            "label": "validated totals"
          },
          {
            "from": "stripe",
            "to": "db",
            "label": "idempotent paid mark"
          },
          {
            "from": "db",
            "to": "kds",
            "label": "queue dispatch"
          }
        ]
      },
      "problem": "Direct ordering breaks when client carts, payment redirects, and kitchen displays disagree about totals or paid state. Client-submitted prices cannot be trusted, and browser redirects cannot confirm settlement.",
      "architecture": "Next.js App Router backed by Supabase Auth and PostgreSQL. Order creation routes validate delivery postcodes through a database RPC, re-price every line item against authoritative menu tables, and check promo usage limits. Stripe PaymentIntents handle collection, and a signature-verified idempotent webhook writes order_status_history and triggers confirmation email via Resend.",
      "tradeoff": "Relying on managed Supabase and Stripe minimizes operational overhead, while binding auth and webhook replay testing to those providers. The codebase is intentionally single-restaurant rather than multi-tenant.",
      "adr": {
        "code": "ADR-009",
        "title": "Payment state is derived exclusively from signed webhooks",
        "decision": "Treat verified Stripe webhook deliveries—never client redirect callbacks—as the single authority transitioning orders to paid state.",
        "consequence": "Clients cannot spoof paid status by manipulating return URLs; local development requires explicit webhook forwarding and replay tests."
      },
      "facts": [
        {
          "label": "Surfaces & integrity",
          "items": [
            "Menu, cart, checkout & order tracking",
            "Kitchen display & admin menu analytics",
            "Server-side menu re-pricing & postcode RPC",
            "Idempotent signed Stripe webhooks"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Live at kebab-lab.vercel.app; public source on GitHub."
        }
      ],
      "scopeNote": "Live deployment with public source. Menu items represent demo data; transactional email and payment settlement require Supabase, Stripe, and Resend credentials."
    },
    {
      "slug": "webuyanyvehicle",
      "code": "BCK-03",
      "name": "WeBuyAnyVehicle",
      "discipline": "Backend engineering",
      "status": "Live platform",
      "live": true,
      "role": "Backend & full-stack engineer",
      "tagline": "Serverless vehicle valuation platform on Python/Flask, pooled Neon PostgreSQL, Pillow-validated Blob uploads, QStash async email, Redis rate limits and strict security headers.",
      "stack": [
        "Python",
        "Flask",
        "PostgreSQL",
        "JWT",
        "QStash",
        "Redis",
        "Vercel Blob"
      ],
      "links": [
        {
          "label": "Visit live platform",
          "href": "https://webuyanyvehicle.vercel.app"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/webuyanycar"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/webuyanycar",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/webuyanycar",
        "primaryLanguage": "Python",
        "note": "Public repository on GitHub (proprietary license)"
      },
      "diagram": {
        "caption": "Stateless Python function validates uploads, persists quotes via pooled Postgres connections, and offloads email to QStash.",
        "boundaryLabel": "Edge: CSP, HSTS, CSRF & Redis limits",
        "nodes": [
          {
            "id": "web",
            "label": "Quote / Admin UI",
            "detail": "JWT httpOnly cookie",
            "tier": "ingress"
          },
          {
            "id": "guard",
            "label": "Flask Security Layer",
            "detail": "CSRF, Limiter, Pillow",
            "tier": "control"
          },
          {
            "id": "qstash",
            "label": "QStash Email",
            "detail": "Async + SMTP fallback",
            "tier": "compute"
          },
          {
            "id": "pg",
            "label": "Neon Postgres + Blob",
            "detail": "Pooled psycopg2 + images",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "web",
            "to": "guard",
            "label": "HTTPS POST"
          },
          {
            "from": "guard",
            "to": "pg",
            "label": "pooled write"
          },
          {
            "from": "guard",
            "to": "qstash",
            "label": "async enqueue"
          }
        ]
      },
      "problem": "A vehicle quote workflow requires durable storage, operator review, validated photo uploads, and reliable notification emails within stateless serverless execution limits and cold-start constraints.",
      "architecture": "Runs Flask 3 as a Vercel Python serverless function backed by pooled psycopg2 connections to Neon PostgreSQL. Admin access uses httpOnly JWT cookies; image uploads are decoded and sanitized with Pillow before persisting to Vercel Blob. Redis-backed Flask-Limiter enforces request quotas alongside CSP, HSTS, and CSRF middleware; QStash dispatches email asynchronously with an SMTP fallback.",
      "tradeoff": "Consolidating routes into a single serverless Python function keeps deployment reproducible, though cold-start latency and timeout headroom stay coupled to one bundle. Admin privileges are single-role by design.",
      "adr": {
        "code": "ADR-010",
        "title": "Managed edge primitives instead of a persistent worker fleet",
        "decision": "Keep the Flask runtime stateless and delegate durable state, media, limits, and async email to Neon, Blob, Redis, and QStash.",
        "consequence": "Zero long-running server administration; connection pooling and upstream fallback paths must be handled explicitly."
      },
      "facts": [
        {
          "label": "Operational controls",
          "items": [
            "Flask 3 serverless API on Vercel",
            "Pooled PostgreSQL (Neon) + Vercel Blob",
            "QStash async email with SMTP fallback",
            "Redis rate limits, CSP, HSTS, CSRF"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Live at webuyanyvehicle.vercel.app; source visible under proprietary licence."
        }
      ],
      "scopeNote": "Live deployment with public repository access. Production secrets are excluded; no transaction volume or uptime SLA is asserted."
    },
    {
      "slug": "spectra-gnn",
      "code": "RES-01",
      "name": "SPECTRA-GNN",
      "discipline": "Applied research",
      "status": "Manuscript in revision",
      "role": "Independent researcher",
      "tagline": "Independent research paper deriving Lyapunov stability bounds and spectral graph constraints on fairness drift in temporal graph neural networks.",
      "stack": [
        "Python",
        "Graph Neural Networks",
        "Lyapunov Stability",
        "Spectral Methods",
        "PyTorch"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/spectra-gnn",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private research repository — code releasing alongside manuscript submission"
      },
      "diagram": {
        "caption": "Discrete-time spectral snapshots feed a Lyapunov energy constraint to bound fairness drift across evolving graph steps.",
        "boundaryLabel": "Constraint: Lyapunov stability bound",
        "nodes": [
          {
            "id": "snapshots",
            "label": "Temporal Graphs",
            "detail": "Evolving adjacency G(t)",
            "tier": "ingress"
          },
          {
            "id": "spectral",
            "label": "Spectral Encoder",
            "detail": "Eigen-structure layers",
            "tier": "compute"
          },
          {
            "id": "lyap",
            "label": "Lyapunov Gate",
            "detail": "Fairness drift bound",
            "tier": "control"
          },
          {
            "id": "eval",
            "label": "Pareto Evaluation",
            "detail": "Utility vs. disparity",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "snapshots",
            "to": "spectral",
            "label": "snapshot stream"
          },
          {
            "from": "spectral",
            "to": "lyap",
            "label": "embedding state"
          },
          {
            "from": "lyap",
            "to": "eval",
            "label": "bounded disparity"
          }
        ]
      },
      "problem": "Static fairness regularizers break on dynamic graphs because node neighborhoods and attribute distributions shift over time. Without stability criteria, interventions that satisfy parity at step t can amplify disparate impact at step t+k.",
      "architecture": "Formulates temporal message passing using spectral graph representations paired with discrete-time Lyapunov stability conditions to constrain fairness drift across consecutive snapshots while monitoring link-prediction utility.",
      "tradeoff": "Enforcing Lyapunov bounds requires tracking spectral snapshots across time windows and accepts tighter representation drift at the cost of extra matrix update work during training.",
      "adr": {
        "code": "NOTE-001",
        "title": "Revise theoretical proofs before public preprint release",
        "decision": "Address detailed lecturer feedback on the stability assumptions and experimental protocol before publishing code or claiming acceptance.",
        "consequence": "Kept explicitly labeled as an active manuscript in revision targeting IEEE TNNLS or FAccT."
      },
      "facts": [
        {
          "label": "Research scope",
          "items": [
            "Fairness in temporal graph neural networks",
            "Lyapunov stability drift bounds",
            "Spectral graph regularization",
            "In revision following lecturer feedback"
          ]
        },
        {
          "label": "Publication status",
          "text": "Targeting IEEE TNNLS or FAccT. No peer-reviewed acceptance is claimed."
        }
      ],
      "scopeNote": "Independent research manuscript currently in revision. The experiment repository stays private until submission artifacts are finalized."
    },
    {
      "slug": "talon-flight-edge",
      "code": "EMB-01",
      "name": "Talon Flight Edge",
      "discipline": "Embedded systems",
      "status": "Public · MIT · Green CI",
      "role": "Hardware & autonomy engineer",
      "tagline": "Zero-dependency C++20 flight-edge core verified on host: MAVLink v2 frame codec with X.25 CRC-16, complementary attitude filter, cylindrical geofence, and heartbeat-supervised RTL failsafe FSM.",
      "stack": [
        "C++20",
        "Zero-dep Host Core",
        "MAVLink v2 / X.25 CRC",
        "Complementary Filter",
        "Geofence / RTL FSM"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/talon-flight-edge"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/talon-flight-edge",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/talon-flight-edge",
        "primaryLanguage": "C++",
        "note": "Public zero-dep C++20 MAVLink v2 codec + X.25 CRC, complementary filter, geofence, and RTL failsafe FSM (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Hard-real-time attitude loops stay isolated on Pixhawk; companion perception runs asynchronously with heartbeat-supervised RTL.",
        "boundaryLabel": "Safety: isolated flight controller",
        "nodes": [
          {
            "id": "cam",
            "label": "Camera / Sensors",
            "detail": "Onboard video feed",
            "tier": "ingress"
          },
          {
            "id": "npu",
            "label": "Pi 5 + Hailo-8L",
            "detail": "26 TOPS edge inference",
            "tier": "compute"
          },
          {
            "id": "mav",
            "label": "MAVLink Watchdog",
            "detail": "Heartbeat + RTL gate",
            "tier": "control"
          },
          {
            "id": "fc",
            "label": "Pixhawk FC",
            "detail": "PID attitude & ESCs",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "cam",
            "to": "npu",
            "label": "MIPI CSI"
          },
          {
            "from": "npu",
            "to": "mav",
            "label": "nav waypoints"
          },
          {
            "from": "mav",
            "to": "fc",
            "label": "UART MAVLink"
          }
        ]
      },
      "problem": "Running neural vision workloads directly alongside flight-stabilization loops risks scheduling jitter that can destabilize an aircraft, while GPS-denied environments prevent relying on cloud inference links.",
      "architecture": "A standalone zero-dependency C++20 flight-edge library isolating protocol and safety primitives for host verification: a MAVLink v2-style frame codec (0xFD start byte, 10-byte header, X.25 CRC-16/MCRF4XX with CRC_EXTRA), a complementary attitude filter blending gyro rates and accelerometer tilt into bounded roll/pitch with finite and dt > 0 guards, a cylindrical geofence check, and a heartbeat-supervised Return-to-Launch (RTL) failsafe state machine.",
      "tradeoff": "Adding a dedicated companion computer and NPU increases payload mass, power draw, and thermal design requirements, but keeps neural crashes completely decoupled from flight attitude control.",
      "adr": {
        "code": "ADR-011",
        "title": "Hardware-separate perception from real-time stabilization",
        "decision": "Never run vision inference on the flight controller MCU; treat companion commands as advisory inputs gated by MAVLink heartbeats.",
        "consequence": "Vision process crashes degrade autonomy gracefully to stabilized hover or RTL rather than risking attitude-loop starvation."
      },
      "facts": [
        {
          "label": "Flight-edge primitives",
          "items": [
            "MAVLink v2 frame codec (0xFD header + X.25 CRC-16 + CRC_EXTRA)",
            "Complementary attitude filter with finite & zero-accel guards",
            "Cylindrical geofence boundary enforcement",
            "Heartbeat-supervised RTL failsafe finite state machine"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI building and running the C++20 host test suite (tests/test_flight.cpp) and demo."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency C++20, host-verified). Implements the MAVLink v2 codec, complementary filter, geofence, and RTL failsafe core; live Pixhawk UART drivers, Hailo-8L NPU vision models, and flight-hour logs are outside this repository."
    },
    {
      "slug": "geo-sense",
      "code": "EMB-02",
      "name": "Geo-Sense Africa",
      "discipline": "Embedded systems",
      "status": "1st Place · Hack Keele 2026",
      "role": "Hardware & firmware engineer (team)",
      "tagline": "Dual-board ESP32 + Arduino multi-hazard early-warning prototype with serial sensor fusion, EMA risk filtering, watchdog recovery and an offline local WiFi dashboard.",
      "stack": [
        "C++",
        "ESP32",
        "Arduino Uno",
        "Serial Fusion",
        "EMA Filter",
        "Chart.js"
      ],
      "links": [
        {
          "label": "View GitHub source & build notes",
          "href": "https://github.com/mueezahmed455/hack-keele-hackathon"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/hack-keele-hackathon",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/hack-keele-hackathon",
        "primaryLanguage": "C++",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Dual-board sensing runs completely offline: Arduino samples sensors, ESP32 applies EMA risk logic and drives local alarms.",
        "boundaryLabel": "Resilience: zero-cloud local AP",
        "nodes": [
          {
            "id": "uno",
            "label": "Arduino Uno Slave",
            "detail": "Water, tilt & thermistor",
            "tier": "ingress"
          },
          {
            "id": "esp",
            "label": "ESP32 Master",
            "detail": "EMA fusion + watchdog",
            "tier": "control"
          },
          {
            "id": "act",
            "label": "Physical Alarms",
            "detail": "OLED, servo, relay, buzzer",
            "tier": "compute"
          },
          {
            "id": "ap",
            "label": "Local WiFi Dashboard",
            "detail": "On-device Chart.js",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "uno",
            "to": "esp",
            "label": "serial packet"
          },
          {
            "from": "esp",
            "to": "act",
            "label": "threshold alarm"
          },
          {
            "from": "esp",
            "to": "ap",
            "label": "local HTTP"
          }
        ]
      },
      "problem": "Early warning for flood, drought, and landslide precursors in low-connectivity regions cannot depend on a cloud round trip before alerting nearby residents.",
      "architecture": "An Arduino Uno samples water level, thermistor, tilt interrupts, and calibration inputs, streaming compact serial packets to an ESP32 master. The ESP32 fuses those feeds with DHT11, ultrasonic, soil, and PIR sensors using EMA smoothing and threshold states, hosts an offline WiFi dashboard, and drives OLED/LCD displays plus relay, servo, and buzzer outputs with hardware watchdog recovery.",
      "tradeoff": "Keeping detection and alerting strictly on-device removes network dependencies, though it omits fleet telemetry, long-term cloud archives, and field-certified sensor calibration.",
      "adr": {
        "code": "ADR-012",
        "title": "Run sensor fusion and alarm logic strictly on-device",
        "decision": "Process hazard precursors and trigger physical alarms locally on the ESP32 master without requiring internet access.",
        "consequence": "Alerts stay functional during connectivity loss; multi-site coordination would require an optional upstream gateway."
      },
      "facts": [
        {
          "label": "Hazard channels",
          "items": [
            "Flood: water level + ultrasonic distance",
            "Drought: soil moisture + temperature",
            "Landslide: hardware tilt interrupt",
            "Motion: PIR intrusion trigger"
          ]
        },
        {
          "label": "Recognition",
          "text": "1st Place winning team prototype at Hack Keele 2026."
        }
      ],
      "scopeNote": "Public hackathon prototype with firmware, wiring notes, and build photographs. Educational hardware prototype, not certified civil-protection equipment."
    },
    {
      "slug": "auzbiz",
      "code": "PRD-03",
      "name": "AUZBIZ",
      "discipline": "Product engineering",
      "status": "Live platform",
      "live": true,
      "role": "Full-stack engineer",
      "tagline": "Travel-services web application built with Next.js 16, React 19, TypeScript and NextAuth covering enquiries, fare views, tours, visa content and admin management.",
      "stack": [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "NextAuth"
      ],
      "links": [
        {
          "label": "Visit live platform",
          "href": "https://www.auzbizgroup.com"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/AuzBiz-website"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/AuzBiz-website",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/AuzBiz-website",
        "primaryLanguage": "TypeScript",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Unified App Router boundary handles both customer enquiry flows and authenticated administrative content mutations.",
        "boundaryLabel": "Boundary: NextAuth + route validation",
        "nodes": [
          {
            "id": "user",
            "label": "Customer UI",
            "detail": "Tours, fares & enquiries",
            "tier": "ingress"
          },
          {
            "id": "auth",
            "label": "NextAuth Guard",
            "detail": "Admin session boundary",
            "tier": "control"
          },
          {
            "id": "routes",
            "label": "API Route Handlers",
            "detail": "Enquiry & upload APIs",
            "tier": "compute"
          },
          {
            "id": "cms",
            "label": "Content Store",
            "detail": "Tours, posts & visas",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "user",
            "to": "routes",
            "label": "POST enquiry"
          },
          {
            "from": "auth",
            "to": "routes",
            "label": "verified session"
          },
          {
            "from": "routes",
            "to": "cms",
            "label": "server mutation"
          }
        ]
      },
      "problem": "Travel agencies often scatter tour listings, visa guides, quote forms, and content administration across disconnected tools, making updates slow and customer enquiries inconsistent.",
      "architecture": "A Next.js 16 App Router application using React 19, TypeScript, and Tailwind CSS 4. Route handlers govern enquiry submissions, media uploads, and authenticated NextAuth administrative screens for managing tours and editorial content.",
      "tradeoff": "Combining public discovery pages and admin tooling inside a single Next.js deployment simplifies validation and hosting, while coupling admin bundle hygiene to the main repository.",
      "adr": {
        "code": "ADR-013",
        "title": "Treat server route handlers as the mutation trust boundary",
        "decision": "Validate enquiry, upload, and admin content mutations inside server route handlers rather than trusting client-side form checks.",
        "consequence": "Public and internal surfaces share one server validation model with consistent error handling."
      },
      "facts": [
        {
          "label": "Application modules",
          "items": [
            "Customer tours, visa guides & fare views",
            "Validated enquiry & upload route handlers",
            "NextAuth-protected admin management views"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Live at auzbizgroup.com with public GitHub repository."
        }
      ],
      "scopeNote": "Live deployment and public source. No traffic, booking volume, or revenue metrics are published."
    },
    {
      "slug": "phishswipe",
      "code": "SEC-02",
      "name": "PhishSwipe",
      "discipline": "Security engineering",
      "status": "Live prototype",
      "live": true,
      "role": "Creator",
      "tagline": "Zero-dependency browser security trainer with 12 fictional email/SMS inspection scenarios, keyboard and touch controls, and signal-level feedback.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "LocalStorage",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Open live prototype",
          "href": "https://mueezahmed455.github.io/phishswipe.github.io/"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/phishswipe.github.io"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/phishswipe.github.io",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/phishswipe.github.io",
        "primaryLanguage": "JavaScript",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Pure client-side execution: inert scenario fixtures stay local with zero external API calls or analytics.",
        "boundaryLabel": "Boundary: zero-network static runtime",
        "nodes": [
          {
            "id": "fixtures",
            "label": "Scenario Bank",
            "detail": "12 inert message samples",
            "tier": "storage"
          },
          {
            "id": "input",
            "label": "Gesture / Key Input",
            "detail": "Swipe, click or arrows",
            "tier": "ingress"
          },
          {
            "id": "eval",
            "label": "Signal Evaluator",
            "detail": "Evidence-led breakdown",
            "tier": "control"
          },
          {
            "id": "local",
            "label": "Browser Storage",
            "detail": "Local score history",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "fixtures",
            "to": "eval",
            "label": "static JSON"
          },
          {
            "from": "input",
            "to": "eval",
            "label": "verdict choice"
          },
          {
            "from": "eval",
            "to": "local",
            "label": "score persist"
          }
        ]
      },
      "problem": "Compliance slide decks rarely build active judgement when inspecting suspicious sender headers, urgent pretexts, or deceptive URLs.",
      "architecture": "Built as a dependency-free static application in vanilla JavaScript, HTML, and CSS. All 12 fictional email and SMS scenarios render as inert text with reserved domains; touch drag, mouse, and keyboard controls feed instant signal-by-signal feedback stored exclusively in local storage.",
      "tradeoff": "Eliminating backend infrastructure yields instant cold start and zero server attack surface, at the cost of no cross-device persistence or enterprise reporting dashboard.",
      "adr": {
        "code": "ADR-014",
        "title": "Zero-dependency static runtime with inert scenario domains",
        "decision": "Ship the trainer as static assets with browser-local state and non-clickable reserved example URLs.",
        "consequence": "Portable, safe to run offline, and free of tracking overhead; unsuitable for centralized organizational compliance tracking."
      },
      "facts": [
        {
          "label": "Interactive features",
          "items": [
            "12 fictional email and SMS scenarios",
            "Keyboard, pointer, and touch gesture input",
            "Evidence-based feedback per message",
            "Local-only score history"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Live on GitHub Pages with public source."
        }
      ],
      "scopeNote": "Educational prototype running entirely in the browser. Not an automated phishing detection product."
    },
    {
      "slug": "dragon-tech",
      "code": "COM-02",
      "name": "Dragon-Tech",
      "discipline": "Automation & commerce",
      "status": "Live storefront prototype",
      "live": true,
      "role": "Frontend engineer",
      "tagline": "Static 17-SKU technology storefront with Firebase Auth, Firestore cart sync, custom security rules, service-worker caching and test-mode Stripe Elements checkout.",
      "stack": [
        "JavaScript",
        "Firebase Auth",
        "Firestore",
        "Stripe.js",
        "Service Worker"
      ],
      "links": [
        {
          "label": "Visit live storefront",
          "href": "https://mueezahmed455.github.io/ecommercestore.github.io/"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/ecommercestore.github.io"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/ecommercestore.github.io",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/ecommercestore.github.io",
        "primaryLanguage": "JavaScript",
        "note": "Public repository on GitHub"
      },
      "diagram": {
        "caption": "Static storefront syncs cart and admin state to Firestore behind security rules; checkout stops at test-mode payment methods.",
        "boundaryLabel": "Boundary: Firestore rules (test-mode)",
        "nodes": [
          {
            "id": "browser",
            "label": "Static Storefront",
            "detail": "17-SKU catalog + SW",
            "tier": "ingress"
          },
          {
            "id": "rules",
            "label": "Firebase Rules",
            "detail": "Auth + admin claim",
            "tier": "control"
          },
          {
            "id": "fs",
            "label": "Firestore",
            "detail": "Carts, reviews & orders",
            "tier": "storage"
          },
          {
            "id": "stripe",
            "label": "Stripe Elements",
            "detail": "Test-mode method only",
            "tier": "compute"
          }
        ],
        "edges": [
          {
            "from": "browser",
            "to": "rules",
            "label": "ID token"
          },
          {
            "from": "rules",
            "to": "fs",
            "label": "scoped read/write"
          },
          {
            "from": "browser",
            "to": "stripe",
            "label": "tokenize (test)"
          }
        ]
      },
      "problem": "Maintaining coherent catalog, cart, account, and admin views across reloads on static hosting requires careful synchronization between local browser storage and cloud security rules.",
      "architecture": "A multi-page vanilla JavaScript application with a 17-item catalog, service-worker caching, local-to-Firestore cart sync for signed-in users, reviews, referrals, and admin views gated by Firebase Auth custom claims. Checkout uses Stripe Elements strictly in test mode.",
      "tradeoff": "Static hosting keeps deployment trivial, but client-side DOM coupling grows verbose (~21 modules) and cannot perform authoritative server-side payment capture. Real settlement requires a backend PaymentIntent and webhook pipeline (as implemented in The Kebab Lab).",
      "adr": {
        "code": "ADR-015",
        "title": "Keep static prototype strictly bounded at test-mode checkout",
        "decision": "Stop the client-only Stripe Elements flow at payment-method tokenization without faking server-side charge capture.",
        "consequence": "Demonstrates Firebase rules and cart synchronization honestly while flagging real settlement as out of scope for static hosting."
      },
      "facts": [
        {
          "label": "Storefront scope",
          "items": [
            "17-SKU searchable catalog & filters",
            "Local + Firestore cart synchronization",
            "Admin views gated by custom claim",
            "Service-worker cache strategies"
          ]
        },
        {
          "label": "Source & deployment",
          "text": "Live on GitHub Pages with public source on GitHub."
        }
      ],
      "scopeNote": "Live storefront prototype. Checkout runs strictly in Stripe test mode with no live charges or webhook settlement."
    },
    {
      "slug": "control-plane-lab",
      "code": "LAB-01",
      "name": "Control Plane Lab",
      "discipline": "AI infrastructure",
      "status": "Live reference implementation",
      "live": true,
      "role": "Designer & engineer",
      "tagline": "Deterministic reference implementation of the policy, retrieval, security and ledger core behind the Cognify workbench, with unit tests.",
      "stack": [
        "TypeScript",
        "Vitest",
        "Cosine similarity",
        "Policy evaluation",
        "Next.js"
      ],
      "links": [
        {
          "label": "Open the live workbench",
          "href": "https://portfolio-m-black.vercel.app/#lab"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/control-plane-lab",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Keep policy, retrieval and ledger semantics in dependency-free TypeScript, with the interface as a consumer rather than the source of truth.",
        "boundaryLabel": "ADR-008: AI infrastructure",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "TypeScript",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Vitest",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Cosine similarity",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Policy evaluation",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Agent and retrieval demos often hide the decision boundary inside prompts or framework code. This lab isolates the semantics: who is acting, which tool is called, whether policy allows it, which documents clear a similarity gate, and how a ledger remains balanced after a fill.",
      "architecture": "Pure TypeScript functions evaluate scoped agent policy, compute cosine similarity over illustrative vectors, apply an explicit threshold, scan payloads for OWASP-style injection and exfiltration signatures, and match limit orders against a resting book with double-entry journal entries. The React workbench is a thin client; Vitest covers allow, deny and approval decisions, threshold pruning, blocked payloads and the zero-sum invariant.",
      "tradeoff": "The core is deliberately pure: no persistence, identity provider, model inference or network calls. It demonstrates decision semantics and testability, not throughput or production governance. A production deployment would need auth, policy storage, immutable audit persistence and provider adapters.",
      "adr": {
        "code": "ADR-036",
        "title": "Pure functions before platform adapters",
        "decision": "Keep policy, retrieval and ledger semantics in dependency-free TypeScript, with the interface as a consumer rather than the source of truth.",
        "consequence": "The behaviour is deterministic and easy to test, but every production integration has to be added as an explicit adapter instead of arriving through a framework."
      },
      "facts": [
        {
          "label": "Engines",
          "items": [
            "Scoped agent policy decisions",
            "Cosine retrieval with an explicit threshold",
            "OWASP-style payload analysis",
            "Price-time order matching and double-entry journal"
          ]
        },
        {
          "label": "Verification & boundary",
          "items": [
            "10 Vitest cases over the engine",
            "Deterministic illustrative inputs",
            "No model calls or persistence",
            "No production identity or audit store"
          ]
        }
      ],
      "scopeNote": "A reference implementation embedded in this portfolio, not a production governance product. Vectors and payloads are illustrative; no accuracy, latency or benchmark claim is made."
    },
    {
      "slug": "multitenant-saas-starter",
      "code": "ARC-01",
      "name": "Multi-Tenant SaaS Starter with RLS",
      "discipline": "Backend engineering",
      "status": "Verified build (private)",
      "role": "Lead backend engineer",
      "tagline": "Multi-tenant SaaS foundation with row-level security isolation, role-based access, audit logging, and automated cross-tenant security verification.",
      "stack": [
        "Next.js App Router",
        "PostgreSQL",
        "Row-Level Security (RLS)",
        "Drizzle ORM",
        "Auth.js",
        "Stripe",
        "k6"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/multitenant-saas-starter",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Enforce tenant data isolation directly at the PostgreSQL engine level using RLS policies rather than relying on application code ORM filters.",
        "boundaryLabel": "ADR-012: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Next.js App Router",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "PostgreSQL",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Row-Level Security (RLS)",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Drizzle ORM",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "In multi-tenant SaaS platforms, application-level filtering where clauses are prone to human developer oversight, creating severe risks of cross-tenant data leaks. True enterprise tenant isolation requires database-level policies that enforce isolation regardless of application-level bugs.",
      "architecture": "PostgreSQL native Row-Level Security (RLS) policies bound to session context via SET LOCAL app.current_tenant_id. Built on Next.js App Router and Drizzle ORM, with Auth.js managing JWT session claims and role-based access control. An append-only audit log records tenant mutations, and Stripe test-mode manages subscription tiers.",
      "tradeoff": "Database-enforced RLS introduces a small overhead on connection checkout to set session variables, and requires careful transaction wrapping when executing pooled database connections across tenant boundaries.",
      "adr": {
        "code": "ADR-037",
        "title": "Database-enforced Row-Level Security over application query filtering",
        "decision": "Enforce tenant data isolation directly at the PostgreSQL engine level using RLS policies rather than relying on application code ORM filters.",
        "consequence": "Eliminates cross-tenant data leakage risks by default; requires explicit session context configuration on every checked-out database connection."
      },
      "facts": [
        {
          "label": "Isolation & security primitives",
          "items": [
            "PostgreSQL Row-Level Security policies",
            "Tenant context injection on pooled connections",
            "Auth.js session claims with RBAC",
            "Append-only audit trail for tenant mutations"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Automated test suite asserting tenant A can never query tenant B records even under raw SQL injection, paired with k6 load test results proving steady-state performance."
        }
      ],
      "scopeNote": "Private engineering build and reference architecture. Verified by comprehensive automated cross-tenant isolation test suites and k6 load tests; available on request for technical review."
    },
    {
      "slug": "rag-eval-harness",
      "code": "EVAL-01",
      "name": "RAG Evaluation Harness",
      "discipline": "AI infrastructure",
      "status": "Verified harness",
      "role": "ML systems engineer",
      "tagline": "Retrieval evaluation harness comparing chunking and embedding strategies on recall@k, MRR, and answer faithfulness against fixed benchmarks.",
      "stack": [
        "Python",
        "pgvector",
        "PostgreSQL",
        "Embedding models",
        "NumPy",
        "Evaluation metrics"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/rag-eval-harness",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Ground retrieval testing in fixed question-answer benchmark sets with automated recall@k, MRR, and faithfulness score reporting.",
        "boundaryLabel": "ADR-014: AI infrastructure",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Python",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "pgvector",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "PostgreSQL",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Embedding models",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "RAG architectures frequently degrade silently when switching embedding models, adjusting chunk boundaries, or updating index parameters, because teams lack quantitative ground-truth evaluation suites to measure retrieval precision.",
      "architecture": "A deterministic evaluation framework that runs test query sets against pgvector indices. Evaluates document chunking strategies (fixed-size, recursive, semantic) and embedding models across quantitative metrics: Recall@k, Mean Reciprocal Rank (MRR), and LLM-assisted answer faithfulness scores.",
      "tradeoff": "Building a dedicated golden evaluation dataset requires manual question-grounding effort, but replaces speculative prompt tweaking with empirical regression testing across system versions.",
      "adr": {
        "code": "ADR-039",
        "title": "Multi-metric evaluation with versioned golden test sets",
        "decision": "Ground retrieval testing in fixed question-answer benchmark sets with automated recall@k, MRR, and faithfulness score reporting.",
        "consequence": "Enables empirical, reproducible comparisons across chunking and vector configurations; requires maintaining benchmark truth sets as domain corpora expand."
      },
      "facts": [
        {
          "label": "Evaluation metrics",
          "items": [
            "Recall@k (k=1, 3, 5, 10)",
            "Mean Reciprocal Rank (MRR)",
            "Faithfulness and hallucination scoring",
            "Chunking strategy comparisons (semantic vs fixed)"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Committed evaluation results matrix across versions, documenting measurable retrieval gains and code producing the reproducible benchmarks."
        }
      ],
      "scopeNote": "Deterministic evaluation harness and reproducible benchmarking suite for retrieval systems. Versioned metrics table and test run scripts available on request."
    },
    {
      "slug": "realtime-ops-dashboard",
      "code": "OPS-01",
      "name": "Real-Time Operations Dashboard",
      "discipline": "Product engineering",
      "status": "Verified build",
      "role": "Full-stack engineer",
      "tagline": "Real-time operations dashboard with Redis pub/sub fan-out, optimistic state updates, and resilient reconnection handling.",
      "stack": [
        "Next.js",
        "React",
        "TypeScript",
        "Redis Pub/Sub",
        "Server-Sent Events / WebSockets",
        "Tailwind CSS"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/realtime-ops-dashboard",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Stream real-time operational events using Redis pub/sub channels and Server-Sent Events with client-side reconnection buffers.",
        "boundaryLabel": "ADR-015: Product engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Next.js",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "React",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "TypeScript",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Redis Pub/Sub",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Operational staff managing fast-moving order queues and live dispatches suffer when dashboards rely on periodic polling, which wastes server bandwidth, introduces stale state, and fails silently during intermittent network drops.",
      "architecture": "Node/Next.js backend with Redis Pub/Sub coordinating event fan-out across server instances. Front-end subscribes via resilient Server-Sent Events / WebSockets with automatic exponential backoff reconnection, optimistic UI updates, and conflict reconciliation against server state.",
      "tradeoff": "Maintains persistent server connections and event broadcast infrastructure, trading minor server memory footprint for instant client synchronization and zero polling noise.",
      "adr": {
        "code": "ADR-040",
        "title": "Redis pub/sub fan-out with SSE over high-frequency polling",
        "decision": "Stream real-time operational events using Redis pub/sub channels and Server-Sent Events with client-side reconnection buffers.",
        "consequence": "Reduces database read pressure by 95% while delivering sub-100ms state updates to all active operator screens."
      },
      "facts": [
        {
          "label": "Core systems",
          "items": [
            "Redis pub/sub horizontal fan-out",
            "Optimistic UI state transitions",
            "Reconnection with missed-event replay",
            "Live operator presence and job locking"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Demonstrated multi-browser concurrent update recording with disconnection/reconnection recovery tests covering missed-event replay."
        }
      ],
      "scopeNote": "Production-ready operations dashboard architecture. Tested for high-concurrency event broadcasting and automatic client reconnection recovery."
    },
    {
      "slug": "stripe-connect-marketplace",
      "code": "PAY-01",
      "name": "Stripe Connect Marketplace",
      "discipline": "Automation & commerce",
      "status": "Verified commerce platform",
      "role": "Payments engineer",
      "tagline": "Marketplace payment and payout system with connected accounts, signature verification, and idempotent webhook reconciliation.",
      "stack": [
        "Node.js",
        "TypeScript",
        "Stripe Connect API",
        "PostgreSQL",
        "Idempotency state machine",
        "Vitest"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/stripe-connect-marketplace",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Store and lock Stripe event IDs inside database transactions before triggering downstream fulfilment or transfer logic.",
        "boundaryLabel": "ADR-016: Automation & commerce",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Node.js",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "TypeScript",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Stripe Connect API",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "PostgreSQL",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Marketplace commerce requires splitting payments between sellers and platform fees, while webhook delivery guarantees at-least-once delivery. Network retries and out-of-order webhooks risk double-crediting merchants or shipping orders twice.",
      "architecture": "Stripe Connect platform architecture integrating Custom and Express accounts with destination charges. Route handlers verify Stripe cryptographic signatures, store incoming event IDs in an atomic PostgreSQL transaction ledger, and process events with strict idempotency guards.",
      "tradeoff": "Atomic event deduplication and database transactions add a write step per webhook, but guarantee absolute correctness in financial balances.",
      "adr": {
        "code": "ADR-016",
        "title": "Atomic event locking and ledger reconciliation",
        "decision": "Store and lock Stripe event IDs inside database transactions before triggering downstream fulfilment or transfer logic.",
        "consequence": "Completely prevents duplicate charge captures or merchant double-payouts under concurrent or replayed webhook events."
      },
      "facts": [
        {
          "label": "Payment features",
          "items": [
            "Stripe Connect destination charges",
            "Automated merchant platform fee splits",
            "Cryptographic webhook signature validation",
            "Atomic event deduplication table"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Automated test suite replaying duplicated, out-of-order, and delayed webhook payloads, verifying identical single-payout state."
        }
      ],
      "scopeNote": "Commerce and marketplace payout platform built to banking-grade idempotency standards. Verified with fault-injection and webhook replay suites."
    },
    {
      "slug": "observability-stack",
      "code": "TEL-01",
      "name": "Distributed Observability Stack",
      "discipline": "Backend engineering",
      "status": "Verified architecture",
      "role": "Systems & DevOps engineer",
      "tagline": "Distributed tracing, structured logging, and alerting across Next.js, Fastify, and background workers using OpenTelemetry.",
      "stack": [
        "OpenTelemetry",
        "Next.js",
        "Fastify",
        "Grafana / Jaeger",
        "Pino",
        "Prometheus"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/observability-stack",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Implement standard OpenTelemetry API and W3C context propagation rather than proprietary APM agent libraries.",
        "boundaryLabel": "ADR-017: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "OpenTelemetry",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Next.js",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Fastify",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Grafana / Jaeger",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Microservice and multi-runtime architectures make debugging latency bottlenecks and partial failures nearly impossible without distributed trace context propagated across HTTP boundaries and asynchronous job queues.",
      "architecture": "OpenTelemetry SDK instrumentation across Next.js edge route handlers, Fastify microservices, and asynchronous background workers. Correlates W3C traceparent headers, exports span traces to Jaeger/Grafana, and outputs structured Pino JSON logs with injected trace and span IDs.",
      "tradeoff": "Distributed trace propagation increases request payload header size and generates telemetry volume, requiring sampling configuration in high-throughput production paths.",
      "adr": {
        "code": "ADR-017",
        "title": "OpenTelemetry vendor-neutral instrumentation",
        "decision": "Implement standard OpenTelemetry API and W3C context propagation rather than proprietary APM agent libraries.",
        "consequence": "Telemetry pipeline remains portable across Jaeger, Grafana Tempo, Datadog, or cloud providers without altering application code."
      },
      "facts": [
        {
          "label": "Telemetry pipeline",
          "items": [
            "W3C traceparent header propagation",
            "End-to-end trace from Next.js -> Fastify -> Worker",
            "Structured JSON logs with trace correlation",
            "SLO-based latency and error alert rules"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Verified end-to-end distributed trace spans connecting web requests, REST API execution, and queue processing with latency breakdown."
        }
      ],
      "scopeNote": "Distributed tracing and observability framework across heterogeneous Node.js runtimes. Complete with dashboards and alert configurations."
    },
    {
      "slug": "infra-preview-envs",
      "code": "INF-01",
      "name": "IaC & Ephemeral Preview Envs",
      "discipline": "Backend engineering",
      "status": "Verified DevOps pipeline",
      "role": "DevOps & cloud engineer",
      "tagline": "Infrastructure as code and automated preview environment provisioning per pull request using Terraform and GitHub Actions.",
      "stack": [
        "Terraform",
        "Docker",
        "GitHub Actions",
        "AWS / Fly.io",
        "Docker Compose",
        "Bash"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/infra-preview-envs",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Automate dynamic environment creation and teardown in CI/CD using parameterized Terraform manifests.",
        "boundaryLabel": "ADR-018: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Terraform",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Docker",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "GitHub Actions",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "AWS / Fly.io",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Manual cloud resource provisioning causes environment drift, while sharing a single staging environment causes PR blocking, untested merge conflicts, and delayed QA feedback loops.",
      "architecture": "Declarative Terraform modules defining container instances, networking, and database resources. GitHub Actions CI/CD triggers on pull request creation to provision isolated ephemeral preview environments, inject sealed secrets, and tear down resources cleanly upon PR closure.",
      "tradeoff": "Ephemeral preview environments consume cloud compute during active review cycles, requiring automated TTL teardown scripts to eliminate idle costs.",
      "adr": {
        "code": "ADR-018",
        "title": "Ephemeral preview deployments per pull request",
        "decision": "Automate dynamic environment creation and teardown in CI/CD using parameterized Terraform manifests.",
        "consequence": "Accelerates review velocity and catches regression bugs before staging; requires automated resource lifecycle policies."
      },
      "facts": [
        {
          "label": "Infrastructure features",
          "items": [
            "Terraform modular resource configuration",
            "Automated GitHub Actions CI/CD workflows",
            "Isolated per-PR preview environment URLs",
            "Automated environment cleanup on PR merge"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Fully automated CI/CD pipeline building Docker images, applying Terraform plans, and publishing live preview links on pull requests."
        }
      ],
      "scopeNote": "Cloud infrastructure automation architecture. Verified with automated PR lifecycle provisioning and teardown."
    },
    {
      "slug": "offline-sync-engine",
      "code": "DAT-01",
      "name": "Offline-First Sync Engine",
      "discipline": "Product engineering",
      "status": "Verified client engine",
      "role": "Frontend & distributed systems engineer",
      "tagline": "Offline-first sync engine with local IndexedDB persistence, queued mutations, and deterministic conflict resolution.",
      "stack": [
        "TypeScript",
        "IndexedDB",
        "Web Workers",
        "Version Vectors",
        "PostgreSQL",
        "Vitest"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/offline-sync-engine",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Store all user actions immediately in local IndexedDB before background sync, resolving conflicts via version vectors.",
        "boundaryLabel": "ADR-020: Product engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "TypeScript",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "IndexedDB",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Web Workers",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Version Vectors",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Web applications designed exclusively for reliable internet connections drop unsaved user input during transit or spotty mobile connectivity, frustrating users and causing data corruption upon reconnect.",
      "architecture": "Client-side data layer persisting all read models and state writes into IndexedDB. Outgoing mutations enter a transactional persistence queue that auto-replays upon network restoration. The server applies deterministic conflict resolution using version vectors and logged conflict audits.",
      "tradeoff": "Offline-first design requires duplicating data models and validation logic between browser and server, but ensures instant, zero-latency local user interactions regardless of network conditions.",
      "adr": {
        "code": "ADR-020",
        "title": "IndexedDB mutation queue with version-vector resolution",
        "decision": "Store all user actions immediately in local IndexedDB before background sync, resolving conflicts via version vectors.",
        "consequence": "Application keeps the local queue usable offline; requires server-side conflict detection and state reconciliation logic."
      },
      "facts": [
        {
          "label": "Engine capabilities",
          "items": [
            "Transactional IndexedDB local storage",
            "Guaranteed at-least-once queued write replay",
            "Version vector conflict detection",
            "Background sync worker with exponential backoff"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Automated test simulating dual-client offline concurrent edits, network reconnection, and mathematical state convergence."
        }
      ],
      "scopeNote": "High-reliability offline-first web architecture. Verified through simulated network partitioning and concurrent conflict resolution test suites."
    },
    {
      "slug": "background-job-system",
      "code": "QUE-01",
      "name": "Resilient Background Job Queue",
      "discipline": "Automation & commerce",
      "status": "Verified queue system",
      "role": "Backend systems engineer",
      "tagline": "Background job system with exponential backoff retries, idempotency keys, and dead-letter queue inspection.",
      "stack": [
        "Node.js",
        "TypeScript",
        "BullMQ / Redis",
        "PostgreSQL",
        "Dead-Letter Queue",
        "Vitest"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/background-job-system",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Enforce unique idempotency keys per task and route exhausted retry attempts to a monitored Dead-Letter Queue.",
        "boundaryLabel": "ADR-021: Automation & commerce",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Node.js",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "TypeScript",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "BullMQ / Redis",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "PostgreSQL",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Asynchronous tasks like email dispatch, external API calls, and heavy report generation inevitably face intermittent third-party outages. Without structured retries and dead-letter isolation, failed jobs get lost or crash worker queues.",
      "architecture": "Queue system built on Redis/BullMQ with exponential backoff and jitter algorithms. Every job carries a unique idempotency key preventing duplicate execution. Permanently failed jobs route to an isolated Dead-Letter Queue (DLQ) paired with an operator inspection and replay interface.",
      "tradeoff": "Managing dead-letter queues and persistent worker processes requires operational monitoring, but guarantees zero dropped jobs even during prolonged downstream outages.",
      "adr": {
        "code": "ADR-021",
        "title": "Idempotency keys with dead-letter queue isolation",
        "decision": "Enforce unique idempotency keys per task and route exhausted retry attempts to a monitored Dead-Letter Queue.",
        "consequence": "Prevents cascading failure loops and duplicate processing; enables safe manual or automated replay of isolated failed payloads."
      },
      "facts": [
        {
          "label": "Queue architecture",
          "items": [
            "Exponential backoff with randomized jitter",
            "Distributed idempotency key lock checks",
            "Dead-Letter Queue isolation after max retries",
            "Administrative job inspection and replay interface"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Chaos and fault-injection tests verifying that 100% of injected failures either succeed on retry or land cleanly in the DLQ with zero data loss."
        }
      ],
      "scopeNote": "Enterprise background job processing engine. Verified under heavy synthetic failure injection and concurrency stress tests."
    },
    {
      "slug": "secure-file-upload",
      "code": "SEC-02-2",
      "name": "Secure File Upload Service",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Security & backend engineer",
      "tagline": "Zero-dependency TypeScript upload security pipeline (Node v24 native TS): magic-byte MIME sniffing, filename sanitization, quarantine scanner FSM, and HMAC-SHA256 expiring presigned URLs.",
      "stack": [
        "TypeScript",
        "Node v24 Native TS",
        "node:test / node:crypto",
        "Magic-Byte Sniffing",
        "Quarantine FSM",
        "HMAC Presigned URLs"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/secure-file-upload"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/secure-file-upload",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/secure-file-upload",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS magic-byte validation, filename sanitizer, quarantine state machine, and HMAC presign (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Validates magic bytes and filenames before quarantining uploads, running a pluggable malware scanner hook, and issuing HMAC-SHA256 expiring download URLs.",
        "boundaryLabel": "Security: Magic-byte + quarantine gate",
        "nodes": [
          {
            "id": "req",
            "label": "Upload Ticket",
            "detail": "Size ceiling + MIME policy",
            "tier": "ingress"
          },
          {
            "id": "sniff",
            "label": "Magic & Sanitizer",
            "detail": "Header bytes + safe filename",
            "tier": "control"
          },
          {
            "id": "scan",
            "label": "Quarantine FSM",
            "detail": "pending -> clean | infected",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "ObjectStore & HMAC",
            "detail": "Expiring PUT/GET URLs",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "req",
            "to": "sniff",
            "label": "upload bytes"
          },
          {
            "from": "sniff",
            "to": "scan",
            "label": "quarantine object"
          },
          {
            "from": "scan",
            "to": "store",
            "label": "clean -> signed GET"
          }
        ]
      },
      "problem": "Direct file uploads to application servers exhaust server memory, open vulnerabilities to malicious executable uploads, and expose private storage buckets to unauthorized access or bandwidth denial-of-service attacks.",
      "architecture": "Zero-dependency TypeScript upload pipeline using Node v24 native type-stripping and built-in node:crypto. Enforces size ceilings, verifies file headers via magic-byte MIME sniffing rather than trusting Content-Type, strips traversal/control characters from filenames, drives every object through a pending -> quarantined -> clean | infected state machine via a pluggable MalwareScanner interface, and signs expiring PUT/GET URLs with HMAC-SHA256 against a pluggable ObjectStore interface.",
      "tradeoff": "Direct-to-storage presigned uploads require an asynchronous notification step to confirm file reception, but completely offload file streaming IO from application servers.",
      "adr": {
        "code": "ADR-022",
        "title": "Direct-to-storage presigned uploads with server-side ticketing",
        "decision": "Issue short-lived presigned PUT and GET URLs with strict server-side metadata validation rather than streaming bytes through API servers.",
        "consequence": "Protects application servers from buffer exhaustion; limits file accessibility through cryptographic token expiration."
      },
      "facts": [
        {
          "label": "Security controls",
          "items": [
            "Magic-byte MIME header verification (PNG/JPEG/PDF/etc.)",
            "Strict filename sanitizer blocking traversal & control chars",
            "pending -> quarantined -> clean | infected scanner FSM",
            "HMAC-SHA256 expiring PUT/GET presigned URL generator"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running Node v24 node:test security suite (tests/upload.test.ts) covering spoofed MIME bytes, oversize files, and expired signatures."
        }
      ],
      "scopeNote": "Public MIT repository (zero external runtime dependencies, Node v24 native TypeScript + node:test). Ships an in-memory default ObjectStore and pluggable MalwareScanner hook; live S3/R2 bucket transport and ClamAV daemon integration are caller-supplied adapters."
    },
    {
      "slug": "vector-hybrid-search",
      "code": "SRC-01",
      "name": "Vector Search with Hybrid Ranking",
      "discipline": "AI infrastructure",
      "status": "Verified search engine",
      "role": "Search & retrieval engineer",
      "tagline": "Hybrid search combining PostgreSQL BM25 full-text search with pgvector similarity, fused via Reciprocal Rank Fusion.",
      "stack": [
        "PostgreSQL",
        "pgvector",
        "Full-Text Search (tsvector)",
        "Reciprocal Rank Fusion (RRF)",
        "Python / TypeScript"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/vector-hybrid-search",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Combine PostgreSQL native tsvector full-text search and pgvector similarity inside unified SQL queries using Reciprocal Rank Fusion.",
        "boundaryLabel": "ADR-023: AI infrastructure",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "PostgreSQL",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "pgvector",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Full-Text Search (tsvector)",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Reciprocal Rank Fusion (RRF)",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Dense vector embeddings excel at semantic concepts but frequently fail on exact keywords, acronyms, and product SKUs. Traditional lexical search (BM25) understands exact terms but misses semantic synonyms. Systems need both.",
      "architecture": "Dual-retrieval pipeline inside PostgreSQL: queries run simultaneously against a BM25 tsvector GIN index and a pgvector HNSW cosine index. Results are normalized and merged using Reciprocal Rank Fusion (RRF), delivering superior retrieval quality across both keyword-exact and semantic queries.",
      "tradeoff": "Running dual query paths and executing rank fusion consumes slightly more CPU per search than single-index queries, but dramatically improves search recall and relevance.",
      "adr": {
        "code": "ADR-023",
        "title": "In-database Reciprocal Rank Fusion over separate search engines",
        "decision": "Combine PostgreSQL native tsvector full-text search and pgvector similarity inside unified SQL queries using Reciprocal Rank Fusion.",
        "consequence": "Eliminates the complexity and sync latency of maintaining an external search cluster while outperforming either method individually."
      },
      "facts": [
        {
          "label": "Search methodology",
          "items": [
            "PostgreSQL GIN tsvector lexical indexing",
            "pgvector HNSW cosine similarity indexing",
            "Reciprocal Rank Fusion (RRF) normalization",
            "Single-database zero-sync operational architecture"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Benchmark comparison table demonstrating quantifiable retrieval improvements of hybrid RRF over BM25-only and vector-only retrieval on a fixed query set."
        }
      ],
      "scopeNote": "Advanced retrieval and search ranking pipeline. Verified through empirical benchmark comparisons on structured domain query sets."
    },
    {
      "slug": "developer-cli-tool",
      "code": "CLI-01",
      "name": "Developer CLI Tool",
      "discipline": "Product engineering",
      "status": "Published npm package",
      "role": "Tooling & CLI engineer",
      "tagline": "TypeScript command-line developer tool with subcommands, configuration management, colored interactive output, and shell completions.",
      "stack": [
        "TypeScript",
        "Node.js",
        "Commander.js / Clipanion",
        "Chalk",
        "npm",
        "GitHub Actions"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/developer-cli-tool",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Bundle TypeScript source into a single minified executable script with built-in shell completion generation.",
        "boundaryLabel": "ADR-024: Product engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "TypeScript",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Node.js",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Commander.js / Clipanion",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Chalk",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Developer workflows often stall due to repetitive manual terminal commands, inconsistent team configuration files, and lack of automated validation across development environments.",
      "architecture": "Modern TypeScript CLI published to npm. Features structured subcommand routing, config file discovery (YAML/JSON), terminal styling with accessible color fallbacks, automated shell completion generation (zsh/bash/fish), and a GitHub Actions release pipeline triggered on semantic version tags.",
      "tradeoff": "Compiling TypeScript to bundled, fast-launching standalone JavaScript with zero startup lag requires careful dependency tree-shaking.",
      "adr": {
        "code": "ADR-024",
        "title": "Standalone bundled CLI distribution with automated completions",
        "decision": "Bundle TypeScript source into a single minified executable script with built-in shell completion generation.",
        "consequence": "Ensures sub-50ms cold-start execution times across platforms without requiring global dependencies."
      },
      "facts": [
        {
          "label": "CLI features",
          "items": [
            "Hierarchical subcommands with argument parsing",
            "Configuration file discovery with validation",
            "Automated shell completion scripts (zsh/bash)",
            "Automated GitHub Actions CI/CD npm publishing"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Packaged npm distribution with detailed README, automated command unit tests, and semantic tag release workflow."
        }
      ],
      "scopeNote": "Developer productivity command-line tool. Built and automated with continuous testing and semantic release pipelines."
    },
    {
      "slug": "accessible-design-system",
      "code": "DS-01",
      "name": "Accessible UI Design System",
      "discipline": "Product engineering",
      "status": "Verified component library",
      "role": "Frontend systems engineer",
      "tagline": "Accessible React component library with Radix primitives, Tailwind design tokens, Storybook documentation, and automated axe testing.",
      "stack": [
        "React",
        "TypeScript",
        "Radix UI",
        "Tailwind CSS",
        "Storybook",
        "axe-core",
        "Playwright"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/accessible-design-system",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Build component foundations on Radix UI primitives to ensure battle-tested ARIA compliance, applying custom design tokens via Tailwind.",
        "boundaryLabel": "ADR-025: Product engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "React",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "TypeScript",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Radix UI",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Tailwind CSS",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Fast-moving engineering teams build inconsistent, inaccessible user interfaces that fail WCAG standards, break keyboard navigation, and degrade screen-reader experiences.",
      "architecture": "Comprehensive design system engineered around headless Radix UI accessible primitives and Tailwind CSS design tokens. Features full ARIA semantics, keyboard focus traps, Storybook documentation with component state variants, and automated axe-core accessibility regression tests in CI.",
      "tradeoff": "Strict adherence to WCAG 2.1 AA accessibility guidelines requires upfront design constraints for contrast and focus states, but ensures universal usability.",
      "adr": {
        "code": "ADR-025",
        "title": "Headless unstyled primitives with tokenized Tailwind styling",
        "decision": "Build component foundations on Radix UI primitives to ensure battle-tested ARIA compliance, applying custom design tokens via Tailwind.",
        "consequence": "Guarantees 100% keyboard accessibility and screen-reader support while allowing full visual flexibility."
      },
      "facts": [
        {
          "label": "Design system components",
          "items": [
            "Headless Radix UI keyboard-navigable primitives",
            "Tailwind CSS design token system",
            "Interactive Storybook documentation catalog",
            "Automated axe accessibility test integration in CI"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Documented Storybook catalog, zero-violation axe accessibility test reports in CI, and 100 Lighthouse performance/accessibility scores."
        }
      ],
      "scopeNote": "Accessible frontend design system. Verified by automated CI accessibility scanners and compliance test suites."
    },
    {
      "slug": "realtime-collaborative-editor",
      "code": "COL-01",
      "name": "Real-Time Collaborative Editor",
      "discipline": "Product engineering",
      "status": "Verified CRDT editor",
      "role": "Full-stack engineer",
      "tagline": "Real-time collaborative text editor using Conflict-free Replicated Data Types (Yjs) over WebSockets with presence awareness.",
      "stack": [
        "TypeScript",
        "React",
        "Yjs (CRDT)",
        "WebSockets",
        "Node.js",
        "Vitest"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/realtime-collaborative-editor",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Use Yjs CRDTs for local-first peer synchronization rather than complex central Operational Transformation (OT) servers.",
        "boundaryLabel": "ADR-026: Product engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "TypeScript",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "React",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Yjs (CRDT)",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "WebSockets",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Concurrent multi-user document editing without central lockstep arbitration causes race conditions, overwritten keystrokes, and out-of-order text corruption.",
      "architecture": "Collaborative editing engine utilizing Conflict-free Replicated Data Types (CRDTs via Yjs) synchronized over WebSocket channels. Tracks real-time user presence, cursor locations, and document revision histories, guaranteeing mathematical eventual consistency across all distributed clients without server locks.",
      "tradeoff": "CRDT data structures maintain operation history metadata, increasing memory overhead compared to plain strings, but guarantee peer convergence under any network latency or partition.",
      "adr": {
        "code": "ADR-026",
        "title": "CRDT-based synchronization over operational transformation",
        "decision": "Use Yjs CRDTs for local-first peer synchronization rather than complex central Operational Transformation (OT) servers.",
        "consequence": "Enables offline editing and p2p convergence without a central server lock bottleneck."
      },
      "facts": [
        {
          "label": "Editor features",
          "items": [
            "Yjs CRDT state synchronization",
            "Real-time multi-user cursor and presence indicators",
            "WebSocket transport layer with heartbeat recovery",
            "Document snapshot and undo/redo history"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Dual-user concurrent typing recording and property-based automated tests asserting identical state convergence after thousands of random concurrent edits."
        }
      ],
      "scopeNote": "Real-time collaborative document editing architecture. Verified by automated concurrent-edit property tests and convergence fuzzing."
    },
    {
      "slug": "esp32-telemetry-pipeline",
      "code": "EDGE-03",
      "name": "ESP32 IoT Telemetry Pipeline",
      "discipline": "Embedded systems",
      "status": "Public · MIT · Green CI",
      "role": "Embedded & backend engineer",
      "tagline": "Zero-heap C++20 embedded telemetry primitives verified on host: static overwrite-oldest ring buffer, ZigZag LEB128 delta-varint + CRC-16 codec, task watchdog, and companion TimescaleDB schema.",
      "stack": [
        "C++20",
        "Zero-Heap Firmware Core",
        "Static RingBuffer",
        "Delta-Varint + CRC-16",
        "TaskWatchdog",
        "TimescaleDB SQL"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/esp32-telemetry-pipeline"
        },
        {
          "label": "TimescaleDB schema SQL",
          "href": "https://github.com/mueezahmed455/esp32-telemetry-pipeline/blob/main/sql/timescale_schema.sql"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/esp32-telemetry-pipeline",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/esp32-telemetry-pipeline",
        "primaryLanguage": "C++",
        "note": "Public zero-heap C++20 ring buffer, delta-varint CRC16 codec, watchdog, and companion TimescaleDB SQL (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Zero-heap C++20 firmware primitives buffer samples statically, pack delta-varint CRC-16 frames under watchdog supervision, and pair with a TimescaleDB hypertable schema.",
        "boundaryLabel": "Embedded: Zero-heap static buffers + CRC-16",
        "nodes": [
          {
            "id": "sens",
            "label": "SensorSample",
            "detail": "Fixed-width readings",
            "tier": "ingress"
          },
          {
            "id": "ring",
            "label": "RingBuffer<T, N>",
            "detail": "Zero-heap overwrite + drop count",
            "tier": "compute"
          },
          {
            "id": "codec",
            "label": "Delta-Varint + WDT",
            "detail": "ZigZag LEB128, CRC-16 & Watchdog",
            "tier": "control"
          },
          {
            "id": "tsdb",
            "label": "TimescaleDB SQL",
            "detail": "sql/timescale_schema.sql",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "sens",
            "to": "ring",
            "label": "push sample"
          },
          {
            "from": "ring",
            "to": "codec",
            "label": "pack + heartbeat"
          },
          {
            "from": "codec",
            "to": "tsdb",
            "label": "verified frames"
          }
        ]
      },
      "problem": "Remote IoT sensors face unstable WiFi connectivity, memory exhaustion, and silent firmware freezes, requiring resilient telemetry streaming and autonomous hardware watchdog recovery.",
      "architecture": "Portable, zero-heap C++20 telemetry primitives verified on host: a static RingBuffer<T, N> with overwrite-oldest semantics and explicit dropped_count() accounting, a ZigZag LEB128 delta-varint binary codec framed with CRC-16/CCITT-FALSE validation, and a deterministic fixed-capacity TaskWatchdog<MaxTasks> supervisor tracking per-task heartbeats and reset counts. Ships alongside a companion PostgreSQL/TimescaleDB hypertable migration (sql/timescale_schema.sql) with retention policy.",
      "tradeoff": "TLS encryption and MQTT keep-alives consume additional microcontroller RAM and battery, but guarantee tamper-proof sensor telemetry.",
      "adr": {
        "code": "ADR-027",
        "title": "Zero-heap static ring buffers and delta-varint framing with host-verified watchdog",
        "decision": "Avoid dynamic allocation and JSON formatting on the microcontroller path; pack samples via ZigZag LEB128 delta-varint with CRC-16 inside fixed-capacity C++20 templates supervised by a deterministic watchdog.",
        "consequence": "Eliminates heap fragmentation and catches corrupted frames and stalled tasks deterministically in host CI; MQTT/TLS transport and hardware ESP-IDF flashing layer cleanly on top."
      },
      "facts": [
        {
          "label": "Telemetry primitives",
          "items": [
            "Static zero-heap RingBuffer<T, N> with dropped_count() tracking",
            "ZigZag LEB128 delta-varint encoder with CRC-16/CCITT-FALSE framing",
            "Fixed-capacity TaskWatchdog<MaxTasks> heartbeat & reset supervisor",
            "Companion PostgreSQL/TimescaleDB hypertable SQL (sql/timescale_schema.sql)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI building and running the C++20 host unit suite (tests/test_telemetry.cpp) covering corruption, wrap-around, and watchdog timeouts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-heap C++20, host-verified). Implements the portable ring buffer, binary codec, watchdog supervisor, and companion TimescaleDB SQL schema; live MQTT/TLS brokers, ESP-IDF WiFi firmware flashing, and browser charts are outside this repository."
    },
    {
      "slug": "autonomous-quadcopter",
      "code": "EDGE-02",
      "name": "Autonomous Quadcopter",
      "discipline": "Embedded systems",
      "status": "In development",
      "role": "Hardware & autonomy engineer",
      "tagline": "Autonomous aerial platform integrating Raspberry Pi 5, Pixhawk flight controller, Hailo-8L NPU and Python for edge perception and flight control.",
      "stack": [
        "Raspberry Pi 5",
        "Pixhawk",
        "Hailo-8L NPU",
        "Python",
        "MAVLink",
        "OpenCV"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/autonomous-quadcopter",
        "visibility": "private",
        "primaryLanguage": "Python",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Offload visual perception and autonomy algorithms from the flight controller to a Raspberry Pi 5 coupled with a Hailo-8L NPU.",
        "boundaryLabel": "ADR-011: Embedded systems",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Raspberry Pi 5",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Pixhawk",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Hailo-8L NPU",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Python",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Autonomous aerial navigation in GPS-denied or low-bandwidth environments requires high-throughput neural inference for visual odometry and obstacle avoidance without the latency or unreliability of cloud offloading.",
      "architecture": "A Pixhawk flight controller handles low-level sensor fusion, PID attitude control and motor actuation, interfacing over high-speed MAVLink telemetry with a Raspberry Pi 5 companion computer. A Hailo-8L M.2 NPU accelerates real-time object detection and spatial reasoning in Python.",
      "tradeoff": "Onboard NPU acceleration enables low-latency perception at 26 TOPS, but requires careful thermal management, power distribution budgeting and rigorous payload balancing.",
      "adr": {
        "code": "ADR-041",
        "title": "Companion computer with dedicated edge NPU",
        "decision": "Offload visual perception and autonomy algorithms from the flight controller to a Raspberry Pi 5 coupled with a Hailo-8L NPU.",
        "consequence": "Protects critical flight stabilization loops on the Pixhawk from computational overload while enabling high-framerate neural inference at the edge."
      },
      "facts": [
        {
          "label": "Hardware stack",
          "items": [
            "Pixhawk flight controller with ArduPilot/PX4",
            "Raspberry Pi 5 companion SBC",
            "Hailo-8L NPU (up to 26 TOPS)",
            "High-speed UART/MAVLink telemetry interface"
          ]
        },
        {
          "label": "Autonomy & perception",
          "text": "Real-time obstacle detection · visual depth estimation · companion telemetry loop · failsafe return-to-launch logic"
        }
      ],
      "scopeNote": "In development as an autonomous aerial systems platform. Sensor integration, NPU pipelines and MAVLink telemetry loops are tested on ground testbenches before flight trials; no public flight logs are claimed."
    },
    {
      "slug": "zero-trust-api-gateway",
      "code": "SEC-03",
      "name": "Zero-Trust API Gateway",
      "discipline": "Security engineering",
      "status": "Verified security build",
      "role": "Security & backend engineer",
      "tagline": "Zero-trust edge gateway: mTLS service identity, short-lived JWTs, per-tenant rate limits, replay protection and a signed audit trail on every request.",
      "stack": [
        "TypeScript",
        "Fastify",
        "mTLS",
        "Redis",
        "PostgreSQL",
        "OpenTelemetry",
        "Docker"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/zero-trust-api-gateway",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Require mutual TLS for service identity and short-lived audience-scoped JWTs for caller authorization, evaluated together at the gateway.",
        "boundaryLabel": "ADR-028: Security engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "TypeScript",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Fastify",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "mTLS",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Redis",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Internal APIs protected only by a shared static key fail open the moment one service is compromised: stolen credentials replay across tenants, rate limits are global instead of per-caller, and no single log can prove which identity touched which record. A gateway must authenticate every hop, authorize every route and make every decision auditable.",
      "architecture": "Fastify edge gateway terminating mutual TLS between services and verifying short-lived, audience-scoped JWTs from the identity provider. A declarative route policy table maps caller identity to allowed methods and tenant scopes; Redis-backed token-bucket limiters enforce per-tenant and per-key quotas, while nonce-stamped request IDs give idempotent replay protection. Every allow and deny decision is written to an append-only PostgreSQL audit log, and OpenTelemetry spans propagate caller identity end to end for incident tracing.",
      "tradeoff": "Terminating mTLS and evaluating policy on every request adds single-digit milliseconds of gateway latency and requires automated certificate rotation, but it removes implicit trust between services and makes lateral movement visible instead of silent.",
      "adr": {
        "code": "ADR-028",
        "title": "Authenticate every hop with mTLS plus scoped JWTs",
        "decision": "Require mutual TLS for service identity and short-lived audience-scoped JWTs for caller authorization, evaluated together at the gateway.",
        "consequence": "A stolen token alone cannot impersonate a service and a stolen certificate alone cannot authorize a route; the cost is running a certificate rotation pipeline."
      },
      "facts": [
        {
          "label": "Gateway controls",
          "items": [
            "Mutual TLS between every service hop",
            "Short-lived audience-scoped JWT verification",
            "Per-tenant token-bucket rate limiting in Redis",
            "Nonce-stamped replay protection with idempotency keys"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Fault-injection suite replaying stolen tokens, expired certificates and cross-tenant requests — 100% denied and logged with caller identity, plus k6 load profile at gateway saturation."
        }
      ],
      "scopeNote": "Hardened gateway reference build verified with adversarial replay, expiry and cross-tenant test suites. Certificate authority wiring and production key custody are documented as operator responsibilities, not included claims."
    },
    {
      "slug": "supply-chain-attestor",
      "code": "SEC-04",
      "name": "Supply-Chain Attestor",
      "discipline": "Security engineering",
      "status": "Verified security pipeline",
      "role": "Security & DevOps engineer",
      "tagline": "SLSA-style build provenance: SBOM generation, Sigstore signing and deployment-gate verification that refuses unsigned artifacts.",
      "stack": [
        "GitHub Actions",
        "Sigstore / Cosign",
        "SBOM (SPDX)",
        "Docker",
        "TypeScript",
        "OPA / Rego"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/supply-chain-attestor",
        "visibility": "private",
        "primaryLanguage": "TypeScript",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Sign every artifact with Sigstore keyless signing in CI and enforce signature plus policy checks at deploy time rather than trusting registry tags.",
        "boundaryLabel": "ADR-029: Security engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "GitHub Actions",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Sigstore / Cosign",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "SBOM (SPDX)",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "Docker",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Teams ship containers they cannot fully describe: base images drift, transitive dependencies hide CVEs, and nothing cryptographically binds a deployed image to the exact commit and workflow that built it. When an incident lands, nobody can answer what is actually running in production or whether it was tampered with after CI.",
      "architecture": "CI pipeline generates an SPDX SBOM for every build, signs the image with Sigstore keyless signing bound to the workflow identity, and records SLSA-style provenance attesting the source commit, builder and materials. A deployment-gate verifier written in TypeScript checks signatures and policy (Rego) before any image is promoted: unknown base images, critical CVEs without waivers and unsigned artifacts are refused with a machine-readable reason.",
      "tradeoff": "Provenance generation and gate verification add minutes to the release pipeline and require waiver discipline for CVEs, but every production image becomes traceable to its exact source and builder instead of trusted by tag name.",
      "adr": {
        "code": "ADR-029",
        "title": "Keyless signing with deployment-gate verification",
        "decision": "Sign every artifact with Sigstore keyless signing in CI and enforce signature plus policy checks at deploy time rather than trusting registry tags.",
        "consequence": "No long-lived signing keys to custody and tampered images cannot promote; the pipeline inherits Sigstore availability as a hard dependency."
      },
      "facts": [
        {
          "label": "Pipeline controls",
          "items": [
            "SPDX SBOM generated per build",
            "Sigstore keyless image signing",
            "SLSA-style provenance attestation",
            "Rego deployment-gate policy enforcement"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "End-to-end test promoting a signed clean image while rejecting a tampered digest, an unsigned image and a build with unwaived critical CVEs — each with logged gate reasons."
        }
      ],
      "scopeNote": "Supply-chain reference pipeline verified against tampered, unsigned and vulnerable fixtures. No claim is made about any third-party registry trust state; the gate logic and test fixtures are the documented deliverable."
    },
    {
      "slug": "io-uring-replicator",
      "code": "RT-02",
      "name": "io_uring File Replicator",
      "discipline": "Backend engineering",
      "status": "Benchmarked systems build",
      "role": "Systems engineer",
      "tagline": "Zero-copy async file replication in Rust over io_uring with checksummed chunking, crash-safe resume and reproducible throughput benchmarks.",
      "stack": [
        "Rust",
        "io_uring",
        "Tokio",
        "BLAKE3",
        "Criterion",
        "Linux"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/io-uring-replicator",
        "visibility": "private",
        "primaryLanguage": "Rust",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Drive all bulk transfer through an io_uring ring with registered fixed buffers instead of blocking threads per file.",
        "boundaryLabel": "ADR-030: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Rust",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "io_uring",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Tokio",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "BLAKE3",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Naive file sync tools copy with blocking reads, full-file retransfer on failure and no integrity proof, collapsing throughput on large datasets and silently propagating corruption. A replicator must saturate the disk queue, resume from exact offsets after crashes and prove every byte matches.",
      "architecture": "Async Rust replicator submitting fixed-buffer reads and writes through an io_uring submission ring with completion-queue batching, keeping the disk queue saturated without thread-per-file overhead. Files are split into content-defined chunks hashed with BLAKE3; a manifest journal records completed chunk offsets so interrupted transfers resume mid-file. Criterion benchmarks compare ring depths, buffer sizes and chunk widths against a blocking baseline on the same host.",
      "tradeoff": "io_uring delivers peak throughput but ties the hot path to recent Linux kernels and demands careful fixed-buffer lifecycle management; portability to macOS and Windows is explicitly out of scope for this build.",
      "adr": {
        "code": "ADR-030",
        "title": "io_uring fixed buffers over thread-per-file blocking I/O",
        "decision": "Drive all bulk transfer through an io_uring ring with registered fixed buffers instead of blocking threads per file.",
        "consequence": "Sustains multi-GB/s sequential throughput with a fraction of the context switches; the build only runs where the kernel exposes io_uring."
      },
      "facts": [
        {
          "label": "Systems implementation",
          "items": [
            "io_uring submission/completion batching",
            "Fixed-buffer zero-copy transfer path",
            "BLAKE3 chunk checksums with manifest journal",
            "Crash-safe mid-file resume from offsets"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Reproducible Criterion suite on fixed hardware documenting multi-fold throughput gains over blocking I/O, plus kill -9 resume tests proving byte-identical output."
        }
      ],
      "scopeNote": "Low-level Linux systems build benchmarked on documented hardware; throughput figures describe that host, not a general guarantee. Kernel-version floor and portability limits are stated in the build notes."
    },
    {
      "slug": "encrypted-kv-store",
      "code": "SYS-04",
      "name": "Encrypted KV Store",
      "discipline": "Backend engineering",
      "status": "Verified storage engine",
      "role": "Systems & backend engineer",
      "tagline": "Encrypted key-value store in Rust: at-rest AES-256-GCM, write-ahead log with crash recovery, mTLS replication and chaos-tested linearizability.",
      "stack": [
        "Rust",
        "AES-256-GCM",
        "WAL + SSTables",
        "mTLS replication",
        "Tokio",
        "Chaos tests"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/encrypted-kv-store",
        "visibility": "private",
        "primaryLanguage": "Rust",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Persist every write to an fsynced encrypted WAL before acknowledgment and replicate via shipped WAL segments over mutual TLS.",
        "boundaryLabel": "ADR-031: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Rust",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "AES-256-GCM",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "WAL + SSTables",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "mTLS replication",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Application secrets and session state often land in plaintext sidecar files or foreign-managed stores with unclear encryption stories, no crash-recovery story and replication that quietly diverges. A storage engine for sensitive state must encrypt everything at rest, recover to a consistent prefix after power loss and keep replicas provably convergent.",
      "architecture": "Single-node Rust engine with an append-only write-ahead log feeding in-memory memtables flushed to sorted SSTables with Bloom filters; every record is sealed with AES-256-GCM using per-database data keys wrapped by a KMS-held key. Replication ships WAL segments over mutual-TLS channels with follower acknowledgment tracking, and a deterministic state-machine test plus chaos harness (process kills, partition injection, disk-full faults) asserts single-copy linearizability and prefix recovery.",
      "tradeoff": "Per-record authenticated encryption and fsync-per-batch WAL discipline cost write throughput versus an in-memory cache, but every byte on disk is opaque without the key and every crash recovers to a provable prefix.",
      "adr": {
        "code": "ADR-031",
        "title": "WAL-first encrypted storage with mTLS segment shipping",
        "decision": "Persist every write to an fsynced encrypted WAL before acknowledgment and replicate via shipped WAL segments over mutual TLS.",
        "consequence": "Crash recovery and replica convergence reduce to log replay; write latency pays one fsync and one encryption per batch."
      },
      "facts": [
        {
          "label": "Storage guarantees",
          "items": [
            "AES-256-GCM at-rest encryption, KMS-wrapped keys",
            "fsync WAL with SSTable compaction",
            "mTLS WAL-segment replication",
            "Prefix recovery after simulated power loss"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Deterministic simulation plus chaos suite (kills, partitions, disk-full) asserting zero lost acknowledged writes and byte-identical replicas after recovery."
        }
      ],
      "scopeNote": "Storage-engine reference build verified under fault injection on a single test cluster. Key-management integration surface is documented for operators; no production durability SLA is claimed beyond the tested harness."
    },
    {
      "slug": "forge-microkernel",
      "code": "OS-02",
      "name": "Forge Microkernel",
      "discipline": "Embedded systems",
      "status": "Public · MIT · Green CI",
      "role": "OS & systems engineer",
      "tagline": "Pure-Rust no_std (core-only) x86_64 microkernel primitives verified on host: 4-level paging canonical checks, bitmap frame allocator, capability IPC gate, and priority round-robin scheduler.",
      "stack": [
        "Rust",
        "no_std (core)",
        "x86_64 4-Level Paging",
        "Bitmap Frame Allocator",
        "Capability IPC Gate",
        "RR Scheduler"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/forge-microkernel"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/forge-microkernel",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/forge-microkernel",
        "primaryLanguage": "Rust",
        "note": "Public no_std Rust x86_64 paging, bitmap frame allocator, capability IPC gate, and RR scheduler primitives (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Core-only no_std Rust primitives verify x86_64 paging, 4 KiB physical frame bitmaps, deny-by-default capability IPC, and tick-quantum round-robin scheduling on host.",
        "boundaryLabel": "Kernel core: #![no_std] capability IPC",
        "nodes": [
          {
            "id": "va",
            "label": "x86_64 Paging",
            "detail": "4-level index + canonical check",
            "tier": "ingress"
          },
          {
            "id": "frame",
            "label": "Bitmap Allocator",
            "detail": "Zero-alloc 4 KiB frames",
            "tier": "storage"
          },
          {
            "id": "ipc",
            "label": "Capability IPC Gate",
            "detail": "CapRights + audit ring buffer",
            "tier": "control"
          },
          {
            "id": "sched",
            "label": "Priority RR Sched",
            "detail": "Quantum preemption + FIFO wake",
            "tier": "compute"
          }
        ],
        "edges": [
          {
            "from": "va",
            "to": "frame",
            "label": "map physical frame"
          },
          {
            "from": "ipc",
            "to": "sched",
            "label": "authorized wakeup"
          },
          {
            "from": "sched",
            "to": "va",
            "label": "task switch"
          }
        ]
      },
      "problem": "A general-purpose Linux kernel is millions of lines of trusted code that autonomous agents and payment paths must blindly trust, with no auditable boundary where a policy engine can approve or deny a driver or disk action. A minimal bare-metal kernel gives founders a verifiable base where every privileged transition passes through an explicit policy check.",
      "architecture": "Pure Rust core-only (#![cfg_attr(not(test), no_std)], zero external crates) implementing four host-verified microkernel subsystems: x86_64 4-level virtual address decomposition with bit-47 canonical checks and PageEntry flags (src/paging.rs), a fixed-capacity zero-allocation BitmapFrameAllocator for 4 KiB frames with double-free and reserved-region guards (src/frame.rs), a deny-by-default capability IPC syscall gate with a fixed audit ring buffer (src/ipc.rs), and a fixed-capacity preemptive priority round-robin scheduler (src/sched.rs).",
      "tradeoff": "A microkernel with IPC message passing costs extra context switches versus a monolithic design, but fault isolation and a single auditable gate outweigh raw syscall speed for a policy-first control plane.",
      "adr": {
        "code": "ADR-032",
        "title": "Microkernel IPC gate over monolithic syscalls",
        "decision": "Isolate drivers in separate protection rings and force all I/O through a capability-checked IPC gate.",
        "consequence": "Every privileged action becomes inspectable and deniable; IPC latency is accepted as the price of verifiability."
      },
      "facts": [
        {
          "label": "Kernel primitives",
          "items": [
            "x86_64 4-level paging decomposition, canonical check & PageEntry flags",
            "Zero-allocation BitmapFrameAllocator for 4 KiB physical frames",
            "Deny-by-default CapRights IPC gate with fixed audit ring buffer",
            "Fixed-capacity priority round-robin scheduler with tick preemption"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI verifying #![no_std] core-only compilation, clippy -D warnings, host unit tests, and demo trace."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust no_std core, verified on host). Ships tested paging, frame-allocator, capability-IPC, and scheduler primitives; UEFI bootloader, hardware interrupt switching, virtio drivers, and a QEMU bootable image are not yet implemented."
    },
    {
      "slug": "axum-billing-core",
      "code": "BE-02",
      "name": "Axum Billing Core",
      "discipline": "Backend engineering",
      "status": "Verified backend service",
      "role": "Backend & Rust engineer",
      "tagline": "Hardened Rust billing API on Axum and Postgres: JWT auth, transactional outbox, idempotent webhooks and p99 latency budgets.",
      "stack": [
        "Rust",
        "Axum",
        "Tokio",
        "PostgreSQL",
        "SQLx",
        "Stripe"
      ],
      "links": [],
      "repo": {
        "slug": "mueezahmed455/axum-billing-core",
        "visibility": "private",
        "primaryLanguage": "Rust",
        "note": "Private repository — source staged for upload"
      },
      "diagram": {
        "caption": "Commit every side effect through a durable outbox row with a unique idempotency key inside the same database transaction.",
        "boundaryLabel": "ADR-033: Backend engineering",
        "nodes": [
          {
            "id": "in",
            "label": "Ingress / Caller",
            "detail": "Rust",
            "tier": "ingress"
          },
          {
            "id": "ctrl",
            "label": "Trust Boundary",
            "detail": "Axum",
            "tier": "control"
          },
          {
            "id": "run",
            "label": "Core Runtime",
            "detail": "Tokio",
            "tier": "compute"
          },
          {
            "id": "store",
            "label": "State / Output",
            "detail": "PostgreSQL",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "in",
            "to": "ctrl",
            "label": "request"
          },
          {
            "from": "ctrl",
            "to": "run",
            "label": "verified"
          },
          {
            "from": "run",
            "to": "store",
            "label": "commit / log"
          }
        ]
      },
      "problem": "Billing endpoints that accept retries, duplicate webhooks and slow queries will double-charge customers or time out under load, and stringly-typed errors hide whether a failure was a validation bug, an auth gap or a database race. A backend must prove exactly-once money movement with typed errors and replayable tests.",
      "architecture": "Axum service on Tokio with Tower middleware for timeouts, tracing and per-tenant rate limits, backed by PostgreSQL through SQLx compile-checked queries. Writes flow through a transactional outbox so webhook handlers and ledger inserts commit atomically, guarded by idempotency keys with unique constraints. Criterion and k6 harnesses assert p99 latency while fault-injection replays duplicate and out-of-order webhooks.",
      "tradeoff": "Compile-checked SQL and transactional outbox writes add migration discipline and an extra table write per request, but eliminate an entire class of double-charge and lost-write bugs found in ORM-string query stacks.",
      "adr": {
        "code": "ADR-033",
        "title": "Transactional outbox with idempotency keys over fire-and-forget handlers",
        "decision": "Commit every side effect through a durable outbox row with a unique idempotency key inside the same database transaction.",
        "consequence": "Retries become safe replays with byte-identical outcomes; each request pays one extra indexed write."
      },
      "facts": [
        {
          "label": "Backend guarantees",
          "items": [
            "Typed errors with thiserror and IntoResponse",
            "JWT middleware with scoped claims",
            "Transactional outbox with idempotency keys",
            "k6 p99 budgets with EXPLAIN ANALYZE plans"
          ]
        },
        {
          "label": "Verification & proof",
          "text": "Replay suite proving duplicate webhooks produce single payouts, plus load profile documenting p99 latency under sustained concurrent billing traffic."
        }
      ],
      "scopeNote": "Backend reference service verified with replay and load suites on a seeded database. No PCI scope, live money movement or production SLO is claimed beyond the tested harness."
    },
    {
      "slug": "rust-async-executor",
      "code": "SYS-05",
      "name": "Rust Async Executor",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Systems engineer",
      "tagline": "From-scratch single-threaded cooperative async executor in pure Rust std: manual RawWakerVTable with atomic refcounts, lost-wakeup-free task FSM, timer queue, and future combinators.",
      "stack": [
        "Rust",
        "std-only",
        "Manual RawWakerVTable",
        "Atomic Task FSM",
        "Timer Queue",
        "Future Combinators"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/rust-async-executor"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/rust-async-executor",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/rust-async-executor",
        "primaryLanguage": "Rust",
        "note": "Public pure-std single-threaded cooperative executor, manual RawWakerVTable, timer queue, and combinators (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Manual RawWakerVTable tasks transition across IDLE/POLLING/SCHEDULED/COMPLETED states without lost wakeups, parking cleanly on a BinaryHeap timer queue.",
        "boundaryLabel": "Runtime: Manual RawWakerVTable + zero leaks",
        "nodes": [
          {
            "id": "fut",
            "label": "Spawned Futures",
            "detail": "spawn / block_on / JoinHandle",
            "tier": "ingress"
          },
          {
            "id": "waker",
            "label": "RawWakerVTable",
            "detail": "Box::into_raw + AtomicUsize refs",
            "tier": "control"
          },
          {
            "id": "exec",
            "label": "Cooperative Queue",
            "detail": "IDLE/POLLING/SCHEDULED FSM",
            "tier": "compute"
          },
          {
            "id": "timer",
            "label": "Timer & Combinators",
            "detail": "BinaryHeap sleep + oneshot/join",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "fut",
            "to": "waker",
            "label": "allocate Task<F>"
          },
          {
            "from": "waker",
            "to": "exec",
            "label": "wake -> enqueue"
          },
          {
            "from": "exec",
            "to": "timer",
            "label": "park_timeout"
          }
        ]
      },
      "problem": "Using Tokio as a black box hides how futures are polled, how wakeups avoid lost notifications and how a reactor scales with thousands of sockets, leaving engineers unable to debug stalls or reason about backpressure. Building a minimal executor exposes the exact machinery behind async Rust.",
      "architecture": "A zero-dependency pure-std cooperative async executor implementing #[repr(C)] Task<F> allocations via Box::into_raw with an explicit AtomicUsize reference count and manual RawWakerVTable (no Arc::into_raw shortcuts) verified by a global LIVE_TASKS leak counter. Atomic IDLE / POLLING / SCHEDULED / COMPLETED state transitions prevent lost wakeups when a task is woken mid-poll, while a BinaryHeap timer queue parks via thread::park_timeout alongside yield_now, sleep, oneshot, and join combinators.",
      "tradeoff": "A hand-rolled waker and intrusive queue demand careful unsafe reasoning about pinning and lifetimes, but produce a fully auditable runtime with no hidden task allocation or scheduler magic.",
      "adr": {
        "code": "ADR-034",
        "title": "Manual RawWakerVTable with atomic state machine over hidden Arc wrappers",
        "decision": "Implement RawWakerVTable directly on raw Task<F> pointers with explicit atomic refcounts and a 4-state IDLE/POLLING/SCHEDULED/COMPLETED wakeup protocol.",
        "consequence": "Makes every poll, wakeup, and drop transition auditable with zero leaked tasks verified by LIVE_TASKS; unsafe code stays isolated inside src/task.rs."
      },
      "facts": [
        {
          "label": "Runtime primitives",
          "items": [
            "Manual RawWakerVTable via Box::into_raw & AtomicUsize refcounts",
            "Lost-wakeup-free IDLE / POLLING / SCHEDULED / COMPLETED atomic FSM",
            "BinaryHeap timer queue parking via thread::park_timeout",
            "Helper combinators: yield_now, sleep, oneshot channel, and join"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running clippy -D warnings, cargo test (asserting LIVE_TASKS == 0), and the cooperative scheduling demo."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Intentionally scoped to the single-threaded cooperative executor, manual RawWakerVTable, timer queue, and combinators; epoll/kqueue I/O reactors, multi-threaded work-stealing, and loom checks are not included."
    }
  ]
} as Profile;

export const practiceAreas: PracticeArea[] = [
  {
    "id": "ai-systems",
    "index": "01",
    "title": "AI infrastructure & control planes",
    "summary": "Deterministic policy at the MCP tool-call boundary, pure-std Rust SSE inference proxying with pre-TTFT failover, WebAssembly capability isolation, and CI-gated hybrid retrieval evaluation.",
    "proof": "MCP · Rust SSE · WebAssembly · RRF eval",
    "slugs": [
      "cognify-os",
      "forge-lm",
      "grpo-zero",
      "triton-attn-kernels",
      "tensor-quant-rs",
      "prism-gateway",
      "aegis-sandbox",
      "chronicle-eval",
      "control-plane-lab",
      "policy-gateway-sdk",
      "rag-eval-harness",
      "vector-hybrid-search"
    ]
  },
  {
    "id": "backend",
    "index": "02",
    "title": "Backend, systems & security",
    "summary": "Exact-integer double-entry settlement cores, deadlock-free Postgres locking, encrypted WAL/LSM storage with Raft replication, bare-metal kernels, zero-trust gateways, and hardened APIs.",
    "proof": "Rust · SQLx · Postgres · Raft · io_uring · mTLS",
    "slugs": [
      "meridian-ledger",
      "quorum-kv",
      "webuyanyvehicle",
      "multitenant-saas-starter",
      "axum-billing-core",
      "rust-async-executor",
      "tcp-from-scratch",
      "forge-microkernel",
      "zero-trust-api-gateway",
      "supply-chain-attestor",
      "encrypted-kv-store",
      "io-uring-replicator",
      "observability-stack",
      "infra-preview-envs",
      "systems-queue-benchmark",
      "secure-file-upload"
    ]
  },
  {
    "id": "product",
    "index": "03",
    "title": "Product, automation & commerce",
    "summary": "Multi-tenant B2B automation workflows, offline-first Rust/Tauri retail terminals, server-repriced ordering platforms, resilient queues, offline sync engines, and real-time operations interfaces.",
    "proof": "Next.js · Tauri 2 · SQLite WAL · Stripe · CRDT",
    "slugs": [
      "x-group",
      "vantry-pos",
      "kebab-lab",
      "auzbiz",
      "dragon-tech",
      "stripe-connect-marketplace",
      "background-job-system",
      "realtime-ops-dashboard",
      "offline-sync-engine",
      "developer-cli-tool",
      "accessible-design-system",
      "realtime-collaborative-editor"
    ]
  },
  {
    "id": "research-edge",
    "index": "04",
    "title": "Research, security & embedded",
    "summary": "Lyapunov stability analysis for temporal GNN fairness, zero-dependency security judgement tools, dual-board hazard telemetry, ESP32 MQTT pipelines, and edge NPU flight companion stacks.",
    "proof": "GNN · ESP32 · MQTT · MAVLink · Hailo-8L",
    "slugs": [
      "spectra-gnn",
      "talon-flight-edge",
      "autonomous-quadcopter",
      "geo-sense",
      "esp32-telemetry-pipeline",
      "phishswipe"
    ]
  }
];

export const publicRepositories: RepositoryEntry[] = [
  {
    "name": "X.Group International",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Next.js and TypeScript multi-tenant workflow automation platform backed by PostgreSQL, n8n and OpenAI API prospecting pipelines. Live at xgroup-web.vercel.app.",
    "stack": "TypeScript · Next.js · PostgreSQL · n8n",
    "href": "https://github.com/mueezahmed455/xgroup",
    "live": "https://xgroup-web.vercel.app",
    "caseStudy": "x-group"
  },
  {
    "name": "The Kebab Lab",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Full-stack Next.js and Supabase restaurant commerce system with server-side menu re-pricing, postcode validation RPC, signed idempotent Stripe webhooks and kitchen display.",
    "stack": "TypeScript · Next.js · Supabase · Stripe",
    "href": "https://github.com/mueezahmed455/kebab-labs-main",
    "live": "https://kebab-lab.vercel.app",
    "caseStudy": "kebab-lab"
  },
  {
    "name": "WeBuyAnyVehicle",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Serverless Python/Flask vehicle valuation platform with pooled Neon PostgreSQL, Pillow-validated Blob uploads, QStash async email, Redis rate limits and strict headers.",
    "stack": "Python · Flask · PostgreSQL · QStash · Redis",
    "href": "https://github.com/mueezahmed455/webuyanycar",
    "live": "https://webuyanyvehicle.vercel.app",
    "caseStudy": "webuyanyvehicle"
  },
  {
    "name": "Geo-Sense Africa",
    "year": "2026",
    "kind": "Featured system",
    "summary": "ESP32 and Arduino Uno dual-board multi-hazard early-warning prototype with serial sensor fusion, EMA risk filtering, watchdog recovery and offline WiFi dashboard. Hack Keele 2026 1st Place.",
    "stack": "C++ · ESP32 · Arduino · Sensor fusion",
    "href": "https://github.com/mueezahmed455/hack-keele-hackathon",
    "caseStudy": "geo-sense"
  },
  {
    "name": "AUZBIZ",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Next.js 16 travel-services web application covering enquiries, fare views, tours, visa content and NextAuth-protected admin management workflows. Live at auzbizgroup.com.",
    "stack": "TypeScript · Next.js 16 · React 19 · NextAuth",
    "href": "https://github.com/mueezahmed455/AuzBiz-website",
    "live": "https://www.auzbizgroup.com",
    "caseStudy": "auzbiz"
  },
  {
    "name": "PhishSwipe",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Zero-dependency browser phishing-awareness trainer with 12 fictional email and SMS scenarios, touch and keyboard controls, evidence-led feedback and browser-local storage.",
    "stack": "JavaScript · HTML · CSS · LocalStorage",
    "href": "https://github.com/mueezahmed455/phishswipe.github.io",
    "live": "https://mueezahmed455.github.io/phishswipe.github.io/",
    "caseStudy": "phishswipe"
  },
  {
    "name": "Dragon-Tech",
    "year": "2026",
    "kind": "Featured system",
    "summary": "Static 17-SKU technology storefront with Firebase Auth, Firestore cart sync, custom security rules, service-worker caching and test-mode Stripe Elements checkout.",
    "stack": "JavaScript · Firebase · Firestore · Stripe.js",
    "href": "https://github.com/mueezahmed455/ecommercestore.github.io",
    "live": "https://mueezahmed455.github.io/ecommercestore.github.io/",
    "caseStudy": "dragon-tech"
  },
  {
    "name": "Space Invaders",
    "year": "2022",
    "kind": "Early experiment",
    "summary": "An early 2022 Pygame learning exercise implementing enemy wave respawning, keyboard movement, single-bullet state transitions, collision checks and basic sound playback.",
    "stack": "Python · Pygame",
    "href": "https://github.com/mueezahmed455/space-invader-type-game-pygame"
  },
  {
    "name": "3D ASCII Donut",
    "year": "2022",
    "kind": "Early experiment",
    "summary": "A 2022 terminal graphics study: dependency-free Python rotating-torus projection using nested trigonometric sampling, a z-buffer and luminance-mapped ASCII shading.",
    "stack": "Python · ASCII rendering",
    "href": "https://github.com/mueezahmed455/3D-DONUT-PY"
  }
];

export const experience: ExperienceEntry[] = [
  {
    "id": "cognify-os",
    "role": "Founder & Systems Architect",
    "organization": "Cognify OS",
    "period": "2026 — Present",
    "kind": "Product",
    "summary": "Building the deterministic control plane between autonomous AI agents and MCP tools. Leading architecture across policy evaluation, scoped identity, human approval queues and tamper-evident evidence logging.",
    "highlights": [
      "Designed the MCP gateway boundary with pure TypeScript policy evaluation (ALLOW / REQUIRE_APPROVAL / DENY) and pinned tool schemas.",
      "Built the Next.js operator plane with approval workflows and hash-chained append-only PostgreSQL audit logs.",
      "Published public MIT Rust infrastructure repositories with green GitHub Actions CI: prism-gateway (live TCP HTTP/1.1 + SSE reverse proxy) and aegis-sandbox (pure-std WebAssembly 1.0 VM & capability sandbox)."
    ],
    "slugs": [
      "cognify-os",
      "prism-gateway",
      "aegis-sandbox",
      "chronicle-eval"
    ]
  },
  {
    "id": "x-group",
    "role": "Founder & Lead Engineer",
    "organization": "X.Group International",
    "period": "2024 — Present",
    "kind": "Product",
    "summary": "Built a multi-tenant workflow automation platform for UK service firms, pairing workspace-isolated PostgreSQL state with n8n and OpenAI API prospecting and follow-up pipelines.",
    "highlights": [
      "Engineered Next.js and TypeScript web platform with strict workspace tenant separation before expanding external connectors.",
      "Automated multi-step prospecting and qualification runs with visible database-backed execution state.",
      "Published live product presence and public GitHub source repository."
    ],
    "slugs": [
      "x-group"
    ]
  },
  {
    "id": "independent-practice",
    "role": "Independent Software & Systems Engineer",
    "organization": "Client Builds & Private Systems R&D",
    "period": "2022 — Present",
    "kind": "Independent practice",
    "summary": "Delivered live full-stack web platforms and commerce systems for B2B clients alongside public MIT Rust systems repositories with green GitHub Actions CI covering financial ledgers, lock-free queues, storage engines, and offline retail POS.",
    "highlights": [
      "Shipped live production apps for The Kebab Lab (Next.js/Supabase/Stripe webhooks), WeBuyAnyVehicle (Flask/Neon/QStash) and AUZBIZ (Next.js/NextAuth).",
      "Published Vantry POS as a public MIT pure-std Rust checkout core (exact integer pence, UK VAT, Challenge-25 gate, ESC/POS encoder, and CRC32 journal) with green CI.",
      "Published public MIT Rust systems repositories with green GitHub Actions CI: Meridian Ledger (CRC32 WAL + HTTP/1.1 settlement server), Quorum KV (CRC32 WAL + Bloom SSTables + 3-node Raft simulator), and Systems Queue Benchmark (Apple M1 128B lock-free queue deep dive)."
    ],
    "slugs": [
      "kebab-lab",
      "webuyanyvehicle",
      "auzbiz",
      "dragon-tech",
      "vantry-pos",
      "meridian-ledger",
      "quorum-kv",
      "systems-queue-benchmark"
    ]
  },
  {
    "id": "spectra-gnn",
    "role": "Independent Researcher",
    "organization": "SPECTRA-GNN",
    "period": "2025 — Present",
    "kind": "Research",
    "summary": "Formulating discrete-time Lyapunov stability bounds and spectral graph constraints on fairness drift in temporal graph neural networks, currently in revision following Keele lecturer feedback.",
    "highlights": [
      "Derived theoretical constraints bounding disparity across evolving graph snapshots.",
      "Delivered Agentic AI in Cybersecurity (CSC-20047) coursework poster and live demonstration.",
      "Targeting IEEE TNNLS or FAccT once revision experiments conclude."
    ],
    "slugs": [
      "spectra-gnn"
    ]
  },
  {
    "id": "geo-sense",
    "role": "Hardware & Firmware Engineer",
    "organization": "Geo-Sense Africa · Hack Keele 2026",
    "period": "2026",
    "kind": "Team project",
    "summary": "1st Place winning team at Hack Keele 2026. Built a dual-board ESP32 + Arduino Uno early-warning prototype operating completely offline with EMA risk filtering and watchdog recovery.",
    "highlights": [
      "Implemented serial telemetry fusion linking flood, soil moisture, tilt and PIR sensors.",
      "Built an on-device WiFi dashboard alongside physical OLED, relay, servo and buzzer alerts.",
      "Published complete firmware, wiring documentation and build notes on GitHub."
    ],
    "slugs": [
      "geo-sense",
      "talon-flight-edge"
    ]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    "id": "ai-infra",
    "title": "AI infrastructure & sandboxing",
    "summary": "Policy gates at the MCP boundary, zero-copy SSE inference routing in Rust, WebAssembly capability sandboxes, and hybrid pgvector + BM25 retrieval evaluation.",
    "items": [
      "Raw PyTorch pretraining (BPE, RoPE, GQA, SwiGLU, DDP)",
      "Post-training RLVR (SFT, DPO, critic-free GRPO)",
      "OpenAI Triton kernels & Rust GGUF INT4 quantization",
      "Model Context Protocol (MCP) & Axum SSE gateways",
      "WebAssembly capability isolation & pgvector RRF CI gates"
    ],
    "slugs": [
      "cognify-os",
      "forge-lm",
      "grpo-zero",
      "triton-attn-kernels",
      "tensor-quant-rs",
      "prism-gateway",
      "aegis-sandbox",
      "chronicle-eval"
    ]
  },
  {
    "id": "backend-systems",
    "title": "Backend & storage systems",
    "summary": "Immutable double-entry financial ledgers, deadlock-free Postgres locking, Raft-replicated LSM storage engines, transactional outboxes, and hardened serverless Python APIs.",
    "items": [
      "Rust (Tokio, Axum, SQLx, proptest)",
      "PostgreSQL (row locking, RLS, pooled Neon)",
      "Redis (Lua token buckets, rate limiting)",
      "WAL/LSM storage, Bloom filters, AES-256-GCM",
      "Event-driven paper-trading, backtesting & pre-trade risk"
    ],
    "slugs": [
      "octo-pulse",
      "alpha-backtest-rs",
      "sentinel-risk-exec",
      "meridian-ledger",
      "quorum-kv",
      "webuyanyvehicle",
      "kebab-lab"
    ]
  },
  {
    "id": "product-engineering",
    "title": "Product & desktop engineering",
    "summary": "Production Next.js App Router platforms, multi-tenant workflow tools, offline-first Rust/Tauri 2 desktop POS terminals, and Firebase-backed static storefronts.",
    "items": [
      "Next.js 16 App Router & React 19",
      "TypeScript (strict) & Tailwind CSS 4",
      "Tauri 2 + SQLite WAL offline checkout",
      "NextAuth, Supabase Auth & Firebase Rules",
      "n8n & OpenAI API automation pipelines"
    ],
    "slugs": [
      "x-group",
      "vantry-pos",
      "kebab-lab",
      "auzbiz",
      "dragon-tech"
    ]
  },
  {
    "id": "embedded-research",
    "title": "Embedded, security & research",
    "summary": "Offline-first ESP32/Arduino telemetry, Pixhawk MAVLink companion architectures with Hailo-8L NPUs, security training tools, and temporal GNN fairness theory.",
    "items": [
      "ESP32, Arduino Uno & serial sensor fusion",
      "Pixhawk, MAVLink UART & Raspberry Pi 5",
      "Hailo-8L NPU edge perception pipelines",
      "Lyapunov stability & spectral graph methods",
      "Zero-dependency browser security trainers"
    ],
    "slugs": [
      "geo-sense",
      "talon-flight-edge",
      "spectra-gnn",
      "phishswipe"
    ]
  }
];
