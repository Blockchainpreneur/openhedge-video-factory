// TN2b · 06_chart — on a chart (SCHEMATIC: line-art candles, NO prices, NO axis values, NO invented numbers).
// Printed labels only from BRIEF's allowed list: "4-hour", "15-minute", "P", "B", 1 2 3, "3 touches", "fake low", "stop", "target", "R:R 3", "next box", "1 : 1"
// + the per-act "all-time high" and "short". Everything else is a glyph (▲ ▼ ✗ ✓ ?).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { Ambient, slam, shake, Rings, Rays } from "../kit";

type B = Record<string, number>;
type K = readonly [number, number, number, number]; // open, close, high, low — in px (y down), purely schematic
const FR = { x0: 160, x1: 1760, y0: 90, y1: 830 };
const NS = { vectorEffect: "non-scaling-stroke" as const };

/** Partial polyline (fraction e of total length) — lets DASHED lines draw on (dr's dasharray is the draw-on itself). */
const seg = (pts: readonly (readonly [number, number])[], e: number) => { const L: number[] = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1] * c01(e); let d = `M${pts[0][0]},${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { if (L[i] <= tot) { d += ` L${pts[i][0]},${pts[i][1]}`; continue; } const k = (tot - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); d += ` L${lerp(pts[i - 1][0], pts[i][0], k)},${lerp(pts[i - 1][1], pts[i][1], k)}`; break; } return d; };
const dash = (pts: readonly (readonly [number, number])[], e: number, col: string, sw: number, da = "9 8", o = 1) => e <= 0 ? null :
  <path d={seg(pts, e)} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={da} strokeLinecap="round" opacity={o} />;

/** Line-art candle that grows from its open toward its close (e = 0..1). Mint = up, peach = down. */
const Candle: React.FC<{ x: number; k: K; e: number; w?: number; o?: number }> = ({ x, k, e, w = 22, o = 1 }) => {
  if (e <= 0) return null; const [ko, kc, kh, kl] = k; const cur = lerp(ko, kc, e); const up = kc <= ko; const col = up ? POS : C.peach;
  const hi = lerp(Math.min(ko, cur), kh, e), lo = lerp(Math.max(ko, cur), kl, e);
  return <g opacity={o * c01(e * 4)}>
    <line x1={x} x2={x} y1={hi} y2={lo} stroke={col} strokeWidth={2} {...NS} />
    <rect x={x - w / 2} y={Math.min(ko, cur)} width={w} height={Math.max(2, Math.abs(cur - ko))} rx={3} fill={col} fillOpacity={0.2} stroke={col} strokeWidth={2.2} {...NS} />
  </g>;
};

/** The chart frame: draws on, faint moving grid (no labels, no values), bright corner brackets. */
const Frame: React.FC<{ t: number; e: number; o?: number }> = ({ t, e, o = 1 }) => { const { x0, x1, y0, y1 } = FR; const L = 36;
  return <g opacity={o}>
    {dr(`M${x0},${y0} L${x1},${y0} L${x1},${y1} L${x0},${y1} Z`, e, W(0.22), 1.4)}
    {[1, 2, 3, 4, 5].map((i) => <line key={i} x1={x0} x2={x1} y1={y0 + (i * (y1 - y0)) / 6} y2={y0 + (i * (y1 - y0)) / 6} stroke={W(0.07)} strokeWidth={1.2} strokeDasharray="3 11" strokeDashoffset={-t * 10} opacity={c01(e * 2 - 0.6)} />)}
    {[1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} y1={y0} y2={y1} x1={x0 + (i * (x1 - x0)) / 8} x2={x0 + (i * (x1 - x0)) / 8} stroke={W(0.05)} strokeWidth={1.2} strokeDasharray="3 11" opacity={c01(e * 2 - 0.8)} />)}
    {[[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].map(([x, y, sx, sy], i) =>
      <path key={i} d={`M${x + sx * L},${y} L${x},${y} L${x},${y + sy * L}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={c01(e * 3)} />)}
  </g>;
};

