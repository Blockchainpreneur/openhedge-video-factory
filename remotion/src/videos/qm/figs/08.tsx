// QM v1 · 08_minute — the one-minute test done properly. Also exports shared pieces reused by figs/09 and figs/10:
// PFAxis (forest plot of profit factors around the 1.00 break-even line), Equity (log-scale portfolio curve + exact counter),
// Mono (the Qullamaggie monogram ring), Hit (impact rings), PHY (golden-angle points).
// Illustrative shapes carry no numbers; every printed number comes from SRC or the narration.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, fmt$, SeerCandle } from "../motifs";
import { SRC } from "../data";

// ── shared helpers ──────────────────────────────────────────────────────────
export const PHY = (n: number, sc: number, off = 0.5) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996323; const r = Math.sqrt(i + off) * sc; return [Math.cos(a) * r, Math.sin(a) * r] as const; });
/** impact rings expanding from (x,y) after `at` (fade within ~1.2 s). */
export const Hit: React.FC<{ x: number; y: number; t: number; at: number; c?: string; R?: number; n?: number }> = ({ x, y, t, at, c = C.peach, R = 220, n = 3 }) => {
  if (t < at || t > at + 1.6) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const ph = c01((t - at - k * 0.12) / 1.2); return ph > 0 && ph < 1 ? <circle key={k} cx={x} cy={y} r={20 + ph * R} fill="none" stroke={c} strokeOpacity={0.55 * (1 - ph)} strokeWidth={2.2} /> : null; })}</g>;
};
/** strike line (coral) with progress e. */
export const StrikeL = (p: { x0: number; y0: number; x1: number; y1: number; e: number; c?: string; sw?: number }) => p.e <= 0 ? null :
  <line x1={p.x0} y1={p.y0} x2={lerp(p.x0, p.x1, c01(p.e))} y2={lerp(p.y0, p.y1, c01(p.e))} stroke={p.c ?? NEG} strokeWidth={p.sw ?? 5} strokeLinecap="round" />;
