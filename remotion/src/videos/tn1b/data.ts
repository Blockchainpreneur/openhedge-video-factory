// TN1B (v2) — Richard Dennis and the Turtle Traders. ONLY these figures may appear on screen (queue/items/2ElrQnn2cZE/v2/numbers.md + the user's whitelist).
// $1,600 → $350M and $175M are the SOURCE's / the legend's numbers: always with a small "THE LEGEND SAYS" / "THE STORY SAYS" pill nearby (never overlapping the number).
export const SRC = {
  age: 22, stake: 1600, legendEnd: 350_000_000, legendYears: 9,
  turtles: { men: 21, women: 2, total: 23, years: 5, profit: 175_000_000 },
  nineOne: { losers: 9, lossPct: 1, lossSum: 9, winPct: 25 }, // "9 × 1%" vs "+25%"
  riskCapPct: 2,
  periods: { wall: 20, trend: 200, big: 55 },
  chart: { atr: 647.2, atrX2: 1294.4, loss1: 1, loss2: 1, lossSum: 2, win: 6, net: 4 },
} as const;
/** Allowed on-screen labels (exact strings). Anything else numeric is forbidden. */
export const LABELS = ["22", "$1,600", "$350,000,000", "9 years", "23", "21 + 2", "$175,000,000", "5 years", "9 × 1%", "−9%", "+25%", "2%", "20", "55", "200", "ATR", "647.2", "× 2 = 1,294.4", "−1%", "+6%", "+4%"] as const;
/** NEVER print: 92,062.7 · 90,768.3 · 876.5 · 92,311.8 · any y-axis price tick · +16% / 14.2% / any v1 DESK figure · 90-day average, volume, volatility (product indicators) · the referral code · Hyperliquid · "done for you". */
export const PEOPLE = {
  dennisYoung: "tn1b/people/dennis_young.jpg",
  dennisFace: "tn1b/people/dennis_face.jpg",
  eckhardt: "tn1b/people/eckhardt.jpg",
  parker: "tn1b/people/parker.jpg",
} as const;
