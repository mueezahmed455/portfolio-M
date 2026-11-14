import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectDiscipline } from '@/content/profile';

const DISCIPLINE_TONE: Record<ProjectDiscipline, string> = {
  'AI infrastructure': 'border-signal/30 bg-signal/[0.06] text-signal',
  'Backend engineering': 'border-sky-400/25 bg-sky-400/[0.06] text-sky-300',
  'Automation & commerce': 'border-violet-400/25 bg-violet-400/[0.06] text-violet-300',
  'Product engineering': 'border-white/[0.12] bg-white/[0.04] text-zinc-300',
  'Security education': 'border-rose-400/25 bg-rose-400/[0.06] text-rose-300',
  'Applied research': 'border-amber-300/25 bg-amber-300/[0.06] text-amber-200',
  'Embedded systems': 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-300',
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-surface/80 p-5 transition-colors hover:border-zinc-600"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
          <span className="flex items-center gap-2">
            <span>{project.code}</span>
            <span
              className={`rounded border px-1.5 py-0.5 text-[9px] tracking-[0.06em] ${DISCIPLINE_TONE[project.discipline]}`}
            >
              {project.discipline}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            {project.live && (
              <span
                className="h-1 w-1 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
            )}
            {project.status}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-medium tracking-[-0.03em] text-zinc-100">
            {project.name}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.tagline}
        </p>
      </div>

      <div>
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-zinc-400">
          {project.stack.slice(0, 5).map((item) => (
            <span
              key={item}
              className="rounded border border-white/[0.07] bg-obsidian/70 px-2 py-0.5"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors group-hover:text-signal">
          Read the case study ↗
        </span>
      </div>
    </Link>
  );
}
