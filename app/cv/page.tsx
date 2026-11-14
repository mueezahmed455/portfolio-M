import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  experience,
  practiceAreas,
  profile,
  skillGroups,
} from '@/content/profile';

export const metadata: Metadata = {
  title: 'CV',
  description:
    'Printable CV for Mueez Ahmed — experience, AI systems, backend platforms, automation, product engineering and applied research.',
  alternates: {
    canonical: '/cv',
  },
};

export default function CvPage() {
  return (
    <main id="main-content" className="shell cv-page max-w-[880px] py-12 md:py-16">
      <div className="print-hide mb-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.08em]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the lab
        </Link>
        <span className="text-zinc-600">
          Press ⌘P / Ctrl+P to export a PDF
        </span>
      </div>

      <header className="border-b border-white/[0.12] pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-[-0.055em] text-zinc-50">
              {profile.name}
            </h1>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400">
              {profile.headline}
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
            {profile.location}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-400">
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-signal"
          >
            {profile.email}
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
            linkedin.com/in/mueezahmed
          </a>
        </div>
      </header>

      <section className="mt-7">
        <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          Profile
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {profile.thesis} {profile.intro}
        </p>
        <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.06em] text-zinc-500">
          {practiceAreas.map((area) => area.title).join(' · ')}
        </p>
      </section>

      <section className="mt-7">
        <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          Experience
        </h2>
        <div className="mt-2 space-y-3">
          {experience.map((entry) => (
            <article
              key={entry.id}
              className="break-inside-avoid border-b border-white/[0.07] pb-3 last:border-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-sm font-medium text-zinc-100">
                  {entry.role} — {entry.organization}
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                  {entry.period}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {entry.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-7">
        <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          Selected engineering work
        </h2>
        <div className="mt-2 space-y-3">
          {profile.projects.map((project) => (
            <article
              key={project.slug}
              className="cv-card break-inside-avoid border-b border-white/[0.07] pb-3 last:border-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-sm font-medium text-zinc-100">
                  {project.name} — {project.role}
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                  {project.status}
                </span>
              </div>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.06em] text-zinc-500">
                {project.code} / {project.discipline}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {project.tagline}
              </p>
              <p className="mt-1 font-mono text-[10px] leading-relaxed text-zinc-500">
                {project.stack.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <section>
          <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
            Education
          </h2>
          <div className="mt-2">
            <h3 className="font-display text-sm font-medium text-zinc-100">
              {profile.education.degree}
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              {profile.education.institution} · {profile.education.period}
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
            Recognition
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
            {profile.recognition.map((item) => (
              <li key={item.title} className="flex flex-wrap gap-x-2">
                <span className="text-zinc-100">{item.title}</span>
                <span className="text-zinc-500">{item.context}</span>
              </li>
            ))}
          </ul>
          <p className="cv-muted mt-2 font-mono text-[9px] leading-relaxed text-zinc-600">
            {profile.recognitionNote}
          </p>
        </section>
      </div>

      <section className="mt-7">
        <h2 className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
          Technical range
        </h2>
        <div className="mt-2 space-y-1.5">
          {skillGroups.map((group) => (
            <p key={group.id} className="text-xs leading-relaxed">
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-500">
                {group.title}:{' '}
              </span>
              <span className="text-zinc-300">{group.items.join(' · ')}</span>
            </p>
          ))}
        </div>
      </section>

      <footer className="mt-8 border-t border-white/[0.08] pt-4 font-mono text-[9px] leading-relaxed text-zinc-600">
        Project stage, deployment status, source availability and research
        maturity are described separately. No unsupported metrics.
      </footer>
    </main>
  );
}
