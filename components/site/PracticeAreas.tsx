import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { practiceAreas, profile } from '@/content/profile';

const ACCENT: Record<string, { text: string; hex: string }> = {
  'ai-systems': { text: 'text-signal', hex: '#d8ef79' },
  backend: { text: 'text-sky-300', hex: '#7dd3fc' },
  automation: { text: 'text-violet-300', hex: '#c4b5fd' },
  product: { text: 'text-zinc-200', hex: '#e4e4e7' },
  'research-edge': { text: 'text-amber-200', hex: '#fde68a' },
};

export function PracticeAreas() {
  const projects = new Map(
    profile.projects.map((project) => [project.slug, project])
  );

  return (
    <section
      id="practice"
      aria-labelledby="practice-title"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.08] py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_40%_at_85%_0%,rgba(125,211,252,0.05),transparent_65%)]"
      />
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label flex items-center gap-3">
              <span className="h-px w-8 bg-signal" />
              Practice areas / system layers
            </p>
            <h2
              id="practice-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Depth across the stack.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-500">
            Not a list of languages. These are the layers I can own end to end,
            with the systems that demonstrate each one.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          {practiceAreas.map((area, index) => {
            const accent = ACCENT[area.id] ?? { text: 'text-zinc-400', hex: '#d4d4d8' };

            return (
              <article
                key={area.id}
                style={{ '--accent': accent.hex } as CSSProperties}
                className={`rail-card group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-surface/70 p-5 ${
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-70"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className={`font-mono text-[10px] tracking-[0.1em] ${accent.text}`}>
                      {area.index}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.035em] text-zinc-100">
                      {area.title}
                    </h3>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded border border-white/[0.08] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-zinc-600">
                    {area.slugs.length} systems
                  </span>
                </div>

                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {area.summary}
                </p>

                <div className="relative mt-5 space-y-1.5 border-t border-white/[0.06] pt-3">
                  {area.slugs.map((slug) => {
                    const project = projects.get(slug);
                    if (!project) return null;

                    return (
                      <Link
                        key={slug}
                        href={`/projects/${project.slug}`}
                        className="group/link flex items-center justify-between gap-3 rounded px-1 py-0.5 text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <span className="truncate">
                          <span className="mr-2 font-mono text-[9px] text-zinc-600">
                            {project.code}
                          </span>
                          {project.name}
                        </span>
                        <ArrowUpRight
                          className="h-3 w-3 shrink-0 text-zinc-600 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>

                <p className="relative mt-4 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                  {area.proof}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
