// claude1 · 07_learn — Q4 "Did it learn anything?"
//  · Scatter100: 100 proposals (in-sample Sharpe →, vault Sharpe ↑). Dot positions ILLUSTRATIVE but the counts are exact by construction:
//    76 right of x = 1 · 0 above y = 1 · 62 above buy & hold 0.35 · 23 above the pick 0.645 · pick (1.25, 0.645) · round 0 (0.955, 0.815). corr ≈ 0.35.
//  · Spiral100: the 100 rounds on an Archimedean spiral; round 0 (centre) holds the best vault score 0.815 (in-sample 0.955).
//  · MeetRing: a hundred rounds of thinking around an oval table; the best idea sits before the start tick.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { SV, Tx, Pill, glowPath } from "../story";
import { SRC } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
const f1 = (v: number) => v.toFixed(1);

// ───────── the 100 proposals (counts by construction; copula rank-matching gives corr ≈ 0.35)
type Dot = { x: number; y: number; round: number; kind: "other" | "pick" | "r0" };
export const DOTS: Dot[] = (() => {
  const r = rng(555); const g = () => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const span = (n: number, a: number, b: number) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n);
  // others: 38 below buy & hold · 38 between buy & hold and the pick · 22 above the pick (round 0 is the 23rd)
  const ys = [...span(38, -0.3, 0.33), ...span(38, 0.37, 0.63), ...span(22, 0.66, 0.795)];
  // others: 23 left of x = 1 (round 0 is the 24th) · 75 right of x = 1 (the pick is the 76th)
  const xs = [...span(23, 0.55, 0.985), ...span(75, 1.01, 1.235)];
  const rho = 0.45; const z = Array.from({ length: 98 }, () => { const a = g(), e = g(); return [a, rho * a + Math.sqrt(1 - rho * rho) * e]; });
  const rx = z.map((p, i) => [p[0], i]).sort((a, b) => a[0] - b[0]); const ry = z.map((p, i) => [p[1], i]).sort((a, b) => a[0] - b[0]);
  const P: [number, number][] = Array.from({ length: 98 }, () => [0, 0]); rx.forEach(([, i], k) => { P[i][0] = xs[k]; }); ry.forEach(([, i], k) => { P[i][1] = ys[k]; });
  // rounds: 0 = round 0, pick = round 57; others shuffled into the rest
  const rounds = Array.from({ length: 100 }, (_, i) => i).filter((k) => k !== 0 && k !== 57); for (let i = rounds.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rounds[i], rounds[j]] = [rounds[j], rounds[i]]; }
  const out: Dot[] = P.map(([x, y], i) => ({ x, y, round: rounds[i], kind: "other" }));
  out.push({ x: SRC.isSharpe, y: SRC.claude, round: 57, kind: "pick" }, { x: SRC.bestHoldIS, y: SRC.bestHold, round: SRC.bestHoldRound, kind: "r0" });
  return out;
})();
const countsOk = () => DOTS.filter((d) => d.x > 1).length === SRC.isAbove1 && DOTS.filter((d) => d.y > 1).length === SRC.holdAbove1 && DOTS.filter((d) => d.y > SRC.bh).length === SRC.beatBH && DOTS.filter((d) => d.y > SRC.claude).length === SRC.beatPick;
const FIT = (() => { const n = DOTS.length, mx = DOTS.reduce((s, d) => s + d.x, 0) / n, my = DOTS.reduce((s, d) => s + d.y, 0) / n; let sxy = 0, sxx = 0; DOTS.forEach((d) => { sxy += (d.x - mx) * (d.y - my); sxx += (d.x - mx) ** 2; }); return { mx, my, b: sxy / sxx }; })();

// plot frame
const PX0 = 230, PX1 = 1290, PY0 = 830, PY1 = 170; const XMIN = 0.4, XMAX = 1.35, YMIN = -0.35, YMAX = 1.25;
const X = (v: number) => PX0 + (v - XMIN) / (XMAX - XMIN) * (PX1 - PX0); const Y = (v: number) => PY0 - (v - YMIN) / (YMAX - YMIN) * (PY0 - PY1);

