/**
 * Deterministic event-driven paper-trading, technical-evaluator, and pre-trade
 * risk simulation engine (OctoBot-inspired modular evaluator + risk-gate model).
 *
 * Strictly causal: signal evaluated on bar `t` close executes on bar `t+1` open
 * with explicit fee + slippage modeling and an out-of-band max-drawdown kill switch.
 * Operates on seeded synthetic market regimes (no real-money return claims).
 */

export type MarketRegime = 'trending' | 'mean_reverting' | 'volatility_shock';
export type TradingStrategy = 'ema_trend' | 'rsi_reversion' | 'bollinger_breakout' | 'ensemble_consensus';

export interface Candle {
  t: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PaperSimConfig {
  regime: MarketRegime;
  strategy: TradingStrategy;
  initialCapital: number;
  positionSizePct: number; // 10 - 100
  feeBps: number; // basis points per side (e.g., 10 = 0.10%)
  slippageBps: number; // basis points per fill
  maxDrawdownKillPct: number; // out-of-band risk kill-switch threshold
}

export interface TradeRecord {
  id: number;
  entryBar: number;
  exitBar: number;
  entryPrice: number;
  exitPrice: number;
  qty: number;
  grossPnl: number;
  feesAndSlippage: number;
  netPnl: number;
  returnPct: number;
  exitReason: 'signal' | 'risk_kill_switch' | 'end_of_series';
}

export interface EquityPoint {
  t: number;
  price: number;
  equity: number;
  buyHoldEquity: number;
  drawdownPct: number;
  position: 0 | 1;
  signal: -1 | 0 | 1;
}

export interface PaperSimResult {
  candles: Candle[];
  curve: EquityPoint[];
  trades: TradeRecord[];
  metrics: {
    finalEquity: number;
    totalReturnPct: number;
    buyHoldReturnPct: number;
    maxDrawdownPct: number;
    sharpeRatio: number;
    winRatePct: number;
    profitFactor: number;
    totalFeesAndSlippage: number;
    tradeCount: number;
    killSwitchTriggered: boolean;
    killSwitchBar: number | null;
  };
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateSyntheticCandles(regime: MarketRegime, count = 120): Candle[] {
  const seedMap: Record<MarketRegime, number> = {
    trending: 202601,
    mean_reverting: 202602,
    volatility_shock: 202603,
  };
  const rand = mulberry32(seedMap[regime]);
  const candles: Candle[] = [];
  let price = 100;

  for (let i = 0; i < count; i++) {
    const u1 = Math.max(1e-6, rand());
    const u2 = rand();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

    let drift = 0;
    let vol = 0.012;

    if (regime === 'trending') {
      drift = i < 75 ? 0.0042 : i < 95 ? -0.003 : 0.0035;
      vol = 0.011;
    } else if (regime === 'mean_reverting') {
      const anchor = 100 + Math.sin(i / 8) * 7;
      drift = ((anchor - price) / price) * 0.28;
      vol = 0.013;
    } else {
      // Volatility shock: calm rally -> sharp liquidity crash -> choppy recovery
      if (i < 42) {
        drift = 0.0028;
        vol = 0.01;
      } else if (i < 58) {
        drift = -0.022;
        vol = 0.036;
      } else {
        drift = 0.003;
        vol = 0.02;
      }
    }

    const open = price;
    const pctMove = drift + vol * z;
    const close = Math.max(12, open * (1 + pctMove));
    const wickScale = Math.abs(vol * (0.4 + rand()));
    const high = Math.max(open, close) * (1 + wickScale);
    const low = Math.max(8, Math.min(open, close) * (1 - wickScale));
    const volume = Math.round(1200 + Math.abs(pctMove) * 48000 + rand() * 800);

    candles.push({
      t: i,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume,
    });
    price = close;
  }

  return candles;
}

function computeEma(values: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const out: number[] = [];
  let prev = values[0] ?? 0;
  for (let i = 0; i < values.length; i++) {
    prev = i === 0 ? values[i] : values[i] * k + prev * (1 - k);
    out.push(prev);
  }
  return out;
}

function computeRsi(closes: number[], period = 14): number[] {
  const out: number[] = new Array(closes.length).fill(50);
  let avgGain = 0;
  let avgLoss = 0;

  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const gain = Math.max(0, diff);
    const loss = Math.max(0, -diff);

    if (i <= period) {
      avgGain += gain / period;
      avgLoss += loss / period;
      if (i === period) {
        const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        out[i] = 100 - 100 / (1 + rs);
      }
    } else {
      avgGain = (avgGain * (period - 1) + gain) / period;
      avgLoss = (avgLoss * (period - 1) + loss) / period;
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      out[i] = 100 - 100 / (1 + rs);
    }
  }
  return out;
}

function evaluateSignalAtBar(
  strategy: TradingStrategy,
  i: number,
  closes: number[],
  emaFast: number[],
  emaSlow: number[],
  rsi: number[]
): -1 | 0 | 1 {
  if (i < 15) return 0;

  const emaSig: -1 | 0 | 1 =
    emaFast[i] > emaSlow[i] * 1.0015 ? 1 : emaFast[i] < emaSlow[i] * 0.9985 ? -1 : 0;

  const rsiSig: -1 | 0 | 1 = rsi[i] < 36 ? 1 : rsi[i] > 66 ? -1 : 0;

  // 20-bar Bollinger bands
  const win = closes.slice(Math.max(0, i - 19), i + 1);
  const mean = win.reduce((s, v) => s + v, 0) / win.length;
  const variance = win.reduce((s, v) => s + (v - mean) ** 2, 0) / win.length;
  const std = Math.sqrt(variance);
  const bollSig: -1 | 0 | 1 =
    closes[i] > mean + 1.15 * std ? 1 : closes[i] < mean - 1.15 * std ? -1 : 0;

  if (strategy === 'ema_trend') return emaSig;
  if (strategy === 'rsi_reversion') return rsiSig;
  if (strategy === 'bollinger_breakout') return bollSig;

  // OctoBot-style multi-evaluator consensus: require >= 2 agreeing evaluators
  const vote = emaSig + rsiSig + bollSig;
  if (vote >= 2) return 1;
  if (vote <= -2) return -1;
  return 0;
}

export function runPaperTradingSimulation(config: PaperSimConfig): PaperSimResult {
  const candles = generateSyntheticCandles(config.regime, 120);
  const closes = candles.map((c) => c.close);
  const emaFast = computeEma(closes, 8);
  const emaSlow = computeEma(closes, 21);
  const rsi = computeRsi(closes, 14);

  const feeRate = Math.max(0, config.feeBps) / 10000;
  const slipRate = Math.max(0, config.slippageBps) / 10000;
  const allocFrac = Math.min(1, Math.max(0.1, config.positionSizePct / 100));

  let cash = config.initialCapital;
  let qty = 0;
  let entryPrice = 0;
  let entryBar = 0;
  let entryCostFriction = 0;
  let peakEquity = config.initialCapital;
  let maxDrawdownPct = 0;
  let killSwitchTriggered = false;
  let killSwitchBar: number | null = null;
  let pendingSignal: -1 | 0 | 1 = 0;
  let totalFeesAndSlippage = 0;

  const trades: TradeRecord[] = [];
  const curve: EquityPoint[] = [];
  const barReturns: number[] = [];
  let prevEquity = config.initialCapital;
  const firstClose = candles[0].close;

  for (let i = 0; i < candles.length; i++) {
    const bar = candles[i];

    // Causal execution: execute signal computed on bar i-1 at bar i open
    if (!killSwitchTriggered && pendingSignal === 1 && qty === 0) {
      const budget = cash * allocFrac;
      const fillPrice = bar.open * (1 + slipRate);
      const fee = budget * feeRate;
      const slipCost = (budget / bar.open) * (fillPrice - bar.open);
      const netSpend = Math.max(0, budget - fee);
      qty = netSpend / fillPrice;
      cash -= budget;
      entryPrice = fillPrice;
      entryBar = i;
      entryCostFriction = fee + slipCost;
      totalFeesAndSlippage += fee + slipCost;
    } else if (pendingSignal === -1 && qty > 0) {
      const fillPrice = bar.open * (1 - slipRate);
      const grossValue = qty * fillPrice;
      const fee = grossValue * feeRate;
      const slipCost = qty * (bar.open - fillPrice);
      const netProceeds = grossValue - fee;
      const grossPnl = qty * (bar.open - entryPrice);
      const tradeFriction = entryCostFriction + fee + slipCost;
      const netPnl = netProceeds - qty * entryPrice;

      cash += netProceeds;
      totalFeesAndSlippage += fee + slipCost;
      trades.push({
        id: trades.length + 1,
        entryBar,
        exitBar: i,
        entryPrice: Number(entryPrice.toFixed(2)),
        exitPrice: Number(fillPrice.toFixed(2)),
        qty: Number(qty.toFixed(4)),
        grossPnl: Number(grossPnl.toFixed(2)),
        feesAndSlippage: Number(tradeFriction.toFixed(2)),
        netPnl: Number(netPnl.toFixed(2)),
        returnPct: Number(((netPnl / (qty * entryPrice)) * 100).toFixed(2)),
        exitReason: 'signal',
      });
      qty = 0;
    }

    // Mark-to-market at bar close & evaluate out-of-band Risk Kill-Switch
    let equity = cash + qty * bar.close;
    if (equity > peakEquity) peakEquity = equity;
    const ddPct = peakEquity > 0 ? ((peakEquity - equity) / peakEquity) * 100 : 0;
    if (ddPct > maxDrawdownPct) maxDrawdownPct = ddPct;

    if (!killSwitchTriggered && ddPct >= config.maxDrawdownKillPct) {
      killSwitchTriggered = true;
      killSwitchBar = i;
      if (qty > 0) {
        const fillPrice = bar.close * (1 - slipRate);
        const grossValue = qty * fillPrice;
        const fee = grossValue * feeRate;
        const slipCost = qty * (bar.close - fillPrice);
        const netProceeds = grossValue - fee;
        const grossPnl = qty * (bar.close - entryPrice);
        const tradeFriction = entryCostFriction + fee + slipCost;
        const netPnl = netProceeds - qty * entryPrice;

        cash += netProceeds;
        totalFeesAndSlippage += fee + slipCost;
        trades.push({
          id: trades.length + 1,
          entryBar,
          exitBar: i,
          entryPrice: Number(entryPrice.toFixed(2)),
          exitPrice: Number(fillPrice.toFixed(2)),
          qty: Number(qty.toFixed(4)),
          grossPnl: Number(grossPnl.toFixed(2)),
          feesAndSlippage: Number(tradeFriction.toFixed(2)),
          netPnl: Number(netPnl.toFixed(2)),
          returnPct: Number(((netPnl / (qty * entryPrice)) * 100).toFixed(2)),
          exitReason: 'risk_kill_switch',
        });
        qty = 0;
        equity = cash;
      }
    }

    const sig = killSwitchTriggered
      ? 0
      : evaluateSignalAtBar(config.strategy, i, closes, emaFast, emaSlow, rsi);
    pendingSignal = sig;

    const barRet = prevEquity > 0 ? (equity - prevEquity) / prevEquity : 0;
    barReturns.push(barRet);
    prevEquity = equity;

    const buyHoldEquity = config.initialCapital * (bar.close / firstClose);
    curve.push({
      t: i,
      price: bar.close,
      equity: Number(equity.toFixed(2)),
      buyHoldEquity: Number(buyHoldEquity.toFixed(2)),
      drawdownPct: Number(ddPct.toFixed(2)),
      position: qty > 0 ? 1 : 0,
      signal: sig,
    });
  }

  // Close any open paper position on final bar for clean ledger accounting
  if (qty > 0) {
    const lastBar = candles[candles.length - 1];
    const fillPrice = lastBar.close * (1 - slipRate);
    const grossValue = qty * fillPrice;
    const fee = grossValue * feeRate;
    const slipCost = qty * (lastBar.close - fillPrice);
    const netProceeds = grossValue - fee;
    const netPnl = netProceeds - qty * entryPrice;
    cash += netProceeds;
    totalFeesAndSlippage += fee + slipCost;
    trades.push({
      id: trades.length + 1,
      entryBar,
      exitBar: lastBar.t,
      entryPrice: Number(entryPrice.toFixed(2)),
      exitPrice: Number(fillPrice.toFixed(2)),
      qty: Number(qty.toFixed(4)),
      grossPnl: Number((qty * (lastBar.close - entryPrice)).toFixed(2)),
      feesAndSlippage: Number((entryCostFriction + fee + slipCost).toFixed(2)),
      netPnl: Number(netPnl.toFixed(2)),
      returnPct: Number(((netPnl / (qty * entryPrice)) * 100).toFixed(2)),
      exitReason: 'end_of_series',
    });
    qty = 0;
  }

  const finalEquity = Number(cash.toFixed(2));
  const totalReturnPct = Number(
    (((finalEquity - config.initialCapital) / config.initialCapital) * 100).toFixed(2)
  );
  const buyHoldReturnPct = Number(
    (((candles[candles.length - 1].close - firstClose) / firstClose) * 100).toFixed(2)
  );

  const meanRet = barReturns.reduce((s, r) => s + r, 0) / Math.max(1, barReturns.length);
  const stdRet = Math.sqrt(
    barReturns.reduce((s, r) => s + (r - meanRet) ** 2, 0) / Math.max(1, barReturns.length)
  );
  const sharpeRatio = stdRet > 1e-8 ? Number(((meanRet / stdRet) * Math.sqrt(252)).toFixed(2)) : 0;

  const winners = trades.filter((t) => t.netPnl > 0);
  const losers = trades.filter((t) => t.netPnl <= 0);
  const grossWin = winners.reduce((s, t) => s + t.netPnl, 0);
  const grossLoss = Math.abs(losers.reduce((s, t) => s + t.netPnl, 0));
  const winRatePct = trades.length > 0 ? Number(((winners.length / trades.length) * 100).toFixed(1)) : 0;
  const profitFactor =
    grossLoss > 0 ? Number((grossWin / grossLoss).toFixed(2)) : grossWin > 0 ? 9.99 : 0;

  return {
    candles,
    curve,
    trades,
    metrics: {
      finalEquity,
      totalReturnPct,
      buyHoldReturnPct,
      maxDrawdownPct: Number(maxDrawdownPct.toFixed(2)),
      sharpeRatio,
      winRatePct,
      profitFactor,
      totalFeesAndSlippage: Number(totalFeesAndSlippage.toFixed(2)),
      tradeCount: trades.length,
      killSwitchTriggered,
      killSwitchBar,
    },
  };
}
