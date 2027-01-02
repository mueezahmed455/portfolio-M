export interface NoteTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface NoteCodeBlock {
  label: string;
  code: string;
}

export interface NoteSection {
  id: string;
  heading: string;
  paragraphs: string[];
  table?: NoteTable;
  codeBlock?: NoteCodeBlock;
  bullets?: string[];
}

export interface NoteMetric {
  label: string;
  value: string;
}

export interface EngineeringNote {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  projectSlug: string;
  relatedProjectSlugs?: string[];
  repos: { label: string; href: string }[];
  metrics: NoteMetric[];
  abstract: string;
  sections: NoteSection[];
  tradeoffs: string[];
}

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: 'm1-cache-coherence',
    code: 'NOTE-01',
    title:
      'Why 128-Byte Cache-Line Padding Delivered 3.36× on Apple M1 Pro — Verified via ARM64 Disassembly',
    subtitle:
      'Isolating 128-byte coherence granules, ARMv8.1 LSE cas / ARMv8.3 ldapr / ARMv8.4 ldapur lowering, and why macOS PTHREAD_MUTEX_FIRSTFIT_NP stays competitive under tight loops.',
    date: '2026-12-28',
    readTime: '7 min read',
    category: 'Microarchitecture & Concurrency',
    projectSlug: 'systems-queue-benchmark',
    repos: [
      {
        label: 'mueezahmed455/systems-queue-benchmark',
        href: 'https://github.com/mueezahmed455/systems-queue-benchmark',
      },
    ],
    metrics: [
      { label: 'M1 Pro granule', value: '128 B' },
      { label: '4p/4c speedup', value: '3.36× (3.86 → 12.97 M/s)' },
      { label: '1p/1c SPSC', value: '29.12 M/s (34.3 ns/msg)' },
      { label: 'External crates', value: '0 (pure std)' },
    ],
    abstract:
      'Standard Rust concurrency advice hardcodes #[repr(align(64))] for cache-line padding. On Apple Silicon (hw.cachelinesize = 128), 64-byte alignment still packs adjacent atomics into the same coherence granule. Controlled before/after runs and otool -tV disassembly show how 128-byte padding and bounded isb/yield backoff recover 2.64×–3.36× throughput on 4p/4c Vyukov MPMC queues — and why an unfair pthread mutex still wins implicit batching in unpaced loops.',
    sections: [
      {
        id: 'hardware-layout',
        heading: '01 / Apple M1 Pro Memory Hierarchy & Structural False Sharing',
        paragraphs: [
          'Every measurement below was taken on an 8-core Apple M1 Pro (6 Performance cores split across two 3-core 12 MiB L2 clusters, plus 2 Efficiency cores sharing a 4 MiB L2) running macOS 27.2.1 with rustc 1.98.1 (aarch64-apple-darwin) and pure Rust std (edition 2024, zero external crates). Querying sysctl hw.cachelinesize confirms a 128-byte hardware coherence granule — double x86-64.',
          'At 64-byte alignment, two distinct false-sharing faults fire simultaneously. In SpscQueue<u64>, head (+0x00) and tail (+0x40) share a single 128-byte line so every producer store-release invalidates the consumer index. In the Vyukov bounded MpmcQueue<u64>, enqueue_pos and dequeue_pos collide on one granule, and every adjacent slot pair (buffer[2k], buffer[2k + 1]) collides on another, bouncing exclusive ownership across L1D/L2 clusters whenever concurrent producers or consumers touch neighboring indices.',
        ],
        table: {
          caption:
            'Measured M1 Pro cache geometry and struct footprint at capacity = 1024, T = u64',
          headers: [
            'Type / Property',
            '64B Baseline',
            'aarch64 128B',
            'Working-Set Note',
          ],
          rows: [
            [
              'P-core / E-core caches',
              '128 KiB / 64 KiB L1D',
              '12 MiB / 4 MiB L2',
              'hw.cachelinesize = 128 B',
            ],
            [
              'CachePadded<AtomicUsize>',
              '64 B (align 64)',
              '128 B (align 128)',
              '1 atomic per granule',
            ],
            [
              'SpscQueue<u64>',
              '192 B (align 64)',
              '384 B (align 128)',
              '8 KiB ring (fits in L1D)',
            ],
            [
              'MpmcQueue<u64> slot',
              '64 B (align 64)',
              '128 B (align 128)',
              '64 KiB → 128 KiB ring',
            ],
            [
              'MutexQueue<u64>',
              '56 B (align 8)',
              '56 B (align 8)',
              '8 KiB VecDeque in L1D',
            ],
          ],
        },
      },
      {
        id: 'controlled-stages',
        heading: '02 / Controlled Stage A → B → C Progression',
        paragraphs: [
          'To separate coherence-granule alignment from contention control, the same harness (capacity = 1024, 1 warmup + 5 measured runs, exact wrapping u64 checksum verification) was run across three isolated stages: Stage A (64B baseline, tight CAS retry), Stage B (128B aarch64 padding only, no backoff), and Stage C (128B padding plus bounded exponential backoff with SPIN_LIMIT = 6, issuing up to 64 spin_loop() iterations before thread::yield_now()).',
          'Isolating Stage B reveals an important cache-footprint trade-off: moving Slot<u64> from 64 B to 128 B improved 4p/4c throughput by +36.5% (3.86 → 5.27 M/s), but grew the 1024-slot ring to 128 KiB — right at the P-core L1D ceiling and double E-core L1D. At 2p/2c without backoff, that extra L1D pressure offset the false-sharing win (7.52 → 7.35 M/s). Adding bounded backoff + yield in Stage C stopped losing threads from starving ticket holders across the 6P+2E core topology, lifting 4p/4c to 12.97 M/s (3.36× over Stage A; across four invocations, scheduler placement across P/E clusters yielded 10.19–12.97 M/s, or 2.64×–3.36×).',
        ],
        table: {
          caption: 'MpmcQueue progression (1,000,000 messages, median [min..max])',
          headers: [
            'Stage',
            '2p/2c Median',
            '2p/2c M/s',
            '4p/4c Median',
            '4p/4c M/s',
            '4p/4c vs Mutex',
          ],
          rows: [
            [
              'A: 64B, no backoff',
              '132.94 ms [130.61..158.61]',
              '7.52 M/s',
              '258.78 ms [250.32..267.90]',
              '3.86 M/s',
              '0.29×',
            ],
            [
              'B: 128B, no backoff',
              '136.13 ms [120.00..148.05]',
              '7.35 M/s',
              '189.62 ms [179.62..199.16]',
              '5.27 M/s',
              '0.47×',
            ],
            [
              'C: 128B + backoff',
              '93.40 ms [90.08..114.45]',
              '10.71 M/s',
              '77.11 ms [70.89..85.91]',
              '12.97 M/s',
              '0.98×',
            ],
          ],
        },
      },
      {
        id: 'arm64-disassembly',
        heading: '03 / Verifying What rustc Actually Emits via otool -tV',
        paragraphs: [
          'Inspecting target/release/systems-queue-benchmark (__TEXT = 376,832 B, __DATA = 16,384 B) with otool -tV confirms that LLVM emits modern ARMv8.1/8.3/8.4 atomics rather than legacy LL/SC loops, and verifies the exact 128-byte structural strides in hardware instructions.',
          'One subtle finding came straight from the CAS retry loop: reusing the Err(next) value returned directly by cas avoided an extra shared-line load after snooze(). Re-loading enqueue_pos after backing off degraded 4p/4c median latency from ~97 ms to 133.7 ms.',
        ],
        codeBlock: {
          label: 'otool -tV target/release/systems-queue-benchmark (aarch64-apple-darwin)',
          code: `; 1. SpscQueue producer hot path (bench_spsc)
str     x14, [x16, x8, lsl #3]     ; dense 8-byte slot write in 8 KiB L1D ring
stlr    x8,  [x11]                 ; Store-Release advancing head
ldapur  x13, [x11, #0x80]          ; ARMv8.4 RCPC2 Load-Acquire at +0x80 (128 B = separate granule)

; 2. MpmcQueue<u64>::push hot path
add     x9,  x9, x0, lsl #7        ; slot stride = 1 << 7 = 128 bytes per Slot<u64>
ldapr   x10, [x9]                  ; ARMv8.3 Load-Acquire RCpc on slot.sequence
cas     x23, x10, [x20]            ; ARMv8.1 LSE single-instruction Relaxed CAS on enqueue_pos
str     x19, [x9, #0x8]            ; write payload into slot
stlr    x10, [x9]                  ; Store-Release publishing slot.sequence
isb                                ; std::hint::spin_loop() lowers to ISB (2^step up to 64x)

; 3. Harness shared consumer counter (bench_mpmc_generic)
ldaddl  x23, x8, [x22]             ; remaining.fetch_sub(1, Release) -> common coherence floor`,
        },
      },
      {
        id: 'mutex-firstfit',
        heading: '04 / Why _pthread_mutex_lock Stays Competitive in Tight Loops',
        paragraphs: [
          'In the Stage C full comparison, wait-free SpscQueue beats MutexQueue in 1p/1c (29.12 M/s vs 23.71 M/s, 1.23×, peaking at 31.69 M/s) because it executes zero atomic RMW instructions and amortizes cross-core ldapur loads via locally cached head/tail indices. Yet in 2p/2c and 4p/4c, MutexQueue still hits 13.14–13.25 M/s (75.5 ns/msg) against MpmcQueue’s 10.71–12.97 M/s.',
          'Disassembly explains why: in rustc 1.98.1 on macOS, std::sync::Mutex::lock calls _pthread_mutex_lock, which defaults to PTHREAD_MUTEX_FIRSTFIT_NP (the same non-FIFO unfair handoff philosophy as os_unfair_lock). Under unpaced tight loops, a thread that just unlocked can re-acquire immediately in userspace while waiters park in the kernel — creating implicit batching where one producer fills dozens of items inside an 8 KiB VecDeque in L1D before a consumer drains a batch.',
        ],
        table: {
          caption: 'Full Stage C comparison (cargo run --release, Apple M1 Pro)',
          headers: ['Benchmark', 'Median [min..max] ms', 'Throughput', 'ns/msg', 'vs Mutex'],
          rows: [
            ['MutexQueue (1p/1c)', '210.90 [190.23..310.73]', '23.71 M/s', '42.2', '—'],
            ['SpscQueue  (1p/1c)', '171.72 [157.77..185.71]', '29.12 M/s', '34.3', '1.23×'],
            ['MutexQueue (2p/2c)', '76.13 [72.10..77.21]', '13.14 M/s', '76.1', '—'],
            ['MpmcQueue  (2p/2c)', '93.40 [90.08..114.45]', '10.71 M/s', '93.4', '0.82×'],
            ['MutexQueue (4p/4c)', '75.45 [73.44..76.05]', '13.25 M/s', '75.5', '—'],
            ['MpmcQueue  (4p/4c)', '77.11 [70.89..85.91]', '12.97 M/s', '77.1', '0.98×'],
          ],
        },
      },
    ],
    tradeoffs: [
      'Padding MpmcQueue slots to 128 bytes eliminates inter-slot false sharing on Apple Silicon, but doubles ring memory from 64 KiB to 128 KiB (right at P-core L1D capacity).',
      'Unfair mutexes win unpaced synthetic loops via implicit batching, but suffer lock-holder preemption convoying when threads perform real work between queue calls or need bounded tail latency.',
      'Re-loading enqueue_pos after backoff instead of reusing the CAS Err(next) return value regressed 4p/4c median latency from ~97 ms to 133.7 ms.',
    ],
  },
  {
    slug: 'lsm-deterministic-simulation',
    code: 'NOTE-02',
    title:
      '44,512 Crashes in 7 Seconds: Three Real Storage Bugs Caught by a Deterministic Simulation VFS',
    subtitle:
      'Modeling POSIX page-cache vs. durable-disk separation in pure-std Rust, checking linearizability across mid-op power loss, and the exact three bugs DST exposed.',
    date: '2027-01-01',
    readTime: '8 min read',
    category: 'Storage Engines & Verification',
    projectSlug: 'lsm-sim',
    repos: [
      {
        label: 'mueezahmed455/lsm-sim',
        href: 'https://github.com/mueezahmed455/lsm-sim',
      },
    ],
    metrics: [
      { label: 'Crashes survived', value: '44,512 (1,000 seeds)' },
      { label: 'Torn writes survived', value: '75,052' },
      { label: 'Sim throughput', value: '6,221.6 crashes/sec' },
      { label: 'Bloom miss speedup', value: '77.4× (0.813% FP)' },
    ],
    abstract:
      'Unit tests against a live OS filesystem rarely hit un-fsynced directory reorders, torn append tails, or transient EIO between rename() and sync_dir(). By running a pure-std LSM-Tree engine over an injectable Deterministic Simulation VFS (SimVfs), 1,000 seeded timelines execute 500,000 operations and 44,512 crashes in 7.154 seconds — catching three subtle durability and read-path bugs that standard unit tests missed.',
    sections: [
      {
        id: 'simvfs-model',
        heading: '01 / Modeling POSIX Page Cache vs. Durable Media in SimVfs',
        paragraphs: [
          'Every mutation in LsmEngine<V: Vfs> — WAL appends, 4 KiB prefix-delta SSTable flushes, L0→L1→L2 leveled compactions, MANIFEST transitions, and torn-tail repairs — executes against an injectable Vfs trait implemented by both OsVfs (real std::fs) and SimVfs.',
          'SimVfs explicitly separates volatile_dir / volatile_inodes (the OS page and dentry cache) from durable_dir / durable_inodes (persisted media). Writes stay volatile until fsync_file(); creates, renames, and unlinks accumulate in pending_dir_ops until sync_dir(). On crash(), SimVfs strictly preserves all fsync_file + sync_dir state while randomly dropping, flushing, or tearing un-fsynced append tails and dropping or reordering un-synced directory entries — all driven by a seeded xorshift64* PRNG so any failure replays bit-for-bit from a single u64 seed.',
        ],
        codeBlock: {
          label: 'src/vfs.rs — Explicit volatile vs. durable state in SimVfsInner',
          code: `struct SimVfsInner {
    prng: Prng,
    durable_dir: BTreeMap<String, u64>,      // updated strictly on sync_dir() or crash partial flush
    durable_inodes: BTreeMap<u64, Vec<u8>>,  // updated strictly on fsync_file() or crash partial flush
    volatile_dir: BTreeMap<String, u64>,     // OS dentry cache
    volatile_inodes: BTreeMap<u64, Vec<u8>>, // OS page cache
    pending_dir_ops: Vec<PendingDirOp>,      // eligible for drop or reorder on crash()
}`,
        },
      },
      {
        id: 'oracle-linearizability',
        heading: '02 / Linearizability & MVCC Snapshot Oracle',
        paragraphs: [
          'During a simulation timeline (src/sim.rs), the oracle tracks two pieces of state: committed (a BTreeMap of every operation that returned Ok) and in_flight (an optional pending Put or Delete interrupted by VfsError::InjectedCrash or a WAL fsync EIO).',
          'After dropping the crashed engine, invoking vfs.crash(), and reopening LsmEngine::open(), the database state must match either oracle.committed (in-flight write rolled back) or oracle.committed + oracle.in_flight (in-flight write landed before power loss) across full range scans and point lookups. In parallel, pinned MVCC Snapshot handles verify that flushes and L0→L1→L2 compactions never garbage-collect versions visible to active readers.',
        ],
        table: {
          caption:
            'Measured crash-simulation throughput on Apple M1 Pro (Rust 1.98.1, cargo run --release)',
          headers: [
            'Workload',
            'Seeds / Ops',
            'Crashes',
            'Torn Writes',
            'Flushes / Compactions',
            'Throughput (Wall)',
          ],
          rows: [
            [
              '--bench (100 × 400)',
              '100 / 40,000',
              '3,612',
              '5,882',
              '1,372 / 726',
              '6,527.6 crashes/s (0.553 s)',
            ],
            [
              'sim 200 × 500',
              '200 / 100,000',
              '8,860',
              '14,968',
              '3,364 / 1,779',
              '6,159.6 crashes/s (1.438 s)',
            ],
            [
              'sim 1000 × 500',
              '1,000 / 500,000',
              '44,512',
              '75,052',
              '16,638 / 8,932',
              '6,221.6 crashes/s (7.154 s)',
            ],
          ],
        },
      },
      {
        id: 'three-real-bugs',
        heading: '03 / Three Real Bugs Caught by DST',
        paragraphs: [
          'Running the deterministic crash gauntlet during development uncovered three real bugs — one on the MVCC read path and two on the POSIX directory-durability boundary — that ordinary happy-path tests did not trigger:',
        ],
        bullets: [
          'Bug 1 — SSTable Block 0 binary-search boundary (src/sstable.rs::get_at_no_bloom): Entries inside SSTables are sorted by (key ASC, seq DESC). When querying (key, read_seq) where key is the very first key of Block 0 with a stored first_seq < read_seq, (key, read_seq) sorts strictly before (key, first_seq), so partition_point returns pos = 0. Returning NotFound on pos == 0 silently dropped Block 0’s first key. Fix: explicitly check if self.index[0].first_key == key and start scanning at block 0.',
          'Bug 2 — Un-synced MANIFEST dentry after transient sync_dir EIO before WAL rotation (src/engine.rs::flush + apply_write): After flush() renamed MANIFEST.tmp -> MANIFEST in volatile_dir and rotated active_wal_id to new_wal_id, a transient EIO on sync_dir() left the new MANIFEST rename un-synced while subsequent writes committed to new_wal_id. A later crash dropped the un-synced MANIFEST rename, replaying old_wal_id and silently losing every write in new_wal_id. Fix: latch manifest_dir_dirty = true immediately after rename() and enforce a sync_dir()? barrier at the top of apply_write() and compact().',
          'Bug 3 — Un-synced torn-WAL repair rename across reopen EIO retry (src/engine.rs::open): When open() repaired a torn WAL tail via tmp -> fsync_file -> rename -> sync_dir and a transient EIO hit that sync_dir(), the next open() retry observed the already-repaired volatile WAL (truncated_tail_bytes == 0), skipped the repair branch, and appended committed writes to the new inode whose dentry rename was still un-synced. On a second crash, SimVfs reverted the directory to the old torn inode, losing post-reopen commits. Fix: execute an unconditional vfs.sync_dir()? barrier at the end of open() before serving any writes.',
        ],
        codeBlock: {
          label: 'src/engine.rs — Unconditional sync_dir() barrier at end of open() & before writes',
          code: `// In LsmEngine::open():
// Guarantees any prior un-synced recovery rename (e.g., WAL torn-tail repair
// before an EIO retry) is durable in the directory before new WAL appends commit.
vfs.sync_dir()?;

// In LsmEngine::apply_write():
if self.manifest_dir_dirty {
    self.vfs.sync_dir()?;
    self.manifest_dir_dirty = false;
}`,
        },
      },
      {
        id: 'bloom-telemetry',
        heading: '04 / Per-Block CRC32 Verification & 77.4× Bloom Acceleration',
        paragraphs: [
          'Every WAL record, SSTable 4 KiB prefix-delta data block, filter block, index block, 48-byte footer ("LSM1SST\\0"), and MANIFEST carries a compile-time table-driven IEEE 802.3 CRC32 (0xEDB8_8320). Strict per-block CRC32 verification catches silent bit-rot (tested via SimVfs::inject_bit_rot) rather than returning corrupt bytes, at the cost of ~11–15 µs per verified block decode.',
          'Adding a double-hashed Bloom filter (10 bits/key, k = 7) per SSTable rejects negative point probes before any binary index lookup or 4 KiB CRC32 block decode runs — accelerating point misses by 77.4× on a 20,000-key, 260-block (1,062 KiB) table.',
        ],
        table: {
          caption: 'SSTable point lookup & Bloom acceleration (20,000 keys, 100,000 probes)',
          headers: ['Operation', 'Throughput', 'Latency', 'Notes'],
          rows: [
            [
              'Point hit (Bloom + index + CRC32)',
              '66,319 ops/sec',
              '15,079 ns/op',
              'Full 4 KiB block CRC32 verification on every read',
            ],
            [
              'Point miss WITH Bloom filter',
              '6,936,997 ops/sec',
              '144 ns/op',
              '77.4× faster; 0.813% measured FP rate (813 / 100,000)',
            ],
            [
              'Point miss WITHOUT Bloom filter',
              '89,676 ops/sec',
              '11,151 ns/op',
              'Binary search + 4 KiB CRC32 + prefix-delta scan',
            ],
          ],
        },
      },
    ],
    tradeoffs: [
      'LsmEngine<V> is intentionally single-writer embedded (no lock manager or group commit) so every crash state transition can be exhaustively verified against a linearizability oracle.',
      'SsTable::open reads verified tables into memory buffers rather than mmap/pread + LRU block cache, prioritizing deterministic VFS clarity and mandatory per-block CRC32 checks.',
      'Zero linearizability violations across 1,000 seeds (44,512 crashes, 75,052 torn writes) proves durability under the SimVfs POSIX fault model, not against firmware that lies about fsync barriers.',
    ],
  },
  {
    slug: 'llm-serving-internals',
    code: 'NOTE-03',
    title:
      'Zero-Dependency LLM Serving Internals: 2.46 µs/tok Grammar Bitmasking & 3.29× Paged Radix KV Reuse',
    subtitle:
      'How fsm-decode compiles JSON Schemas into Hopcroft DFAs + hybrid sparse/dense u64 bitmasks over V=50,257, and how gguf-run pairs ARM64 NEON Q8_0/Q4_0 kernels with SGLang-style Radix KV prefix sharing.',
    date: '2027-01-02',
    readTime: '9 min read',
    category: 'AI Inference Infrastructure',
    projectSlug: 'gguf-run',
    relatedProjectSlugs: ['fsm-decode'],
    repos: [
      {
        label: 'mueezahmed455/gguf-run',
        href: 'https://github.com/mueezahmed455/gguf-run',
      },
      {
        label: 'mueezahmed455/fsm-decode',
        href: 'https://github.com/mueezahmed455/fsm-decode',
      },
    ],
    metrics: [
      { label: 'Grammar mask p50', value: '2.46 µs/tok (V=50,257)' },
      { label: 'Schema JSON validity', value: '1,000 / 1,000 (100%)' },
      { label: 'M1 NEON Q8_0 matvec', value: '10.89 GB/s (5.53×)' },
      { label: 'Radix KV speedup', value: '3.29× (0.00e0 drift)' },
    ],
    abstract:
      'Production LLM serving stacks spend most of their complexity on two hot paths around the transformer: constraining token sampling so tool calls never emit malformed JSON, and avoiding redundant prefill work and memory bandwidth stalls inside quantized decoding. Building both halves in zero-dependency pure-std Rust (fsm-decode and gguf-run) exposes the exact data structures that make structured decoding microsecond-fast and multi-turn prefill 3.29× faster with bit-exact logit parity.',
    sections: [
      {
        id: 'fsm-pipeline',
        heading: '01 / Compiling JSON Schemas to Minimized Byte-Class DFAs',
        paragraphs: [
          'In fsm-decode, structured generation starts by lowering a regular JSON Schema (ordered objects, optional properties, bounded arrays, enums, RFC 8259 numbers/booleans/strings) into a regex AST and Thompson NFA (src/regex.rs, src/schema.rs). Before determinization, src/dfa.rs refines the 256-byte alphabet into minimal byte equivalence classes — collapsing a 256-column transition table into 33 classes on a nested agent tool-call schema.',
          'Powerset construction, backward co-accessibility pruning (dropping any state that cannot reach an accepting state so illegal multi-byte BPE tokens fail immediately), and Hopcroft minimization shrink the automaton from 653 NFA states to 266 raw DFA states and 260 minimized states in 2.50 ms on Apple M1 Pro.',
        ],
        table: {
          caption:
            'fsm-decode compile & masking benchmarks (Apple M1 Pro, Rust 1.98.1, V = 50,257 BPE vocab)',
          headers: ['Stage / Path', 'Measured Result', 'Notes'],
          rows: [
            [
              'Automaton pipeline',
              '653 NFA → 266 DFA → 260 min',
              '33 byte equivalence classes',
            ],
            [
              'Schema → Minimized DFA',
              '2.50 ms',
              'Bounded NFA/DFA state budgets prevent DoS',
            ],
            [
              'VocabIndex precompute',
              '28.16 ms (30.71 ms total)',
              'First-byte buckets + precomputed-LCP prefix stack',
            ],
            [
              'Index footprint',
              '1.61 MB',
              '1,644.5 KB bitsets/sparse lists + 416.5 KB CSR vocab',
            ],
            [
              'apply_mask — sparse (144/260)',
              '2.29 µs/tok p50 · 5.75 µs p99',
              '378k tok/s (stack save + bulk fill + restore)',
            ],
            [
              'apply_mask — dense (116/260)',
              '6.75 µs/tok p50 · 7.83 µs p99',
              '192k tok/s (u64 word-skip + trailing_zeros)',
            ],
            [
              'apply_mask — all states (260)',
              '2.46 µs/tok p50 · 11.79 µs p99',
              '1,000/1,000 valid RFC 8259 JSON under random logits',
            ],
          ],
        },
      },
      {
        id: 'hybrid-bitmask',
        heading: '02 / Precomputed-LCP Indexing & Hybrid Sparse/Dense Logit Masking',
        paragraphs: [
          'Naively walking 50,257 BPE tokens across 260 DFA states takes ~13 million byte-string traversals. Instead, VocabIndex::compile (src/index.rs) buckets tokens by first byte, sorts lexicographically, and precomputes adjacent longest-common-prefix (LCP) lengths once. As it walks each DFA state, any dead prefix skips the entire subtree in O(1), keeping full 50,257-token precomputation to 28.16 ms.',
          'At decode time, most JSON syntax states allow only a handful of punctuation or key-prefix tokens (<= 1,024 out of 50,257). For sparse states, apply_mask copies only the legal logits into a stack array, bulk-fills the 200 KiB f32 vector with -inf (which auto-vectorizes cleanly), and restores the legal slots with zero heap allocations — hitting 2.29 µs/tok p50. Dense states (such as free-text string interiors) use a u64 bitset scan that skips all-1 words, bulk-fills all-0 words, and clears sparse 0-bits via trailing_zeros.',
        ],
        codeBlock: {
          label: 'fsm-decode/src/index.rs — Hybrid sparse stack-save vs. dense u64 word scan',
          code: `if start < end {
    // Sparse fast path (allowed <= SPARSE_THRESHOLD): zero heap allocations
    let allowed = &self.sparse_tokens[start as usize..end as usize];
    let mut saved = [0.0f32; SPARSE_THRESHOLD];
    for (slot, &tid) in saved.iter_mut().zip(allowed.iter()) {
        *slot = logits[tid as usize];
    }
    logits.fill(f32::NEG_INFINITY);
    for (&val, &tid) in saved.iter().zip(allowed.iter()) {
        logits[tid as usize] = val;
    }
    return Ok(());
}
// Dense path: skip u64::MAX words, bulk-fill 0 words, clear sparse 0-bits via trailing_zeros`,
        },
      },
      {
        id: 'gguf-neon',
        heading: '03 / GGUF v3 Quantized MatVec with ARM64 NEON Intrinsics',
        paragraphs: [
          'On the inference side, gguf-run implements a zero-copy GGUF v3 binary parser and writer (src/gguf.rs), exact IEEE-754 binary16 <-> binary32 conversion (src/f16.rs), and a Llama transformer runtime (RMSNorm, RoPE, 2:1 Grouped-Query Attention, SwiGLU FFN, allocation-free decode scratch). Decoding is strictly memory-bandwidth bound on quantized matvec.',
          'In src/quant.rs, dot_q8_0_f32_neon and dot_q4_0_f32_neon use std::arch::aarch64 intrinsics directly: loading 32 signed bytes (vld1q_s8) or 16 packed nibble bytes (vld1q_u8), widening to f32 across four independent accumulators (vmulq_f32 / vfmaq_f32) to hide FMA latency, scaling once per 32-element block by the f16 scale d, and horizontally reducing with vaddvq_f32. Against the portable scalar reference on Apple M1 Pro (single-threaded --release), NEON delivers 5.53× on Q8_0 (10.88–10.89 GB/s) and 3.14× on Q4_0 with max absolute difference <= 3.22e-6.',
        ],
        table: {
          caption:
            'gguf-run quantized MatVec microbenchmark & E2E Llama generation (Apple M1 Pro, single-threaded)',
          headers: ['Workload / Shape', 'Quant', 'Scalar', 'aarch64-neon', 'Speedup / Notes'],
          rows: [
            [
              'MatVec 1408 × 512',
              'Q8_0',
              '1.97 GB/s (0.390 ms)',
              '10.88 GB/s (0.070 ms)',
              '5.53× (max diff 1.91e-6)',
            ],
            [
              'MatVec 1408 × 512',
              'Q4_0',
              '1.63 GB/s (0.248 ms)',
              '5.13 GB/s (0.079 ms)',
              '3.14× (max diff 2.86e-6)',
            ],
            [
              'MatVec 2048 × 512',
              'Q8_0',
              '2.15 GB/s (0.519 ms)',
              '10.89 GB/s (0.102 ms)',
              '5.08× (max diff 3.22e-6)',
            ],
            [
              'E2E 4-layer Llama (14.10 MiB)',
              'Q8_0',
              '—',
              '761.3 prefill · 739.4 dec tok/s',
              '1.35 ms/tok (39 tensors)',
            ],
            [
              'E2E 4-layer Llama (7.47 MiB)',
              'Q4_0',
              '—',
              '682.8 prefill · 668.7 dec tok/s',
              '1.50 ms/tok (7.47 MiB)',
            ],
          ],
        },
      },
      {
        id: 'radix-kv',
        heading: '04 / Paged Radix KV-Cache: 3.29× Multi-Turn Prefill with 0.00e0 Drift',
        paragraphs: [
          'Multi-turn agent sessions resend the same system prompt and tool schemas on every turn. gguf-run partitions physical KV memory into fixed 16-token pages managed by an O(1) free-list BlockPool and indexed by a SGLang-style RadixCache prefix tree (src/kv_cache.rs).',
          'Full-block prefix matches increment active_refs on existing physical KV blocks with zero tensor copies. Partial-block matches allocate a fresh block and copy-on-write only slots 0..lcp so cached ancestors remain immutable. Under memory pressure, evict_one_lru_leaf evicts only unreferenced leaf nodes (active_refs == 0, no children) in LRU order — naturally keeping hot shared system-prompt ancestor blocks resident.',
          'Across 8 turns × 80 tokens (64-token shared system prompt + unique 16-token user suffix) in a constrained 8-block pool, Radix prefix sharing cuts total prefill time from 860.61 ms to 261.26 ms (3.29× faster), skipping 448/640 tokens (70.0% hit rate, 28 blocks saved, 4 live LRU leaf evictions) while maintaining exact Cold-vs-Radix logit parity (max_abs_diff = 0.00e0).',
        ],
      },
    ],
    tradeoffs: [
      'fsm-decode intentionally targets regular JSON Schemas (explicitly rejecting recursive $ref cycles that require pushdown/Earley parsing) and rejects string patterns matching unescaped quotes or control bytes at compile time.',
      'gguf-run implements baseline ARMv8-A NEON (plus portable scalar fallback on x86_64) for F32, F16, Q8_0, and Q4_0 on a single CPU thread; K-quants (Q4_K_M/Q6_K), tokenizers, and Metal/CUDA offload are intentionally out of scope.',
      'Both crates prove correctness against strict mathematical oracles: 1,000/1,000 valid RFC 8259 JSON under adversarial random logits for fsm-decode, and 0.00e0 cold-vs-Radix logit drift plus <= 3.22e-6 NEON-vs-scalar parity for gguf-run.',
    ],
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return engineeringNotes.find((note) => note.slug === slug);
}