export const pct = (v: number, d = 1) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(d)}%`;

/** The Qullamaggie monogram ring (no photo): tick ring + dashed inner ring + "QM" + name pill. */
export const Mono: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; name?: boolean }> = ({ t, x = 960, y = 440, r = 190, e = 1, name = true }) =>
  <g opacity={c01(e * 1.4)}>
    <TickRing x={x} y={y} r={r} t={t} n={96} major={8} e={e} spin={2} o={0.7} c={C.peach} />
    <circle cx={x} cy={y} r={r * 0.8} fill="rgba(4,9,13,0.5)" stroke={W(0.18)} strokeDasharray="2 8" />
    <text x={x} y={y + r * 0.2} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={r * 0.58} fill={C.peach} letterSpacing="-0.02em" opacity={c01(e * 2 - 0.4)}>QM</text>
    {name && <Pill x={x} y={y + r + 62} s={SRC.subject.screen} o={c01(e * 2 - 1)} />}
  </g>;

// ── PFAxis · forest plot: rows of profit factors around the gold 1.00 line. Each dot slides from 1.00 to its value and lands EXACTLY at `at`.
export type PFRow = { v: number; at: number; c: string; label?: string; labelAt?: number; ci?: [number, number]; ciAt?: number; ciLab?: boolean; size?: number; dim?: number; hideNum?: boolean; band?: [number, number] };
export const PFAxis: React.FC<{ t: number; rows: PFRow[]; lo?: number; hi?: number; q?: { at: number; above?: number; below?: number }; zone?: number; pill?: { s: string; at: number; bg?: string }; head?: { s: string; at: number }; x0?: number; x1?: number; y0?: number; y1?: number; hits?: number[] }> =
  ({ t, rows, lo = 0.6, hi = 1.2, q, zone, pill, head, x0 = 440, x1 = 1640, y0 = 300, y1 = 640, hits = [] }) => {
  const X = (v: number) => lerp(x0, x1, (v - lo) / (hi - lo)); const ax = rp(t, 0, 0.7, EIO); const base = y1 + 110;
  const ry = (i: number) => rows.length === 1 ? (y0 + y1) / 2 + 40 : lerp(y0, y1, i / (rows.length - 1));
  const z = zone === undefined ? 0 : rp(t, zone, 0.6);
  return <Svg>
    {z > 0 && <rect x={x0} y={y0 - 140} width={X(1) - x0} height={base - y0 + 140} fill={NEG} fillOpacity={0.035 * z} />}
    {dr(`M${x0 - 20},${base} L${x1 + 20},${base}`, ax, W(0.45), 1.5)}
    {Array.from({ length: Math.round((hi - lo) / 0.05) + 1 }, (_, i) => { const v = lo + i * 0.05; const maj = Math.abs((v * 10) % 1) < 0.01 || Math.abs((v * 10) % 1) > 0.99;
      return <line key={i} x1={X(v)} x2={X(v)} y1={base} y2={base + (maj ? 16 : 8)} stroke={W(0.45)} strokeWidth={1.2} opacity={ax} />; })}
    {/* break-even line */}
    <Glow d={`M${X(1)},${y0 - 150} L${X(1)},${base}`} c={GOLD} sw={2} e={rp(t, 0.15, 0.6, EIO)} />
    <Lb x={X(1)} y={base + 54} s="1.00" size={34} c={GOLD} o={rp(t, 0.4, 0.4)} />
    <Lb x={x0} y={base + 54} s="loses" size={26} c={NEG} a="start" o={rp(t, 0.5, 0.4) * 0.8} />
    <Lb x={x1} y={base + 54} s="makes money" size={26} c={POS} a="end" o={rp(t, 0.5, 0.4) * 0.8} />
    {head && <Lb x={x0 - 30} y={y0 - 110} s={head.s} size={34} c="#fff" a="start" o={rp(t, head.at, 0.4)} />}
    {hits.map((h, k) => <Hit key={k} x={X(1)} y={(y0 + y1) / 2} t={t} at={h} c={GOLD} R={420} n={3} />)}
    {rows.map((r, i) => { const y = ry(i); const m = rp(t, r.at - 0.6, 0.6, EIO); const x = t >= r.at ? X(r.v) : lerp(X(1), X(r.v), m); const on = rp(t, r.at, 0.3); const app = rp(t, r.at - 0.8, 0.3);
      const ci = r.ci ? rp(t, r.ciAt ?? r.at + 0.3, 0.6, EIO) : 0; const bd = r.band ? rp(t, r.ciAt ?? r.at + 0.3, 0.6, EIO) : 0; const o = r.dim ?? 1;
      return <g key={i} opacity={o}>
        <line x1={x0 - 20} x2={x1 + 20} y1={y} y2={y} stroke={W(0.08)} strokeDasharray="2 8" />
        {r.label && <Lb x={x0 - 40} y={y + 10} s={r.label} size={30} c={r.c} a="end" o={rp(t, r.labelAt ?? r.at - 0.8, 0.4)} />}
        {bd > 0 && r.band && <rect x={X(r.band[0])} y={y - 26} width={(X(r.band[1]) - X(r.band[0])) * bd} height={52} rx={26} fill={r.c} fillOpacity={0.1} stroke={r.c} strokeOpacity={0.35} strokeWidth={1.2} />}
        {ci > 0 && r.ci && <g>
          {dr(`M${X(r.v)},${y} L${X(r.ci[0])},${y}`, ci, r.c, 2)}{dr(`M${X(r.v)},${y} L${X(r.ci[1])},${y}`, ci, r.c, 2)}
          <line x1={X(r.ci[0])} x2={X(r.ci[0])} y1={y - 18} y2={y + 18} stroke={r.c} strokeWidth={2} opacity={c01(ci * 3 - 2)} />
          <line x1={X(r.ci[1])} x2={X(r.ci[1])} y1={y - 18} y2={y + 18} stroke={r.c} strokeWidth={2} opacity={c01(ci * 3 - 2)} />
          {r.ciLab && <><Lb x={X(r.ci[0])} y={y + 52} s={r.ci[0].toFixed(2)} size={28} c={r.c} o={c01(ci * 3 - 2)} /><Lb x={X(r.ci[1])} y={y + 52} s={r.ci[1].toFixed(2)} size={28} c={r.c} o={c01(ci * 3 - 2)} /></>}
        </g>}
        {app > 0 && <g transform={`translate(${x},${y})`} opacity={app}>
          {on > 0 && [0, 1].map((k) => { const ph = ((t - r.at) * 0.6 + k / 2) % 1; return <circle key={k} r={16 + ph * 50} fill="none" stroke={r.c} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.8} />; })}
          <circle r={14} fill={r.c} />
        </g>}
        {!r.hideNum && <Big x={X(r.v)} y={y - 40} s={r.v.toFixed(2)} size={r.size ?? 72} c={r.c} o={on} />}
      </g>; })}
    {q && (() => { const qx = X(1) + Math.sin(t * 2.4) * 160; const ya = (y0 + y1) / 2; const a = q.above === undefined ? 0 : rp(t, q.above, 0.4); const b = q.below === undefined ? 0 : rp(t, q.below, 0.4);
      return <g>
        <g transform={`translate(${qx},${ya})`} opacity={rp(t, 0.3, 0.4)}><circle r={16} fill={C.peach} /><text y={-40} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={110} fill={C.peach}>?</text></g>
        <g opacity={a}>{dr(`M${X(1) + 40},${ya + 150} L${X(1.15)},${ya + 150}`, a, POS, 3)}<path d={`M${X(1.15) - 18},${ya + 138} L${X(1.15)},${ya + 150} L${X(1.15) - 18},${ya + 162}`} fill="none" stroke={POS} strokeWidth={3} /><Lb x={X(1.09)} y={ya + 205} s="above 1.00" size={32} c={POS} /></g>
        <g opacity={b}>{dr(`M${X(1) - 40},${ya + 150} L${X(0.85)},${ya + 150}`, b, NEG, 3)}<path d={`M${X(0.85) + 18},${ya + 138} L${X(0.85)},${ya + 150} L${X(0.85) + 18},${ya + 162}`} fill="none" stroke={NEG} strokeWidth={3} /><Lb x={X(0.91)} y={ya + 205} s="below 1.00" size={32} c={NEG} /></g>
      </g>; })()}
    {pill && <Pill x={960} y={y0 - 190} s={pill.s} bg={pill.bg} o={rp(t, pill.at, 0.4)} />}
  </Svg>;
};

// ── Equity · log-scale portfolio curve from $start to $end (illustrative path), the exact counter lands at `land` and holds.
// The curve draws with the count. Optional benchmark curve (white), drawdown bracket, and tags in the number column.
export type EqTag = { s: string; at: number; y: number; c?: string; size?: number; pill?: boolean };
export const Equity: React.FC<{ t: number; end: number; from: number; land: number; c: string; peak?: number; pu?: number; lo?: number; hi?: number; seed?: number;
  dd?: { at: number; s: string }; bench?: { end: number; from: number; land: number; label: string; labAt: number }; tags?: EqTag[]; hit?: number; bump?: { u: number; m: number } }> =
  ({ t, end, from, land, c, peak, pu = 0.25, lo = 0.2, hi = 2.6, seed = 4, dd, bench, tags = [], hit, bump }) => {
  const S = SRC.realPortfolio.start; const X0 = 220, X1 = 1180, YT = 210, YB = 800;
  const Y = (m: number) => lerp(YB, YT, (Math.log(m) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))); const X = (u: number) => lerp(X0, X1, u);
  const N = 140; const R = rng(seed); const wig = Array.from({ length: N + 1 }, () => (R() - 0.5));
  for (let k = 0; k < 2; k++) for (let i = 1; i < N; i++) wig[i] = (wig[i - 1] + wig[i] + wig[i + 1]) / 3;
  const L = (m: number) => Math.log(m); const eM = end / S; const pk = peak ?? Math.max(1, eM);
  const vals = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; let v: number;
    if (bump) { const s = (u - bump.u) / 0.07; v = lerp(0, L(eM), u) + L(bump.m) * (1 / (1 + Math.exp(-s))) - L(bump.m) * u; }
    else if (u <= pu) v = lerp(0, L(pk), Math.sin((u / pu) * Math.PI / 2));
    else { const w = (u - pu) / (1 - pu); v = lerp(L(pk), L(eM), Math.pow(w, 0.85)); }
    return v + wig[i] * 0.22 * Math.sin(Math.PI * u) * (Math.log(hi / lo) / 2.6); });
  const pts = vals.map((v, i) => [X(i / N), Y(Math.exp(v))] as const);
  const e = t >= land ? 1 : rp(t, from, land - from, EIO); const shown = Math.max(1, Math.round(N * e));
  const val = count(t, from, land - from, end, S); const landed = t >= land;
  const ax = rp(t, 0, 0.6);
  // drawdown: max peak-to-trough on the drawn path
  let bi = 0, bp = 0, bt = 0, best = 0; let pi = 0; for (let i = 0; i <= N; i++) { if (vals[i] > vals[pi]) pi = i; const d = vals[pi] - vals[i]; if (d > best) { best = d; bp = pi; bt = i; bi = i; } } void bi;
  const ddE = dd ? rp(t, dd.at - 0.5, 0.6, EIO) : 0;
  const bE = bench ? (t >= bench.land ? 1 : rp(t, bench.from, bench.land - bench.from, EIO)) : 0;
  const bpts = bench ? Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [X(u), Y(Math.exp(lerp(0, L(bench.end / S), u) + wig[(i + 37) % N] * 0.3 * Math.sin(Math.PI * u)))] as const; }) : [];
  return <Svg>
    {/* axes */}
    {dr(`M${X0},${YT - 20} L${X0},${YB} L${X1 + 20},${YB}`, ax, W(0.35), 1.4)}
    <line x1={X0} x2={X1} y1={Y(1)} y2={Y(1)} stroke={W(0.3)} strokeDasharray="3 8" opacity={ax} />
    <Lb x={X0 + 10} y={Y(1) - 16} s="$100,000" size={28} c="#fff" a="start" o={ax} />
    <Lb x={X0} y={YB + 44} s="2018" size={26} o={ax} a="start" /><Lb x={X1} y={YB + 44} s="2026" size={26} o={ax} a="end" />
    {Array.from({ length: 9 }, (_, k) => <line key={k} x1={X(k / 8.4)} x2={X(k / 8.4)} y1={YB} y2={YB + 10} stroke={W(0.4)} opacity={ax} />)}
    {/* benchmark */}
    {bE > 0 && <g><Glow d={path(bpts.slice(0, Math.max(1, Math.round(N * bE)) + 1))} c="#fff" sw={1.8} o={0.85} />
      <Lb x={X1 - 10} y={bpts[N][1] - 26} s={bench!.label} size={28} c="#fff" a="end" o={rp(t, bench!.labAt, 0.4)} /></g>}
    {/* curve */}
    <Glow d={path(pts.slice(0, shown + 1))} c={c} sw={2.6} />
    <circle cx={pts[shown][0]} cy={pts[shown][1]} r={8} fill={c} opacity={e > 0 ? 1 : 0} />
    {hit !== undefined && <Hit x={pts[shown][0]} y={pts[shown][1]} t={t} at={hit} c={c} R={200} />}
    {landed && <Hit x={pts[N][0]} y={pts[N][1]} t={t} at={land} c={c} R={160} n={2} />}
    {/* drawdown bracket */}
    {ddE > 0 && dd && <g opacity={ddE}>
      <circle cx={pts[bp][0]} cy={pts[bp][1]} r={7} fill="none" stroke={GOLD} strokeWidth={2} />
      <circle cx={pts[bt][0]} cy={pts[bt][1]} r={7} fill="none" stroke={NEG} strokeWidth={2} />
      {dr(`M${pts[bp][0]},${pts[bp][1]} L${pts[bt][0] + 0},${pts[bp][1]}`, ddE, W(0.4), 1.2, { strokeDasharray: "3 6" })}
      {dr(`M${pts[bt][0]},${pts[bp][1]} L${pts[bt][0]},${pts[bt][1]}`, ddE, NEG, 2)}
      <Lb x={pts[bt][0] - 18} y={lerp(pts[bp][1], pts[bt][1], 0.5) + 12} s={dd.s} size={44} c={NEG} a="end" o={rp(t, dd.at, 0.3)} w={300} />
    </g>}
    {/* number column */}
    <Big x={1540} y={330} s={fmt$(val)} size={118} c={landed ? c : "#fff"} />
    {tags.map((g, k) => { const o = rp(t, g.at, 0.35); return g.pill ? <Pill key={k} x={1540} y={g.y} s={g.s} bg={g.c} size={g.size ?? 30} o={o} /> : <Big key={k} x={1540} y={g.y} s={g.s} size={g.size ?? 64} c={g.c ?? "#fff"} o={o} />; })}
  </Svg>;
};

// ── entry · the real one-minute entry: minute candles of the first 45 minutes; the 5-minute opening-range box; BUY above its high;
// the stop = the running low of the day so far (coral staircase) frozen at the entry minute; then checked minute by minute (cursor).
// b = [buy, first, five, low, far, exact, checked, minuteBy]
const MIN = 46; const ORH = 1, ORL = -1;
const CANDLES = (() => { const R = rng(77); const out: { o: number; c: number; h: number; l: number }[] = []; let p = 0;
  const tgt = (i: number) => i < 5 ? Math.sin(i * 1.7) * 0.7 : i < 9 ? lerp(-0.2, -1.35, (i - 5) / 3) : i < 12 ? lerp(-1.2, 1.4, (i - 8) / 3) : i < 28 ? 1.4 + (i - 12) * 0.16 + Math.sin(i * 0.9) * 0.35 : i < 33 ? lerp(4, 2.2, (i - 28) / 4) : 2.2 + (i - 33) * 0.2 + Math.sin(i) * 0.3;
  for (let i = 0; i < MIN; i++) { const o = p; const c = tgt(i) + (R() - 0.5) * 0.25; const h = Math.max(o, c) + 0.1 + R() * 0.25; const l = Math.min(o, c) - 0.1 - R() * 0.25; out.push({ o, c, h: i < 5 ? Math.min(h, ORH) : h, l: i < 5 ? Math.max(l, ORL) : l }); p = c; }
  out[2].h = ORH; out[4].l = ORL; return out; })();
const ENTRY = CANDLES.findIndex((k, i) => i >= 5 && k.h > ORH + 0.05);
export const MinuteEntry: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBuy, bFirst, bFive, bLow, bFar, bExact, bCheck, bMin] = b;
  const X0 = 300, X1 = 1640, YM = 470, K = 62; const cw = (X1 - X0) / MIN; const X = (i: number) => X0 + (i + 0.5) * cw; const Y = (v: number) => YM - v * K;
  // reveal: minutes 0..4 by bFirst, 5..ENTRY by bFive+0.8, the rest follows the minute-by-minute cursor from bCheck
  const rev = t < bFive ? lerp(0, 5, rp(t, 0.1, Math.max(0.5, bFirst - 0.1))) : t < bCheck ? lerp(5, ENTRY + 1, rp(t, bFive + 0.2, 0.9, EIO)) : lerp(ENTRY + 1, MIN, rp(t, bCheck, Math.max(1, bMin - bCheck + 1.0), (x) => x));
  const nShow = Math.floor(rev); const box = rp(t, bFirst - 0.2, 0.5, EIO); const hiL = rp(t, bBuy, 0.6, EIO);
  let runLow = 99; const stair: [number, number][] = []; for (let i = 0; i <= ENTRY; i++) { runLow = Math.min(runLow, CANDLES[i].l); stair.push([X(i) - cw / 2, Y(runLow)], [X(i) + cw / 2, Y(runLow)]); }
  const stop = runLow; const sE = rp(t, bLow, 0.6, EIO); const far = rp(t, bFar, 0.8, EIO); const ex = rp(t, bExact, 0.4); const buyOn = nShow > ENTRY;
  const cur = Math.min(MIN - 1, Math.max(ENTRY, nShow - 1)); const chk = t >= bCheck;
  return <Svg>
    {/* minute ticks along the base (one per minute) */}
    {Array.from({ length: MIN }, (_, i) => <line key={i} x1={X(i)} x2={X(i)} y1={800} y2={i % 5 === 0 ? 822 : 810} stroke={chk && i > ENTRY && i <= cur ? POS : W(0.35)} strokeWidth={chk && i > ENTRY && i <= cur ? 2.4 : 1.2} />)}
    <Lb x={X(0)} y={862} s="9:30" size={26} a="middle" />
    <Lb x={X(5) - cw / 2} y={862} s="9:35" size={26} o={box} />
    {/* opening-range box */}
    {box > 0 && <g opacity={box}>
      <rect x={X(0) - cw / 2 - 6} y={Y(ORH) - 6} width={(5 * cw + 12) * box} height={Y(ORL) - Y(ORH) + 12} rx={6} fill={GOLD} fillOpacity={0.05} stroke={GOLD} strokeWidth={2} />
      <Lb x={X(2)} y={Y(ORH) - 40} s="5 min" size={34} c={GOLD} o={rp(t, bFive, 0.3)} />
    </g>}
    {/* high of the opening range extends → buy line */}
    {hiL > 0 && dr(`M${X(0) - cw / 2},${Y(ORH)} L${X1},${Y(ORH)}`, hiL, GOLD, 1.6, { strokeDasharray: "6 8" })}
    {/* candles */}
    {CANDLES.slice(0, nShow).map((k, i) => { const up = k.c >= k.o; const col = i < 5 ? "#fff" : up ? POS : NEG;
      return <g key={i} opacity={0.95}>
        <line x1={X(i)} x2={X(i)} y1={Y(k.h)} y2={Y(k.l)} stroke={col} strokeWidth={1.6} strokeOpacity={0.8} />
        <rect x={X(i) - cw * 0.3} y={Y(Math.max(k.o, k.c))} width={cw * 0.6} height={Math.max(2, Math.abs(k.c - k.o) * K)} rx={2} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={1.6} />
      </g>; })}
    {/* running low so far (coral staircase) → frozen stop line */}
    {far > 0 && dr(path(stair), far, NEG, 2, { strokeOpacity: 0.7 })}
    {sE > 0 && <g opacity={sE}>{dr(`M${X(ENTRY)},${Y(stop) + 8} L${X1},${Y(stop) + 8}`, sE, NEG, 2.6, { strokeDasharray: "10 7" })}
      <Lb x={X1} y={Y(stop) + 52} s="stop · low so far" size={30} c={NEG} a="end" /></g>}
    {/* entry minute */}
    {ex > 0 && <g opacity={ex}><line x1={X(ENTRY)} x2={X(ENTRY)} y1={170} y2={800} stroke={GOLD} strokeWidth={1.5} strokeDasharray="3 6" /><Lb x={X(ENTRY)} y={150} s="that minute" size={28} c={GOLD} /></g>}
    {buyOn && <g transform={`translate(${X(ENTRY)},${Y(ORH)})`}>
      <Hit x={0} y={0} t={t} at={bFive + 1.0} c={POS} R={160} />
      <circle r={11} fill={POS} /><Pill x={0} y={-62} s="BUY" bg={POS} size={28} />
    </g>}
    {/* minute-by-minute check cursor */}
    {chk && cur > ENTRY && <g>
      <line x1={X(cur)} x2={X(cur)} y1={200} y2={800} stroke={W(0.55)} strokeWidth={1.5} />
      <circle cx={X(cur)} cy={Y(stop) + 8} r={7} fill="none" stroke={POS} strokeWidth={2} />
      <Lb x={Math.min(X(cur), 1560)} y={190} s="checked" size={28} c={POS} />
    </g>}
  </Svg>;
};

// ── n + win · 4,621 trades as a golden-angle sunflower (1 dot = 10 trades); the counter lands on "twenty-one"; 25.8 % turn mint on "eight".
const SUN = PHY(462, 15.5, 2);
const SUNR = (() => { const R = rng(9); return SUN.map(() => R()); })();
export const Trades: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [land, winAt, winLand] = b; const cx = 700, cy = 450; const n = count(t, 0.05, land - 0.05, SRC.minute.trades); const shown = Math.round(SUN.length * n / SRC.minute.trades);
  const w = winAt > 0 ? rp(t, winAt, winLand - winAt, EIO) : 0; const wp = t >= winLand ? SRC.minute.winPct : lerp(0, SRC.minute.winPct, w);
  return <Svg>
    <TickRing x={cx} y={cy} r={370} t={t} n={120} major={10} o={0.45} e={rp(t, 0, 0.8)} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 2})`}>
      {SUN.slice(0, shown).map(([x, y], i) => { const win = SUNR[i] < (SRC.minute.winPct / 100) * w;
        return <circle key={i} cx={x} cy={y} r={win ? 5.2 : 4} fill={win ? POS : "#fff"} opacity={win ? 1 : 0.55} />; })}
    </g>
    <Big x={1440} y={420} s={Math.round(n).toLocaleString("en-US")} size={130} c="#fff" />
    <Lb x={1440} y={485} s="trades · 1-minute" size={30} c={W(0.75)} o={rp(t, 0.3, 0.4)} />
    <Pill x={1440} y={560} s="1 dot = 10 trades" size={26} o={rp(t, land, 0.4)} />
    {winAt > 0 && <g opacity={rp(t, winAt, 0.3)}>
      <Big x={1440} y={720} s={`${wp.toFixed(1)}%`} size={110} c={POS} />
      <Lb x={1440} y={780} s="winners" size={32} c={POS} />
    </g>}
  </Svg>;
};

