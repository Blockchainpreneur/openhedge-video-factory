// PROP v1 — every exact number from the source video (Y8Y_fjHFJoM: queue/items/Y8Y_fjHFJoM/numbers.md = transcript + description + frames). Read-only.
// Random-walk paths, bell curves, dot-field layouts, payoff shapes and block-shuffle patterns are ILLUSTRATIVE geometry: never label them with invented values.
// If a value you want is not here or in the narration, draw it neutral (dashed / empty outline) or leave it out.
export const SRC = {
  // Topstep 50K rules as published (read 16 Oct 2026)
  topstep: { account: 50000, monthly: 49, target: 3000, lossLimit: 2000, consistency: 55, activation: 149, payoutDays: 5, payoutDayMin: 150, payoutHalf: 50, payoutMax: 2000, keepFirst: 10000, split: 90, maxAccounts: 5, readOn: "16 Oct 2026" },
  // random-number sim (no market data, no costs, Topstep rules, 1,000 lives of 14 years)
  random: { swingLo: 250, profitLo: 12, swingHi: 600, profitHi: 86 },
  // the lab
  data: { from: "Jan 2020", to: "Oct 2026", years: 7, markets: ["Nasdaq", "S&P 500", "Dow", "Russell", "Crude oil", "Gold", "Euro"],
    strategies: ["Opening range breakout", "VWAP trend", "VWAP fade", "Gap fill", "RSI reversal", "MA crossover", "Bollinger fade", "ICT silver bullet", "Power hour"],
    combos: 63, coinWindow: "9:30 am – 2 pm", coinHold: "1 hour", commission: 1.22, slipTicks: 1, tickNq: 0.5, tickEs: 1.25, perTradeNq: 2.22, perTradeEs: 3.72,
    lives: 1000, lifeYears: 14, blockDays: 20, swing: 900 },
  // coin flip on real data (Topstep, $900 swing, real costs)
  coin: { one: 47, five: 63, fiveMedian: 887, seeds: 60, byMarket: { Nasdaq: 87, "S&P 500": 45, Dow: 73, Russell: 52, "Crude oil": 40, Gold: 38, Euro: 0 } },
  // spoken only: Nasdaq 87, S&P 45, Euro 0 (Dow/Russell/oil/gold are frame-only: OK as small bar labels)
  // costs (same strategy, Topstep, $250 swing): evaluation pass rate
  pass: { noCost: 26, commission: 9, slippage: 4 },
  real: { beforeCosts: 33, afterCommission: 10, afterSlippage: 5, of: 63 },
  // mixing (Topstep, $900 swing, real costs, median net / yr, share of lives in profit)
  corr: 0.015,
  mix: { one: { perYr: -966, inProfit: 27 }, three: { perYr: -2017, inProfit: 5 }, nine: { perYr: -2688, inProfit: 0, of: 1000 } },
  upAfterYear: { one: 14, three: 2, nine: 0 },               // no prop rules; "~0%" for nine
  micros: 50, strategiesAtHighRisk: 30,
  // separate accounts (Topstep, $900 swing, first 4 years of one typical life)
  sep: { one: { paidMonths: 8, drySpell: 45 }, five: { paidMonths: 32, drySpell: 13, perYr: -4257, inProfit: 16 }, sameStrat: { paidMonths: 8 } },
  // four firms (50K), five coin accounts, $900 swing, median net / yr
  firms: { topstep: 887, apexDisc: -12072, mffDisc: -5464, mffAccounts: 3, tpt: -19495, apexList: -66267, apexListFee: 490, mffFee: 209, tptMonthly: 170, buffer: 2100 },
  // one rule at a time, ONE coin account at Topstep, $900 swing, median net / yr
  oneRule: { asIs: -59, withBuffer: -173, oneTimeFee: 119, withOneTimeFee: -1235 },
  // the survivor: Nasdaq opening range breakout
  orb: { livesLo: 86, livesHi: 100, rangesMin: [5, 10, 15, 30, 45, 60], perYear: { 2020: -6115, 2021: 1295, 2022: 7318, 2023: 3009, 2024: 4931, 2025: 4136, 2026: -6369 } }, // per micro contract, 2026 to 2 Oct
  // part 2 (queue item 8wJQrfn_otM, transcript-tagged only)
  part2: { settings: 1000, trades: "3.58 million", unseenYears: 2 },
  // finale context (public facts, no numbers from outside): Black–Scholes–Merton 1973 (option value rises with volatility); Kahneman Nobel 2002
} as const;
export const TESTS = ["A coin", "The costs", "Mixing", "More accounts", "More firms"] as const;
export const PROMISES = ["Why risking more paid", "The price of failing", "The one survivor", "Plug and play"] as const;