const Burst: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number; c?: string; d?: number }> = ({ t, at, x, y, r0 = 30, r1 = 160, c = NEG, d = 0.8 }) => {
  const u = c01((t - at) / d); if (u <= 0 || u >= 1) return null; return <circle cx={x} cy={y} r={lerp(r0, r1, u)} fill="none" stroke={c} strokeWidth={4 * (1 - u) + 1} opacity={1 - u} />;
};
/** Counter that lands on `v` at `land` and holds. */
const count = (t: number, from: number, land: number, v: number, d = 0) => { const u = rp(t, from, Math.max(0.05, land - from), EIO); return (u >= 1 ? v : v * u).toFixed(d); };

/** b = { axes, xlab, ylab, diag, corr, corrLand, s76, s76Land, gt1, zero, none, s62, s62Land, s23, s23Land } (spec-local s). */
export const Scatter100: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  if (!countsOk()) throw new Error("07 scatter counts drift from SRC");
  const ax = rp(t, 0, 0.8, EIO);
  const e76 = rp(t, b.s76, 0.5), off76 = rp(t, b.s62, 0.5); const zl = rp(t, b.zero, 0.7, EIO); const none = rp(t, b.none, 0.25);
  const e62 = rp(t, b.s62, 0.6, EIO), e23 = rp(t, b.s23, 0.6, EIO); const cr = rp(t, b.corr, 1.0, EIO); const dg = rp(t, b.diag, 0.9, EIO);
  const scanX = lerp(PX0, PX1, ((t - b.zero) / 2.4) % 1);
  const rows: [number, string, string, string, number][] = [ // [y, number, label, colour, start]
    [250, count(t, b.corr + 0.1, b.corrLand, SRC.corr, 2), "corr", C.peach, b.corr],
    [395, count(t, b.s76 + 0.1, b.s76Land, SRC.isAbove1), "Sharpe > 1", "#fff", b.s76],
    [540, "0", "vault > 1", NEG, b.none],
    [685, count(t, b.s62 + 0.1, b.s62Land, SRC.beatBH), "> buy & hold", POS, b.s62],
    [830, count(t, b.s23 + 0.1, b.s23Land, SRC.beatPick), "> pick", GOLD, b.s23],
  ];
  const fitY = (x: number) => lerp(FIT.my, FIT.my + FIT.b * (x - FIT.mx), cr);
  return <SV>
    {/* faint dotted grid */}
    {Array.from({ length: 9 }, (_, i) => <line key={`gx${i}`} x1={X(0.45 + i * 0.1)} x2={X(0.45 + i * 0.1)} y1={PY1} y2={PY0} stroke={W(0.05)} strokeDasharray="2 8" opacity={ax} />)}
    {Array.from({ length: 8 }, (_, i) => <line key={`gy${i}`} y1={Y(-0.2 + i * 0.2)} y2={Y(-0.2 + i * 0.2)} x1={PX0} x2={PX1} stroke={W(0.05)} strokeDasharray="2 8" opacity={ax} />)}
    {/* axes */}
    <path d={`M${PX0},${PY1} L${PX0},${PY0} L${lerp(PX0, PX1, ax)},${PY0}`} fill="none" stroke={W(0.5)} strokeWidth={2} />
    <Tx x={PX0 - 18} y={Y(0) + 9} s="0" size={26} c={W(0.55)} a="end" o={ax} /><Tx x={PX0 - 18} y={Y(1) + 9} s="1" size={26} c={W(0.55)} a="end" o={ax} />
    <Tx x={X(1)} y={PY0 + 38} s="1" size={26} c={W(0.55)} o={ax} />
    <g opacity={rp(t, b.xlab, 0.5)}><Pill x={(PX0 + X(1)) / 2} y={PY0 + 46} s="in-sample Sharpe" size={24} /></g>
    <g opacity={rp(t, b.ylab, 0.5)} transform={`translate(${PX0 - 70},${(PY0 + PY1) / 2}) rotate(-90)`}><Pill x={0} y={0} s="vault Sharpe" size={24} /></g>
    {/* y = x: perfect generalisation */}
    {dg > 0 && <g>{glowPath(`M${X(0.4)},${Y(0.4)} L${X(lerp(0.4, 1.25, dg))},${Y(lerp(0.4, 1.25, dg))}`, W(0.7), 1.6)}<Tx x={X(1.25) - 10} y={Y(1.25) + 44} s="y = x" size={28} c={W(0.75)} a="end" o={dg} /></g>}
    {/* x = 1 and the 76 */}
    <g opacity={e76 * (1 - 0.6 * off76)}>
      <rect x={X(1)} y={PY1} width={PX1 - X(1)} height={PY0 - PY1} fill="#fff" opacity={0.035} />
      {glowPath(`M${X(1)},${PY0} L${X(1)},${lerp(PY0, PY1, e76)}`, "#fff", 1.6)}
    </g>
    {/* y = 1 and the empty band above it */}
    {zl > 0 && <g>
      <rect x={PX0} y={PY1} width={(PX1 - PX0) * zl} height={Y(1) - PY1} fill={NEG} opacity={0.05 + 0.18 * none * c01(1 - (t - b.none) / 1.2) + 0.03 * none} />
      {glowPath(`M${PX0},${Y(1)} L${lerp(PX0, PX1, zl)},${Y(1)}`, NEG, 2.2)}
      {none < 1 && t > b.zero + 0.7 && <line x1={scanX} x2={scanX} y1={PY1} y2={Y(1)} stroke={NEG} strokeOpacity={0.6} strokeWidth={2} />}
      <Burst t={t} at={b.none} x={(PX0 + PX1) / 2} y={(PY1 + Y(1)) / 2} r0={20} r1={260} c={NEG} />
    </g>}
    {/* buy & hold 0.35 and the pick 0.645 */}
    {e62 > 0 && <g>{glowPath(`M${PX0},${Y(SRC.bh)} L${lerp(PX0, PX1, e62)},${Y(SRC.bh)}`, POS, 2)}<Tx x={PX0 + 14} y={Y(SRC.bh) + 34} s={`buy & hold ${SRC.bhTxt}`} size={26} c={POS} a="start" o={e62} /></g>}
    {e23 > 0 && <g>{glowPath(`M${PX0},${Y(SRC.claude)} L${lerp(PX0, PX1, e23)},${Y(SRC.claude)}`, GOLD, 2)}<Tx x={PX0 + 14} y={Y(SRC.claude) - 16} s={`pick ${SRC.claudeTxt}`} size={26} c={GOLD} a="start" o={e23} /></g>}
    {/* fitted line (the correlation) */}
    {cr > 0 && glowPath(`M${X(0.5)},${Y(fitY(0.5))} L${X(1.3)},${Y(fitY(1.3))}`, C.peach, 2.4, rp(t, b.corr, 0.4) * (1 - 0.6 * e76))}
    {/* the dots */}
    {DOTS.map((d, i) => { const ap = rp(t, 0.15 + d.round * 0.022, 0.3); if (ap <= 0) return null;
      const right = d.x > 1, bh = d.y > SRC.bh, pk = d.y > SRC.claude;
      let col = "#fff", o = 0.75;
      if (e76 > 0 && off76 < 1) { o = lerp(o, right ? 0.95 : 0.25, e76 * (1 - off76)); }
      if (e62 > 0) { const s = rp(t, b.s62 + 0.2 + (1 - (d.y - YMIN) / (YMAX - YMIN)) * 0.4, 0.3); if (bh && s > 0.5) col = POS; o = lerp(o, bh ? 0.95 : 0.25, s); }
      if (e23 > 0) { const s = rp(t, b.s23 + 0.25, 0.4); if (pk && s > 0.5) col = GOLD; if (!pk && s > 0.5 && d.kind !== "pick") o = lerp(o, 0.3, s); }
      if (d.kind === "pick" && e23 > 0) { col = NEG; o = 1; }
      const x = X(d.x), y = Y(d.y); const rr = 7 + 4 * c01(1 - (t - 0.15 - d.round * 0.022) / 0.3);
      return <g key={i} opacity={ap}>
        <circle cx={x} cy={y} r={rr * 2.1} fill={col} opacity={0.1 * o} />
        <circle cx={x} cy={y} r={rr} fill={col} opacity={o} />
        {d.kind === "pick" && e23 > 0 && <circle cx={x} cy={y} r={18 + 3 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2} opacity={e23} />}
      </g>; })}
    {/* the running tally */}
    {rows.map(([y, s, lab, col, st], i) => { const o = rp(t, st, 0.4); if (o <= 0) return null; const hit = i === 2 ? 1 + 0.25 * c01(1 - (t - b.none) / 0.5) : 1;
      return <g key={i} opacity={o} transform={`translate(${1540},${y}) scale(${hit})`}>
        <Tx x={0} y={0} s={s} size={92} c={col} w={300} a="end" />
        <Tx x={22} y={-26} s={lab} size={30} c={W(0.8)} a="start" />
        <line x1={22} x2={22 + 40 * o} y1={-12} y2={-12} stroke={col} strokeWidth={2} />
      </g>; })}
    {b.none !== undefined && <Burst t={t} at={b.none} x={1500} y={510} r0={30} r1={200} c={NEG} />}
  </SV>;
};

