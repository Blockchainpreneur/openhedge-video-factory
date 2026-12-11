// Shared data for the GPT video. Real numbers come from the user's source video; series marked "illustrative" are shapes only.
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
// NQ 2026-03-10, first 8 minutes (source video) + illustrative continuation to 390 minutes
export const REAL = [222, 68, 15, -253, 84, -113, 52, -27];
export const REAL_WORDS = ["w60", "w59", "w44", "w0", "w60", "w0", "w58", "w8"];
export const N_DAY = 390;
export const TICKS: number[] = (() => { const r = rng(4242); let vol = 60; const out = [...REAL];
  for (let i = 8; i < N_DAY; i++) { vol = 0.9 * vol + 0.1 * (30 + r() * 110) + (r() < 0.03 ? 90 : 0); out.push(Math.round((r() + r() + r() - 1.5) * vol * 1.3 + 4)); } return out; })();
export const wordOf = (k: number) => { const P: [number, number][] = [[-113, 0], [-27, 8], [15, 44], [52, 58], [68, 59], [84, 60], [250, 60], [420, 63]];
  if (k <= P[0][0]) return 0; for (let i = 1; i < P.length; i++) if (k <= P[i][0]) return Math.round(lerp(P[i - 1][1], P[i][1], (k - P[i - 1][0]) / (P[i][0] - P[i - 1][0]))); return 63; };
// 2026 P&L paths (illustrative shape; endpoints from source: gross −979, net −53,122)
export const PNL = (() => { const r = rng(7); const n = 220; const g: number[] = []; let w = 0; for (let i = 0; i <= n; i++) { w = w * 0.96 + (r() - 0.5) * 520; g.push(w); }
  const fix = g[n] + 979; const gross = g.map((v, i) => v - fix * (i / n) - g[0] * (1 - i / n)); const net = gross.map((v, i) => v - 52143 * Math.pow(i / n, 1.04)); const k = (-53122 - gross[n]) / (net[n] - gross[n]);
  return { n, gross, net: gross.map((v, i) => v + (net[i] - v) * k) }; })();
export const MKTS = ["NQ", "ES", "YM", "RTY", "CL", "GC", "6E", "6J"];
export const MKTS10 = [...MKTS, "ZN", "ZB"];
// Source-video numbers (all exact)
export const SRC = {
  words: 6432660, vocab: 64, perDay: 390,
  sizes: [["Tiny", 133952, "< 2 min"], ["Small", 860992, "9 min"], ["Medium", 4874304, "24 min"], ["Large", 25490496, "61 min"]] as [string, number, string][],
  gpt3: 175e9,
  euroBits: [5.21, 3.71], euroPct: -29, // first (buggy) version: euro error bits/min, best simple rule vs first AI
  pctVsTick: [28.8, -0.3], // tiny AI vs best simple rule, euro 2025: percent words vs tick words
  tick100: 0.01, tick120: 0.0083, // 1 tick as % at price 100 / 120
  counting: 3.8647, tiny: 3.8644, // 2026 error, bits/min
  vsCounting: [0.0, 1.4, 1.6, 1.6], // % lower error than counting rule: tiny, small, medium, large
  bestPass: 6,
  corr: { NQ: -0.02, ES: -0.01, YM: -0.01, RTY: -0.01, CL: 0.01, GC: 0.0, "6E": 0.02, "6J": 0.04, ZN: 0.25, ZB: 0.22 } as Record<string, number>,
  volWins: 6, volLosses: 4, goldAI: 0.38, goldRule: 0.52,
  bounceAI: 0.249, bounceRule: 0.235, bondGrossTicks: 0.5, slipTicks: 2,
  trades: 17096, gross: -979, costs: 52143, net: -53122, large: -37791, commission: 1.22, perTradeCost: 3.05, perTradeEdge: -0.06,
  apr9: 11.8,
};
