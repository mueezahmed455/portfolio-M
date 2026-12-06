import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { publicRepositories } from '@/content/profile';

const KIND_TONE = {
  'Featured system': 'border-signal/25 bg-signal/[0.05] text-signal',
  'Early experiment': 'border-white/[0.08] bg-white/[0.03] text-zinc-500',
} as const;

export function RepositoryArchive() {
  const featuredCount = publicRepositories.filter(
    (repository) => repository.kind === 'Featured system'
  ).length;
  const archiveCount = publicRepositories.length - featuredCount;

  return (
    <section
      id="repositories"
      aria-labelledby="repositories-title"
      className="mt-16 border-t border-white/[0.08] pt-10"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mono-label flex items-center gap-3">
            <span className="h-px w-8 bg-signal" />
            GitHub / public source
          </p>
          <h2
            id="repositories-title"
            className="mt-4 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
          >
            Every original build, indexed.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
            {publicRepositories.length} public repositories: {featuredCount}{' '}
            featured systems and {archiveCount} early experiments. Forks and this
            portfolio&apos;s own source are excluded.
          </p>
        </div>
        <div className="flex gap-2 font-mono text-[9px] uppercase tracking-[0.1em]">
          <span className="rounded-full border border-signal/25 bg-signal/[0.05] px-3 py-1.5 text-signal">
            {featuredCount} featured
          </span>
          <span className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-zinc-400">
            {archiveCount} experiments
          </span>
        </div>
      </div>

      <div className="mt-8 border-y border-white/[0.08]">
        {publicRepositories.map((repository, index) => (
          <article
            key={repository.href}
            className="group relative grid gap-4 border-b border-white/[0.06] px-3 py-5 transition-colors last:border-b-0 hover:bg-white/[0.02] md:grid-cols-[3rem_6.5rem_1fr_auto] md:gap-6"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-3 left-0 w-px scale-y-0 bg-signal/70 transition-transform duration-300 group-hover:scale-y-100"
            />
            <span className="font-mono text-[9px] tabular-nums tracking-[0.1em] text-zinc-600">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2 md:block">
              <span className="font-mono text-[9px] tracking-[0.1em] text-zinc-500">
                {repository.year}
              </span>
              <span
                className={`rounded border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.06em] md:mt-2 md:inline-block ${KIND_TONE[repository.kind]}`}
              >
                {repository.kind}
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-medium tracking-[-0.03em] text-zinc-100">
                  {repository.name}
                </h3>
                {repository.caseStudy && (
                  <Link
                    href={`/projects/${repository.caseStudy}`}
                    className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.08em] text-signal transition-opacity hover:opacity-70"
                  >
                    Case study
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <p className="mt-2 max-w-3xl text-[11px] leading-relaxed text-zinc-400">
                {repository.summary}
              </p>
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.06em] text-zinc-600">
                {repository.stack}
              </p>
            </div>

            <div className="flex items-start gap-4 md:flex-col md:items-end">
              {repository.live && (
                <a
                  href={repository.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-400 transition-colors hover:text-signal"
                >
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  Live
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              <a
                href={repository.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500 transition-colors hover:text-zinc-100"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
