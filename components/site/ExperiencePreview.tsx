import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '@/content/profile';

export function ExperiencePreview() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-preview-title"
      className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Experience / record</p>
            <h2
              id="experience-preview-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Shipped work &amp; active R&amp;D.
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.09em] text-signal transition-colors hover:text-[#ff664a]"
          >
            Open full dossier
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 divide-y divide-white/[0.07] border-b border-white/[0.07]">
          {experience.map((entry) => (
            <article
              key={entry.id}
              className="grid gap-3 py-5 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-start md:gap-8"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
                <span className="block text-zinc-400">{entry.period}</span>
                <span className="mt-1 block text-[9px] text-zinc-600">
                  {entry.kind}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-medium tracking-[-0.025em] text-zinc-100">
                  {entry.role}
                  <span className="ml-2 font-mono text-[11px] font-normal text-zinc-500">
                    @ {entry.organization}
                  </span>
                </h3>
                <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-zinc-400">
                  {entry.summary}
                </p>
              </div>

              <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.08em] text-zinc-600">
                {entry.slugs.length} {entry.slugs.length === 1 ? 'system' : 'systems'}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
