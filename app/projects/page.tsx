import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProjectsArchive } from '@/components/interactive/ProjectsArchive';
import { GitHubLedger } from '@/components/site/GitHubLedger';
import { DISCIPLINES, profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'Systems archive',
  description:
    'Curated archive of AI infrastructure, Rust systems, security sandboxes, financial ledgers, embedded engineering, and live web platforms by Mueez Ahmed.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  const liveCount = profile.projects.filter((project) => project.live).length;
  const publicCount = profile.projects.filter(
    (project) => project.repo.visibility === 'public'
  ).length;
  const privateCount = profile.projects.length - publicCount;

  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to overview
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <p className="mono-label">Systems archive / {profile.projects.length} dossiers</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-[-0.045em] text-zinc-50 md:text-5xl">
          Engineering case studies.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Problem statement, typed topology diagram, trade-off, ADR, and honest
          repository visibility across {DISCIPLINES.length} tracks. Public
          builds link directly to GitHub; upcoming source uploads are labeled
          explicitly as private staged repositories.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[9.5px] uppercase tracking-[0.09em]">
          <span className="rounded border border-white/[0.1] bg-[#0c0e12] px-3 py-1.5 text-zinc-300">
            {profile.projects.length} curated systems
          </span>
          <span className="rounded border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-1.5 text-emerald-300">
            {publicCount} public repos
          </span>
          <span className="rounded border border-amber-300/25 bg-amber-300/[0.06] px-3 py-1.5 text-amber-200">
            {privateCount} private · staged
          </span>
          <span className="rounded border border-white/[0.1] bg-[#0c0e12] px-3 py-1.5 text-zinc-300">
            {liveCount} live deployments
          </span>
        </div>
      </header>

      <ProjectsArchive />

      <GitHubLedger id="repositories" compact />
    </main>
  );
}
