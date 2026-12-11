// CONGRESS v1 — every exact number from the source video (aMEXxja3LwU: queue/items/aMEXxja3LwU/numbers.md = transcript + description + frames). Read-only.
// External montage facts (02_setup only) are in EXT with their source ([W url] in context.md).
// NO INVENTED DATA: the source's equity curves and histograms are NOT sourced series → draw endpoints/labelled values only, paths dashed neutral.
// Conflicts resolved once here: 238 politicians in the dataset vs "152 of 237" late filers (both sourced, kept as-is) · $2.5B spoken vs $2.6B frame → "≈$2.5B" ·
// persistence "minus 3-5" spoken vs −3.0% frame → −3.0 · cold open "31%" spoken vs 31.5%/yr on screen · NANC 22.6 spoken (frame 22.8) → 22.6 · frame-only "~" buy counts omitted.
export const MINUS = "−";
export const SRC = {
  // the cold open: Pelosi copied on the day each buy went public, as a portfolio, 2020 → (frame 31.5%/yr vs S&P 14.2%/yr)
  open: { pelosi: 31.5, sp: 14.2, trades: 33286, politicians: 238, dollars: 2.5 /* $B, "about" */ },
  // data & method
  data: { reports: 3878, scans: 616, parsed: 3262, since: 2020, deadline: 45, law: 2012, rangeLo: 1001, rangeHi: 15000, example: "NVDA · call options · Buy", exTrade: "2023-11-22", exPublic: "2023-12-21", exAmount: "$1M–$5M",
    horizons: ["1 month", "3 months", "6 months", "1 year"], luckRuns: 2000, unpriced: 14 /* % */ },
  // round 1 — the deadline
  late: { members: 152, of: 237, tradesLate: 14 /* % */, overYear: 872, recordYears: 5 /* "almost 5" */, fine: 200, small: 5000, big: 5000000 },
  // round 2 — do they beat the market (vs S&P 500, one year)
  market: { avg: 0.1, median: -5.5, random: -6.2, betterThan: 98 /* % of random runs; only 2% do as well */, copy: 11.7, sp: 14.2, dem: 12.1, rep: 10.1, indexFee: 3 /* bp */ },
  // round 3 — leaderboard (≥ 25 purchases; purchases vs S&P after one year)
  board: { minBuys: 25,
    top: [ { n: "Tim Moore", v: 19, slug: "tim-moore" }, { n: "Don Beyer", v: 18, slug: "don-beyer" }, { n: "Greg Gianforte", v: 18, slug: "greg-gianforte" }, { n: "Kathy Castor", v: 17, slug: "kathy-castor" } ],
    pelosi: { rank: 7, v: 11 }, mtg: { buys: 473 },
    bottom: [ { n: "Marie Newman", v: -25 }, { n: "April Delaney", v: -21 }, { n: "Austin Scott", v: -20 } ],
    persist: { rankedOn: "2020–2022", from: 2023, top: 7.0, rest: -3.0, luckLo: 13, luckHi: 18 } },
  // round 4 — the crashes
  crash: { covid: { weeks: 4, members: 44, trades: 589, sold: -27, sp: -24, bought: -18 /* frame */ },
    liberation: { when: "April 2025", trades: 508, soldBeat: 3.2, months: 3, sp: 21.9, sold: 25.1 /* frame: 3 months after */ },
    mtg: { buys: 40, up: 28 /* frame 27.7 */, sp: 20.7, ahead: 7, window: "Apr 2–9, 2025" } },
  // round 5 — the size
  size: { smallLo: 1000, smallHi: 15000, smallShare: 80, smallEdge: 0.1, bigMin: 250000, bigN: 180, bigEdge: 4.9, bigLuck: 3, afterEdge: 4.1, afterLuck: 8.6,
    who: [ { n: "Nancy Pelosi", big: 77, slug: "nancy-pelosi" }, { n: "Josh Gottheimer", big: 67, slug: "josh-gottheimer" } ] },
  // round 6 — Pelosi
  pelosi: { edge: 11.2 /* spoken "eleven" */, luck: 3, after: 7.8, afterLuck: 16, exNvda: 2.5, exNvdaLuck: 55, spouse: 148, trades: 158,
    copy: 31.5, nq: 20.5, mag7: 35.8, etf: 22.6, etfFrom: 2023, copySameWindow: 45.6, calls: 78 },
  // finale — copying after the delay (vs S&P 500, one year after the filing went public)
  verdict: [ { k: "everything", v: -0.5 }, { k: "small trades", v: 0 /* "roughly nothing" */ }, { k: "late filers", v: -2.1 }, { k: "big trades", v: 4.1 }, { k: "Pelosi", v: 7.8 } ],
  onTime: 0.7,
  // part 2 (queue item neyeNYXYVBk, its numbers.md): 4,212 deals from SEC filings, paper 2001 (Hillion & Vermaelen)
  part2: { deals: 4212, paperYear: 2001 },
} as const;
// 02_setup montage — external, verified (context.md). Filled after research; never more than what is written here.
export const EXT = {
  zio: { who: "Ziobrowski · Cheng · Boyd · Ziobrowski", year: 2004, journal: "Journal of Financial and Quantitative Analysis", title: "Abnormal Returns … of the U.S. Senate", bp: 85 /* basis points per month, purchase-mimicking portfolio */, period: "1993–1998" },
  stock: { name: "STOCK Act", date: "Apr 4, 2012", by: "signed by President Obama", days: 45 },
  bi: { outlet: "Business Insider", date: "Jan 3, 2023", members: 78, what: "broke its disclosure rules" },
  nanc: { ticker: "NANC", date: "Feb 7, 2023", what: "copies Democratic members' disclosed trades", twin: "KRUZ" },
  vote: { what: "House votes to ban members buying stocks", date: "Jul 22, 2026", yes: 232, no: 198, outlet: "AP" },
} as const;
export const ROUNDS = ["The deadline", "The market", "The leaderboard", "The crashes", "The size", "Pelosi"] as const;
export const PROMISES = ["Who beats the market", "The filing to read", "Pelosi's real edge", "Plug and play"] as const;
