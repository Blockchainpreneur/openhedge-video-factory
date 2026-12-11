// TN3 v1 — "a table that learns to trade". ONLY the figures of queue/items/1Ti0FoFmFg4/v1/numbers.md may appear on screen.
// SRC = Ignacio Ayago's experiment as told in his video ("his number, not mine") + results read from FRAMES of his video (never spoken there) + web-verified dates.
// There are NO estimates in this video. Q values: ONLY the state-42 row carries numbers; every other cell is drawn neutral (outline / shimmer, no brightness-as-value).
export const SRC = {
  table: { rows: 100, cols: 4, cells: 400, actions: ["HOLD", "BUY", "SELL", "CLOSE"] as const },
  state42: { hold: 0.12, buy: 0.82, sell: 0.05, sellBad: -0.18, close: 0.08 }, // his illustrative example (frames 7:32-7:44)
  encode: { max: 99, example: 37 }, // trend + volatility + momentum -> one number 0..99 ("state 37"); formula NOT shown
  regimes: ["Uptrend · calm", "Uptrend · normal", "Uptrend · volatile", "Downtrend · calm", "Downtrend · normal", "Downtrend · volatile", "Range · quiet", "Range · volatile", "Chaos · no direction", "Transition"] as const,
  sensors: { ma: "moving averages", adx: { period: 14, lateral: 20, strong: 25 }, atr: { period: 14 }, rsi: { period: 14, oversold: 30, overbought: 70 }, bb: { period: 20, dev: 2 } },
  reward: { rrBonusAbove: 1.5, bonusMult: 1.25, dogDollars: 5000, dogMinutes: 5 }, // dog = his analogy, not data
  atrNews: { lo: 2, hi: 5, example: 4.7, ex: "XAUUSD H1 · 28–29 Jul 2026" },
  alarms: { drawdownLine: 20 }, // % — on his slide; 3 alarms: drawdown, win rate, profit factor (no other thresholds shown)
  epsilon: { example: 0.2, explore: 2, exploit: 8, of: 10 }, // hypothetical
  classic: { lot: 0.1, sl: 500, tp: 1000, maxOrders: 5 },
  test: { pair: "EURUSD", tf: "H1", bars: 11566, from: "1 Jan 2025", to: "16 Nov 2026", deposit: 10000, spread: 0, commission: 0, slippage: 0 },
  res: { // read from frames (33:30-34:04 result card, 31:40 slide); NEVER spoken in the source
    classic: { pct: -6.27, net: -627.04, pf: 0.78, dd: 9.13, sharpe: -1.9 },
    agent: { pct: 8.91, net: 890.63, pf: 1.56, dd: 6.57, sharpe: 3.31, sharpeFlag: "suspicious" },
  },
  creator: { name: "Ignacio Ayago", years: 15, channel: "Trading con Bots" },
  hist: [
    { y: 1989, who: "Chris Watkins", what: "Q-learning · Cambridge PhD thesis" },
    { y: 1992, who: "Watkins & Dayan", what: "Q-learning · Machine Learning 8 · convergence proof" },
    { y: 2016, who: "DeepMind AlphaGo", what: "beats Lee Sedol 4–1 · Seoul, March 2016" },
  ],
} as const;
export const BLOCKS = ["Manual limits", "The table", "The techniques", "The test"] as const;
/** NEVER print or draw: */
export const DONT_PRINT = [
  "any Q value other than the state-42 row (0.12 / 0.82 / 0.05 → −0.18 / 0.08); no brightness-as-value heatmaps, no invented equity curves, no values on epsilon bars",
  "formulas for state encoding or reward (not shown by the source); the Q update formula (spoken in words only)",
  "'world champion' for Lee Sedol; photos of real people (use thin-line cards); any claim that we ran/backtested the bot",
  "his −$8.25/trade slide; the gold +6.41/−1.87 and +2.93/−1.88 slides; the 93.6% win rate; the download/licence(180 days)/Skool/Techain promos",
  "referral code; 'done for you'; promised returns; Hyperliquid +1,600% (omitted); annualised/compounded results",
] as const;
