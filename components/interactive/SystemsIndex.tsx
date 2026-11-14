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

  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label">
              Selected systems / {profile.projects.length} entries
            </p>
            <h2
              id="systems-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Selected systems, by discipline.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {profile.projects.length} documented systems across{' '}
              {DISCIPLINES.length} tracks, with {liveCount} live builds. Each
              case study is described at the level of its actual scope —
              including what is still in progress.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter case studies by discipline"
          >
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`rounded-md border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors ${
                  filter === item
                    ? 'border-zinc-300 bg-zinc-100 font-medium text-obsidian'
                    : 'border-white/[0.09] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-start gap-3 border-t border-white/[0.06] pt-4 text-[11px] leading-relaxed text-zinc-500">
          <span className="mono-label shrink-0">Scope note</span>
          <p className="max-w-3xl">
            The index separates active products, working prototypes,
            application codebases and research drafts. A link is not presented
            as proof of a production deployment.
          </p>
        </div>
      </div>
    </section>
  );
}
