// OPT v1 — every exact number from the source video (3Fb-oVmyz1A: numbers.md = transcript + description + frames). Read-only.
// Payoff diagrams, decay curves, growth-line SHAPES, dot fields and tier chips are ILLUSTRATIVE geometry: never label them with invented values.
// If a value you want is not here or in the narration, draw it neutral (dashed / empty) or leave it out.
export const SRC = {
  spx: { since1989: 11.3, since2007: 11.0 },                 // %/yr, S&P 500 total return (dividends reinvested)
  cc: { otm2: 10.1, d30: 10.6, atm: 6.0 },                   // covered calls (CBOE BXY / BXMD since 1989; BXM since 2007), %/yr
  qyld: { yield12m: 12.7, perYear: 8.6, qqqPerYear: 19.0, end: 28876, qqqEnd: 93754, start: 10000, px0: 25.04, px1: 18.28, paidOut: 28.54, since: "Dec 2013" },
  xyld: { end: 29374, spyEnd: 61213 },                       // (cut from narration; available)
  covid: { spxFall: -34, spxRebound: 46, ccRebound: 23.5, putFall: -29, putRebound: 27, reboundMonths: 6 },
  csp: { otm2: 7.2, atm: 7.2 },                              // PUTY since 1989, PUT since 2007, %/yr
  pput: { perYear: 7.9, gfc: -41.5, gfcSpx: -55.3, otm: 5, years: 37 },   // spoken "fifty-five" for −55.3
  condor: { since1989: 5.4, since2007: 0.9, tbills: 1.6, fly: -2.2 },
  odte: { days: 1951, from: "Sep 2016", to: "Oct 2026", dataCost: 10.94, entry: "10:00", fee: 1, close: "4 pm",
    ex: { date: "13 Oct 2026", spx: 7808, shortK: 7775, longK: 7750, credit: 80, close: 7805, kept: 78 },
    putSpread: { win: 92.9, avgWin: 84, avgLoss: -1250, total: -19942, width: 25, delta: 10 },
    bad: { date: "16 Oct 2026", from: 7740, to: 7659, loss: -2412, goodDays: 30 },
    condor10: { win: 85.0, total: -37465 }, condor20: { win: 71.5, total: -67103 },
    shortStraddle: { win: 58.1, total: -64327 }, longStraddle: { total: -148227 },
    worst: { date: "9 Apr 2025", move: 9.5, loss: -30372 },
    stop: { mult: 2, total: -25261, losingYears: 11, years: 11, stopTime: "10:07", minutes: 7, credit: 0.80, stopAt: 1.60, midGreenYears: 8 } },
  fed: { n: 51, from: "Jan 2020", to: "Jul 2026", buy: "noon", ann: "2 pm", win: 37, total: -11729, priced: 35.8, moved: 33.7 },
  svxy: { day: "6 Feb 2018", drop: -83, backTo: "Aug 2012" },
  both: { seller: -64327, buyer: -148227, together: -212554, straddle: 23.18, move: 22.97, offPct: 1, edge: 0.2, bid: 22.66, mid: 23.18, ask: 23.71, half: 0.5 },
  part2: { winPct: 90, candles: "2.4 million" },             // queue item snZ89tkMFoA (the subscriber's 90% strategy)
} as const;
export const TIERS = ["Almost as good as doing nothing", "Costs you money slowly", "Worse than a savings account", "Loses money", "Can lose everything in a day"] as const;
