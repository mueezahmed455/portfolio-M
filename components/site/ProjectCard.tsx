'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import type { Project } from '@/content/profile';
import { DISCIPLINE_TONE } from '@/lib/discipline-tone';
import { ArchitectureDiagram } from '@/components/site/ArchitectureDiagram';

export function ProjectCard({
  project,
  featured,
}: {
  project: Project;
  featured?: boolean;
}) {
  const tone = DISCIPLINE_TONE[project.discipline];

  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ '--accent': tone.hex } as CSSProperties}
      className={`project-card group flex h-full flex-col rounded-[4px] border border-white/[0.09] bg-[#101114] ${
        featured ? 'swiss-frame p-6 md:p-7' : 'p-5'
      }`}
    >
      <div
        className={
          featured
            ? 'grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start'
            : 'flex h-full flex-col'
        }
      >
        <div className="flex min-w-0 flex-col">
          {/* Top metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.09em]">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-zinc-500">[{project.code}]</span>
              <span className={`rounded-[2px] border px-2 py-0.5 text-[8.5px] ${tone.chip}`}>
                {project.discipline}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              {project.live && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
              <span className={project.live ? 'text-emerald-300' : 'text-zinc-500'}>
                {project.status}
              </span>
            </span>
          </div>

          {/* Title + Arrow */}
          <div className="mt-4 flex items-start justify-between gap-4">
            <h3
              className={`font-display font-medium tracking-[-0.03em] text-[#f2efe9] transition-colors group-hover:text-white ${
                featured ? 'text-2xl md:text-3xl' : 'text-xl'
              }`}
            >
              {project.name}
            </h3>
            <span className="card-arrow grid h-8 w-8 shrink-0 place-items-center rounded-[3px] border border-white/[0.11] bg-[#0a0a0c] text-zinc-300">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <p
            className={`mt-2.5 leading-relaxed text-zinc-400 ${
              featured ? 'max-w-xl text-[14.5px]' : 'line-clamp-3 text-[13.5px]'
            }`}
          >
            {project.tagline}
          </p>

          {/* Repository provenance pill */}
          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px]">
            <span
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 ${
                project.repo.visibility === 'public'
                  ? 'border-emerald-400/25 bg-emerald-400/[0.05] text-emerald-300'
                  : 'border-amber-300/25 bg-amber-300/[0.05] text-amber-200'
              }`}
            >
              {project.repo.visibility === 'public' ? (
                <Globe className="h-2.5 w-2.5" aria-hidden="true" />
              ) : (
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              )}
              <span>
                {project.repo.visibility === 'public'
                  ? 'Public'
                  : 'Private · staging'}
              </span>
            </span>
            <span className="truncate text-zinc-500">
              github.com/{project.repo.slug}
            </span>
            <span className="rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 text-[9px] text-zinc-300">
              {project.repo.primaryLanguage}
            </span>
          </div>

          {featured && (
            <div className="mt-5 rounded-md border border-white/[0.07] bg-[#080a0e] px-3.5 py-2.5">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
                {project.adr.code} · architectural decision
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-200">
                {project.adr.title}
              </p>
            </div>
          )}

          {/* Stack chips */}
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5 font-mono text-[9.5px] text-zinc-400">
              {project.stack.slice(0, featured ? 7 : 5).map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5"
                >
                  {item}
                </span>
              ))}
            </div>
            <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.09em] text-zinc-500 transition-colors group-hover:text-[var(--accent)]">
              Read technical dossier →
            </span>
          </div>
        </div>

        {featured && (
          <div className="min-w-0">
            <ArchitectureDiagram
              code={project.code}
              diagram={project.diagram}
              compact
            />
          </div>
        )}
      </div>
    </Link>
  );
}
