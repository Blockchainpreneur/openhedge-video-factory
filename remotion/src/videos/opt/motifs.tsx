// OPT v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px), POS (mint) / NEG (coral) accents, white pills, negative space. Glow = stacked low-opacity strokes INSIDE the svg.
// No CSS filter and no SVG <filter> anywhere. Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, rng, Tag, EZ, EIO, GOLD, TEAL, LILAC } from "../gpt2/hooks";
import { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, ZeroBars } from "../bots/motifs";
export { W, Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, ZeroBars };

/** Money / pct formatting with the true minus sign. money(-19942) → "−$19,942"; money(80,"+") → "+$80"; pct(-2.2) → "−2.2%". */
export const money = (v: number, plus = "") => `${v < 0 ? "−" : plus}$${Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
export const pct = (v: number, d = 1, plus = "") => `${v < 0 ? "−" : plus}${Math.abs(v).toFixed(d)}%`;

// ───────────────────────────── Payoff diagrams (the house geometry of options) ─────────────────────────────
export type PayoffKind = "stock" | "longCall" | "longPut" | "shortCall" | "shortPut" | "coveredCall" | "csp" | "protPut" | "condor" | "fly" | "shortStraddle" | "longStraddle" | "putSpread";
const mx = (v: number) => Math.max(0, v);
/** Expiry payoff of each structure on a normalised price axis S ∈ [-1, 1] (strike of the main leg at 0). ILLUSTRATIVE SHAPES (no dollar values). */
export const PAYOFF: Record<PayoffKind, (S: number) => number> = {
  stock: (S) => S,
  longCall: (S) => mx(S) - 0.2, longPut: (S) => mx(-S) - 0.2,
  shortCall: (S) => 0.2 - mx(S), shortPut: (S) => 0.2 - mx(-S),
  coveredCall: (S) => S + 0.16 - mx(S - 0.25),          // upside capped above the call strike
  csp: (S) => 0.16 - mx(0.25 - S) + 0.25,               // identical shape to coveredCall (put-call parity) — same kink, same cap
  protPut: (S) => S - 0.12 + mx(-0.3 - S),              // floor below the put strike
  condor: (S) => 0.12 - mx(-0.3 - S) + mx(-0.6 - S) - mx(S - 0.3) + mx(S - 0.6),   // the "table"
  fly: (S) => 0.26 - mx(S) - mx(-S) + mx(S - 0.42) + mx(-0.42 - S),
  shortStraddle: (S) => 0.3 - Math.abs(S), longStraddle: (S) => Math.abs(S) - 0.3,
  putSpread: (S) => 0.06 - mx(-0.2 - S) + mx(-0.45 - S),  // win small, lose big
};
/** One payoff diagram: price axis + zero line + the payoff drawn on (mint above zero, coral below, via clipPaths).
 *  x,y = centre; w,h = box; e = draw-on 0..1; sc = vertical scale (px per unit; default auto-fits the shape to ±0.44·h — pass the SAME sc to compare two shapes); id must be unique per svg; axis = show axes; label = small pill under it. */
export const Payoff: React.FC<{ t: number; kind: PayoffKind; id: string; x?: number; y?: number; w?: number; h?: number; e?: number; sc?: number; axis?: boolean; label?: string; o?: number; mono?: string; sw?: number }> =
  ({ t, kind, id, x = 960, y = 470, w = 900, h = 520, e = 1, sc, axis = true, label, o = 1, mono, sw = 3 }) => {
  const f = PAYOFF[kind]; const N = 160; const amp = Math.max(...Array.from({ length: N + 1 }, (_, i) => Math.abs(f(-1 + (2 * i) / N)))); const k = sc ?? (h * 0.44) / amp;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const S = -1 + (2 * i) / N; return [x + S * (w / 2), y - f(S) * k] as const; });
  const d = path(pts); const ax = rp(t, 0, 0.5);
  return <g opacity={o}>
    <defs>
      <clipPath id={`${id}u`}><rect x={x - w / 2 - 40} y={y - h} width={w + 80} height={h} /></clipPath>
      <clipPath id={`${id}d`}><rect x={x - w / 2 - 40} y={y} width={w + 80} height={h} /></clipPath>
    </defs>
    {axis && <g opacity={ax}>
      <line x1={x - w / 2 - 30} x2={x + w / 2 + 30} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.4} />
      <line x1={x} x2={x} y1={y - h / 2} y2={y + h / 2} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="3 8" />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x - w / 2 + (i * w) / 20} x2={x - w / 2 + (i * w) / 20} y1={y - 5} y2={y + 5} stroke={W(0.35)} strokeWidth={1} />)}
    </g>}
    {mono ? <Glow d={d} c={mono} sw={sw} e={e} /> : <>
      <g clipPath={`url(#${id}u)`}><Glow d={d} c={POS} sw={sw} e={e} /></g>
      <g clipPath={`url(#${id}d)`}><Glow d={d} c={NEG} sw={sw} e={e} /></g></>}
    {label && <g opacity={rp(t, 0.4, 0.5)}><Tag x={x} y={y + h / 2 + 40} s={label} size={28} /></g>}
  </g>;
};

