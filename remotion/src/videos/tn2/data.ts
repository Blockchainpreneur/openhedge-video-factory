// TN2 v1 — "two letters (P and B)". ONLY the figures of queue/items/kJyooWDFXyk/v1/numbers_v1.md may appear on screen.
// SRC = Patrick Nill's story as told by the source video ("his claims") + contest tables verified on the web (see context.md).
// EST = desk estimates (arithmetic on stated assumptions; nothing was run): ALWAYS drawn with the ESTIMATE tag, never as a result.
export const SRC = {
  contest: { name: "World Cup Championships of Trading", organiser: "Robbins Trading Company", since: 1983, minReal: 10000, rule: "highest % return wins" },
  williams: { year: 1987, start: 10000, pct: 11376 },
  board2026: [ // source frame: "2026 World Cup Championship of Forex Trading" (net %)
    { rank: 1, name: "Patrick Nill", pct: 305.1, cc: "DE" }, { rank: 2, name: "Rick Dalebout", pct: 156.5, cc: "AE" },
    { rank: 3, name: "Pavlos Georgiades", pct: 108.8, cc: "CY" }, { rank: 4, name: "Andrey Mikheev", pct: 92.6, cc: "RU" },
    { rank: 5, name: "Manuel Villeda Cruz", pct: 74.7, cc: "MX" },
  ],
  topFive: 12, topFiveMerged: 11, wins: 2,
  winsList: [{ s: "2021–22", ev: "Global Cup forex", pct: 94.5 }, { s: "2022–23", ev: "Global Cup forex", pct: 219.1 }],
  second: [{ y: 2021, pct: 229.2 }, { y: 2022, pct: 245.7 }, { y: 2023, pct: 81.5 }, { y: 2025, pct: 202.1 }], // annual forex, 2nd place
  y2026Dec1: { pct: 352.7, second: 318, secondName: "Nuoyi Shi" }, // interim, unaudited
  ranges: { pct: 70, trendLo: 20, trendHi: 30 },
  tf: { decide: "15-minute", big: "4-hour" }, touches: 3, setupsPerDay: "1–2",
  oil: { buys: [12, 10, 8, 5], settle: -37.63, date: "20 Apr 2020", barrels: 1000 },
  rrMin: 3, rrSmall: 8, badDayLosses: "3–4",
} as const;
export const EST = {
  oilPerContract: 49630, // (12 − (−37.63)) × 1,000, bought at $12, held to the settlement (what-if)
  breakEven: { r3: 25, r8: 11.1 }, expectancy: { win: 40, r: 3, perTrade: 0.6 }, // illustrative win rate, NOT his
  trades: { n: 234, shown: 230, risk: 1, daysLo: 117, daysHi: 234 }, badDayCap: { lo: 3, hi: 4 },
} as const;
export const RUNGS = ["The letters", "The rule", "Three trades", "The math", "The title"] as const;
/** NEVER print or draw: */
export const DONT_PRINT = [
  "'12 wins' / '12 titles' / '9-time champion' (only: 12 top-five finishes, 2 wins, 4 runner-up annual forex)", "the −$40 oil low (only −$37.63)",
  "his win rate / his risk per trade / any trade statistics of his (unpublished): 40% win, 1% risk are OUR labelled estimate assumptions",
  "any estimate without the ESTIMATE tag", "referral code; 'done for you'; promised returns; Hyperliquid +1,600% (omitted)",
  "any claim that we ran or tested the strategy; his zone-drawing rules (not shared)", "real photos of Patrick Nill (none free): use a monogram or the leaderboard row",
] as const;
