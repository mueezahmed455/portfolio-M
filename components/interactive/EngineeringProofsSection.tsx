'use client';

import { useState } from 'react';
import { RaftSimulator } from '@/components/interactive/RaftSimulator';
import { ComputeBenchLab } from '@/components/interactive/ComputeBenchLab';
import { ResearchWorkbench } from '@/components/interactive/ResearchWorkbench';
import { AttentionLab } from '@/components/interactive/AttentionLab';
import { PaperTradingLab } from '@/components/interactive/PaperTradingLab';
import type { WorkbenchDomain } from '@/content/profile';

type ProofTab = 'raft' | 'attention' | 'trading' | 'bench' | 'workbench';

const PROOF_TABS: Array<{ id: ProofTab; index: string; label: string; subtitle: string }> = [
  {
    id: 'raft',
    index: '01',
    label: 'Raft Consensus',
    subtitle: '5-node leader election, quorum commits & split-brain partition safety',
  },
  {
    id: 'attention',
    index: '02',
    label: 'Attention & GRPO',
    subtitle: 'Causal self-attention softmax matrix & critic-free GRPO group advantages',
  },
  {
    id: 'trading',
    index: '03',
    label: 'Paper Trading Lab',
    subtitle: 'OctoPulse modular evaluators, causal fills, fee/slippage drag & risk kill-switch',
  },
  {
    id: 'bench',
    index: '04',
    label: 'Compute Benchmarks',
    subtitle: 'Live Float32 GEMM cache locality & vector scan latency on your hardware',
  },
  {
    id: 'workbench',
    index: '05',
    label: 'Policy & Ledger Lab',
    subtitle: 'Deterministic MCP policy gate, retrieval threshold, OWASP scan & ledger',
  },
];

export function EngineeringProofsSection() {
  const [tab, setTab] = useState<ProofTab>('raft');
  const [workbenchDomain, setWorkbenchDomain] =
    useState<WorkbenchDomain>('governance');

  const active = PROOF_TABS.find((item) => item.id === tab) ?? PROOF_TABS[0];

  return (
    <section
      id="proofs"
      aria-labelledby="proofs-title"
      className="scroll-mt-20 border-t border-white/[0.08] py-20 md:py-24"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label">Interactive engineering proofs / executable</p>
            <h2
              id="proofs-title"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.045em] text-zinc-50 md:text-4xl"
            >
              Inspect the systems live.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {active.subtitle}. Every state transition and timing number runs
              deterministically in your browser — zero mocked charts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Interactive engineering proofs"
            className="flex flex-wrap gap-1.5"
          >
            {PROOF_TABS.map((item) => {
              const isSelected = item.id === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                    isSelected
                      ? 'border-signal bg-signal font-semibold text-[#0a0a0c]'
                      : 'border-white/[0.1] bg-[#101114] text-zinc-400 hover:border-white/25 hover:text-[#f2efe9]'
                  }`}
                >
                  <span
                    className={
                      isSelected ? 'text-[#07080a]/70' : 'text-zinc-600'
                    }
                  >
                    {item.index}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          {tab === 'raft' && (
            <div className="instrument-panel swiss-frame rounded-[4px] p-5 sm:p-6">
              <RaftSimulator />
            </div>
          )}
          {tab === 'attention' && (
            <div className="instrument-panel swiss-frame rounded-[4px] p-5 sm:p-6">
              <AttentionLab />
            </div>
          )}
          {tab === 'trading' && (
            <div className="instrument-panel swiss-frame rounded-[4px] p-5 sm:p-6">
              <PaperTradingLab />
            </div>
          )}
          {tab === 'bench' && (
            <div className="instrument-panel swiss-frame rounded-[4px] p-5 sm:p-6">
              <ComputeBenchLab />
            </div>
          )}
          {tab === 'workbench' && (
            <ResearchWorkbench
              activeDomain={workbenchDomain}
              onDomainChange={setWorkbenchDomain}
            />
          )}
        </div>
      </div>
    </section>
  );
}
