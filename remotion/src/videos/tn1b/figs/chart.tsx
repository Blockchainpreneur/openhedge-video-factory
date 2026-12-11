// TN1B · ONE shared SCHEMATIC chart for 06_break / 07_stop / 08_exit (continuous across the three acts).
// No price axis, no price ticks, no invented prices. Price is in schematic "ATR units" (1 unit ≈ one typical candle).
// Story of the path: range under a wall (= 10) touched 3× (candles 9, 16, 23) → breakout 29 (trade 1, stopped at 33) → breakout 39 (trade 2, stopped at 43)
// → breakout 50 (trade 3) climbs with every low ≥ the previous low → candle 71 breaks below candle 70's low → exit.
// Stops sit 2 units (2 × ATR) under each entry; the winner exits 12 units (= 6 × the 2-unit risk) above its entry → −1%, −1%, +6%, net +4%.
import React from "react";
import { W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, C, display, LILAC, TEAL, GOLD, TickRing } from "../../bots/motifs";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Shell, Tag } from "../story";

export const WALL = 10;
export const IA = -26;
const CLOSES = [
  8.6, 8.9, 8.7, 9.1, 9.3, 9.0, 8.8, 9.2, 9.4, 9.1, 8.7, 8.4, 8.6, 8.2, 7.9, 8.1, 7.7, 7.4, 7.6, 7.2, 6.9, 7.1, 6.8, 6.6, 6.9, 6.5, // −26..−1 (only seen at "55")
  6.7, 7.1, 7.0, 7.5, 7.9, 7.8, 8.4, 8.9, 9.3, 9.5, 9.0, 8.4, 7.9, 8.4, 8.9, 9.3, 9.4, 8.9, 8.3, 8.0, 8.5, 8.9, 9.35, 9.5, 9.0, 8.6, 8.9, 9.2, 9.4, // 0..28 range
  10.9, // 29 breakout 1
  10.6, 10.0, 9.4, 8.75, 9.2, 9.8, 10.3, 10.7, 10.95, 11.75, 11.3, 10.6, 10.0, 9.5, 9.9, 10.5, 11.1, 11.6, 11.8, 11.7, // 30..49 (39 = breakout 2)
  12.6, // 50 breakout 3
  13.2, 13.9, 13.7, 14.5, 15.3, 15.2, 16.1, 17.0, 16.9, 17.8, 18.7, 18.6, 19.6, 20.5, 20.4, 21.4, 22.3, 23.2, 24.9, 25.4, 24.2, // 51..71
];
export const IB = IA + CLOSES.length - 1; // 71
export type Kd = { o: number; h: number; l: number; c: number };
const OVR: Record<number, Partial<Kd>> = {
  29: { o: 9.4, h: 11.05, l: 9.3 }, 30: { h: 11.15, l: 10.4 }, 32: { l: 9.2 }, 33: { l: 8.5 },
  39: { h: 11.9, l: 10.85 }, 40: { h: 11.95, l: 11.1 }, 42: { l: 9.85 }, 43: { l: 9.35 },
  50: { h: 12.75, l: 11.6 }, 69: { h: 25.05, l: 23.1 }, 70: { h: 25.65, l: 24.6 }, 71: { h: 25.5, l: 24.0 },
};
export const TOUCH = [9, 16, 23];
export const K: Kd[] = (() => { const R = rng(71); const out: Kd[] = [];
  for (let k = 0; k < CLOSES.length; k++) { const i = k + IA; const c = CLOSES[k]; const o = k === 0 ? c - 0.2 : CLOSES[k - 1];
    let h = Math.max(o, c) + 0.08 + 0.22 * R(); let l = Math.min(o, c) - 0.08 - 0.22 * R();
    if (i < 29) h = TOUCH.includes(i) ? WALL : Math.min(h, 9.75);
    if (i >= 31 && i <= 38) h = Math.min(h, 11.1);
    if (i >= 41 && i <= 49) h = Math.min(h, 11.9);
    if (i >= 51 && i <= 70) l = Math.min(Math.min(o, c) - 0.04, Math.max(l, out[k - 1].l + 0.03)); // the climb: each low ≥ the previous low
    const ov = OVR[i] ?? {}; out.push({ o: ov.o ?? o, h: ov.h ?? h, l: ov.l ?? l, c }); }
  return out; })();
