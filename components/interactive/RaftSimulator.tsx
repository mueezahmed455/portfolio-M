'use client';

import { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Scissors,
  Skull,
  StepForward,
  Plus,
} from 'lucide-react';
import {
  appendClientWrite,
  canReach,
  createInitialCluster,
  killCurrentLeader,
  stepRaftTick,
  toggleNetworkPartition,
  toggleNodeAlive,
  type RaftClusterState,
} from '@/lib/raft-sim';

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  N1: { x: 88, y: 78 },
  N2: { x: 88, y: 202 },
  N3: { x: 264, y: 54 },
  N4: { x: 342, y: 140 },
  N5: { x: 264, y: 226 },
};

const LINKS: Array<[string, string]> = [
  ['N1', 'N2'],
  ['N1', 'N3'],
  ['N1', 'N4'],
  ['N2', 'N4'],
  ['N2', 'N5'],
  ['N3', 'N4'],
  ['N3', 'N5'],
  ['N4', 'N5'],
];

export function RaftSimulator() {
  const [cluster, setCluster] = useState<RaftClusterState>(createInitialCluster);
  const [autoRun, setAutoRun] = useState(false);

  useEffect(() => {
    if (!autoRun) return;
    const id = window.setInterval(() => {
      setCluster((prev) => stepRaftTick(prev));
    }, 950);
    return () => window.clearInterval(id);
  }, [autoRun]);

  const nodeMap = new Map(cluster.nodes.map((node) => [node.id, node]));
  const aliveCount = cluster.nodes.filter((n) => n.alive).length;
  const maxCommitted = Math.max(...cluster.nodes.map((n) => n.commitIndex));
  const activeLeaders = cluster.nodes.filter(
    (n) => n.alive && n.role === 'leader'
  );

  // Split-brain invariant check: no two nodes hold different committed entries at the same index
  let invariantValid = true;
  for (let idx = 0; idx < maxCommitted; idx += 1) {
    const seen = new Set<string>();
    for (const node of cluster.nodes) {
      if (node.commitIndex > idx && node.log[idx]) {
        seen.add(`${node.log[idx].term}:${node.log[idx].command}`);
      }
    }
    if (seen.size > 1) invariantValid = false;
  }

  return (
    <div className="space-y-5 font-mono text-xs">
      {/* Control strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCluster((prev) => appendClientWrite(prev))}
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-signal px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0a0a0c] transition-colors hover:bg-[#ff664a]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Append write
          </button>
          <button
            type="button"
            onClick={() => setCluster((prev) => killCurrentLeader(prev))}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-400/30 bg-rose-400/[0.06] px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] text-rose-200 transition-colors hover:border-rose-400/60"
          >
            <Skull className="h-3.5 w-3.5" aria-hidden="true" />
            Kill leader
          </button>
          <button
            type="button"
            onClick={() => setCluster((prev) => toggleNetworkPartition(prev))}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] transition-colors ${
              cluster.partitioned
                ? 'border-amber-300/45 bg-amber-300/[0.1] text-amber-200'
                : 'border-white/[0.12] bg-[#080a0e] text-zinc-300 hover:border-white/30'
            }`}
          >
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
            {cluster.partitioned ? 'Heal partition' : 'Split [2 | 3]'}
          </button>
          <button
            type="button"
            onClick={() => setCluster((prev) => stepRaftTick(prev))}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#080a0e] px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] text-zinc-200 transition-colors hover:border-white/30"
          >
            <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
            Step tick
          </button>
          <button
            type="button"
            aria-pressed={autoRun}
            onClick={() => setAutoRun((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] transition-colors ${
              autoRun
                ? 'border-emerald-400/40 bg-emerald-400/[0.08] text-emerald-300'
                : 'border-white/[0.12] bg-[#080a0e] text-zinc-400 hover:border-white/30 hover:text-zinc-200'
            }`}
          >
            {autoRun ? (
              <Pause className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Play className="h-3 w-3" aria-hidden="true" />
            )}
            {autoRun ? 'Pause' : 'Auto-tick'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoRun(false);
              setCluster(createInitialCluster());
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.09] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.08em] text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10px] tabular-nums">
          <span className="rounded border border-white/[0.08] bg-[#080a0e] px-2 py-1 text-zinc-400">
            tick {cluster.tick} · alive {aliveCount}/5
          </span>
          <span
            className={`rounded border px-2 py-1 uppercase tracking-[0.06em] ${
              invariantValid
                ? 'border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-300'
                : 'border-rose-400/40 bg-rose-400/[0.1] text-rose-300'
            }`}
          >
            Log Safety: {invariantValid ? 'VERIFIED' : 'VIOLATED'}
          </span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* SVG Cluster Topology */}
        <div className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4 lg:col-span-5">
          <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
            <span>Cluster topology (click node to crash/restart)</span>
            <span>quorum ≥ 3</span>
          </div>

          <svg
            viewBox="0 0 420 280"
            className="mt-3 h-auto w-full select-none"
            role="img"
            aria-label="5-node Raft cluster topology"
          >
            {/* Partition divider when split */}
            {cluster.partitioned && (
              <g>
                <line
                  x1="176"
                  y1="14"
                  x2="176"
                  y2="266"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.7"
                />
                <text
                  x="88"
                  y="24"
                  textAnchor="middle"
                  fill="#fbbf24"
                  fontSize="9"
                  letterSpacing="1"
                >
                  MINORITY (2/5)
                </text>
                <text
                  x="296"
                  y="24"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="9"
                  letterSpacing="1"
                >
                  MAJORITY (3/5)
                </text>
              </g>
            )}

            {/* Links */}
            {LINKS.map(([fromId, toId]) => {
              const a = nodeMap.get(fromId);
              const b = nodeMap.get(toId);
              if (!a || !b) return null;
              const reachable = canReach(a, b, cluster.partitioned);
              const pa = NODE_COORDS[fromId];
              const pb = NODE_COORDS[toId];
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={
                    reachable
                      ? 'rgba(255, 77, 46, 0.28)'
                      : 'rgba(255, 255, 255, 0.06)'
                  }
                  strokeWidth={reachable ? 1.4 : 1}
                  strokeDasharray={reachable ? undefined : '3 5'}
                />
              );
            })}

            {/* Nodes */}
            {cluster.nodes.map((node) => {
              const pos = NODE_COORDS[node.id];
              const isLeader = node.alive && node.role === 'leader';
              const isCandidate = node.alive && node.role === 'candidate';
              const stroke = !node.alive
                ? '#f43f5e'
                : isLeader
                  ? '#ff4d2e'
                  : isCandidate
                    ? '#fbbf24'
                    : '#71717a';
              const fill = !node.alive
                ? '#1a0b10'
                : isLeader
                  ? '#1a200d'
                  : '#0e1117';

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() =>
                    setCluster((prev) => toggleNodeAlive(prev, node.id))
                  }
                  className="cursor-pointer"
                >
                  <circle
                    r="28"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isLeader ? 2 : 1.25}
                  />
                  <text
                    y="-4"
                    textAnchor="middle"
                    fill={!node.alive ? '#fda4af' : '#f4f4f5'}
                    fontSize="11"
                    fontWeight="600"
                  >
                    {node.id}
                  </text>
                  <text
                    y="10"
                    textAnchor="middle"
                    fill={
                      !node.alive
                        ? '#f43f5e'
                        : isLeader
                          ? '#ff4d2e'
                          : '#a1a1aa'
                    }
                    fontSize="8.5"
                  >
                    {!node.alive ? 'DOWN' : `${node.role.slice(0, 3).toUpperCase()} T${node.term}`}
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="mt-2 font-sans text-[11.5px] leading-relaxed text-zinc-500">
            Try <span className="text-zinc-300">Split [2 | 3]</span> →{' '}
            <span className="text-zinc-300">Step tick</span> ×5 →{' '}
            <span className="text-zinc-300">Append write</span> →{' '}
            <span className="text-zinc-300">Heal partition</span> to observe
            split-brain prevention and deterministic log convergence.
          </p>
        </div>

        {/* Per-Node Replicated Log Table + Event Trace */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4">
            <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
              <span>Per-node replicated state machine logs</span>
              <span>
                leaders:{' '}
                {activeLeaders.length > 0
                  ? activeLeaders.map((l) => `${l.id}(T${l.term})`).join(', ')
                  : 'none'}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {cluster.nodes.map((node) => (
                <div
                  key={node.id}
                  className="grid grid-cols-[5.5rem_4.5rem_minmax(0,1fr)] items-center gap-2 rounded border border-white/[0.06] bg-[#0c0f15] px-2.5 py-2 text-[10px]"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        !node.alive
                          ? 'bg-rose-400'
                          : node.role === 'leader'
                            ? 'bg-signal'
                            : 'bg-zinc-500'
                      }`}
                    />
                    <span className="font-semibold text-zinc-200">
                      {node.id}
                    </span>
                    <span className="text-zinc-500">T{node.term}</span>
                  </div>

                  <span className="tabular-nums text-[9.5px] text-zinc-500">
                    cmt {node.commitIndex}/{node.log.length}
                  </span>

                  <div className="flex flex-wrap gap-1">
                    {node.log.map((entry, idx) => {
                      const committed = idx + 1 <= node.commitIndex;
                      return (
                        <span
                          key={`${node.id}-${idx}`}
                          title={`#${idx + 1} term ${entry.term}: ${entry.command} (${committed ? 'committed' : 'uncommitted'})`}
                          className={`rounded border px-1.5 py-0.5 text-[9px] tabular-nums ${
                            committed
                              ? 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-200'
                              : 'border-amber-300/30 bg-amber-300/[0.05] text-amber-200'
                          }`}
                        >
                          #{idx + 1} T{entry.term}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4">
            <p className="text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
              Deterministic transition trace
            </p>
            <div className="mt-2.5 max-h-36 space-y-1.5 overflow-y-auto text-[10.5px]">
              {cluster.events.map((event, idx) => (
                <div
                  key={`${event.tick}-${idx}`}
                  className="flex items-baseline gap-2.5"
                >
                  <span className="shrink-0 tabular-nums text-zinc-600">
                    [T+{String(event.tick).padStart(2, '0')}]
                  </span>
                  <span
                    className={
                      event.kind === 'commit'
                        ? 'text-emerald-300'
                        : event.kind === 'election'
                          ? 'text-signal'
                          : event.kind === 'fault'
                            ? 'text-amber-200'
                            : 'text-zinc-300'
                    }
                  >
                    {event.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
