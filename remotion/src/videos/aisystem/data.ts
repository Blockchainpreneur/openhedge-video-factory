// AISYSTEM v1 — every exact number from the source video (wed-hztsQlQ: queue/items/wed-hztsQlQ/numbers.md = transcript [T] + description [D] + frames [F]). Read-only.
// External montage facts (02_context only) are in EXT, verified 2026-12-03 (queue/items/wed-hztsQlQ/v1/context.md, [W url]).
// NO INVENTED DATA: the source's equity curves, intraday price paths, the coin-flip histogram shape, per-trade values and per-quarter P&L are NOT sourced series →
// draw only labelled values/endpoints; unknown paths dashed neutral or omitted. Frame-only values are approximate (~) and are NOT printed unless noted.
export const MINUS = "−";
export const SRC = {
  // the machine
  data: { markets: 10, tickers: ["NQ", "ES", "YM", "RTY", "ZN", "ZB", "CL", "GC", "6E", "6J"] /* frame 01:04 */, names: ["Nasdaq", "S&P 500", "Dow", "Small caps", "Bonds", "Bonds", "Oil", "Gold", "Euro", "Yen"],
    candles: 23_000_000 /* spoken "23 million"; frame 23,003,848 */, candlesExact: 23_003_848, from: 2020, to: 2026, span: "Jan 2020 – Sep 2026", bill: 75 /* $ */, bar: "1 min" },
  feat: { nasdaq: 69, others: 660, mood: 17, vol: 19, total: 765, moods: ["calm", "trending", "meltdown"], leakChanged: 0 /* inputs that moved when the future was scrambled */ },
  models: { specialists: 4, judge: 1, giant: 1, total: 6, family: "gradient-boosted trees", lib: "LightGBM", champion: "the giant", tradeIf: 2 /* × trading cost */, horizon: 60 /* min */ },
  setup: { learn: [2020, 2024], test: "Jan 2025 – Sep 2026", months: 20, cost: 45, commission: 5, slipIn: 20, slipOut: 20, perPoint: 20, contracts: 1, overnight: false },
  rule: { code: "if first_30_min > 0: buy() else: sell(); hold(60)", at: "10:01", look: 30, hold: 60 },
  // Q1 — machine vs coin (version 1, frozen, blind Jan 2025 – Sep 2026)
  q1: { march: 33890 /* AI after Jan–Mar 2025, 1 contract */, apr4: -11425, apr4Top: 0.5 /* % most confident */, apr9: -27515 /* the 1 pm short, 1 hour, 1 contract */, apr9Entry: "1:00 pm", postAfter: 17 /* min */, postTime: "1:18 pm" /* frame */,
    days9From: 33890, days9To: -43180, swing: 77070, coin: -88005, rule: -28515, ai: -145575 },
  // Q2 — which brain? (every version kept; same frozen test)
  q2: [ { k: "One-line rule", v: -28515, n: 1 }, { k: "Linear model", v: 9995 }, { k: "Trees · Nasdaq only", v: -86075, n: 69 }, { k: "+ other markets", v: -79940 }, { k: "+ mood", v: -37050 },
        { k: "The giant (champion)", v: -145575, n: 765 }, { k: "Committee + judge", v: -154360 } ],
  // Q3 — skill or luck? (same 1,254 trades, random direction, 10,000 coins, every trade pays $45)
  q3: { trades: 1254, coins: 10000, better: 88 /* % of coins did better than the AI */ },
  // Q4 — what does confidence buy?
  q4: { topDecile: 10, topTrades: 126, topLoss: -76735, topShare: 53 /* % of the loss (frame; spoken "more than half") */, hit: 46.8, beforeCosts: -89145, costs: -56430, after: -145575, perTrade: 45, ruleTrades: 419, x: 3 },
  // Q5 — version 2 (quarterly walk-forward 2023–2026, on history already seen → NOT blind)
  v2: { changes: 4, slots: ["10:01", "11:01", "12:01", "1:01", "2:01"], quarters: 15, traded: 9, refused: 6, from: 2023, to: 2026, crash: "Apr–Jun 2025", ruleCrash: -28560,
    final: [ { k: "Coin flip", v: -179805 }, { k: "One-line rule", v: -147180 }, { k: "Buy every slot", v: -85390 }, { k: "AI · version 2", v: 170 } ], trades: 264, ruleSlots: 4579, years: "almost 4" },
  // Q6 — what did it learn?
  q6: { buys: 264, sells: 0, inputs: 773 /* version-2 frame "773 inputs" (not spoken in our script) */, openShare: 4 /* "under 4%" of its trades at 10:01 */, openChance: 20 /* % of the chances */, stopTaken: 67, stopSkipped: 87 /* points */,
    oneLiner: { hours: ["11", "12", "1", "2"], trades: 1655, v: -60135 } },
  // finale — the twist (over the AI's 264 moments)
  twist: { aiDir: 170, dumbAtAi: 10900, dumbElse: -155655, elseSlots: 4315 /* frame (~) "all other 4,315 slots" */, n: 264 },
  caveats: { sample: 264, ciIncludesZero: true, lookingBack: true },
  // part 2 (queue item 8wJQrfn_otM numbers.md): 1,000 day-trading settings, 3.58 M trades, one survivor, not AI
  part2: { settings: 1000, trades: 3.58 /* million */ },
} as const;
// EXT — filled after context research (02_context only). Never more than what is written here.
export const EXT = {
  gkx: { who: "Gu · Kelly · Xiu", year: 2020, venue: "Review of Financial Studies", title: "Empirical Asset Pricing via Machine Learning", best: "trees and neural networks", x: 2 /* "in some cases doubling" regression strategies */, sharpe: 1.35 /* NEURAL NET long-short, annualized OOS — not trees; do not print as a tree result */ },
  kmz: { who: "Kelly · Malamud · Zhou", year: 2024, venue: "Journal of Finance", title: "The Virtue of Complexity in Return Prediction" },
  nagel: { who: "Stefan Nagel", year: 2025, venue: "NBER WP 34104", title: "Seemingly Virtuous Complexity in Return Prediction" /* disputes kmz */ },
  ahl: { who: "Man AHL", since: 2014 /* "trading Machine Learning based systems … since early 2014" (self-reported, 2016) */ },
  lgbm: { who: "Ke et al. · Microsoft Research", year: 2017, venue: "NIPS 2017", title: "LightGBM", x: 20 /* "up to over 20 times" faster training */ },
  ldp: { who: "Bailey · Borwein · López de Prado · Zhu", year: 2014, venue: "Notices of the AMS", title: "Pseudo-Mathematics and Financial Charlatanism", years: 5, configs: 45 },
  apr9: { date: "Apr 9, 2025", nasdaqComp: 12.16 /* % Nasdaq COMPOSITE (cash index, NOT NQ futures) — CNBC/Reuters */, rank: "2nd-best day ever" /* CNBC */, since: "Jan 2001", post: "1:18 pm ET", sp: 9.5 },
} as const;
export const QUESTIONS = ["Machine vs coin", "Which brain?", "Skill or luck?", "What confidence buys", "What rules change", "What it learned"] as const;
export const PROMISES = ["Who wins", "10,000 coin flips", "Its hidden skill", "Plug and play"] as const;
