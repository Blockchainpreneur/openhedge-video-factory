// ORB day-trading video — exact numbers from the user's source video (transcript, description, on-screen charts).
// Paper: C. Zarattini, A. Aziz (2023), "Can Day Trading Really Be Profitable?", SSRN 4416622.
// Series marked ILLUSTRATIVE are shapes only: never label a value on them that is not in SRC.
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

export const SRC = {
  // Paper (2016-01-01 … 2023-02-17, net of commissions)
  start: 25000, paperQQQ: 192806, paperQQQPct: 675, benchQQQ: 67307, benchPct: 169,
  paperTQQQPct: 1485, paperTightPct: 9350, paperTight$: 6_400_000, paperWin: 24, paperSharpe: 1.12, paperAvgR: 0.13,
  // Rules
  open: "9:30", entry: "9:35", candleMin: 5, targetR: 10, riskPct: 1, maxLev: 4, commission: 0.0005, // $/share
  crabelYear: 1990,
  // My rebuild (Nasdaq exchange 1-minute bars, May 2018 … Oct 2026)
  dataStart: "May 2018", dataEnd: "Oct 2026", missingYears: 2, extraYears: 3.5, trades: 2085,
  myWin: 24, mySharpe: 1.17, myTQQQtoFeb23: 193000,
  // Coin flip (QQQ, average result per trade in R)
  flips: 200, flipsReaching: 0, realR: 0.16, coinR: 0.03, edgeFromDirection: 80, beforePaperR: 0.20,
  // Tight stop (5% of 14-day ATR, no target, TQQQ)
  atrPct: 5, atrDays: 14, stopCents: 15, stoppedOut: 89, halfWithinMin: 2, bestR: 45, bestDay: "10 Oct 2018",
  tight0: 6_592_088,
  // Capacity: one order vs the whole market in that minute (TQQQ at 9:35, median of last 200 trades)
  orderShares: 304_026, minuteShares: 112_232, orderX: 2.7,
  // Slippage ladder (cents per share, in and out) → final equity from $25,000
  ladder: [[0, 6_592_088], [0.5, 1_130_000], [1, 268_034], [1.5, 88_020], [2, 18_587], [3, 1_322]] as [number, number][],
  dd2c: -96, ret2c: -26, ret3c: -95,
  riskShareTQQQ: 27, riskShareQQQ: 7, qqqShares: 100, tqqqShares: 210, qqqStopCents: 29, qqqRiskShare4c: 14,
  // Independent engine at 2¢ (stop from planned price)
  indep2c: 43000, indepDD: -90, indepYears: 8,
  // Real bid/ask data
  dataPrice: 52.80,
  // Survivor: QQQ, stop 10% of daily range (~60¢), hold to close, 2¢ slippage
  survStopPct: 10, survStopCents: 60, surv: 104_591, survCagr: 18, bh: 112_315, qqq2022: -33, surv2022: 17, corr: 0.02,
  losing: 82, survDD: -33, surv2023: -9, levLimitShare: 85, riskRuleShare: 15,
  // Psychology / math
  lossAversion: 2, dd90Recover: 900,
  almgrenChriss: 2000, fisher: 1935,
};

/** ILLUSTRATIVE QQQ 5-minute day (shape only) for the rules figure: first candle green, then a trending day. */
export const DAY = (() => { const r = rng(7); let p = 331.4; return Array.from({ length: 78 }, (_, i) => { const o = p; const drift = i === 0 ? 0.9 : 0.06; p = o + drift + (r() - 0.48) * 0.5; const h = Math.max(o, p) + r() * 0.25, l = Math.min(o, p) - r() * 0.25; return { o, c: p, h, l }; }); })();

/** ILLUSTRATIVE coin-flip distribution: 200 averages (R) around +0.03, all below the real +0.16. */
export const FLIPS = (() => { const r = rng(19); return Array.from({ length: 200 }, () => { let s = 0; for (let k = 0; k < 6; k++) s += r(); return Math.min(0.15, 0.03 + (s / 6 - 0.5) * 0.17); }); })();

/** ILLUSTRATIVE log-equity paths for the slippage ladder, each ending at its exact SRC.ladder value (2018 → 2026). */
export const LADDER_PATHS = (() => SRC.ladder.map(([c, end], k) => { const r = rng(31 + k); const n = 200; const out: number[] = []; let w = 0;
  for (let i = 0; i <= n; i++) { const u = i / n; w = w * 0.92 + (r() - 0.5) * 0.12; const base = Math.log(25000) + (Math.log(end) - Math.log(25000)) * u + (c >= 2 ? Math.sin(u * Math.PI) * 0.9 : 0.25 * Math.sin(u * 3)); out.push(Math.exp(base + w * Math.sin(Math.PI * u))); }
  out[n] = end; return { cents: c, path: out }; }))();
