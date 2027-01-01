import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  experience,
  profile,
  skillGroups,
} from '@/content/profile';

export const metadata: Metadata = {
  title: 'Experience & skills',
  description:
    'Experience, technical range and selected evidence for Mueez Ahmed across AI systems, backend platforms, commerce, automation and embedded engineering.',
  alternates: {
    canonical: '/experience',
  },
};

export default function ExperiencePage() {
  const liveCount = profile.projects.filter((project) => project.live).length;
  const publicCount = profile.projects.filter(
    (project) => project.repo.visibility === 'public'
  ).length;
  const projects = new Map(
    profile.projects.map((project) => [project.slug, project])
  );

  const stats = [
    { value: profile.projects.length, label: 'documented systems' },
    { value: liveCount, label: 'live builds' },
    { value: experience.length, label: 'experience entries' },
    { value: publicCount, label: 'public repositories' },
  ];

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <div className="print-hide flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.08em]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the lab
        </Link>
        <span className="text-zinc-600">Evidence dossier / 2027</span>
      </div>

      <header className="mt-10 border-b border-white/[0.08] pb-8">
        <p className="mono-label">Experience / engineering dossier</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-[-0.06em] text-zinc-50 md:text-5xl">
          A record of shipped work.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Independent systems, product engineering, research and a hardware
          prototype. Every entry links to a system, a source repository or a
          stated boundary. Only work that can be inspected appears here.
        </p>

        <div className="mt-7 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-obsidian p-4">
              <div className="font-display text-2xl font-medium tracking-[-0.04em] text-zinc-100">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
        <aside className="space-y-4 self-start lg:sticky lg:top-24">
          <section className="rounded-xl border border-white/[0.08] bg-surface/70 p-5">
            <p className="mono-label">Education</p>
            <h2 className="mt-3 font-display text-lg font-medium leading-snug tracking-[-0.03em] text-zinc-100">
              {profile.education.degree}
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              {profile.education.institution}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
              {profile.education.period} / {profile.location}
            </p>
            {profile.education.coursework && (
              <p className="mt-3 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-zinc-400">
                <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                  Coursework:{' '}
                </span>
                {profile.education.coursework.replace(/^Relevant coursework:\s*/i, '')}
              </p>
            )}
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-surface/70 p-5">
            <p className="mono-label">Recognition</p>
            <ul className="mt-3 space-y-2">
              {profile.recognition.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-wrap items-baseline gap-x-2 text-sm"
                >
                  <span className="text-zinc-200">{item.title}</span>
                  <span className="text-[11px] text-zinc-500">
                    {item.context}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[9px] leading-relaxed text-zinc-600">
              {profile.recognitionNote}
            </p>
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-surface/70 p-5">
            <p className="mono-label">Links &amp; Contact</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-zinc-400">
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-signal"
              >
                Email
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-signal"
              >
                {profile.phone}
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-signal"
              >
                GitHub ↗
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-signal"
              >
                LinkedIn ↗
              </a>
              <Link href="/cv" className="transition-colors hover:text-signal">
                CV
              </Link>
            </div>
          </section>
        </aside>

        <section aria-labelledby="timeline-title">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
            <h2
              id="timeline-title"
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500"
            >
              Timeline
            </h2>
            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
              {experience.length} entries
            </span>
          </div>

          <div className="mt-6">
            {experience.map((entry) => (
              <article
                key={entry.id}
                className="relative border-l border-white/[0.1] pb-9 pl-6 last:pb-0"
              >
                <span
                  className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full border border-signal bg-obsidian"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2 font-mono text-[8px] uppercase tracking-[0.08em]">
                  <span className="rounded border border-signal/25 bg-signal/[0.05] px-2 py-1 text-signal">
                    {entry.kind}
                  </span>
                  <span className="text-zinc-600">{entry.period}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.035em] text-zinc-100">
                  {entry.role}
                </h3>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                  {entry.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {entry.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-[12px] leading-relaxed text-zinc-300"
                    >
                      <span className="mt-0.5 text-zinc-600">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.slugs.map((slug) => {
                    const project = projects.get(slug);
                    if (!project) return null;

                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="group inline-flex items-center gap-1.5 rounded border border-white/[0.08] px-2 py-1 font-mono text-[9px] text-zinc-400 transition-colors hover:border-signal/30 hover:text-zinc-100"
                      >
                        <span className="text-zinc-600">{project.code}</span>
                        {project.name}
                        <ArrowUpRight
                          className="h-3 w-3 text-zinc-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section
        id="skills"
        aria-labelledby="skills-title"
        className="mt-16 border-t border-white/[0.08] pt-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Skills / technical range</p>
            <h2
              id="skills-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Evidence beats percentages.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-500">
            Grouped by where each tool is actually used, with links back to the
            system that proves it. No self-assigned proficiency scores.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <article
              key={group.id}
              className="flex flex-col rounded-xl border border-white/[0.08] bg-surface/70 p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-signal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.035em] text-zinc-100">
                    {group.title}
                  </h3>
                </div>
                <span className="rounded border border-white/[0.08] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-zinc-600">
                  {group.items.length} tools
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {group.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-white/[0.07] bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
                {group.slugs.map((slug) => {
                  const project = projects.get(slug);
                  if (!project) return null;

                  return (
                    <Link
                      key={slug}
                      href={`/projects/${slug}`}
                      className="font-mono text-[8px] uppercase tracking-[0.06em] text-zinc-500 transition-colors hover:text-signal"
                    >
                      {project.name} ↗
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 rounded-xl border border-white/[0.09] bg-elevated/60 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mono-label">Next</p>
          <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.04em] text-zinc-100">
            Go deeper on the systems.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
            Each case study covers the problem, architecture, trade-off and
            evidence boundary. The CV condenses the same record for print.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-signal/30 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-signal transition-colors hover:bg-signal/[0.06]"
          >
            Case studies
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
          >
            CV
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
