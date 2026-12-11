// WIN90 v1 — every exact number from the source video (snZ89tkMFoA: queue/items/snZ89tkMFoA/numbers.md = transcript + description + frames). Read-only.
// External facts (montage, Renaissance) are in EXT with their source ([W url] in queue/items/snZ89tkMFoA/v1/context.md).
// NO INVENTED DATA. NOT sourced series (never redraw as curves/bars): the equity curve, the 82 monthly win-rate bars/lines, the rolling 300-trade line,
// the optimistic-vs-honest monthly lines. Show only the labelled values below. Yearly loss bars: frame reads are approximate ("~") → only the 7 year slots,
// each a coral bar of UNKNOWN length = dashed neutral outline, with 2026 marked "worst so far" (spoken). No per-year number on screen.
// Conflicts resolved once here: his September "what the candles can prove" = 79.6 (frame), not the audio's "about 81" · optimistic Sept = 94.8 (frame), not "95 and up".
// The commenter is "a viewer" — never show or say his handle.
export const MINUS = "−";
export const SRC = {
  // the comment (his claim)
  claim: { win: 90, lo: 89, hi: 91, trades: 300 /* "over 300" */, streak: 5, tp: 5, sl: 25, be: 83, tf: "1-minute", pivotBars: 10, market: "USTEC / Nasdaq" },
  // round 1 — the math (micro Nasdaq: $2/pt → 5 pts = $10, 25 pts = $50)
  math: { win$: 10, lose$: 50, be: 83.3, need: "5 of 6", at90: 2.0 /* +pts per trade */, perDay: 46, at81: -0.6 /* pts per trade at 81.3% — NOT shown in 03 (spoils 04) */ },
  // round 2 — the test
  data: { market: "Nasdaq-100 futures (NQ)", bars: "1-minute", from: "Jan 2020", to: "Oct 5, 2026", candles: 2.4 /* M; frame 2,387,332 */, candlesExact: 2387332, delay: 10 /* min: pivot tradable after its 10 right candles close */ },
  test: { trades: 97169, win: 81.3, be: 83.3, gross: -120010, costs: -129587, total: -249597, years: [2020, 2021, 2022, 2023, 2024, 2025, 2026], worst: 2026 },
  // round 3 — the coin (random minute, random direction, same 5/25 bracket)
  coin: { trades: 200000, random: 83.0, pivots: 81.3, be: 83.3, ratio: 5 /* target 5× closer */, odds: "5 of 6" },
  brackets: [
    { tp: 10, sl: 50, pivots: 82.8, random: 83.2, be: 83.3 },
    { tp: 2, sl: 10, pivots: 73.3, random: 79.6, be: 83.3 },
    { tp: 5, sl: 5, pivots: 43.6, random: 47.2, be: 50.0 },
    { tp: 25, sl: 5, pivots: 16.3, random: 16.8, be: 16.7 },
  ],
  // round 4 — last month
  month: { months: 82, at89: 0, best: 86, bestWhen: "Oct 2023", sepTrades: 1429, sepWin: 79.6, rthTrades: 425, rthWin: 76.7, windowsAt89: 0.3 /* % of 300-trade windows */, hotYears: [2020, 2021, 2023, 2024],
    streakSep: 4, streakMax: 9, streaks5plus: 36, streakHist: [[3, 662], [4, 93], [5, 24], [6, 8], [7, 1], [8, 2], [9, 1]] as [number, number][],
    nineLoss$: 450 /* 9 × $50 */, winsToZero: 45 /* 450 / $10 */ },
  // round 5 — the candle (optimistic fills: target inside the entry candle = win)
  candle: { optWin: 92.5, optMonths: 78, of: 82, optSep: 94.8, optSepRth: 97.7, honestSep: 79.6, inside: 65.7 /* % of optimistic wins inside the entry candle */, provable: 81.5 },
  // the 4 checks (finale)
  checks: ["Compute the break-even", "Beat a coin", "Distrust one-candle wins", "Check the 10th trade"],
};
// External (context.md, [W url]). Renaissance: Robert Mercer quoted in Zuckerman, "The Man Who Solved the Market" (2019) — right ~50.75% of the time.
export const EXT = {
  ren: { right: 50.75, book: "The Man Who Solved the Market", author: "Gregory Zuckerman", year: 2019 },
};
export const ROUNDS = ["The math", "The test", "The coin", "Last month", "The candle"];
export const PROMISES = ["His win rate, every candle", "What a coin does", "Where 90% comes from", "Plug and play"];
