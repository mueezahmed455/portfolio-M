import type { DiagramTier, ProjectDiagram } from '@/content/profile';

const TIER_ORDER: DiagramTier[] = ['ingress', 'control', 'compute', 'storage'];

const TIER_META: Record<DiagramTier, { label: string; short: string }> = {
  ingress: { label: '01 / Ingress', short: 'Ingress' },
  control: { label: '02 / Control boundary', short: 'Control' },
  compute: { label: '03 / Runtime', short: 'Runtime' },
  storage: { label: '04 / State & sink', short: 'State' },
};

export function ArchitectureDiagram({
  code,
  diagram,
  compact = false,
}: {
  code: string;
  diagram: ProjectDiagram;
  compact?: boolean;
}) {
  const nodeById = new Map(diagram.nodes.map((node) => [node.id, node]));
  const activeTiers = TIER_ORDER.filter((tier) =>
    diagram.nodes.some((node) => node.tier === tier)
  );

  return (
    <figure
      className={`overflow-hidden rounded-[4px] border border-white/[0.09] bg-[#0a0a0c] ${
        compact ? 'p-3.5' : 'p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5 font-mono text-[9px] uppercase tracking-[0.12em]">
        <span className="text-zinc-400">
          TOPOLOGY <span className="text-zinc-600">{'//'}</span> {code}
        </span>
        <span className="rounded border border-signal/25 bg-signal/[0.05] px-2 py-0.5 text-[8.5px] text-signal">
          {diagram.boundaryLabel}
        </span>
      </div>

      <div
        className={`mt-3 grid gap-2 ${
          compact
            ? 'grid-cols-2'
            : activeTiers.length >= 4
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : 'sm:grid-cols-3'
        }`}
      >
        {activeTiers.map((tier) => {
          const tierNodes = diagram.nodes.filter((node) => node.tier === tier);
          const isControl = tier === 'control';
          return (
            <div key={tier} className="flex min-w-0 flex-col gap-1.5">
              <span
                className={`font-mono text-[8px] uppercase tracking-[0.12em] ${
                  isControl ? 'text-signal/90' : 'text-zinc-600'
                }`}
              >
                {compact ? TIER_META[tier].short : TIER_META[tier].label}
              </span>
              {tierNodes.map((node) => (
                <div
                  key={node.id}
                  className={`min-w-0 rounded-[3px] border px-2.5 py-2 ${
                    isControl
                      ? 'border-signal/40 bg-signal/[0.07]'
                      : 'border-white/[0.08] bg-[#111216]'
                  }`}
                >
                  <div className="truncate font-mono text-[10.5px] font-medium text-zinc-100">
                    {node.label}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[9px] text-zinc-500">
                    {node.detail}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/[0.06] pt-2.5 font-mono text-[9px] text-zinc-500">
        {diagram.edges.map((edge, idx) => {
          const from = nodeById.get(edge.from)?.label ?? edge.from;
          const to = nodeById.get(edge.to)?.label ?? edge.to;
          return (
            <span
              key={`${edge.from}-${edge.to}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5"
            >
              <span className="text-zinc-300">{from}</span>
              <span className="text-signal">→</span>
              <span className="text-zinc-300">{to}</span>
              {edge.label ? (
                <span className="text-zinc-500">[{edge.label}]</span>
              ) : null}
            </span>
          );
        })}
      </div>

      <figcaption className="mt-2.5 font-sans text-[11px] leading-relaxed text-zinc-500">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
