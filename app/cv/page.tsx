import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { experience, profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'CV',
  description:
    'Curriculum Vitae for Mueez Ahmed — AI Infrastructure & Systems Engineer.',
  alternates: {
    canonical: '/cv',
  },
};

const CV_FLAGSHIP_SLUGS = [
  'aegis-sandbox',
  'meridian-ledger',
  'prism-gateway',
  'systems-queue-benchmark',
  'quorum-kv',
  'tcp-from-scratch',
];

export default function CvPage() {
  const research = profile.projects.find(
    (project) => project.slug === 'spectra-gnn'
  );
  const selectedProjects = CV_FLAGSHIP_SLUGS.map((slug) =>
    profile.projects.find((project) => project.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main
      id="main-content"
      className="shell cv-page max-w-[860px] py-12 text-zinc-200 md:py-16"
    >
      <div className="print-hide mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.08em]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to overview
        </Link>
        <span className="text-zinc-600">
          Single-source CV · Press ⌘P to export PDF
        </span>
      </div>

      {/* HEADER */}
      <header className="border-b border-white/[0.12] pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="font-display text-3xl font-medium tracking-[-0.04em] text-zinc-50 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.03em] text-signal">
              {profile.headline}
            </p>
          </div>
          <p className="font-mono text-[11px] text-zinc-400">
            {profile.location} · {profile.phone}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-400">
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-signal"
          >
            {profile.email}
          </a>
          <span className="text-zinc-700">·</span>
          <a
            href={profile.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 transition-colors hover:text-signal"
          >
            {profile.siteUrl.replace(/^https?:\/\//, '')}
          </a>
          <span className="text-zinc-700">·</span>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            github.com/mueezahmed455
          </a>
          <span className="text-zinc-700">·</span>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-signal"
          >
            linkedin.com/in/mueezahmed1
          </a>
        </div>
      </header>

      {/* SUMMARY */}
      <section className="mt-6">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Summary
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
          {profile.summary}
        </p>
      </section>

      {/* EDUCATION */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Education
        </h2>
        <div className="mt-2 text-xs leading-relaxed sm:text-[13px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="font-medium text-zinc-100">
              {profile.education.institution},{' '}
              <span className="font-normal text-zinc-300">
                {profile.education.degree}
              </span>
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              {profile.education.period}
            </span>
          </div>
          <p className="mt-1 text-zinc-400">
            <span className="font-medium text-zinc-300">Coursework:</span>{' '}
            {profile.education.coursework}
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Experience
        </h2>
        <div className="mt-3 space-y-4">
          {experience.map((entry) => (
            <article key={entry.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  {entry.role},{' '}
                  <span className="font-normal text-zinc-300">
                    {entry.organization}
                  </span>
                </h3>
                <span className="font-mono text-[10px] text-zinc-400">
                  {entry.period}
                </span>
              </div>
              <ul className="mt-1.5 space-y-1 pl-4 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                {entry.highlights.map((bullet) => (
                  <li key={bullet} className="list-disc">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* SELECTED SYSTEMS */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Selected Systems
        </h2>
        <div className="mt-3 space-y-2.5">
          {selectedProjects.map((project) => (
            <article key={project.slug} className="break-inside-avoid">
              <div className="text-xs leading-snug sm:text-[13px]">
                <span className="font-semibold text-zinc-100">
                  {project.name}
                </span>{' '}
                <span className="font-mono text-[10px] text-zinc-500">
                  (
                  {project.repo.visibility === 'public'
                    ? 'public repo'
                    : 'private repo — code staged'}
                  )
                </span>{' '}
                <span className="text-zinc-600">·</span>{' '}
                <span className="font-mono text-[10.5px] text-zinc-400">
                  {project.stack.slice(0, 6).join(', ')}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-300 sm:text-[12.5px]">
                {project.tagline}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      {research && (
        <section className="mt-6 border-t border-white/[0.08] pt-4">
          <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
            Research
          </h2>
          <div className="mt-2 text-xs leading-relaxed sm:text-[13px]">
            <span className="font-semibold text-zinc-100">
              {research.name} ({research.status}):
            </span>{' '}
            <span className="text-zinc-300">{research.tagline}</span>
          </div>
        </section>
      )}

      {/* TECHNICAL SKILLS */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Technical Skills
        </h2>
        <div className="mt-2.5 space-y-1 text-xs leading-relaxed sm:text-[12.5px]">
          {profile.frameworks.map((group) => (
            <p key={group.group}>
              <span className="font-medium text-zinc-200">{group.group}:</span>{' '}
              <span className="text-zinc-400">{group.items.join(', ')}</span>
            </p>
          ))}
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="mt-6 border-t border-white/[0.08] pt-4">
        <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">
          Recognition
        </h2>
        <ul className="mt-2 space-y-1 text-xs sm:text-[13px]">
          {profile.recognition.map((item) => (
            <li key={item.title} className="flex flex-wrap gap-x-2">
              <span className="font-medium text-zinc-100">{item.title}</span>
              <span className="text-zinc-400">— {item.context}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 border-t border-white/[0.08] pt-4 font-mono text-[9px] leading-relaxed text-zinc-600">
        Generated from content/profile.ts — top {selectedProjects.length}{' '}
        selected systems shown for print density. Complete{' '}
        {profile.projects.length}-system archive at{' '}
        {profile.siteUrl.replace(/^https?:\/\//, '')}/projects.
      </footer>
    </main>
  );
}
