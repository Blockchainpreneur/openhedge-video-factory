// WIN90 v1 · 01_cold — the promise: "Ninety percent. Nine out of ten." A viewer's rules (risk 25, make 5, 1-minute Nasdaq futures),
// run on 2.4M candles, "thank me later" — vs Renaissance's "right 50.75% of the time". Then the 4 promises, the plug, and "?".
// FIRST MINUTE: NO coral anywhere, no minus numbers, nothing hints at failure (stop band = white dashed, unsigned labels).
// Printed numbers: 90 (SRC.claim.win), 9 of 10 (spoken), 25 / 5 (SRC.claim.sl / tp), 2.4M (SRC.data.candles), 50.75 (EXT.ren.right), 51 (spoken "about fifty-one").
// Also exports small shared helpers for figs/02 and figs/03 (DialW, BracketW, Comment, Mini90, Seal, CandleGlyph, sc, Lattice).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, arc, rng, count, LILAC } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Pop, Halo, back, drift } from "../../knew/figs/01";
import { SRC, EXT } from "../data";

export const sc = (x: number, y: number, k: number) => `translate(${x},${y}) scale(${k}) translate(${-x},${-y})`;
export const slamK = (t: number, at: number, amt = 0.12) => { const s = slam(t, at); return s > 0 ? lerp(1, 1 + amt, (s - 1) / 1.2) : 1; };
export { Pop, Halo, back, drift, Rings, Rays, slam };

