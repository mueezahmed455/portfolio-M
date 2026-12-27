'use client';

import { useMemo, useState } from 'react';
import {
  runPaperTradingSimulation,
  type MarketRegime,
  type TradingStrategy,
} from '@/lib/trading-sim';

const REGIMES: Array<{ id: MarketRegime; label: string; note: string }> = [
  { id: 'trending', label: 'Trending Breakout', note: 'Persistent directional drift' },
  { id: 'mean_reverting', label: 'Mean-Reverting Range', note: 'Oscillating sideways liquidity' },
  { id: 'volatility_shock', label: 'Volatility Crash Shock', note: 'Tests out-of-band risk kill-switch' },
];

const STRATEGIES: Array<{ id: TradingStrategy; label: string }> = [
  { id: 'ensemble_consensus', label: 'OctoPulse Ensemble (2-of-3)' },
  { id: 'ema_trend', label: 'EMA 8/21 Trend' },
  { id: 'rsi_reversion', label: 'RSI 14 Reversion' },
  { id: 'bollinger_breakout', label: 'Bollinger 20σ Breakout' },
];

function buildPolyline(values: number[], width: number, height: number, minVal: number, maxVal: number) {
  const span = Math.max(1e-6, maxVal - minVal);
  return values
    .map((v, idx) => {
      const x = (idx / Math.max(1, values.length - 1)) * width;
      const y = height - ((v - minVal) / span) * (height - 16) - 8;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function PaperTradingLab() {
  const [regime, setRegime] = useState<MarketRegime>('volatility_shock');
  const [strategy, setStrategy] = useState<TradingStrategy>('ensemble_consensus');
  const [feeBps, setFeeBps] = useState(10);
  const [slippageBps, setSlippageBps] = useState(8);
  const [maxDrawdownKillPct, setMaxDrawdownKillPct] = useState(8);

  const sim = useMemo(
    () =>
      runPaperTradingSimulation({
        regime,
        strategy,
        initialCapital: 10000,
        positionSizePct: 80,
        feeBps,
        slippageBps,
        maxDrawdownKillPct,
      }),
    [regime, strategy, feeBps, slippageBps, maxDrawdownKillPct]
  );

  const equityVals = sim.curve.map((p) => p.equity);
  const bhVals = sim.curve.map((p) => p.buyHoldEquity);
  const allVals = [...equityVals, ...bhVals];
  const minEq = Math.min(...allVals);
  const maxEq = Math.max(...allVals);

  const W = 680;
  const H = 180;
  const eqPoints = buildPolyline(equityVals, W, H, minEq, maxEq);
  const bhPoints = buildPolyline(bhVals, W, H, minEq, maxEq);

  return (
    <div className="space-y-6">
      {/* Header + Controls */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
            OctoPulse · Event-Driven Paper-Trading & Risk Simulator
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Strictly causal <span className="font-mono text-zinc-200">t → t+1 open</span> execution on deterministic synthetic regimes with maker/taker fees, slippage, and an out-of-band max-drawdown kill-switch.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {REGIMES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegime(r.id)}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors ${
                regime === r.id
                  ? 'border-signal bg-signal font-medium text-[#07080a]'
                  : 'border-white/[0.1] bg-[#0a0c10] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Strategy & Risk Controls */}
      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
            Strategy Tentacle
          </label>
          <select
            value={strategy}
            onChange={(e) => setStrategy(e.target.value as TradingStrategy)}
            className="mt-2 w-full rounded border border-white/[0.12] bg-[#07080a] px-2.5 py-1.5 font-mono text-[11px] text-zinc-100"
          >
            {STRATEGIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
            <span>Fee (bps)</span>
            <span className="text-zinc-200">{feeBps} bps</span>
          </div>
          <input
            type="range"
            min={0}
            max={40}
            step={2}
            value={feeBps}
            onChange={(e) => setFeeBps(Number(e.target.value))}
            className="mt-2.5 w-full accent-[#d4f268]"
          />
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
            <span>Slippage (bps)</span>
            <span className="text-zinc-200">{slippageBps} bps</span>
          </div>
          <input
            type="range"
            min={0}
            max={35}
            step={1}
            value={slippageBps}
            onChange={(e) => setSlippageBps(Number(e.target.value))}
            className="mt-2.5 w-full accent-[#d4f268]"
          />
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
            <span>Risk Kill-Switch DD</span>
            <span className="text-rose-300">{maxDrawdownKillPct}%</span>
          </div>
          <input
            type="range"
            min={3}
            max={25}
            step={1}
            value={maxDrawdownKillPct}
            onChange={(e) => setMaxDrawdownKillPct(Number(e.target.value))}
            className="mt-2.5 w-full accent-[#fda4af]"
          />
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Paper Equity</p>
          <p className="mt-1 font-mono text-base font-medium text-zinc-100">
            ${sim.metrics.finalEquity.toLocaleString()}
          </p>
          <p
            className={`font-mono text-[10px] ${
              sim.metrics.totalReturnPct >= 0 ? 'text-signal' : 'text-rose-300'
            }`}
          >
            {sim.metrics.totalReturnPct >= 0 ? '+' : ''}
            {sim.metrics.totalReturnPct}% vs B&H {sim.metrics.buyHoldReturnPct >= 0 ? '+' : ''}
            {sim.metrics.buyHoldReturnPct}%
          </p>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Max Drawdown</p>
          <p className="mt-1 font-mono text-base font-medium text-rose-300">
            -{sim.metrics.maxDrawdownPct}%
          </p>
          <p className="font-mono text-[10px] text-zinc-500">
            Cap: {maxDrawdownKillPct}%
          </p>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Sharpe (Ann.)</p>
          <p className="mt-1 font-mono text-base font-medium text-zinc-100">
            {sim.metrics.sharpeRatio}
          </p>
          <p className="font-mono text-[10px] text-zinc-500">
            PF: {sim.metrics.profitFactor}
          </p>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Win Rate</p>
          <p className="mt-1 font-mono text-base font-medium text-zinc-100">
            {sim.metrics.winRatePct}%
          </p>
          <p className="font-mono text-[10px] text-zinc-500">
            {sim.metrics.tradeCount} round-trips
          </p>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Fees + Slip</p>
          <p className="mt-1 font-mono text-base font-medium text-amber-300">
            ${sim.metrics.totalFeesAndSlippage}
          </p>
          <p className="font-mono text-[10px] text-zinc-500">
            {feeBps + slippageBps} bps/side
          </p>
        </div>

        <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-3">
          <p className="font-mono text-[10px] uppercase text-zinc-500">Risk Daemon</p>
          <p
            className={`mt-1 font-mono text-sm font-medium ${
              sim.metrics.killSwitchTriggered ? 'text-rose-300' : 'text-emerald-300'
            }`}
          >
            {sim.metrics.killSwitchTriggered
              ? `HALT @ t=${sim.metrics.killSwitchBar}`
              : 'ARMED · OK'}
          </p>
          <p className="font-mono text-[10px] text-zinc-500">Out-of-band gate</p>
        </div>
      </div>

      {/* Equity Curve SVG */}
      <div className="rounded-md border border-white/[0.08] bg-[#080a0d] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em]">
          <span className="text-zinc-400">
            Paper Equity Curve vs Buy &amp; Hold (120 synthetic bars · $10,000 paper start)
          </span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-signal">
              <span className="h-2 w-2 rounded-full bg-signal" /> Strategy Equity
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-zinc-500" /> Buy &amp; Hold
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-44 w-full overflow-visible"
          role="img"
          aria-label="Paper trading equity curve vs buy and hold"
        >
          <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
          <polyline
            fill="none"
            stroke="#52525b"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            points={bhPoints}
          />
          <polyline
            fill="none"
            stroke="#d4f268"
            strokeWidth="2"
            points={eqPoints}
          />
          {sim.metrics.killSwitchBar !== null && (
            <line
              x1={(sim.metrics.killSwitchBar / (sim.curve.length - 1)) * W}
              y1={0}
              x2={(sim.metrics.killSwitchBar / (sim.curve.length - 1)) * W}
              y2={H}
              stroke="#fda4af"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
          )}
        </svg>
      </div>

      {/* Execution Ledger */}
      <div className="rounded-md border border-white/[0.08] bg-[#0a0c10] p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500">
          <span>Deterministic Paper Fill Ledger (latest {Math.min(6, sim.trades.length)} fills)</span>
          <span>Synthetic market data · Not investment advice</span>
        </div>
        {sim.trades.length === 0 ? (
          <p className="font-mono text-xs text-zinc-500">
            No fills triggered under current consensus threshold and regime.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px]">
              <thead className="border-b border-white/[0.08] text-[10px] uppercase text-zinc-500">
                <tr>
                  <th className="py-1.5 pr-3">#</th>
                  <th className="py-1.5 pr-3">Bars</th>
                  <th className="py-1.5 pr-3">Entry → Exit</th>
                  <th className="py-1.5 pr-3">Friction</th>
                  <th className="py-1.5 pr-3">Net PnL</th>
                  <th className="py-1.5">Exit Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-zinc-300">
                {sim.trades.slice(-6).reverse().map((tr) => (
                  <tr key={tr.id}>
                    <td className="py-1.5 pr-3 text-zinc-500">{tr.id}</td>
                    <td className="py-1.5 pr-3">
                      t{tr.entryBar} → t{tr.exitBar}
                    </td>
                    <td className="py-1.5 pr-3">
                      ${tr.entryPrice} → ${tr.exitPrice}
                    </td>
                    <td className="py-1.5 pr-3 text-amber-300">-${tr.feesAndSlippage}</td>
                    <td
                      className={`py-1.5 pr-3 ${
                        tr.netPnl >= 0 ? 'text-signal' : 'text-rose-300'
                      }`}
                    >
                      {tr.netPnl >= 0 ? '+' : ''}${tr.netPnl} ({tr.returnPct >= 0 ? '+' : ''}
                      {tr.returnPct}%)
                    </td>
                    <td className="py-1.5 text-zinc-400">{tr.exitReason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
