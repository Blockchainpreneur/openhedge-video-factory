// HFT v1 — every exact number from the source video (mgnPaiba8_0: numbers.md = transcript + description + frames). Read-only.
// Step-chart shapes, lag-dot scatter positions between the quoted points, histogram shapes and curve wiggles are ILLUSTRATIVE: never label them with invented values.
// Values NOT in the source must be drawn neutral (dashed / empty / unlabelled) or omitted.
export const SRC = {
  // setup / data
  venues: ["Binance spot", "Binance perp", "OKX perp", "Bybit perp"],
  days: 32, window: "17 Sep – 18 Oct 2026", trades32: 190530063, // spoken "a hundred and ninety million"
  perVenue: { binancePerp: 36071605, binanceSpot: 26944149, okx: 79063156, bybit: 48451153 }, // 32 days (frame)
  usdPerDay: { binancePerp: "$11.38B", binanceSpot: "$1.39B", okx: "$5.88B", bybit: "$4.58B" }, total: "$23B", // per day; spoken "about $23 billion"
  extra: 300756402, extraWindow: "Jun – Aug 2026", // Binance perp + OKX, 1 Jun – 15 Aug; spoken "another 300 million"
  almost500: "almost 500 million", // NEVER print a bare "500,000,000": the sum is 491,286,465; the frame counter ended at 488,127,519
  // event + trade
  jumpBps: 3, jumpMs: 50, bp: "0.01%", bpDollar: "$1 per $10,000", perDay: 207, // "≈ 207 a day" (205 on 14 Oct)
  hold: "1 s", // close after 1 second
  // profit per trade vs delay (gross, bps) — the ONLY plotted points
  decay: [[0, 2.06], [5, 0.92], [10, 0.59], [50, 0.30], [200, 0.31], [500, 0.22]] as const,
  decayTicks: [0, 1, 2, 5, 10, 20, 50, 100, 200, 500], // ms axis ticks (frame); 1, 2, 20, 100 ms have NO value: no markers there
  halfGone5ms: "−55%", blink: [100, 400], // ms
  // laptop
  liveHours: 2, liveTrades: 356763, fastest: 92, typical: 133, jumps: 500, // ms; 500 = "about half a second, in the few jumps I caught"
  medianLive: { binancePerp: 133, okx: 127, bybit: 88 }, // ms (frame)
  fibre: "2/3 c", fraTokyoKm: 9333, fraTokyoMs: 46, tokyo: "Amazon, Tokyo",
  at500: 0.22, // bps (description); audio "between one and five tenths"
  // fees
  takerPct: "0.04–0.05%", takerBps: [4, 5], inOut: [8, 10], vip9Pct: "0.017%", vip9Need: "> $25B / month", vip9InOut: 3.4, okxTopPct: "0.015%", okxInOut: 3.0,
  // market makers (OKX BTC perp, 32 days)
  rebatePct: "0.005%", rebateBps: 0.5, flowPerDay: "$5.84B", makersLose: 315000, makersLoseBps: 0.54, // spoken "$5.8 billion", "$315,000 a day"
  pickFlow: "$89.5M", pickLoss: 16300, pickShare: 5, rest: 95, // 10 ms after a Binance jump
  // Bybit artefact
  bybitArchive: 40, bybitSooner: [30, 40], bybitOwn: 10, // ms
  // 4 August 2026
  hkTokyoKm: 2900, hkTokyoKmFrame: 2879, hkTokyoMs: 14, lagBefore: 19, lagUntil7: 20, lagAfter: [1, 2], // ms; spoken 2,900 km, on screen "2,879 km"
  switchFrom: "07:00 UTC", switchTo: "10:00 UTC", date: "4 Aug 2026",
  p10Before: 2.54, p10After: 0.60, // bps, a trader 10 ms behind Binance; "about 4× smaller"
  // finale cards
  cards: ["2 bps", "5 ms", "92–500 ms", "8–10 bps"],
  // part 2 (queue item n5W1iyacCNg numbers.md)
  p2: { from: 35, to: 98, mins: 50, oilClosedH: 41 },
} as const;
