'use client';

import dynamic from 'next/dynamic';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';

const SystemTopologyCanvas = dynamic(
  () => import('@/components/three/SystemTopologyCanvas'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center font-mono text-[10px] tracking-[0.12em] text-zinc-600">
        INITIALISING WEBGL TOPOLOGY…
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
      className="relative h-[330px] w-full select-none overflow-hidden rounded-xl border border-white/[0.09] bg-[#07090c] sm:h-[410px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 46%, ${meta.accentHex}12, transparent 58%)`,
        }}
      />

      <span className="pointer-events-none absolute left-2.5 top-2 font-mono text-[10px] text-zinc-700">
        +
      </span>
      <span className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] text-zinc-700">
        +
      </span>
      <span className="pointer-events-none absolute bottom-2 left-2.5 font-mono text-[10px] text-zinc-700">
        +
      </span>
      <span className="pointer-events-none absolute bottom-2 right-2.5 font-mono text-[10px] text-zinc-700">
        +
      </span>

      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-400">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: meta.accentHex }}
        />
        <span>Topology // {meta.short}</span>
      </div>

      <div className="absolute inset-0 pt-5">
        <SystemTopologyCanvas activeDomain={activeDomain} />
      </div>

      <div className="pointer-events-none absolute inset-x-4 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
        <span>Containment mesh: icosahedron_r1.85</span>
        <span>Mode: deterministic</span>
      </div>
    </div>
  );
}
