import { describe, expect, it } from 'vitest';
import {
  generateSyntheticCandles,
  runPaperTradingSimulation,
} from '../../lib/trading-sim';

describe('deterministic paper-trading & risk engine', () => {
  it('generates deterministic OHLCV candles with valid high/low bounds', () => {
    const a = generateSyntheticCandles('trending', 80);
    const b = generateSyntheticCandles('trending', 80);
    expect(a).toEqual(b);
    for (const bar of a) {
      expect(bar.high).toBeGreaterThanOrEqual(Math.max(bar.open, bar.close));
      expect(bar.low).toBeLessThanOrEqual(Math.min(bar.open, bar.close));
      expect(bar.volume).toBeGreaterThan(0);
    }
  });

  it('triggers out-of-band max-drawdown kill switch under volatility shock with tight cap', () => {
    const res = runPaperTradingSimulation({
      regime: 'volatility_shock',
      strategy: 'ema_trend',
      initialCapital: 10000,
      positionSizePct: 90,
      feeBps: 10,
      slippageBps: 8,
      maxDrawdownKillPct: 4,
    });
    expect(res.metrics.killSwitchTriggered).toBe(true);
    expect(res.metrics.killSwitchBar).not.toBeNull();
    expect(res.curve.length).toBe(120);
  });

  it('accounts for higher fees and slippage monotonically when friction increases', () => {
    const lowFriction = runPaperTradingSimulation({
      regime: 'trending',
      strategy: 'ema_trend',
      initialCapital: 10000,
      positionSizePct: 80,
      feeBps: 0,
      slippageBps: 0,
      maxDrawdownKillPct: 30,
    });
    const highFriction = runPaperTradingSimulation({
      regime: 'trending',
      strategy: 'ema_trend',
      initialCapital: 10000,
      positionSizePct: 80,
      feeBps: 25,
      slippageBps: 20,
      maxDrawdownKillPct: 30,
    });
    expect(highFriction.metrics.totalFeesAndSlippage).toBeGreaterThan(
      lowFriction.metrics.totalFeesAndSlippage
    );
    expect(highFriction.metrics.finalEquity).toBeLessThanOrEqual(
      lowFriction.metrics.finalEquity
    );
  });
});
