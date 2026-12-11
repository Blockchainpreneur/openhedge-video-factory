// BN v1 — every exact number from the source video (ozTGbOYXVhE, "You Found a Strategy That Works. I Have Bad News.": numbers.md = transcript + description + frames). Read-only.
// Price paths, histograms, dot clouds and curve shapes are ILLUSTRATIVE: never label them with invented values.
// Yearly returns other than 2022, S&P/gold trade counts and histogram P&L marks were small/approximate on the source frames: NOT used.
export const SRC = {
  // legend (hedged: "depends who tells it", "reportedly", no primary source found)
  dennis: { borrowed: 1600, seat: 1200, left: 400, claim200M: 200_000_000, claim350M: 350_000_000, bet: 1983, partner: "William Eckhart", turtles: 23, men: 21, women: 2, trainWeeks: 2, turtles175M: 175_000_000, years: 5 },
  dennisLater: { lost: 50_000_000, lostYears: "1987–88", settle: 2_500_000, settleYear: 1990, closed: 2000 },
  // rules (Revelio Trading's long-only Turtle adaptation)
  rules: { breakoutDays: 20, stopATR: 2, atrDays: 20, trailDays: 10, riskPct: 2, day: "5 pm → 5 pm NY" },
  revelio: { from: 100_000, to: 1_332_967, cagr: 27.3, markets: ["S&P 500", "Nasdaq", "Gold", "Silver", "Bitcoin"], from2015: 2015, swapFees: "≈ $500,000", swapYears: 11, btcTrades: 66, pf: 1.88 },
  // data + costs
  data: { futFrom: "Jan 2020", futTo: "Oct 2026", btcFrom: 2017, futMarkets: ["Nasdaq", "S&P 500", "Russell", "Dow", "10y", "30y", "Oil", "Gold", "Euro", "Yen"], commission: 4.5, slipTicks: 1, unchecked: [2015, 2019] as const },
  // Test 1 — real?
  nq: { trades: 47, win: 55.3, pf: 1.88 }, spPF: 2.68, goldPF: 1.32, btc: { trades: 67, his: 66 },
  acct: { from: 100_000, to: 684_862, cagr: 33.5, dd: 27.7, y2022: -16.6 },
  // Test 2 — doing nothing (one contract from Jan 2020)
  hold: { nqHold: 510_924, nqStrat: 213_617, goldHold: 334_927, goldStrat: 53_403, inMarketPct: 51, lev: 1.13, bhCagr: 32.8, bhDD: 42.7 },
  // Test 3 — luck (random twins: same market, long, same hold, same costs, random entry)
  twins: { runs: 2000, need: 5, pct: { Nasdaq: 61, "S&P": 49, Russell: 51, Dow: 73, "10y": 51, "30y": 26, Oil: 25, Gold: 84, Euro: 58, Yen: 56 } as Record<string, number>, beat: 0, of: 10 },
  portfolios: { n: 300, median: 24.2, strat: 33.5, adds: 9.3, better: 9.7 },
  btcTwins: 4.8, markets: 11, luckMarkets: 0.55,
  // the engine (short side)
  short: { nqLong: 213_617, nqShort: -215_130, b30Long: -7_959, b30Short: 48_281, b10Long: -9_300, b10Short: 13_164 },
  tsmom: { authors: "Moskowitz, Ooi & Pedersen", journal: "Journal of Financial Economics", year: 2012, markets: 58 },
  // Test 4 — day mode (flat 4:30 pm → 6:00 pm NY)
  day: { flatFrom: "4:30", flatTo: "6:00", flatMin: 90, holdHours: 22.5, worseOn: 10, cagr: 16.1, dd: 50, btcFills: 1358, btcFillsClassic: 67, goldWin: 48.5, btcWin: 21.2, breakEven: 17 },
  // prop firm (Topstep 50K challenge, 1 micro each S&P, Nasdaq, gold)
  prop: { closeCT: "3:10 pm", closeNY: "4:10 pm", lateMin: 20, target: 3000, trailDD: 2000, pass: 40, fail: 59 },
  // Test 5 — one-hour candles (20 hours instead of 20 days)
  hour: { spTrades: 1183, sp: 13_970, spRnd: 77.8, btcTrades: 1470, btc: -12_758, btcRnd: 15.7, nqTrades: 1155, nq: 291_271, nqRnd: 21, goldTrades: 1025, gold: 341_626, goldRnd: 0.4, gold2526: 268_725, gold2024: 69_396, goldSharePct: 79, goldEarlyRnd: 20 },
} as const;