/** A win-rate dial (no shared break-even unless `be` is given). 100 ticks, arc to v (counts from `at` over `d`, lands exactly), optional band arc, centre text. */
export const DialW: React.FC<{ t: number; x: number; y: number; r: number; v: number; at?: number; d?: number; col: string; dec?: number; big?: number; label?: string; labC?: string;
  be?: number; band?: [number, number]; bandCol?: string; bandAt?: number; txt?: string; e?: number; o?: number }> =
  ({ t, x, y, r, v, at = 0, d = 1, col, dec = 1, big = 150, label, labC, be, band, bandCol = POS, bandAt = 0, txt, e = 1, o = 1 }) => {
  const cur = count(t, at, d, v); const P = (f: number, rr: number) => [x + Math.sin(f * 2 * Math.PI) * rr, y - Math.cos(f * 2 * Math.PI) * rr] as const;
  const bg = band ? rp(t, bandAt, 0.6, EZ) : 0;
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={W(0.18)} strokeWidth={1.4} />
    <TickRing x={x} y={y} r={r + 14} t={t} n={60} major={5} c={W(0.28)} spin={3} e={c01(e)} />
    {Array.from({ length: 100 }, (_, i) => { const a = P(i / 100, r - 8), b2 = P(i / 100, r - (i % 10 ? 20 : 36)); return <line key={i} x1={a[0]} y1={a[1]} x2={b2[0]} y2={b2[1]} stroke={i < cur ? col : W(i % 10 ? 0.22 : 0.5)} strokeWidth={i % 10 ? 1.3 : 2.2} opacity={c01(e * 100 / 40 - i / 40)} />; })}
    {cur > 0.05 && <g><path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" />
      <path d={arc(x, y, r * 0.82, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={col} strokeOpacity={0.14} strokeWidth={18} />
      {(() => { const p = P(cur / 100, r * 0.82); return <circle cx={p[0]} cy={p[1]} r={7 + 2 * Math.sin(t * 5)} fill={col} />; })()}</g>}
    {band && bg > 0 && <g><path d={arc(x, y, r * 0.82, band[0] / 100, lerp(band[0], band[1], bg) / 100)} fill="none" stroke={bandCol} strokeWidth={26} strokeOpacity={0.55} />
      <path d={arc(x, y, r * 0.82, band[0] / 100, lerp(band[0], band[1], bg) / 100)} fill="none" stroke={bandCol} strokeWidth={44} strokeOpacity={0.15 + 0.08 * Math.sin(t * 4)} /></g>}
    {be !== undefined && (() => { const a = P(be / 100, r + 26), b2 = P(be / 100, r - 34); return <line x1={a[0]} y1={a[1]} x2={b2[0]} y2={b2[1]} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />; })()}
    <text x={x} y={y + big * 0.34} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={big} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{txt ?? `${cur.toFixed(dec)}%`}</text>
    {label && <Lb x={x} y={y + big * 0.34 + 56} s={label} size={30} a="middle" c={labC ?? W(0.75)} />}
  </g>;
};

/** The small persistent "90%" dial (his promise) that rides in a corner through the cold open. */
export const Mini90: React.FC<{ t: number; x?: number; y?: number; e?: number }> = ({ t, x = 1780, y = 118, e = 1 }) =>
  <DialW t={t} x={x} y={y} r={72} v={SRC.claim.win} at={-2} d={0.1} col="#fff" dec={0} big={44} e={e} />;

/** THE BET (variant): target and stop bands grow at separate times (`atT`, `atS`). `cool` = white dashed stop (first minute). Labels are caller strings (no minus in 01–02). */
export const BracketW: React.FC<{ t: number; x: number; y: number; w: number; ppp: number; tp?: number; sl?: number; atT: number; atS: number; d?: number; cool?: boolean;
  labT?: string; labS?: string; $tp?: string; $sl?: string; lx?: number; o?: number; lsz?: number; sCol?: string }> =
  ({ t, x, y, w, ppp, tp = 5, sl = 25, atT, atS, d = 0.7, cool, labT, labS, $tp, $sl, lx, o = 1, lsz = 38, sCol }) => {
  const g1 = rp(t, atT, d, EZ), g2 = rp(t, atS, d, EZ); const hT = tp * ppp * g1, hS = sl * ppp * g2; const scol = sCol ?? (cool ? "#fff" : NEG);
  const sh = 0.5 + 0.5 * Math.sin(t * 2.2); const LX = lx ?? x + w + 40;
  return <g opacity={o}>
    <rect x={x} y={y - hT} width={w} height={hT} fill={POS} fillOpacity={0.12 + 0.05 * sh} />
    {g1 > 0 && <line x1={x} x2={x + w} y1={y - hT} y2={y - hT} stroke={POS} strokeWidth={2.6} />}
    <rect x={x} y={y} width={w} height={hS} fill={scol} fillOpacity={0.06 + 0.03 * sh} />
    {g2 > 0 && <line x1={x} x2={x + w} y1={y + hS} y2={y + hS} stroke={scol} strokeWidth={2.4} strokeDasharray={cool ? "10 8" : undefined} />}
    {Array.from({ length: tp + sl + 1 }, (_, i) => { const yy = y - tp * ppp + i * ppp; const vis = i <= tp ? g1 : g2 * c01((i - tp) / sl * 1.2 + 0.1); return <line key={i} x1={x - 14} x2={x - (i % 5 ? 4 : 24)} y1={yy} y2={yy} stroke={W(0.5)} strokeWidth={i % 5 ? 1 : 1.8} opacity={vis} />; })}
    <line x1={x - 40} x2={x + w + 20} y1={y} y2={y} stroke="#fff" strokeWidth={3} />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.35) + k / 3) % 1; return <circle key={k} cx={x + ph * w} cy={y} r={5} fill="#fff" opacity={0.8 * (1 - Math.abs(ph - 0.5) * 2)} />; })}
    {labT && <Lb x={LX} y={y - hT / 2 + 12} s={labT} size={lsz} c={POS} a="start" o={g1} />}
    {$tp && <Pill x={LX + 280} y={y - hT / 2} s={$tp} o={g1} size={32} bg={POS} />}
    {labS && <Lb x={LX} y={y + hS / 2 + 12} s={labS} size={lsz} c={scol} a="start" o={g2} />}
    {$sl && <Pill x={LX + 300} y={y + hS / 2} s={$sl} o={g2} size={32} bg={cool ? undefined : scol} />}
  </g>;
};