/** Pill that rises in (o and lift from one easing). */
const PillIn: React.FC<{ t: number; at: number; x: number; y: number; s: string; size?: number; bg?: string; o?: number }> = ({ t, at, x, y, s, size = 34, bg, o = 1 }) => {
  const e = rp(t, at, 0.4, EZ); if (e <= 0) return null;
  return <g opacity={o} transform={`translate(0,${(1 - e) * 22})`}><g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e + 0.08 * (slam(t, at) - 1)}) translate(${-x},${-y})`}><Pill x={x} y={y} s={s} size={size} bg={bg} o={e} /></g></g>;
};

const Tri: React.FC<{ x: number; y: number; up: boolean; c: string; s?: number; o?: number }> = ({ x, y, up, c, s = 26, o = 1 }) =>
  <path d={up ? `M${x},${y} L${x + s},${y + s * 1.4} L${x - s},${y + s * 1.4} Z` : `M${x},${y} L${x + s},${y - s * 1.4} L${x - s},${y - s * 1.4} Z`} fill={c} fillOpacity={0.85} stroke={c} strokeWidth={2} opacity={o} />;
const Xg: React.FC<{ x: number; y: number; r: number; e: number; c?: string; sw?: number }> = ({ x, y, r, e, c = C.peach, sw = 10 }) => e <= 0 ? null : <g>
  {dr(`M${x - r},${y - r} L${x + r},${y + r}`, c01(e * 2), c, sw)}{dr(`M${x + r},${y - r} L${x - r},${y + r}`, c01(e * 2 - 1), c, sw)}</g>;
const Check: React.FC<{ x: number; y: number; s: number; e: number; c?: string; sw?: number }> = ({ x, y, s, e, c = POS, sw = 9 }) => e <= 0 ? null :
  dr(`M${x - s},${y} L${x - s * 0.3},${y + s * 0.7} L${x + s},${y - s * 0.8}`, e, c, sw);

// ═════════ real → zoom → fifteen: the frame, a big close-up that ZOOMS OUT into a 4-hour up-trend, then zooms INTO a 15-minute frame.
//   b = {chart, zoom, out, four, heading, up, fifteen, drop, fift, minutes}
const H4: K[] = (() => { const r = rng(41); let prev = 778; return Array.from({ length: 40 }, (_, i) => { const c = 770 - i * 12.8 + 30 * Math.sin(i * 0.9) + (r() - 0.5) * 30; const o = prev; prev = c;
  return [o, c, Math.min(o, c) - 6 - r() * 14, Math.max(o, c) + 6 + r() * 14] as const; }); })();
const h4x = (i: number) => 240 + i * 36;
const ZC = { x: 1555, y: 312 }; // centre of the last 6 candles (the zoom region)
export const Zoom06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const fe = rp(t, 0, 0.8, EIO);
  // camera inside the chart: close-up (S = 4) → zoom out on "zoom out" → S = 1 → zoom in on "fifteen" (S → 5, fade)
  const zOut = rp(t, b.out - 0.15, 0.85, EIO); const zIn = rp(t, b.fift - 0.1, 0.7, EIO);
  const S = lerp(4, 1, zOut) * lerp(1, 5, zIn); const tx = lerp(960, ZC.x, zOut), ty = lerp(470, ZC.y, zOut);
  const big = rp(t, 0.15, 1.1, EZ); const rest = zOut; const fadeAll = 1 - rp(t, b.minutes + 0.1, 0.5);
  const tr = rp(t, b.heading - 0.1, 0.7, EIO) * (1 - zIn);
  const hl = rp(t, b.fifteen, 0.4, EZ); const grow = rp(t, b.fift - 0.05, 0.6, EIO);
  const rx0 = lerp(1430, FR.x0, grow), rx1 = lerp(1680, FR.x1, grow), ry0 = lerp(215, FR.y0, grow), ry1 = lerp(410, FR.y1, grow);
  const last = H4[39]; const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return <Svg><Ambient t={t} seed={61} />
    <Frame t={t} e={fe} />
    <g opacity={fadeAll} transform={`translate(${tx},${ty}) scale(${S}) translate(${-ZC.x},${-ZC.y})`}>
      {H4.map((k, i) => i >= 34
        ? <Candle key={i} x={h4x(i)} k={k} w={14} e={rp(t, 0.15 + (i - 34) * 0.14, 0.3, EZ) * big} />
        : <Candle key={i} x={h4x(i)} k={k} w={14} e={rp(t, b.out + 0.1 + i * 0.012, 0.3, EZ)} o={c01(rest * 1.5 - 0.2)} />)}
      {/* the up-trend */}
      <g opacity={tr}>{dr(`M${h4x(0)},${800} L${h4x(39) + 30},${262}`, tr, POS, 3, NS)}</g>
    </g>
    {tr > 0 && <g opacity={tr}>
      <Tri x={h4x(39) + 52} y={210} up c={POS} s={22} />
      {t >= b.up && <Rings x={h4x(39) + 52} y={240} t={t} at={b.up} c={POS} R={160} n={3} />}
    </g>}
    {/* live last-candle cursor */}
    <g opacity={c01(rest * 2) * fadeAll * (1 - zIn)}><circle cx={h4x(39)} cy={last[1]} r={6 + 3 * pulse} fill={POS} /><line x1={h4x(39)} x2={h4x(39)} y1={FR.y0 + 20} y2={FR.y1 - 20} stroke={W(0.18)} strokeDasharray="4 8" strokeDashoffset={-t * 20} /></g>
    {/* the zoom-in window: highlight then grow to the whole frame */}
    {hl > 0 && <g opacity={hl * (1 - rp(t, b.minutes + 0.3, 0.4))}>
      <rect x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx={10} fill={GOLD} fillOpacity={0.05} stroke={GOLD} strokeWidth={3} strokeDasharray="14 9" strokeDashoffset={-t * 22} />
      {t >= b.fifteen && <Rings x={1555} y={312} t={t} at={b.fifteen} c={GOLD} R={200} n={2} />}
    </g>}
    <PillIn t={t} at={b.four - 0.05} x={330} y={150} s="4-hour" size={36} o={1 - rp(t, b.fift, 0.3)} />
    <PillIn t={t} at={b.minutes - 0.1} x={330} y={150} s="15-minute" size={36} bg={GOLD} />
  </Svg>;
};

// ═════════ push … fair: ONE continuous 15-minute trade (push → box P → touches → fake break → back inside → buy → stop → run → next box → R:R 3 → next box).
const TK: K[] = [
  [800, 770, 765, 808], [770, 735, 728, 776], [735, 690, 684, 742], [690, 640, 632, 696], [640, 585, 578, 646], [585, 520, 512, 592], [520, 450, 442, 526], // push 0..6
  [450, 480, 440, 490], [480, 455, 448, 492], [455, 510, 452, 520], [510, 470, 462, 525], [470, 500, 445, 508], [500, 530, 495, 545],                    // box 7..12
  [530, 505, 500, 560], [505, 455, 450, 512], [455, 440, 420, 462], [440, 495, 436, 500], [495, 530, 490, 560], [530, 510, 500, 540],                    // 13 t1 · 15 t2 · 17 t3
  [510, 645, 505, 665],                                                                                                                                 // 19 the break (fake low 665)
  [645, 540, 535, 652],                                                                                                                                 // 20 back inside
  [540, 500, 495, 545], [500, 455, 448, 505], [455, 398, 390, 460], [398, 345, 338, 405], [345, 292, 285, 350], [292, 245, 238, 298], [245, 205, 198, 250], // run 21..27
  [205, 235, 195, 240], [235, 185, 180, 240], [185, 228, 178, 232], [228, 198, 190, 236],                                                             // next box 28..31
];
const tx = (i: number) => 260 + i * 36;
const BX = { x0: 494, x1: 926, y0: 420, y1: 560 }; const NB = { x0: 1250, x1: 1400, y0: 165, y1: 245 };
const ENTRY = 560, STOP = 680, TGT = 200; // schematic px: reward (360) = 3 × risk (120)
const BoxR: React.FC<{ t: number; x0: number; x1: number; y0: number; y1: number; e: number; col?: string; fill?: number; solid?: number }> = ({ t, x0, x1, y0, y1, e, col = GOLD, fill = 1, solid = 0 }) => e <= 0 ? null :
  <g opacity={e} transform={`translate(${(x0 + x1) / 2},${(y0 + y1) / 2}) scale(${(0.94 + 0.06 * e) * (1 + 0.008 * Math.sin(t * 2.2))}) translate(${-(x0 + x1) / 2},${-(y0 + y1) / 2})`}>
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={10} fill={POS} fillOpacity={0.06 * fill + 0.1 * solid} stroke={col} strokeWidth={2.8} strokeDasharray={solid > 0.5 ? undefined : "12 9"} strokeDashoffset={-t * 16} />
    <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx={14} fill="none" stroke={col} strokeOpacity={0.12} strokeWidth={10} />
  </g>;
const Touch: React.FC<{ t: number; at: number; x: number; y: number; n: number }> = ({ t, at, x, y, n }) => { const k = rp(t, at, 0.35, EZ); if (k <= 0) return null;
  return <g opacity={k} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * k})`}><circle r={25} fill="rgba(4,9,13,0.78)" stroke={GOLD} strokeWidth={3} /><text y={10} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={30}>{n}</text>
    {k < 1 && <circle r={25 + 34 * k} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - k)} strokeWidth={2} />}</g>; };
