'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';
import type { GateDecisionEvent } from '@/components/three/SystemTopologyCanvas';
import type { PolicyDecision } from '@/lib/lab-engines';

const SystemTopologyCanvas = dynamic(
  () => import('@/components/three/SystemTopologyCanvas'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border border-white/10 border-t-signal" />
        <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-600">
          INITIALIZING POLICY GATE…
        </div>
      </div>
    ),
  }
);

const DECISIONS: Array<{ key: PolicyDecision; label: string; color: string }> = [
  { key: 'ALLOW', label: 'allow', color: '#7fdd8f' },
  { key: 'REQUIRE_APPROVAL', label: 'approve', color: '#f1c46b' },
  { key: 'DENY', label: 'deny', color: '#ff8270' },
];

interface FeedEntry extends GateDecisionEvent {
  id: number;
}

export function TopologyWrapper({
  activeDomain,
}: {
  activeDomain: WorkbenchDomain;
}) {
  const meta = DOMAIN_META[activeDomain];
  const [feed, setFeed] = useState<FeedEntry[]>([]);
  const [counts, setCounts] = useState<Record<PolicyDecision, number>>({
    ALLOW: 0,
    DENY: 0,
    REQUIRE_APPROVAL: 0,
  });
  const seq = useRef(0);

  const onDecision = useCallback((event: GateDecisionEvent) => {
    seq.current += 1;
    const entry = { ...event, id: seq.current };
    setFeed((current) => [entry, ...current].slice(0, 3));
    setCounts((current) => ({
      ...current,
      [event.decision]: current[event.decision] + 1,
    }));
  }, []);

  return (
    <div
      role="img"
      aria-label={`Interactive 3D policy gate for ${meta.short}: ${meta.description}. Agent tool calls are evaluated live by the deterministic policy engine.`}
      className="instrument-panel relative w-full select-none overflow-hidden rounded-lg"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0e1116] px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em]">
        <span className="truncate text-zinc-300">
          GATE.TELEMETRY <span className="text-zinc-600">{'//'}</span> MCP Policy Engine
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          live eval
        </span>
      </div>

      <div className="relative h-[380px] w-full sm:h-[420px] lg:h-[440px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2 font-mono text-[10px] text-zinc-700"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] text-zinc-700"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2.5 font-mono text-[10px] text-zinc-700"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2.5 font-mono text-[10px] text-zinc-700"
        >
          +
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${meta.accentHex}14, transparent 58%)`,
          }}
        />

        <div className="absolute inset-0 z-0">
          <SystemTopologyCanvas
            activeDomain={activeDomain}
            onDecision={onDecision}
          />
        </div>
      </div>

      <div className="border-t border-white/[0.08] bg-[#0a0c10] px-4 py-3 font-mono text-[10px]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
          <div className="flex flex-wrap items-center gap-3 uppercase tracking-[0.08em]">
            {DECISIONS.map((decision) => (
              <span
                key={decision.key}
                className="tabular-nums"
                style={{ color: decision.color }}
              >
                {decision.label} {counts[decision.key]}
              </span>
            ))}
          </div>
          <span className="text-[9px] uppercase tracking-[0.1em] text-zinc-600">
            lib/lab-engines.ts
          </span>
        </div>

        <div className="mt-2 space-y-1 text-[10px]">
          {feed.length === 0 ? (
            <p className="text-zinc-500">evaluating deterministic tool calls…</p>
          ) : (
            feed.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between gap-2 tabular-nums"
              >
                <span className="truncate text-zinc-400">
                  <span className="text-zinc-300">{entry.role}</span>
                  <span className="mx-1.5 text-zinc-600">→</span>
                  {entry.scenario}
                </span>
                <span
                  className={
                    entry.decision === 'ALLOW'
                      ? 'shrink-0 text-emerald-300'
                      : entry.decision === 'DENY'
                        ? 'shrink-0 text-rose-300'
                        : 'shrink-0 text-amber-200'
                  }
                >
                  {entry.ruleId} · {entry.decision}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