/** The viewer's comment as a thin-line card (no handle, no avatar). Lines type in at `lt[i]` (negative = already there). */
export const Comment: React.FC<{ t: number; x: number; y: number; w?: number; lines: string[]; lt: number[]; head?: number; size?: number; o?: number; hl?: number }> =
  ({ t, x, y, w = 800, lines, lt, head = -1, size = 42, o = 1, hl }) => {
  const h = 92 + lines.length * (size + 22);
  return <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={24} fill="rgba(4,9,13,0.72)" stroke={W(0.55)} strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} rx={24} fill="none" stroke={W(0.12)} strokeWidth={10} />
    <text x={x + 34} y={y + 74} fill={C.peach} fontFamily={display} fontSize={84} fontWeight={300}>“</text>
    <Lb x={x + 92} y={y + 54} s="a viewer" size={28} a="start" c={W(0.6)} o={rp(t, head, 0.3)} />
    {lines.map((s, i) => { const p = lt[i] < 0 ? 1 : rp(t, lt[i], Math.min(0.7, 0.03 * s.length), (u) => u); if (p <= 0) return null; const n = Math.round(s.length * p);
      return <g key={i}>
        {hl === i && <rect x={x + 24} y={y + 86 + i * (size + 22) + 2} width={w - 48} height={size + 16} rx={10} fill={W(0.08 + 0.04 * Math.sin(t * 4))} />}
        <text x={x + 40} y={y + 92 + (i + 1) * (size + 22) - 18} fill="#fff" fontFamily={display} fontSize={size} fontWeight={400}>{s.slice(0, n)}{p < 1 ? "▍" : ""}</text></g>; })}
  </g>;
};

/** A round seal stamp that slams in at `at` (seal_press). */
export const Seal: React.FC<{ t: number; x: number; y: number; at: number; l1: string; l2?: string; c?: string; r?: number; size?: number; rot?: number }> =
  ({ t, x, y, at, l1, l2, c = "#fff", r = 165, size = 46, rot = -10 }) => {
  const s = slam(t, at); if (s <= 0) return null;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={c01((t - at) / 0.08)}>
    <circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3} /><circle r={r - 18} fill="none" stroke={c} strokeWidth={1.4} strokeDasharray="3 6" />
    <TickRing x={0} y={0} r={r + 10} t={t} n={72} major={6} c={c} spin={6} o={0.6} />
    <text y={l2 ? -6 : size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontSize={size} fontWeight={500} letterSpacing="0.06em">{l1}</text>
    {l2 && <text y={size + 6} textAnchor="middle" fill={c} fontFamily={display} fontSize={size} fontWeight={500} letterSpacing="0.06em">{l2}</text>}
  </g>;
};

/** One candle glyph (decorative, not data). */
export const CandleGlyph: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; fo?: number }> = ({ x, y, s = 1, c = "#fff", o = 1, fo = 0.22 }) => <g opacity={o}>
  <line x1={x} x2={x} y1={y - 190 * s} y2={y + 190 * s} stroke={W(0.9)} strokeWidth={Math.max(1.4, 3 * s)} />
  <rect x={x - 45 * s} y={y - 90 * s} width={90 * s} height={180 * s} fill={c} fillOpacity={fo} stroke={c} strokeWidth={Math.max(1.4, 2.8 * s)} />
</g>;

/** A decorative lattice of tiny candle glyphs (uniform sizes, not data). `fill` 0..1 lights columns left→right. */
const LAT = (() => { const R = rng(90); return Array.from({ length: 30 * 10 }, (_, i) => ({ c: i % 30, r: Math.floor(i / 30), m: R() < 0.5 })); })();
export const Lattice: React.FC<{ t: number; fill: number; x0?: number; y0?: number; dx?: number; dy?: number; o?: number; flash?: number }> = ({ t, fill, x0 = 830, y0 = 280, dx = 33, dy = 50, o = 1, flash = 0 }) => <g opacity={o}>
  {LAT.map(({ c, r, m }, i) => { const x = x0 + c * dx, y = y0 + r * dy; const on = c / 29 <= fill * 1.04 - (r % 3) * 0.01; const col = m ? POS : "#fff";
    const a = on ? 0.55 + 0.35 * Math.sin(t * 3 + c * 0.45 + r * 0.9) + 0.4 * flash : 0.14;
    return <g key={i} opacity={Math.min(1, a)}><line x1={x} x2={x} y1={y - 15} y2={y + 15} stroke={on ? col : W(0.6)} strokeWidth={1.2} />
      <rect x={x - 4} y={y - 8} width={8} height={16} fill={on ? col : "none"} fillOpacity={0.45} stroke={on ? col : W(0.6)} strokeWidth={1.2} /></g>; })}
</g>;

