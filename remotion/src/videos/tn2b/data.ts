// TN2 v2 (tn2b) — Patrick Nill, retold in the SOURCE's story order. ONLY the figures of queue/items/kJyooWDFXyk/v2/numbers_v2.md may appear on screen.
// No desk estimates in v2. Charts in 04–06 are SCHEMATIC: shapes only, no prices, no invented values.
export const SRC = {
  name: "Patrick Nill", country: "Germany",
  photos: { hero: "tn2b/pn_hero.jpg", face: "tn2b/pn_face.jpg", desk: "tn2b/pn_desk.jpg" }, // crops of the source video's own frames (0:00 portrait, ~1:29 interview)
  life: { job: "bookbinder", hours: 16, family: "family business", town: "small town · Germany", parents: "casino", friends: "gambling" },
  contest: { name: "World Cup Trading Championships", short: "Robbins World Cup", since: 1983 },
  topFive: 12, // 12 top-five finishes — NEVER "12 wins"
  boardTitle: "2026 World Cup Championship of Forex Trading (interim)",
  board2026: [ // source frame, net %
    { rank: 1, name: "Patrick Nill", pct: 305.1, cc: "DE" }, { rank: 2, name: "Rick Dalebout", pct: 156.5, cc: "AE" },
    { rank: 3, name: "Pavlos Georgiades", pct: 108.8, cc: "CY" }, { rank: 4, name: "Andrey Mikheev", pct: 92.6, cc: "RU" },
    { rank: 5, name: "Manuel Villeda Cruz", pct: 74.7, cc: "MX" },
  ],
  spokenPct: 300, // "around three hundred percent" (big kinetic "300%" is the spoken round number; the board shows 305.1%)
  day: { hours: 1, trades: "1–2" },
  oil: { buys: [12, 10, 8, 5], low: -37.63, lowLabel: "WTI May 2020 · settled 20 Apr 2020" },
  ranges: 70, touches: 3, tf: { big: "4-hour", decide: "15-minute" },
  rr: { min: 3, max: 8 }, badDay: "3–4", ath: "1 : 1",
  product: { name: "OpenHedge", lines: ["S&P 500", "optimized algorithmically", "variable leverage", "target 42%/yr"], small: "target, not a promise" },
} as const;
/** NEVER print or draw: */
export const DONT_PRINT = [
  "'12 wins' / '12 titles' / '9-time champion' (only: top five, 12 times)", "the −$40 oil low (only −$37.63)", "352.7% (not used in v2)",
  "any year for the sale / debut (2018/2019 unconfirmed)", "any price on the schematic charts (04–06)", "his win rate / risk per trade",
  "referral code; 'done for you'; Hyperliquid; indicators of the OpenHedge strategy (no 90-day average, volume, volatility)",
  "any CTA / OpenHedge logo before 09_cta",
] as const;
