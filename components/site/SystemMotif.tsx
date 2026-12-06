import type { CSSProperties } from 'react';

/**
 * Deterministic, decorative topology sketch for a project.
 *
 * Same slug → same drawing, so the visual is stable across server/client
 * renders. It is a generated index motif, not an architecture diagram, and is
 * always exposed as `aria-hidden` decoration.
 */

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface MotifNode {
  x: number;
  y: number;
  radius: number;
  hub: boolean;
}

function buildMotif(slug: string, nodeCount: number) {
  const random = mulberry32(hashString(slug));
  const width = 420;
  const height = 260;
  const pad = 46;

  const nodes: MotifNode[] = [];
  for (let index = 0; index < nodeCount; index += 1) {
    const angle = (index / nodeCount) * Math.PI * 2 + random() * 0.7;
    const orbitX = width / 2 + Math.cos(angle) * (72 + random() * 108);
    const orbitY = height / 2 + Math.sin(angle) * (44 + random() * 66);
    nodes.push({
      x: Math.min(width - pad, Math.max(pad, orbitX + (random() - 0.5) * 34)),
      y: Math.min(height - pad, Math.max(pad, orbitY + (random() - 0.5) * 26)),
      radius: 2.6 + random() * 3.4,
      hub: false,
    });
  }

  const hubIndex = nodes.reduce(
    (best, node, index) => {
      const distance =
        Math.abs(node.x - width / 2) + Math.abs(node.y - height / 2);
      return distance < best.distance ? { index, distance } : best;
    },
    { index: 0, distance: Number.POSITIVE_INFINITY }
  ).index;
  nodes[hubIndex].hub = true;

  const edges: Array<[number, number]> = [];
  const connected = new Set<number>([hubIndex]);
  const pending = nodes
    .map((_, index) => index)
    .filter((index) => index !== hubIndex);

  while (pending.length > 0) {
    let best: { from: number; to: number; distance: number } | null = null;
    for (const from of connected) {
      for (const to of pending) {
        const distance = Math.hypot(
          nodes[from].x - nodes[to].x,
          nodes[from].y - nodes[to].y
        );
        if (!best || distance < best.distance) {
          best = { from, to, distance };
        }
      }
    }
    if (!best) break;
    edges.push([best.from, best.to]);
    connected.add(best.to);
    pending.splice(pending.indexOf(best.to), 1);
  }

  // A couple of cross-links keep the graph from reading as a plain tree.
  nodes.forEach((_, index) => {
    if (index === hubIndex || random() > 0.34) return;
    const partner = Math.floor(random() * nodes.length);
    if (partner === index || partner === hubIndex) return;
    if (edges.some(([a, b]) => (a === index && b === partner) || (a === partner && b === index))) {
      return;
    }
    edges.push([index, partner]);
  });

  return { width, height, nodes, edges, hubIndex };
}

export function SystemMotif({
  slug,
  accent,
  className,
  variant = 'card',
}: {
  slug: string;
  accent: string;
  className?: string;
  variant?: 'card' | 'hero';
}) {
  const nodeCount = variant === 'hero' ? 13 : 10;
  const { width, height, nodes, edges, hubIndex } = buildMotif(slug, nodeCount);
  const hub = nodes[hubIndex];
  const gradientId = `motif-${slug.replace(/[^a-z0-9-]/gi, '')}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ '--motif-accent': accent } as CSSProperties}
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle
        cx={width / 2}
        cy={height / 2}
        r={Math.min(width, height) * 0.46}
        fill={`url(#${gradientId})`}
      />

      <g stroke={accent} fill="none" opacity="0.2">
        <circle cx={width / 2} cy={height / 2} r="46" strokeDasharray="2 7" />
        <circle cx={width / 2} cy={height / 2} r="96" strokeDasharray="1 9" />
        <path d={`M${width / 2} 18 V${height - 18}`} strokeDasharray="2 12" />
        <path d={`M18 ${height / 2} H${width - 18}`} strokeDasharray="2 12" />
      </g>

      <g stroke={accent} strokeWidth="1">
        {edges.map(([from, to]) => {
          const a = nodes[from];
          const b = nodes[to];
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2 - 12;
          return (
            <path
              key={`${from}-${to}`}
              d={`M${a.x} ${a.y} Q${midX} ${midY} ${b.x} ${b.y}`}
              opacity={0.24 + ((from + to) % 4) * 0.06}
              className="motif-edge"
            />
          );
        })}
      </g>

      <g>
        {nodes.map((node, index) => (
          <g key={index}>
            {node.hub ? (
              <>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="17"
                  fill="none"
                  stroke={accent}
                  strokeOpacity="0.45"
                  strokeDasharray="3 6"
                  className="motif-orbit"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="9"
                  fill="none"
                  stroke={accent}
                  strokeOpacity="0.7"
                />
              </>
            ) : null}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.radius}
              fill={node.hub ? accent : '#0a0c10'}
              stroke={accent}
              strokeOpacity={node.hub ? 1 : 0.75}
              strokeWidth="1.2"
            />
          </g>
        ))}
      </g>

      <g
        fill={accent}
        fontFamily="var(--font-dm-mono), monospace"
        fontSize="6.5"
        letterSpacing="1.4"
        opacity="0.55"
      >
        <text x="22" y="26">NODE GRAPH</text>
        <text x={width - 22} y={height - 20} textAnchor="end">
          {String(nodeCount).padStart(2, '0')} NODES
        </text>
      </g>

      <g stroke={accent} opacity="0.5">
        <path d={`M14 14 h14 M14 14 v14`} fill="none" />
        <path d={`M${width - 14} 14 h-14 M${width - 14} 14 v14`} fill="none" />
        <path d={`M14 ${height - 14} h14 M14 ${height - 14} v-14`} fill="none" />
        <path
          d={`M${width - 14} ${height - 14} h-14 M${width - 14} ${height - 14} v-14`}
          fill="none"
        />
      </g>

      <circle cx={hub.x} cy={hub.y} r="3.5" fill={accent} opacity="0.85" />
    </svg>
  );
}
