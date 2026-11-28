import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectDiscipline } from '@/content/profile';

const DISCIPLINE_TONE: Record<ProjectDiscipline, string> = {
  'AI infrastructure': 'border-signal/30 bg-signal/[0.08] text-signal',
  'Backend engineering': 'border-sky-400/25 bg-sky-400/[0.07] text-sky-300',
  'Automation & commerce': 'border-violet-400/25 bg-violet-400/[0.07] text-violet-300',
  'Product engineering': 'border-white/[0.12] bg-white/[0.05] text-zinc-200',
  'Security education': 'border-rose-400/25 bg-rose-400/[0.07] text-rose-300',
  'Applied research': 'border-amber-300/25 bg-amber-300/[0.07] text-amber-200',
  'Embedded systems': 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300',
};

export function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`card-glow group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-transparent p-5 backdrop-blur-sm ${
        featured ? 'md:col-span-2 md:flex-row md:gap-8' : ''
      }`}
    >
      <div className={featured ? 'md:flex-1' : ''}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
          <span className="flex items-center gap-2">
            <span className="text-zinc-400">{project.code}</span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[9px] tracking-[0.06em] ${DISCIPLINE_TONE[project.discipline]}`}
            >
              {project.discipline}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            {project.live && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
            )}
            <span className={project.live ? 'text-emerald-300' : 'text-zinc-500'}>{project.status}</span>
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className={`font-display font-medium tracking-[-0.03em] text-zinc-50 transition-colors group-hover:text-white ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {project.name}
          </h3>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-all group-hover:border-signal/40 group-hover:bg-signal group-hover:text-obsidian">
            <ArrowUpRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </span>
        </div>

        <p className={`mt-2 leading-relaxed text-zinc-400 ${featured ? 'text-[15px]' : 'text-sm line-clamp-3'}`}>
          {project.tagline}
        </p>

        <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-500">
          <span className="text-signal/80">{project.role}</span>
        </div>
      </div>

      <div className={featured ? 'md:w-[320px] md:shrink-0' : ''}>
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-zinc-300">
          {project.stack.slice(0, featured ? 7 : 5).map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/[0.08] bg-black/40 px-2 py-1"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors group-hover:text-signal">
          Read case study <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
