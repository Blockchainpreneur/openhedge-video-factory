// KNEW v1 — every exact number from the source video (n5W1iyacCNg: queue/items/n5W1iyacCNg/numbers.md = transcript + description + frames). Read-only.
// External montage facts (02_setup only) are in EXT with their source ([W url] in numbers.md).
// NO INVENTED DATA: odds paths between the sourced points, price paths, scatter layouts are UNKNOWN → draw them neutral (dashed / outline) or omit.
export const MINUS = "−";
export const SRC = {
  // the opening story: "US strikes Iran by March 1, 2026?" ($529M), Saturday in February 2026
  iran: { market: "US strikes Iran?", bet: 529, odds: [ { t: "1:10 am", v: 35 }, { t: "1:20 am", v: 79 }, { t: "2:00 am", v: 98.5 } ], closedHours: 41, oilJump: 8,
    sundayOpen: 72.86, mondayPm: 71.24 }, // spoken: 35 / 79 / 98 ; frame 98.5 at 2:00 am
  // datasets
  data: { fedMeetings: 20, fedFrom: "May 2024", fedTo: "Sep 2026", fedBet: 3.5 /* $B */, warMarkets: 154, election: "Nov 5, 2024",
    futures: ["Oil", "Gold", "Nasdaq", "10-yr Treasury", "Euro", "Yen"], snapshot: "10 min", snapshotBig: "1 min" },
  // round 1 — the Fed
  fed: { right: 20, of: 20, sep26: { weekBefore: 53.5, dayBefore: 87.5 }, jan26: { bet: 659 /* $M */, result: "no change", dayBefore: 99.5 },
    sep24: { cut: "half point", flipPct: 56, flipWhen: "5 min before" },
    windows: 86400, days: 30, leadLag: [ { lag: "−30 min", r: 0 }, { lag: "−20 min", r: 0.01 }, { lag: "−10 min", r: 0.04 }, { lag: "same 10 min", r: 0.06 }, { lag: "+10 min", r: 0 }, { lag: "+20 min", r: 0 }, { lag: "+30 min", r: 0 } ],
    // trading the odds jumps in 10-yr Treasury futures (frame values), 48 trades each
    trade: [ { hold: "10 min", pnl: -1443 }, { hold: "30 min", pnl: -1552 }, { hold: "1 hour", pnl: -615 } ], trades: 48, bestWin: 48, jobs: "Jul 3, 2025 · 8:30 am" },
  // round 2 — election night 2024
  election: { bet: 1.5 /* $B */, six: 61, morning: 100 /* "almost 100" */, ten: 83, nqAt10: 1.1, nqMidnight: 1.2, leadMin: [10, 30] },
  // round 3 — war
  war: { markets: 154, jump: 10, within: "10 min", events: 200 /* "about 200" */, before: 52, during: 61, after: 50,
    june23: { date: "June 23, 2025", oilDown: 8.6 /* frame: −8.6% from the high; spoken "almost nine" */, ceaseLo: 8, ceaseHi: 30, at: "6:10 pm", odds: 81, earlierHours: 6 } },
  // round 4 — the trade that almost worked (oil, jumps ≥ 20 pts, enter 1 min later, hold 30 min)
  almost: { minJump: 20, trades: 59, pnl: 8875, luckRuns: 300, luckPct: 1, apr17: { date: "April 17, 2026", pnl: 6885, from: 35, to: 70, oilFell: 7 /* $ in half an hour */ },
    waterfall: [ { k: "all 59", v: 8875 }, { k: "without best", v: 1990 }, { k: "without best 3", v: -2780 }, { k: "hold 1 hour", v: -940 }, { k: "hold 4 hours", v: -11335 } ] },
  // round 5 — weekends
  weekend: { weekends: 86, top: 18, sameWay: 16, closedHours: 41 },
  // part 2 (queue item rp3Jz_8EdXw, its numbers.md)
  part2: { posts: 12045, markets: 10 },
} as const;
// 02_setup montage — external, verified (context.md). Never more than what is written here.
export const EXT = {
  hayek: { who: "Friedrich Hayek", year: 1945, title: "The Use of Knowledge in Society", quote: "a mechanism for communicating information" },
  sw: { who: "Snowberg · Wolfers · Zitzewitz", year: 2007, journal: "Quarterly Journal of Economics", night: "Election night 2004", sp: 1.6 },
  fed: { who: "Diercks · Katz · Wright", year: 2026, venue: "Federal Reserve working paper", title: "Kalshi and the Rise of Macro Markets", claim: "perfect record · day before FOMC" },
  mo: { who: "Mitts · Ofir", date: "Mar 25, 2026", venue: "Harvard Law School Forum", title: "From Iran to Taylor Swift", win: 69.9, profit: 143 /* $M, anomalous */ },
} as const;
export const ROUNDS = ["The Fed", "Election night", "War", "The trade", "Weekends"] as const;
export const PROMISES = ["Who moves first", "The almost-trade", "Where it wins", "Plug and play"] as const;
