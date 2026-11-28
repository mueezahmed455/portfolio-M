'use client';

import dynamic from 'next/dynamic';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';
import { MacTrafficLights } from '@/components/site/MacWindow';

const MiamiDriveGame = dynamic(
  () => import('@/components/three/MiamiDriveGame'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border border-white/10 border-t-[#ff5e7a]" />
        <div className="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
          LOADING VICE BAY…
        </div>
      </div>
    ),
  }
);

export function TopologyWrapper({
  activeDomain,
}: {
  activeDomain: WorkbenchDomain;
}) {
  const meta = DOMAIN_META[activeDomain];

  return (
    <div
      role="img"
      aria-label={`Interactive 3D topology for ${meta.short}: ${meta.description}`}
      className="mac-window group relative w-full select-none overflow-hidden"
    >
      <div className="mac-titlebar">
        <MacTrafficLights />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-20">
          <span className="truncate font-mono text-[10px] tracking-[0.08em] text-zinc-300">
            vice-bay — {meta.short} — 80×24
          </span>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:block">
          bloom · reflections
        </span>
      </div>
      <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
      {/* ambient glow follows domain accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 46%, ${meta.accentHex}26, transparent 58%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.06), transparent 40%)`,
        }}
      />
      {/* scanline + vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '100% 4px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 120px rgba(0,0,0,0.7)',
        }}
      />

      <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-zinc-700">+</span>
      <span className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] text-zinc-700">+</span>
      <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-zinc-700">+</span>
      <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] text-zinc-700">+</span>

      <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
        <span
          className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md"
        >
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: meta.accentHex }}
          />
          Vice Bay // {meta.short}
        </span>
        <span className="hidden rounded-full border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-400 backdrop-blur-md sm:inline">
          bloom · reflections · free drive
        </span>
      </div>

      <div className="pointer-events-none absolute right-4 top-4 z-10 hidden flex-col items-end gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:flex">
        <span className="tick">VICE.BAY — v2027.1</span>
        <span style={{ color: meta.accentHex }}>● WASD to drive</span>
      </div>

      <div className="absolute inset-0 z-0">
        <MiamiDriveGame activeDomain={activeDomain} />
      </div>

      <div className="pointer-events-none absolute inset-x-4 bottom-3 z-[5] hidden flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-black/55 px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-400 backdrop-blur-xl sm:flex">
        <span className="truncate">{meta.description}</span>
        <span className="shrink-0 text-zinc-500">WASD · SHIFT boost · R reset · C camera · chase the rings</span>
      </div>
      </div>
    </div>
  );
}
