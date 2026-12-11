// DAYTRADE v1 — every exact number from the source video (8wJQrfn_otM: queue/items/8wJQrfn_otM/numbers.md = transcript + description + frames). Read-only.
// External facts (02 montage, 06 Thiel, 08 French, 10 Bailey / McLean–Pontiff) are in EXT with their source ([W url] in queue/items/8wJQrfn_otM/v1/context.md).
// NO INVENTED DATA. NOT sourced series (never redraw as curves/bars/heatmaps): any equity curve, the yearly bars (sizes are frame-approximate), the 2x/4x slippage values,
// the filter bars (box size, gap size), the Monday bars, the month-by-year heatmap, the drawdown (underwater) curve, the v2 total profit. Show only the labelled values below.
// Conflict resolved once here: share of profit from buying = 89% (audio; consistent with the frame's buy/sell bars), NOT the donut's 71%. Never draw a donut with 71.
// "Right 48%" = 100 − 52 (arithmetic on the sourced 52% wrong). 945,605 − 848,780 = 96,825 (exact hand-off, the total profit).
export const MINUS = "−";
export const SRC = {
  arena: { strategies: 9, settings: 1000, trades: 3.58 /* M */, markets: 10, tickers: ["NQ", "ES", "YM", "RTY", "ZN", "ZB", "CL", "GC", "6E", "6J"], bars: 6613323 /* "6.6 million" */,
    from: 2020, to: 2026, commission: 5 /* $ per trade */, slipIn: 1, slipOut: 1 /* tick */, chosen: "2020–2023", judged: "2024–2026", backtests: 1200, seconds: 14, bothPeriods: 45 /* of 1,000 settings made money in both periods */ },
  // the graveyard (other strategies)
  grave: {
    ema: { trades: 1 /* "about a million" */, edge: 0.5 /* $ per trade */, costs: 26 /* $ per trade */ },
    rsi: { right: 60 /* %, still lost */ },
    ict: { make: 5, broker: 25 /* $ per trade, approx ("about") */ },
    names: ["EMA crossover", "RSI reversal", "ICT Silver Bullet", "VWAP fade", "VWAP trend", "Gap fill", "Bollinger bands", "Power hour", "Opening range breakout"],
    power: { past: 122990 /* in-sample, Nasdaq */, future: -42390 /* out-of-sample */ },
  },
  // the survivor: 30-min opening range breakout on Nasdaq-100 futures (one NQ contract)
  orb: { open: "9:30", boxEnd: "10:00", close: "4:00 PM", total: 96825 /* 2020–2026 incl. unseen years */, unseen: 34675 /* 2024–2026 profit, original */,
    yearsUp: [2021, 2022, 2023, 2024, 2025], years: [2020, 2021, 2022, 2023, 2024, 2025, 2026] /* 2020 and 2026 not profitable; sizes unknown → neutral */,
    settingsUnseen: "2 of 3" /* of its settings profitable on unseen data */, slipX: 4 /* 4x slippage: still positive (values approx → not shown) */,
    apr9: 34240 /* April 9, 2025, one day, one contract */ },
  // the autopsy
  autopsy: { wrong: 52, right: 48, normalShare: "2 in 3", normal: -848780, trendShare: "1 in 3", trend: 945605, top10x: 9 /* best 10% of trades = 9x the total profit */,
    avgWin: 2208, avgLoss: 1891, years: 6 },
  // the fan club
  side: { fromBuys: 89 /* % of profit */, shortsUnseen: -3095 },
  // version 2 (buys only + skip Mondays; only what was known by end-2023)
  v2: { unseenFrom: 34675, unseenTo: 39415, ddFrom: -93465, ddTo: -38260, y2026orig: -59555, y2026v2: -13055 },
  // the human test
  human: { v2LosingMonths: "4 of 10" /* "more than 4 months out of 10" */, monthsInRow: 7, daysInRow: 9, hole: -93465 /* since June 2026, deepest ever */ },
  // size (micro = 1/10)
  size: { nqDD: -93465, microDD: -9410, microV2DD: -3840, frac: "1/10" },
  // doubt
  doubt: { goldBase: 16255, goldPlus1: -15325, weekdays: 5 },
};
// External facts — fill only from context.md items marked Verified.
export const EXT = {} as Record<string, unknown>;
export const ROUNDS = ["The arena", "The rectangle", "The autopsy", "Version two", "The human test"];
export const PROMISES = ["The exact rules", "The $34,240 day", "Two tweaks", "Plug and play"];
