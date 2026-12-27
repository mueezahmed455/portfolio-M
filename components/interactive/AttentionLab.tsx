'use client';

import { useState } from 'react';
import {
  ATTENTION_HEADS,
  computeGrpoAdvantages,
  computeSelfAttention,
  type GrpoSample,
} from '@/lib/attention-sim';

const INITIAL_ROLLOUTS: GrpoSample[] = [
  { id: 'o1', label: 'Rollout 1 · valid proof + exact answer', reward: 1.0 },
  { id: 'o2', label: 'Rollout 2 · correct format, minor sign slip', reward: 0.35 },
  { id: 'o3', label: 'Rollout 3 · failed unit test check', reward: 0.0 },
  { id: 'o4', label: 'Rollout 4 · concise proof + exact answer', reward: 1.0 },
];

export function AttentionLab() {
  const [headKey, setHeadKey] = useState<'policy' | 'syntax'>('policy');
  const [causalMask, setCausalMask] = useState(true);
  const [temperature, setTemperature] = useState(0.8);
  const [rollouts, setRollouts] = useState<GrpoSample[]>(INITIAL_ROLLOUTS);

  const head = ATTENTION_HEADS[headKey];
  const attn = computeSelfAttention(head, { causalMask, temperature });
  const grpo = computeGrpoAdvantages(rollouts);

  function updateReward(id: string, reward: number) {
    setRollouts((prev) =>
      prev.map((sample) => (sample.id === id ? { ...sample, reward } : sample))
    );
  }

  return (
    <div className="grid gap-6 font-mono text-xs lg:grid-cols-12">
      {/* Left: Scaled Dot-Product Attention Heatmap */}
      <div className="space-y-4 rounded-lg border border-white/[0.08] bg-[#080a0e] p-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
          <div>
            <p className="text-[9.5px] uppercase tracking-[0.12em] text-zinc-400">
              Scaled Dot-Product Attention · Softmax(QKᵀ / √d_k)
            </p>
            <p className="mt-1 font-sans text-xs text-zinc-500">
              {head.description}
            </p>
          </div>
          <span className="rounded border border-emerald-400/30 bg-emerald-400/[0.07] px-2 py-0.5 text-[9px] text-emerald-300">
            Σ row drift &lt; {attn.maxRowSumDrift.toExponential(1)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['policy', 'syntax'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={headKey === key}
              onClick={() => setHeadKey(key)}
              className={`rounded border px-2.5 py-1.5 text-[10px] transition-colors ${
                headKey === key
                  ? 'border-signal bg-signal font-medium text-[#07080a]'
                  : 'border-white/[0.1] bg-[#0c0e12] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {ATTENTION_HEADS[key].label}
            </button>
          ))}

          <button
            type="button"
            aria-pressed={causalMask}
            onClick={() => setCausalMask((prev) => !prev)}
            className={`rounded border px-2.5 py-1.5 text-[10px] transition-colors ${
              causalMask
                ? 'border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-300'
                : 'border-amber-300/35 bg-amber-300/[0.08] text-amber-200'
            }`}
          >
            Causal mask: {causalMask ? 'ON (-∞ future)' : 'OFF (bidirectional)'}
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <label htmlFor="attn-temp" className="shrink-0 text-zinc-500">
            Temperature (τ = {temperature.toFixed(2)})
          </label>
          <input
            id="attn-temp"
            type="range"
            min={0.2}
            max={2.0}
            step={0.05}
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full max-w-xs accent-signal"
          />
        </div>

        {/* Heatmap Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center text-[10px] tabular-nums">
            <thead>
              <tr>
                <th className="p-1.5 text-left text-[9px] uppercase text-zinc-600">
                  Q \ K
                </th>
                {attn.tokens.map((tok, j) => (
                  <th
                    key={`k-${j}`}
                    className="p-1.5 font-normal text-zinc-400"
                  >
                    {tok}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attn.weights.map((row, i) => (
                <tr key={`q-${i}`}>
                  <td className="p-1.5 text-left text-zinc-300">
                    {attn.tokens[i]}
                  </td>
                  {row.map((prob, j) => {
                    const masked = causalMask && j > i;
                    const alpha = masked ? 0 : Math.min(0.85, prob * 1.15);
                    return (
                      <td key={`cell-${i}-${j}`} className="p-1">
                        <div
                          className="rounded border border-white/[0.06] py-1.5"
                          style={{
                            backgroundColor: masked
                              ? 'rgba(255,255,255,0.015)'
                              : `rgba(212, 242, 104, ${alpha.toFixed(2)})`,
                            color:
                              !masked && prob > 0.45
                                ? '#07080a'
                                : masked
                                  ? '#3f3f46'
                                  : '#d4d4d8',
                          }}
                        >
                          {masked ? '—' : prob.toFixed(2)}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: GRPO Critic-Free Group Advantage Calculator */}
      <div className="flex flex-col justify-between space-y-4 rounded-lg border border-white/[0.08] bg-[#080a0e] p-4 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.12em] text-zinc-400">
                GRPO Group Advantage · Aᵢ = (rᵢ − μ) / σ
              </p>
              <p className="mt-1 font-sans text-xs text-zinc-500">
                Verifiable-reward RL without a critic network (used in ForgeLM / GRPO-Zero).
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 rounded border border-white/[0.06] bg-[#0c0f14] p-2.5 text-center tabular-nums">
            <div>
              <div className="text-[9px] uppercase text-zinc-600">Mean μ</div>
              <div className="mt-0.5 text-sm text-zinc-100">
                {grpo.mean.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-zinc-600">Std σ</div>
              <div className="mt-0.5 text-sm text-zinc-100">
                {grpo.std.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-zinc-600">Σ Aᵢ</div>
              <div className="mt-0.5 text-sm text-emerald-300">
                {Math.abs(grpo.sumOfAdvantages).toFixed(4)}
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {grpo.advantages.map((sample) => (
              <div
                key={sample.id}
                className="rounded border border-white/[0.07] bg-[#0c0f14] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-sans text-xs text-zinc-300">
                    {sample.label}
                  </span>
                  <span
                    className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] uppercase tabular-nums ${
                      sample.direction === 'reinforce'
                        ? 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300'
                        : sample.direction === 'suppress'
                          ? 'border-rose-400/30 bg-rose-400/[0.08] text-rose-300'
                          : 'border-white/[0.1] text-zinc-400'
                    }`}
                  >
                    A={sample.advantage >= 0 ? '+' : ''}
                    {sample.advantage.toFixed(2)}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-[10px]">
                  <span className="w-16 shrink-0 tabular-nums text-zinc-500">
                    r = {sample.reward.toFixed(2)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={sample.reward}
                    aria-label={`Reward for ${sample.label}`}
                    onChange={(e) =>
                      updateReward(sample.id, Number(e.target.value))
                    }
                    className="w-full accent-signal"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="border-t border-white/[0.06] pt-3 font-sans text-[11px] leading-relaxed text-zinc-500">
          Positive advantages increase log-probability of verifiable reasoning
          rollouts while negative advantages suppress incorrect traces —
          keeping Σ Aᵢ = 0 across the group.
        </p>
      </div>
    </div>
  );
}
