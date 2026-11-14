import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { profile } from '@/content/profile';

export function generateStaticParams() {
  return profile.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = profile.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: 'Case study not found' };
  }

  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${project.discipline}`,
      description: project.tagline,
      type: 'article',
    },
  };
}

function CaseSection({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
        {label}
      </p>
      <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.03em] text-zinc-100">
        {title}
      </h2>
      <div className="mt-3 text-sm leading-relaxed text-zinc-300">
        {children}
      </div>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = profile.projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const projectIndex = profile.projects.findIndex(
    (item) => item.slug === project.slug
  );
  const nextProject =
    profile.projects[(projectIndex + 1) % profile.projects.length];

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All case studies
      </Link>

      <header className="mt-9 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
          <span className="flex flex-wrap items-center gap-3">
            <span>{project.code}</span>
            <span className="rounded border border-white/[0.1] px-2 py-0.5 text-zinc-400">
              {project.discipline}
            </span>
            <span>{project.role}</span>
          </span>
          <span className="rounded border border-white/[0.1] px-2 py-0.5">
            {project.status}
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-medium tracking-[-0.06em] text-zinc-50 md:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">
          {project.tagline}
        </p>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/50 hover:text-signal"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <article className="space-y-8 lg:col-span-8">
          <CaseSection label="01 / Problem" title="The problem">
            <p>{project.problem}</p>
          </CaseSection>

          <CaseSection label="02 / System architecture" title="How it is structured">
            <p>{project.architecture}</p>
          </CaseSection>

          <CaseSection label="03 / Hardest trade-off" title="What was traded away">
            <p>{project.tradeoff}</p>
          </CaseSection>

          <section className="rounded-xl border border-signal/20 bg-signal/[0.035] p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-signal/80">
              {project.adr.code}
            </p>
            <h2 className="mt-2 font-display text-lg font-medium tracking-[-0.03em] text-zinc-100">
              {project.adr.title}
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed">
              <p className="text-zinc-300">
                <span className="font-medium text-zinc-100">Decision: </span>
                {project.adr.decision}
              </p>
              <p className="text-zinc-400">
                <span className="font-medium text-zinc-200">Consequence: </span>
                {project.adr.consequence}
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-white/[0.09] bg-surface/60 p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
              04 / Scope, stated plainly
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.scopeNote}
            </p>
          </section>
        </article>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            {project.facts.map((group) => {
              const text = 'text' in group ? group.text : undefined;

              return (
                <div
                  key={group.label}
                  className="rounded-xl border border-white/[0.08] bg-surface/60 p-4"
                >
                  <h2 className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                    {group.label}
                  </h2>
                  {group.items && (
                    <ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-zinc-300">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-zinc-600">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {text && (
                    <p className="mt-3 text-[11px] leading-relaxed text-zinc-400">
                      {text}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="rounded-xl border border-white/[0.08] bg-surface/60 p-4">
              <h2 className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-white/[0.07] bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-surface/60 p-4">
              <h2 className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                Role
              </h2>
              <p className="mt-3 text-[11px] leading-relaxed text-zinc-300">
                {project.role}
              </p>
            </div>
          </div>
        </aside>
      </div>

      <nav
        aria-label="Next case study"
        className="mt-14 border-t border-white/[0.08] pt-6"
      >
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex flex-wrap items-center justify-between gap-4"
        >
          <span>
            <span className="mono-label">Next case study</span>
            <span className="mt-2 block font-display text-xl font-medium tracking-[-0.03em] text-zinc-200 group-hover:text-white">
              {nextProject.name}
            </span>
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 group-hover:text-signal">
            {nextProject.code}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </nav>
    </main>
  );
}