// ── q1 → q3 · SLAM "90%" (white dial), q1b pop: ten dots, nine light mint, "9 of 10"; q2 whoosh+shutter: the comment card flies in; q2b paper slide: line 2; "the rules".
// b = [percent, q1b, ten, q2, viewer, q2b, rules]
export const H1Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPct, bNine, bTen, bQ2, bView, bQ2b, bRules] = b; const mv = rp(t, bNine, 0.6, EZ); const DX = lerp(960, 540, mv), DY = 450; const k = lerp(1, 0.84, mv) * slamK(t, 0, 0.14);
  const cx = lerp(2050, 1010, rp(t, bQ2, 0.45, EZ)); const fl = t >= bQ2 + 0.35 ? 1 - rp(t, bQ2 + 0.35, 0.3) : 0;
  return <Svg>
    <TickRing x={DX} y={DY} r={330} t={t} n={120} major={10} c={W(0.3)} spin={-4} e={rp(t, 0, 0.8)} />
    <Halo x={DX} y={DY} t={t} at={0} c="#fff" r0={300} R={260} />
    <Rays x={DX} y={DY} t={t} at={0.02} c="#fff" n={22} r0={290} r1={170} />
    <Rays x={DX} y={DY} t={t} at={bPct + 0.1} c={POS} n={14} r0={300} r1={120} />
    <g transform={sc(DX, DY, k)}><DialW t={t} x={DX} y={DY} r={260} v={SRC.claim.win} at={0.02} d={0.65} col="#fff" dec={0} big={176} e={rp(t, 0, 0.45)} /></g>
    <Pulse x={DX} y={DY} t={t} at={0.7} c="#fff" R={220} n={2} />
    {/* nine out of ten */}
    {Array.from({ length: 10 }, (_, i) => { const x = 1030 + i * 82, y = 250; const s = back(t, bNine + i * 0.06, 0.35); if (s <= 0) return null; const lit = i < 9 ? rp(t, bNine + 0.12 + i * 0.085, 0.2) : 0;
      return <g key={i} transform={sc(x, y, s)}><circle cx={x} cy={y + drift(t, i, 3)} r={24} fill={lit > 0 ? POS : "none"} fillOpacity={0.85 * lit} stroke={i < 9 ? POS : "#fff"} strokeWidth={2.4} />
        {i === 9 && <circle cx={x} cy={y} r={34 + 4 * Math.sin(t * 4)} fill="none" stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 5" />}</g>; })}
    <Link x1={DX + 230} y1={DY - 140} x2={1010} y2={262} t={t} at={bNine} d={0.35} c={POS} />
    <Pop x={1400} y={350} t={t} at={bTen - 0.05}><Pill x={1400} y={350 + drift(t, 1, 3)} s="9 of 10" size={44} /></Pop>
    {t >= bTen && <Rings x={1400} y={350} t={t} at={bTen} c={POS} R={260} n={2} />}
    {/* the comment card */}
    {t >= bQ2 && <g>
      <Comment t={t} x={cx} y={450} w={790} lines={["Risk 25 points to make 5", "One minute time frame"]} lt={[bQ2 + 0.15, bQ2b]} head={bView} />
      {fl > 0 && <rect x={cx} y={450} width={790} height={264} rx={24} fill="#fff" opacity={0.75 * fl} />}
      <Rings x={cx + 395} y={580} t={t} at={bQ2 + 0.35} c="#fff" R={420} n={2} />
    </g>}
    <Pop x={1405} y={790} t={t} at={bRules - 0.05}><Pill x={1405} y={790 + drift(t, 2, 3)} s="the rules" size={40} /></Pop>
  </Svg>;
};

// ── q3 → q4 · RISER (rings converge) → q3b ROLL 1.2 s "2.4M" → IMPACT (halo + lattice flash); the candle lattice fills; "candles" pill.
// b = [ran, q3b, million, candles]
export const H2Candles: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRan, bRoll, , bCand] = b; const land = bRoll + 1.2; const v = count(t, bRoll, 1.2, SRC.data.candles); const fill = t < bRoll ? 0.04 * rp(t, 0, 0.5) : rp(t, bRoll, 1.2, EIO);
  const flash = t >= land ? 1 - rp(t, land, 0.5) : 0; const CX = 440, CY = 470; const ri = t < bRoll ? rp(t, 0, bRoll, EIO) : 0;
  return <Svg>
    <Comment t={t + 5} x={90} y={70} w={790} lines={["Risk 25 points to make 5", "One minute time frame"]} lt={[-1, -1]} o={0.55} size={42} />
    <Mini90 t={t} />
    <Link x1={480} y1={330} x2={815} y2={420} t={t} at={bRan} d={0.4} c={W(0.8)} />
    <Lattice t={t} fill={fill} flash={flash} o={rp(t, 0, 0.4)} />
    {/* riser: rings converge on the counter */}
    {ri > 0 && [0, 1, 2].map((k) => { const ph = ((t * 1.3) + k / 3) % 1; return <circle key={k} cx={CX} cy={CY} r={lerp(380, 60, ph)} fill="none" stroke="#fff" strokeOpacity={0.5 * ph * ri} strokeWidth={1 + 2 * ph} />; })}
    <TickRing x={CX} y={CY} r={250} t={t} n={120} major={10} c={W(0.35)} spin={6} e={rp(t, 0, 0.8)} />
    <g transform={sc(CX, CY + 60, slamK(t, land, 0.1))} opacity={rp(t, bRoll - 0.15, 0.2)}><Big x={CX} y={CY + 60} s={`${v.toFixed(1)}M`} size={190} c={t >= land ? POS : "#fff"} /></g>
    {t >= land && <><Halo x={CX} y={CY} t={t} at={land} c={POS} r0={250} R={200} /><Rays x={CX} y={CY} t={t} at={land} c={POS} n={20} r0={240} r1={150} /></>}
    <Pop x={CX} y={CY + 150} t={t} at={bCand - 0.05}><Pill x={CX} y={CY + 150 + drift(t, 0, 3)} s="candles" size={44} /></Pop>
    <Lb x={1325} y={815} s="1 glyph = many candles" size={28} c={W(0.45)} o={rp(t, bRoll + 0.3, 0.4)} />
  </Svg>;
};

// ── q4 → q5 · WHOOSH_DIGITAL "Nasdaq futures" pill (logo is rendered by the act, HTML); q4b TICK: one lattice glyph grows into a 1-minute candle, the 60-tick clock sweeps once.
// b = [futures, q4b, chart]
export const H3Nasdaq: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFut, bTick, bChart] = b; const px = lerp(-300, 640, rp(t, 0, 0.42, EZ)); const g = rp(t, bTick, 0.55, EZ); const CX = lerp(1348, 1340, g), CY = lerp(530, 500, g);
  const sweep = rp(t, bTick, 0.6, EIO);
  return <Svg>
    <Mini90 t={t} />
    <Lattice t={t} fill={1} o={0.22 * (1 - 0.6 * g)} />
    {/* digital streaks behind the pill */}
    {Array.from({ length: 9 }, (_, i) => { const yy = 420 + (i - 4) * 9; const L = 200 + (i * 53) % 160; const e = rp(t, i * 0.02, 0.4, EZ); return <line key={i} x1={px - 260 - L * (1 - e)} x2={px - 200} y1={yy} y2={yy} stroke={i % 3 ? W(0.5) : POS} strokeWidth={1.4} opacity={(1 - rp(t, 0.4, 0.6)) * 0.9} />; })}
    <Pill x={px} y={420} s="Nasdaq futures" size={48} />
    {t >= bFut && <Rings x={640} y={420} t={t} at={bFut} c="#fff" R={320} n={2} />}
    <TickRing x={640} y={330} r={260} t={t} n={90} major={9} c={W(0.25)} spin={-3} e={rp(t, 0, 0.8)} />
    {/* 2.4M carried over */}
    <g opacity={0.85}><Big x={330} y={700} s={`${SRC.data.candles}M`} size={96} c={POS} /><Lb x={330} y={750} s="candles" size={30} c={W(0.7)} /></g>
    <Link x1={460} y1={680} x2={1080} y2={600} t={t} at={bTick} d={0.4} c={W(0.6)} />
    {/* one 1-minute candle */}
    {t >= bTick - 0.02 && <g>
      <CandleGlyph x={CX} y={CY} s={lerp(0.09, 1, g)} c={POS} />
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 - Math.PI / 2; const on = i / 60 < sweep; const r1 = 245, r2 = 245 + (i % 5 ? 10 : 22);
        return <line key={i} x1={CX + Math.cos(a) * r1} y1={CY + Math.sin(a) * r1} x2={CX + Math.cos(a) * r2} y2={CY + Math.sin(a) * r2} stroke={on ? "#fff" : W(0.2)} strokeWidth={i % 5 ? 1.2 : 2.2} opacity={g} />; })}
      {(() => { const a = sweep * Math.PI * 2 - Math.PI / 2; return <line x1={CX} y1={CY} x2={CX + Math.cos(a) * 230} y2={CY + Math.sin(a) * 230} stroke={W(0.5)} strokeWidth={1.6} opacity={g * (1 - rp(t, bTick + 0.7, 0.4))} />; })()}
      <Rings x={CX} y={CY} t={t} at={bTick} c={POS} R={300} n={2} />
    </g>}
    <Pop x={CX} y={830} t={t} at={bChart - 0.05}><Pill x={CX} y={830 + drift(t, 1, 3)} s="1-minute chart" size={42} /></Pop>
  </Svg>;
};

