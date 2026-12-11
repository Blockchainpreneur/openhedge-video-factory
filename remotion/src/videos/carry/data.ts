// Cash and carry video — exact numbers from the user's source video (transcript, description, on-screen charts).
// Series marked ILLUSTRATIVE are shapes only: never label a value on them that is not in SRC.
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

export const SRC = {
  // Problem
  students: 3000, testimonials: 3, course: 997, demo: 2_000_000,
  brazilLost: 97, brazilWage: 1, taiwanPct: 1, taiwanYears: 15, brazilDays: 300,
  // Machine / rent
  lev: [20, 50, 100],
  base8h: 0.01, perDay: 3, perYear: 1095, baseApr: 10.95, // 0.01% × 3 × 365 ≈ 11%
  shiller: 1993, shillerNobel: 2013, bitmex: 2016, etf: 2024,
  // Trade
  notional: 10000, up: 20, upPnl: 2000, crash: 50, crashPnl: 5000,
  // Test
  start: "27 Nov 2019", end: "18 Oct 2026", payments: 15107,
  split: [50, 50], coins: 0.75, margin: 0.25, lev3: 3, band: [2, 5], rebalances: 314,
  fees: { spot: 0.10, perp: 0.05, slip: 0.02, idle: 0 },
  neg2026: 26, worstPay: -0.3, worstDay: "13 Mar 2020",
  hedgeWithin: 0.15, hedgePct: 98, hedgeMax: 1.8,
  // Result
  final: 1.875, cagr: 9.5, maxDD: -1.2, btcDD: -77, btc2022: -64,
  years: [["2019*", 0.2], ["2020", 17.5], ["2021", 29.3], ["2022", 1.2], ["2023", 6.0], ["2024", 9.5], ["2025", 3.4], ["2026 YTD", 1.2]] as [string, number][],
  // Mania (1 Jan – 21 Feb 2021, $100,000 short)
  maniaDays: 52, maniaPays: 156, maniaNeg: 0, maniaShort: 100000, maniaGot: 12457.76, maniaPeakApr: 77,
  // T-bills (3-month, yearly average) per full year 2020..2026
  tbills: [["2020", 17.5, 0.4], ["2021", 29.3, 0.1], ["2022", 1.2, 2.0], ["2023", 6.0, 5.1], ["2024", 9.5, 5.0], ["2025", 3.4, 4.1], ["2026 YTD", 1.2, 3.7]] as [string, number, number][],
  beat: 4, fullYears: 6,
  rentNow90: 5.1, // 90-day avg funding (BTC+ETH, annualised) at the end of the chart
  // Greedy
  perpsEver: 901, withSpot: 469, topN: 10, gFunding: 23.2, gFees: -34.6, gHedge: -3.7, gNet: -15.3, g2025: -48.7,
  // Now (30-day average, annualised, 2026-10-15/18)
  now: { binanceBTC: 3.7, binanceETH: 4.4, hlBTC: 8.9, hlETH: 9.2, tbill: 4.1 },
  // Risk
  ftx: "Nov 2022", ltcmYear: 1998, ltcmLoss: 4.6, ltcmBanks: 14, ltcmNobel: 1997,
};

/** Year-end equity per $1, compounded from SRC.years (exact): 1 → 1.875 (rounding gives ≈1.876). */
export const EQUITY_YE = (() => { let e = 1; return [1, ...SRC.years.map(([, r]) => (e *= 1 + r / 100))]; })();

/** ILLUSTRATIVE daily-ish equity path through the exact year-end points (shape only). n points over 2019-11-27 … 2026-10-18. */
export const EQUITY_PATH = (() => {
  const r = rng(11); const out: number[] = []; const segs = SRC.years.length; const per = 48;
  for (let s = 0; s < segs; s++) { const a = EQUITY_YE[s], b = EQUITY_YE[s + 1]; let w = 0;
    for (let i = 0; i < per; i++) { const u = i / per; w = w * 0.85 + (r() - 0.5) * 0.004; out.push(a + (b - a) * u + w * Math.sin(Math.PI * u)); } }
  out.push(EQUITY_YE[segs]); return out;
})();

/** ILLUSTRATIVE funding-rate series (annualised %, 90-day average shape), 2020 → Oct 2026. Peak ≈ 77 in early 2021, ends ≈ 5.1. */
export const FUNDING90 = (() => {
  const r = rng(29); const n = 340; const out: number[] = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1);
    const bump = (c: number, w: number, h: number) => h * Math.exp(-(((u - c) / w) ** 2));
    let v = 6 + bump(0.02, 0.02, 20) + bump(0.17, 0.035, 71) + bump(0.27, 0.03, 30) + bump(0.62, 0.035, 25) + bump(0.48, 0.03, 9) + bump(0.78, 0.03, 10) - bump(0.35, 0.06, 6);
    v += (r() - 0.5) * 3; out.push(Math.max(-2, v)); }
  out[out.length - 1] = SRC.rentNow90; return out;
})();

/** ILLUSTRATIVE 8-hour funding payments (%, shape only) for a funding "seismograph". */
export const PAYMENTS = (() => { const r = rng(5); return Array.from({ length: 600 }, (_, i) => { const u = i / 599;
  const lvl = 0.01 + 0.05 * Math.exp(-(((u - 0.17) / 0.05) ** 2)) + 0.02 * Math.exp(-(((u - 0.62) / 0.04) ** 2));
  return lvl * (0.6 + r() * 0.8) - (r() < 0.12 ? 0.012 * r() : 0) - (i === 6 ? 0.3 : 0); }); })();