// ── same · 28.5 % stopped out the same day: a day ring (390 minute ticks) with a coral sector that counts to 28.5 % on "five". Keeps "PF 0.83" in view.
export const SameDay: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 760, cy = 450, r = 280; const p = count(t, 0.1, b[0] - 0.1, SRC.minute.sameDayStopPct); const u = p / 100;
  const a0 = -Math.PI / 2, a1 = a0 + u * Math.PI * 2; const big = u > 0.5 ? 1 : 0;
  const arc = `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.2)} strokeWidth={1.2} />
    {Array.from({ length: 130 }, (_, i) => { const a = (i / 130) * Math.PI * 2 - Math.PI / 2; const L = i % 13 === 0 ? 22 : 10; return <line key={i} x1={cx + Math.cos(a) * (r + 14)} y1={cy + Math.sin(a) * (r + 14)} x2={cx + Math.cos(a) * (r + 14 + L)} y2={cy + Math.sin(a) * (r + 14 + L)} stroke={W(0.4)} strokeWidth={1} />; })}
    <Glow d={arc} c={NEG} sw={6} />
    <Hit x={cx + Math.cos(a1) * r} y={cy + Math.sin(a1) * r} t={t} at={b[0]} c={NEG} R={140} n={2} />
    <Big x={cx} y={cy + 30} s={`${p.toFixed(1)}%`} size={120} c={t >= b[0] ? NEG : "#fff"} />
    <Lb x={cx} y={cy + 92} s="stopped out" size={30} c={W(0.75)} />
    <Pill x={cx} y={cy + r + 110} s="same day" o={rp(t, b[1], 0.4)} />
    <g opacity={0.9}><Lb x={1500} y={300} s="profit factor" size={28} /><Big x={1500} y={400} s={SRC.minute.pf.toFixed(2)} size={96} c={NEG} /></g>
  </Svg>;
};

// ── res · New Year's resolutions: a 12-month calendar ring; January lights, a mint resolution arc starts, and breaks almost at once.
export const Resolution: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, r = 300; const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]; const jan = rp(t, b[0], 0.4); const brk = rp(t, b[1], 0.3);
  const ang = (k: number) => -Math.PI / 2 + (k / 12) * Math.PI * 2; const run = lerp(0, 0.06, rp(t, b[0] + 0.1, 0.5));
  const arc = (u: number) => { const a0 = ang(0), a1 = ang(u * 12); return `M${cx + Math.cos(a0) * (r - 50)},${cy + Math.sin(a0) * (r - 50)} A${r - 50},${r - 50} 0 0 1 ${cx + Math.cos(a1) * (r - 50)},${cy + Math.sin(a1) * (r - 50)}`; };
  return <Svg>
    <TickRing x={cx} y={cy} r={r} t={t} n={365} major={30} o={0.4} e={rp(t, 0, 0.8)} spin={0} />
    {M.map((m, k) => <Lb key={k} x={cx + Math.cos(ang(k)) * (r + 60)} y={cy + Math.sin(ang(k)) * (r + 60) + 10} s={m} size={30} c={k === 0 ? GOLD : W(0.55)} o={rp(t, 0.1 + k * 0.03, 0.3)} />)}
    {jan > 0 && <circle cx={cx + Math.cos(ang(0)) * r} cy={cy + Math.sin(ang(0)) * r} r={12} fill={GOLD} opacity={jan} />}
    {jan > 0 && <Glow d={arc(run)} c={brk > 0 ? NEG : POS} sw={4} />}
    {brk > 0 && <Hit x={cx + Math.cos(ang(run * 12)) * (r - 50)} y={cy + Math.sin(ang(run * 12)) * (r - 50)} t={t} at={b[1]} c={NEG} R={120} n={2} />}
    <text x={cx} y={cy + 50} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150} fill={W(0.85)} opacity={rp(t, 0.2, 0.5)}>1/1</text>
  </Svg>;
};

// ── port · same portfolio, same sizing: an account ring with a gold 20 % sector (max per stock) and a tiny mint 0.25 % risk arc.
export const Sizing: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 440, r = 280; const s1 = rp(t, b[0], 0.7, EIO), s2 = rp(t, b[1], 0.6, EIO);
  const arc = (u0: number, u1: number, rr: number) => { const a0 = -Math.PI / 2 + u0 * Math.PI * 2, a1 = -Math.PI / 2 + u1 * Math.PI * 2; return `M${cx + Math.cos(a0) * rr},${cy + Math.sin(a0) * rr} A${rr},${rr} 0 ${u1 - u0 > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * rr},${cy + Math.sin(a1) * rr}`; };
  return <Svg>
    <TickRing x={cx} y={cy} r={r} t={t} n={100} major={10} o={0.55} e={rp(t, 0, 0.8)} spin={2} />
    <circle cx={cx} cy={cy} r={r - 40} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    {s1 > 0 && <Glow d={arc(0, 0.2 * s1, r - 40)} c={GOLD} sw={5} />}
    {s2 > 0 && <Glow d={arc(0.5, 0.5 + 0.0025 * 4 * s2, r - 80)} c={POS} sw={8} />}
    <Lb x={cx + 330} y={cy - 220} s={`max ${SRC.buggyPortfolio.maxPosPct}% per stock`} size={30} c={GOLD} a="start" o={s1} />
    <Lb x={cx} y={cy + r + 70} s={`risk ${SRC.buggyPortfolio.riskPct}% per trade`} size={30} c={POS} o={s2} />
    <Big x={cx} y={cy + 30} s="$100,000" size={90} o={rp(t, 0.2, 0.5)} />
  </Svg>;
};

// ── zero · zero slippage: a buy→sell pair with two coral 0.2 % bites; on "zero" the bites vanish; "Citadel Securities" pill (joke, small);
// then the curve still falls: −1.9 %/yr lands on "nine". b = [free, still, land]  (spec starts ON "zero")
export const ZeroSlip: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bCit, bFree, bStill, bLand] = b; const gone = rp(t, 0.15, 0.6, EIO); const cit = rp(t, bCit, 0.4); const st = rp(t, bStill, 0.6);
  const ax = 520, bx = 1400, y = 330; const arc = `M${ax},${y} C${ax + 250},${y - 220} ${bx - 250},${y - 220} ${bx},${y}`;
  const N = 100; const R = rng(21); let w = 0; const fall = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; w = w * 0.85 + (R() - 0.5) * 0.6; return [lerp(320, 1200, u), 640 + u * 110 + w * 24 * Math.sin(Math.PI * u)] as const; });
  const fe = rp(t, bStill, bLand - bStill, EIO);
  return <Svg>
    <g opacity={1 - 0.6 * st}>
      <Glow d={arc} c="#fff" sw={2} />
      <circle cx={ax} cy={y} r={12} fill={POS} /><circle cx={bx} cy={y} r={12} fill="#fff" />
      <Lb x={ax} y={y + 56} s="buy" size={30} c={POS} /><Lb x={bx} y={y + 56} s="sell" size={30} />
      {[ax, bx].map((x, k) => <g key={k} opacity={1 - gone} transform={`translate(${x + (k ? -40 : 40)},${y - 40}) scale(${1 - 0.5 * gone})`}>
        <path d="M-18,0 A18,18 0 0 1 18,0" fill="none" stroke={NEG} strokeWidth={4} /><Lb x={0} y={-30} s={`−${SRC.data.slippagePct}%`} size={28} c={NEG} />
      </g>)}
      <Big x={960} y={y + 10} s="0%" size={110} c="#fff" o={gone} />
      <Lb x={960} y={y + 60} s="slippage" size={30} o={gone} />
      <g opacity={cit}><Pill x={960} y={y + 150} s="Citadel Securities" size={26} /><Lb x={960} y={y + 210} s="$0" size={34} c={GOLD} o={rp(t, bFree, 0.4)} /></g>
    </g>
    {st > 0 && <g opacity={st}>
      <line x1={320} x2={1200} y1={640} y2={640} stroke={W(0.3)} strokeDasharray="3 8" />
      <Glow d={path(fall.slice(0, Math.max(1, Math.round(N * fe)) + 1))} c={NEG} sw={2.4} />
      <Big x={1520} y={730} s={pct(SRC.realPortfolio.zeroSlipCagr) + " / yr"} size={84} c={NEG} o={rp(t, bLand, 0.3)} />
    </g>}
  </Svg>;
};

// ── line + knew · the villain: one line of code that knew how the day would end (SeerCandle reveal), "$376,922" struck.
// b = [seventy-six (strike), line (</>), knew (reveal)]
export const SeerLine: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const s = rp(t, b[0], 0.5, EIO); const code = rp(t, b[1], 0.4); const rv = rp(t, b[2], 1.0, EIO);
  return <Svg>
    <SeerCandle x={1340} y={450} s={270} t={t} e={rp(t, 0, 0.8)} entry={0.18} reveal={rv} />
    <Big x={560} y={400} s={fmt$(SRC.buggyPortfolio.end)} size={120} c={POS} o={rp(t, 0, 0.4) * (1 - 0.45 * s)} />
    <StrikeL x0={300} y0={390} x1={820} y1={340} e={s} sw={6} />
    <g opacity={code}>
      <text x={560} y={600} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={96} fill="#fff">{"</>"}</text>
      <Pill x={560} y={690} s="1 line" size={30} />
    </g>
    <Hit x={1340} y={585} t={t} at={b[2]} c={NEG} R={240} />
  </Svg>;
};

void EZ;
