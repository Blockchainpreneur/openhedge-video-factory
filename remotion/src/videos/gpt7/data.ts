// v7 reuses the exact source numbers of the GPT video (../gpt2/data.ts: SRC, MKTS, MKTS10, TICKS, wordOf, PNL). Read-only.
export * from "../gpt2/data";
// v7-only numbers, all derived from SRC / transcript (exact):
export const V7 = {
  largeVsBest: 53122 - 37791, // 15,331: the giant (large) lost this much LESS than the main model in the 2026 trading test
  x190: 190, // large / tiny parameters (25,490,496 / 133,952 ≈ 190)
  gpt3Smaller: 7000, // ≈ 175e9 / 25.5e6 ("about seven thousand times smaller")
  chinchillaTokPerParam: 20, // DeepMind Chinchilla rule of thumb (public)
  chinchillaIdeal: 300000, // ≈ 6.4M / 20 ("around three hundred thousand")
  largeWants: 500e6, // ≈ 25.5M × 20 ("half a billion")
  dataShort: 80, // ≈ 510M / 6.43M ("about eighty times more")
  apr9Pct: 12, // transcript: "Nasdaq futures closed the day 12% higher" (SRC.apr9 = 11.8)
  mcleanPontiff: { predictors: 97, oos: -26, post: -58 },
  roll: 1984, mandelbrot: 1963, engleNobel: 2003,
};
