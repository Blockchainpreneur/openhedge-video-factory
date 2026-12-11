// NEWS830 v1 — every exact number from the source video (LteukeidgbQ: queue/items/LteukeidgbQ/numbers.md = transcript + description + frames). Read-only.
// External montage facts (02_context only, + the 2015 paper callback in 12_drift) are in EXT, verified 2026-12-02 (queue/items/LteukeidgbQ/v1/context.md, [W url]).
// NO INVENTED DATA: the source's equity curves, minute price paths (except the labelled Oct-2022 points), scatter clouds, histograms and per-event values are NOT sourced
// series → draw only labelled values/endpoints; unknown paths dashed neutral or omitted. Frame-only values are approximate and marked (~).
export const MINUS = "−";
export const SRC = {
  // the cold open — Oct 13, 2022, 8:30 am ET, inflation (CPI) hot. Nasdaq-100 futures.
  oct22: { date: "Oct 13, 2022", time: "8:30 am", drop: 379 /* points in the first minute */, secs: 60, usd: 7585 /* 1 contract, 60 s */, low: "9:33 am", open: "9:30 am", rally: 596 /* points off the low */, closedAbove: true },
  // the calendar + data
  cal: { fed: 52, cpi: 80, jobs: 78, total: 210, from: "Jan 2020", to: "Sep 2026", volX: 10 /* 10y Treasury volume, first 5 min vs half hour before */, wrongDate: 1, holiday: 1,
    markets: ["Nasdaq", "S&P 500", "Dow", "Russell", "10y Treasury", "30y Treasury", "Oil", "Gold", "Euro", "Yen"], bar: "1 min", denied: "403" /* BLS blocks automated downloads (frame) */ },
  // Q1 — how much does news move?
  q1: { hours: 17, minutesShare: 0.04 /* % of all minutes */, varShare: 2.3 /* % of all Nasdaq variance since 2020 */, x: 50,
    dayFedJobs: 55 /* % larger daily move */, dayCpi: 10, dayMedian: { none: 0.79, cpi: 0.88, jobs: 1.22, fed: 1.26 } /* frame (~) */,
    years: [ { y: 2020, v: 0.16 }, { y: 2021, v: 0.43 }, { y: 2022, v: 1.78 }, { y: 2023, v: 0.35 }, { y: 2024, v: 0.42 }, { y: 2025, v: 0.41 }, { y: 2026, v: 0.27 } ] /* first 15 min after CPI, typical Nasdaq move %; 2020 & 2022 spoken, others frame (~) */,
    x11: 11, nowLo: 0.3, nowHi: 0.4 },
  // Q2 — which markets listen? (first 5 min, × own normal volatility at that time of day)
  q2: { cpiStocks: 2.5 /* Nasdaq & Russell, spoken; frame ~2.6 */, fedFx: 4.5 /* euro, yen, 10y; frame 4.5 / 4.6 / 4.5 */, fedFxFrame: { euro: 4.5, yen: 4.6, ten: 4.5 }, fedStocks: 2, fedGold: 3 /* "more than 3×", frame ~3.2 */, oil: [0.6, 0.7] /* frame ~, "about ordinary" */ },
  // Q3 — follow the headline (enter next minute's open in minute-1 direction, hold 15 min, 1 Nasdaq contract, 208 releases)
  q3: { minute1: 86 /* % of the 5-min move done in minute 1 */, bars: [86, 88, 91, 96, 100] /* frame (~), minutes 1–5 */, n: 208, hold: 15,
    slip: [ { pts: 1, v: -24765 }, { pts: 4, v: -49725 }, { pts: 8, v: -83005 } ] },
  // Q4 — does the first move call the day? (first 5 min vs the following hour, % same direction)
  q4: { match: [ { k: "Inflation", v: 47 }, { k: "Fed", v: 48 }, { k: "Jobs", v: 40 } ], coin: 50, corr: -0.3,
    fed: { statement: "2:00 pm", presser: "2:30 pm", n: 52, bigger: 73 /* % */, x: 2, opposite: 48 /* % frame; "nearly half" */, sizeStatement: 0.25, sizePresser: 0.48 /* frame (~) % */ } },
  // Q5 — news days vs other days (1,000 settings = 9 strategy types × 10 markets, earlier day-trading study)
  q5: { settings: 1000, types: 9, markets: 10, meanRev: { lo: 70, hi: 78, items: [ { k: "VWAP fade", v: 78 }, { k: "RSI reversal", v: 76 }, { k: "Bollinger fade", v: 70 } ] } /* frame (~) per item; spoken range 70–78 */,
    worse: [ { k: "Opening range breakout", v: 62 }, { k: "Gap fill", v: 70 } ] /* % of settings WORSE on news days */,
    orb: { newsDays: 200, news: -52270, other: 149095, total: 96825, skip: 149095, pct: 54, years: "6 of 7", luck: 1.8 /* % frame */ } },
  // Q6 — the jobs report fade (8:30 release, wait 5 min, fade those 5 min, hold to 9:30; 1 Nasdaq contract, 2 pts slippage/side + $5 commission)
  q6: { wait: 5, entry: "8:35", exit: "9:30", n: 75, pnl: 22795, years: "6 of 7", halves: 2, draws: 10000, randMedian: -7375, asGood: 2 /* in 10,000 */, checked: 3,
    exits: [15, 30] /* min: lose in every variant */, slip: [ { pts: 1, v: 25795 /* frame */ }, { pts: 2, v: 22795 }, { pts: 4, v: 16795 }, { pts: 8, v: 4795 } ],
    waits: [1, 3, 10, 15], holdAbout: 60 /* min */, cpiLuck: 6.5 /* % frame: inflation fade fails the luck test */, example: "Mar 5, 2021" },
  // bonus — for investors (daily Nasdaq returns)
  inv: { jobsDays: 74, jobsAvg: -0.25, otherFri: 0.06, luck: 1.7, negYears: [2020, 2022, 2025, 2026], posYears: [2021, 2023, 2024],
    years: [ { y: 2020, v: -0.37 }, { y: 2021, v: 0.42 }, { y: 2022, v: -0.03 }, { y: 2023, v: 0.43 }, { y: 2024, v: 0.23 }, { y: 2025, v: -1.0 }, { y: 2026, v: -0.98 } ] /* frame (~) */,
    fedAvg: 0.36, fedLuck: "1 in 8", drift: { luck: "1 in 10", lost: [2025, 2026] } },
  // caveats
  caveats: { evLo: 39, evHi: 208, extremeYear: 2022 },
  // part 2 (queue item 8wJQrfn_otM numbers.md): 9 strategies, 1,000 settings, 3.58 M trades; one survivor (ORB on the Nasdaq)
  part2: { strategies: 9, settings: 1000, trades: 3.58 /* million */ },
} as const;
// 02_context montage — external, verified 2026-12-02. Never more than what is written here.
export const EXT = {
  savor: { who: "Savor · Wilson", year: 2013, venue: "JFQA", title: "How Much Do Investors Care About Macroeconomic Risk?", ann: 11.4, other: 1.1 /* bp per day, 1958–2009 */, premium: 60 /* "over 60%" of the annual equity premium */ },
  lucca: { who: "Lucca · Moench", year: 2015, venue: "Journal of Finance", title: "The Pre-FOMC Announcement Drift", bp: 49, hours: 24, since: 1994 },
  abdv: { who: "Andersen · Bollerslev · Diebold · Vega", year: 2003, venue: "American Economic Review", title: "Micro Effects of Macro Announcements", finding: "bad news hits harder" },
  ap22: { outlet: "AP", date: "Oct 13, 2022", headline: "Biggest comeback in years", spLow: -2.4, spClose: 2.6, since: "March 2020" /* S&P 500, NOT the Nasdaq */ },
  presser: { outlet: "Bond Buyer", date: "Jun 13, 2018", what: "Press conference after every meeting", from: 2019 },
  shutdown: { outlet: "AP", date: "Nov 19, 2025", days: 43, what: "No full October jobs report" },
} as const;
export const QUESTIONS = ["How much does it move?", "Which markets listen?", "Follow the headline?", "Does minute 1 call the day?", "What to switch off?", "Bet against it"] as const;
export const PROMISES = ["17 hours", "What the Fed moves", "The one trade", "Plug and play"] as const;
