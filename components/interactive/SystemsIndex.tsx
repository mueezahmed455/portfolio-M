'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { ProjectCard } from '@/components/site/ProjectCard';
import {
  DISCIPLINES,
  profile,
  type ProjectDiscipline,
} from '@/content/profile';

type Filter = 'Featured' | ProjectDiscipline;

const FILTERS: Filter[] = ['Featured', ...DISCIPLINES];
const LIVE_PUBLIC_SLUGS = ['x-group', 'kebab-lab', 'webuyanyvehicle', 'geo-sense'];

export function SystemsIndex() {
  const [filter, setFilter] = useState<Filter>('Featured');

  const visible =
    filter === 'Featured'
      ? profile.projects.filter((project) => project.featured)
      : profile.projects.filter((project) => project.discipline === filter);

  const [lead, ...rest] = visible;
  const featuredCount = profile.projects.filter(
    (project) => project.featured
  ).length;
  const publicCount = profile.projects.filter(
    (project) => project.repo.visibility === 'public'
  ).length;
  const livePublicBuilds = LIVE_PUBLIC_SLUGS.map((slug) =>
    profile.projects.find((project) => project.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  function countFor(item: Filter) {
    return item === 'Featured'
      ? profile.projects.filter((project) => project.featured).length
      : profile.projects.filter((project) => project.discipline === item).length;
  }

  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="scroll-mt-20 py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label">Selected systems / flagship index</p>
            <h2
              id="systems-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Architecture, trade-offs, and source state.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {featuredCount} public CI-verified Rust, C++20 &amp; AI
              infrastructure flagships — GGUF v3 ARM64 NEON inference &amp;
              Paged Radix KV-Cache, 2.46 µs/tok Hopcroft DFA grammar bitmasking,
              deterministic-simulation-verified LSM-Tree storage (44,512 crashes
              survived), Git Packfile v2 + DEFLATE/delta verification, HTTP/2 +
              HPACK wire framing, PostgreSQL v3.0 wire pooling (live Postgres 16
              CI), zero-copy PCAPng/IPv6 TLS JA4/JA3 dissection, SQLite3 B-Tree
              parsing, WebAssembly capability sandboxing, crash-durable
              financial ledgers, SSE proxying, M1 128B lock-free queues, and
              Raft storage — paired with {publicCount} public repositories and
              the complete {profile.projects.length}-system archive.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-[3px] border border-white/[0.14] bg-[#101114] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#f2efe9] transition-colors hover:border-signal/60 hover:text-signal"
          >
            Browse full {profile.projects.length}-system archive
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="mt-6 flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter systems by discipline"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`inline-flex items-center gap-2 rounded-[3px] border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.07em] transition-colors ${
                  active
                    ? 'border-signal bg-signal font-semibold text-[#0a0a0c]'
                    : 'border-white/[0.09] bg-[#101114] text-zinc-400 hover:border-white/25 hover:text-[#f2efe9]'
                }`}
              >
                {item}
                <span
                  className={`tabular-nums text-[9px] ${
                    active ? 'text-[#07080a]/70' : 'text-zinc-600'
                  }`}
                >
                  {countFor(item)}
                </span>
              </button>
            );
          })}
        </div>

        {lead && (
          <div className="mt-6">
            <ProjectCard project={lead} featured />
          </div>
        )}

        {rest.length > 0 && (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {(filter === 'Featured' ? rest : rest.slice(0, 8)).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}

        {/* Public live deployments strip */}
        {filter === 'Featured' && livePublicBuilds.length > 0 && (
          <div className="mt-6 rounded-[4px] border border-white/[0.09] bg-[#101114] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3 font-mono text-[10px] uppercase tracking-[0.1em]">
              <span className="inline-flex items-center gap-2 text-emerald-300">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Verifiable public source &amp; live builds
              </span>
              <Link
                href="/projects"
                className="text-zinc-400 transition-colors hover:text-signal"
              >
                All {profile.projects.length} dossiers →
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {livePublicBuilds.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#080a0e] p-3.5 transition-colors hover:border-emerald-400/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-zinc-500">
                      <span>{project.code}</span>
                      <span className="text-emerald-300">
                        {project.live ? '● live' : 'public repo'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[15px] font-medium text-zinc-100 group-hover:text-white">
                      {project.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-zinc-400">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[9.5px] text-zinc-500 group-hover:text-signal">
                    {project.repo.primaryLanguage} · inspect
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
