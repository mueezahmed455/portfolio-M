'use client';

import dynamic from 'next/dynamic';

const ViceBayGame = dynamic(() => import('@/components/three/ViceBayGame'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[min(70vh,640px)] place-items-center rounded-2xl border border-white/10 bg-[#0a0514]">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
        Loading Vice Bay…
      </div>
    </div>
  ),
});

export function ViceBaySection() {
  return (
    <section
      id="vice-bay"
      aria-labelledby="vice-bay-title"
      className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24"
    >
      <div className="shell">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">Interactive lab</p>
            <h2
              id="vice-bay-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-zinc-100 md:text-4xl"
            >
              Vice Bay
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              A from-scratch Three.js free-drive built into this portfolio. Hit the rings, stack score,
              stress the same stack used in the case studies — real input, real frame loop, no demo wallpaper.
            </p>
          </div>
          <a
            href="#vice-bay"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-300 hover:border-[#ff5e7a]/40 hover:text-white"
          >
            Scroll to play
          </a>
        </div>
        <ViceBayGame />
      </div>
    </section>
  );
}