export const kd = (i: number) => K[Math.max(0, Math.min(K.length - 1, i - IA))];
export const E1 = 29, E2 = 39, E3 = 50, HIT1 = 33, HIT2 = 43, OUT = 71;
export const ENTRY = [10.9, 11.75, 12.6];
export const STOP = ENTRY.map((v) => v - 2);
export const EXITP = 24.6; // = low of candle 70 = ENTRY[2] + 12
export const HIGH2 = 11.15, HIGH3 = 11.95; // 20-candle highs before breakouts 2 and 3
/** the 200 average (schematic: always under price in this story) */
export const ma = (i: number) => 4.6 + 0.045 * (i - IA) + (i > 29 ? 0.006 * (i - 29) ** 2 : 0);
/** mean candle range of the 20 bracket candles (the drawn ATR level) */
export const ATR_AVG = (() => { let s = 0; for (let i = 9; i <= 28; i++) { const k = kd(i); s += k.h - k.l; } return s / 20; })();

// ── geometry: main pane + ATR sub-pane + right column (numbers float on the sky, no panel box)
export const PX0 = 110, PX1 = 1330, PY0 = 150, PY1 = 690, PCY = 420, XL = 140;
export const AY0 = 712, AY1 = 866, AB = 850, AK = 46;
export const CX = 1600; // right column centre
export type Cam = { i0: number; dx: number; pm: number; dy: number };
export const mkXY = (c: Cam) => ({ X: (i: number) => XL + (i - c.i0) * c.dx, Y: (p: number) => PCY - (p - c.pm) * c.dy });
export const camLerp = (a: Cam, b: Cam, e: number): Cam => ({ i0: lerp(a.i0, b.i0, e), dx: lerp(a.dx, b.dx, e), pm: lerp(a.pm, b.pm, e), dy: lerp(a.dy, b.dy, e) });
export const camAt = (T: number, c0: Cam, moves: [number, number, Cam][]) => moves.reduce((c, [t0, d, to]) => camLerp(c, to, rp(T, t0, d, EIO)), c0);
export const CAM_A: Cam = { i0: -1.5, dx: 36, pm: 8.9, dy: 80 };   // 06 opening view (candles 0..29)
export const CAM_55: Cam = { i0: -28, dx: 20, pm: 8.9, dy: 80 };   // 06 end / 07 start (55 candles)
export const CAM_T: Cam = { i0: 3, dx: 22, pm: 10.8, dy: 52 };     // 07 trades view (up to candle 54)

/** appear schedule → candle progress */
export type App = (i: number) => number;
export const heroDur = (i: number) => (i === E1 || i === E2 || i === E3 || i === OUT ? 0.75 : 0.3);
export const prog = (T: number, app: App, i: number) => { const a = app(i); if (!(T >= a)) return 0; return rp(T, a, heroDur(i), heroDur(i) > 0.5 ? EIO : EZ); };
/** drawn (partial) candle values */
export const drawn = (k: Kd, e: number) => { const cc = lerp(k.o, k.c, e); return { top: Math.max(k.o, cc), bot: Math.min(k.o, cc), h: lerp(Math.max(k.o, cc), k.h, e), l: lerp(Math.min(k.o, cc), k.l, e), cc }; };
/** last visible candle: index, its drawn close, continuous index */
export const headOf = (T: number, app: App) => { let i = IA - 1; for (let j = IA; j <= IB; j++) if (T >= app(j)) i = j; if (i < IA) return null; const e = prog(T, app, i); return { i, e, p: drawn(kd(i), e).cc, ic: i - 1 + e }; };

// ── small helpers
export const pop = (t: number, at: number) => (t < at ? 0 : 0.88 + 0.12 * slam(t, at));
export const pk = (t: number, at: number, w = 0.5) => (t < at ? 0 : Math.max(0, 1 - (t - at) / w));
export const fmt1 = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; c: string; R?: number; rays?: boolean }> = ({ t, at, x, y, c, R = 160, rays = false }) =>
  t >= at && t < at + 1.1 ? <g><Rings x={x} y={y} t={t} at={at} c={c} R={R} n={3} />{rays && <Rays x={x} y={y} t={t} at={at} c={c} n={14} r0={R * 0.2} r1={R * 0.55} />}</g> : null;
