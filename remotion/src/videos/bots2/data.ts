// BOTS v2 — "the blueprint". Version two was NOT run: there is no v2 result anywhere in this file or on screen.
// SRC = version-one results (re-exported unchanged from ../bots/data.ts; source: queue/items/Fluh6dX61qc/numbers.md).
// EXT = numbers from published studies, each re-opened at its URL on 2026-12-05 (queue/items/Fluh6dX61qc/v2/context.md, IDs E*).
//       Every EXT number on screen carries its study (authors, year) and its context (market, horizon, sample) on a thin-line card.
// DONT_PRINT = things that must NEVER be drawn as numbers, curves, bars or counters (derived or expected v2 results).
export { SRC } from "../bots/data";

export const EXT = {
  pbo:   { id: "E1",  who: "Bailey · Borwein · López de Prado · Zhu", what: "Probability of Backtest Overfitting", isPos: "all in-sample Sharpe > 0", oosNegPct: 53, ctx: "random-walk example · simulated" },
  hlz:   { id: "E3",  who: "Harvey · Liu · Zhu", tMin: 3.0, ctx: "new stock factors" },
  white: { id: "E4",  who: "Halbert White", what: "Reality Check", year: 2000, ctx: "Econometrica" },
  mapel: { id: "E5",  who: "Mouret · Clune", what: "MAP-Elites", year: 2015, quote: "qualitatively different solutions", ctx: "robots · not markets" },
  novel: { id: "E27", who: "Lehman · Stanley", year: 2011, what: "novelty search", ctx: "mazes · biped walking" },
  mp:    { id: "E6",  who: "McLean · Pontiff", year: 2016, predictors: 97, oosPct: -26, pubPct: -58, ctx: "US stocks" },
  nwu:   { id: "E7",  who: "Neely · Weller · Ulrich", year: 2009, real: "1970s–80s", gone: "early 1990s", ctx: "FX rules" },
  nmv:   { id: "E9",  who: "Novy-Marx · Velikov", year: 2016, turnPct: 50, ctx: "US stock anomalies · monthly turnover" },
  nwi:   { id: "E25", who: "Neely · Weller", what: "intraday FX · genetic program", ctx: "realistic costs + trading hours" },
  mop:   { id: "E11", who: "Moskowitz · Ooi · Pedersen", year: 2012, instruments: 58, sharpe: "> 1", ctx: "monthly · diversified" },
  hop:   { id: "E12", who: "Hurst · Ooi · Pedersen", year: 2017, firm: "AQR", markets: 67, years: 137, from: 1880, to: 2016, sharpe: 0.4, ctx: "monthly · per market · before costs" },
  lt:    { id: "E14", who: "Liu · Tsyvinski", coins: ["Bitcoin", "Ripple", "Ethereum"], ctx: "daily / weekly" },
  hlwz:  { id: "E13", who: "Huang · Li · Wang · Zhou", year: 2020, quote: "evidence on TSM is weak", ctx: "asset by asset" },
  carry: { id: "E15", who: "Koijen · Moskowitz · Pedersen · Vrugt", what: "Carry", sharpeEach: 0.8, sharpeDiv: 1.2, ctx: "monthly · worst in global recessions" },
  cot:   { id: "E16", who: "CFTC", what: "Commitments of Traders", since: "Jan 15, 1986", data: "Tue", released: "Fri", ctx: "weekly" },
  ghr:   { id: "E17", who: "Gorton · Hayashi · Rouwenhorst", futures: 31, from: 1969, to: 2006, ctx: "hedging pressure rejected" },
  vrp:   { id: "E18", who: "Bollerslev · Zhou", minPct: 15, from: 1990, to: 2005, ctx: "quarterly · in-sample" },
  fomc:  { id: "E21", who: "Federal Reserve", meetings: 8 },
  lm:    { id: "E19", who: "Lucca · Moench", firm: "New York Fed", since: 1994, bp: 49, hours: 24, sharePct: 80, ctx: "S&P 500 · 1994–2011" },
  kwg:   { id: "E20", who: "Kurov · Wolfe · Gilbert", to: 2019, goneAfter: 2015 },
  cks:   { id: "E22", who: "Cont · Kukanov · Stoikov", stocks: 50, ctx: "same moment · not a forecast" },
  bin:   { id: "E28", who: "Binance public data", field: "taker-buy volume" },
  rsz:   { id: "E23", who: "Rapach · Strauss · Zhou", year: 2010, ctx: "stock-return forecasts" },
  dgu:   { id: "E24", who: "DeMiguel · Garlappi · Uppal", year: 2009, models: 14, datasets: 7, ctx: "vs 1/N" },
  ahm:   { id: "E8",  who: "Arnott · Harvey · Markowitz", quote: "the only true out of sample is the live trading experience" },
} as const;

/** The blueprint's 8 upgrades (design labels, not results). */
export const UPGRADES = ["A referee", "A wider gene pool", "More history", "A fitness that pays its bills", "More markets", "New senses", "A team, not a king", "A frozen calendar"] as const;
/** The six new senses / data families named in the video (labels only). */
export const SENSES = ["Carry", "Positioning", "Volatility", "Fed calendar", "Order flow", "Crypto"] as const;

/** NEVER print, draw or animate any of these: v2 was not run. Only schematic geometry (grids, niches, timelines, pipelines, empty dashed slots) for v2. */
export const DONT_PRINT = [
  "any v2 profit, Sharpe, win rate, equity curve, bar or counter",
  "any 'expected' / 'projected' / 'simulated' improvement from an upgrade",
  "a v2 market count, window length, threshold or trial count (none were fixed)",
  "differences computed from SRC that were not stated in the source (e.g. avg − twin)",
  "a study's number presented as if it were v2's (58 instruments is Moskowitz's universe, not v2's)",
] as const;