// ── q5 → q6 · PILL_DOWN: the white dashed stop band grows 25 points down ("risk 25 pts"); q5b PILL_UP: the mint target band +5 ("make 5 pts"); five target lengths stack into the stop (5×).
// b = [twenty-five, q5b, five]
export const H4Bracket: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b25, bT, b5] = b; const X = 560, Y = 330, Wd = 760, PPP = 16; const cg = rp(t, 0, 0.5, EZ);
  return <Svg>
    <Mini90 t={t} />
    <Comment t={t + 5} x={90} y={40} w={790} lines={["Risk 25 points to make 5"]} lt={[-1]} o={0.45} size={40} hl={0} />
    <BracketW t={t} x={X} y={Y} w={Wd} ppp={PPP} atS={0.02} atT={bT} cool labS="risk 25 pts" labT="make 5 pts" lx={X + Wd + 70} />
    <CandleGlyph x={lerp(1348, 660, cg)} y={lerp(500, Y, cg)} s={lerp(1, 0.3, cg)} c={POS} o={0.9} />
    {/* five target lengths stacked along the stop = 5× */}
    {Array.from({ length: 5 }, (_, i) => { const e = back(t, b5 + 0.3 + i * 0.09, 0.3); if (e <= 0) return null; const y0 = Y + i * 5 * PPP;
      return <rect key={i} x={X + Wd + 14} y={y0 + 3} width={22} height={5 * PPP - 6} rx={4} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2} transform={sc(X + Wd + 25, y0 + 40, e)} />; })}
    <Pop x={1680} y={660} t={t} at={b5 + 0.8}><Big x={1680} y={690} s="5×" size={110} c="#fff" /></Pop>
    {/* hero numbers */}
    <g transform={sc(300, 560, slamK(t, b25, 0.12))} opacity={rp(t, b25 - 0.05, 0.15)}><Big x={300} y={640} s={`${SRC.claim.sl}`} size={170} /><Lb x={300} y={690} s="points risk" size={30} c={W(0.7)} /></g>
    <g transform={sc(300, 310, slamK(t, b5, 0.14))} opacity={rp(t, b5 - 0.05, 0.15)}><Big x={300} y={350} s={`${SRC.claim.tp}`} size={140} c={POS} /><Lb x={300} y={392} s="points target" size={30} c={POS} /></g>
    {t >= b25 && <Rings x={X + Wd / 2} y={Y + 200} t={t} at={b25} c="#fff" R={300} n={2} />}
    {t >= bT && <Rings x={X + Wd / 2} y={Y - 40} t={t} at={bT} c={POS} R={300} n={3} />}
  </Svg>;
};

