// EXITS v1 — every exact number from the source video (0RRXFUA-72M: frames + transcript + description). Read-only.
// Price paths (GOOGL/AAPL/MSFT lines, dot clouds) are ILLUSTRATIVE shapes: never label them with invented values.
export const SRC = {
  stocks: 17768, years: [2018, 2026] as const, entries: 100000, rules: 152, moreRules: 151,
  prevTrades: 48_000_000, prevHoldDays: 10, // last video: 48 million trades, every trade held 10 trading days
  // cold open / callback
  deathCross: { ticker: "GOOGL", date: "8 Apr 2025", next12m: 119, vsRandom: -0.77 }, // +119% in the next 12 months; −0.77% per trade vs its own random timing
  // four textbook sell signals on one chart, GOOGL 2021–2022 (how many times each fired)
  signals: [ { k: "below the 200-day", n: 4 }, { k: "death cross", n: 1 }, { k: "MACD rolls over", n: 17 }, { k: "RSI leaves overbought", n: 9 } ],
  // setup example
  example: { ticker: "GOOGL", buy: "2021-01-13", rule: "close below the 50-day", sellDay: 179, maxHoldYears: 1 },
  // version 1: shuffled holding times (biased)
  v1: { beat: 108, of: 152, allTests: 9 },
  placeboV1: [ { fires: "10%", v: -0.01 }, { fires: "3%", v: 0.02 }, { fires: "1%", v: 0.09 }, { fires: "0.3%", v: 0.53 }, { fires: "0.1%", v: 0.78 } ],
  mismatch: { stockA: "delisted after 3 months", assignedA: 12, stockB: "keeps running", assignedB: 3 }, // months (illustration in source)
  fakeEdge: 0.78, typicalFair: 0.03,
  // version 2: each rule's own sell signals moved to random dates on the same stock
  v2Example: { ticker: "GOOGL", rule: "close below the 50-day", signals: 67 },
  placeboV2: [ { fires: "10%", v: -0.01 }, { fires: "3%", v: -0.01 }, { fires: "1%", v: -0.12 }, { fires: "0.3%", v: -0.04 }, { fires: "0.1%", v: 0.01 } ],
  cheat: { v: 4.5, knows: "drops > 3% tomorrow" },
  // the fair result
  v2: { beat: 81, of: 152, pct: 53, typical: 0.03, dollarsPer10k: 3, holmSignificant: 0 },
  famous: [ { k: "Close below the 200-day", v: -0.2 }, { k: "Death cross (50 < 200)", v: -0.8 }, { k: "MACD below signal", v: 0.0 }, { k: "Supertrend (10, 3)", v: 0.3 } ], // bars = ±2 standard errors
  // by type (rules that beat their own random timing)
  strength: { bollinger: [6, 6], stochastic: [6, 6], rsi: [14, 15] },
  weakness: { maCross: [4, 30], donchian: [0, 5], keltner: [0, 3] },
  pooled: {
    strength: { v: 0.38, rules: 36, holdWeeks: 5, posYears: 7, of: 9 },
    weakness: { v: -0.34, rules: 53, negYears: 7, of: 9 },
  },
  // per-year average per trade vs random timing (2026 = trades entered Jan–Oct 2026)
  yearsX: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  strengthByYear: [0.7, 0.7, -0.7, 0.4, 1.5, 0.3, 0.5, -0.1, 0.3],
  weaknessByYear: [-0.34, -1.69, 1.96, -0.12, -1.05, -0.43, -1.33, 0.21, -0.27], // 2020 = COVID crash
  // two real exits (close below the 50-day), next 40 trading days after the sell
  aapl: { date: "2020-02-24", next40: -9.7 }, // the exit saved you
  msft: { date: "2023-01-24", next40: 13.5 }, // the exit sold the dip
  // short-term reversal
  papers: [ { who: "Jegadeesh", year: 1990, journal: "Journal of Finance" }, { who: "Lehmann", year: 1990, journal: "Quarterly Journal of Economics" } ],
  runUp: { top: 10, lookbackDays: 10, giveBack: -0.25, weeks: 4 }, // top 10% by 10-day return vs similar stocks same day → −0.25% over 4 weeks
  edge: { dollars: 38, per: 10000 }, // +0.38% on a $10,000 trade = $38, "the whole edge"
} as const;