// ───────── the 100 rounds on an Archimedean spiral (round 0 at the centre)
const SCX = 700, SCY = 480; const sp = (k: number) => { const a = -Math.PI / 2 + k * 0.33; const r = 34 + 3.3 * k; return [SCX + r * Math.cos(a), SCY + r * Math.sin(a)] as const; };
const SPIRAL = Array.from({ length: 397 }, (_, i) => sp(i / 4)); const spPath = (upto: number) => SPIRAL.slice(0, Math.max(2, Math.round(upto * 4) + 1)).map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(p[1])}`).join(" ");
const BY_ROUND = (() => { const a: Dot[] = []; DOTS.forEach((d) => { a[d.round] = d; }); return a; })();
/** b = { best, numFrom, numLand, refine, r0, first, before } (spec-local s). */
export const Spiral100: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const dr = rp(t, 0, 1.6, EIO); const scan = rp(t, b.best, 1.4, EIO); const ref = rp(t, b.refine, 1.1, EIO); const hit = rp(t, b.r0, 0.3); const dim = rp(t, b.before, 0.6);
  // the comet: travels out to round 99 during "ninety rounds of refinement", then snaps back to round 0 on r0
  const comet = t < b.refine ? -1 : t < b.r0 ? lerp(10, 99, ref) : lerp(99, 0, rp(t, b.r0 - 0.15, 0.3, EIO));
  const [c0x, c0y] = sp(0);
  return <SV>
    {[1, 2, 3].map((k) => <circle key={k} cx={SCX} cy={SCY} r={k * 125} fill="none" stroke={W(0.06)} strokeDasharray="2 9" />)}
    {glowPath(spPath(99 * dr), W(0.4), 1.4)}
    {BY_ROUND.map((d, k) => { if (!d) return null; const ap = rp(t, 0.1 + k * 0.014, 0.25); if (ap <= 0) return null; const [x, y] = sp(k);
      const rr = 3 + 9 * c01((d.y + 0.35) / 1.17); const isR0 = k === 0; const sc = scan > 0 && scan < 1 && Math.abs(scan * 99 - k) < 3 ? 1 : 0;
      const inRef = comet >= 0 && t < b.r0 && k <= comet && k >= 10 ? 1 : 0;
      const col = isR0 && hit > 0 ? GOLD : inRef ? C.peach : "#fff"; const o = isR0 ? 1 : (0.7 + 0.3 * sc) * (1 - 0.7 * dim);
      return <g key={k} opacity={ap}>
        <circle cx={x} cy={y} r={rr * 2} fill={col} opacity={0.1 * o} /><circle cx={x} cy={y} r={rr + 2 * sc} fill={col} opacity={o} />
      </g>; })}
    {comet >= 0 && (() => { const [x, y] = sp(comet); return <g><circle cx={x} cy={y} r={14} fill="none" stroke={C.peach} strokeWidth={2.5} /><circle cx={x} cy={y} r={30} fill={C.peach} opacity={0.12} /></g>; })()}
    {/* round 0 glows */}
    {hit > 0 && <g>
      {[0, 1, 2].map((k) => <circle key={k} cx={c0x} cy={c0y} r={22 + k * 16 + 4 * Math.sin(t * 3 + k)} fill="none" stroke={GOLD} strokeOpacity={(0.8 - k * 0.22) * hit} strokeWidth={2} />)}
      <Burst t={t} at={b.r0} x={c0x} y={c0y} r0={20} r1={300} c={GOLD} d={0.9} />
      {glowPath(`M${c0x + 40},${c0y - 10} C${c0x + 300},${c0y - 160} ${1050},${360} ${1180},${360}`, GOLD, 1.6, hit)}
      <Pill x={c0x} y={c0y + 92} s="round 0" size={28} o={hit} />
    </g>}
    {/* the hero number */}
    <g opacity={rp(t, b.numFrom - 0.2, 0.4)}>
      <Tx x={1500} y={400} s={count(t, b.numFrom, b.numLand, SRC.bestHold, 3)} size={150} c={GOLD} w={300} />
      <Pill x={1500} y={470} s="best vault score" size={26} />
    </g>
    <g opacity={rp(t, b.first, 0.5)}><Tx x={1500} y={600} s={`in-sample ${SRC.bestHoldIS}`} size={38} c={W(0.75)} /></g>
  </SV>;
};

// ───────── a hundred rounds of thinking around a table; the best idea sits before the start tick.  b = { think, best, before }
export const MeetRing: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 480, rx = 600, ry = 270; const P = (u: number) => { const a = -Math.PI / 2 + u * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const; };
  const e = rp(t, 0, 0.8, EIO); const sweep = rp(t, b.think, 2.2, EIO); const best = rp(t, b.best, 0.4); const bef = rp(t, b.before, 0.5);
  const [sx, sy] = P(0.012); const [gx, gy] = P(-0.012);
  return <SV>
    <ellipse cx={cx} cy={cy} rx={rx * 0.62} ry={ry * 0.5} fill="none" stroke={W(0.25)} strokeWidth={1.4} opacity={e} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.66} ry={ry * 0.55} fill="none" stroke={W(0.08)} strokeDasharray="2 8" opacity={e} />
    {Array.from({ length: 100 }, (_, k) => { const u = 0.012 + (k / 100) * 0.976; const [x, y] = P(u); const ap = rp(t, 0.05 + k * 0.008, 0.3); const lit = sweep * 0.976 + 0.012 >= u ? 1 : 0;
      const ph = t * 2.2 + k * 0.7; const rr = 9 + 2 * Math.sin(ph);
      return <g key={k} opacity={ap * (lit ? 0.95 : 0.4) * (1 - 0.45 * best)}>
        <circle cx={x} cy={y} r={rr} fill="none" stroke={lit ? C.peach : "#fff"} strokeWidth={1.4} />
        <circle cx={x + rr * Math.cos(ph)} cy={y + rr * Math.sin(ph)} r={2.4} fill={lit ? C.peach : "#fff"} />
      </g>; })}
    {/* start tick */}
    <line x1={sx} y1={sy - 40} x2={sx} y2={sy + 40} stroke="#fff" strokeWidth={3} opacity={e} />
    <g opacity={bef}><Pill x={sx + 70} y={sy - 70} s="start" size={26} /></g>
    {/* the best idea: before the start */}
    {best > 0 && <g>
      <circle cx={gx - 30} cy={gy} r={30} fill={GOLD} opacity={0.15 * best} />
      <circle cx={gx - 30} cy={gy} r={13 * best} fill={GOLD} />
      <Burst t={t} at={b.best} x={gx - 30} y={gy} r0={16} r1={150} c={GOLD} />
      <Tx x={gx - 70} y={gy - 50} s={SRC.bestHoldTxt} size={40} c={GOLD} a="end" o={best} />
    </g>}
    <Tx x={cx} y={cy + 22} s="100" size={64} c={W(0.85)} w={300} o={e} />
  </SV>;
};