// ── q6 → q7 · TYPE_BURST "Thank me later" types on the card; q6b SEAL_PRESS: the round "THANK ME LATER" seal slams in.
// b = [q6b, later]
export const H5Signed: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSeal, bLater] = b; const g = rp(t, 0, 0.45, EZ);
  return <Svg>
    <Mini90 t={t} />
    <g transform={`translate(${lerp(-80, 0, g)},${lerp(-160, 0, g)}) ${sc(560, 400, lerp(0.7, 1, g))}`}>
      <Comment t={t} x={160} y={250} w={800} lines={["Risk 25 points to make 5", "One minute time frame", "Thank me later"]} lt={[-1, -1, 0.05]} head={-1} hl={2} />
    </g>
    <BracketW t={t + 3} x={250} y={700} w={320} ppp={5} atS={0} atT={0} cool o={0.5} />
    <Seal t={t} x={1420} y={440} at={bSeal} l1="THANK ME" l2="LATER" />
    {t >= bSeal && <><Rays x={1420} y={440} t={t} at={bSeal} c="#fff" n={24} r0={190} r1={150} /><Rings x={1420} y={440} t={t} at={bSeal} c="#fff" R={360} n={3} /></>}
    <Link x1={960} y1={560} x2={1240} y2={470} t={t} at={bSeal + 0.1} d={0.35} c={W(0.7)} />
    {t >= bLater && <Pulse x={1420} y={440} t={t} at={bLater} c={C.peach} R={260} n={2} />}
    <TickRing x={1420} y={440} r={240} t={t} n={120} major={10} c={W(0.22)} spin={-5} e={rp(t, 0, 0.7)} />
  </Svg>;
};

