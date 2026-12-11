// POLY v1 — every exact number from the source video (ltRhScHzdB4: numbers.md = transcript + description + frames). Read-only.
// NO INVENTED DATA: shapes without a sourced value (curves, price paths, monthly bars other than July) are drawn NEUTRAL (dashed, unlabelled) or omitted.
export const SRC = {
  // dataset
  markets: 45283, minVolK: 250, siblingMarkets: 69237, betsB: 75.3, fills: 459461522, wallets: 2764117, excludedPct: 1.5,
  // leaderboard check (Theo4, #1 all-time)
  theo: { pm: 22053934, mine: 22029972, off: 23962, offPct: 0.1 },
  // who wins
  lostPct: 66.6, madePct: 31.8, top1SharePct: 92.3, wonB: 1.28, lostB: -1.28, createdB: 0,
  // persistence (rank on < 2026, measure 2026; ≥ 20 markets, ≥ $10k bought)
  hedgeCorr: -0.07, top: 100, active: 65, again: 47, againPct: 72, allPct: 45,
  // copy test: $100 per new position, next real taker price after delay, fees in, held to resolution
  perPos: 100, copy1m: 1.2, copyEx: 0.2, copy1h: -1.3, exBand: [5, 95] as const, longShotC: [1, 2] as const, random: 1000, random1m: 1.5,
  // war bets
  warMarkets: 463, warMinK: 10, warMaxC: 30, warHours: 48, warBets: 90, warWallets: 81,
  iran: { title: "US strikes Iran by Feb 28, 2026?", yesC: 22, noC: 78, bets: [{ inn: 103232, out: 726308 }, { inn: 100566, out: 711139 }] },
  typMarkets: 71, burnerPct: 5, burnerMax: 5, stillProfPct: 56,
  // oil
  oilBets: 149, oilMinK: 50, oil: [{ h: "10 min", p: 49 }, { h: "1 h", p: 52 }, { h: "4 h", p: 54 }], washPct: 0.5,
  // swisstony (#2 all-time; owner unknown — "it")
  tony: { pnl26M: 15.4, boughtM: 608, markets: 13981, fills: 1620000, perDay: 6800, quiet: "Aug 26", julyM: 8.4, bothPct: 96, fillsPerMkt: 100,
    ex: { name: "Paraguay vs France", line: "O/U 1.5", fills: 474, hours: 3, pnl: 814865 } },
  // full replication of every fill (best case: no price impact)
  replay: { realM: 15.35, real: 15352512, zeroBuyer: 5515101, s10: 1495081, m1: 1027846, m10: 331009, h1: -311211, gonePct: 90,
    fillsCopied: [36831, 616788, 1500906, 1622644] },
} as const;
// Money helpers: true minus sign.
export const MINUS = "−";
export const usd = (v: number) => (v < 0 ? MINUS : "") + "$" + Math.abs(Math.round(v)).toLocaleString("en-US");
