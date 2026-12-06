'use client';

import Link from 'next/link';
import { useRef, type CSSProperties, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/content/profile';
import { DISCIPLINE_TONE } from '@/lib/discipline-tone';
import { SystemMotif } from '@/components/site/SystemMotif';

export function ProjectCard({
  project,
  featured,
  index,
}: {
  project: Project;
  featured?: boolean;
  index?: number;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const tone = DISCIPLINE_TONE[project.discipline];

  function trackPointer(event: MouseEvent<HTMLAnchorElement>) {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  const ordinal =
    typeof index === 'number' ? String(index + 1).padStart(2, '0') : project.code;

  return (
    <Link
      ref={cardRef}
      href={`/projects/${project.slug}`}
      onMouseMove={trackPointer}
      style={
        {
          '--accent': tone.hex,
          '--accent-soft': `${tone.hex}1f`,
        } as CSSProperties
      }
      className={`project-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-transparent backdrop-blur-sm ${
        featured ? 'p-6 md:p-8' : 'p-5'
      }`}
    >
      {/* pointer-follow glow */}
      <span aria-hidden="true" className="project-card__spotlight" />
      {/* blueprint wash */}
      <span aria-hidden="true" className="project-card__grid" />
      {/* accent hairline */}
      <span aria-hidden="true" className="project-card__edge" />

      <div
        className={
          featured
            ? 'relative grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-stretch'
            : 'relative flex h-full flex-col'
        }
      >
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
            <span className="flex items-center gap-2">
              <span className="text-zinc-400">{project.code}</span>
              <span className={`rounded-full border px-2 py-0.5 text-[9px] tracking-[0.06em] ${tone.chip}`}>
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
              <span className={project.live ? 'text-emerald-300' : 'text-zinc-500'}>
                {project.status}
              </span>
            </span>
          </div>

          <div className="mt-5 flex items-start justify-between gap-4">
            <h3
              className={`font-display font-medium tracking-[-0.035em] text-zinc-50 transition-colors group-hover:text-white ${
                featured ? 'text-3xl md:text-[2.75rem] md:leading-[0.98]' : 'text-xl'
              }`}
            >
              {project.name}
            </h3>
            <span className="card-arrow grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <p
            className={`mt-3 leading-relaxed text-zinc-400 ${
              featured ? 'max-w-xl text-[15px]' : 'line-clamp-3 text-sm'
            }`}
          >
            {project.tagline}
          </p>

          <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-500">
            <span className={tone.text}>{project.role}</span>
          </div>

          {featured && (
            <div className="mt-7 max-w-lg rounded-lg border border-white/[0.07] bg-black/25 px-4 py-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-600">
                {project.adr.code} / decision
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-300">
                {project.adr.title}
              </p>
            </div>
          )}

          {featured && project.facts[0] && (
            <div className="mt-auto pt-8">
              <div className="border-t border-white/[0.06] pt-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-zinc-600">
                  {project.facts[0].label}
                </p>
                {project.facts[0].items ? (
                  <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[12px] leading-relaxed text-zinc-300 sm:grid-cols-2">
                    {project.facts[0].items.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 max-w-lg text-[12px] leading-relaxed text-zinc-400">
                    {project.facts[0].text}
                  </p>
                )}
              </div>
            </div>
          )}

          {!featured && (
            <div className="mt-auto pt-4">
              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-zinc-300">
                {project.stack.slice(0, 5).map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-black/40 px-2 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors group-hover:text-[var(--accent)]">
                Read case study <span aria-hidden="true">→</span>
              </span>
            </div>
          )}
        </div>

        {featured && (
          <div className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-xl border border-white/[0.08] bg-black/30 p-4">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
              <span>Index motif</span>
              <span>{ordinal}</span>
            </div>
            <SystemMotif
              slug={project.slug}
              accent={tone.hex}
              variant="hero"
              className="h-auto w-full"
            />
            <div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-300">
                {project.stack.slice(0, 7).map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-black/50 px-2 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400 transition-colors group-hover:text-[var(--accent)]">
                Open the full dossier <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {featured && (
        <span aria-hidden="true" className="project-card__ordinal">
          {ordinal}
        </span>
      )}
    </Link>
  );
}
