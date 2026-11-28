'use client';

import { useState } from 'react';
import { ProjectCard } from '@/components/site/ProjectCard';
import {
  DISCIPLINES,
  profile,
  type ProjectDiscipline,
} from '@/content/profile';

type Filter = 'All' | ProjectDiscipline;

const FILTERS: Filter[] = ['All', ...DISCIPLINES];

export function SystemsIndex() {
  const [filter, setFilter] = useState<Filter>('All');

  const visible =
    filter === 'All'
      ? profile.projects
      : profile.projects.filter((project) => project.discipline === filter);
  const liveCount = profile.projects.filter((project) => project.live).length;
  const [featured, ...rest] = visible;
  const showFeatured = filter === 'All' && featured;

  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label flex items-center gap-2">
              <span className="h-px w-6 bg-signal" /> Selected work / {profile.projects.length} systems · {liveCount} live
            </p>
            <h2
              id="systems-title"
              className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[0.95] tracking-[-0.06em] text-zinc-50 md:text-5xl"
            >
              Proof, not promises<span className="text-signal">.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              Flagships first — Cognify OS, X.Group and Vantry POS — then the production
              backends, commerce engines and research that prove range. Every card opens a
              full case study: problem, architecture, trade-off and evidence boundary.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="glass hidden rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300 sm:block">
              <span className="text-signal">{visible.length}</span> showing
            </div>
            <a href="/projects" className="rounded-full border border-white/12 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300 transition-colors hover:border-signal/40 hover:text-white">
              All case studies →
            </a>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-1.5 border-y border-white/[0.07] py-3"
          role="group"
          aria-label="Filter case studies by discipline"
        >
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-all ${
                filter === item
                  ? 'border-signal bg-signal font-bold text-obsidian shadow-[0_8px_30px_-8px_rgba(216,239,121,0.6)]'
                  : 'border-white/[0.09] text-zinc-400 hover:border-zinc-500 hover:text-zinc-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {showFeatured && (
          <div className="mt-6">
            <ProjectCard project={featured} featured />
          </div>
        )}

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {(showFeatured ? rest : visible).slice(0, 6).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.015] px-5 py-4">
          <p className="max-w-2xl text-[12px] leading-relaxed text-zinc-500">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">Founder note — </span>
            I only list work I can demo, walk through or hand you repo access for. Live badges mean
            deployed and clickable right now.
          </p>
          <a href="/projects" className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300 underline decoration-signal/50 underline-offset-4 hover:text-signal">
            View all {profile.projects.length} systems →
          </a>
        </div>
      </div>
    </section>
  );
}
