'use client';

import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/site/ProjectCard';
import {
  DISCIPLINES,
  profile,
  type ProjectDiscipline,
} from '@/content/profile';

type ArchiveFilter =
  | 'All'
  | 'Live'
  | 'Public source'
  | 'Private staged'
  | ProjectDiscipline;

const PRIMARY_FILTERS: ArchiveFilter[] = [
  'All',
  'Live',
  'Public source',
  'Private staged',
];

export function ProjectsArchive() {
  const [filter, setFilter] = useState<ArchiveFilter>('All');

  const visible = useMemo(() => {
    switch (filter) {
      case 'All':
        return profile.projects;
      case 'Live':
        return profile.projects.filter((project) => project.live);
      case 'Public source':
        return profile.projects.filter(
          (project) => project.repo.visibility === 'public'
        );
      case 'Private staged':
        return profile.projects.filter(
          (project) => project.repo.visibility === 'private'
        );
      default:
        return profile.projects.filter((project) => project.discipline === filter);
    }
  }, [filter]);

  const countFor = (item: ArchiveFilter) => {
    switch (item) {
      case 'All':
        return profile.projects.length;
      case 'Live':
        return profile.projects.filter((project) => project.live).length;
      case 'Public source':
        return profile.projects.filter(
          (project) => project.repo.visibility === 'public'
        ).length;
      case 'Private staged':
        return profile.projects.filter(
          (project) => project.repo.visibility === 'private'
        ).length;
      default:
        return profile.projects.filter((project) => project.discipline === item)
          .length;
    }
  };

  const [lead, ...rest] = visible;

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-1.5 border-b border-white/[0.08] pb-5"
        role="group"
        aria-label="Filter case studies"
      >
        {[...PRIMARY_FILTERS, ...DISCIPLINES].map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.07em] transition-colors ${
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

      {lead ? (
        <div className="mt-6">
          <ProjectCard project={lead} featured />
        </div>
      ) : (
        <p className="mt-8 font-mono text-xs text-zinc-500">
          No systems match this filter.
        </p>
      )}

      {rest.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
