// Claude v1 — EXACT numbers from the source (Algovibes rL3lUFQlWlA: transcript + notebook frames). Read-only.
// One display value per quantity: use the `*Txt` strings on screen. Anything not here (or spoken) must not get a numeric label.
export const SRC = {
  model: "Claude Opus 5", effort: "medium", rounds: 100, families: ["momentum", "mean reversion", "breakout"] as const,
  symbol: "BTC/USDT", bars: 3291, start: "2017-08-17", end: "2026-08-20",
  searchBars: 2561, searchEnd: "2024-08-20", holdBars: 730, holdStart: "2024-08-21", // holdout = "the vault", 730 days
  lookahead: "9/9", lookFamilies: 3, lookStamps: 3, costBps: 10, sharpeCost: 1.07, sharpeNoCost: 1.13, // 1.069 / 1.128
  // Claude's in-sample best (round of max in-sample Sharpe)
  isSharpe: 1.25, isSharpeTxt: "1.25", isReturnPct: 6183.6, isDollar: 62.84, isMaxDD: -62.5, isTrades: 124, lookback: 32, threshold: 0.065,
  rationale: "Fine tune momentum threshold just above 0.06.",
  // The vault (holdout) Sharpe
  claude: 0.645, claudeTxt: "0.64", bh: 0.35, bhTxt: "0.35", rand1: -0.12, rand1Txt: "−0.12", // rand1 = ONE best-of-100-random draw (breakout)
  // Null: best-of-100 random search, 300 replicates (= 30,000 random strategies)
  nullReps: 300, nullDraw: 100, nullStrats: 30000, nullMean: 0.454, nullMedian: 0.446, nullMedianTxt: "0.45", nullStd: 0.27,
  nullMin: -0.125, nullMinTxt: "−0.13", nullMax: 1.285, nullMaxTxt: "1.29", pctile: 75.3, pctileTxt: "75%",
  oneIn: 4, sigOneIn: 20,
  // Overfitting
  corr: 0.348, corrTxt: "0.35", isAbove1: 76, holdAbove1: 0, beatBH: 62, beatPick: 23,
  bestHold: 0.815, bestHoldTxt: "0.815", bestHoldRound: 0, bestHoldIS: 0.955,
  // Neighbours of the pick (same momentum family, one parameter nudged), holdout Sharpe, in the source's bar order
  nudges: [["threshold 0.055", 0.76], ["threshold 0.06", 0.75], ["threshold 0.0625", 0.72], ["threshold 0.08", 0.67], ["chosen", 0.64], ["threshold 0.07", 0.62], ["threshold 0.045", 0.57], ["lookback 31", 0.39]] as [string, number][],
  // Contamination check (asked AFTER the search was locked)
  claimLo: 59000, claimHi: 61000, claimTxt: "$59–61k", actualOpen: 61156, actualOpenTxt: "$61,156",
  bybitDate: "21 Feb 2025", high: 108000, highTxt: "$108,000", knownPct: 32, knownDays: 237, // 32% of 730 ≈ 237 days (confident through ~2025-04-15)
  knowledgeEnds: "early-to-mid 2025",
  quote: "I cannot tell you the price at the end of your window, and I won't invent one.",
  // Limitations
  annual: 252, annualTrue: 365, understate: 1.2,
  // Giants (verified public facts)
  fisherYear: 1925, whiteYear: 2000, dsrYear: 2014,
  // OpenHedge
  hlPct: "+1,600%",
};
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
/** ILLUSTRATIVE shapes only (no values may be labelled on them except SRC numbers at their exact points). */
// BTC-like daily path over 3,291 days, log-ish; the last 730 are the vault. Shape only.
export const BTC_PATH = (() => { const r = rng(7); const n = 400; let y = 0; const out: number[] = []; for (let i = 0; i < n; i++) { const u = i / n; y += (r() - 0.48) * 0.09 + 0.004 * Math.sin(u * 19) ; out.push(y + 2.2 * u); } const mn = Math.min(...out), mx = Math.max(...out); return out.map((v) => (v - mn) / (mx - mn)); })();
