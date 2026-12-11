// BOTS v1 — every exact number from the source video (Fluh6dX61qc: numbers.md = transcript + description + frames). Read-only.
// Equity curves, swarm dot counts, species shares between the quoted points and bar heights are ILLUSTRATIVE shapes: never label them with invented values.
export const SRC = {
  // setup
  bots0: 1000000, botsTotal: 37000000, bornDec2020: 5600738, bornApr2025: 33990904, months: 72, years: 6,
  markets: ["Nasdaq", "S&P 500", "Dow", "Russell", "10y bond", "30y bond", "Oil", "Gold", "Euro", "Yen"], conds: 136, maxConds: 3, hold: ["15 min", "1 day"],
  exampleConds: ["price > 16-h avg", "new high", "RSI < 30", "2–4 pm", "Monday", "volatility spike"],
  realBot: { market: "Nasdaq", c1: "price < 128 h ago", c2: "below 4-h avg", c3: "not a new 16-h low", hold: "1 day" },
  move2020: { oil: 6.6, spx: 1.7, bond10: 0.3 }, // % typical daily move in 2020
  riskPerDay: 1000, oilTrade: 46000, bondTrade: 290000, // $ (equal risk sizing); costs = commission + 1 tick slippage in and out
  start: 100000, survive: { killHalf: true, window: 12, bankrupt: 50000, breedPct: 10 },
  evo: "Jan 2020 – Dec 2025", locked: "Jan – Sep 2026", lockedMonths: 9,
  // generation zero
  gen0: { perYear: -32227, beforeCosts: -41, profitable: "1 in 8", bankruptJan2020: 8870, bondsFxPct: 98.5, tradesMonth: 1000, weeks: 4 },
  // run 1: survival of the richest
  run1: { oilFrom: 45, oilTo: 20, shortOilJun2020Pct: 89.6, longOilOct2021Pct: 90.8, ndq2024Pct: 90.7, founders: [1000000, 6627, 1842], foundersAt: ["Jan 2020", "Jan 2022", "Dec 2025"],
    perMonth: 579, twinPerMonth: 608, inPosFrom: 27, inPosTo: 81, vsTwinPerMonth: -29 },
  // run 2: beat your twin
  run2: { shortOilMar2021Pct: 76.9, perMonth: 239, twinPerMonth: -128, timing: 368, luck: "1 in 50", y2022: 10521, y2022twin: -401, oil2022: [92, 126], y2024: 10449, y2024twin: 2311 },
  // 2026 (unseen)
  y2026: { ndqFrom: 25435, ndqTo: 30929, ndqPct: 22, avg: 5726, twin: 93, monthsAhead: 8, months: 9, top1000: 9435, top1000twin: 1853, top100: 13302, top100twin: 1573, random: -27714,
    run1vsTwin: 3149, run2vsTwin: 5633, repeats: 4, repeatBots: 10000 }, // spoken "about $3,100" / "about $5,600"
  // champion
  champ: { born: "Dec 2025", rule: ["Nasdaq", "2σ below 2-h avg", "below 32-h avg", "never Thursday", "hold 16 h"], bt2025: 38988, bt2025twin: 1483,
    mar: -4406, apr: 4976, lostMonths: ["May", "Jun", "Jul"], total: -3335, twin: 2093, run1ChampGold: 6557 },
  // monoculture
  mono: { families: 2105, sameTradePct: 88.1 }, // spoken "about 2,000", "almost 9 out of 10"
} as const;
