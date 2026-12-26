import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { practiceAreas, profile } from '@/content/profile';

export function PracticeAreas() {
  const projects = new Map(
    profile.projects.map((project) => [project.slug, project])
  );

  return (
    <section
      id="practice"
      aria-labelledby="practice-title"
      className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Practice areas / system layers</p>
            <h2
              id="practice-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Depth across the stack.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Four engineering layers mapped directly to documented systems and
            repository provenance.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {practiceAreas.map((area) => (
            <article
              key={area.id}
              className="rail-card flex flex-col rounded-lg border border-white/[0.08] bg-[#0b0d12] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-signal">
                    {area.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium tracking-[-0.03em] text-zinc-100">
                    {area.title}
                  </h3>
                </div>
                <span className="rounded border border-white/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                  {area.slugs.length} systems
                </span>
              </div>

              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-zinc-400">
                {area.summary}
              </p>

              <div className="mt-5 space-y-1 border-t border-white/[0.06] pt-3">
                {area.slugs.map((slug) => {
                  const project = projects.get(slug);
                  if (!project) return null;

                  return (
                    <Link
                      key={slug}
                      href={`/projects/${project.slug}`}
                      className="group flex items-center justify-between gap-3 rounded px-1 py-1 text-[12px] text-zinc-400 transition-colors hover:bg-white/[0.03] hover:text-zinc-100"
                    >
                      <span className="truncate">
                        <span className="mr-2 font-mono text-[9.5px] text-zinc-600">
                          {project.code}
                        </span>
                        {project.name}
                      </span>
                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 text-zinc-600 transition-colors group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
                {area.proof}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
