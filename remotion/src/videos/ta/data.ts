// TA v1 — every exact number from the source video (KsymcEPU7hQ: numbers.md = transcript + description + frames). Read-only.
// Price paths, dot clouds and bar heights are ILLUSTRATIVE shapes: never label them with invented values.
export const SRC = {
  signals: 362, families: 32, fired: 48_144_438, firedSpoken: 48_000_000, stocks: 17768, candles: 12_000_000,
  period: ["May 2018", "Oct 2026"] as const, holdWeeks: 2, slippagePct: 0.1, // each way; signal at the close, trade at the next open
  // honesty checks
  decimals: 7, lookaheadChecks: 162900, lookaheadDiffs: 0, cheatCaught: 321, recomputed: [300, 300] as const,
  // headline
  beatPct: 51.9, typical: 0.05, dollarsPer10k: 5, // typical difference over two weeks; ≈ $5 on a $10,000 trade
  // F tier (vs random, 2 weeks)
  fTier: { gap8: -1.9, gap4: -0.7, vol5up: -1.6, drop2x: -0.4, movedFamily: 6, movedFamilyBeat: 0 }, // lost in 2018–22 AND 2023–26
  // C tier
  maCrosses: 60, maSimpleBeat: 53, maExpBeat: 43,
  goldenCross: { n: 12511, v: -0.06 },
  high20: { n: 186841, v: -0.10 }, high52w: -0.17,
  psar: { n: 189437, v: 0.0 }, heikin: { nOver: 500000, v: 0 }, adx: -0.15, stoch: { n: 155901, v: -0.02 },
  notDifferent: ["Williams %R", "CCI", "MFI", "OBV", "Keltner", "Inside bar"],
  patterns: { tested: 9, beat: 2 },
  goldenHeld: { months: 5, v: 2.5, fromTwoYearsPct: 94, good: [2020, 2025], bad: [2021, 2024], significant: false }, // yearly bar values NOT printed (approximate on source frame)
  // B tier (best of each family vs random, 2 weeks)
  bTier: [ { k: "MACD", n: 16, v: 0.11 }, { k: "Ichimoku", n: 6, v: 0.14 }, { k: "Supertrend", n: 10, v: 0.23 }, { k: "Piercing line", n: 0, v: 0.29 }, { k: "Bollinger short", n: 0, v: 0.43 } ],
  rsi21: { v: 3.7, trades: 77, years: 8, lo: -1.3, hi: 8.8 }, // RSI(21) crosses back above 10; 95% range
  rsi30: { whole: 0.08, early: 0.24, late: -0.12 }, // 2018–22 / 2023–26
  // luck correction (Benjamini–Hochberg across 362)
  survive: 11, bSurvive: 0,
  // A tier
  aTier: { shortGap8: 1.9, shortVol5down: 0.9 }, // held in both periods
  holdout: { disc: [2018, 2022], test: [2023, 2026], corr: 0.04, top: 20, still: 4 },
  costs: { afterCosts: 0.6, borrowPct: 20, afterBorrow: -0.2 }, // per trade, 2 weeks; borrow 20%/yr or more
  // limits
  limits: { week: "weak repeat", month: "gone" },
} as const;
