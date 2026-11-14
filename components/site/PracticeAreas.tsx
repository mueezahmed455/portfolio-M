import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { practiceAreas, profile } from '@/content/profile';

const ACCENT: Record<string, string> = {
  'ai-systems': 'text-signal',
  backend: 'text-sky-300',
  automation: 'text-violet-300',
  product: 'text-zinc-200',
  'research-edge': 'text-amber-200',
};

export function PracticeAreas() {
  const projects = new Map(
    profile.projects.map((project) => [project.slug, project])
  );

  return (
    <section
      id="practice"
      aria-labelledby="practice-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Practice areas / system layers</p>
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
          {practiceAreas.map((area, index) => (
            <article
              key={area.id}
              className={`flex flex-col rounded-xl border border-white/[0.08] bg-surface/70 p-5 transition-colors hover:border-zinc-600 ${
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.1em] ${
                      ACCENT[area.id] ?? 'text-zinc-400'
                    }`}
                  >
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

              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                {area.summary}
              </p>

              <div className="mt-5 space-y-1.5 border-t border-white/[0.06] pt-3">
                {area.slugs.map((slug) => {
                  const project = projects.get(slug);
                  if (!project) return null;

                  return (
                    <Link
                      key={slug}
                      href={`/projects/${project.slug}`}
                      className="group flex items-center justify-between gap-3 rounded px-1 py-0.5 text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      <span className="truncate">
                        <span className="mr-2 font-mono text-[9px] text-zinc-600">
                          {project.code}
                        </span>
                        {project.name}
                      </span>
                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 text-zinc-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                {area.proof}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
