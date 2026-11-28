'use client';

import {
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  INITIAL_ASKS,
  MCP_SCENARIOS,
  ML_CORPUS,
  ML_QUERY_PRESETS,
  SECURITY_PRESETS,
  analyzeSecurityPayload,
  cosineSimilarity,
  evaluateMcpPolicy,
  simulateBidMatch,
  type AgentRole,
  type PolicyDecision,
} from '@/lib/lab-engines';
import {
  DOMAIN_META,
  type WorkbenchDomain,
} from '@/content/profile';
import { MacTrafficLights } from '@/components/site/MacWindow';

const DOMAINS = Object.keys(DOMAIN_META) as WorkbenchDomain[];

const DECISION_STYLE: Record<PolicyDecision, string> = {
  ALLOW: 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300',
  REQUIRE_APPROVAL: 'border-amber-300/30 bg-amber-300/[0.08] text-amber-200',
  DENY: 'border-rose-400/30 bg-rose-400/[0.08] text-rose-300',
};

const METRIC_CARD =
  'rounded-md border border-white/[0.08] bg-obsidian/80 p-3';

interface ResearchWorkbenchProps {
  activeDomain: WorkbenchDomain;
  onDomainChange: (domain: WorkbenchDomain) => void;
}

export function ResearchWorkbench({
  activeDomain,
  onDomainChange,
}: ResearchWorkbenchProps) {
  const meta = DOMAIN_META[activeDomain];

  function onTabKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();

    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + DOMAINS.length) % DOMAINS.length;
    const nextDomain = DOMAINS[nextIndex];

    onDomainChange(nextDomain);
    document.getElementById(`lab-tab-${nextDomain}`)?.focus();
  }

  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="mac-window scroll-mt-24 overflow-hidden"
    >
      <div className="mac-titlebar">
        <MacTrafficLights />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-20">
          <span className="truncate font-mono text-[10px] tracking-[0.08em] text-zinc-300">
            research-workbench — {meta.short} — async
          </span>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500 sm:block">
          client-side · live
        </span>
      </div>
      <div className="flex flex-col gap-5 border-b border-white/[0.08] p-5 sm:p-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <p className="mono-label">Interactive workbench / client-side</p>
          <h2
            id="lab-title"
            className="mt-2 font-display text-2xl font-medium tracking-[-0.04em] text-zinc-100"
          >
            Four deterministic studies.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {meta.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Research domains"
          className="flex flex-wrap gap-1.5"
        >
          {DOMAINS.map((domain, index) => {
            const isActive = domain === activeDomain;
            return (
              <button
                key={domain}
                id={`lab-tab-${domain}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`lab-panel-${domain}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onDomainChange(domain)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`rounded-md border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors ${
                  isActive
                    ? 'border-signal bg-signal font-medium text-obsidian'
                    : 'border-white/[0.09] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                }`}
              >
                {DOMAIN_META[domain].short}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`lab-panel-${activeDomain}`}
        aria-labelledby={`lab-tab-${activeDomain}`}
        tabIndex={0}
        className="p-5 focus:outline-none sm:p-6"
      >
        {activeDomain === 'governance' && <GovernancePanel />}
        {activeDomain === 'aiml' && <RetrievalPanel />}
        {activeDomain === 'security' && <SecurityPanel />}
        {activeDomain === 'quant' && <LedgerPanel />}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600 sm:px-6">
        <span>Reference implementations · not production systems</span>
        <span>Vectors and inputs are illustrative</span>
      </div>
    </section>
  );
}

function GovernancePanel() {
  const [role, setRole] = useState<AgentRole>('ops-copilot');
  const [scenarioId, setScenarioId] = useState(MCP_SCENARIOS[0].id);

  const scenario =
    MCP_SCENARIOS.find((item) => item.id === scenarioId) ?? MCP_SCENARIOS[0];
  const evaluation = evaluateMcpPolicy(role, scenario.id);

  return (
    <div className="grid gap-5 font-mono text-xs md:grid-cols-2">
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="mono-label">Agent identity</span>
            <span className="font-mono text-[10px] text-zinc-600">
              scoped identity
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {(['readonly-analyst', 'ops-copilot'] as AgentRole[]).map(
              (option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={role === option}
                  onClick={() => setRole(option)}
                  className={`rounded-md border px-2.5 py-2 text-left text-[11px] transition-colors ${
                    role === option
                      ? 'border-signal/40 bg-signal/[0.08] text-signal'
                      : 'border-white/[0.08] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                  }`}
                >
                  {option}
                </button>
              )
            )}
          </div>
        </div>

        <div>
          <span className="mono-label">01 / Select agent tool call</span>
          <div className="mt-2 space-y-2">
            {MCP_SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={scenario.id === item.id}
                onClick={() => setScenarioId(item.id)}
                className={`w-full rounded-lg border p-3 text-left transition-colors ${
                  scenario.id === item.id
                    ? 'border-zinc-600 bg-elevated'
                    : 'border-white/[0.07] bg-obsidian/60 hover:border-zinc-700'
                }`}
              >
                <span className="block text-[11px] font-medium text-zinc-100">
                  {item.tool}
                </span>
                <span className="mt-1 block font-sans text-xs leading-relaxed text-zinc-400">
                  {item.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-obsidian/70 p-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="mono-label">02 / Policy gate output</span>
            <span
              aria-live="polite"
              className={`rounded border px-2 py-0.5 text-[10px] font-semibold tracking-[0.04em] ${DECISION_STYLE[evaluation.decision]}`}
            >
              {evaluation.decision}
            </span>
          </div>

          <pre className="mt-3 overflow-x-auto rounded-md border border-white/[0.06] bg-surface p-3 text-[10px] leading-relaxed text-zinc-300">
            {JSON.stringify(
              {
                actor: `agent:${role}`,
                tool: scenario.tool,
                args: scenario.args,
                decision: evaluation.decision,
                ruleId: evaluation.ruleId,
                policyHash: evaluation.policyHash,
              },
              null,
              2
            )}
          </pre>
        </div>

        <p className="mt-3 border-t border-white/[0.06] pt-3 font-sans text-xs leading-relaxed text-zinc-300">
          <span className="font-mono text-[10px] text-zinc-500">
            {evaluation.ruleId}:{' '}
          </span>
          {evaluation.reason}
        </p>
      </div>
    </div>
  );
}

function RetrievalPanel() {
  const [preset, setPreset] = useState('governance');
  const [threshold, setThreshold] = useState(0.75);

  const query = ML_QUERY_PRESETS[preset] ?? ML_QUERY_PRESETS.governance;
  const ranked = ML_CORPUS.map((doc) => ({
    ...doc,
    score: cosineSimilarity(query.vector, doc.vector),
  })).sort((a, b) => b.score - a.score);
  const passed = ranked.filter((doc) => doc.score >= threshold).length;

  return (
    <div className="grid gap-5 font-mono text-xs md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <span className="mono-label">Select embedding query probe</span>
          <div className="mt-2 space-y-2">
            {Object.entries(ML_QUERY_PRESETS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                aria-pressed={preset === key}
                onClick={() => setPreset(key)}
                className={`w-full rounded-lg border p-3 text-left transition-colors ${
                  preset === key
                    ? 'border-zinc-600 bg-elevated text-zinc-100'
                    : 'border-white/[0.07] bg-obsidian/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <span className="block font-sans text-xs leading-relaxed">
                  “{item.label}”
                </span>
                <span className="mt-1 block text-[9px] tracking-[0.06em] text-zinc-600">
                  [{item.vector.map((value) => value.toFixed(2)).join(', ')}]
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className={METRIC_CARD}>
          <div className="flex items-center justify-between gap-3 text-[10px]">
            <span className="text-zinc-500">Cosine similarity gate (τ)</span>
            <span className="tabular-nums text-zinc-100">
              {threshold.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.5}
            max={0.98}
            step={0.01}
            value={threshold}
            aria-label="Cosine similarity threshold"
            onChange={(event) => setThreshold(Number(event.target.value))}
            className="mt-3 w-full accent-signal"
          />
          <p className="mt-2 font-sans text-[11px] leading-relaxed text-zinc-500">
            Retrieval is only useful if the evaluation boundary is explicit.
            Move the gate to see which documents survive.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.08] bg-obsidian/70 p-4">
        <div className="flex items-center justify-between gap-3 text-[10px] text-zinc-500">
          <span>Ranked vector retrieval</span>
          <span aria-live="polite">{passed}/3 above τ</span>
        </div>

        <div className="mt-3 space-y-2.5">
          {ranked.map((doc) => {
            const isPassing = doc.score >= threshold;
            return (
              <div
                key={doc.id}
                className={`rounded-md border p-3 transition-colors ${
                  isPassing
                    ? 'border-emerald-400/25 bg-emerald-400/[0.04]'
                    : 'border-white/[0.06] bg-surface opacity-55'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-zinc-200">
                    {doc.source}
                  </span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isPassing ? 'text-emerald-300' : 'text-zinc-500'
                    }`}
                  >
                    cos={doc.score.toFixed(4)} [{isPassing ? 'PASS' : 'PRUNED'}]
                  </span>
                </div>
                <p className="mt-1 font-sans text-xs leading-relaxed text-zinc-400">
                  {doc.snippet}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-3 border-t border-white/[0.06] pt-3 font-sans text-[11px] leading-relaxed text-zinc-500">
          Illustrative four-dimensional vectors. The point is the evaluation
          gate, not the retrieval benchmark.
        </p>
      </div>
    </div>
  );
}

function SecurityPanel() {
  const [payload, setPayload] = useState(SECURITY_PRESETS[0].payload);
  const report = analyzeSecurityPayload(payload);

  return (
    <div className="grid gap-5 font-mono text-xs md:grid-cols-2">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {SECURITY_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPayload(preset.payload)}
              className="rounded border border-white/[0.09] bg-obsidian/60 px-2.5 py-1.5 text-[10px] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <label
          htmlFor="security-payload"
          className="mono-label block"
        >
          Adversarial payload input (editable)
        </label>
        <textarea
          id="security-payload"
          rows={7}
          value={payload}
          onChange={(event) => setPayload(event.target.value)}
          className="w-full resize-y rounded-lg border border-white/[0.09] bg-obsidian/80 p-3 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-rose-400/50 focus:outline-none"
        />
        <div className="flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.08em] text-zinc-600">
          <span>Heuristic signature analysis</span>
          <span>{payload.length} chars</span>
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.08] bg-obsidian/70 p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="mono-label">OWASP-style scanner</span>
          <span
            aria-live="polite"
            className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
              report.status === 'BLOCKED'
                ? 'border-rose-400/30 bg-rose-400/[0.08] text-rose-300'
                : 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300'
            }`}
          >
            {report.status}
          </span>
        </div>

        {report.findings.length === 0 ? (
          <div className="rounded-md border border-emerald-400/20 bg-emerald-400/[0.04] p-3">
            <p className="font-sans text-xs leading-relaxed text-zinc-300">
              No injection, markdown-exfiltration or path-traversal signatures
              detected in this payload.
            </p>
            <p className="mt-2 font-sans text-[11px] leading-relaxed text-zinc-500">
              Clean here means no signature matched — not that the system is
              safe.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {report.findings.map((finding) => (
              <div
                key={finding.owaspId}
                className="rounded-md border border-rose-400/25 bg-rose-400/[0.05] p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-rose-300">
                  <span>
                    {finding.owaspId} {'//'} {finding.category}
                  </span>
                  <span>{finding.severity}</span>
                </div>
                <p className="mt-2 font-sans text-[11px] leading-relaxed text-zinc-400">
                  <span className="text-zinc-500">Matched: </span>
                  {finding.matchedPattern}
                </p>
                <p className="mt-1 font-sans text-[11px] leading-relaxed text-zinc-300">
                  <span className="text-zinc-500">Fix: </span>
                  {finding.mitigation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LedgerPanel() {
  const [bidSize, setBidSize] = useState(65);
  const [limitPrice, setLimitPrice] = useState(10030);
  const result = simulateBidMatch(bidSize, limitPrice);
  const units = (value: number) => value.toLocaleString('en-GB');

  return (
    <div className="grid gap-5 font-mono text-xs md:grid-cols-2">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          <div className={METRIC_CARD}>
            <label
              htmlFor="bid-size"
              className="mono-label block"
            >
              Bid order qty
            </label>
            <input
              id="bid-size"
              type="number"
              min={1}
              max={200}
              value={bidSize}
              onChange={(event) =>
                setBidSize(Number(event.target.value) || 1)
              }
              className="mt-2 w-full bg-transparent text-base tabular-nums text-zinc-100 focus:outline-none"
            />
            <span className="mt-1 block text-[9px] uppercase tracking-[0.06em] text-zinc-600">
              units · max 200
            </span>
          </div>

          <div className={METRIC_CARD}>
            <label
              htmlFor="limit-price"
              className="mono-label block"
            >
              Limit price
            </label>
            <input
              id="limit-price"
              type="number"
              step={5}
              value={limitPrice}
              onChange={(event) =>
                setLimitPrice(Number(event.target.value) || 10000)
              }
              className="mt-2 w-full bg-transparent text-base tabular-nums text-zinc-100 focus:outline-none"
            />
            <span className="mt-1 block text-[9px] uppercase tracking-[0.06em] text-zinc-600">
              minor units
            </span>
          </div>
        </div>

        <div className={METRIC_CARD}>
          <p className="mono-label">Resting ask book</p>
          <div className="mt-3 space-y-1.5">
            {INITIAL_ASKS.map((level) => (
              <div
                key={level.priceMinor}
                className="flex items-center justify-between border-b border-white/[0.05] pb-1.5 text-[11px] last:border-0 last:pb-0"
              >
                <span className="text-zinc-300">
                  {units(level.priceMinor)}
                </span>
                <span className="text-zinc-500">{level.size} units</span>
              </div>
            ))}
          </div>
        </div>

        <p className="font-sans text-[11px] leading-relaxed text-zinc-500">
          Price-time priority, fixed-point minor units. The journal below is a
          reference zero-sum settlement, not a live trading system.
        </p>
      </div>

      <div className="rounded-lg border border-white/[0.08] bg-obsidian/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label">Execution &amp; ledger</span>
          <span
            aria-live="polite"
            className={`rounded border px-2 py-0.5 text-[9px] uppercase tracking-[0.06em] ${
              result.zeroSumInvariantValid
                ? 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300'
                : 'border-rose-400/30 text-rose-300'
            }`}
          >
            Invariant Σ=0: {result.zeroSumInvariantValid ? 'verified' : 'fail'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 rounded-md border border-white/[0.06] bg-surface p-3 tabular-nums">
          <div>
            <div className="text-[9px] uppercase tracking-[0.06em] text-zinc-600">
              Filled
            </div>
            <div className="mt-1 text-sm text-zinc-100">
              {units(result.filled)}u
            </div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-[0.06em] text-zinc-600">
              Avg fill
            </div>
            <div className="mt-1 text-sm text-zinc-100">
              {units(result.avgFillMinor)}
            </div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-[0.06em] text-zinc-600">
              Slippage
            </div>
            <div className="mt-1 text-sm text-amber-200">
              {result.slippageBps} bps
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
          <span>Notional</span>
          <span className="tabular-nums text-zinc-300">
            {units(result.notionalMinor)} minor
          </span>
        </div>

        {result.fills.length > 0 ? (
          <div className="mt-3 space-y-1 border-t border-white/[0.06] pt-2 text-[10px]">
            {result.fills.map((fill) => (
              <div
                key={fill.priceMinor}
                className="flex items-center justify-between text-zinc-400"
              >
                <span>{units(fill.priceMinor)}</span>
                <span>{fill.qty} units</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 border-t border-white/[0.06] pt-3 font-sans text-[11px] text-zinc-500">
            No cross at this limit. The book is untouched and the journal is
            empty.
          </p>
        )}

        <pre className="mt-3 max-h-44 overflow-auto rounded-md border border-white/[0.06] bg-surface p-3 text-[10px] leading-relaxed text-zinc-400">
          {JSON.stringify(result.journalEntries, null, 2)}
        </pre>
      </div>
    </div>
  );
}