/** landing flash for a NUMBER that never overlaps it: a glowing underline that sweeps out from the centre and fades (y = just under the baseline). */
export const Flash: React.FC<{ t: number; at: number; x: number; y: number; w: number; c: string }> = ({ t, at, x, y, w, c }) => { const e = rp(t, at, 0.35, EZ); const f = 1 - rp(t, at + 0.35, 0.7); if (e <= 0 || f <= 0) return null;
  return <g opacity={f}><line x1={x - (w / 2) * e} x2={x + (w / 2) * e} y1={y} y2={y} stroke={c} strokeOpacity={0.2} strokeWidth={14} strokeLinecap="round" /><line x1={x - (w / 2) * e} x2={x + (w / 2) * e} y1={y} y2={y} stroke={c} strokeWidth={3} strokeLinecap="round" />
    {[-1, 1].map((d) => <circle key={d} cx={x + d * (w / 2 + 14) * e} cy={y} r={5} fill={c} />)}</g>; };
/** dark-backed number/label plate (centre anchored) */
export const Plate: React.FC<{ x: number; y: number; s: string; size?: number; col?: string; o?: number; sc?: number; bg?: boolean; w?: number }> = ({ x, y, s, size = 56, col = "#fff", o = 1, sc = 1, bg = true, w = 300 }) => {
  const pw = s.length * size * 0.56 + size * 0.9;
  return <g opacity={o} transform={`translate(${x},${y}) scale(${sc})`}>
    {bg && <rect x={-pw / 2} y={-size * 0.98} width={pw} height={size * 1.32} rx={size * 0.3} fill="rgba(4,9,13,0.86)" stroke={col} strokeOpacity={0.55} strokeWidth={2} />}
    <text x={0} y={0} textAnchor="middle" fill={col} fontFamily={display} fontSize={size} fontWeight={w} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>
  </g>;
};

/** idle layer (no drifting particles): breathing hex lattices + slow tick ring. */
export const Idle: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => <g opacity={o}>
  <Shell x={120} y={930} t={t} r={64} rings={3} col={POS} o={0.13} />
  <Shell x={1830} y={110} t={t + 4} r={50} rings={2} col={LILAC} o={0.12} />
  <TickRing x={CX} y={470} r={300} t={t} n={120} major={12} c={W(0.16)} o={0.5} spin={-3} />
  <TickRing x={720} y={420} r={640} t={t} n={180} major={18} c={W(0.09)} o={0.5} spin={1.6} />
</g>;

