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
  "currentFocus": "Active focus: 50 public repositories with green GitHub Actions CI across pure-std Rust (gguf-run GGUF v3 + ARM64 NEON Q8_0/Q4_0 Llama runtime & Paged Radix KV-Cache, fsm-decode JSON Schema Hopcroft DFA & 2.46 µs/tok bitmask logit processor, lsm-sim LSM-Tree verified across 44,512 deterministic VFS crashes, git-pack Git Packfile v2 + DEFLATE/delta verifier, h2-wire HTTP/2 + HPACK wire server, pgwire PostgreSQL v3.0 transaction pooler with live Postgres 16 CI, sqlite-btree SQLite3 binary B-Tree reader, aegis-sandbox Wasm 1.0 VM, prism-gateway SSE proxy, meridian-ledger CRC32 WAL, quorum-kv, axum-billing-core), pure C++20 (pcap-dissect zero-copy libpcap/PCAPng IPv4/IPv6 + TCP reassembly + TLS JA4/JA3 dissector), zero-dep Node v24 TypeScript (offline-sync-engine, background-job-system, infra-preview-envs, zero-trust-api-gateway, supply-chain-attestor, policy-gateway-sdk), and pure-stdlib Python (rag-eval-harness, vector-hybrid-search, octo-pulse, chronicle-eval), alongside Cognify OS private beta.",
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
      "slug": "gguf-run",
      "code": "AI-01",
      "name": "GGUF Run — NEON Runtime & Radix KV",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "AI inference & SIMD engineer",
      "tagline": "Zero-dependency pure-std Rust GGUF v3 binary codec, quantized Q8_0/Q4_0 Llama transformer runtime with ARM64 NEON SIMD matvec kernels (10.89 GB/s, 5.53× speedup), and SGLang-style Paged Radix KV-Cache delivering 3.29× multi-turn prefill reuse with 0.00e0 logit drift.",
      "stack": [
        "Rust",
        "std-only",
        "GGUF v3 Codec",
        "ARM64 NEON SIMD",
        "Q8_0 / Q4_0 Quant",
        "Paged Radix KV-Cache"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/gguf-run"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/gguf-run",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/gguf-run",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust GGUF v3 binary codec, ARM64 NEON Q8_0/Q4_0 Llama inference runtime, and SGLang-style Paged Radix KV-Cache (MIT · Green CI on ubuntu-latest & macos-latest)"
      },
      "diagram": {
        "caption": "Zero-copy GGUF v3 parser feeds ARM64 NEON Q8_0/Q4_0 matvec kernels inside a Llama GQA/SwiGLU forward pass backed by a 16-token paged BlockPool and Radix prefix tree.",
        "boundaryLabel": "Runtime: ARM64 NEON + Paged Radix KV",
        "nodes": [
          {
            "id": "gguf",
            "label": "GGUF v3 Codec",
            "detail": "13 metadata types + 32B align",
            "tier": "ingress"
          },
          {
            "id": "quant",
            "label": "NEON Q8_0 / Q4_0",
            "detail": "vfmaq_f32 · 10.89 GB/s (5.53×)",
            "tier": "control"
          },
          {
            "id": "llama",
            "label": "Llama Transformer",
            "detail": "RMSNorm · RoPE · 2:1 GQA · SwiGLU",
            "tier": "compute"
          },
          {
            "id": "radix",
            "label": "Paged Radix KV-Cache",
            "detail": "16-tok pages · CoW · LRU leaf",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "gguf",
            "to": "quant",
            "label": "zero-copy tensors"
          },
          {
            "from": "quant",
            "to": "llama",
            "label": "fused dequant dot"
          },
          {
            "from": "llama",
            "to": "radix",
            "label": "shared prefix blocks"
          }
        ]
      },
      "problem": "Running quantized LLMs through llama.cpp or vLLM hides how GGUF v3 tensor alignment, IEEE-754 binary16 scale decoding, SIMD dequant-matvec bandwidth, and paged prefix-tree KV reuse actually interact on CPU hardware. Multi-turn agent prompts also waste prefill compute recomputing identical system-prompt prefixes without copy-on-write page sharing and deterministic leaf eviction.",
      "architecture": "Zero-dependency pure-std Rust runtime split across src/gguf.rs (zero-copy GGUF v3 parser and writer supporting all 13 metadata types, 32B/custom alignment, and checked arithmetic/OOM bounds), src/f16.rs (exact IEEE-754 binary16 <-> binary32 with round-to-nearest-even and subnormals), src/quant.rs (ggml Q8_0 34B/32 and Q4_0 18B/32 codecs with std::arch::aarch64 NEON vfmaq_f32/vaddvq_f32 matvec kernels and portable scalar fallback), src/model.rs (Llama decoder with RMSNorm, RoPE, 2:1 Grouped-Query Attention, SwiGLU FFN, and allocation-free decode scratch), and src/kv_cache.rs (16-token BlockPool free-list + RadixCache prefix tree with zero-copy shared blocks, CoW partial-block forking, and deterministic LRU leaf eviction).",
      "tradeoff": "Targeting single-threaded CPU execution with baseline ARMv8-A NEON and scalar fallback for F32/F16/Q8_0/Q4_0 omits K-quants (Q4_K_M/Q6_K), tokenizers, and Metal/CUDA offload in exchange for a self-contained, auditable inference engine verified on both Linux x86_64 and macOS ARM64 CI runners.",
      "adr": {
        "code": "ADR-047",
        "title": "Immutable shared Radix KV blocks with CoW partial forks and leaf-only LRU eviction",
        "decision": "Keep shared and cached 16-token KV blocks immutable via active_refs reference counting, copy-on-write only matching 0..lcp slots on partial-block divergence, and evict only unreferenced leaf nodes in LRU order.",
        "consequence": "Preserves hot shared system-prompt ancestor blocks under tight physical block pools (4 live leaf evictions at 100% pool utilization) while guaranteeing bit-exact 0.00e0 cold-vs-Radix logit parity."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro benchmark",
          "items": [
            "10.88–10.89 GB/s ARM64 NEON Q8_0 matvec (5.53× / 5.08× over scalar, max diff <= 3.22e-6)",
            "5.13 GB/s ARM64 NEON Q4_0 matvec (3.14× over scalar, max diff 2.86e-6)",
            "761.3 tok/s prefill · 739.4 tok/s decode (1.35 ms/tok) on Q8_0 4-layer GQA Llama (14.10 MiB)",
            "3.29× multi-turn Radix KV prefill speedup (860.61 ms -> 261.26 ms, 70.0% hit rate, 0.00e0 drift)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "18/18 unit and CLI tests passing across ubuntu-latest (scalar) and macos-latest (ARM64 NEON) GitHub Actions CI matrix running clippy -D warnings, cargo test, and cargo run --release -- --bench."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Implements F32, F16, Q8_0, and Q4_0 Llama decoder execution directly on token IDs against deterministic GGUF v3 binaries; K-quants, BPE/SentencePiece tokenizers, and GPU offload are out of scope."
    },
    {
      "slug": "fsm-decode",
      "code": "AI-04",
      "name": "FSM Decode — Grammar Logit Masker",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Compilers & AI inference engineer",
      "tagline": "Zero-dependency pure-std Rust constrained decoding engine compiling JSON Schemas and regexes into minimized byte-class Hopcroft DFAs and hybrid sparse/dense u64 token bitmasks: 2.46 µs/tok p50 over V=50,257 and 1,000/1,000 valid RFC 8259 JSON under adversarial random logits.",
      "stack": [
        "Rust",
        "std-only",
        "Thompson NFA",
        "Hopcroft DFA",
        "LCP VocabIndex",
        "Hybrid u64 Bitmasks"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/fsm-decode"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/fsm-decode",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/fsm-decode",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust JSON Schema/regex -> Hopcroft DFA compiler and 2.46 µs/tok logit bitmask engine over V=50,257 BPE vocabularies (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Compiles JSON Schemas through Thompson NFA, 33-class byte equivalence refinement, and Hopcroft DFA minimization into a precomputed-LCP VocabIndex that masks 50,257 logits in 2.46 µs/tok.",
        "boundaryLabel": "Guarantee: 100% schema-conforming tokens",
        "nodes": [
          {
            "id": "schema",
            "label": "Schema & Regex AST",
            "detail": "RFC 8259 + Thompson NFA",
            "tier": "ingress"
          },
          {
            "id": "dfa",
            "label": "Hopcroft DFA",
            "detail": "Byte classes + co-acc pruning",
            "tier": "control"
          },
          {
            "id": "index",
            "label": "LCP VocabIndex",
            "detail": "1.61 MB bitsets + sparse lists",
            "tier": "compute"
          },
          {
            "id": "mask",
            "label": "FsmDecoder Mask",
            "detail": "2.46 µs/tok p50 · EOS gating",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "schema",
            "to": "dfa",
            "label": "2.50 ms compile"
          },
          {
            "from": "dfa",
            "to": "index",
            "label": "28.16 ms V=50,257"
          },
          {
            "from": "index",
            "to": "mask",
            "label": "sparse / dense u64"
          }
        ]
      },
      "problem": "Tool-calling LLM agents frequently emit broken JSON, trailing commas, or out-of-schema enum values when prompted by text alone, forcing expensive retry loops. Naively scanning a 50,257-token BPE vocabulary against a regex engine on every decode step adds millisecond-scale CPU latency that stalls token generation.",
      "architecture": "Pure-std Rust constrained decoding pipeline spanning src/schema.rs (lowering regular JSON Schemas with ordered required/optional properties, nested objects/arrays, enums, and RFC 8259 primitives into regexes), src/regex.rs (recursive-descent parser -> AST -> bounded Thompson NFA), src/dfa.rs (256-byte alphabet refinement into minimal byte equivalence classes, powerset construction, backward co-accessibility pruning, and Hopcroft minimization), src/index.rs (first-byte bucketed CSR vocab with precomputed adjacent LCP lengths for O(1) dead-subtree pruning, plus hybrid sparse stack-save/fill/restore and dense word-skipping u64 bitmasking with strict accept-only EOS gating), and src/json_check.rs (independent RFC 8259 validator).",
      "tradeoff": "Restricting the schema compiler to regular JSON Schemas (explicitly rejecting unbounded recursive $ref cycles that require pushdown/Earley parsers) and disallowing string patterns that match unescaped quotes or control bytes enables O(1)-per-byte DFA transitions and sub-3 µs per-token masking.",
      "adr": {
        "code": "ADR-048",
        "title": "Hybrid sparse stack-save and dense u64 word-skip logit masking over uniform bitset scans",
        "decision": "Switch apply_mask at allowed_count <= 1024 to a zero-allocation stack save + bulk -inf fill + restore fast path, while keeping word-skipping u64 bitset scans with trailing_zeros for dense states.",
        "consequence": "Cuts per-token masking on the 144/260 sparse syntax states to 2.29 µs/tok p50 (2.46 µs/tok overall across all 260 states) while keeping total V=50,257 index memory to 1.61 MB."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro benchmark (V = 50,257)",
          "items": [
            "653 NFA -> 266 raw DFA -> 260 minimized states (33 byte classes) in 2.50 ms",
            "30.71 ms total Schema -> Hopcroft DFA -> VocabIndex compile (1.61 MB index footprint)",
            "2.46 µs/tok p50 overall apply_mask (2.29 µs sparse / 6.75 µs dense, 257k–410k tok/s)",
            "1,000/1,000 (100.0%) valid RFC 8259 JSON under adversarial random logits"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "23/23 unit and integration tests passing with clippy -D warnings and release --bench clean in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Targets regular JSON Schemas and regular expressions; unbounded recursive $ref schemas require context-free pushdown parsing and are explicitly rejected with FsmError::SchemaError."
    },
    {
      "slug": "lsm-sim",
      "code": "DB-03",
      "name": "LSM-Sim — Crash-Verified LSM Engine",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Storage & verification engineer",
      "tagline": "Zero-dependency pure-std Rust LSM-Tree storage engine verified inside a Deterministic Simulation Testing VFS: 44,512 crashes and 75,052 torn writes survived across 1,000 seeds in 7.15 s (6,221.6 crashes/s) with zero linearizability violations and 77.4× Bloom miss speedup.",
      "stack": [
        "Rust",
        "std-only",
        "Deterministic Simulation VFS",
        "LSM-Tree (L0–L2)",
        "MVCC Snapshots",
        "CRC32 & Bloom Filter"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/lsm-sim"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/lsm-sim",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/lsm-sim",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust LSM-Tree storage engine with TigerBeetle/FoundationDB-style Deterministic Simulation VFS, MVCC snapshots, and Bloom SSTables (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Every WAL append, 4 KiB Bloom SSTable flush, L0->L1->L2 compaction, and atomic MANIFEST commit runs over an injectable Vfs trait verified by a seeded crash & linearizability oracle.",
        "boundaryLabel": "Verification: SimVfs POSIX crash & bit-rot oracle",
        "nodes": [
          {
            "id": "oracle",
            "label": "DST Linearizability Oracle",
            "detail": "xorshift64* · committed/in_flight",
            "tier": "ingress"
          },
          {
            "id": "wal",
            "label": "CRC32 WAL & MemTable",
            "detail": "Torn-tail repair + MVCC seq",
            "tier": "control"
          },
          {
            "id": "lsm",
            "label": "L0→L1→L2 Compactor",
            "detail": "4 KiB delta SST · 77.4× Bloom",
            "tier": "compute"
          },
          {
            "id": "vfs",
            "label": "SimVfs / OsVfs",
            "detail": "Durable vs volatile + EIO/rot",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "oracle",
            "to": "wal",
            "label": "put/del/snap/crash"
          },
          {
            "from": "wal",
            "to": "lsm",
            "label": "flush + MANIFEST"
          },
          {
            "from": "lsm",
            "to": "vfs",
            "label": "fsync_file + sync_dir"
          }
        ]
      },
      "problem": "Storage engines rarely fail on happy-path unit tests; they lose data on un-fsynced directory reorders, torn WAL tails, or transient EIO between rename() and sync_dir(). Testing those interleavings against a real OS kernel is slow and non-reproducible, letting subtle crash-consistency bugs survive into production.",
      "architecture": "Pure-std Rust storage engine parameterized over an injectable Vfs trait (src/vfs.rs) with both OsVfs and SimVfs (modeling volatile page/dentry caches separately from fsync_file/sync_dir durable state, torn append tails, un-synced directory reordering, transient EIO, and bit-rot). LsmEngine (src/engine.rs) combines an IEEE 802.3 CRC32 WAL (src/wal.rs) with atomic torn-tail prefix repair, 4 KiB prefix-delta SSTables with double-hashed Bloom filters (10 bits/key, k=7) and sparse binary-searched indexes (src/sstable.rs), L0->L1->L2 leveled compaction with MVCC snapshot-safe version/tombstone GC, atomic tmp->fsync->rename->sync_dir MANIFEST commits, and a seeded linearizability oracle (src/sim.rs) that replays any seed bit-for-bit.",
      "tradeoff": "Scoping LsmEngine<V> to a single-writer embedded engine that loads verified SSTables into memory buffers rather than mmap/pread with a lock manager keeps VFS fault semantics deterministic and enforces full per-block CRC32 verification on every read.",
      "adr": {
        "code": "ADR-049",
        "title": "Enforce unconditional directory sync barriers across MANIFEST rotation and torn-WAL reopen retries",
        "decision": "Track manifest_dir_dirty after volatile MANIFEST rename so apply_write() and compact() execute sync_dir() before accepting new writes, and run an unconditional sync_dir() barrier at the end of LsmEngine::open().",
        "consequence": "Eliminated two real crash-durability bugs caught by SimVfs where transient EIO on sync_dir() during flush or WAL repair could leave committed writes orphaned on a subsequent power loss."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro DST & Bloom telemetry",
          "items": [
            "44,512 crashes & 75,052 torn writes survived across 1,000 seeds (500,000 ops) in 7.154 s",
            "6,221.6 crashes/sec · 139.8 timelines/sec · 0 linearizability violations",
            "77.4× Bloom miss speedup (6.94M vs 89.7k ops/s) at 0.813% FP rate on 20k-key SSTable",
            "Caught & fixed 3 real storage bugs during development (Block 0 search, MANIFEST & WAL sync_dir)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "16/16 unit and simulation tests (including a 200-seed crash gauntlet, bit-rot rejection, MVCC snapshot isolation, and bit-for-bit seed determinism check) + clippy -D warnings and release --bench green in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Intentionally scoped to a single-writer embedded LSM-Tree with MVCC snapshots and deterministic VFS verification; multi-writer lock managers, group commit, mmap block caches, and distributed replication are out of scope."
    },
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
      "slug": "git-pack",
      "code": "SYS-03",
      "name": "Git Pack — Packfile v2 & DEFLATE",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Storage & compression engineer",
      "tagline": "Zero-dependency pure-std Rust Git Packfile v2 (.pack) and Pack Index v2 (.idx) verifier with RFC 1950/1951 zlib/DEFLATE inflate, OFS_DELTA/REF_DELTA reconstruction, IEEE CRC32, and FIPS 180-4 SHA-1.",
      "stack": [
        "Rust",
        "std-only (ed. 2024)",
        "RFC 1950/1951 DEFLATE",
        "Git Packfile v2 / .idx v2",
        "OFS_DELTA / REF_DELTA",
        "FIPS 180-4 SHA-1"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/git-pack"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/git-pack",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/git-pack",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust Git Packfile v2, .idx v2, RFC 1950/1951 DEFLATE inflate, OFS_DELTA/REF_DELTA patcher, and FIPS SHA-1 verifier (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Indexes .idx v2 fanout/64-bit offsets, decompresses back-to-back zlib/DEFLATE streams, reconstructs OFS_DELTA/REF_DELTA chains iteratively, and verifies CRC32 and FIPS 180-4 Git SHA-1.",
        "boundaryLabel": "Format: Git .pack/.idx v2 + RFC 1951",
        "nodes": [
          {
            "id": "idx",
            "label": "Pack Index v2",
            "detail": "\\xfftOc fanout + 64-bit offsets",
            "tier": "ingress"
          },
          {
            "id": "inflate",
            "label": "RFC 1950/1951 Inflate",
            "detail": "Stored/fixed/dyn + RLE 16–18",
            "tier": "control"
          },
          {
            "id": "delta",
            "label": "Delta Reconstructor",
            "detail": "OFS_DELTA & REF_DELTA chains",
            "tier": "compute"
          },
          {
            "id": "verify",
            "label": "SHA-1 & CRC32 Verifier",
            "detail": "FIPS 180-4 + 40,806 objs/s",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "idx",
            "to": "inflate",
            "label": "offset + CRC32"
          },
          {
            "from": "inflate",
            "to": "delta",
            "label": "exact consumed stream"
          },
          {
            "from": "delta",
            "to": "verify",
            "label": "reconstructed object"
          }
        ]
      },
      "problem": "Git repositories compress years of commit, tree, and blob history into back-to-back zlib streams and multi-hop binary delta chains inside .pack/.idx v2 files. Relying on libgit2 or shelling out to git hides how RFC 1951 dynamic Huffman coding, exact stream boundary consumption, OFS_DELTA/REF_DELTA patching, and end-to-end SHA-1/CRC32 verification actually enforce repository integrity.",
      "architecture": "Zero-dependency pure-std Rust (edition 2024) crate split across src/inflate.rs (RFC 1950 zlib + RFC 1951 DEFLATE stored/fixed/dynamic Huffman with RLE code-length symbols 16/17/18, 9-bit fast lookup tables, exact byte consumption, and Adler-32 validation), src/delta.rs (checked Git binary delta copy/insert patcher including size == 0 -> 0x10000), src/idx.rs (Pack Index v2 \\xfftOc parser with 256-entry fanout O(log N) lookup, IEEE CRC32, and 32/64-bit offset tables), src/pack.rs (Packfile v2 parser and iterative OFS_DELTA/REF_DELTA resolver with cycle detection, depth cap 512, and 128 MiB delta cache), src/sha1.rs (FIPS 180-4 streaming SHA-1), and a verify/cat/inspect/--bench CLI in src/main.rs.",
      "tradeoff": "Buffering packfiles in memory with a 256 MiB per-object cap and 128 MiB delta cache avoids unsafe mmap lifetime complexity and keeps verification pure-std and auditable, at the cost of not streaming multi-gigabyte monorepo packs.",
      "adr": {
        "code": "ADR-045",
        "title": "Iterative bounded delta resolution and byte-for-byte verification against real git",
        "decision": "Resolve OFS_DELTA and REF_DELTA chains iteratively with cycle detection, a 512-depth limit, and a bounded offset cache, and verify every reconstructed object byte-for-byte against system git cat-file -p and git verify-pack -v.",
        "consequence": "Eliminates stack overflows on deep delta chains and proves RFC 1951 inflate and delta fidelity against real git gc --aggressive and git pack-objects outputs without external crates."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro benchmark",
          "items": [
            "40,806 objs/sec | 193.96 MiB/sec unpacked + SHA-1 + CRC32 (release --bench)",
            "605 objects (150 commits, 300 trees, 155 blobs) & 289 OFS deltas (max depth 16)",
            "57,395 bytes packed -> 3,015,312 bytes unpacked (52.54x ratio, 14.83 ms median)",
            "RFC 1950/1951 stored/fixed/dynamic DEFLATE + RLE 16/17/18 + Adler-32 + FIPS SHA-1"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "19/19 unit and real-git integration tests passing (tests/git_interop.rs verifying git gc --aggressive OFS_DELTA and git pack-objects REF_DELTA byte-for-byte against git cat-file -p and git verify-pack -v) with clippy -D warnings clean in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std edition 2024, zero external crates). Read/verify only for SHA-1 Packfile v2 and Pack Index v2; pack writing, thin packs with external bases, SHA-256 repositories, multi-pack-index, and bitmap indexes are out of scope."
    },
    {
      "slug": "h2-wire",
      "code": "NET-03",
      "name": "H2Wire — HTTP/2 & HPACK Server",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Protocol & network engineer",
      "tagline": "Zero-dependency pure-std Rust RFC 7540 HTTP/2 binary framing, RFC 7541 HPACK static/dynamic header table, full 256-symbol canonical Huffman codec, bidirectional flow-control state machine, and live h2c TCP server.",
      "stack": [
        "Rust",
        "std TcpListener",
        "HTTP/2 (RFC 7540)",
        "HPACK (RFC 7541)",
        "Canonical Huffman",
        "Flow Control (h2c)"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/h2-wire"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/h2-wire",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/h2-wire",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust RFC 7540 HTTP/2 binary framing, RFC 7541 HPACK + Huffman codec, flow-control state machine, and live h2c server (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Parses 9-byte RFC 7540 frames under MAX_FRAME_SIZE bounds, decodes HPACK headers with canonical Huffman tables, enforces connection/stream flow-control windows, and multiplexes live h2c streams.",
        "boundaryLabel": "Protocol: RFC 7540 + RFC 7541 (h2c)",
        "nodes": [
          {
            "id": "frame",
            "label": "Binary Frame Codec",
            "detail": "9B header + MAX_FRAME_SIZE",
            "tier": "ingress"
          },
          {
            "id": "hpack",
            "label": "HPACK & Huffman",
            "detail": "61 static + FIFO dyn + 256 sym",
            "tier": "control"
          },
          {
            "id": "conn",
            "label": "H2Connection FSM",
            "detail": "Multiplexing + WINDOW_UPDATE",
            "tier": "compute"
          },
          {
            "id": "server",
            "label": "Live h2c TCP Server",
            "detail": "Prior-knowledge curl interop",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "frame",
            "to": "hpack",
            "label": "HEADERS + CONTINUATION"
          },
          {
            "from": "hpack",
            "to": "conn",
            "label": "decoded header block"
          },
          {
            "from": "conn",
            "to": "server",
            "label": "flow-controlled streams"
          }
        ]
      },
      "problem": "HTTP/2 multiplexes concurrent streams over a single TCP socket using stateful HPACK dynamic tables, canonical Huffman compression, and two-level connection and stream flow-control windows. Wrapping hyper or nghttp2 conceals wire-level invariants such as padding validation, dynamic table FIFO eviction, window-overflow GOAWAY/RST_STREAM rules, and header continuation reassembly.",
      "architecture": "Zero-dependency pure-std Rust implementation spanning src/huffman.rs (complete RFC 7541 Appendix B 256-symbol canonical Huffman codec using an 8-bit direct table plus binary trie fallback with strict RFC 7541 §5.2 padding/EOS rejection), src/hpack.rs (all 61 static entries, FIFO dynamic table with exact name+value+32 byte accounting, size updates, and overflow-checked prefix integers), src/frame.rs (9-byte binary codec for DATA, HEADERS, PRIORITY, RST_STREAM, SETTINGS, PING, GOAWAY, WINDOW_UPDATE, and CONTINUATION enforcing MAX_FRAME_SIZE before allocation), src/conn.rs (multiplexed H2Connection<R, W> state machine with bidirectional connection/stream flow control and O(active_streams) memory), and src/server.rs + src/main.rs (multi-threaded h2c TCP server and benchmark CLI).",
      "tradeoff": "Focusing strictly on cleartext h2c prior-knowledge over std TcpListener avoids TLS/ALPN dependencies and keeps every byte of RFC 7540/7541 framing auditable, while leaving TLS h2 and HTTP/1.1 Upgrade outside the core crate.",
      "adr": {
        "code": "ADR-046",
        "title": "Verify HPACK against RFC 7541 Appendix C vectors and live curl --http2-prior-knowledge",
        "decision": "Validate encoder/decoder bytes and dynamic table state against every RFC 7541 Appendix B & C.1–C.6 test vector, then run real curl --http2-prior-knowledge E2E tests over TCP in CI.",
        "consequence": "Catches subtle framing, Huffman padding, dynamic eviction, and WINDOW_UPDATE stalls against an independent production HTTP/2 client on every commit."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro benchmark",
          "items": [
            "1,667,893 HPACK header-blocks/s (7 headers, Huffman on, encode + decode)",
            "4,325,041 frames/s (16,931.8 MiB/s) 4 KiB DATA binary frame codec",
            "1,533,879 req/s full in-memory H2Connection multiplexed GET /health (1,000 streams/conn)",
            "160.1 MiB/s canonical Huffman encode + decode round-trip"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "25/25 unit & protocol tests (byte-for-byte against RFC 7541 Appendix B & C.1–C.6 vectors) + 4/4 live curl --http2-prior-knowledge E2E tests (GET /health, POST /echo, 131 KiB multi-frame WINDOW_UPDATE flow control, 4-stream --parallel multiplexing) and clippy -D warnings clean in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Intentionally implements cleartext h2c (HTTP/2 prior knowledge over TCP); TLS/ALPN (h2), HTTP/1.1 Upgrade: h2c, and RFC 7540 Server Push (PUSH_PROMISE) are out of scope."
    },
    {
      "slug": "sqlite-btree",
      "code": "DB-01",
      "name": "SQLite3 B-Tree Reader",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Storage systems engineer",
      "tagline": "Pure-std Rust SQLite3 binary file-format B-Tree reader and CLI inspector: 100-byte header validation, 1–9B varints, serial types 0..13+, interior/leaf 0x05/0x0d traversal, overflow chains, LRU pager, and O(log N) rowid search.",
      "stack": [
        "Rust",
        "std-only",
        "SQLite3 File Format",
        "B-Tree (0x05 / 0x0d)",
        "LRU Pager",
        "Overflow Chains"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/sqlite-btree"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/sqlite-btree",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/sqlite-btree",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust SQLite3 binary file-format B-Tree reader, LRU pager, overflow reassembler, and CLI inspector (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Validates the 100-byte SQLite3 header and decodes 1–9B varints through a bounded LRU pager to traverse 0x05/0x0d table B-Trees, reassemble overflow chains, and decode record serial types.",
        "boundaryLabel": "Format: SQLite3 on-disk B-Tree bytes",
        "nodes": [
          {
            "id": "header",
            "label": "Header & Varints",
            "detail": "100B header + 1–9B varints",
            "tier": "ingress"
          },
          {
            "id": "pager",
            "label": "LRU Pager",
            "detail": "Page-aligned cache + hit stats",
            "tier": "control"
          },
          {
            "id": "btree",
            "label": "Table B-Tree Walker",
            "detail": "0x05/0x0d + overflow chains",
            "tier": "compute"
          },
          {
            "id": "record",
            "label": "Record & CLI Inspector",
            "detail": "Serial types 0..13+ & rowid",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "header",
            "to": "pager",
            "label": "page size & encoding"
          },
          {
            "from": "pager",
            "to": "btree",
            "label": "cached page slice"
          },
          {
            "from": "btree",
            "to": "record",
            "label": "cell payload + overflow"
          }
        ]
      },
      "problem": "Treating embedded databases as opaque C libraries hides how on-disk B-Tree page splits, big-endian Huffman varints, overflow chains, and variable-width record serial types actually govern read amplification and corruption detection.",
      "architecture": "Pure-std Rust crate split across src/header.rs (100-byte SQLite3 magic, 512..=65536 page size including 1->65536, usable size, encoding, schema cookie), src/varint.rs (1–9 byte big-endian varints using all 8 bits of byte 9), src/btree.rs (bounded LRU Pager with hit/miss counters, recursive 0x05 interior and 0x0d leaf traversal with page-1 header offset, spec section 1.6 X/M/K overflow-page chain reassembly, and O(log N) binary-search find_by_rowid), src/record.rs (serial types 0..13+ for NULL, signed i8..i64, 0/1 constants, IEEE 754 f64, BLOB, UTF-8/16 TEXT), and a CLI inspector in src/main.rs.",
      "tradeoff": "Scoping strictly to read-only table B-Trees (0x05/0x0d) and main-file pages omits index B-Trees, WITHOUT ROWID tables, WAL journal replay, and writes, keeping every byte boundary auditable and zero-dependency.",
      "adr": {
        "code": "ADR-042",
        "title": "Verify binary file-format decoding directly against real sqlite3-generated databases",
        "decision": "Generate multi-level 512-byte-page databases with /usr/bin/sqlite3 in integration tests and assert row-for-row exact equality instead of testing solely against hand-crafted mock buffers.",
        "consequence": "Catches subtle spec edge cases such as page-1 100B header offsets, negative varint rowids, and multi-page overflow thresholds against production SQLite3 output."
      },
      "facts": [
        {
          "label": "On-disk format coverage",
          "items": [
            "100B SQLite3 header validation & 1–9B big-endian varint decoder",
            "All core serial types 0..13+ (i8..i64, f64, 0/1, BLOB, UTF-8/UTF-16)",
            "Interior (0x05) & leaf (0x0d) table B-Tree traversal + overflow chains",
            "Bounded LRU Pager with hit/miss stats & O(log N) rowid binary search"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Verified row-for-row against real /usr/bin/sqlite3 3.54.0 databases (565-row multi-level 512B trees + multi-page overflow chains, negative rowids, and corruption rejection): 11/11 tests passing and clippy -D warnings clean in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Intentionally read-only for table B-Trees (0x05/0x0d) and overflow chains; index B-Trees (0x02/0x0a), WITHOUT ROWID tables, -wal journal replay, and write/VACUUM operations are out of scope."
    },
    {
      "slug": "pgwire",
      "code": "DB-02",
      "name": "PgWire — PG v3.0 Codec & Pooler",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Database infrastructure engineer",
      "tagline": "Pure-std Rust PostgreSQL v3.0 wire-protocol codec (Startup, SSLRequest, Query, Parse/Bind/Execute/Sync, ReadyForQuery) and PgBouncer-style transaction connection pooler with live PostgreSQL 16 + psql CI verification and dirty-disconnect rollback isolation.",
      "stack": [
        "Rust",
        "std TcpListener",
        "PostgreSQL v3.0 Wire",
        "Transaction Pooler",
        "Live Postgres 16 CI",
        "Rollback Isolation"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/pgwire"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/pgwire",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/pgwire",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust PostgreSQL v3.0 wire codec, pgwire serve CLI, and PgBouncer-style transaction pooler verified against live PostgreSQL 16 + psql in CI (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Decodes bounded PostgreSQL v3.0 frames and pins pooled upstream sockets strictly across ReadyForQuery transaction boundaries, issuing ROLLBACK and discarding tainted backends on mid-tx disconnect.",
        "boundaryLabel": "Control: ReadyForQuery ('I'/'T'/'E') tx boundary",
        "nodes": [
          {
            "id": "client",
            "label": "PG v3.0 & psql Clients",
            "detail": "Startup / SSLRequest / Extended",
            "tier": "ingress"
          },
          {
            "id": "wire",
            "label": "Wire Codec",
            "detail": "4..16 MiB frames + ReadyForQuery",
            "tier": "control"
          },
          {
            "id": "pool",
            "label": "Tx Pooler & Proxy",
            "detail": "Condvar queue + ROLLBACK guard",
            "tier": "compute"
          },
          {
            "id": "backend",
            "label": "PostgreSQL 16 Backends",
            "detail": "pg_backend_pid() pinned reuse",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "client",
            "to": "wire",
            "label": "v3.0 frames"
          },
          {
            "from": "wire",
            "to": "pool",
            "label": "tx state 'I'/'T'/'E'"
          },
          {
            "from": "pool",
            "to": "backend",
            "label": "pin until Idle / discard dirty"
          }
        ]
      },
      "problem": "PostgreSQL spawns a heavy OS process per connection, causing memory exhaustion and lock contention when hundreds of serverless or application clients connect directly. Transaction-mode poolers must multiplex clients over a small backend pool without ever leaking uncommitted transaction state after a mid-transaction disconnect.",
      "architecture": "Pure-std Rust crate combining src/wire.rs (bounded 4..=16 MiB PostgreSQL v3.0 framing for SSLRequest -> 'N', StartupMessage, Simple Query 'Q', Extended Parse/Bind/Execute/Sync, Terminate 'X', and backend AuthenticationOk/ParameterStatus/BackendKeyData/RowDescription/DataRow/CommandComplete/ErrorResponse/ReadyForQuery), src/pool.rs (bounded Condvar checkout pool tracking ReadyForQuery 'I'/'T'/'E' state, exact PoolMetrics, and automatic ROLLBACK + tainted backend discard if a client drops while in 'T' or 'E'), src/proxy.rs (multi-threaded TCP PgProxy plus MockPgServer/PgClient), and a live pgwire serve CLI in src/main.rs verified against real PostgreSQL 16 and psql.",
      "tradeoff": "Pinning backends strictly on ReadyForQuery('I') boundaries maximizes socket reuse across clients, while discarding tainted sockets on dirty disconnect pays a reconnect cost to guarantee zero cross-client transaction leakage.",
      "adr": {
        "code": "ADR-043",
        "title": "Pin pooled backends strictly across ReadyForQuery boundaries and discard dirty disconnects",
        "decision": "Track protocol-level ReadyForQuery ('I'/'T'/'E') transitions in the proxy loop, return backends only on Idle ('I'), and send ROLLBACK before discarding any socket dropped in 'T' or 'E' state.",
        "consequence": "Prevents cross-tenant uncommitted state leaks while multiplexing 16 clients over 4 backends at 800x reuse and 8 live clients over 2 real Postgres 16 backends; session-scoped features like named prepared statements require transaction-pinned or future translated handling."
      },
      "facts": [
        {
          "label": "Live Postgres 16 CI & TCP E2E benchmark",
          "items": [
            "Live postgres:16 CI job (tests/postgres_interop.rs): 8 concurrent SSL-probing clients multiplexed over 2 real Postgres 16 backends verifying pg_backend_pid() pinning & reuse",
            "Dirty-disconnect uncommitted row isolation against real Postgres 16 + parameterized Extended Query (Parse/Bind/Execute/Sync returning 42) + live psql query routed through pgwire serve",
            "20,458 queries/s localhost TCP throughput (16 clients -> 4 backends, p50 = 1.06 ms, p99 = 3.22 ms, 800x socket reuse)",
            "Strict 4..=16 MiB wire bounds rejecting malformed or truncated frames safely"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "13/13 unit and localhost TCP E2E tests (tests/pooler_e2e.rs), 3/3 live PostgreSQL 16 interop tests (tests/postgres_interop.rs), live psql smoke test through pgwire serve, and clippy -D warnings clean in GitHub Actions CI."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Focused on PostgreSQL v3.0 wire framing and transaction-boundary pooling; SCRAM-SHA-256/MD5 auth, TLS termination, cross-backend prepared-statement translation, and COPY streaming are documented future extensions."
    },
    {
      "slug": "pcap-dissect",
      "code": "NET-02",
      "name": "PcapDissect — Zero-Copy TLS & JA4",
      "discipline": "Security engineering",
      "status": "Public · MIT · Green CI",
      "featured": true,
      "role": "Network security engineer",
      "tagline": "Zero-copy std::span C++20 libpcap/PCAPng, Ethernet/802.1Q VLAN, IPv4/IPv6 (with extension headers), bounded multi-segment TCP stream reassembly, and TLS 1.2/1.3 ClientHello SNI/ALPN/GREASE dissector with FIPS 180-4 SHA-256 JA4 and JA3 fingerprinting.",
      "stack": [
        "C++20",
        "std::span (zero-copy)",
        "libpcap / PCAPng",
        "IPv4 / IPv6 + Ext Headers",
        "TCP Reassembly + TLS JA4",
        "ASan / UBSan"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/pcap-dissect"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/pcap-dissect",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/pcap-dissect",
        "primaryLanguage": "C++",
        "note": "Public zero-copy C++20 libpcap/PCAPng + IPv4/IPv6 + bounded TCP reassembly + TLS 1.2/1.3 ClientHello dissector and FIPS SHA-256 JA4/JA3 fingerprinter (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Auto-detects libpcap and PCAPng captures with non-owning std::span views through Ethernet/VLAN, IPv4/IPv6 + extension headers, and bounded multi-segment TCP reassembly to compute GREASE-filtered JA3 and FIPS SHA-256 JA4 fingerprints.",
        "boundaryLabel": "Safety: Bounds-checked std::span + ASan/UBSan",
        "nodes": [
          {
            "id": "pcap",
            "label": "libpcap / PCAPng Reader",
            "detail": "CaptureReader SHB/IDB/EPB",
            "tier": "ingress"
          },
          {
            "id": "net",
            "label": "L2–L4 Dissector",
            "detail": "Eth/VLAN + IPv4/IPv6 + TCP",
            "tier": "control"
          },
          {
            "id": "tls",
            "label": "TCP Reassembly & TLS",
            "detail": "Multi-seg PQ ClientHello + SNI",
            "tier": "compute"
          },
          {
            "id": "ja4",
            "label": "SHA-256 JA4 / JA3",
            "detail": "FIPS 180-4 12-char digests",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "pcap",
            "to": "net",
            "label": "zero-copy frame"
          },
          {
            "from": "net",
            "to": "tls",
            "label": "TCP payload / reassembly"
          },
          {
            "from": "tls",
            "to": "ja4",
            "label": "sorted ciphers & exts"
          }
        ]
      },
      "problem": "Packet inspection parsers written with raw pointer arithmetic are a classic source of out-of-bounds reads and undefined behavior on hostile traffic, while post-quantum hybrid TLS 1.3 handshakes routinely split across multiple TCP segments and IPv6/PCAPng captures expose extension-header and alignment edge cases.",
      "architecture": "Header-only zero-dependency C++20 dissector compiled with -Wall -Wextra -Wpedantic -Werror: include/pcap.hpp (CaptureReader auto-detecting LE/BE us/ns classic libpcap and native PCAPng SHB/IDB/EPB blocks over std::span<const uint8_t>), include/net.hpp (Ethernet II 0x0800/0x86dd, single 802.1Q VLAN 0x8100, IPv4 IHL + padding trim, IPv6 40B fixed header + bounded Hop-by-Hop 0 / Routing 43 / Destination Options 60 traversal up to 8 hops + RFC 5952 formatting, and TCP slicing), include/reassembly.hpp (TlsReassembler with zero-copy single-segment fast path, wrap-safe 32-bit sequence out-of-order/overlap reassembly for split ~1800B PQ TLS 1.3 ClientHello records, and hard caps kMaxActiveFlows=1024, kMaxClientHelloRecord=16384), include/tls.hpp (TLS 1.2/1.3 ClientHello SNI/ALPN/GREASE/JA3/FoxIO JA4), and include/sha256.hpp (compact FIPS 180-4 SHA-256 verified against NIST vectors).",
      "tradeoff": "Using scalar pure-C++20 SHA-256 twice per ClientHello keeps the binary completely portable with zero crypto-library dependencies, trading peak JA4 hashing rate (0.51 Mpps) relative to raw zero-copy packet dissection (7.17 Mpps).",
      "adr": {
        "code": "ADR-044",
        "title": "Non-owning std::span parsing and bounded TCP reassembly verified under 1,000-mutant fuzzing and ASan/UBSan",
        "decision": "Use bounds-checked std::span subviews at every L2–L7 boundary, isolate multi-segment TCP reassembly behind hard flow/record memory caps, and fuzz prefix truncations plus 1,000 seeded bit-flip mutants under AddressSanitizer and UndefinedBehaviorSanitizer.",
        "consequence": "Guarantees zero out-of-bounds reads or UB across libpcap/PCAPng, IPv6 extension headers, and out-of-order PQ TLS 1.3 splits without copying single-segment packets; QinQ, IP fragment reassembly, and QUIC Initial remain cleanly scoped follow-ons."
      },
      "facts": [
        {
          "label": "Measured Apple M1 Pro throughput",
          "items": [
            "Zero-copy dissect only (CaptureReader + Eth/VLAN + IP + TCP + TLS): 7.17 Mpps / 17.90 Gbps (13.94 ms / 100k pkts)",
            "Full dissect + JA4 (2x pure-C++20 scalar FIPS SHA-256/pkt): 0.51 Mpps / 1.26 Gbps (197.41 ms / 100k pkts)",
            "Native PCAPng (SHB/IDB/EPB) + libpcap auto-detection, IPv6 (0x86dd) + bounded extension headers, and bounded out-of-order multi-segment TCP reassembly (~1800B PQ TLS 1.3 split across 3 segments)",
            "Prefix truncations + 1,000-mutant seeded bit-flip fuzz gauntlet clean under make test-san (ASan/UBSan, -Werror)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running make test && make test-san (ASan/UBSan with -std=c++20 -Wall -Wextra -Wpedantic -Werror) and ./build/pcap-dissect --bench."
        }
      ],
      "scopeNote": "Public MIT repository (pure C++20 stdlib, zero external libraries). Scoped to classic libpcap & PCAPng, Ethernet II / single 802.1Q VLAN, IPv4 & IPv6 (Hop-by-Hop, Routing, Destination Options), non-fragmented TCP with bounded multi-segment TLS ClientHello reassembly, and JA3/JA4 fingerprinting; double-tagged QinQ (0x88a8), IPv4/IPv6 fragment reassembly, and QUIC Initial dissection are documented next steps."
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
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Runs rootlessly on macOS and Linux over the deterministic lossy link; real OS TUN/TAP fd binding, DNS resolution, congestion control tuning, and TLS are not included."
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
      "scopeNote": "Public MIT repository (pure Rust std, zero external crates). Ships quantization, GGUF v3/safetensors serialization, static KV-cache, and sampling primitives; SIMD/Rayon thread pools, mmap file I/O, and full end-to-end transformer model execution are not included."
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
      "scopeNote": "Public MIT repository (zero external runtime dependencies, Node v24 native TypeScript + node:test). Extracted from the Cognify OS governance core as a standalone library; hosted web dashboards and npm registry publishing are separate from this core package."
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
      "status": "Public · MIT · Green CI",
      "role": "Quant systems engineer",
      "tagline": "Pure Python stdlib synchronous event-driven paper-trading engine: pluggable EMA/RSI evaluators, weighted quorum consensus router, exact Decimal PaperBroker, and proven bit-for-bit replay-to-paper parity.",
      "stack": [
        "Python 3.10+",
        "stdlib-only",
        "Synchronous EventBus",
        "Decimal PaperBroker",
        "EMA/RSI Evaluators",
        "Replay/Paper Parity"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/octo-pulse"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/octo-pulse",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/octo-pulse",
        "primaryLanguage": "Python",
        "note": "Public pure-stdlib Python synchronous EventBus, Decimal PaperBroker, consensus router, and exact replay-to-paper parity (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Validated candles flow through a single FIFO EventBus to warm-up-gated EMA/RSI evaluators, a weighted quorum ConsensusRouter, and an exact Decimal PaperBroker proving batch-vs-incremental parity.",
        "boundaryLabel": "Parity invariant: single FIFO EventBus for replay & paper",
        "nodes": [
          {
            "id": "events",
            "label": "FIFO EventBus",
            "detail": "events.py Candle/Signal/Fill",
            "tier": "ingress"
          },
          {
            "id": "consensus",
            "label": "Consensus Router",
            "detail": "consensus.py weighted quorum",
            "tier": "control"
          },
          {
            "id": "evals",
            "label": "EMA & RSI Evaluators",
            "detail": "evaluators.py NaN-safe [-1, 1]",
            "tier": "compute"
          },
          {
            "id": "broker",
            "label": "Decimal PaperBroker",
            "detail": "broker.py bps slippage + fees",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "events",
            "to": "evals",
            "label": "causal Candle"
          },
          {
            "from": "evals",
            "to": "consensus",
            "label": "bounded Signal"
          },
          {
            "from": "consensus",
            "to": "broker",
            "label": "OrderIntent -> Fill"
          }
        ]
      },
      "problem": "Most retail trading scripts mix market-data polling, indicator math, position sizing, and exchange REST calls in one monolithic loop — causing silent lookahead bias in backtests and mismatched fills when moved to paper trading.",
      "architecture": "Pure Python 3.10+ standard-library core separating validated Candle, Signal, OrderIntent, and Fill events on a deterministic FIFO EventBus (octo_pulse/events.py), warm-up-gated NaN-safe EmaCrossEvaluator and RsiRegimeEvaluator implementations scoring in [-1.0, 1.0] (octo_pulse/evaluators.py), a weighted ConsensusRouter enforcing a minimum agreement quorum to filter single-indicator flips (octo_pulse/consensus.py), and a Decimal PaperBroker simulating market/limit orders with bps slippage, maker/taker fees, position caps, and stop-loss triggers (octo_pulse/broker.py). octo_pulse/demo.py executes the same history in batch replay and incremental candle-by-candle modes and asserts exact equality.",
      "tradeoff": "Strict synchronous event dispatch and explicit warm-up gating add architectural scaffolding compared to quick notebook scripts, in exchange for eliminating lookahead bias and proving bit-for-bit parity between batch replay and incremental paper execution.",
      "adr": {
        "code": "ADR-QNT-01",
        "title": "Single synchronous EventBus across historical replay and paper-trading execution",
        "decision": "Force every evaluator and consensus router to consume strictly causal Candle events and emit OrderIntents to a Decimal PaperBroker over one FIFO EventBus.",
        "consequence": "Zero strategy code changes between batch replay and incremental paper mode; every simulated fill records exact Decimal fee and slippage decomposition."
      },
      "facts": [
        {
          "label": "Trading engine modules",
          "items": [
            "Validated Candle/Signal/OrderIntent/Fill FIFO EventBus (octo_pulse/events.py)",
            "Warm-up-gated, NaN-safe EmaCrossEvaluator & RsiRegimeEvaluator",
            "Weighted ConsensusRouter with minimum agreement quorum",
            "Exact Decimal PaperBroker with bps slippage, maker/taker fees, position caps & stop-loss"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running python3 -m unittest discover -v and python3 -m octo_pulse.demo asserting exact batch-replay vs. incremental paper-mode equality."
        }
      ],
      "scopeNote": "Public MIT repository (pure Python 3.10+ standard library, zero external dependencies). Proves exact backtest-to-paper parity on a single synchronous event bus; live exchange WebSockets, async I/O, and Postgres/Parquet storage are future adapters. Nothing here claims trading profitability."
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
      "name": "Sentinel Risk — Pre-Trade Risk & Kill-Switch Engine",
      "discipline": "Security engineering",
      "status": "Public · MIT · Green CI",
      "role": "Systems architect",
      "tagline": "Pure-std Rust out-of-band pre-trade risk firewall, kill-switch state machine, volatility halt guard, and idempotent exact-integer (i64) FIFO balance ledger.",
      "stack": [
        "Rust",
        "std-only",
        "Exact-Integer i64 Ledger",
        "Kill-Switch FSM",
        "Volatility Halts",
        "Idempotent Orders"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/sentinel-risk-exec"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/sentinel-risk-exec",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/sentinel-risk-exec",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust pre-trade risk firewall, kill-switch FSM, volatility halts, and i64 FIFO ledger (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Every OrderIntent passes through the pure-std Rust RiskFirewall enforcing notional/rate caps, volatility halts, drawdown kill-switches, and idempotent i64 FIFO ledger reconciliation.",
        "boundaryLabel": "Trust boundary: pure-std RiskFirewall + kill-switch FSM",
        "nodes": [
          {
            "id": "bot",
            "label": "Strategy Intent",
            "detail": "OrderIntent + client_order_id",
            "tier": "ingress"
          },
          {
            "id": "checks",
            "label": "Pre-Trade Firewall",
            "detail": "RiskFirewall / RiskConfig caps",
            "tier": "control"
          },
          {
            "id": "kill",
            "label": "Kill-Switch & Halts",
            "detail": "Running->Halted + max_price_move_bps",
            "tier": "compute"
          },
          {
            "id": "audit",
            "label": "Exact i64 Ledger",
            "detail": "FIFO lots + AuditEvent log",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "bot",
            "to": "checks",
            "label": "idempotent intent"
          },
          {
            "from": "checks",
            "to": "kill",
            "label": "watermark + price bps"
          },
          {
            "from": "kill",
            "to": "audit",
            "label": "Verdict + ReconciliationReport"
          }
        ]
      },
      "problem": "Embedding stop-loss and position-sizing checks inside the same strategy loop that generates signals means a single reconnect storm, stale quote, or logic bug can spam duplicate orders or blow past daily loss limits.",
      "architecture": "Pure Rust (std-only, edition 2024, zero external crates) implementing RiskFirewall and RiskConfig in src/lib.rs with sliding-window order rate limiting, per-symbol volatility halts on abrupt mark or order price jumps (max_price_move_bps), a drawdown kill-switch state machine (Running -> Halted { reason, watermark, equity }) requiring explicit operator reset_kill_switch, idempotent order intent and fill handling with RiskError::IdempotencyConflict, and checked i64 minor-unit balance and FIFO lot accounting with structured AuditEvent logs and reconciliation.",
      "tradeoff": "Isolating pre-trade checks and checked integer accounting outside strategy code adds an explicit boundary hop and operator reset discipline, in exchange for fail-closed guarantees that runaway strategy logic cannot bypass.",
      "adr": {
        "code": "ADR-QNT-03",
        "title": "Enforce risk limits and kill-switches outside strategy processes",
        "decision": "Isolate notional caps, volatility halts, duplicate-order idempotency, and daily drawdown halts in a pure-std Rust RiskFirewall with explicit operator unlock.",
        "consequence": "Strategy bugs fail closed into a Halted state with reconciled exact-integer balances instead of cascading into unhedged exposure."
      },
      "facts": [
        {
          "label": "Guardrail invariants",
          "items": [
            "Checked i64 minor-unit balance & FIFO lot ledger (zero floats)",
            "Kill-switch FSM (Running -> Halted) requiring explicit operator reset_kill_switch",
            "Per-symbol max_price_move_bps volatility halts & sliding-window rate limits",
            "Idempotent intent/fill deduplication with RiskError::IdempotencyConflict"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running cargo test, clippy, and the runnable src/main.rs pre-trade risk demonstration."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std-only, zero external crates). Ships the pre-trade risk firewall, kill-switch state machine, volatility halt guard, and exact-integer FIFO ledger; live Tokio, Postgres, Redis, and broker transports are intentionally deferred future adapters."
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
      "status": "Public · MIT · Green CI",
      "role": "ML systems engineer",
      "tagline": "Pure Python stdlib golden-dataset JSONL CI regression gate computing macro and per-query Recall@k, MRR, and NDCG@10 deltas with PR-ready Markdown diff reports and eval-gate.yml enforcement.",
      "stack": [
        "Python 3.10+",
        "stdlib-only",
        "JSONL CI Gate",
        "Recall@k / MRR / NDCG@10",
        "PR Markdown Diff",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/chronicle-eval"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/chronicle-eval",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/chronicle-eval",
        "primaryLanguage": "Python",
        "note": "Public pure-stdlib Python JSONL retrieval CI regression gate, PR Markdown diff reporter, and eval-gate.yml (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Exported JSONL retrieval runs are schema-validated for exact query-ID alignment, scored for macro and per-query IR regressions, and emitted as PR Markdown diffs with explicit exit codes.",
        "boundaryLabel": "Gate: eval-gate.yml JSONL regression check",
        "nodes": [
          {
            "id": "jsonl",
            "label": "JSONL Exports",
            "detail": "golden / baseline / candidate",
            "tier": "ingress"
          },
          {
            "id": "schema",
            "label": "Schema Validator",
            "detail": "schema.py unique IDs + alignment",
            "tier": "control"
          },
          {
            "id": "gate",
            "label": "IR Metric Gate",
            "detail": "gate.py Recall@k / MRR / NDCG",
            "tier": "compute"
          },
          {
            "id": "report",
            "label": "CLI & PR Diff",
            "detail": "cli.py exit 0/1/2 + Markdown",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "jsonl",
            "to": "schema",
            "label": "strict query-set check"
          },
          {
            "from": "schema",
            "to": "gate",
            "label": "validated runs"
          },
          {
            "from": "gate",
            "to": "report",
            "label": "eval-gate.yml report"
          }
        ]
      },
      "problem": "Retrieval pipelines degrade quietly whenever chunk widths, embedding models, or ranking parameters change. Teams without automated golden-dataset regression gates rely on anecdotal spot checks and merge silent recall drops into production.",
      "architecture": "Backend-agnostic pure Python 3.10+ stdlib package operating on exported JSONL retrieval runs from any search stack (pgvector, Qdrant, OpenSearch, or local indexes). chronicle_eval/schema.py validates JSONL structure, unique document IDs, and identical query_id sets across golden, baseline, and candidate files; chronicle_eval/gate.py computes macro and per-query Recall@k, MRR, and NDCG@10 against global or per-metric drop thresholds; chronicle_eval/cli.py enforces exit codes 0 (pass), 1 (regression), and 2 (invalid input) while emitting PR-ready Markdown diff tables verified in .github/workflows/eval-gate.yml.",
      "tradeoff": "Operating on exported JSONL snapshots requires an upstream retrieval export step and curated golden labels, but decouples CI quality gating from live database availability and keeps every PR comparison reproducible.",
      "adr": {
        "code": "ADR-008",
        "title": "Backend-agnostic JSONL CI regression gate over database-coupled test harnesses",
        "decision": "Validate and score exported golden, baseline, and candidate JSONL runs in pure Python stdlib with strict exit codes and PR Markdown diffs.",
        "consequence": "Works identically across pgvector, Qdrant, OpenSearch, or lexical engines without spinning up database containers inside every CI job."
      },
      "facts": [
        {
          "label": "Evaluation & gate controls",
          "items": [
            "Strict JSONL schema & query-set alignment validator (chronicle_eval/schema.py)",
            "Macro & per-query Recall@k, MRR, and NDCG@10 regression gate (chronicle_eval/gate.py)",
            "CLI exit codes (0 pass / 1 regression / 2 invalid input) + Markdown PR diff (cli.py)",
            "GitHub Actions eval-gate.yml workflow exercising pass & regression fixtures"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI (eval-gate.yml) running python3 -m unittest discover -v, chronicle_eval.demo, and CLI checks over golden, baseline, pass, and regression fixtures."
        }
      ],
      "scopeNote": "Public MIT repository (pure Python 3.10+ standard library, zero external dependencies). Operates strictly on exported JSONL retrieval files; live database indexing and query execution (pgvector, Qdrant, OpenSearch) are external to this package, and fixture scores are illustrative rather than universal model benchmarks."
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
      "status": "Public · MIT · Green CI",
      "live": true,
      "role": "Designer & engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript deterministic reference engines behind the live workbench: scoped policy evaluation, cosine retrieval gating, static input screening, and integer-tick double-entry order matching.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "Policy Engine",
        "Cosine Retrieval",
        "Static Input Guard",
        "Double-Entry Matcher"
      ],
      "links": [
        {
          "label": "Open the live workbench",
          "href": "https://portfolio-m-black.vercel.app/#lab"
        },
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/control-plane-lab"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/control-plane-lab",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/control-plane-lab",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS deterministic policy, cosine retrieval, static input guard, and double-entry matcher engines (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Four standalone zero-dependency TypeScript engines isolate defensive static input screening, SHA-256-hashed policy evaluation, thresholded cosine retrieval, and integer-tick double-entry order matching.",
        "boundaryLabel": "Core: 4 zero-dep deterministic TS engines",
        "nodes": [
          {
            "id": "guard",
            "label": "Static Input Guard",
            "detail": "src/guard.ts injection / SSRF / path",
            "tier": "ingress"
          },
          {
            "id": "policy",
            "label": "Policy Evaluator",
            "detail": "src/policy.ts ALLOW/APPROVAL/DENY",
            "tier": "control"
          },
          {
            "id": "retrieval",
            "label": "Cosine Retrieval",
            "detail": "src/retrieval.ts threshold + topK",
            "tier": "compute"
          },
          {
            "id": "matcher",
            "label": "Double-Entry Matcher",
            "detail": "src/matcher.ts Σ debits == Σ credits",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "guard",
            "to": "policy",
            "label": "screened request"
          },
          {
            "from": "policy",
            "to": "retrieval",
            "label": "authorized query"
          },
          {
            "from": "policy",
            "to": "matcher",
            "label": "approved order"
          }
        ]
      },
      "problem": "Agent and retrieval demos often hide the decision boundary inside prompts or framework code. This lab isolates the semantics: who is acting, which tool is called, whether policy allows it, which documents clear a similarity gate, and how a ledger remains balanced after a fill.",
      "architecture": "Standalone zero-dependency Node.js v24 native TypeScript package shipping four pure engines tested with node:test: src/policy.ts (ALLOW / REQUIRE_APPROVAL / DENY evaluation with role checks, required scopes, exact string/numeric bounds, SHA-256 policy hash, and deny-by-default fallback), src/retrieval.ts (cosine similarity with strict dimension, finite-value, and zero-norm guards plus deterministic threshold pruning and topK ranking), src/guard.ts (defensive static screening for prompt injection, hidden comment directives, SSRF literals, secret exfiltration, and path traversal), and src/matcher.ts (price-time integer-tick LIMIT/MARKET order book emitting balanced CASH and BASE double-entry legs verified Σ debits == Σ credits). The companion portfolio site hosts the interactive Next.js workbench UI separately.",
      "tradeoff": "The core is deliberately pure: no persistence, identity provider, model inference or network calls. It demonstrates decision semantics and testability, not throughput or production governance. A production deployment would need auth, policy storage, immutable audit persistence and provider adapters.",
      "adr": {
        "code": "ADR-036",
        "title": "Pure functions before platform adapters",
        "decision": "Keep policy, retrieval, input screening and ledger semantics in zero-dependency TypeScript, with the browser UI as a separate consumer rather than the source of truth.",
        "consequence": "Behaviour is deterministic and directly testable via node:test, while every production integration arrives explicitly as an adapter."
      },
      "facts": [
        {
          "label": "Deterministic engines",
          "items": [
            "Scoped policy evaluator with SHA-256 hash & deny-by-default fallback (src/policy.ts)",
            "Cosine retrieval with finite/dimension/zero-norm checks & topK pruning (src/retrieval.ts)",
            "Defensive static input screener for injection, SSRF, secrets & traversal (src/guard.ts)",
            "Integer-tick order book emitting balanced double-entry CASH/BASE legs (src/matcher.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test and src/demo.ts over all four engines; companion interactive UI live at portfolio-m-black.vercel.app/#lab."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Standalone engine package tested with node:test; the portfolio site hosts the interactive Next.js UI separately. Static guard is defensive screening only — pair with runtime isolation and egress controls."
    },
    {
      "slug": "multitenant-saas-starter",
      "code": "ARC-01",
      "name": "Multi-Tenant SaaS Starter with RLS",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Lead backend engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript multi-tenant authorization core (default-deny RBAC, TenantScopedStore, immutable audit log) paired with a companion PostgreSQL FORCE ROW LEVEL SECURITY migration.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "RBAC Matrix",
        "TenantScopedStore",
        "PostgreSQL FORCE RLS",
        "Append-Only Audit"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/multitenant-saas-starter"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/multitenant-saas-starter",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/multitenant-saas-starter",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS RBAC + TenantScopedStore and companion PostgreSQL FORCE RLS SQL migration (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Every operation requires a valid TenantContext checked against a default-deny RBAC matrix before touching tenant-partitioned state, mirrored by a companion PostgreSQL FORCE RLS migration.",
        "boundaryLabel": "Isolation: TenantContext + FORCE RLS SQL",
        "nodes": [
          {
            "id": "ctx",
            "label": "TenantContext",
            "detail": "tenantId + userId + role",
            "tier": "ingress"
          },
          {
            "id": "rbac",
            "label": "RBAC Policy Gate",
            "detail": "src/rbac.ts default-deny + escalation guard",
            "tier": "control"
          },
          {
            "id": "store",
            "label": "TenantScopedStore",
            "detail": "src/store.ts isolated partitions + audit",
            "tier": "compute"
          },
          {
            "id": "rls",
            "label": "Postgres FORCE RLS",
            "detail": "sql/001_rls.sql app.tenant_id + triggers",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "ctx",
            "to": "rbac",
            "label": "fail-closed context"
          },
          {
            "from": "rbac",
            "to": "store",
            "label": "authorized op"
          },
          {
            "from": "store",
            "to": "rls",
            "label": "companion SQL policy"
          }
        ]
      },
      "problem": "In multi-tenant SaaS platforms, application-level filtering where clauses are prone to human developer oversight, creating severe risks of cross-tenant data leaks. True enterprise tenant isolation requires fail-closed tenant boundaries paired with database-level RLS policies that hold regardless of application bugs.",
      "architecture": "Zero-dependency Node.js v24 TypeScript reference pairing an in-process isolation core with a companion PostgreSQL RLS migration: src/rbac.ts enforces a default-deny owner/admin/member/viewer matrix that rejects unknown roles, prototype keys, privilege escalation (admins cannot assign or demote owners), and last-owner removal; src/store.ts requires a valid TenantContext on every operation, partitions records and memberships by tenantId, returns frozen snapshots, and records every allow/deny decision in a per-tenant audit log; sql/001_rls.sql defines ENABLE and FORCE ROW LEVEL SECURITY keyed on current_setting('app.tenant_id', true)::uuid, tenant-scoped composite foreign keys, and append-only audit_logs triggers.",
      "tradeoff": "Failing closed on every operation and enforcing FORCE ROW LEVEL SECURITY adds explicit transaction-scoped session setup (SET LOCAL app.tenant_id under a NOSUPERUSER NOBYPASSRLS role), in exchange for structural cross-tenant isolation.",
      "adr": {
        "code": "ADR-037",
        "title": "Fail-closed TenantContext RBAC paired with PostgreSQL FORCE RLS",
        "decision": "Require validated TenantContext on every store operation and ship a companion PostgreSQL FORCE ROW LEVEL SECURITY migration with append-only audit triggers rather than ad-hoc ORM where-clauses.",
        "consequence": "Eliminates accidental cross-tenant leakage by default; production adapters must derive TenantContext strictly from verified server sessions."
      },
      "facts": [
        {
          "label": "Isolation & security primitives",
          "items": [
            "Default-deny RBAC matrix blocking escalation & last-owner removal (src/rbac.ts)",
            "Fail-closed TenantScopedStore with frozen snapshots & per-tenant audit log (src/store.ts)",
            "Companion sql/001_rls.sql with FORCE ROW LEVEL SECURITY & composite tenant FKs",
            "Append-only triggers blocking UPDATE, DELETE, and TRUNCATE on audit_logs"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across cross-tenant isolation, privilege-escalation, and fail-closed context suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript plus companion PostgreSQL RLS SQL). Next.js UI, live PostgreSQL/Drizzle runtime wiring, authentication/session provider, and Stripe billing are out-of-scope future adapters."
    },
    {
      "slug": "rag-eval-harness",
      "code": "EVAL-01",
      "name": "RAG Evaluation Harness",
      "discipline": "AI infrastructure",
      "status": "Public · MIT · Green CI",
      "role": "ML systems engineer",
      "tagline": "Zero-dependency Python 3.10+ offline RAG evaluation harness comparing character, word, and sentence chunkers via TF-IDF retrieval on Recall@k, Hit Rate@k, MRR, NDCG@k, and lexical citation faithfulness.",
      "stack": [
        "Python 3.10+",
        "stdlib-only",
        "TF-IDF Retriever",
        "Recall@k / MRR / NDCG@k",
        "Citation Faithfulness",
        "unittest"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/rag-eval-harness"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/rag-eval-harness",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/rag-eval-harness",
        "primaryLanguage": "Python",
        "note": "Public pure-stdlib Python RAG chunking and IR evaluation harness (Recall@k, MRR, NDCG@k, lexical faithfulness) (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Chunks corpus documents across three strategies, runs the pluggable Retriever protocol against fixed EvalCase sets, and computes exact IR and citation-faithfulness comparison tables.",
        "boundaryLabel": "Evaluation: Offline reproducible IR harness",
        "nodes": [
          {
            "id": "chunk",
            "label": "Chunking Pipeline",
            "detail": "char / word / sentence overlap",
            "tier": "ingress"
          },
          {
            "id": "ret",
            "label": "Retriever Protocol",
            "detail": "Stdlib TF-IDF baseline",
            "tier": "control"
          },
          {
            "id": "metrics",
            "label": "IR & Faithfulness",
            "detail": "Recall@k, MRR, NDCG@k",
            "tier": "compute"
          },
          {
            "id": "report",
            "label": "BenchmarkReport",
            "detail": "Side-by-side comparison table",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "chunk",
            "to": "ret",
            "label": "indexed spans"
          },
          {
            "from": "ret",
            "to": "metrics",
            "label": "doc_ids & contexts"
          },
          {
            "from": "metrics",
            "to": "report",
            "label": "deterministic scores"
          }
        ]
      },
      "problem": "RAG architectures frequently degrade silently when switching chunking boundaries or retrieval parameters, because teams lack deterministic, offline ground-truth evaluation suites to measure retrieval precision without flaky external API calls.",
      "architecture": "Dependency-free Python 3.10+ package split into rag_eval/chunking.py (fixed_char_chunk, fixed_word_chunk, and sentence_chunk with overlap validation), rag_eval/metrics.py (exact binary IR metrics recall_at_k, hit_rate_at_k, reciprocal_rank, ndcg_at_k, plus lexical citation_faithfulness), rag_eval/harness.py (EvalCase, RetrievalResult, BenchmarkReport, TfidfRetriever, pluggable Retriever protocol, evaluate_retriever, and format_comparison_table), and rag_eval/demo.py (self-contained 8-document corpus with 6 fixed QA cases).",
      "tradeoff": "Using a deterministic stdlib TF-IDF retriever and lexical faithfulness check eliminates neural semantic nuance in the baseline, in exchange for zero-dependency, bit-reproducible CI benchmarks behind a clean Retriever protocol.",
      "adr": {
        "code": "ADR-039",
        "title": "Multi-metric evaluation with versioned golden test sets",
        "decision": "Ground retrieval testing in fixed question-answer benchmark sets with deterministic offline IR and lexical faithfulness reporting behind a pluggable Retriever protocol.",
        "consequence": "Enables empirical, reproducible comparisons across chunking strategies in zero-network CI; live pgvector stores, neural embeddings, and LLM/NLI judges plug into the Retriever interface separately."
      },
      "facts": [
        {
          "label": "Evaluation primitives",
          "items": [
            "Three overlap-validated chunkers (char, word, sentence)",
            "Exact Recall@k, Hit Rate@k, MRR, and NDCG@k IR metrics",
            "Lexical citation_faithfulness baseline & comparison table formatter",
            "Pluggable Retriever protocol with stdlib TfidfRetriever & 8-doc demo"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running python3 -m unittest discover -v (tests/test_eval.py) and python3 -m rag_eval.demo."
        }
      ],
      "scopeNote": "Public MIT repository (pure Python 3.10+ stdlib, zero pip dependencies). Uses deterministic TF-IDF retrieval and lexical faithfulness baselines; live pgvector stores, neural embeddings, and NLI/LLM judges are out-of-scope adapters via the Retriever protocol."
    },
    {
      "slug": "realtime-ops-dashboard",
      "code": "OPS-01",
      "name": "Real-Time Operations Dashboard Core",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Full-stack engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript headless real-time operations core: topic EventBroker with Last-Event-ID ring replay and eviction gap detection, OptimisticStore rollback, and jittered ReconnectController.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "EventBroker + SSE",
        "Last-Event-ID Replay",
        "OptimisticStore",
        "Jittered Backoff"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/realtime-ops-dashboard"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/realtime-ops-dashboard",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/realtime-ops-dashboard",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS headless EventBroker, Last-Event-ID SSE replay, OptimisticStore rollback, and ReconnectController (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Headless EventBroker buffers per-topic SSE frames with exact eviction gap detection while the ReconnectController resumes via Last-Event-ID and OptimisticStore reconciles acks or rolls back rejects.",
        "boundaryLabel": "Resilience: Last-Event-ID gap check + rollback",
        "nodes": [
          {
            "id": "broker",
            "label": "Topic EventBroker",
            "detail": "src/broker.ts ring buffer + formatSSE",
            "tier": "ingress"
          },
          {
            "id": "reconnect",
            "label": "Reconnect FSM",
            "detail": "src/reconnect.ts jittered backoff",
            "tier": "control"
          },
          {
            "id": "opt",
            "label": "OptimisticStore<T>",
            "detail": "src/optimistic.ts ack / reject replay",
            "tier": "compute"
          },
          {
            "id": "replay",
            "label": "Replay & Gap Check",
            "detail": "replayFrom(topic, lastEventId)",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "broker",
            "to": "replay",
            "label": "monotonic event ID"
          },
          {
            "from": "reconnect",
            "to": "replay",
            "label": "Last-Event-ID resume"
          },
          {
            "from": "replay",
            "to": "opt",
            "label": "ack / reject reconcile"
          }
        ]
      },
      "problem": "Operational staff managing fast-moving order queues and live dispatches suffer when dashboards rely on periodic polling, which wastes server bandwidth, introduces stale state, and fails silently during intermittent network drops.",
      "architecture": "Headless zero-dependency Node.js v24 TypeScript core cleanly separating stream delivery, reconnection, and optimistic UI state: src/broker.ts implements EventBroker (topic pub/sub, monotonic event IDs, bounded per-topic ring buffer, formatSSE, and replayFrom(topic, lastEventId) setting gap = true only when unread events were evicted); src/optimistic.ts provides OptimisticStore<T> applying local mutations, reconciling ack(txId, serverState?), and rolling back reject(txId) while replaying remaining pending mutations over confirmed state; src/reconnect.ts implements a connected -> reconnecting -> disconnected FSM with bounded exponential backoff and injectable RNG for deterministic jitter.",
      "tradeoff": "Bounded per-topic replay buffers cap server memory at the cost of signalling a full resync (gap = true) when disconnected clients fall behind the ring horizon, eliminating silent missed updates.",
      "adr": {
        "code": "ADR-040",
        "title": "Bounded Last-Event-ID SSE replay and deterministic optimistic rollback over polling",
        "decision": "Buffer recent per-topic SSE events with explicit eviction gap detection and reconcile optimistic client mutations against server ack/reject responses.",
        "consequence": "Clients resume cleanly across brief drops without polling storms and recover deterministically from server rejections or ring evictions."
      },
      "facts": [
        {
          "label": "Headless real-time core",
          "items": [
            "EventBroker with bounded ring buffer, formatSSE & exact eviction gap flag (src/broker.ts)",
            "OptimisticStore<T> with local apply, server ack & reject rollback + replay (src/optimistic.ts)",
            "ReconnectController FSM with bounded exponential backoff & injectable jitter RNG (src/reconnect.ts)",
            "Runnable walkthrough covering replay, gap detection, rollback & backoff (src/demo.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across broker replay/gap detection, optimistic rollback, and deterministic reconnect suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Implements the headless real-time event broker, SSE replay buffer, optimistic state store, and reconnect controller; Next.js UI and Redis Pub/Sub backend are planned future adapters."
    },
    {
      "slug": "stripe-connect-marketplace",
      "code": "PAY-01",
      "name": "Stripe Connect Marketplace",
      "discipline": "Automation & commerce",
      "status": "Public · MIT · Green CI",
      "role": "Payments engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript marketplace payment primitives: Stripe-Signature HMAC verification with key rotation, BigInt exact-penny splits and refund proration, and connected-account onboarding FSM.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "Stripe HMAC-SHA256",
        "BigInt Minor Units",
        "Onboarding FSM",
        "Idempotent Webhooks"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/stripe-connect-marketplace"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/stripe-connect-marketplace",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/stripe-connect-marketplace",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS Stripe HMAC verifier with key rotation, BigInt exact-penny splits, and onboarding FSM (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Incoming Stripe-Signature webhooks pass multi-v1 HMAC and replay-window checks before BigInt exact-penny splitting, SHA-256 event deduplication, and active-account payout gating.",
        "boundaryLabel": "Invariant: platformNet + sellerPayout + processorFee === gross",
        "nodes": [
          {
            "id": "webhook",
            "label": "Stripe Webhook",
            "detail": "Stripe-Signature t=,v1= raw body",
            "tier": "ingress"
          },
          {
            "id": "hmac",
            "label": "HMAC & Replay Gate",
            "detail": "src/webhook.ts timingSafeEqual + rotation",
            "tier": "control"
          },
          {
            "id": "split",
            "label": "BigInt Split Engine",
            "detail": "src/split.ts half-up bps + proration",
            "tier": "compute"
          },
          {
            "id": "fsm",
            "label": "Marketplace & FSM",
            "detail": "src/marketplace.ts payout gate + dedup",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "webhook",
            "to": "hmac",
            "label": "multi-v1 + skew check"
          },
          {
            "from": "hmac",
            "to": "split",
            "label": "event.id + SHA-256"
          },
          {
            "from": "split",
            "to": "fsm",
            "label": "exact penny ledger"
          }
        ]
      },
      "problem": "Marketplace commerce requires splitting payments between sellers and platform fees, while webhook delivery guarantees at-least-once delivery. Network retries, key rotations, floating-point rounding drift, and out-of-order webhooks risk double-crediting merchants or mis-prorating partial refunds.",
      "architecture": "Zero-dependency Node.js v24 TypeScript core cleanly separating cryptographic verification, exact integer split math, and onboarding/payout state: src/webhook.ts signs and verifies Stripe-Signature headers (t=<unix>,v1=<hmac_sha256_hex> over `${t}.${rawBody}`) using crypto.timingSafeEqual with stale/future timestamp tolerance and multi-v1 key rotation; src/split.ts computes BigInt minor-unit fee splits with half-up basis-point rounding, strict conservation (platformNet + sellerPayout + processorFee === gross), and cumulative partial-refund reversal proration; src/marketplace.ts enforces a connected-account onboarding FSM (pending -> restricted | active -> disabled), idempotent event.id deduplication rejecting conflicting payload SHA-256 hashes, and active-status/balance payout gating.",
      "tradeoff": "Strict BigInt minor-unit accounting and SHA-256 payload conflict checking add explicit domain types over floating-point math, eliminating partial-refund penny drift and duplicate webhook credits.",
      "adr": {
        "code": "ADR-016",
        "title": "Exact BigInt minor-unit splits and SHA-256 idempotent webhook reconciliation",
        "decision": "Verify Stripe-Signature headers with timingSafeEqual and key rotation, compute all splits/refunds in BigInt minor units, and deduplicate webhooks by event.id plus payload SHA-256 hash before crediting balances.",
        "consequence": "Prevents duplicate merchant payouts, payload-tampering conflicts, and cumulative rounding drift across partial refunds."
      },
      "facts": [
        {
          "label": "Payment & reconciliation core",
          "items": [
            "Stripe-Signature HMAC-SHA256 verification with replay window & multi-v1 key rotation (src/webhook.ts)",
            "BigInt half-up bps splits & cumulative partial-refund proration (src/split.ts)",
            "Connected-account onboarding FSM & active-account payout gate (src/marketplace.ts)",
            "Idempotent event.id deduplication rejecting conflicting payload SHA-256 hashes"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across signature rotation, replay tolerance, penny conservation, partial-refund proration, and FSM payout suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Ships cryptographic webhook verification, exact BigInt split/refund accounting, onboarding FSM, and in-memory idempotent reconciliation; live Stripe HTTP API calls and persistent Postgres storage are out-of-scope future adapters."
    },
    {
      "slug": "observability-stack",
      "code": "TEL-01",
      "name": "Observability Telemetry Core",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "Systems & DevOps engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript telemetry primitives: strict W3C traceparent spans, secret-redacting JSON logger, Prometheus text exposition histograms, and multi-window SLO burn-rate alerter.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "W3C traceparent",
        "Redacting JSON Logger",
        "Prometheus Exposition",
        "SLO Burn-Rate"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/observability-stack"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/observability-stack",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/observability-stack",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS W3C traceparent tracer, redacting JSON logger, Prometheus metrics, and SLO burn-rate alerter (MIT · Green CI)"
      },
      "diagram": {
        "caption": "W3C traceparent contexts correlate span trees with recursively secret-redacted JSON logs, Prometheus text exposition histograms, and fast/slow multi-window SLO burn-rate alerts.",
        "boundaryLabel": "Telemetry: W3C traceparent + recursive redaction",
        "nodes": [
          {
            "id": "trace",
            "label": "W3C Trace Context",
            "detail": "src/trace.ts traceparent + spans",
            "tier": "ingress"
          },
          {
            "id": "logger",
            "label": "Redacting Logger",
            "detail": "src/logger.ts secret scrubber",
            "tier": "control"
          },
          {
            "id": "metrics",
            "label": "Metrics Registry",
            "detail": "src/metrics.ts Counter + Histogram",
            "tier": "compute"
          },
          {
            "id": "slo",
            "label": "SLO Burn Alerter",
            "detail": "src/slo.ts fast 14.4x / slow 6x",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "trace",
            "to": "logger",
            "label": "trace_id + span_id"
          },
          {
            "from": "trace",
            "to": "metrics",
            "label": "duration + error counts"
          },
          {
            "from": "metrics",
            "to": "slo",
            "label": "burn-rate windows"
          }
        ]
      },
      "problem": "Microservice and multi-runtime architectures make debugging latency bottlenecks and partial failures nearly impossible without standard trace context, secret-safe structured logs, histogram quantiles, and error-budget burn alerts.",
      "architecture": "Zero-dependency Node.js v24 TypeScript telemetry package shipping four composable primitives: src/trace.ts (strict version-00 lowercase-hex W3C traceparent parser/formatter rejecting all-zero IDs, child-context generator, and Span/Tracer tree recorder), src/logger.ts (Pino-style structured JSON logger injecting trace_id/span_id with recursive case-insensitive secret redaction across objects/arrays, circular-reference protection, and Error serialization), src/metrics.ts (Counter, Histogram with cumulative-bucket quantile(p) interpolation, and Prometheus text exposition formatter), and src/slo.ts (multi-window error-budget burn-rate alerter across fast 5m/1h 14.4x page and slow 30m/6h 6x ticket windows).",
      "tradeoff": "Building vendor-neutral W3C, JSON, and Prometheus primitives in-process keeps the library dependency-free and deterministic, deferring OTLP/HTTP collector transport and dashboard visualization to downstream sinks.",
      "adr": {
        "code": "ADR-017",
        "title": "Vendor-neutral W3C traceparent and Prometheus exposition primitives",
        "decision": "Implement standard W3C traceparent propagation, secret-redacting JSON logs, Prometheus text exposition, and multi-window SLO burn rates directly without proprietary APM agents.",
        "consequence": "Telemetry format stays portable across Prometheus, Jaeger, Grafana Tempo, or cloud collectors without locking application code to an external SDK."
      },
      "facts": [
        {
          "label": "Telemetry primitives",
          "items": [
            "Strict W3C traceparent parser/formatter & Tracer span tree (src/trace.ts)",
            "Structured JSON logger with recursive secret redaction & cycle safety (src/logger.ts)",
            "Prometheus text Counter/Histogram with interpolated quantile(p) (src/metrics.ts)",
            "Multi-window SLO burn-rate alerter (14.4x page / 6x ticket) (src/slo.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across W3C trace validation, recursive secret redaction, Prometheus exposition, and SLO burn-rate suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Ships the in-process telemetry primitives, Prometheus text formatter, and SLO burn-rate evaluator; Grafana dashboards, Jaeger storage, and OTLP/HTTP collector sinks are intentionally out-of-scope future transport adapters."
    },
    {
      "slug": "infra-preview-envs",
      "code": "INF-01",
      "name": "IaC & Ephemeral Preview Envs",
      "discipline": "Backend engineering",
      "status": "Public · MIT · Green CI",
      "role": "DevOps & cloud engineer",
      "tagline": "Zero-dependency Node v24 TypeScript PR preview environment planner: RFC-1123 SHA-256 branch slugifier, hard quota enforcement, TTL expiry reaping with pin protection, companion Terraform HCL stub, and GitHub Actions workflow.",
      "stack": [
        "TypeScript",
        "Node v24 Native TS",
        "RFC-1123 Slugifier",
        "Lifecycle Planner",
        "Terraform HCL Stub",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/infra-preview-envs"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/infra-preview-envs",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/infra-preview-envs",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node v24 TS PR preview planner, RFC-1123 slugifier, TTL reaper, companion Terraform stub & workflow (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Maps PR open/sync/close events through an RFC-1123 SHA-256 slugifier and quota/TTL-enforcing PreviewPlanner into a provider-agnostic Terraform HCL contract.",
        "boundaryLabel": "Control: Quota + TTL expiry guard",
        "nodes": [
          {
            "id": "pr",
            "label": "PR Lifecycle Event",
            "detail": "opened / sync / closed",
            "tier": "ingress"
          },
          {
            "id": "slug",
            "label": "RFC-1123 Slugifier",
            "detail": "DNS label + SHA-256 suffix",
            "tier": "control"
          },
          {
            "id": "planner",
            "label": "PreviewPlanner",
            "detail": "maxActiveEnvs + TTL reaper",
            "tier": "compute"
          },
          {
            "id": "tf",
            "label": "Terraform HCL Stub",
            "detail": "terraform_data contract",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "pr",
            "to": "slug",
            "label": "branch + PR ref"
          },
          {
            "from": "slug",
            "to": "planner",
            "label": "collision-safe slug"
          },
          {
            "from": "planner",
            "to": "tf",
            "label": "create / update / destroy"
          }
        ]
      },
      "problem": "Manual cloud resource provisioning causes environment drift, while sharing a single staging environment blocks pull requests and leaks unbounded preview environments when branches are abandoned without quota or TTL governance.",
      "architecture": "Dependency-free Node v24 erasable TypeScript core pairing src/slug.ts (deterministic RFC-1123 DNS-label slugifier with SHA-256 short-hash suffixes preventing branch collisions) and src/lifecycle.ts (in-memory PreviewPlanner implementing planCreate, planUpdate, planDestroy, hard maxActiveEnvs QuotaExceededError enforcement, and findExpired TTL reaping with pinned protection), alongside companion provider-agnostic Terraform HCL stubs (infra/variables.tf, infra/main.tf using terraform_data) and .github/workflows/preview.yml.",
      "tradeoff": "Separating deterministic slugging, quota enforcement, and TTL planning from live cloud provider APIs keeps lifecycle policies exhaustively unit-testable in CI, while requiring provider-specific Terraform resources to be wired for real deployments.",
      "adr": {
        "code": "ADR-018",
        "title": "Ephemeral preview deployments per pull request",
        "decision": "Encode deterministic RFC-1123 slugging, active-environment quotas, and TTL expiry planning in a testable control module paired with parameterized Terraform HCL and GitHub Actions.",
        "consequence": "Prevents branch slug collisions and runaway idle environments before touching cloud credentials; live container builds, DNS updates, and terraform apply remain provider-wiring steps."
      },
      "facts": [
        {
          "label": "Planner & IaC modules",
          "items": [
            "RFC-1123 DNS-label slugifier with SHA-256 short-hash deduplication",
            "PreviewPlanner with maxActiveEnvs quota guard & pinned TTL reaping",
            "Companion Terraform HCL stub (infra/main.tf & infra/variables.tf)",
            "GitHub Actions PR lifecycle workflow (.github/workflows/preview.yml)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running Node v24 node --test (tests/preview.test.ts) and node src/demo.ts covering slugging, quota errors, TTL reaping, and HCL/workflow sanity checks."
        }
      ],
      "scopeNote": "Public MIT repository (zero npm dependencies, Node v24 native TypeScript + Terraform HCL stub). Live cloud API calls, image builds, DNS mutations, and terraform init/apply are intentionally not executed here; infra/main.tf uses terraform_data as a provider-agnostic stub."
    },
    {
      "slug": "offline-sync-engine",
      "code": "DAT-01",
      "name": "Offline-First Sync Engine",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Frontend & distributed systems engineer",
      "tagline": "Zero-dependency Node v24 TypeScript local-first sync core: immutable version vectors, idempotent mutation queue with persistent tombstones, contiguous per-origin delta cursors, and commutative total-order conflict merge.",
      "stack": [
        "TypeScript",
        "Node v24 Native TS",
        "Version Vectors",
        "Mutation Queue",
        "Tombstones",
        "node:test"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/offline-sync-engine"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/offline-sync-engine",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/offline-sync-engine",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node v24 TS version-vector sync node, idempotent mutation queue, and commutative conflict merge (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Applies local mutations immediately with clock-skew-safe wall timestamps, tracks causality via immutable version vectors, and exchanges contiguous per-origin delta batches across StorageAdapter.",
        "boundaryLabel": "Convergence: Total order (wallTsMs, nodeId, id)",
        "nodes": [
          {
            "id": "node",
            "label": "SyncNode Writes",
            "detail": "Local apply + skew-safe wallTs",
            "tier": "ingress"
          },
          {
            "id": "vclock",
            "label": "Version Vectors",
            "detail": "tick / merge / partial-order",
            "tier": "control"
          },
          {
            "id": "queue",
            "label": "MutationQueue",
            "detail": "Idempotent ID + tombstones",
            "tier": "compute"
          },
          {
            "id": "storage",
            "label": "StorageAdapter",
            "detail": "MemoryStorage + delta cursors",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "node",
            "to": "vclock",
            "label": "tick origin clock"
          },
          {
            "from": "vclock",
            "to": "queue",
            "label": "causal mutation"
          },
          {
            "from": "queue",
            "to": "storage",
            "label": "commutative merge"
          }
        ]
      },
      "problem": "Applications built around always-online request/response APIs drop unsaved writes during partitions and diverge when concurrent offline edits replay out of order or under client clock skew.",
      "architecture": "Zero-dependency Node v24 native TypeScript library organized into src/vclock.ts (immutable tick, merge, and partial-order compare returning before | after | equal | concurrent), src/store.ts (pluggable StorageAdapter interface, MemoryStorage reference implementation, and MutationQueue with idempotent mutation-ID deduplication and persistent tombstone deletes), and src/sync.ts (SyncNode applying local writes immediately, advancing implicit wallTsMs past maxWallTs + 1 to survive clock skew, generating delta batches via contiguous per-origin cursors so out-of-order replay never drops writes, and merging concurrent updates/tombstones under a strict commutative, associative, idempotent total order on (wallTsMs, nodeId, id)).",
      "tradeoff": "Retaining persistent tombstones and contiguous per-origin cursors increases metadata footprint relative to naive last-write-wins overwrites, but guarantees mathematical convergence across arbitrary replay orderings and offline partitions.",
      "adr": {
        "code": "ADR-020",
        "title": "Mutation queue with version-vector causality and total-order conflict resolution",
        "decision": "Apply writes immediately through a pluggable StorageAdapter and MutationQueue, tracking causality with version vectors and breaking concurrent ties deterministically on (wallTsMs, nodeId, id).",
        "consequence": "Guarantees commutative, associative, idempotent convergence across offline clients; IndexedDB, Web Worker, and Postgres server transports plug in as separate StorageAdapter/transport layers."
      },
      "facts": [
        {
          "label": "Engine capabilities",
          "items": [
            "Immutable version vectors (tick, merge, partial-order compare)",
            "Idempotent MutationQueue with persistent tombstone deletes",
            "Contiguous per-origin delta cursors surviving out-of-order replay",
            "Skew-safe total-order merge on (wallTsMs, nodeId, id) over StorageAdapter"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running Node v24 node --test and npm run demo verifying offline partitions, concurrent merges, and deterministic convergence."
        }
      ],
      "scopeNote": "Public MIT repository (zero npm dependencies, Node v24 native TypeScript). Ships StorageAdapter with MemoryStorage as the reference implementation; IndexedDB persistence, Web Worker bridging, and a Postgres server transport are intentionally deferred adapters."
    },
    {
      "slug": "background-job-system",
      "code": "QUE-01",
      "name": "Resilient Background Job Queue",
      "discipline": "Automation & commerce",
      "status": "Public · MIT · Green CI",
      "role": "Backend systems engineer",
      "tagline": "Zero-dependency Node v24 TypeScript background job scheduler and dead-letter queue: idempotent enqueue deduplication, worker lease ownership with expiry reclaim, bounded equal-jitter backoff, and safe DLQ requeue.",
      "stack": [
        "TypeScript",
        "Node v24 Native TS",
        "Worker Leases",
        "Idempotency Keys",
        "Equal-Jitter Backoff",
        "Dead-Letter Queue"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/background-job-system"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/background-job-system",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/background-job-system",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node v24 TS in-memory job scheduler, lease manager, equal-jitter backoff, and DLQ engine (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Deduplicates enqueued tasks by idempotencyKey, grants time-bounded worker leases with ownership checks, retries with bounded equal jitter, and isolates exhausted jobs in the DLQ.",
        "boundaryLabel": "State: queued -> running -> completed | dead_letter",
        "nodes": [
          {
            "id": "enqueue",
            "label": "Idempotent Enqueue",
            "detail": "Unique idempotencyKey dedup",
            "tier": "ingress"
          },
          {
            "id": "lease",
            "label": "Worker Lease Guard",
            "detail": "claim() + expiry reclaim",
            "tier": "control"
          },
          {
            "id": "backoff",
            "label": "Retry & Backoff",
            "detail": "Equal jitter [exp/2, exp]",
            "tier": "compute"
          },
          {
            "id": "dlq",
            "label": "Dead-Letter Queue",
            "detail": "listDlq() + requeueDlq()",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "enqueue",
            "to": "lease",
            "label": "queued job"
          },
          {
            "from": "lease",
            "to": "backoff",
            "label": "fail / expired lease"
          },
          {
            "from": "backoff",
            "to": "dlq",
            "label": "maxAttempts reached"
          }
        ]
      },
      "problem": "Asynchronous workloads like webhook dispatch and report generation face intermittent downstream outages and worker crashes. Without idempotent enqueueing, strict lease ownership, and dead-letter isolation, retries duplicate side effects or lose failed jobs.",
      "architecture": "Zero-dependency Node v24 native TypeScript (erasable syntax) job state machine implementing unique idempotencyKey deduplication (returning existing jobId with deduplicated: true), queued -> running (leased) -> completed | queued (backoff retry) | dead_letter transitions, claim(workerId, nowMs, leaseMs) with automatic expired-lease reclamation and maxAttempts DLQ promotion, stale-worker rejection in complete()/fail(), computeBackoffMs(attempt, baseMs, maxMs, jitterFn) for deterministic bounded equal jitter [exp/2, exp], and listDlq()/requeueDlq() operator recovery.",
      "tradeoff": "Validating the scheduler state machine in-memory with injectable clocks and jitter functions keeps lease races and retry boundaries 100% deterministic in tests, while deferring multi-process durability to future Redis/PostgreSQL backends.",
      "adr": {
        "code": "ADR-021",
        "title": "Idempotency keys, lease ownership guards, and dead-letter queue isolation",
        "decision": "Enforce unique idempotency keys on enqueue, reject completions from stale lease holders, and route jobs exhausting maxAttempts on failure or lease expiry to an inspectable DLQ.",
        "consequence": "Prevents duplicate scheduling and stale-worker corruption while making retries and DLQ replay deterministically testable; cross-process persistence requires a durable store adapter."
      },
      "facts": [
        {
          "label": "Queue mechanics",
          "items": [
            "Unique idempotencyKey deduplication returning existing jobId",
            "Lease-based claim() with expiry reclaim & stale-worker ownership rejection",
            "Bounded equal-jitter exponential backoff ([exp/2, exp]) with injectable RNG",
            "Dead-Letter Queue inspection (listDlq) and safe attempt-reset requeue"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running Node v24 node --test and npm run demo across deduplication, lease expiry, stale-worker rejection, backoff bounds, and DLQ requeue."
        }
      ],
      "scopeNote": "Public MIT repository (zero npm dependencies, Node v24 native TypeScript). In-memory single-process scheduler and DLQ core for architecture validation; Redis/BullMQ and PostgreSQL persistence adapters and multi-process coordination are future backends."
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
      "status": "Public · MIT · Green CI",
      "role": "Search & retrieval engineer",
      "tagline": "Pure-stdlib Python 3.10+ hybrid search engine combining Okapi BM25, exact cosine vector similarity, and Reciprocal Rank Fusion (RRF), paired with a companion PostgreSQL tsvector + pgvector HNSW SQL query.",
      "stack": [
        "Python 3.10+",
        "stdlib-only",
        "Okapi BM25",
        "Cosine Similarity",
        "Reciprocal Rank Fusion",
        "PostgreSQL / pgvector SQL"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/vector-hybrid-search"
        },
        {
          "label": "Hybrid RRF SQL",
          "href": "https://github.com/mueezahmed455/vector-hybrid-search/blob/main/sql/hybrid_rrf.sql"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/vector-hybrid-search",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/vector-hybrid-search",
        "primaryLanguage": "Python",
        "note": "Public pure-stdlib Python Okapi BM25 + exact cosine + RRF search engine and companion pgvector SQL (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Scores queries in parallel across Okapi BM25 and exact cosine vector search, merges rankings via duplicate-safe RRF, and mirrors the fusion contract in sql/hybrid_rrf.sql.",
        "boundaryLabel": "Ranking: BM25 + Cosine -> RRF (k=60)",
        "nodes": [
          {
            "id": "bm25",
            "label": "Okapi BM25 Index",
            "detail": "k1=1.5, b=0.75 lexical rank",
            "tier": "ingress"
          },
          {
            "id": "vec",
            "label": "Cosine Vector Store",
            "detail": "Fixed-dim finiteness + norm",
            "tier": "control"
          },
          {
            "id": "rrf",
            "label": "RRF Fusion Engine",
            "detail": "1/(k+r) + deterministic ties",
            "tier": "compute"
          },
          {
            "id": "sql",
            "label": "HybridIndex & SQL",
            "detail": "Companion pgvector + GIN SQL",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "bm25",
            "to": "rrf",
            "label": "lexical ranks"
          },
          {
            "from": "vec",
            "to": "rrf",
            "label": "dense ranks"
          },
          {
            "from": "rrf",
            "to": "sql",
            "label": "top-k + SQL contract"
          }
        ]
      },
      "problem": "Dense vector embeddings excel at semantic concepts but frequently miss exact keywords, acronyms, and identifiers, while lexical BM25 understands exact tokens but misses semantic synonyms. Retrieval systems need a reproducible fusion layer across both.",
      "architecture": "Pure-stdlib Python 3.10+ engine spanning hybrid_search/bm25.py (Okapi BM25 with k1=1.5, b=0.75, non-negative IDF, and deterministic doc_id tie-breaking), hybrid_search/vector.py (exact fixed-dimension cosine similarity with strict dimension, finiteness, and zero-norm validation), hybrid_search/fusion.py (reciprocal_rank_fusion with duplicate-ID protection, optional weights, and deterministic tie-breaking), hybrid_search/index.py (HybridIndex supporting hybrid | bm25 | vector modes), and a companion parameterized PostgreSQL tsvector GIN + pgvector HNSW query in sql/hybrid_rrf.sql.",
      "tradeoff": "Running both lexical and dense scoring plus rank fusion does more work per query than a single index, and exact in-memory cosine scans scale linearly, in exchange for verifiable hybrid ranking semantics with zero external dependencies.",
      "adr": {
        "code": "ADR-023",
        "title": "Rank-based Reciprocal Rank Fusion over brittle raw-score normalization",
        "decision": "Combine Okapi BM25 and cosine similarity using rank positions via Reciprocal Rank Fusion (k=60) in both the pure-stdlib Python engine and the companion PostgreSQL tsvector + pgvector SQL template.",
        "consequence": "Avoids fragile cross-signal score calibration while outperforming BM25-only and vector-only retrieval; live PostgreSQL execution, neural embedding generation, and ANN indexing plug in outside the core."
      },
      "facts": [
        {
          "label": "Search modules",
          "items": [
            "Okapi BM25 (k1=1.5, b=0.75) with deterministic doc_id tie-breaking",
            "Exact fixed-dimension cosine store with finiteness & zero-norm guards",
            "Duplicate-safe Reciprocal Rank Fusion (k=60) with optional weights",
            "Companion PostgreSQL tsvector GIN + pgvector HNSW query (sql/hybrid_rrf.sql)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running python3 -m unittest discover -v (tests/test_hybrid_search.py) and python3 -m hybrid_search.demo."
        }
      ],
      "scopeNote": "Public MIT repository (pure Python 3.10+ stdlib + companion sql/hybrid_rrf.sql). Ships the in-memory BM25 + exact cosine + RRF engine and SQL template; live PostgreSQL execution, neural embeddings, and ANN index engines are pluggable adapters."
    },
    {
      "slug": "developer-cli-tool",
      "code": "CLI-01",
      "name": "Developer CLI Tool (devctl)",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Tooling & CLI engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript CLI framework and runnable devctl utility: strict argument parser, layered config loader, NO_COLOR ANSI helper, and single-source bash/zsh/fish completions.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "Strict Arg Parser",
        "Layered Config",
        "NO_COLOR ANSI",
        "bash/zsh/fish Completions"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/developer-cli-tool"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/developer-cli-tool",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/developer-cli-tool",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS CLI framework (devctl) with strict parser, layered config, and bash/zsh/fish completions (MIT · Green CI)"
      },
      "diagram": {
        "caption": "A single declarative CLI_SPEC drives strict argument parsing, layered defaults/rc/env/CLI configuration validation, NO_COLOR-aware ANSI formatting, and bash/zsh/fish completion generation.",
        "boundaryLabel": "Zero deps: Node 24 stdlib + single CliSpec",
        "nodes": [
          {
            "id": "argv",
            "label": "CLI Entrypoint",
            "detail": "src/cli.ts devctl subcommands",
            "tier": "ingress"
          },
          {
            "id": "parser",
            "label": "Strict Arg Parser",
            "detail": "src/parser.ts flags, types, choices",
            "tier": "control"
          },
          {
            "id": "config",
            "label": "Layered Config",
            "detail": "src/config.ts defaults < rc < env < flags",
            "tier": "compute"
          },
          {
            "id": "out",
            "label": "Color & Completions",
            "detail": "src/color.ts + src/completions.ts",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "argv",
            "to": "parser",
            "label": "raw argv + CliSpec"
          },
          {
            "from": "parser",
            "to": "config",
            "label": "validated flags"
          },
          {
            "from": "config",
            "to": "out",
            "label": "NO_COLOR + bash/zsh/fish"
          }
        ]
      },
      "problem": "Developer workflows often stall due to repetitive manual terminal commands, inconsistent team configuration files, and bloated CLI wrappers whose shell completions drift away from actual subcommand flags.",
      "architecture": "Dependency-free Node.js v24 native TypeScript CLI framework using only Node standard-library modules (node:fs, node:path, node:url, node:child_process, node:test). src/parser.ts parses subcommands, --flag=value, --flag value, short flags, boolean bundles, -- separators, and required/type/choice constraints; src/config.ts merges defaults < .devctlrc.json < env vars < CLI flags with explicit JSON error reporting; src/color.ts honors NO_COLOR, FORCE_COLOR, and isTTY; src/completions.ts generates bash, zsh, and fish scripts directly from CLI_SPEC; src/cli.ts exposes the runnable devctl tool.",
      "tradeoff": "Building a minimal framework tailored to devctl without Commander, Chalk, async plugin middleware, or YAML loaders eliminates npm install and dependency bloat at the cost of keeping configuration JSON-only.",
      "adr": {
        "code": "ADR-024",
        "title": "Single-source declarative CliSpec over third-party CLI frameworks",
        "decision": "Drive parsing, help output, and bash/zsh/fish completion generation from one typed CliSpec on Node.js v24 native TypeScript with zero npm dependencies.",
        "consequence": "Completions and help text never drift from flag definitions, and the CLI runs directly on Node 24 without a build or dependency tree."
      },
      "facts": [
        {
          "label": "CLI modules",
          "items": [
            "Strict subcommand, flag-bundle, type & choice parser (src/parser.ts)",
            "Layered defaults < .devctlrc.json < env < CLI config loader (src/config.ts)",
            "NO_COLOR / FORCE_COLOR / isTTY ANSI helper (src/color.ts)",
            "Single-source bash, zsh, and fish completion generators (src/completions.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test unit and end-to-end devctl CLI suites plus demo execution with zero external packages."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Ships the standalone devctl framework and utility; no Commander, Chalk, async plugin middleware, YAML loader, or npm registry package publication is claimed."
    },
    {
      "slug": "accessible-design-system",
      "code": "DS-01",
      "name": "Accessible Design System Core",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Frontend systems engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript accessibility core: exact WCAG 2.1 relative-luminance contrast engine, 42/42 AA-verified light/dark semantic tokens, CSS variable emitter, and roving-tabindex / focus-trap state machines.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "WCAG 2.1 Luminance",
        "42/42 AA Tokens",
        "CSS Custom Properties",
        "Roving Tabindex / Focus Trap"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/accessible-design-system"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/accessible-design-system",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/accessible-design-system",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS WCAG 2.1 contrast engine, 42/42 AA tokens, CSS emitter, and roving-tabindex/focus-trap core (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Semantic light/dark color palettes are audited against exact WCAG 2.1 sRGB luminance math (42/42 AA pairs) alongside headless roving-tabindex, focus-trap, and accessible-name ARIA helpers.",
        "boundaryLabel": "Gate: exact WCAG 2.1 luminance + ARIA names",
        "nodes": [
          {
            "id": "tokens",
            "label": "Semantic Tokens",
            "detail": "src/tokens.ts light/dark + scales",
            "tier": "ingress"
          },
          {
            "id": "contrast",
            "label": "WCAG 2.1 Engine",
            "detail": "src/contrast.ts sRGB luminance + AA/AAA",
            "tier": "control"
          },
          {
            "id": "a11y",
            "label": "ARIA State Machines",
            "detail": "src/a11y.ts roving tabindex + focus trap",
            "tier": "compute"
          },
          {
            "id": "emit",
            "label": "CSS & HTML Output",
            "detail": "emitCssVariables + ARIA snippets",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "tokens",
            "to": "contrast",
            "label": "42/42 AA pair audit"
          },
          {
            "from": "tokens",
            "to": "emit",
            "label": "--ds-* CSS vars"
          },
          {
            "from": "a11y",
            "to": "emit",
            "label": "named button/dialog HTML"
          }
        ]
      },
      "problem": "Fast-moving engineering teams build inconsistent, inaccessible user interfaces whose color pairs silently fail WCAG contrast floors, lose keyboard focus inside dialogs, or ship unlabeled icon-only buttons.",
      "architecture": "Framework-agnostic zero-dependency Node.js v24 TypeScript core shipping three verified modules: src/contrast.ts (#RGB/#RRGGBB parser, sRGB linearization, exact relative-luminance contrast ratio (L1 + 0.05) / (L2 + 0.05), and AA/AAA normal & large checks), src/tokens.ts (light and dark semantic palettes, spacing/radius/typography scales, emitCssVariables() emitting --ds-* custom properties, and auditTokenContrast() auditing all 42 light+dark pairs against WCAG AA), and src/a11y.ts (rovingTabindexStep(), focusTrapStep(), renderAriaProps() enforcing required accessible names on icon-only buttons and dialogs, plus renderButtonHtml() and renderDialogHtml()).",
      "tradeoff": "Isolating contrast math, token palettes, and ARIA keyboard state machines in a pure TypeScript core leaves React/DOM bindings to consumer wrappers, in exchange for deterministic, framework-agnostic unit verification.",
      "adr": {
        "code": "ADR-025",
        "title": "Framework-agnostic WCAG 2.1 contrast and ARIA state core over UI-library lock-in",
        "decision": "Verify all token contrast pairs with exact sRGB relative-luminance math and implement roving tabindex, focus trapping, and accessible-name guards as pure TypeScript functions.",
        "consequence": "Every theme pair (42/42 AA) and keyboard transition is enforced in fast unit tests without requiring a browser runtime or third-party UI library."
      },
      "facts": [
        {
          "label": "Accessibility & token core",
          "items": [
            "Exact WCAG 2.1 sRGB relative-luminance contrast engine (AA/AAA normal & large)",
            "42/42 AA-passing light & dark semantic token pairs + --ds-* CSS emitter (src/tokens.ts)",
            "Headless rovingTabindexStep() & focusTrapStep() keyboard state machines (src/a11y.ts)",
            "renderAriaProps() enforcing required accessible names on icon-only buttons & dialogs"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test verifying WCAG luminance ratios, 42/42 AA token compliance, focus-trap cycling, and ARIA name guards plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Ships the framework-agnostic WCAG 2.1 contrast engine, semantic tokens, CSS custom-property emitter, and ARIA keyboard state machines; React, Radix, Storybook, Playwright, and axe-core integrations are intentionally out of scope."
    },
    {
      "slug": "realtime-collaborative-editor",
      "code": "COL-01",
      "name": "Real-Time Collaborative Editor Core",
      "discipline": "Product engineering",
      "status": "Public · MIT · Green CI",
      "role": "Full-stack engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript collaborative text core: from-scratch RGA (Replicated Growable Array) sequence CRDT with Lamport tie-breaking, out-of-order buffering, and TTL presence awareness.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "RGA Sequence CRDT",
        "Lamport Clocks",
        "TTL Presence",
        "node:test"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/realtime-collaborative-editor"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/realtime-collaborative-editor",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/realtime-collaborative-editor",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS from-scratch RGA sequence CRDT with out-of-order buffering and TTL presence (MIT · Green CI)"
      },
      "diagram": {
        "caption": "From-scratch RGA sequence CRDT buffers out-of-order edits, resolves concurrent inserts via deterministic Lamport/siteId ordering, and tracks ephemeral cursors with TTL expiry.",
        "boundaryLabel": "Convergence: RGA CRDT + Lamport tie-break",
        "nodes": [
          {
            "id": "ops",
            "label": "Peer Edit Ops",
            "detail": "InsertOp / DeleteOp + Lamport ID",
            "tier": "ingress"
          },
          {
            "id": "buffer",
            "label": "Causal Buffer",
            "detail": "src/rga.ts out-of-order queue",
            "tier": "control"
          },
          {
            "id": "rga",
            "label": "RGA Sequence CRDT",
            "detail": "Lamport/siteId tie-break + tombstones",
            "tier": "compute"
          },
          {
            "id": "presence",
            "label": "TTL Presence State",
            "detail": "src/presence.ts cursor expiry",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "ops",
            "to": "buffer",
            "label": "unseen parent/target"
          },
          {
            "from": "buffer",
            "to": "rga",
            "label": "iterative causal flush"
          },
          {
            "from": "rga",
            "to": "presence",
            "label": "converged text + cursors"
          }
        ]
      },
      "problem": "Concurrent multi-user document editing without central lockstep arbitration causes race conditions, overwritten keystrokes, and out-of-order text corruption when network packets arrive shuffled or duplicated.",
      "architecture": "Zero-dependency Node.js v24 TypeScript core implementing a from-scratch RGA (Replicated Growable Array) sequence CRDT rather than wrapping Yjs or Automerge. src/rga.ts assigns Lamport IDs { counter, siteId }, emits causal InsertOp and idempotent tombstone DeleteOp records, enforces deterministic tie-breaking (higher Lamport counter, then higher siteId in UTF-16 code-unit order) for strong eventual consistency, and buffers out-of-order operations until their parentId or targetId arrives before flushing dependent chains iteratively. src/presence.ts provides PresenceManager for cursor/selection tracking with TTL expiry and stale-update rejection.",
      "tradeoff": "Retaining tombstones and causal identifiers increases memory overhead compared to plain strings, but guarantees peer convergence under arbitrary packet reordering, duplication, or offline partitions without a central lock server.",
      "adr": {
        "code": "ADR-026",
        "title": "From-scratch RGA sequence CRDT over opaque wrappers or central OT",
        "decision": "Implement RGA Lamport ordering, tombstone deletes, out-of-order dependency buffering, and TTL presence directly in zero-dependency TypeScript.",
        "consequence": "Makes every convergence invariant inspectable and testable across arbitrary delivery permutations; React UI and WebSocket relay remain separate consumer layers."
      },
      "facts": [
        {
          "label": "CRDT & presence core",
          "items": [
            "From-scratch RgaDocument with Lamport { counter, siteId } tie-breaking (src/rga.ts)",
            "Idempotent tombstone deletes & iterative out-of-order dependency buffering",
            "PresenceManager cursor/selection tracking with TTL expiry & stale rejection (src/presence.ts)",
            "Strong eventual consistency across shuffled, duplicated & concurrent peer ops"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across multi-site convergence, out-of-order delivery, idempotency, and TTL presence suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Implements a from-scratch RGA sequence CRDT and ephemeral TTL presence manager (not a wrapper around Yjs or Automerge); React UI and WebSocket relay transport are future layers."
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
      "status": "Public · MIT · Green CI",
      "role": "Hardware & autonomy engineer",
      "tagline": "Pure Python stdlib host-side quadcopter autonomy and mission-planning package: 2D occupancy-grid A* obstacle planner, anti-windup derivative-on-measurement PID controller, and battery-aware RTL mission runner.",
      "stack": [
        "Python 3.10+",
        "stdlib-only",
        "2D A* Planner",
        "Anti-Windup PID",
        "Battery-Aware RTL",
        "unittest"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/autonomous-quadcopter"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/autonomous-quadcopter",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/autonomous-quadcopter",
        "primaryLanguage": "Python",
        "note": "Public pure-stdlib Python 2D A* obstacle planner, anti-windup PID controller, and battery-aware RTL mission runner (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Host-side autonomy loop plans obstacle-free 2D A* routes, tracks waypoints via anti-windup derivative-on-measurement PID control, and triggers obstacle-aware A* return-to-launch when battery reaches reserve.",
        "boundaryLabel": "Failsafe: energy-aware A* RTL reserve",
        "nodes": [
          {
            "id": "planner",
            "label": "2D A* Planner",
            "detail": "planner.py 4/8-conn + no corner cut",
            "tier": "ingress"
          },
          {
            "id": "mission",
            "label": "Mission & RTL FSM",
            "detail": "mission.py battery reserve guard",
            "tier": "control"
          },
          {
            "id": "pid",
            "label": "Anti-Windup PID",
            "detail": "pid.py deriv-on-meas + clamp",
            "tier": "compute"
          },
          {
            "id": "demo",
            "label": "Sim Telemetry Log",
            "detail": "demo.py nominal vs RTL abort",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "planner",
            "to": "mission",
            "label": "simplified waypoints"
          },
          {
            "from": "mission",
            "to": "pid",
            "label": "setpoint + dt"
          },
          {
            "from": "mission",
            "to": "planner",
            "label": "low-battery A* RTL"
          },
          {
            "from": "pid",
            "to": "demo",
            "label": "kinematic trajectory"
          }
        ]
      },
      "problem": "Autonomous aerial missions fail catastrophically when path planners cut obstacle corners, PID integrators wind up under saturation, or return-to-launch triggers too late to route back around obstacles on remaining battery.",
      "architecture": "Host-side pure Python 3.10+ standard-library autonomy and simulation package: quadcopter/planner.py implements a 2D occupancy-grid A* planner (4/8-connected with diagonal corner-cutting prevention, collinear path simplification, and Euclidean path length); quadcopter/pid.py implements PIDController with finite-input and dt > 0 validation, symmetric integral anti-windup clamping, output saturation, and derivative-on-measurement to prevent derivative kick on setpoint jumps; quadcopter/mission.py provides MissionRunner stepping closed-loop PID kinematics with battery accounting and automatic energy-aware A* RTL when remaining energy meets the reserve threshold; quadcopter/demo.py compares a nominal flight against a low-battery RTL abort around obstacles.",
      "tradeoff": "Isolating path planning, PID kinematics, and energy-aware RTL logic in a zero-dependency host simulation package makes every failsafe branch deterministically testable before hardware integration, while deferring Pixhawk MAVLink serial I/O and Hailo-8L vision pipelines to separate companion layers.",
      "adr": {
        "code": "ADR-041",
        "title": "Deterministic host-side autonomy verification before hardware integration",
        "decision": "Verify 2D A* obstacle routing, anti-windup derivative-on-measurement PID control, and battery-reserve RTL aborts in a pure-stdlib Python simulation package before coupling to Pixhawk MAVLink or companion vision hardware.",
        "consequence": "Failsafe thresholds, corner-cutting guards, and saturation behaviour are proven in CI without risking airframe hardware."
      },
      "facts": [
        {
          "label": "Autonomy modules",
          "items": [
            "2D occupancy-grid A* planner (4/8-connected, no corner cutting, collinear pruning)",
            "PIDController with integral anti-windup clamp, saturation & derivative-on-measurement",
            "MissionRunner closed-loop kinematics with automatic battery-reserve A* RTL",
            "Nominal flight vs. low-battery RTL abort demonstration (quadcopter/demo.py)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running python3 -m unittest discover -v and python3 -m quadcopter.demo on pure Python stdlib."
        }
      ],
      "scopeNote": "Public MIT repository (pure Python 3.10+ standard library, zero external dependencies). Host-side simulation and mission-planning library only; Raspberry Pi 5 / Hailo-8L OpenCV perception pipelines and Pixhawk MAVLink serial links are hardware integrations not executed in this package, and no public flight logs are claimed."
    },
    {
      "slug": "zero-trust-api-gateway",
      "code": "SEC-03",
      "name": "Zero-Trust API Gateway",
      "discipline": "Security engineering",
      "status": "Public · MIT · Green CI",
      "role": "Security & backend engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript request verification pipeline: strict HS256 JWT verification, sliding-TTL nonce replay guard, per-tenant token bucket, security headers, and HMAC-SHA256 signed audit records.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "HS256 JWT",
        "Nonce Replay Guard",
        "Token Bucket",
        "HMAC-SHA256 Audit"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/zero-trust-api-gateway"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/zero-trust-api-gateway",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/zero-trust-api-gateway",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS request verification pipeline, strict HS256 JWT, nonce replay guard, and HMAC audit log (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Every request passes edge-extracted service identity checks, strict HS256 JWT and sliding-TTL nonce replay validation, per-tenant rate limiting, security headers, and HMAC-SHA256 signed audit logging.",
        "boundaryLabel": "Pipeline: strict HS256 + nonce TTL + token bucket",
        "nodes": [
          {
            "id": "ingress",
            "label": "Service Ingress",
            "detail": "x-service-id + JWT + nonce",
            "tier": "ingress"
          },
          {
            "id": "auth",
            "label": "JWT & Replay Guard",
            "detail": "src/jwt.ts + src/replay.ts",
            "tier": "control"
          },
          {
            "id": "limit",
            "label": "Rate & Header Gate",
            "detail": "src/limiter.ts + src/headers.ts",
            "tier": "compute"
          },
          {
            "id": "audit",
            "label": "HMAC Audit Sink",
            "detail": "src/gateway.ts SHA-256 record",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "ingress",
            "to": "auth",
            "label": "HS256 + nonce TTL"
          },
          {
            "from": "auth",
            "to": "limit",
            "label": "verified tenant"
          },
          {
            "from": "limit",
            "to": "audit",
            "label": "signed allow/deny"
          }
        ]
      },
      "problem": "Internal APIs protected only by a shared static key fail open the moment one service is compromised: stolen credentials replay across tenants, rate limits are global instead of per-caller, and no single log can prove which identity touched which record. A gateway must authenticate every hop, block replays, and sign every decision.",
      "architecture": "Zero-dependency Node.js v24 TypeScript verification pipeline using only node:crypto and node:test: src/gateway.ts checks allow-listed service identity (analog of upstream-extracted mTLS CN/SAN) and emits HMAC-SHA256 signed audit records; src/jwt.ts performs strict HS256 verification via timingSafeEqual rejecting alg: none, algorithm confusion, non-canonical base64url, and invalid iss/aud/sub/exp/nbf claims; src/replay.ts enforces a per-tenant sliding-TTL nonce replay guard with clock-skew bounds; src/limiter.ts implements a per-tenant token bucket returning exact retryAfterMs; src/headers.ts builds HSTS, CSP, X-Frame-Options, and allow-list CORS headers forbidding * with credentials.",
      "tradeoff": "Evaluating JWT claims, nonce replay windows, token buckets, and HMAC audit signatures on every hop adds deterministic verification overhead and requires a trusted TLS/mTLS edge proxy to inject x-service-id rather than trusting raw client headers.",
      "adr": {
        "code": "ADR-028",
        "title": "Layered service identity, strict HS256 JWTs, and nonce replay protection",
        "decision": "Require allow-listed service identity, strict timingSafeEqual HS256 JWT verification, sliding-TTL nonce replay rejection, and per-tenant token-bucket limiting before any request proceeds.",
        "consequence": "Replayed tokens, algorithm-confusion payloads, and cross-tenant bursts are rejected deterministically and recorded in HMAC-SHA256 signed audit entries."
      },
      "facts": [
        {
          "label": "Gateway controls",
          "items": [
            "Strict HS256 JWT verification with timingSafeEqual (rejects alg: none & confusion)",
            "Sliding-TTL per-tenant nonce replay guard with timestamp skew bounds (src/replay.ts)",
            "Per-tenant token-bucket rate limiter returning exact retryAfterMs (src/limiter.ts)",
            "HSTS/CSP/allow-list CORS headers & HMAC-SHA256 signed audit records (src/headers.ts, gateway.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across JWT tampering, replay, rate-limit, CORS, and signed-audit suites plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Ships the in-process request verification pipeline; live Fastify/HTTP server wiring, TLS/mTLS termination (which must extract x-service-id at a trusted edge), Redis distributed state, Postgres audit sink, and asymmetric JWKS/KMS rotation are future adapters."
    },
    {
      "slug": "supply-chain-attestor",
      "code": "SEC-04",
      "name": "Supply-Chain Attestor",
      "discipline": "Security engineering",
      "status": "Public · MIT · Green CI",
      "role": "Security & DevOps engineer",
      "tagline": "Zero-dependency Node.js v24 TypeScript supply-chain verifier: deterministic SPDX-2.3 JSON SBOMs, Ed25519 DSSEv1 provenance attestations, and a boolean SPDX license & policy deployment gate.",
      "stack": [
        "TypeScript",
        "Node.js 24 (zero-dep)",
        "Ed25519 DSSE",
        "SPDX-2.3 SBOM",
        "Boolean License Parser",
        "Policy Gate"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/supply-chain-attestor"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/supply-chain-attestor",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/supply-chain-attestor",
        "primaryLanguage": "TypeScript",
        "note": "Public zero-dep Node TS Ed25519 DSSE attestations, SPDX-2.3 SBOMs, and boolean license policy gate (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Deterministic SPDX-2.3 SBOMs and canonical SLSA-style provenance signed with Ed25519 DSSEv1 envelopes pass through a policy gate checking keys, digests, freshness, and boolean SPDX licenses.",
        "boundaryLabel": "Trust boundary: Ed25519 DSSEv1 + SPDX-2.3 gate",
        "nodes": [
          {
            "id": "sbom",
            "label": "SPDX-2.3 SBOM",
            "detail": "src/sbom.ts SHA-256 + sorted deps",
            "tier": "ingress"
          },
          {
            "id": "dsse",
            "label": "Ed25519 DSSEv1",
            "detail": "src/attestation.ts PAE sign/verify",
            "tier": "control"
          },
          {
            "id": "gate",
            "label": "Deployment Gate",
            "detail": "src/gate.ts boolean license AST",
            "tier": "compute"
          },
          {
            "id": "verdict",
            "label": "Gate Verdict",
            "detail": "ALLOW / DENY + structured reasons",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "sbom",
            "to": "dsse",
            "label": "canonical JSON + digest"
          },
          {
            "from": "dsse",
            "to": "gate",
            "label": "signed envelope + SBOM"
          },
          {
            "from": "gate",
            "to": "verdict",
            "label": "policy violations"
          }
        ]
      },
      "problem": "Teams ship artifacts they cannot fully describe: dependencies drift, copyleft or denied licenses slip into builds, and nothing cryptographically binds a deployed digest to its builder and provenance. When an incident lands, nobody can prove what is running or whether it was tampered with after CI.",
      "architecture": "Zero-dependency Node.js v24 TypeScript library using node:crypto and node:test: src/sbom.ts builds deterministic SPDX-2.3 JSON SBOMs with canonical SPDXIDs, sorted dependencies, SHA-256 checksums, and manifest validation; src/attestation.ts produces canonical-JSON SLSA/in-toto-style provenance wrapped in a DSSEv1 Pre-Authentication Encoding envelope signed and verified with real Ed25519 keys; src/gate.ts enforces deployment policy refusing unsigned artifacts, untrusted keys, tampered payloads, digest mismatches, disallowed builder.ids, stale attestations, missing SBOMs, and unavoidable denied licenses parsed by a recursive-descent boolean SPDX expression parser (AND/OR/WITH and parentheses).",
      "tradeoff": "Using local Ed25519 keypairs via node:crypto keeps verification deterministic, offline-capable, and zero-dependency, trading away Sigstore Fulcio keyless OIDC issuance and Rekor transparency log integration.",
      "adr": {
        "code": "ADR-029",
        "title": "Ed25519 DSSEv1 provenance with deterministic SPDX-2.3 deployment gate",
        "decision": "Sign canonical provenance with Ed25519 inside a DSSEv1 PAE envelope and enforce signature, digest, builder, freshness, and boolean SPDX license checks at the deployment gate.",
        "consequence": "Tampered, unsigned, stale, or license-violating artifacts are refused with machine-readable reasons without relying on external signing services."
      },
      "facts": [
        {
          "label": "Pipeline controls",
          "items": [
            "Deterministic SPDX-2.3 JSON SBOM builder with SHA-256 checksums (src/sbom.ts)",
            "Real Ed25519 signing/verification inside DSSEv1 PAE envelopes (src/attestation.ts)",
            "Recursive-descent boolean SPDX license expression parser (AND/OR/WITH)",
            "Deployment gate rejecting unsigned, tampered, untrusted, stale & denied-license builds (src/gate.ts)"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running node --test across clean, unsigned, tampered-digest, untrusted-key, stale, and boolean-license fixtures plus src/demo.ts."
        }
      ],
      "scopeNote": "Public MIT repository (zero-dependency Node.js v24 native TypeScript). Uses local Ed25519 keypairs via node:crypto and a built-in boolean license parser instead of Sigstore/Fulcio OIDC keyless signing, Rekor transparency logs, or OPA/Rego adapters; external workflow and registry bindings are future work."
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
      "status": "Public · MIT · Green CI",
      "role": "Backend & Rust engineer",
      "tagline": "Pure-std Rust billing domain core (edition 2024): subscription state machine, exact i64/i128 proration, idempotent webhook & invoice deduplication, transactional outbox relay, p50/p95/p99 LatencyBudget, and companion PostgreSQL schema.",
      "stack": [
        "Rust",
        "std-only (ed. 2024)",
        "Subscription FSM",
        "i64 / i128 Proration",
        "Transactional Outbox",
        "PostgreSQL SQL"
      ],
      "links": [
        {
          "label": "View GitHub source",
          "href": "https://github.com/mueezahmed455/axum-billing-core"
        },
        {
          "label": "Billing migration SQL",
          "href": "https://github.com/mueezahmed455/axum-billing-core/blob/main/migrations/001_billing.sql"
        }
      ],
      "repo": {
        "slug": "mueezahmed455/axum-billing-core",
        "visibility": "public",
        "href": "https://github.com/mueezahmed455/axum-billing-core",
        "primaryLanguage": "Rust",
        "note": "Public pure-std Rust billing domain core, exact i64 proration, outbox relay, and companion Postgres SQL (MIT · Green CI)"
      },
      "diagram": {
        "caption": "Deduplicates webhooks and invoices by provider_event_id and idempotency_key, enforces subscription transitions and i128-checked proration, and commits outbox intents mirroring migrations/001_billing.sql.",
        "boundaryLabel": "Invariant: Exact i64 minor units + idempotent replay",
        "nodes": [
          {
            "id": "event",
            "label": "Webhook / Invoice",
            "detail": "provider_event_id + idem key",
            "tier": "ingress"
          },
          {
            "id": "fsm",
            "label": "Subscription FSM",
            "detail": "Trialing->Active->PastDue",
            "tier": "control"
          },
          {
            "id": "prorate",
            "label": "i64 Proration & SLA",
            "detail": "i128 math + p50/p95/p99",
            "tier": "compute"
          },
          {
            "id": "outbox",
            "label": "Outbox & PG Schema",
            "detail": "lease/ack/DLQ + 001_billing.sql",
            "tier": "storage"
          }
        ],
        "edges": [
          {
            "from": "event",
            "to": "fsm",
            "label": "deduped event"
          },
          {
            "from": "fsm",
            "to": "prorate",
            "label": "upgrade / invoice"
          },
          {
            "from": "prorate",
            "to": "outbox",
            "label": "atomic outbox row"
          }
        ]
      },
      "problem": "Billing logic that accepts duplicate webhooks, floats for proration, or unguarded state transitions double-charges customers or corrupts subscription lifecycles. Separating the deterministic domain core from HTTP/DB transport makes every money-movement invariant provable in isolation.",
      "architecture": "Zero-dependency Rust 2024 domain core (src/lib.rs, src/main.rs) implementing a strict subscription FSM (Trialing -> Active -> PastDue -> Canceled | Unpaid, with PastDue -> Active recovery and terminal Canceled rejection), exact i64 minor-unit prorate_upgrade using checked i128 intermediates (zero floats, zero overflow), idempotent invoice/webhook processing deduplicating by provider_event_id and unique idempotency_key, an in-memory transactional outbox relay (lease, ack, fail -> DeadLetter, expired-lease reclaim), nearest-rank p50/p95/p99 LatencyBudget tracking, and a companion PostgreSQL schema (migrations/001_billing.sql) with partial indexes for FOR UPDATE SKIP LOCKED polling.",
      "tradeoff": "Isolating the pure-std billing core and SQL contract from Axum/Tokio/SQLx/Stripe HTTP transport defers live network wiring, in exchange for fast, zero-flakiness verification of proration math, webhook replay idempotency, and outbox state transitions.",
      "adr": {
        "code": "ADR-033",
        "title": "Transactional outbox with idempotency keys over fire-and-forget handlers",
        "decision": "Commit every subscription mutation, invoice record, and outbox intent atomically under unique provider_event_id and idempotency_key guards, backed by a matching PostgreSQL migration contract.",
        "consequence": "Duplicate webhook and invoice retries replay deterministically with zero double-charges; live Axum, Tokio, SQLx, and Stripe SDK transports remain thin future adapters."
      },
      "facts": [
        {
          "label": "Billing core invariants",
          "items": [
            "Strict subscription FSM rejecting reactivation from terminal Canceled",
            "Exact i64 minor-unit proration via checked i128 intermediates",
            "provider_event_id & idempotency_key deduplication + atomic outbox relay",
            "Nearest-rank p50/p95/p99 LatencyBudget + companion migrations/001_billing.sql"
          ]
        },
        {
          "label": "Verification & CI",
          "text": "Public MIT repository with green GitHub Actions CI running cargo clippy --all-targets -- -D warnings, cargo test, and cargo run."
        }
      ],
      "scopeNote": "Public MIT repository (pure Rust std edition 2024, zero external crates + companion migrations/001_billing.sql). Deliberately excludes live Axum HTTP server, Tokio runtime, SQLx pool, and Stripe SDK transport; no PCI scope or live money movement is claimed."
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
    "summary": "GGUF v3 quantized NEON inference with Paged Radix KV prefix reuse, Hopcroft DFA grammar logit masking at 2.46 µs/tok, deterministic MCP policy gates, pure-std Rust SSE proxying, and WebAssembly capability isolation.",
    "proof": "GGUF NEON · Radix KV · DFA Mask · MCP · Wasm",
    "slugs": [
      "gguf-run",
      "fsm-decode",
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
    "summary": "Deterministic-simulation-verified LSM-Tree storage, PostgreSQL v3.0 wire pooling, HTTP/2 + HPACK framing, Git Packfile v2 DEFLATE verification, exact-integer financial ledgers, Raft replication, and hardened gateways.",
    "proof": "DST LSM · PG v3.0 · HTTP/2 · Raft · M1 128B",
    "slugs": [
      "lsm-sim",
      "git-pack",
      "h2-wire",
      "sqlite-btree",
      "pgwire",
      "pcap-dissect",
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
    "summary": "Quantized GGUF v3 ARM64 NEON inference with Paged Radix KV caching, Hopcroft DFA grammar-constrained decoding, MCP policy gates, SSE inference routing, and WebAssembly capability isolation.",
    "items": [
      "GGUF v3 Q8_0/Q4_0 ARM64 NEON SIMD & Paged Radix KV-Cache",
      "Hopcroft DFA grammar bitmasking (2.46 µs/tok over V=50,257)",
      "Raw PyTorch pretraining (BPE, RoPE, GQA, SwiGLU) & RLVR (GRPO)",
      "Model Context Protocol (MCP) & Rust SSE gateways",
      "WebAssembly capability isolation & pgvector RRF CI gates"
    ],
    "slugs": [
      "gguf-run",
      "fsm-decode",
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
    "summary": "Deterministic-simulation-verified LSM-Tree storage, wire-protocol database poolers and HTTP/2 servers, immutable financial ledgers, Raft replication, and hardened APIs.",
    "items": [
      "Deterministic Simulation Testing (SimVfs) & MVCC LSM-Trees",
      "Rust (std-only wire/storage, Tokio, Axum, SQLx)",
      "PostgreSQL v3.0 wire pooling, row locking & RLS",
      "WAL/SSTables, Bloom filters, CRC32 & AES-256-GCM",
      "Event-driven paper-trading, backtesting & pre-trade risk"
    ],
    "slugs": [
      "lsm-sim",
      "git-pack",
      "h2-wire",
      "sqlite-btree",
      "pgwire",
      "pcap-dissect",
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
