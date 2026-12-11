// TN1 — Richard Dennis and the Turtle Traders. ONLY the figures of queue/items/2ElrQnn2cZE/v1/numbers.md may appear on screen.
// SRC = the source video's (Trading Notes) claims and chart labels: always tagged "SOURCE SAYS" / "THE LEGEND SAYS". DESK = exact arithmetic by us ("DESK CALCULATION"). We ran NO trades.
export const SRC = {
  stake: 1600, legendEnd: 350_000_000, legendYears: 9, age: 22,
  turtles: { men: 21, women: 2, total: 23, jobs: ["Clerks", "Musicians", "Chess players"], profit5y: 175_000_000, years: 5, other: ["over $100 million", "over $150 million in 4 years"] },
  principles: ["Risk a fixed % per trade", "Cut losses quickly", "Let profits run", "Trade trends, not predictions"],
  riskCapPct: 2,
  nineOne: { trades: 9, stopPct: 1, lossSum: -9, winPct: 25 },
  periods: { band: 20, atr: 20, trend: 200, higherTf: 55 },
  chart: { tf: "1-hour", atr: 647.2, atrX2: 1294.4, close: 92062.7, stop: 90768.3, loss1: -1, loss2: -1, lossSum: -2, win: 6, net: 4 },
  winTable: { winRates: [20, 30, 40, 50, 60], rr: ["1:1", "1:2", "1:3", "1:4", "1:5"] },
} as const;
export const DESK = {
  multiple: 218_750, perYear: 3.92, perYearPct: 292, years: 9,
  nineOneSum: 16, nineOneCompound: 14.2,
  breakEven: [{ rr: "1:1", pct: 50 }, { rr: "1:2", pct: 33.3 }, { rr: "1:3", pct: 25 }, { rr: "1:4", pct: 20 }, { rr: "1:5", pct: 16.7 }],
  tenLosses: [{ risk: 2, left: 81.7 }, { risk: 5, left: 59.9 }, { risk: 10, left: 34.9 }],
  nineStreak30: 4.0,
  example: { account: 100_000, r1: 1000, u1: 0.77, r2: 2000, u2: 1.55, stopDist: 1294.4 },
  published: { nPctEquity: 1, stopN: 2, unitRiskPct: 2 },
  perYearAvg175: 35_000_000,
} as const;
export const WEB = { // [W] documented, context.md
  fiaHall: 2009, nickname: "Prince of the Pit", classes: ["Dec 1983", "Dec 1984"], trainingWeeks: 2, faithRules: 2003,
  sys: { s1Entry: 20, s1Exit: 10, s2Entry: 55, s2Exit: 20, maxUnits: 4, addEveryN: 0.5, nDays: 20 },
  stakeClaims: ["$1,600", "$400", "several thousand dollars"], endClaims: ["$350 million", "$200 million"],
  timeFunds: { lost: 50_000_000, year: 1988 },
} as const;
export const RUNGS = ["Can it be taught?", "Nine losses", "The stop", "The size", "The filter"] as const;
/** NEVER print or draw: */
export const DONT_PRINT = [
  "876.5 and 92,311.8 (unexplained labels of the source's second trade)",
  "any % per year or total result for the Turtles other than the spoken ones; '80% a year'; 1,000 applicants; account sizes; the Black Monday $10 million",
  "any $350M or $175M as a clean/verified counter: ALWAYS with a 'THE LEGEND SAYS' / 'SOURCE SAYS' tag; the stake range ($1,600 / $400 / several thousand) only as a 'sources disagree' fan",
  "any DESK number (218,750x, 3.9x, 16%, 14.2%, break-evens, 81.7/59.9/34.9, 4%, $1,000/0.77/1.55) without the 'DESK CALCULATION' pill; the $100,000 account without an 'EXAMPLE' pill",
  "any invented price series: the source's chart is redrawn as a SCHEMATIC with only the labelled levels (20-high, entry close 92,062.7, stop 90,768.3, 647.2 ATR, 1,294.4); no unlabeled candles with fake data presented as the market -> neutral generic candles allowed ONLY as dim decoration labelled 'schematic'",
  "coral/loss styling in acts 01 and 02; the referral code; 'done for you'; promised returns; Hyperliquid (omitted); claims that we ran or backtested anything",
] as const;
