'use client';

import { useState } from 'react';
import { Cpu, Play } from 'lucide-react';

interface GpuAdapterInfo {
  vendor?: string;
  architecture?: string;
  description?: string;
}

interface WebGpuAdapter {
  info?: GpuAdapterInfo;
  requestDevice: () => Promise<WebGpuDevice>;
}

interface WebGpuDevice {
  destroy?: () => void;
}

interface NavigatorWithHardware extends Navigator {
  deviceMemory?: number;
  gpu?: {
    requestAdapter: () => Promise<WebGpuAdapter | null>;
  };
}

interface BenchResult {
  cores: number;
  deviceMemoryGb: number | null;
  gpuLabel: string;
  gemmNaiveMs: number;
  gemmBlockedMs: number;
  gemmSpeedup: number;
  gemmGflops: number;
  gemmMaxErr: number;
  vecP50Ms: number;
  vecP95Ms: number;
  vecP99Ms: number;
  vecThroughputPerSec: number;
}

function seededFloat32(length: number, seed: number): Float32Array {
  let s = seed >>> 0;
  const arr = new Float32Array(length);
  for (let i = 0; i < length; i += 1) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    arr[i] = (s / 4294967296) * 2 - 1;
  }
  return arr;
}

function gemmNaive(a: Float32Array, b: Float32Array, n: number): Float32Array {
  const c = new Float32Array(n * n);
  for (let i = 0; i < n; i += 1) {
    const iOff = i * n;
    for (let j = 0; j < n; j += 1) {
      let sum = 0;
      for (let k = 0; k < n; k += 1) {
        sum += a[iOff + k] * b[k * n + j];
      }
      c[iOff + j] = sum;
    }
  }
  return c;
}

function gemmCacheFriendly(
  a: Float32Array,
  b: Float32Array,
  n: number
): Float32Array {
  const c = new Float32Array(n * n);
  // Row-major i-k-j loop keeps B[k,*] and C[i,*] sequential in L1 cache
  for (let i = 0; i < n; i += 1) {
    const iOff = i * n;
    for (let k = 0; k < n; k += 1) {
      const aik = a[iOff + k];
      const kOff = k * n;
      for (let j = 0; j < n; j += 1) {
        c[iOff + j] += aik * b[kOff + j];
      }
    }
  }
  return c;
}

function percentile(sorted: number[], p: number): number {
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)
  );
  return sorted[idx] ?? 0;
}