const Flow: React.FC<{ t: number; pts: readonly (readonly [number, number])[]; n?: number; c?: string; o?: number; sp?: number }> = ({ t, pts, n = 10, c = POS, o = 0.7, sp = 0.35 }) => {
  const at = (u: number) => { const L = pts.length - 1; const f = u * L; const i = Math.min(L - 1, Math.floor(f)); const k = f - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)] as const; };
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; const [x, y] = at(u); return <circle key={i} cx={x} cy={y} r={4.5} fill={c} opacity={Math.sin(u * Math.PI)} />; })}</g>; };

export const Trade06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const d = (x: number, m = 0.12) => Math.max(m, x);
  const AP: [number, number][] = [
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => [0.05 + i * 0.14, 0.22] as [number, number]),
    ...[0, 1, 2, 3, 4, 5].map((i) => [b.side + i * 0.3, 0.28] as [number, number]),
    [b.t1 - 0.28, 0.28], [b.t1 + 0.3, 0.25], [b.t2 - 0.28, 0.28], [b.t2 + 0.25, 0.25], [b.t3 - 0.28, 0.28], [b.t3 + 0.22, 0.25],
    [b.smash - 0.35, 0.45], [b.closes - 0.1, d(b.inside - b.closes + 0.1)],
    [b.run + 0.15, 0.3], [b.run + 0.55, 0.3], [b.top - 0.35, 0.3], [b.top + 0.2, 0.3], [b.top + 0.55, 0.3], [b.next - 0.65, 0.3], [b.next - 0.3, 0.3],
    [b.next + 0.3, 0.25], [b.next + 0.6, 0.25], [b.next + 0.9, 0.25], [b.next + 1.2, 0.25],
  ];
  const E = AP.map(([a, du]) => rp(t, a, du, EZ)); let last = 0; E.forEach((e, i) => { if (e > 0) last = i; });
  const lk = TK[last]; const cy = lerp(lk[0], lk[1], E[last]); const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const dimW = 1 - 0.6 * rp(t, b.where, 0.5); // secondary trade marks dim in the profit-taking beat
  const boxE = rp(t, b.side + 0.25, 0.6, EZ); const solid = rp(t, b.t3 + 0.2, 0.4);
  const qE = rp(t, b.would, 0.35, EZ) * (1 - rp(t, b.closes, 0.4)); const sellE = rp(t, b.sell - 0.05, 0.3, EZ) * (1 - rp(t, b.closes, 0.4)); const xE = rp(t, b.no, 0.4, EIO) * (1 - rp(t, b.closes, 0.4));
  const ent = rp(t, b.enter, 0.5, EIO); const stp = rp(t, b.sl, 0.5, EIO); const tg = rp(t, b.target, 0.6, EIO);
  const risk = rp(t, b.risk - 0.1, 0.35, EZ); const rew = rp(t, b.big - 0.05, 0.6, EIO);
  const nbE = rp(t, b.target, 0.5, EZ); const nbSolid = rp(t, b.next, 0.4); const lit = rp(t, b.fair, 0.5);
  const rides = rp(t, b.rides - 0.2, 0.5); const fv = rp(t, b.fairv - 0.1, 0.5); const nx = rp(t, b.nextb - 0.1, 0.7, EIO);
  const fvPulse = fv * (0.5 + 0.5 * Math.sin(t * 4));
  return <Svg><Ambient t={t} seed={62} />
    <Frame t={t} e={1} />
    <Pill x={330} y={150} s="15-minute" size={36} bg={GOLD} o={1 - 0.55 * rp(t, b.side, 0.5)} />
    {/* the push (P stem) as a glowing guide under the candles */}
    <Glow d={`M${tx(0)},${800} L${tx(6)},${446}`} c="#fff" sw={2} e={rp(t, 0.05, 1.0, EIO)} o={0.35} />
    {/* box 1 */}
    <BoxR t={t} {...BX} e={boxE} solid={solid} fill={1 + 1.5 * fvPulse} />
    {/* the P */}
    {(() => { const k = rp(t, b.p - 0.05, 0.4, EZ); if (k <= 0) return null; const s = slam(t, b.p);
      return <g opacity={k * (1 - 0.5 * rp(t, b.brk, 0.5))}><g transform={`translate(330,330) scale(${0.85 + 0.15 * k + 0.1 * (s - 1)}) translate(-330,-330)`}><Big x={330} y={410} s="P" size={230} /></g>
        {t >= b.p && <Rings x={330} y={330} t={t} at={b.p} c="#fff" R={200} n={2} />}</g>; })()}
    {/* candles */}
    {TK.map((k, i) => <Candle key={i} x={tx(i)} k={k} e={E[i]} />)}
    {/* touches 1 2 3 + "3 touches" */}
    <Touch t={t} at={b.t1} x={tx(13)} y={BX.y1} n={1} /><Touch t={t} at={b.t2} x={tx(15)} y={BX.y0} n={2} /><Touch t={t} at={b.t3} x={tx(17)} y={BX.y1} n={3} />
    <PillIn t={t} at={b.t3 + 0.3} x={680} y={350} s="3 touches" size={34} bg={GOLD} o={1 - 0.5 * rp(t, b.brk, 0.5)} />
    {/* the break: "?" · a sell arrow · ✗ on "Don't" */}
    {t >= b.smash && <Rings x={tx(19)} y={665} t={t} at={b.smash} c={C.peach} R={170} n={3} />}
    {qE > 0 && <g opacity={qE} transform={`translate(${shake(t, b.no, 10)},0)`}>
      <g transform={`translate(1170,560) scale(${0.8 + 0.2 * qE}) translate(-1170,-560)`}><text x={1170} y={640} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={230} fill={C.peach} opacity={1 - 0.6 * xE}>?</text></g>
      <g opacity={sellE}><Tri x={1330} y={640} up={false} c={C.peach} s={30} /><line x1={1330} x2={1330} y1={520} y2={600} stroke={C.peach} strokeWidth={8} strokeLinecap="round" /></g>
      <Xg x={1330} y={575} r={60} e={xE} />
    </g>}
    {/* back inside ✓ + "fake low" */}
    <g opacity={rp(t, b.inside - 0.1, 0.3) * (1 - 0.7 * rp(t, b.run, 0.5))}><Check x={tx(20) + 6} y={478} s={30} e={rp(t, b.inside - 0.1, 0.4, EIO)} /></g>
    <g opacity={rp(t, b.closes, 0.4) * dimW}><line x1={tx(19)} x2={tx(19)} y1={672} y2={705} stroke={C.peach} strokeWidth={2} strokeDasharray="3 5" /><Lb x={tx(19)} y={742} s="fake low" size={30} c={C.peach} /></g>
    {/* buy at the edge · stop under the low · target at the next box */}
    <g opacity={dimW}>
      {ent > 0 && <g>{dash([[tx(20) + 20, ENTRY], [1500, ENTRY]], ent, POS, 2.4, "8 8")}
        <g opacity={rp(t, b.enter, 0.3)} transform={`translate(0,${(1 - rp(t, b.enter, 0.4, EZ)) * 30})`}><Tri x={tx(20) + 46} y={ENTRY + 6} up c={POS} s={20} /></g>
        {t >= b.edge && <Rings x={tx(20) + 46} y={ENTRY} t={t} at={b.edge} c={POS} R={110} n={2} />}</g>}
      {stp > 0 && <g>{dr(`M900,${STOP} L1500,${STOP}`, stp, C.peach, 6)}<g opacity={rp(t, b.low - 0.2, 0.3)}><Lb x={1520} y={STOP + 11} s="stop" size={32} c={C.peach} a="start" /></g></g>}
      {tg > 0 && <g>{dash([[1000, TGT], [1500, TGT]], tg, GOLD, 3, "10 8")}<g opacity={rp(t, b.target + 0.2, 0.3)}><Lb x={1520} y={TGT + 11} s="target" size={32} c={GOLD} a="start" /></g></g>}
      {/* R:R — one peach risk block vs three mint blocks of the same height */}
      {risk > 0 && <rect x={1440} y={ENTRY} width={36} height={(STOP - ENTRY) * risk} rx={5} fill={C.peach} fillOpacity={0.35} stroke={C.peach} strokeWidth={2.4} />}
      {[0, 1, 2].map((k) => { const e = rp(t, b.big - 0.05 + k * 0.2, 0.3, EZ); if (e <= 0) return null; const y1 = ENTRY - k * 120, y0 = y1 - 120 * e;
        return <rect key={k} x={1440} y={y0} width={36} height={y1 - y0 - 3} rx={5} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={2.4} />; })}
      <PillIn t={t} at={b.reward + 0.15} x={1600} y={410} s="R:R 3" size={36} bg={POS} />
    </g>
    {/* the next box (gold), lit when price arrives, "next box" on "next" */}
    <BoxR t={t} {...NB} e={nbE} solid={nbSolid} fill={1 + 2 * lit + 1.5 * fvPulse} />
    {t >= b.next && <Rings x={(NB.x0 + NB.x1) / 2} y={(NB.y0 + NB.y1) / 2} t={t} at={b.next} c={GOLD} R={170} n={2} />}
    {t >= b.where && <Rings x={(NB.x0 + NB.x1) / 2} y={(NB.y0 + NB.y1) / 2} t={t} at={b.where} c={GOLD} R={220} n={3} />}
    <PillIn t={t} at={b.fair} x={1080} y={150} s="next box" size={36} bg={GOLD} />
    {/* box → box: price rides from one area of fair value to the next */}
    {rides > 0 && <Flow t={t} pts={[[710, 490], [960, 520], [1110, 380], [1325, 205]]} o={0.85 * rides} n={12} />}
    {nx > 0 && <g opacity={nx}>{dash([[NB.x1 + 10, NB.y0 + 10], [1560, 118]], nx, GOLD, 2.4, "8 9")}
      <rect x={1570} y={100} width={150} height={60} rx={8} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 16} opacity={c01(nx * 2 - 1)} /></g>}
    {/* live cursor on the last candle */}
    <g opacity={0.9}><circle cx={tx(last)} cy={cy} r={5 + 3 * pulse} fill="#fff" /><circle cx={tx(last)} cy={cy} r={14 + 10 * pulse} fill="none" stroke="#fff" strokeOpacity={0.25 * (1 - pulse)} /></g>
  </Svg>;
};

