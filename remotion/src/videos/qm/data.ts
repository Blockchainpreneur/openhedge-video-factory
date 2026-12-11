// QM v1 — every exact number from the source video (AvEvODlOEPE: frames + transcript + description). Read-only.
// Where the source has conflicting values, the FRAME value is used (e.g. 0.83 not 0.84, 25.8% not 26%, −72.8% not −73%).
// Price paths, candles, dot clouds and curves are ILLUSTRATIVE shapes: never label them with invented values.
export const SRC = {
  subject: { screen: "Qullamaggie", name: "Kristjan Kullamägi", claim: "tens of millions", setups: 3 },
  // the rules (his site + video)
  rules: {
    topPct: [1, 2], lookbackMonths: [1, 3, 6], priorMove: [30, 50, 100], // %
    sideways: "2 weeks – 2 months", ma: [10, 20], // rising 10/20-day average
    entry: "opening-range high", stop: "low of the day", stopMax: "≤ avg daily range",
    sellAfterDays: [3, 5], sellPart: ["1/3", "1/2"], trail: "first close below 10-day",
    riskPct: [0.25, 1], winRateClaim: [25, 30], winnersRunR: [10, 20],
  },
  momentum: { ma: [10, 20], index: "QQQ" }, // 10-day rising, 20-day rising, 10 above 20 (as of the day before)
  // data
  data: { bars: 19_563_017, barsSpoken: "19.6 million", from: "May 2018", to: "Oct 2026", stocks: 17_816, splitsFixed: 1_817, minuteDays: 1_999, slippagePct: 0.2 },
  ticker: { s: "S", sprintUntil: 2020, sentinelSince: 2021 },
  // first version, daily bars (flattered by the bug)
  daily: { breakouts: 5_398, winPct: 31.0, avgTradePct: -0.19, pf: 0.93, winnersDollar: 1.0, losersDollar: 1.08, over50: 21, losing: 3_725 },
  winners: [ { k: "Overstock", t: "OSTK", y: 2020, v: 180 }, { k: "Forty Seven", y: 2019, v: 162 }, { k: "Aeva", y: 2025, v: 148 } ],
  dailyMomentum: { all: 0.93, inside: 1.01, nIn: 2_692, outside: 0.83, nOut: 2_506 },
  buggyPortfolio: { start: 100_000, end: 376_922, cagr: 18.2, riskPct: 0.25, maxPosPct: 20 },
  ndx: { cagr: 18.8 }, // Nasdaq-100 (QQQ, no dividends), same period
  // the bug
  bug: { checked: 1_442, lowAfterEntryPct: 44, sizeRatio: 5 /* 1% stop → 5× the position of a 5% stop */, pfByStopFifth: [2.72, 1.07, 0.74, 0.67, 0.75] },
  // one-minute, done properly (5-min opening range, stop = low of the day so far, checked minute by minute)
  minute: { trades: 4_621, winPct: 25.8, pf: 0.83, ci: [0.72, 0.94], sameDayStopPct: 28.5, or1: 0.85, or30: 0.81, inside: 0.91, outside: 0.72 },
  realPortfolio: { start: 100_000, end: 30_620, cagr: -13.9, worst: -72.8, zeroSlipCagr: -1.9 },
  // buy & hold the hottest (top 2% by 6-month return, monthly, no stop)
  hottest: { start: 100_000, end: 8_787, cagr: -26.2, worst: -95.7, topPct: 2, lookbackMonths: 6 },
  // random twins
  twins: { random: 0.96, breakouts: 0.83, significant: false },
  // stricter versions
  strict: { versions: 12, pfRange: [0.84, 1.09], best: { trades: 625, pf: 1.09, start: 100_000, end: 118_182, gain: 18_182, cagr: 2.2, y2020: 19_115 }, filters: ["top 1%", "≥ 5% a day", "prior ≥ 60%", "first breakout", "momentum market"] },
  // the honest answers
  answers: { sizePct: [10, 20, 30], bestYear: 2020, gapUpPct: 10 },
  // OpenHedge (close)
  hl: { pct: 1600 },
} as const;
