import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProjectCard } from '@/components/site/ProjectCard';
import { RepositoryArchive } from '@/components/site/RepositoryArchive';
import { SystemMotif } from '@/components/site/SystemMotif';
import { DISCIPLINES, profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'Case studies',
  description:
    'Engineering case studies across AI infrastructure, backend platforms, automation, product engineering, security, embedded systems and applied research by Mueez Ahmed.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  const liveCount = profile.projects.filter((project) => project.live).length;
  const [featured, ...rest] = profile.projects;

  return (
    <main id="main-content" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="work-aurora" />

      <div className="shell py-12 md:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the lab
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:items-end">
          <div>
            <p className="mono-label flex items-center gap-3">
              <span className="h-px w-8 bg-signal" />
              Project archive / {profile.projects.length} systems
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.7rem,6.4vw,5rem)] font-medium leading-[0.93] tracking-[-0.065em] text-zinc-50">
              Engineering
              <br />
              case studies<span className="text-signal">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-[15px]">
              Problem, architecture and current scope for each project. The
              archive spans AI infrastructure, backend platforms, commerce
              automation, product engineering, security, embedded systems and
              research. Labels reflect reality — no inflated claims.
            </p>

            <div className="mt-7 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[0.1em]">
              {[
                `${profile.projects.length} systems`,
                `${liveCount} live builds`,
                `${DISCIPLINES.length} tracks`,
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="glass relative overflow-hidden rounded-2xl p-5">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent"
            />
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              <span>Archive motif</span>
              <span className="text-signal">{liveCount} live</span>
            </div>
            <SystemMotif
              slug="case-study-archive"
              accent="#d8ef79"
              variant="hero"
              className="mt-3 h-auto w-full"
            />
            <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600">
              Schematic motif — not an architecture diagram
            </p>
          </div>
        </header>

        <div aria-hidden="true" className="work-rule mt-10" />

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
            <span>Lead dossier</span>
            <span>{profile.projects.length} in archive</span>
          </div>
          <ProjectCard project={featured} featured index={0} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((project, index) => (
            <div key={project.slug} className="reveal h-full">
              <ProjectCard project={project} index={index + 1} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-start gap-3 border-t border-white/[0.06] pt-5 text-[11px] leading-relaxed text-zinc-500">
          <span className="mono-label shrink-0">Evidence note</span>
          <p className="max-w-3xl">
            Deployment status, source availability and research maturity are
            stated separately so the reader can see what exists today. A link is
            not presented as proof of a production deployment.
          </p>
        </div>

        <RepositoryArchive />
      </div>
    </main>
  );
}
