/**
 * Pure TypeScript scaled dot-product causal self-attention & GRPO group-advantage
 * math engines — zero external ML libraries, unit-tested invariants.
 */

export interface AttentionHeadSpec {
  id: 'policy' | 'syntax';
  label: string;
  description: string;
  tokens: string[];
  q: number[][]; // [seqLen, d_k]
  k: number[][]; // [seqLen, d_k]
}

export interface AttentionResult {
  tokens: string[];
  dK: number;
  rawScores: number[][];
  weights: number[][]; // row-wise softmax probabilities (sum === 1)
  maxRowSumDrift: number;
}

export interface GrpoSample {
  id: string;
  label: string;
  reward: number;
}

export interface GrpoResult {
  mean: number;
  std: number;
  advantages: Array<{
    id: string;
    label: string;
    reward: number;
    advantage: number;
    direction: 'reinforce' | 'neutral' | 'suppress';
  }>;
  sumOfAdvantages: number;
}

export const ATTENTION_HEADS: Record<'policy' | 'syntax', AttentionHeadSpec> = {
  policy: {
    id: 'policy',
    label: 'Head 0 · Capability & Boundary',
    description:
      'Attends from action tokens ("payout", "tool") back to identity and policy tokens.',
    tokens: ['agent', 'requests', 'payout', 'tool', 'under', 'policy'],
    q: [
      [0.9, 0.2, 0.1, 0.4],
      [0.4, 0.8, 0.3, 0.2],
      [0.8, 0.3, 0.9, 0.5],
      [0.6, 0.4, 0.8, 0.7],
      [0.3, 0.7, 0.2, 0.6],
      [0.95, 0.25, 0.85, 0.9],
    ],
    k: [
      [0.95, 0.15, 0.2, 0.3],
      [0.3, 0.85, 0.2, 0.2],
      [0.7, 0.25, 0.95, 0.4],
      [0.5, 0.3, 0.85, 0.6],
      [0.2, 0.75, 0.2, 0.5],
      [0.9, 0.2, 0.8, 0.95],
    ],
  },
  syntax: {
    id: 'syntax',
    label: 'Head 1 · Local Context',
    description:
      'Focuses sharper attention mass on adjacent preceding tokens via positional features.',
    tokens: ['raft', 'leader', 'commits', 'quorum', 'log', 'entry'],
    q: [
      [0.95, 0.1, 0.05, 0.0],
      [0.8, 0.6, 0.1, 0.0],
      [0.2, 0.9, 0.5, 0.1],
      [0.1, 0.5, 0.9, 0.4],
      [0.05, 0.2, 0.85, 0.7],
      [0.0, 0.1, 0.6, 0.95],
    ],
    k: [
      [0.95, 0.2, 0.05, 0.0],
      [0.75, 0.7, 0.15, 0.0],
      [0.15, 0.9, 0.55, 0.1],
      [0.05, 0.45, 0.9, 0.45],
      [0.05, 0.15, 0.8, 0.75],
      [0.0, 0.1, 0.55, 0.95],
    ],
  },
};

export function computeSelfAttention(
  head: AttentionHeadSpec,
  options: { causalMask: boolean; temperature: number }
): AttentionResult {
  const n = head.tokens.length;
  const dK = head.q[0]?.length ?? 1;
  const scale = Math.sqrt(dK) * Math.max(0.15, options.temperature);

  const rawScores: number[][] = [];
  const weights: number[][] = [];
  let maxRowSumDrift = 0;

  for (let i = 0; i < n; i += 1) {
    const rowRaw: number[] = [];
    let maxVal = -Infinity;

    for (let j = 0; j < n; j += 1) {
      if (options.causalMask && j > i) {
        rowRaw.push(Number.NEGATIVE_INFINITY);
        continue;
      }
      let dot = 0;
      for (let d = 0; d < dK; d += 1) {
        dot += head.q[i][d] * head.k[j][d];
      }
      const scaled = dot / scale;
      rowRaw.push(scaled);
      if (scaled > maxVal) maxVal = scaled;
    }

    // Numerically stable row-wise softmax: exp(x_j - max) / sum
    const exps = rowRaw.map((val) =>
      val === Number.NEGATIVE_INFINITY ? 0 : Math.exp(val - maxVal)
    );
    const sumExp = exps.reduce((acc, v) => acc + v, 0) || 1;
    const probs = exps.map((v) => v / sumExp);
    const rowSum = probs.reduce((acc, v) => acc + v, 0);
    maxRowSumDrift = Math.max(maxRowSumDrift, Math.abs(1 - rowSum));

    rawScores.push(rowRaw);
    weights.push(probs);
  }

  return {
    tokens: head.tokens,
    dK,
    rawScores,
    weights,
    maxRowSumDrift,
  };
}

/**
 * Group Relative Policy Optimization (GRPO) advantage normalization:
 * A_i = (r_i - mean(r)) / (std(r) + eps) — critic-free verifiable-reward RL.
 */
export function computeGrpoAdvantages(samples: GrpoSample[]): GrpoResult {
  const n = samples.length || 1;
  const mean = samples.reduce((acc, s) => acc + s.reward, 0) / n;
  const variance =
    samples.reduce((acc, s) => acc + (s.reward - mean) ** 2, 0) / n;
  const std = Math.sqrt(variance);
  const eps = 1e-6;

  const advantages = samples.map((s) => {
    const advantage = std < eps ? 0 : (s.reward - mean) / (std + eps);
    const direction: 'reinforce' | 'neutral' | 'suppress' =
      advantage > 0.05
        ? 'reinforce'
        : advantage < -0.05
          ? 'suppress'
          : 'neutral';
    return {
      ...s,
      advantage,
      direction,
    };
  });

  const sumOfAdvantages = advantages.reduce((acc, a) => acc + a.advantage, 0);

  return {
    mean,
    std,
    advantages,
    sumOfAdvantages,
  };
}