// ───────────────────────────── THE HERO: doing nothing (the plain S&P line) ─────────────────────────────
/** Compound-growth line at a REAL average rate (from SRC), drawn smooth (it is the CAGR path, not the real wiggly path).
 *  rate in %/yr, years = horizon; the y scale is shared through `maxMult` so two lines drawn with the same maxMult are comparable.
 *  Returns the end point via `onEnd` is not possible in render, so use `growthEnd` below for label placement. */
export const growthPts = (rate: number, years: number, x0: number, x1: number, yBase: number, hPx: number, maxMult: number, n = 80) =>
  Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const m = Math.pow(1 + rate / 100, u * years); return [lerp(x0, x1, u), yBase - ((m - 1) / (maxMult - 1)) * hPx] as const; });
export const Growth: React.FC<{ rate: number; years: number; x0?: number; x1?: number; yBase?: number; hPx?: number; maxMult: number; e?: number; c?: string; sw?: number; dash?: boolean; o?: number }> =
  ({ rate, years, x0 = 260, x1 = 1660, yBase = 800, hPx = 560, maxMult, e = 1, c = POS, sw = 3, dash, o = 1 }) => {
  const d = path(growthPts(rate, years, x0, x1, yBase, hPx, maxMult));
  return dash ? <g opacity={o}>{dr(d, e, c, sw, { strokeDasharray: "10 9" })}</g> : <Glow d={d} c={c} sw={sw} e={e} o={o} />;
};
export const growthEnd = (rate: number, years: number, x1: number, yBase: number, hPx: number, maxMult: number) => [x1, yBase - ((Math.pow(1 + rate / 100, years) - 1) / (maxMult - 1)) * hPx] as const;

// ───────────────────────────── THE VILLAIN: the toll (bid / mid / ask) ─────────────────────────────
/** A thin coral toll gate: two posts + a barrier arm. `lift` 0..1 raises the arm. Use as the recurring villain glyph (small, anywhere). */
export const TollGate: React.FC<{ x: number; y: number; s?: number; t: number; e?: number; lift?: number; c?: string }> = ({ x, y, s = 1, t, e = 1, lift = 0, c = NEG }) => {
  const a = -lift * 70; const blink = 0.55 + 0.45 * Math.abs(Math.sin(t * 3));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 1.5)}>
    <Glow d="M-70,60 L-70,-40 M70,60 L70,-40" c={c} sw={2.4} e={e} />
    <circle cx={-70} cy={-52} r={7} fill={c} opacity={blink} />
    <g transform={`translate(-70,-10) rotate(${a})`}><Glow d="M0,0 L150,0" c={c} sw={3} e={c01(e * 1.3 - 0.2)} />
      {[30, 70, 110].map((xx) => <line key={xx} x1={xx} x2={xx + 16} y1={-7} y2={7} stroke={c} strokeWidth={2} opacity={c01(e * 2 - 1)} />)}</g>
    <line x1={-100} x2={100} y1={60} y2={60} stroke={W(0.35)} strokeWidth={1.4} />
  </g>;
};
/** The price ladder: mid (white dashed), bid (coral, seller side, left) and ask (coral, buyer side, right) on one vertical price axis.
 *  The coral band between bid and ask = the toll. vals = printed labels (pass the SRC strings, e.g. ["22.66","23.18","23.71"]) or omit for a blank ladder.
 *  lo/hi = the price range of the axis (same units as bid/mid/ask). eBid/eMid/eAsk = appear 0..1 each; band = band reveal 0..1; extra = optional extra level (e.g. actual move 22.97) drawn mint. */
