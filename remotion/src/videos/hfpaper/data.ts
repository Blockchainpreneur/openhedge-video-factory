// HFPAPER v1 — every exact number from the source video (neyeNYXYVBk "I Found a Paper Exposing How Hedge Funds Make Millions", Unbiased Trading:
// queue/items/neyeNYXYVBk/numbers.md = transcript [T] + description [D] + frames [F]). Read-only. Orchestrator-owned.
// External montage facts (02_context only) are in EXT, verified 2026-12-03 (queue/items/neyeNYXYVBk/v1/context.md, [W url]).
// NO INVENTED DATA: the source has NO sourced series for the equity curve, the average 20-day path, the hold-length bars, the stock sparkline grid or the
// HCTI candles → draw only the labelled endpoints below; any connecting path is a DASHED NEUTRAL line with no intermediate values; hold bars are ORDINAL
// (equal-width slots + an arrow "more"), never heights that imply values. DO NOT PRINT the values in DONT_PRINT.
export const MINUS = "−";
export const SRC = {
  // the paper (source cites the 2001 INSEAD working paper; published JFE 2004)
  paper: { title: "Death Spiral Convertibles", authors: ["Pierre Hillion", "Theo Vermaelen"], inst: "INSEAD", wp: "May 2001", journal: "Journal of Financial Economics", year: 2004, vol: 71, issue: 2, pages: "381–415",
    issues: 487, before: "Aug 1998", fellPct: 85 /* % of cases negative one year later */, avgLoss: -34 /* % one-year raw return */, bull: "one of the strongest bull markets in U.S. history" },
  // the paper's worked example (frames 00:44–00:48, paper text)
  example: { price: 12.5, discount: 20, invest: 1000, convPrice: 10, shares: 100, riskFree: 25 /* % either way */, withShort: 35 /* % if it also shorts and price falls (paper/presenter) */ },
  // Healthcare Triangle (HCTI) 8-K, Nov 20, 2025
  hcti: { name: "Healthcare Triangle", ticker: "HCTI", date: "Nov 20, 2025", paid: 6_000_000, note: 7_500_000, oid: 20 /* % */, upTo: 15_000_000 /* aggregate principal up to */,
    convPct: 80 /* % of the lowest closing price */, lookback: 5 /* previous trading days */, sharesIssuable: 39_473_684, d20: -33 /* % 20 trading days after the short */,
    y1: ">99" /* spoken "down more than 99%" — audio 99.9 vs frame 99.3, print only "−99%+" / ">99%" */, regDate: "Dec 22", regAfter: ">60" /* spoken "lost more than 60%" — audio 73 vs frame 67 */ },
  // the test
  deals: { total: 4212, privatePlacements: 3577, rdo: 635, from: "Dec 2024", to: "Nov 2026", years: 2, trades: 915 },
  rules: { entry: "next open (day 1)", hold: 20 /* trading days */, slipIn: 0.25, slipOut: 0.25, borrow: 15 /* % a year */ },
  // results (915 trades, 20-day hold)
  res: { day1: -0.8, day20: -8.6, perTrade: 7.0 /* % after costs */, winPct: 63, start: 10_000, sizing: 1 /* % of account per trade */, end: 18_372, spy: 11_519 },
  hold: { days: [5, 10, 20, 30], borrow: [5, 10, 15, 20] /* % a year */, finding: "the longer the hold, the more it made" /* no per-bar values in the source */ },
  // clue 1: months of cash left the day before the deal (20-day move)
  cash: { over2y: -5.5, under6m: -12.7, under6mYear: -73 /* % one year later, typical stock, "over 73%" */ },
  // clue 2: registration effective date ("the day investors can sell")
  reg: { before: "≈ flat" /* 20 days before */, after: -14 /* % 20 days after, "about" */ },
  // the S&P mirror
  spx: { corr: -0.44, onDown: 0.49 /* % avg strategy day when S&P fell */, onUp: -0.19 },
  // the catch
  risk: { maxDD: -14.9, zcar: 214, vvos: 213 /* % rise in 20 days while short */, borrowSim: 15 },
};
/** Values that exist in the source but must NOT be printed (conflicts or frame-only). */
export const DONT_PRINT = {
  hctiCash: "6 weeks / 1.35 months (audio+JSON) vs 8.72 months (frame) — do not show months of cash for HCTI",
  hctiY1: "99.9 (audio) vs 99.3 (frame) — show '>99%' only",
  hctiReg: "73 (audio) vs 67 (frame) — show '>60%' only",
  cashMid: "6–24 months ≈ −8.8% is frame-only → draw the middle slot as a DASHED EMPTY bucket, no value",
  borrow81: "81%/yr example is frame-only → do not print",
};
// 02_context montage — external, verified (context.md)
export const EXT = {
  hv: { year: 2001, journal: "Journal of Financial Economics", jyear: 2004, cite: "JFE 71(2), 2004", issues: 487, fell: 85, loss: -34 },
  bos: { authors: ["David Brophy", "Paige Ouimet", "Clemens Sialm"], journal: "Review of Financial Studies", year: 2009, cite: "RFS 22(2), 2009", phrase: "investors of last resort",
    terms: ["discounts", "repricing rights", "short positions"], hfShareStructured: 72 /* % (71.72) of structured-PIPE money, NBER WP 11011, 2004 */, nber: "NBER WP 11011 (2004)" },
  court: { court: "U.S. Court of Appeals, 11th Circuit", date: "Feb 14, 2024", case: "SEC v. Almagarby", phrase: "“toxic” or “death spiral” financing", shares: 8_500_000_000 /* ≈ received */ },
  sec: { date: "May 2025", what: "SEC dismisses dealer cases" },
  bloomberg: { outlet: "Bloomberg Law", date: "Jun 3, 2025", headline: "SEC's Dismissals of Dealer Suits Open Door to More 'Toxic' Loans" },
};
// Story devices
export const QUESTIONS = ["Why lend to a dying company?", "One real deal", "Every deal", "Which fall hardest?", "Can you copy it?"];
export const PROMISES = ["The trick", "915 trades", "Two clues", "Plug and play"];