// ═════════ ath → flip: at an all-time high there is no box above → measure the first push, project it 1 : 1 → then flip the drawing: the short.
//   b = {all, nobox, above, measures, first, projects, forward, one, flip, down, short}
export const Ath06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const CY = 450; const fl = rp(t, b.flip, Math.max(0.3, b.down - b.flip), EIO); const sY = lerp(1, -1, fl); const lab = 1 - rp(t, b.flip - 0.05, 0.25);
  const push = rp(t, 0.02, 0.5, EIO); const box = rp(t, 0.3, 0.5, EZ); const ath = rp(t, b.all - 0.1, 0.6, EIO);
  const slot = rp(t, b.nobox - 0.1, 0.4, EZ) * (1 - rp(t, b.projects, 0.5)); const slotX = rp(t, b.above, 0.4, EIO);
  const meas = rp(t, b.measures, 0.6, EIO); const hot = rp(t, b.first, 0.3) * (1 - 0.6 * rp(t, b.projects, 0.4));
  const pr = rp(t, b.projects, Math.max(0.3, b.forward - b.projects + 0.1), EIO); const cont = rp(t, b.projects + 0.1, 0.9, EIO); const tg = rp(t, b.forward, 0.4, EIO);
  const one = rp(t, b.one - 0.05, 0.4, EZ); const peach = rp(t, b.flip + 0.2, 0.5);
  const zig = Array.from({ length: 9 }, (_, i) => [660 + i * 40, (i % 2 ? 418 : 482) + 5 * Math.sin(t * 2 + i)] as const);
  const Bracket = ({ x, y0, y1, dash }: { x: number; y0: number; y1: number; dash?: boolean }) => <g stroke={GOLD} strokeWidth={4} strokeLinecap="round" strokeDasharray={dash ? "10 8" : undefined} fill="none">
    <line x1={x} x2={x} y1={y0} y2={y1} /><line x1={x - 18} x2={x + 18} y1={y0} y2={y0} /><line x1={x - 18} x2={x + 18} y1={y1} y2={y1} /></g>;
  return <Svg><Ambient t={t} seed={63} />
    <Frame t={t} e={1} o={0.7} />
    <g transform={`translate(0,${CY}) scale(1,${sY}) translate(0,${-CY})`}>
      {/* the all-time-high line */}
      {dash([[260, 400], [1500, 400]], ath, "#fff", 2, "6 9", 0.55)}
      {/* first push + box */}
      <Glow d="M400,760 L640,500" c={hot > 0.5 ? GOLD : "#fff"} sw={4} e={push} />
      {peach > 0 && <Glow d="M400,760 L640,500" c={C.peach} sw={4} e={1} o={peach} />}
      <BoxR t={t} x0={640} x1={1000} y0={400} y1={500} e={box} />
      <path d={zig.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={W(0.7)} strokeWidth={2.4} opacity={box * 0.8} />
      {/* no box above: an empty dashed slot, struck out */}
      {slot > 0 && <g opacity={slot}><rect x={640} y={190} width={360} height={140} rx={10} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={-t * 14} />
        <Xg x={820} y={260} r={44} e={slotX} sw={7} /></g>}
      {/* measure the first push, project it from the top of the box */}
      {meas > 0 && <g opacity={meas}><Bracket x={340} y0={760} y1={lerp(760, 500, meas)} />{hot > 0 && <rect x={322} y={500} width={36} height={260} rx={8} fill={GOLD} fillOpacity={0.14 * hot} />}</g>}
      {pr > 0 && <g opacity={c01(pr * 3)} transform={`translate(${lerp(0, 720, pr)},${lerp(0, -360, pr)})`}><Bracket x={340} y0={760} y1={500} dash /></g>}
      {dash([[1000, 450], [1110, 330], [1160, 370], [1300, 140]], cont, POS, 3)}
      {tg > 0 && dr("M1000,140 L1500,140", tg, GOLD, 3)}
      {tg > 0 && <circle cx={1300} cy={140} r={8 + 4 * Math.sin(t * 5)} fill={POS} opacity={tg} />}
    </g>
    {/* labels never mirror: they live outside the flipped group */}
    <g opacity={lab}>
      <PillIn t={t} at={b.all + 0.1} x={1640} y={400} s="all-time high" size={30} />
      <g opacity={tg}><Lb x={1520} y={151} s="target" size={32} c={GOLD} a="start" /></g>
      <PillIn t={t} at={b.one - 0.05} x={820} y={640} s="1 : 1" size={40} bg={GOLD} />
      {one > 0 && t >= b.one && <Rings x={820} y={640} t={t} at={b.one} c={GOLD} R={150} n={2} />}
    </g>
    {/* after the flip: B + short */}
    {(() => { const k = rp(t, b.down, 0.4, EZ); if (k <= 0) return null; return <g opacity={k}>
      <g transform={`translate(205,300) scale(${0.85 + 0.15 * k + 0.1 * (slam(t, b.down) - 1)}) translate(-205,-300)`}><Big x={205} y={370} s="B" size={210} c={C.peach} /></g>
      <Lb x={1520} y={771} s="target" size={32} c={GOLD} a="start" />
      {t >= b.down && <Rays x={205} y={300} t={t} at={b.down} c={C.peach} n={18} r0={120} r1={140} />}</g>; })()}
    <PillIn t={t} at={b.short - 0.05} x={820} y={250} s="short" size={48} bg={C.peach} />
    {t >= b.short && <Rings x={820} y={250} t={t} at={b.short} c={C.peach} R={200} n={3} />}
  </Svg>;
};
