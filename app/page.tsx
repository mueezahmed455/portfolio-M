import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LabExperience } from '@/components/interactive/LabExperience';
import { SystemsIndex } from '@/components/interactive/SystemsIndex';
import { EngineeringProofsSection } from '@/components/interactive/EngineeringProofsSection';
import { GitHubLedger } from '@/components/site/GitHubLedger';
import { PracticeAreas } from '@/components/site/PracticeAreas';
import { ExperiencePreview } from '@/components/site/ExperiencePreview';
import { ContactPanel } from '@/components/interactive/ContactPanel';
import { ArchitectureDiagram } from '@/components/site/ArchitectureDiagram';
import { engineeringNotes } from '@/content/notes';
import { profile } from '@/content/profile';

function NotesPreviewSection() {
  return (
    <section
      id="notes"
      aria-labelledby="notes-title"
      className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Engineering notes / disassembly &amp; DST</p>
            <h2
              id="notes-title"
              className="mt-2.5 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Measured notes from the source tree.
            </h2>
          </div>
          <Link
            href="/notes"
            className="inline-flex shrink-0 items-center gap-2 rounded-[3px] border border-white/[0.14] bg-[#101114] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#f2efe9] transition-colors hover:border-signal/60 hover:text-signal"
          >
            All {engineeringNotes.length} notes
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {engineeringNotes.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="rail-card group flex flex-col justify-between rounded-[4px] border border-white/[0.09] bg-[#101114] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
                  <span className="text-signal">{note.code}</span>
                  <span className="tick">{note.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-[17px] font-medium leading-snug tracking-[-0.025em] text-zinc-100 group-hover:text-white">
                  {note.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-zinc-400">
                  {note.subtitle}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[9.5px] uppercase tracking-[0.08em]">
                <span className="tick text-zinc-400">{note.metrics[0]?.value}</span>
                <span className="inline-flex items-center gap-1 text-zinc-500 group-hover:text-signal">
                  Read
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  const research = profile.projects.find(
    (project) => project.slug === 'spectra-gnn'
  );

  if (!research) return null;

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="swiss-frame grid gap-8 rounded-[4px] border border-white/[0.09] bg-[#101114] p-6 sm:p-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="mono-label">Research note / {research.code}</p>
              <span className="rounded border border-amber-300/25 bg-amber-300/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-amber-200">
                {research.status}
              </span>
            </div>
            <h2
              id="research-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.04em] text-zinc-50 md:text-4xl"
            >
              {research.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {research.tagline}
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-zinc-400">
              {research.problem}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={`/projects/${research.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.09em] text-signal transition-colors hover:text-[#ff664a]"
              >
                Read research note
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="font-mono text-[10px] text-zinc-500">
                Targeting IEEE TNNLS / FAccT
              </span>
            </div>
          </div>

          <ArchitectureDiagram code={research.code} diagram={research.diagram} compact />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="main-content">
      <LabExperience />
      <SystemsIndex />
      <EngineeringProofsSection />
      <GitHubLedger id="github" />
      <PracticeAreas />
      <NotesPreviewSection />
      <ResearchSection />
      <ExperiencePreview />

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
      >
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mono-label">Contact / enquiries</p>
            <h2
              id="contact-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Direct channel, no form theatre.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Open to founding-engineer roles, software/systems internships,
              technical collaboration, and private-beta conversations for
              Cognify OS.
            </p>
          </div>
          <ContactPanel />
        </div>
      </section>
    </main>
  );
}