// ── q7 → q8 · TRANSITION: the Renaissance quote card (thin line, no photo); q7b ROLL 0.8 s "50.75%" on a gold dial → DING; "about 51%".
// b = [co-boss, once, q7b, fifty-one, percent]
export const H6Ren: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCo, bOnce, bRoll, b51] = b; const land = bRoll + 0.8; const g = rp(t, 0, 0.5, EZ); const R = EXT.ren;
  return <Svg>
    <Mini90 t={t} />
    <g transform={`translate(${lerp(-700, 0, g)},0)`}>
      <rect x={140} y={260} width={900} height={330} rx={26} fill="rgba(4,9,13,0.72)" stroke={GOLD} strokeOpacity={0.7} strokeWidth={2} />
      <text x={176} y={360} fill={GOLD} fontFamily={display} fontSize={110} fontWeight={300}>“</text>
      {t >= land && (() => { const s = `right ${R.right}% of the time”`; const n = Math.round(s.length * rp(t, land, 0.5, (u) => u)); return <text x={250} y={360} fill="#fff" fontFamily={display} fontSize={50} fontWeight={400}>{s.slice(0, n)}</text>; })()}
      <Lb x={180} y={460} s="Robert Mercer, Renaissance" size={40} a="start" c="#fff" o={rp(t, bCo, 0.35)} />
      <Lb x={180} y={530} s={`${R.book} · ${R.year}`} size={30} a="start" c={W(0.6)} o={rp(t, bOnce, 0.35)} />
    </g>
    <DialW t={t} x={1420} y={440} r={240} v={R.right} at={bRoll} d={0.8} col={GOLD} dec={2} big={110} label="Renaissance" labC={GOLD} e={rp(t, 0.15, 0.6)} />
    {t >= land && <><Halo x={1420} y={440} t={t} at={land} c={GOLD} r0={250} R={200} /><Rays x={1420} y={440} t={t} at={land} c="#fff" n={20} r0={250} r1={140} /></>}
    <Link x1={1040} y1={400} x2={1170} y2={420} t={t} at={bRoll} d={0.3} c={GOLD} />
    <Pop x={1420} y={810} t={t} at={b51 - 0.05}><Pill x={1420} y={810 + drift(t, 0, 3)} s="about 51%" size={42} bg={GOLD} /></Pop>
  </Svg>;
};

// ── q8 → o1 · TENSION: the two dials slide in and face off — his 90% (white) vs Renaissance 50.75% (gold); q8b R→BIG_REVEAL (flash + rays); "?" between on "Renaissance?".
// b = [q8b, than, renaissance]
export const H7Face: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRev, bThan, bRen] = b; const g = rp(t, 0, 0.45, EZ); const LX = lerp(-300, 560, g), RX = lerp(2220, 1360, g); const fl = t >= bRev ? 1 - rp(t, bRev, 0.35) : 0;
  return <Svg>
    <g transform={sc(LX, 460, slamK(t, bRev, 0.08))}><DialW t={t} x={LX} y={460} r={230} v={SRC.claim.win} at={0} d={0.35} col="#fff" dec={0} big={120} label="his rules" e={1} /></g>
    <g transform={sc(RX, 460, slamK(t, bRev, 0.08))}><DialW t={t} x={RX} y={460} r={230} v={EXT.ren.right} at={0} d={0.35} col={GOLD} dec={2} big={100} label="Renaissance" labC={GOLD} e={1} /></g>
    {fl > 0 && <><circle cx={LX} cy={460} r={230} fill="#fff" opacity={0.45 * fl} /><circle cx={RX} cy={460} r={230} fill={GOLD} opacity={0.4 * fl} /></>}
    {t >= bRev && <><Rays x={LX} y={460} t={t} at={bRev} c="#fff" n={20} r0={250} r1={150} /><Rays x={RX} y={460} t={t} at={bRev} c={GOLD} n={20} r0={250} r1={150} /></>}
    <Link x1={800} y1={460} x2={890} y2={460} t={t} at={bThan} d={0.25} c="#fff" />
    <Link x1={1120} y1={460} x2={1030} y2={460} t={t} at={bThan} d={0.25} c={GOLD} />
    {t >= bRen - 0.1 && <QMark t={t} x={960} y={450} size={210} at={bRen - 0.1} fs={false} />}
  </Svg>;
};