export const Toll: React.FC<{ t: number; bid: number; mid: number; ask: number; lo: number; hi: number; x?: number; y0?: number; y1?: number; w?: number; vals?: [string, string, string]; eBid?: number; eMid?: number; eAsk?: number; band?: number; extra?: { v: number; s: string; e: number } }> =
  ({ t, bid, mid, ask, lo, hi, x = 960, y0 = 860, y1 = 160, w = 760, vals, eBid = 1, eMid = 1, eAsk = 1, band = 1, extra }) => {
  const Y = (v: number) => lerp(y0, y1, (v - lo) / (hi - lo)); const yb = Y(bid), ym = Y(mid), ya = Y(ask);
  const L = x - w / 2, R = x + w / 2;
  return <g>
    <line x1={x} x2={x} y1={y0 + 20} y2={y1 - 20} stroke={W(0.25)} strokeWidth={1.2} />
    {Array.from({ length: 29 }, (_, i) => { const yy = lerp(y0, y1, i / 28); return <line key={i} x1={x - (i % 7 ? 6 : 14)} x2={x + (i % 7 ? 6 : 14)} y1={yy} y2={yy} stroke={W(0.3)} strokeWidth={1} />; })}
    {band > 0 && <rect x={L + 40} y={ya} width={(w - 80) * c01(band)} height={yb - ya} fill={NEG} fillOpacity={0.12} stroke={NEG} strokeOpacity={0.5} strokeWidth={1.2} />}
    <g opacity={eMid}>{dr(`M${L},${ym} L${R},${ym}`, eMid, "#fff", 2, { strokeDasharray: "8 8" })}{vals && <Lb x={R + 24} y={ym + 10} s={vals[1]} size={36} c="#fff" a="start" />}<Lb x={L - 24} y={ym + 10} s="mid" size={28} c={W(0.7)} a="end" /></g>
    <g opacity={eBid}><Glow d={`M${L},${yb} L${x - 20},${yb}`} c={NEG} sw={3} e={eBid} />{vals && <Lb x={L - 24} y={yb + 12} s={vals[0]} size={40} c={NEG} a="end" />}<Lb x={L + 10} y={yb + 40} s="bid · seller gets" size={26} c={W(0.7)} a="start" /></g>
    <g opacity={eAsk}><Glow d={`M${x + 20},${ya} L${R},${ya}`} c={NEG} sw={3} e={eAsk} />{vals && <Lb x={R + 24} y={ya + 12} s={vals[2]} size={40} c={NEG} a="start" />}<Lb x={R - 10} y={ya - 18} s="ask · buyer pays" size={26} c={W(0.7)} a="end" /></g>
    {extra && <g opacity={extra.e}><Glow d={`M${L + 60},${Y(extra.v)} L${R - 60},${Y(extra.v)}`} c={POS} sw={2.4} e={extra.e} /><Lb x={x} y={Y(extra.v) + 44} s={extra.s} size={32} c={POS} /></g>}
  </g>;
};

// ───────────────────────────── The cold-open / finale motif: two opposite bets ─────────────────────────────
/** Seller (short straddle Λ, GOLD, left) and buyer (long straddle V, TEAL, right) facing each other across a centre where a "?" (or the toll) sits.
 *  eL/eR = draw-on of each side; drain 0..1 = both sides leak dots into the centre (the money leaving both); centre = node drawn at the middle (e.g. <QMark fs={false}/> or <TollGate/>). */
export const TwoSides: React.FC<{ t: number; eL?: number; eR?: number; drain?: number; centre?: React.ReactNode; labels?: boolean; y?: number }> = ({ t, eL = 1, eR = 1, drain = 0, centre, labels = true, y = 470 }) => {
  const L = 520, R = 1400; const ss = path(Array.from({ length: 61 }, (_, i) => { const S = -1 + i / 30; return [L + S * 300, y - (0.3 - Math.abs(S)) * 330] as const; }));
  const ls = path(Array.from({ length: 61 }, (_, i) => { const S = -1 + i / 30; return [R + S * 300, y - (Math.abs(S) - 0.3) * 330] as const; }));
  const R0 = rng(7); const dots = Array.from({ length: 36 }, (_, i) => ({ side: i % 2, ph: R0(), dy: (R0() - 0.5) * 120 }));
  return <g>
    <line x1={200} x2={1720} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.2} />
    <Glow d={ss} c={GOLD} sw={3} e={eL} /><Glow d={ls} c={TEAL} sw={3} e={eR} />
    {labels && <><g opacity={c01(eL * 2 - 1)}><Lb x={L} y={y + 170} s="SELLER" size={30} c={GOLD} /><Lb x={L} y={y + 208} s="bets it won't move" size={26} c={W(0.6)} /></g>
      <g opacity={c01(eR * 2 - 1)}><Lb x={R} y={y + 170} s="BUYER" size={30} c={TEAL} /><Lb x={R} y={y + 208} s="bets it moves" size={26} c={W(0.6)} /></g></>}
    {drain > 0 && dots.map((d, i) => { const u = ((t * 0.45 + d.ph) % 1); const sx = d.side ? R : L; const xx = lerp(sx, 960, u); const yy = y - 60 + d.dy * (1 - u);
      return <circle key={i} cx={xx} cy={yy} r={4} fill={d.side ? TEAL : GOLD} opacity={c01(drain) * (1 - u) * 0.9} />; })}
    {centre}
  </g>;
};

