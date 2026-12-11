// WH v1 — every exact number from the source video (maQFKw9G6Ek: numbers.md = transcript + description + frames). Read-only.
// Equity curves, dot fields and bar heights are ILLUSTRATIVE shapes: never label them with invented values.
// Conflicts resolved to the frame value (bps 0.39 / 0.46, 3.4 days). Omitted (small text, approx): liquidation ticket, leaderboard table rows, histogram peak.
export const SRC = {
  // leaderboard (profit history from May 2024)
  wallets: 47617, traded: 44381, historyFrom: "May 2024", medianVolumeM: 20,
  lostPct: 67.1, allTogetherM: -693, top1pct: { n: 443, sharePct: 74 },
  // the "insider" wallet 0xb317…83ae (owner NOT named; reports disagree)
  crashDate: "10 Oct 2025", tariffPct: 100, coindeskM: 192, // "CoinDesk reported ~$192M"
  peakM: 156, peakWhen: "mid-Jan 2026", ethLossM: -195, liquidatedB: 0.5, lastTrade: "31 Jan 2026", resultM: -128.9, maxLev: 40,
  wynnM: -23.4, // James Wynn, wallet "widely reported as his"
  // top 100 of H1 2026 (picked with data up to 1 Jul only)
  top100: { h1M: 810, minEachM: 2.8, afterM: -181, profitable: 36, medianK: -390, atZero: 28, from: "1 Jul", to: "late Oct" },
  // every quarter Q3 2024 → Q3 2026
  quarters: { times: 8, topPct: 44, avgPct: 29, nextQK: -763 },
  // copy test
  copy: { perWhale: 100000, feePct: 0.045, coins: ["BTC", "ETH", "HYPE", "ZEC", "SOL"], coinSharePct: 87, fillsKept: 10000, copyable: 24, split: [9, 29, 62], cutOffLostM: -170,
    totalM: 2.4, resultK: -496, avgPct: -20.7, wiped: 6, cap10K: -607, cap3K: -518, wiped3x: 5 },
  // speed
  delay: [{ m: 0, k: -496 }, { m: 1, k: -476 }, { m: 5, k: -483 }, { m: 30, k: -509 }],
  fills: 225227, whales: 91, bps1: 0.39, bps5: 0.46, feeBps: 4.5, days: 3.4,
  // #1 wallet (probably a professional firm; no firm named)
  best: { pnlM: 179.3, volumeB: 281 },
} as const;