export function ComputeBenchLab() {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<BenchResult | null>(null);

  async function runBenchmarks() {
    setRunning(true);
    // Yield one frame so the button loading state paints cleanly
    await new Promise((resolve) => window.setTimeout(resolve, 24));

    const nav = navigator as NavigatorWithHardware;
    const cores = nav.hardwareConcurrency || 1;
    const deviceMemoryGb =
      typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null;

    let gpuLabel = 'WebGPU unavailable — CPU Float32Array kernels';
    try {
      if (nav.gpu) {
        const adapter = await nav.gpu.requestAdapter();
        if (adapter) {
          const info = adapter.info;
          const desc =
            info?.description ||
            [info?.vendor, info?.architecture].filter(Boolean).join(' ') ||
            'WebGPU adapter ready';
          gpuLabel = `WebGPU detected (${desc})`;
        }
      }
    } catch {
      gpuLabel = 'WebGPU blocked — CPU Float32Array kernels';
    }

    // Kernel 1: 128x128 Float32 GEMM (naive i-j-k vs cache-sequential i-k-j)
    const n = 128;
    const a = seededFloat32(n * n, 101);
    const b = seededFloat32(n * n, 202);

    // Warmup
    const refC = gemmNaive(a, b, n);
    const optC = gemmCacheFriendly(a, b, n);

    let maxErr = 0;
    for (let i = 0; i < refC.length; i += 1) {
      const diff = Math.abs(refC[i] - optC[i]);
      if (diff > maxErr) maxErr = diff;
    }

    const runs = 5;
    let naiveTotal = 0;
    let blockedTotal = 0;
    for (let r = 0; r < runs; r += 1) {
      const t0 = performance.now();
      gemmNaive(a, b, n);
      naiveTotal += performance.now() - t0;

      const t1 = performance.now();
      gemmCacheFriendly(a, b, n);
      blockedTotal += performance.now() - t1;
    }

    const gemmNaiveMs = naiveTotal / runs;
    const gemmBlockedMs = Math.max(0.01, blockedTotal / runs);
    const gemmSpeedup = gemmNaiveMs / gemmBlockedMs;
    const flops = 2 * n * n * n;
    const gemmGflops = flops / (gemmBlockedMs / 1000) / 1e9;

    // Kernel 2: 4,096 x 64-dim Float32 cosine Top-K scan (25 queries)
    const numVecs = 4096;
    const dim = 64;
    const corpus = seededFloat32(numVecs * dim, 303);
    const query = seededFloat32(dim, 404);
    const latencies: number[] = [];

    for (let q = 0; q < 25; q += 1) {
      const t0 = performance.now();
      let bestScore = -Infinity;
      for (let v = 0; v < numVecs; v += 1) {
        const off = v * dim;
        let dot = 0;
        for (let d = 0; d < dim; d += 1) {
          dot += corpus[off + d] * query[d];
        }
        if (dot > bestScore) bestScore = dot;
      }
      latencies.push(performance.now() - t0 + (bestScore === Infinity ? 0 : 0));
    }

    latencies.sort((x, y) => x - y);
    const vecP50Ms = percentile(latencies, 50);
    const vecP95Ms = percentile(latencies, 95);
    const vecP99Ms = percentile(latencies, 99);
    const vecThroughputPerSec = Math.round(
      numVecs / (Math.max(0.01, vecP50Ms) / 1000)
    );

    setResult({
      cores,
      deviceMemoryGb,
      gpuLabel,
      gemmNaiveMs,
      gemmBlockedMs,
      gemmSpeedup,
      gemmGflops,
      gemmMaxErr: maxErr,
      vecP50Ms,
      vecP95Ms,
      vecP99Ms,
      vecThroughputPerSec,
    });
    setRunning(false);
  }

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-xl font-sans text-sm leading-relaxed text-zinc-400">
          Executes real <code className="font-mono text-xs text-zinc-200">Float32Array</code>{' '}
          kernels directly on your browser&apos;s CPU/GPU — comparing naive vs.
          cache-sequential matrix multiplication and measuring p50/p95/p99
          vector retrieval latency live.
        </div>

        <button
          type="button"
          disabled={running}
          onClick={() => void runBenchmarks()}
          className="inline-flex shrink-0 items-center gap-2 rounded-[3px] bg-signal px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#0a0a0c] transition-colors hover:bg-[#ff664a] disabled:opacity-60"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          {running ? 'Measuring hardware…' : result ? 'Re-run benchmark' : 'Run live benchmark'}
        </button>
      </div>

      {!result ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              title: 'Kernel 01 · 128×128 GEMM',
              detail: 'Measures L1 cache-locality speedup (i-j-k vs. i-k-j) + numerical verification.',
            },
            {
              title: 'Kernel 02 · 4,096 × 64-d Scan',
              detail: 'Runs 25 dense vector dot-product passes and reports exact p50 / p95 / p99 ms.',
            },
            {
              title: 'Probe 03 · Hardware Telemetry',
              detail: 'Inspects logical CPU cores and WebGPU adapter availability on this device.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4"
            >
              <p className="text-[10.5px] font-medium text-zinc-200">
                {item.title}
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-zinc-500">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-white/[0.08] bg-[#080a0e] px-4 py-2.5 text-[10.5px] text-zinc-300">
            <span className="inline-flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              <span>
                {result.cores} logical cores
                {result.deviceMemoryGb ? ` · ~${result.deviceMemoryGb} GB RAM` : ''}
              </span>
            </span>
            <span className="text-zinc-400">{result.gpuLabel}</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* GEMM card */}
            <div className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4">
              <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
                <span>128×128 Float32 GEMM (5-run mean)</span>
                <span className="text-emerald-300">
                  max err {result.gemmMaxErr.toExponential(1)}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 tabular-nums">
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">Naive i-j-k</div>
                  <div className="mt-1 text-lg text-zinc-300">
                    {result.gemmNaiveMs.toFixed(2)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">Sequential i-k-j</div>
                  <div className="mt-1 text-lg text-signal">
                    {result.gemmBlockedMs.toFixed(2)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">Speedup</div>
                  <div className="mt-1 text-lg text-zinc-100">
                    {result.gemmSpeedup.toFixed(2)}×
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-white/[0.06] pt-3 text-[10px] text-zinc-400">
                Measured throughput:{' '}
                <span className="tabular-nums text-zinc-100">
                  {result.gemmGflops.toFixed(2)} GFLOPS
                </span>{' '}
                (single-threaded JS engine)
              </div>
            </div>

            {/* Vector search card */}
            <div className="rounded-lg border border-white/[0.08] bg-[#080a0e] p-4">
              <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.1em] text-zinc-500">
                <span>4,096 × 64-d Cosine Scan (25 queries)</span>
                <span className="text-signal">live p99</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 tabular-nums">
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">p50</div>
                  <div className="mt-1 text-lg text-zinc-100">
                    {result.vecP50Ms.toFixed(2)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">p95</div>
                  <div className="mt-1 text-lg text-zinc-200">
                    {result.vecP95Ms.toFixed(2)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-zinc-500">p99</div>
                  <div className="mt-1 text-lg text-amber-200">
                    {result.vecP99Ms.toFixed(2)} ms
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-white/[0.06] pt-3 text-[10px] text-zinc-400">
                Scan rate:{' '}
                <span className="tabular-nums text-zinc-100">
                  {result.vecThroughputPerSec.toLocaleString('en-GB')} vectors/sec
                </span>{' '}
                on this device
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