// ── o1 → o4 · the four promises (Promises4 is rendered by the act); a mint focus ring glides; hit rings + small pills on the key words.
// b = [win, candle, o2, coin, rules, o3, ninety, comes]
export const H8Prom: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; const [bWin, bCand, bO2, bCoin, bRules, bO3, b90, bComes] = b;
  const fx = t < bO2 ? xs[0] : t < bO3 ? lerp(xs[0], xs[1], rp(t, bO2, 0.4, EZ)) : lerp(xs[1], xs[2], rp(t, bO3, 0.4, EZ));
  const hits = [bWin, bCand, bCoin, bRules, b90, bComes]; const hx = [0, 0, 1, 1, 2, 2];
  return <Svg>
    <circle cx={fx} cy={470} r={150 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeWidth={2.4} opacity={rp(t, 0.1, 0.3)} />
    <TickRing x={fx} y={470} r={170} t={t} n={72} major={6} c={POS} spin={10} o={0.5 * rp(t, 0.1, 0.3)} />
    {hits.map((h, i) => <Rings key={i} x={xs[hx[i]]} y={470} t={t} at={h} c={i % 2 ? POS : C.peach} R={260} n={3} />)}
    {[bO2, bO3].map((h, i) => <Link key={i} x1={xs[i] + 140} y1={470} x2={xs[i + 1] - 140} y2={470} t={t} at={h - 0.1} d={0.35} c={POS} />)}
    <Pop x={xs[0]} y={215} t={t} at={bCand - 0.05}><Pill x={xs[0]} y={215} s={`${SRC.data.candles}M candles`} size={32} /></Pop>
    <Pop x={xs[1]} y={215} t={t} at={bCoin - 0.05}><g><ellipse cx={xs[1] - 110} cy={215} rx={26 * Math.abs(Math.cos(t * 5))} ry={26} fill="none" stroke={LILAC} strokeWidth={2.4} /><Pill x={xs[1] + 20} y={215} s="his rules" size={32} bg={LILAC} /></g></Pop>
    <Pop x={xs[2]} y={215} t={t} at={b90 - 0.05}><Pill x={xs[2]} y={215} s={`${SRC.claim.win}%`} size={40} bg={POS} /></Pop>
    <Pop x={xs[3]} y={215} t={t} at={bComes + 0.3}><Pill x={xs[3]} y={215} s="next" size={30} /></Pop>
  </Svg>;
};

// ── loop → end · R→ the two dials return small; loop3 IMPACT_PUNCH: the "?" slams between them.
// b = [loop3, settle, it]
export const H10Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPunch, , bIt] = b; const k = slamK(t, bPunch, 0.25);
  return <Svg>
    <DialW t={t} x={380} y={460} r={170} v={SRC.claim.win} at={-2} d={0.1} col="#fff" dec={0} big={86} label="his rules" e={rp(t, 0, 0.4)} />
    <DialW t={t} x={1540} y={460} r={170} v={EXT.ren.right} at={-2} d={0.1} col={GOLD} dec={2} big={74} label="Renaissance" labC={GOLD} e={rp(t, 0, 0.4)} />
    <Link x1={560} y1={460} x2={780} y2={460} t={t} at={0.05} d={0.3} c="#fff" />
    <Link x1={1360} y1={460} x2={1140} y2={460} t={t} at={0.05} d={0.3} c={GOLD} />
    <g transform={sc(960, 450, k)}><QMark t={t} x={960} y={450} size={300} at={0} fs={false} /></g>
    {t >= bPunch && <><Rays x={960} y={450} t={t} at={bPunch} c={C.peach} n={24} r0={200} r1={180} /><Rings x={960} y={450} t={t} at={bPunch} c={C.peach} R={480} n={3} /></>}
    {t >= bIt && <Pulse x={960} y={450} t={t} at={bIt} c={C.peach} R={300} n={2} />}
  </Svg>;
};
