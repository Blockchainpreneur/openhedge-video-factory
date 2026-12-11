// BOTS v3 — "follow one, a hundred, or all". ONLY the figures of queue/items/Fluh6dX61qc/v3/numbers_v3.md may appear on screen.
// REAL = source experiment (another creator's; numbers.md). AQR = recomputed by us from AQR public spreadsheets (gross, proxies).
// EST = desk estimates (no bot was run): ALWAYS drawn as a band lo..hi with a mid tick, labelled ESTIMATE, never as a result bar.
export const REAL = {
  bots: 37_000_000, evolved: "2020–2025", frozen: "Dec 2025", unseen: "Jan–Sep 2026", unseenMonths: 9, nasdaqPct: 22,
  y2026: { avg: 5726, avgTwin: 93, ahead: 8, of: 9, top1000: 9435, top1000Twin: 1853, top100: 13302, top100Twin: 1573, random: -27714, run1Beat: 3100, run2Beat: 5600, repeats: 4, repeatBots: 10000 },
  champ: { bt2025: 38988, bt2025Twin: 1483, y2026: -3335, y2026Twin: 2093 },
  timing: { perMonth: 368, luck: "1 in 50", years: "2021–2025" },
} as const;
export const AQR = {
  carry: { before: 0.57, after: -0.11, spanBefore: "1926–2019", spanAfter: "2020 – Feb 2026" },
  tsm: { before: 1.12, after: 0.32, spanBefore: "1985–2019", spanAfter: "2020 – May 2026" },
  note: "gross of costs · proxies, not the bots' rules",
} as const;
/** Estimates: bands. mid is a tick, not a bar. */
export const EST = {
  forward: { lo: 0, hi: 3300, mid: 1900, unit: "$ / year, avg bot over its twin" },
  senses: { lo: 0, hi: 5, unit: "% more (six new data senses)" },
  lessTrading: { lo: 0, hi: 34, unit: "% more (fewer reopen-and-close trades), middle cost case", needs: "trade counts: not published" },
} as const;
export const SENSES = ["Carry", "Positioning", "Volatility", "Fed calendar", "Order flow", "Crypto"] as const;
export const RUNGS = ["The nine months", "The champion", "Luck?", "Fresh data", "What to expect"] as const;
/** NEVER print or draw: */
export const DONT_PRINT = [
  "any figure not in numbers_v3.md (no 10 futures / 136 conditions / half dies / 10% breed / $239 / -$128 / $6,557 / 88.1% / champion monthly numbers / the champion's rule)",
  "differences computed from the sheet (average minus twin, top100 minus top1000, annualised $368, etc.)",
  "any estimate as a single bar or as a 'result'; any estimate without the ESTIMATE label; 9-month and per-year figures on one axis",
  "the 0–34% band without its dashed look and the empty 'trade counts: not published' slot",
  "the champion in coral / negative styling before rung 2 (04_champion `live` cue)",
  "the referral code; 'done for you'; promised returns; any claim that the estimates or the experiment validate OpenHedge",
  "Hyperliquid +1,600% (omitted in this video)",
] as const;
