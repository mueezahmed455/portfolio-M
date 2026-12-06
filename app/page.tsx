import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LabExperience } from '@/components/interactive/LabExperience';
import { SystemsIndex } from '@/components/interactive/SystemsIndex';
import { PracticeAreas } from '@/components/site/PracticeAreas';
import { ExperiencePreview } from '@/components/site/ExperiencePreview';
import { ContactPanel } from '@/components/interactive/ContactPanel';
import { profile } from '@/content/profile';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Start with the boundary.',
    body: 'Define what a system is allowed to do, what it must never assume, and where responsibility changes hands. Then design the interfaces around those rules.',
  },
  {
    number: '02',
    title: 'Prefer visible state.',
    body: 'Good software makes its decisions inspectable. Clear states, useful traces and honest failure paths beat a polished surface that hides what happened.',
  },
  {
    number: '03',
    title: 'Ship the smallest real thing.',
    body: 'Keep the architecture deliberate, but let working behaviour decide what deserves to exist. A demonstrable system is more valuable than a speculative feature list.',
  },
];

function ResearchSection() {
  const research = profile.projects.find(
    (project) => project.slug === 'spectra-gnn'
  );

  if (!research) return null;

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="relative grid overflow-hidden rounded-2xl border border-white/[0.09] bg-elevated/60 shadow-[0_50px_120px_-70px_rgba(216,239,121,0.5)] lg:grid-cols-2">
          <span
            aria-hidden="true"
            className="absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-signal/80 to-transparent"
          />
          <div className="p-6 sm:p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <p className="mono-label">Research &amp; learning</p>
              <span className="rounded-full border border-amber-300/25 bg-amber-300/[0.07] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-amber-200">
                In revision
              </span>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-600">
              {research.code} / research note 001
            </p>
            <h2
              id="research-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              {research.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {research.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {research.problem}
            </p>

            <Link
              href={`/projects/${research.slug}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-signal transition-colors hover:text-[#e5f79b]"
            >
              Read the research note
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <div className="mt-6 border-t border-white/[0.08] pt-4 font-mono text-[10px] leading-relaxed text-zinc-500">
              Targeting IEEE TNNLS or FAccT. In revision following detailed
              lecturer feedback.
            </div>
          </div>

          <div className="relative border-t border-white/[0.08] bg-obsidian/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <svg
              viewBox="0 0 460 300"
              className="h-auto w-full"
              role="img"
              aria-label="A graph illustration with connected nodes and an emphasised embedding node"
            >
              <g
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              >
                <path d="M55 150 L145 72 L230 122 L330 55 L405 130 M55 150 L145 230 L230 122 L310 225 L405 130 M145 72 L145 230 M230 122 L330 55 M230 122 L310 225 M330 55 L405 130" />
                <path
                  d="M55 150 L230 122 L405 130"
                  stroke="rgba(216,239,121,0.25)"
                />
              </g>
              <g fill="#d8ef79">
                <circle cx="55" cy="150" r="7" />
                <circle cx="145" cy="72" r="5" />
                <circle cx="145" cy="230" r="5" />
                <circle cx="230" cy="122" r="9" />
                <circle cx="330" cy="55" r="6" />
                <circle cx="310" cy="225" r="6" />
                <circle cx="405" cy="130" r="7" />
              </g>
              <g
                fill="#71717a"
                fontFamily="monospace"
                fontSize="8"
                letterSpacing="1.5"
              >
                <text x="34" y="178">NODE A</text>
                <text x="208" y="98">EMBEDDING</text>
                <text x="372" y="158">NODE G</text>
              </g>
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
              <span>Relational learning / model evaluation</span>
              <span>Direction only</span>
            </div>
          </div>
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
      <PracticeAreas />
      <ExperiencePreview />

      <section
        id="approach"
        aria-labelledby="approach-title"
        className="border-y border-white/[0.08] bg-white/[0.015] py-20 md:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_2fr]">
          <div>
            <p className="mono-label">Engineering approach</p>
            <h2
              id="approach-title"
              className="mt-3 max-w-sm font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              How I tend to work.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              The same three constraints show up whether I&apos;m building an
              agent runtime, a backend platform, a commerce workflow or a
              browser prototype.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.number}
                className="rail-card group relative overflow-hidden rounded-xl border border-white/[0.08] bg-surface/70 p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-signal/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 font-display text-6xl font-semibold leading-none tracking-[-0.08em] text-white/[0.03]"
                >
                  {principle.number}
                </span>
                <span className="relative font-mono text-[10px] tracking-[0.1em] text-signal">
                  {principle.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-medium leading-snug tracking-[-0.03em] text-zinc-100">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ResearchSection />

      <section
        id="stack"
        aria-labelledby="stack-title"
        className="border-t border-white/[0.08] py-20 md:py-24"
      >
        <div className="shell">
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-label">Technical stack matrix</p>
              <h2
                id="stack-title"
                className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
              >
                Tools, used in context.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-500">
              Listed where they appear in current or documented project work —
              not as a claim of equal depth across every tool.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {profile.frameworks.map((group) => (
              <div
                key={group.group}
                className="rail-card group relative overflow-hidden rounded-xl border border-white/[0.08] bg-surface/70 p-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-70"
                />
                <h3 className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300">
                  {group.group}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/[0.07] bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-24 border-t border-white/[0.08] py-20 md:py-24"
      >
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mono-label">Contact / enquiries</p>
            <h2
              id="contact-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Start with a real conversation.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Open to engineering roles, technical collaboration, and product
              problems that need careful systems work. Email is the most
              reliable channel.
            </p>
          </div>
          <ContactPanel />
        </div>
      </section>
    </main>
  );
}