// ───────────────────────────── Dot fields (win rates, days, decisions) ─────────────────────────────
/** Golden-angle field of n dots; a real fraction `win` (0..1, from SRC) lit mint, the rest coral (losers spread pseudo-randomly, deterministic).
 *  e = how many dots are shown (0..1, sweep outwards); eCol = colour reveal 0..1 (before it, all dots dim white). big = indices drawn as larger coral rings (e.g. the rare huge loss). */
export const DotField: React.FC<{ t: number; n: number; win: number; x?: number; y?: number; r?: number; e?: number; eCol?: number; big?: number[]; dot?: number; seed?: number; o?: number }> =
  ({ t, n, win, x = 960, y = 470, r = 330, e = 1, eCol = 1, big = [], dot, seed = 5, o = 1 }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const R = rng(seed); const ord = Array.from({ length: n }, (_, i) => [R(), i] as const).sort((a, b) => a[0] - b[0]);
  const lose = new Set(ord.slice(0, Math.round(n * (1 - win))).map((p) => p[1])); const shown = Math.round(n * c01(e)); const rr = dot ?? Math.max(1.6, Math.min(9, 0.5 * r / Math.sqrt(n)));
  return <g opacity={o}>{Array.from({ length: shown }, (_, i) => { const a = i * ga + t * 0.03; const d = r * Math.sqrt((i + 0.5) / n); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
    const L = lose.has(i); const col = eCol <= 0 ? W(0.55) : L ? NEG : POS; const op = eCol <= 0 ? 0.5 : L ? lerp(0.5, 1, eCol) : lerp(0.5, 0.85, eCol);
    return big.includes(i) ? <g key={i}><circle cx={px} cy={py} r={rr * 2.6} fill="none" stroke={NEG} strokeWidth={2} /><circle cx={px} cy={py} r={rr * 1.2} fill={NEG} /></g>
      : <circle key={i} cx={px} cy={py} r={rr} fill={col} opacity={op} />; })}</g>;
};

// ───────────────────────────── 0DTE: the day clock and time decay ─────────────────────────────
/** Intraday axis 10:00 → 16:00 with a decaying time-value curve (illustrative √-shape, no values) and hour ticks. e = draw-on; now = 0..1 cursor along the day. */
export const DayDecay: React.FC<{ t: number; x0?: number; x1?: number; y0?: number; h?: number; e?: number; now?: number; c?: string }> = ({ t, x0 = 300, x1 = 1620, y0 = 780, h = 480, e = 1, now = -1, c = POS }) => {
  const pts = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(x0, x1, u), y0 - h * Math.sqrt(1 - u)] as const; });
  const hours = ["10:00", "11:00", "12:00", "1 pm", "2 pm", "3 pm", "4 pm"];
  return <g>
    <line x1={x0 - 20} x2={x1 + 20} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={1.4} />
    {hours.map((L, i) => { const xx = lerp(x0, x1, i / 6); return <g key={L} opacity={rp(t, i * 0.06, 0.4)}><line x1={xx} x2={xx} y1={y0 - 8} y2={y0 + 8} stroke={W(0.5)} strokeWidth={1.4} /><Lb x={xx} y={y0 + 46} s={L} size={26} c={W(0.65)} /></g>; })}
    <Glow d={path(pts)} c={c} sw={3} e={e} />
    {now >= 0 && (() => { const xx = lerp(x0, x1, c01(now)); const yy = y0 - h * Math.sqrt(1 - c01(now)); return <g><line x1={xx} x2={xx} y1={y0} y2={yy} stroke={W(0.35)} strokeDasharray="3 6" /><circle cx={xx} cy={yy} r={8} fill={c} /></g>; })()}
  </g>;
};

export { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Tag };
