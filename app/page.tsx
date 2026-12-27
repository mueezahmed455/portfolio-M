import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LabExperience } from '@/components/interactive/LabExperience';
import { SystemsIndex } from '@/components/interactive/SystemsIndex';
import { EngineeringProofsSection } from '@/components/interactive/EngineeringProofsSection';
import { GitHubLedger } from '@/components/site/GitHubLedger';
import { PracticeAreas } from '@/components/site/PracticeAreas';
import { ExperiencePreview } from '@/components/site/ExperiencePreview';
import { ContactPanel } from '@/components/interactive/ContactPanel';
import { ArchitectureDiagram } from '@/components/site/ArchitectureDiagram';
import { profile } from '@/content/profile';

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
