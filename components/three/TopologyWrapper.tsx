'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { DOMAIN_META, type WorkbenchDomain } from '@/content/profile';
import { MacTrafficLights } from '@/components/site/MacWindow';
import type { GateDecisionEvent } from '@/components/three/SystemTopologyCanvas';
import type { PolicyDecision } from '@/lib/lab-engines';

const SystemTopologyCanvas = dynamic(
  () => import('@/components/three/SystemTopologyCanvas'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border border-white/10 border-t-signal" />
        <div className="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
          COMPILING POLICY GATE…
        </div>
      </div>
    ),
  }
);

const DECISIONS: Array<{ key: PolicyDecision; label: string; color: string }> = [
  { key: 'ALLOW', label: 'allow', color: '#7fdd8f' },
  { key: 'REQUIRE_APPROVAL', label: 'approval', color: '#f1c46b' },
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
    setFeed((current) => [entry, ...current].slice(0, 4));
    setCounts((current) => ({
      ...current,
      [event.decision]: current[event.decision] + 1,
    }));
  }, []);

  const latest = feed[0];

  return (
    <div
      role="img"
      aria-label={`Interactive 3D policy gate for ${meta.short}: ${meta.description}. Agent tool calls are evaluated by the deterministic policy engine and coloured by decision.`}
      className="mac-window group relative w-full select-none overflow-hidden"
    >
      <div className="mac-titlebar">
        <MacTrafficLights />
        <div className="pointer-events-none absolute inset-y-0 left-20 right-4 flex items-center justify-center sm:right-44">
          <span className="truncate font-mono text-[10px] tracking-[0.08em] text-zinc-300">
            policy-gate — {meta.short} — deterministic
          </span>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:block">
          engine: lib/lab-engines
        </span>
      </div>
      <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 46%, ${meta.accentHex}26, transparent 58%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.06), transparent 40%)`,
          }}
        />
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
          style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,0.7)' }}
        />

        <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-zinc-700">+</span>
        <span className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] text-zinc-700">+</span>
        <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-zinc-700">+</span>
        <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[10px] text-zinc-700">+</span>

        <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: meta.accentHex }}
            />
            Policy Gate // {meta.short}
          </span>
          <span className="hidden rounded-full border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-400 backdrop-blur-md sm:inline">
            identity → tool → decision
          </span>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 z-10 hidden flex-col items-end gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:flex">
          <span className="tick">POLICY.GATE — v2027.2</span>
          <span style={{ color: meta.accentHex }}>● real engine · pointer-reactive</span>
        </div>

        <div className="absolute inset-0 z-0">
          <SystemTopologyCanvas
            activeDomain={activeDomain}
            onDecision={onDecision}
          />
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex flex-col gap-2 font-mono text-[9px] uppercase tracking-[0.1em] sm:flex-row sm:items-end sm:justify-between">
          <div className="rounded-lg border border-white/10 bg-black/60 px-3 py-2 backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-3">
              {DECISIONS.map((decision) => (
                <span key={decision.key} style={{ color: decision.color }}>
                  ● {decision.label} {counts[decision.key]}
                </span>
              ))}
              <span className="text-zinc-600">session tally</span>
            </div>
            <div className="mt-1 normal-case tracking-normal text-zinc-500">
              {latest
                ? `${latest.role} → ${latest.scenario} · ${latest.decision} · ${latest.ruleId}`
                : 'evaluating tool calls…'}
            </div>
          </div>
          <span className="hidden shrink-0 whitespace-nowrap pb-1 text-zinc-600 sm:block">
            measured live
          </span>
        </div>
      </div>
    </div>
  );
}
