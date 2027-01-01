import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { TopologyWrapper } from '@/components/three/TopologyWrapper';
import { profile } from '@/content/profile';

export function LabExperience() {
  const publicCount = profile.projects.filter(
    (project) => project.repo.visibility === 'public'
  ).length;
  const privateCount = profile.projects.length - publicCount;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative border-b border-white/[0.09] bg-[#0a0a0c]"
    >
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_0%,black,transparent)]"
      />

      <div className="shell relative grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2.5 border border-white/[0.1] bg-[#101114] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-400">
            <span className="h-1.5 w-1.5 bg-signal" />
            <span>
              {profile.name} <span className="text-zinc-600">{'//'}</span>{' '}
              Independent Systems Lab · Pre-Revenue Stealth
            </span>
          </div>

          <h1
            id="hero-title"
            className="mt-7 max-w-2xl text-balance font-display text-[clamp(2.65rem,5.5vw,4.7rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#f2efe9]"
          >
            Deterministic systems between{' '}
            <span
              className="font-normal italic text-[#f2efe9]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              intent and action
            </span>
            <span className="text-signal">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.68] text-zinc-400">
            Building verifiable Rust &amp; AI infrastructure at the execution
            and trust boundary —{' '}
            <span className="text-[#f2efe9]">
              {publicCount} public repositories
            </span>{' '}
            (WebAssembly 1.0 capability sandbox, live TCP SSE proxy,
            crash-durable CRC32 WAL ledger, M1 128B lock-free queues, Raft/LSM
            storage, userspace TCP) alongside{' '}
            <span className="text-[#f2efe9]">Cognify OS</span> private beta. No
            launch theatre; inspect the source and live browser proofs below.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href="#proofs"
              className="inline-flex items-center gap-2 rounded-[3px] bg-signal px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0a0a0c] transition-all hover:bg-[#ff664a] active:scale-[0.985]"
            >
              Inspect live proofs
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-[3px] border border-white/[0.14] bg-[#101114] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#f2efe9] transition-colors hover:border-signal/60 hover:text-signal"
            >
              {profile.projects.length}-system archive
            </a>
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-[3px] border border-white/[0.1] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-400 transition-colors hover:border-white/25 hover:text-[#f2efe9]"
            >
              Read CV
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[10.5px] text-zinc-400 transition-colors hover:text-signal"
            >
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Swiss Collapsed-Border Datasheet Specification Strip */}
          <dl className="mt-10 grid grid-cols-2 divide-y divide-white/[0.08] border border-white/[0.09] bg-[#0e0f12] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-3.5">
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
                [01] Intel ISEF
              </dt>
              <dd className="mt-1.5 font-display text-[14.5px] font-medium text-[#f2efe9]">
                National Champion
              </dd>
              <dd className="font-mono text-[9px] text-zinc-500">Pakistan · 2024</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
                [02] TEKNOFEST
              </dt>
              <dd className="mt-1.5 font-display text-[14.5px] font-medium text-[#f2efe9]">
                Global Top-3
              </dd>
              <dd className="font-mono text-[9px] text-zinc-500">International · 2024</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
                [03] Hack Keele
              </dt>
              <dd className="mt-1.5 font-display text-[14.5px] font-medium text-[#f2efe9]">
                1st Place
              </dd>
              <dd className="font-mono text-[9px] text-zinc-500">Geo-Sense · 2026</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
                [04] Ledger
              </dt>
              <dd className="mt-1.5 font-display text-[14.5px] font-medium tabular-nums text-[#f2efe9]">
                {publicCount} pub · {privateCount} priv
              </dd>
              <dd className="font-mono text-[9px] text-signal">5 live proofs</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="swiss-frame">
            <TopologyWrapper activeDomain="governance" />
          </div>
        </div>
      </div>
    </section>
  );
}
