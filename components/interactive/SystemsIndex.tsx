'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProjectCard } from '@/components/site/ProjectCard';
import {
  DISCIPLINES,
  profile,
  type ProjectDiscipline,
} from '@/content/profile';

type Filter = 'Featured' | ProjectDiscipline;

const FILTERS: Filter[] = ['Featured', ...DISCIPLINES];

export function SystemsIndex() {
  const [filter, setFilter] = useState<Filter>('Featured');

  const visible =
    filter === 'Featured'
      ? profile.projects.filter((project) => project.featured)
      : profile.projects.filter((project) => project.discipline === filter);

  const [lead, ...rest] = visible;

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
              Seven flagship builds across AI infrastructure, capability
              sandboxing, financial settlement, encrypted storage, and product
              engineering. Every card states whether source is currently public
              or staged in a private GitHub repository.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/[0.14] bg-[#0c0e12] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/45 hover:text-signal"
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
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.07em] transition-colors ${
                  active
                    ? 'border-signal bg-signal font-medium text-[#07080a]'
                    : 'border-white/[0.09] bg-[#0c0e12] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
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
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
