import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Lock } from 'lucide-react';
import { ArchitectureDiagram } from '@/components/site/ArchitectureDiagram';
import { profile } from '@/content/profile';
import { DISCIPLINE_TONE } from '@/lib/discipline-tone';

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
      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
        {label}
      </p>
      <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.03em] text-zinc-100">
        {title}
      </h2>
      <div className="mt-3 text-[14.5px] leading-relaxed text-zinc-300">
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

  const tone = DISCIPLINE_TONE[project.discipline];
  const projectIndex = profile.projects.findIndex(
    (item) => item.slug === project.slug
  );
  const nextProject =
    profile.projects[(projectIndex + 1) % profile.projects.length];
  const hasPublicRepoLink = Boolean(
    project.repo.href &&
      project.links.some((link) => link.href === project.repo.href)
  );
  const hasGreenCi =
    project.repo.visibility === 'public' &&
    project.status.includes('Green CI');
  const ciWorkflowFile =
    project.slug === 'chronicle-eval' ? 'eval-gate.yml' : 'ci.yml';
  const ciWorkflowHref = `https://github.com/${project.repo.slug}/actions/workflows/${ciWorkflowFile}`;

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All case studies
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
          <span className="flex flex-wrap items-center gap-2.5">
            <span className="text-zinc-400">{project.code}</span>
            <span className={`rounded border px-2 py-0.5 text-[9px] ${tone.chip}`}>
              {project.discipline}
            </span>
            <span>{project.role}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-white/[0.1] bg-[#0c0e12] px-2.5 py-0.5">
            {project.live && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
            <span className={project.live ? 'text-emerald-300' : 'text-zinc-400'}>
              {project.status}
            </span>
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-medium tracking-[-0.045em] text-zinc-50 md:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-[#0c0e12] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/45 hover:text-signal"
            >
              {link.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ))}
          {project.repo.visibility === 'public' &&
            project.repo.href &&
            !hasPublicRepoLink && (
              <a
                href={project.repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-[#0c0e12] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-signal/45 hover:text-signal"
              >
                View GitHub source
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          {project.repo.visibility === 'private' && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/25 bg-amber-300/[0.06] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-amber-200">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Private repository · code staging
            </span>
          )}
        </div>
      </header>

      <div className="mt-10">
        <ArchitectureDiagram code={project.code} diagram={project.diagram} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <article className="space-y-8 lg:col-span-8">
          <CaseSection label="01 / Problem" title="The engineering problem">
            <p>{project.problem}</p>
          </CaseSection>

          <CaseSection label="02 / Architecture" title="System structure">
            <p>{project.architecture}</p>
          </CaseSection>

          <CaseSection label="03 / Trade-off" title="What was traded away">
            <p>{project.tradeoff}</p>
          </CaseSection>

          <section className="rounded-lg border border-signal/25 bg-signal/[0.03] p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-signal">
              {project.adr.code}
            </p>
            <h2 className="mt-2 font-display text-lg font-medium tracking-[-0.025em] text-zinc-100">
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

          <section className="rounded-lg border border-white/[0.08] bg-[#0b0d12] p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
              04 / Scope boundary
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.scopeNote}
            </p>
          </section>
        </article>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-20">
            {/* Repository & Deployment Provenance */}
            <div className="rounded-lg border border-white/[0.09] bg-[#0b0d12] p-4">
              <h2 className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
                Repository provenance
              </h2>
              <div className="mt-3 space-y-2.5 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500">Visibility</span>
                  {project.repo.visibility === 'public' ? (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/25 bg-emerald-400/[0.06] px-2 py-0.5 text-[9.5px] uppercase text-emerald-300">
                      <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                      Public
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded border border-amber-300/25 bg-amber-300/[0.06] px-2 py-0.5 text-[9.5px] uppercase text-amber-200">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      Private
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500">Language</span>
                  <span className="text-zinc-200">
                    {project.repo.primaryLanguage}
                  </span>
                </div>
                <div className="border-t border-white/[0.06] pt-2.5">
                  <p className="break-all text-zinc-300">{project.repo.slug}</p>
                  <p className="mt-1 font-sans text-[11.5px] leading-relaxed text-zinc-500">
                    {project.repo.note}
                  </p>
                  {project.repo.visibility === 'public' && project.repo.href ? (
                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      <a
                        href={project.repo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.08em] text-signal hover:text-[#ff664a]"
                      >
                        Open on GitHub
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {hasGreenCi && (
                        <a
                          href={ciWorkflowHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-emerald-400/30 bg-emerald-400/[0.07] px-2 py-0.5 text-[9.5px] uppercase tracking-[0.07em] text-emerald-300 transition-colors hover:border-emerald-300/60 hover:text-emerald-200"
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          GitHub Actions CI
                          <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            {project.facts.map((group) => {
              const text = 'text' in group ? group.text : undefined;

              return (
                <div
                  key={group.label}
                  className="rounded-lg border border-white/[0.08] bg-[#0b0d12] p-4"
                >
                  <h2 className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
                    {group.label}
                  </h2>
                  {group.items && (
                    <ul className="mt-3 space-y-1.5 text-[12px] leading-relaxed text-zinc-300">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-zinc-600">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {text && (
                    <p className="mt-3 text-[12px] leading-relaxed text-zinc-400">
                      {text}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="rounded-lg border border-white/[0.08] bg-[#0b0d12] p-4">
              <h2 className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
                Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-white/[0.07] bg-[#07080a] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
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
            <span className="mt-1.5 block font-display text-xl font-medium tracking-[-0.03em] text-zinc-200 group-hover:text-white">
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
