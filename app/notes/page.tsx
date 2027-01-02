import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { engineeringNotes } from '@/content/notes';

export const metadata: Metadata = {
  title: 'Engineering Notes',
  description:
    'Deep-dive systems engineering notes backed by ARM64 disassembly, deterministic crash simulation bugs, and measured Apple Silicon benchmarks.',
  alternates: {
    canonical: '/notes',
  },
};

export default function NotesIndexPage() {
  return (
    <main id="main-content" className="shell py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Overview
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="mono-label">Engineering notes / technical dispatches</p>
          <span className="rounded border border-white/[0.1] bg-[#101114] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-400">
            {engineeringNotes.length} published
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-[-0.045em] text-zinc-50 md:text-5xl">
          Disassembly, crash bugs, and measured internals.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
          Long-form technical write-ups drawn directly from my public Rust
          repositories — every instruction mnemonic, failure mode, and latency
          number is reproduced from real code and hardware runs on disk.
        </p>
      </header>

      <section
        aria-label="Engineering notes list"
        className="mt-8 space-y-5"
      >
        {engineeringNotes.map((note) => (
          <article
            key={note.slug}
            className="swiss-frame group rounded-[4px] border border-white/[0.09] bg-[#101114] p-6 transition-colors hover:border-signal/45 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
              <span className="flex flex-wrap items-center gap-2.5">
                <span className="text-signal">{note.code}</span>
                <span>·</span>
                <span>{note.category}</span>
              </span>
              <span className="tick text-zinc-500">
                {note.date} · {note.readTime}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.035em] text-zinc-50 transition-colors group-hover:text-white sm:text-[26px]">
              <Link href={`/notes/${note.slug}`} className="hover:underline">
                {note.title}
              </Link>
            </h2>

            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-400">
              {note.abstract}
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {note.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[3px] border border-white/[0.07] bg-[#0a0a0c] px-3 py-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                    {metric.label}
                  </p>
                  <p className="tick mt-1 font-mono text-[12px] font-medium text-zinc-100">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4 font-mono text-[10px] uppercase tracking-[0.09em]">
              <Link
                href={`/notes/${note.slug}`}
                className="inline-flex items-center gap-1.5 text-signal transition-colors hover:text-[#ff664a]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Read note
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <div className="flex flex-wrap items-center gap-4 text-zinc-400">
                <Link
                  href={`/projects/${note.projectSlug}`}
                  className="transition-colors hover:text-zinc-100"
                >
                  Case study →
                </Link>
                {note.repos.map((repo) => (
                  <a
                    key={repo.href}
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
                  >
                    {repo.label.replace(/^mueezahmed455\//, '')}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
