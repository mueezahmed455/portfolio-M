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
      className="relative border-b border-white/[0.08] bg-[#07080a]"
    >
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_0%,black,transparent)]"
      />

      <div className="shell relative grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="mono-label flex flex-wrap items-center gap-2.5 text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            <span>
              {profile.name} · AI infrastructure &amp; systems · {profile.location}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.55rem,5.4vw,4.55rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#f2f2f0]"
          >
            I build the control systems between{' '}
            <span
              className="font-normal italic text-zinc-100"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              intent and action.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15.5px] leading-[1.65] text-zinc-400">
            Founder of <span className="text-zinc-100">Cognify OS</span>{' '}
            (deterministic tool-call governance for AI agents) and{' '}
            <span className="text-zinc-100">X.Group International</span>{' '}
            (multi-tenant workflow automation). My work centers on explicit trust
            boundaries: Rust inference gateways, WebAssembly capability
            sandboxes, exact-integer ledgers, and PostgreSQL production systems.
            BSc Computer Science at Keele University (2025–2028).
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-md bg-signal px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#07080a] transition-colors hover:bg-[#e1fa80]"
            >
              Selected systems
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#github"
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-[#0c0e12] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              GitHub ledger
            </a>
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.1] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
            >
              Read CV
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[11px] text-zinc-400 transition-colors hover:text-signal"
            >
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-y-5 border-y border-white/[0.08] py-5 sm:grid-cols-4 sm:gap-x-6">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                Intel ISEF
              </dt>
              <dd className="mt-1 font-display text-[15px] font-medium text-zinc-100">
                National Champion
              </dd>
              <dd className="font-mono text-[9.5px] text-zinc-500">Pakistan · 2024</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                TEKNOFEST
              </dt>
              <dd className="mt-1 font-display text-[15px] font-medium text-zinc-100">
                Global Top-3
              </dd>
              <dd className="font-mono text-[9.5px] text-zinc-500">International · 2024</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                Hack Keele
              </dt>
              <dd className="mt-1 font-display text-[15px] font-medium text-zinc-100">
                1st Place
              </dd>
              <dd className="font-mono text-[9.5px] text-zinc-500">Geo-Sense · 2026</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                Repositories
              </dt>
              <dd className="mt-1 font-display text-[15px] font-medium tabular-nums text-zinc-100">
                {publicCount} public · {privateCount} private
              </dd>
              <dd className="font-mono text-[9.5px] text-zinc-500">GitHub-connected</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <TopologyWrapper activeDomain="governance" />
        </div>
      </div>
    </section>
  );
}
