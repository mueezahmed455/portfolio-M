import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="shell flex min-h-[62vh] flex-col justify-center py-20"
    >
      <p className="mono-label">Error / 404</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl font-medium tracking-[-0.06em] text-zinc-50 md:text-6xl">
        This route isn&apos;t in the index.
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">
        The page may have moved, or the link was never part of the current
        build. The case studies and the CV are still where they should be.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-obsidian"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the lab
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-200"
        >
          Case studies
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
