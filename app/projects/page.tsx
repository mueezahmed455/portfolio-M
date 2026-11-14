import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProjectCard } from '@/components/site/ProjectCard';
import { RepositoryArchive } from '@/components/site/RepositoryArchive';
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

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to the lab
      </Link>

      <div className="mt-10 border-b border-white/[0.08] pb-8">
        <p className="mono-label">
          Project archive / {profile.projects.length} systems
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.06em] text-zinc-50 md:text-5xl">
          Engineering case studies.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Problem, architecture and current scope for each project. The archive
          spans AI infrastructure, backend platforms, commerce automation,
          product engineering, security, embedded systems and research. Labels
          reflect reality — no inflated claims.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
          <span>
            <span className="text-zinc-200">{profile.projects.length}</span>{' '}
            systems
          </span>
          <span>
            <span className="text-zinc-200">{liveCount}</span> live builds
          </span>
          <span>
            <span className="text-zinc-200">{DISCIPLINES.length}</span> tracks
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {profile.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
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
    </main>
  );
}
