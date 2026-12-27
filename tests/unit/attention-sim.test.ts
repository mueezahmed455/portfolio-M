import { describe, expect, it } from 'vitest';
import {
  ATTENTION_HEADS,
  computeGrpoAdvantages,
  computeSelfAttention,
} from '../../lib/attention-sim';

describe('causal self-attention and GRPO advantage engine', () => {
  it('enforces causal masking and row-wise softmax normalization', () => {
    const result = computeSelfAttention(ATTENTION_HEADS.policy, {
      causalMask: true,
      temperature: 1.0,
    });

    expect(result.maxRowSumDrift).toBeLessThan(1e-6);

    for (let i = 0; i < result.weights.length; i += 1) {
      for (let j = i + 1; j < result.weights[i].length; j += 1) {
        expect(result.weights[i][j]).toBe(0);
      }
      const sum = result.weights[i].reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(1, 5);
    }
  });

  it('allows bidirectional attention when causal mask is disabled', () => {
    const result = computeSelfAttention(ATTENTION_HEADS.syntax, {
      causalMask: false,
      temperature: 0.7,
    });

    expect(result.weights[0][result.tokens.length - 1]).toBeGreaterThan(0);
    expect(result.maxRowSumDrift).toBeLessThan(1e-6);
  });

  it('normalizes GRPO group advantages to zero-sum and handles equal rewards safely', () => {
    const res = computeGrpoAdvantages([
      { id: 'g1', label: 'Rollout 1', reward: 1.0 },
      { id: 'g2', label: 'Rollout 2', reward: 1.0 },
      { id: 'g3', label: 'Rollout 3', reward: 0.0 },
      { id: 'g4', label: 'Rollout 4', reward: 0.2 },
    ]);

    expect(res.sumOfAdvantages).toBeCloseTo(0, 4);
    expect(res.advantages[0].direction).toBe('reinforce');
    expect(res.advantages[2].direction).toBe('suppress');

    const tied = computeGrpoAdvantages([
      { id: 'a', label: 'A', reward: 1 },
      { id: 'b', label: 'B', reward: 1 },
    ]);
    expect(tied.advantages[0].advantage).toBe(0);
    expect(tied.advantages[1].advantage).toBe(0);
  });
});