/** the chart frame: dark pane, faint dashed grid (no labels), clip path for everything inside the pane */
export const Frame: React.FC<{ t: number; e?: number; o?: number }> = ({ t, e = 1, o = 1 }) => <g opacity={o}>
  <defs><clipPath id="tn1bC-clip"><rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={16} /></clipPath></defs>
  <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={16} fill="rgba(4,9,13,0.5)" opacity={c01(e * 2)} />
  {[0.2, 0.4, 0.6, 0.8].map((f, k) => <line key={k} x1={PX0 + 10} x2={lerp(PX0 + 10, PX1 - 10, c01(e * 1.4 - k * 0.1))} y1={PY0 + f * (PY1 - PY0)} y2={PY0 + f * (PY1 - PY0)} stroke={W(0.07)} strokeWidth={1.2} strokeDasharray="3 10" strokeDashoffset={-t * 6} />)}
  <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={16} fill="none" stroke={W(0.26)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
  {[[PX0, PY0], [PX1, PY0], [PX0, PY1], [PX1, PY1]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={3.5} fill={W(0.6)} opacity={c01(e * 2 - 1) * (0.5 + 0.5 * Math.sin(t * 2 + k))} />)}
</g>;

/** candles (clipped to the pane). glow(i) 0..1 brightens; dim(i) multiplies opacity. */
export const Candles: React.FC<{ T: number; cam: Cam; app: App; glow?: (i: number) => number; dim?: (i: number) => number }> = ({ T, cam, app, glow, dim }) => {
  const { X, Y } = mkXY(cam); const bw = Math.max(4, cam.dx * 0.58);
  return <g clipPath="url(#tn1bC-clip)">{K.map((k, j) => { const i = j + IA; const e = prog(T, app, i); if (e <= 0) return null; const x = X(i); if (x < PX0 - 30 || x > PX1 + 30) return null;
    const hero = heroDur(i) > 0.5 && i !== OUT; const up = k.c >= k.o; const d = drawn(k, e); const g = glow ? glow(i) : 0;
    const col = hero ? POS : up ? POS : W(0.7); const op = (dim ? dim(i) : 1) * (hero ? 1 : 0.6 + 0.4 * g);
    return <g key={i} opacity={op * c01(e * 3)}>
      {g > 0.02 && <rect x={x - bw / 2 - 6} y={Y(d.h) - 6} width={bw + 12} height={Y(d.l) - Y(d.h) + 12} rx={5} fill="none" stroke={TEAL} strokeOpacity={0.5 * g} strokeWidth={3} />}
      {hero && <line x1={x} x2={x} y1={Y(d.h)} y2={Y(d.l)} stroke={POS} strokeOpacity={0.15} strokeWidth={14} />}
      <line x1={x} x2={x} y1={Y(d.h)} y2={Y(d.l)} stroke={col} strokeWidth={hero ? 3 : 1.8} />
      <rect x={x - bw / 2} y={Y(d.top)} width={bw} height={Math.max(2.5, Y(d.bot) - Y(d.top))} rx={1.5} fill={col} fillOpacity={hero ? 0.35 : up ? 0.16 : 0.42} stroke={col} strokeWidth={hero ? 3 : 1.6} />
    </g>; })}</g>;
};

/** price head: pulsing dot at the live close + dashed "last price" line to the pane edge (no label) */
export const Head: React.FC<{ T: number; cam: Cam; app: App; o?: number }> = ({ T, cam, app, o = 1 }) => {
  const h = headOf(T, app); if (!h) return null; const { X, Y } = mkXY(cam); const x = X(h.i) + cam.dx * 0.5, y = Y(h.p);
  return <g opacity={o} clipPath="url(#tn1bC-clip)">
    <line x1={x + 10} x2={PX1} y1={y} y2={y} stroke={C.peach} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="4 7" strokeDashoffset={-T * 14} />
    <circle cx={x} cy={y} r={14 + 4 * Math.sin(T * 5)} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeWidth={1.6} />
    <circle cx={x} cy={y} r={5.5} fill={C.peach} />
  </g>;
};

/** the wall: a level at WALL from candle `from` to the pane edge. e = draw, g = hardened (glow + bricks), crack = local time the breakout smashes it at candle E1. */
export const Wall: React.FC<{ T: number; cam: Cam; e: number; g: number; o?: number; crack?: number; from?: number }> = ({ T, cam, e, g, o = 1, crack = 1e9, from = 9 }) => {
  const { X, Y } = mkXY(cam); const y = Y(WALL); const xa = X(from) - cam.dx * 0.5, xb = lerp(xa, PX1 - 6, e); const xc = X(E1); const ck = rp(T, crack, 0.5, EZ);
  const gap = 26 * ck; const seg = (a: number, b: number, sw: number, so: number) => b > a ? <line x1={a} x2={b} y1={y} y2={y} stroke="#fff" strokeOpacity={so} strokeWidth={sw} strokeLinecap="round" /> : null;
  const bricks: React.ReactNode[] = []; if (g > 0.01) for (let x = xa + 4, k = 0; x < xb - 14; x += 26, k++) { if (ck > 0 && Math.abs(x + 9 - xc) < gap + 10) continue;
    bricks.push(<rect key={k} x={x + (k % 2 ? 6 : 0)} y={y - 15} width={18} height={9} rx={2} fill="none" stroke={W(0.5)} strokeWidth={1.3} opacity={g * c01((xb - x) / 60)} />); }
  return <g opacity={o} clipPath="url(#tn1bC-clip)">
    {[[10, 0.05], [5, 0.12]].map(([sw, so], k) => <g key={k} opacity={g}>{seg(xa, Math.min(xb, xc - gap), sw, so)}{seg(Math.max(xa, xc + gap), xb, sw, so)}</g>)}
    {seg(xa, Math.min(xb, xc - gap), lerp(1.6, 3, g), lerp(0.55, 1, g))}{seg(Math.max(xa, xc + gap), xb, lerp(1.6, 3, g), lerp(0.55, 1, g))}
    {bricks}
    {ck > 0 && ck < 1 && Array.from({ length: 8 }, (_, k) => { const a = -Math.PI / 2 + (k - 3.5) * 0.32; const r = 20 + ck * 120; return <rect key={k} x={xc + Math.cos(a) * r - 5} y={y + Math.sin(a) * r - 3} width={10} height={6} fill="#fff" opacity={1 - ck} transform={`rotate(${k * 40 + ck * 200},${xc + Math.cos(a) * r},${y + Math.sin(a) * r})`} />; })}
  </g>;
};

/** the 200 average, revealed left→right up to x = xr, drawn to the continuous index `upto` */
export const MA: React.FC<{ cam: Cam; xr: number; upto: number; o?: number; sw?: number }> = ({ cam, xr, upto, o = 1, sw = 2.6 }) => {
  const { X, Y } = mkXY(cam); const pts: string[] = [];
  for (let i = IA; i <= Math.floor(upto); i++) { if (X(i) > xr) break; pts.push(`${pts.length ? "L" : "M"}${X(i).toFixed(1)},${Y(ma(i)).toFixed(1)}`); }
  const fi = Math.floor(upto); if (upto > fi && X(upto) <= xr) pts.push(`L${X(upto).toFixed(1)},${Y(ma(upto)).toFixed(1)}`);
  else if (X(upto) > xr && pts.length) { const iu = IA + (xr - X(IA)) / cam.dx; pts.push(`L${xr.toFixed(1)},${Y(ma(iu)).toFixed(1)}`); }
  if (pts.length < 2) return null; const d = pts.join(" ");
  return <g opacity={o} clipPath="url(#tn1bC-clip)">
    <path d={d} fill="none" stroke={GOLD} strokeOpacity={0.12} strokeWidth={sw * 5} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={GOLD} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};

/** entry marker: mint arrow under candle i + small "buy" pill + white dashed entry line to the right */
export const BuyMark: React.FC<{ T: number; cam: Cam; i: number; at: number; p: number; o?: number; line?: number; pill?: boolean; pulse?: number }> = ({ T, cam, i, at, p, o = 1, line = 1, pill = true, pulse = -9 }) => {
  if (T < at) return null; const { X, Y } = mkXY(cam); const x = X(i), yl = Y(kd(i).l) + 18; const s = pop(T, at); const pu = pk(T, pulse, 0.7);
  const xe = lerp(x, PX1 - 8, rp(T, at + 0.1, 0.6, EZ) * line);
  return <g opacity={o}>
    <g clipPath="url(#tn1bC-clip)"><line x1={x} x2={xe} y1={Y(p)} y2={Y(p)} stroke="#fff" strokeOpacity={0.7} strokeWidth={2} strokeDasharray="7 6" /></g>
    <g transform={`translate(${x},${yl + 4 * Math.sin(T * 4)}) scale(${s * (1 + 0.25 * pu)})`}>
      <path d="M0,0 L-15,26 L-5,26 L-5,44 L5,44 L5,26 L15,26 Z" fill={POS} />
      {pu > 0 && <circle cx={0} cy={22} r={30 + 40 * (1 - pu)} fill="none" stroke={POS} strokeWidth={2.5} opacity={pu} />}
      {pill && <g transform="translate(0,78)"><rect x={-40} y={-20} width={80} height={38} rx={19} fill="#fff" /><text x={0} y={8} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={500} fontSize={28}>buy</text></g>}
    </g>
  </g>;
};

/** coral dashed stop line from candle i0 to x-end (e = draw) */
export const StopLine: React.FC<{ T: number; cam: Cam; i0: number; i1?: number; cut?: number; p: number; e: number; o?: number }> = ({ T, cam, i0, i1, cut = 0, p, e, o = 1 }) => {
  if (e <= 0) return null; const { X, Y } = mkXY(cam); const xa = X(i0) + Math.max(18, cam.dx * 0.45), xEnd = i1 === undefined ? PX1 - 8 : lerp(PX1 - 8, X(i1) + cam.dx * 0.5, cut); const y = Y(p);
  return <g opacity={o} clipPath="url(#tn1bC-clip)">
    <line x1={xa} x2={lerp(xa, xEnd, e)} y1={y} y2={y} stroke={NEG} strokeOpacity={0.16} strokeWidth={10} />
    <line x1={xa} x2={lerp(xa, xEnd, e)} y1={y} y2={y} stroke={NEG} strokeWidth={3} strokeDasharray="12 8" strokeDashoffset={-T * 16} />
  </g>;
};

/** stopped-out mark */
export const XMark: React.FC<{ T: number; cam: Cam; i: number; p: number; at: number; o?: number }> = ({ T, cam, i, p, at, o = 1 }) => {
  if (T < at) return null; const { X, Y } = mkXY(cam); const x = X(i), y = Y(p);
  return <g opacity={o}><g transform={`translate(${x},${y}) scale(${pop(T, at)})`}><circle r={20} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={3} /><path d="M-8,-8 L8,8 M8,-8 L-8,8" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>
    <Burst t={T} at={at} x={x} y={y} c={NEG} R={110} /></g>;
};

/** candle-count bracket above the candles: ticks under each candle from..to (from may be fractional while it stretches); reveal e (left→right). */
export const Bracket: React.FC<{ T: number; cam: Cam; from: number; to: number; y: number; e: number; o?: number; col?: string }> = ({ T, cam, from, to, y, e, o = 1, col = TEAL }) => {
  if (e <= 0) return null; const { X } = mkXY(cam); const xa = X(from) - cam.dx / 2, xb = X(to) + cam.dx / 2; const xr = lerp(xa, xb, e); const i0 = Math.ceil(from - 1e-6);
  return <g opacity={o}>
    <path d={`M${xa},${y + 16} V${y} H${xr}${e >= 1 ? ` V${y + 16}` : ""}`} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${xa},${y + 16} V${y} H${xr}${e >= 1 ? ` V${y + 16}` : ""}`} fill="none" stroke={col} strokeWidth={2.6} strokeLinejoin="round" />
    {Array.from({ length: Math.max(0, to - i0 + 1) }, (_, k) => { const i = i0 + k; const x = X(i); if (x > xr) return null;
      return <line key={i} x1={x} x2={x} y1={y + 1} y2={y + 11 + 2 * Math.sin(T * 4 + i)} stroke={col} strokeWidth={2} strokeLinecap="round" />; })}
  </g>;
};

/** ATR sub-pane: one vertical tick per candle = its range (high − low), revealed by a left→right sweep; dashed average level = "ATR". */
export const AtrPane: React.FC<{ T: number; cam: Cam; app: App; e: number; sweep: [number, number]; avgE: number; hl?: number; hlE?: number; label?: number; o?: number; pulse?: number }> =
  ({ T, cam, app, e, sweep, avgE, hl = -99, hlE = 0, label = 1e9, o = 1, pulse = -9 }) => {
  if (e <= 0) return null; const { X } = mkXY(cam); const ya = AB - ATR_AVG * AK; const pu = pk(T, pulse, 0.8);
  return <g opacity={o * e} transform={`translate(0,${(1 - e) * 40})`}>
    <rect x={PX0} y={AY0} width={PX1 - PX0} height={AY1 - AY0} rx={14} fill="rgba(4,9,13,0.5)" stroke={W(0.24)} strokeWidth={1.6} />
    <line x1={PX0 + 10} x2={PX1 - 10} y1={AB} y2={AB} stroke={W(0.18)} strokeWidth={1.2} />
    {K.map((k, j) => { const i = j + IA; const pe = prog(T, app, i); if (pe < 0.99) return null; const x = X(i); if (x < PX0 + 12 || x > PX1 - 12) return null;
      const rev = c01((T - lerp(sweep[0], sweep[1], (x - PX0) / (PX1 - PX0))) / 0.25); if (rev <= 0) return null; const hh = (k.h - k.l) * AK * rev; const isH = i === hl;
      return <g key={i}><line x1={x} x2={x} y1={AB} y2={AB - hh} stroke={LILAC} strokeOpacity={isH ? 1 : 0.75} strokeWidth={isH ? 4 + 2 * hlE : 2.4} strokeLinecap="round" />
        <circle cx={x} cy={AB - hh} r={isH ? 5 : 2.6} fill={LILAC} /></g>; })}
    {avgE > 0 && <><line x1={PX0 + 10} x2={lerp(PX0 + 10, PX1 - 10, avgE)} y1={ya} y2={ya} stroke={LILAC} strokeOpacity={0.2 + 0.3 * pu} strokeWidth={9 + 8 * pu} />
      <line x1={PX0 + 10} x2={lerp(PX0 + 10, PX1 - 10, avgE)} y1={ya} y2={ya} stroke={LILAC} strokeWidth={2.6} strokeDasharray="10 7" strokeDashoffset={-T * 12} /></>}
    <g opacity={rp(T, label - 0.05, 0.2)} transform={`translate(${PX0 + 70},${AY0 + 42}) scale(${T >= label ? pop(T, label) : 0.9})`}><text x={0} y={0} textAnchor="middle" fill={LILAC} fontFamily={display} fontSize={34} letterSpacing="0.06em">ATR</text></g>
  </g>;
};

/** trade log in the right column: icon + value per row. state: frame (row appears, dashed slot), mark (icon resolves), val (value slams). */
export const ROW_Y = [400, 535, 670];
export type RowS = { frame: number; mark: number; val: number; win?: boolean; s: string };
export const TradeRows: React.FC<{ T: number; rows: RowS[]; o?: number; fly?: number[]; to?: [number, number, number][]; frameO?: number }> = ({ T, rows, o = 1, fly = [0, 0, 0], to = [], frameO = 1 }) => <g opacity={o}>
  {rows.map((r, k) => { const fe = rp(T, r.frame, 0.45, EZ); if (fe <= 0) return null; const y = ROW_Y[k]; const me = rp(T, r.mark, 0.35); const col = r.win ? POS : NEG; const f = fly[k] ?? 0; const tgt = to[k] ?? [CX, y, 1];
    const vx = lerp(1720, tgt[0], f), vy = lerp(y + 34, tgt[1], f), vs = lerp(1, tgt[2], f);
    return <g key={k}>
      <g opacity={frameO * (1 - f)} transform={`translate(0,${(1 - fe) * 30})`}>
        <rect x={1385} y={y - 52} width={430} height={104} rx={22} fill="rgba(4,9,13,0.6)" stroke={me > 0 ? col : W(0.4)} strokeOpacity={me > 0 ? 0.6 : 0.5} strokeWidth={2} strokeDasharray={me > 0 ? undefined : "9 7"} strokeDashoffset={-T * 10} opacity={fe} />
        <g transform={`translate(1440,${y})`} opacity={fe}>
          {me <= 0 && <><circle r={30} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="5 5" /><text x={0} y={14} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} opacity={0.6 + 0.4 * Math.sin(T * 5)}>?</text></>}
          {me > 0 && <g transform={`scale(${pop(T, r.mark)})`}><circle r={30} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={3} />
            {r.win ? <Shell x={0} y={0} t={T} r={22} rings={1} col={POS} o={0.95} /> : <path d="M-11,-11 L11,11 M11,-11 L-11,11" stroke={NEG} strokeWidth={4.5} strokeLinecap="round" />}</g>}
        </g>
      </g>
      {T >= r.val && <g transform={`translate(${vx},${vy}) scale(${vs * pop(T, r.val)})`}><text x={0} y={0} textAnchor="middle" fill={col} fontFamily={display} fontSize={92} fontWeight={300} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{r.s}</text></g>}
      <Burst t={T} at={r.val} x={1440} y={y} c={col} R={110} /><Flash t={T} at={r.val} x={1720} y={y + 52} w={200} c={col} />
    </g>; })}
</g>;

/** the SCHEMATIC honesty tag (top-left, above the pane) */
export const SchemTag: React.FC<{ t: number; at?: number; o?: number }> = ({ t, at = 0, o = 1 }) => <g opacity={o}><Tag x={232} y={106} t={t} kind="schematic" at={at} /></g>;
void EIO;
