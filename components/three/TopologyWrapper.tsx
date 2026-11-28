'use client';

import dynamic from 'next/dynamic';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';
import { MacTrafficLights } from '@/components/site/MacWindow';

const SystemTopologyCanvas = dynamic(
  () => import('@/components/three/SystemTopologyCanvas'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
          LOADING TOPOLOGY…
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
            topology — {meta.short}
          </span>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:block">
          live shader
        </span>
      </div>
      <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[520px]">
        <SystemTopologyCanvas activeDomain={activeDomain} />
      </div>
    </div>
  );
}
