import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '@/content/profile';

export function ExperiencePreview() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-preview-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Experience / evidence</p>
            <h2
              id="experience-preview-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Independent work, documented.
            </h2>
          </div>
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-signal transition-colors hover:text-[#e5f79b]"
          >
            Open the full dossier
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {experience.map((entry, index) => (
            <article
              key={entry.id}
              className="rail-card group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-surface/70 p-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-signal/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-4 font-display text-[4.5rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.03]"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="relative font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                {entry.kind} / {entry.period}
              </p>
              <h3 className="relative mt-4 font-display text-lg font-medium leading-snug tracking-[-0.03em] text-zinc-100">
                {entry.role}
              </h3>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                {entry.organization}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                {entry.summary}
              </p>
              <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                {entry.slugs.length} linked{' '}
                {entry.slugs.length === 1 ? 'system' : 'systems'}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
