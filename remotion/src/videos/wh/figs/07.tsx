// WH v1 · 07_copy — test 4, the copy. A $100,000 shadow copier for every whale (same positions, same time, same relative size), the 0.045% fee,
// liquidation at $0, real 1-minute prices for 5 coins (87%), the 10,000-fill buffer (a few hours for the busiest), the 9 / 29 / 62 split → 24 copyable,
// −$170M for the cut-off ones, 24 × $100,000 = $2.4M → −$496k, −20.7% avg, 6 of 24 wiped (a quarter), "?" on sizing.
// Also exports helpers reused by figs/08 and figs/09 (MINUS, fK, GlowC, Shadow2, Ring24, CLK).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { fmtN, Strike, PHYL } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const MINUS = "−";
/** motif Glow, but draws nothing while e ≤ 0 (a 0-length dash with round caps leaves dots). */
export const GlowE: React.FC<{ d: string; c: string; sw?: number; e?: number; o?: number }> = (p) => ((p.e ?? 1) <= 0.002 ? null : <Glow {...p} />);
/** $k money: −$496k */
export const fK = (k: number) => `${k < 0 ? MINUS : ""}$${Math.round(Math.abs(k))}k`;
/** luminous circle (stacked strokes). e = draw-on. */
export const GlowC: React.FC<{ x: number; y: number; r: number; c: string; sw?: number; e?: number; o?: number; dash?: string }> = ({ x, y, r, c, sw = 2.2, e = 1, o = 1, dash }) =>
  <g opacity={o} transform={`translate(${x},${y}) rotate(-90)`}>
    {[[sw * 5, 0.07], [sw * 2.4, 0.16], [sw, 1]].map(([w, a], i) => <circle key={i} r={r} fill="none" stroke={c} strokeWidth={w} strokeOpacity={a} pathLength={1} strokeDasharray={dash && i === 2 ? dash : `${c01(e)} 1`} />)}
  </g>;
const P = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;

// ── Shadow2: variant of motifs `Shadow` (copied under a new name): both lines DRAW ON with e, and the copier's dive to the floor animates at `cut`
//    (motif Shadow draws the copier fully from t = 0 and its dive is static). `topup` = local time mint deposit ticks appear on the whale line.
const fS = (u: number) => Math.sin(u * 9.5) * 0.18 + Math.sin(u * 3.1 + 1) * 0.22 - u * 0.1;
export const shadowPts = (w: number, h: number, lag = 0.03) => {
  const N = 120; const cu = 0.62;
  const whale = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), -fS(u) * h] as const; });
  const base = (u: number) => -fS(Math.max(0, u - lag)) * h + 26;
  const floorY = base(Math.round(N * cu) / N) + h * 0.4;
  return { whale, base, floorY, N, cu };
};
export const Shadow2: React.FC<{ x?: number; y?: number; w?: number; h?: number; t: number; e?: number; cut?: number; topup?: number; o?: number; floorLabel?: boolean }> =
  ({ x = 960, y = 440, w = 1300, h = 380, t, e = 1, cut = -1, topup = -1, o = 1, floorLabel = true }) => {
  const { whale, base, floorY, N, cu } = shadowPts(w, h);
  const k = cut < 0 ? 0 : rp(t, cut, 0.7, EIO); const uEnd = lerp(1, cu, k) * c01(e);
  const cp = Array.from({ length: Math.max(2, Math.round(N * uEnd) + 1) }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), base(u) + k * Math.pow(c01(u / cu), 6) * h * 0.4] as const; });
  const last = cp[cp.length - 1];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <GlowE d={path(whale)} c={W(0.85)} sw={2.4} e={e} />
    {dr(path(cp), 1, POS, 2.4, { strokeOpacity: 0.95 })}
    {topup >= 0 && [0.68, 0.78, 0.88].map((u, i) => { const ee = rp(t, topup + i * 0.25, 0.4); const p = whale[Math.round(u * N)];
      return ee > 0 && <g key={i} opacity={ee} transform={`translate(${p[0]},${p[1] + 60 - 30 * ee})`}><line x1={0} y1={30} x2={0} y2={-8} stroke={POS} strokeWidth={2.4} strokeLinecap="round" /><path d="M-8,0 L0,-10 L8,0" fill="none" stroke={POS} strokeWidth={2.4} strokeLinecap="round" /></g>; })}
    {k > 0 && <>
      <line x1={-w / 2 - 20} x2={w / 2 + 20} y1={floorY} y2={floorY} stroke={W(0.4)} strokeDasharray="2 8" strokeWidth={1.5} opacity={k} />
      {floorLabel && <g opacity={k}><Lb x={-w / 2 - 34} y={floorY + 10} s="$0" size={30} c={W(0.75)} a="end" /></g>}
      {k >= 1 && <g transform={`translate(${last[0]},${last[1]})`}><circle r={13 + 6 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2.2} /><circle r={6} fill={NEG} /></g>}
    </>}
  </g>;
};
export const shadowLast = (w = 1300, h = 380) => { const { base, floorY, N, cu } = shadowPts(w, h); const u = Math.round(N * cu) / N; void base; return [lerp(-w / 2, w / 2, u), floorY] as const; };

/** 24 copier nodes on a ring (index 0 at the top, clockwise). col(i) colour, hollow(i) = wiped. */
export const Ring24: React.FC<{ x?: number; y?: number; r?: number; t: number; e?: number; col?: (i: number) => string; hollow?: (i: number) => number; spokes?: number; snap?: number }> =
  ({ x = 960, y = 450, r = 300, t, e = 1, col = () => POS, hollow = () => 0, spokes = 0, snap = -1 }) => <g>
  {Array.from({ length: 24 }, (_, i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI * 2 + Math.sin(t * 0.4) * 0.01; const [nx, ny] = P(x, y, r, a); const ee = c01(e * 24 * 1.4 - i * 1.4 + 1); const hl = hollow(i); const c = col(i);
    const sn = snap >= 0 && i < 6 ? rp(t, snap, 0.5) : 0; const [mx, my] = P(x, y, r * 0.5, a);
    return ee > 0 && <g key={i} opacity={ee}>
      {spokes > 0 && (sn > 0 ? <>
        <line x1={x + Math.cos(a) * 40} y1={y + Math.sin(a) * 40} x2={mx - Math.cos(a) * 20 * sn} y2={my - Math.sin(a) * 20 * sn} stroke={POS} strokeOpacity={0.4 * (1 - sn * 0.6)} strokeWidth={1.4} />
        <line x1={mx + Math.cos(a) * 20 * sn + Math.sin(a) * 16 * sn} y1={my + Math.sin(a) * 20 * sn - Math.cos(a) * 16 * sn} x2={nx - Math.cos(a) * 24} y2={ny - Math.sin(a) * 24} stroke={NEG} strokeOpacity={0.6 * (1 - sn * 0.5)} strokeWidth={1.4} />
      </> : <line x1={x + Math.cos(a) * 40} y1={y + Math.sin(a) * 40} x2={lerp(x + Math.cos(a) * 40, nx - Math.cos(a) * 24, c01(spokes))} y2={lerp(y + Math.sin(a) * 40, ny - Math.sin(a) * 24, c01(spokes))} stroke={c} strokeOpacity={0.4} strokeWidth={1.4} />)}
      <circle cx={nx} cy={ny} r={20} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.2} />
      <circle cx={nx} cy={ny} r={7 * (1 - hl)} fill={c} />
      {hl > 0 && <g opacity={hl}><line x1={nx - 11} y1={ny - 11} x2={nx + 11} y2={ny + 11} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" /><line x1={nx + 11} y1={ny - 11} x2={nx - 11} y2={ny + 11} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" /></g>}
    </g>; })}
</g>;

/** thin clock ring: 60 minute ticks; `arc` = minutes highlighted from 12 o'clock (coral); `hand` = angle in minutes. */
export const CLK: React.FC<{ x: number; y: number; r: number; t: number; e?: number; arc?: number; c?: string; hand?: number; o?: number }> = ({ x, y, r, t, e = 1, arc = 0, c = NEG, hand, o = 1 }) => {
  const a = (m: number) => -Math.PI / 2 + (m / 60) * Math.PI * 2;
  const arcD = arc > 0.05 ? `M${P(x, y, r - 14, a(0)).join(",")} A${r - 14},${r - 14} 0 ${arc > 30 ? 1 : 0} 1 ${P(x, y, r - 14, a(arc)).join(",")}` : "";
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.5)} strokeWidth={1.4} pathLength={1} strokeDasharray={`${c01(e)} 1`} transform={`rotate(-90 ${x} ${y})`} />
    {Array.from({ length: Math.round(60 * c01(e)) }, (_, i) => { const L = i % 5 === 0 ? 14 : 6; const [x0, y0] = P(x, y, r, a(i)), [x1, y1] = P(x, y, r - L, a(i)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(i % 5 === 0 ? 0.75 : 0.4)} strokeWidth={i % 5 === 0 ? 1.8 : 1} />; })}
    {arcD && <GlowE d={arcD} c={c} sw={3} />}
    {hand !== undefined && (() => { const [hx, hy] = P(x, y, r * 0.78, a(hand)); return <><line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><circle cx={x} cy={y} r={5} fill="#fff" /></>; })()}
  </g>;
};

// ── sim · a copier for every whale: 12 whales orbit (one lit), a mint shadow node tethered to the whale; $100,000 lands on "thousand" and holds.
export const Copier100k: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEvery, bSim, bHund, bLand] = b; const wx = 620, wy = 430, cx = 1320, cy = 430;
  const orb = rp(t, bEvery, 0.8); const cop = rp(t, bSim, 0.7); const v = count(t, bHund, bLand - bHund, SRC.copy.perWhale);
  return <Svg>
    <TickRing x={wx} y={wy} r={185} t={t} n={90} major={9} e={rp(t, 0, 0.8)} o={0.55} />
    <GlowC x={wx} y={wy} r={140} c={W(0.9)} e={rp(t, 0.1, 0.9)} />
    {(() => { const pts = Array.from({ length: 61 }, (_, i) => [lerp(-90, 90, i / 60), -Math.sin(i / 60 * 7) * 30 - i * 0.6] as const);
      return <g transform={`translate(${wx},${wy})`}><GlowE d={path(pts)} c="#fff" sw={2.2} e={rp(t, 0.2, 0.9)} />{cop > 0 && dr(path(pts.map(([x, y]) => [x, y + 16] as const)), cop, POS, 2.2, { strokeDasharray: undefined, strokeOpacity: cop })}</g>; })()}
    <Lb x={wx} y={wy + 250} s="whale" size={32} c={W(0.85)} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.25; const [x, y] = P(wx, wy, 270, a); const ee = c01(orb * 12 - i * 0.6);
      return ee > 0 && <g key={i} opacity={ee}><circle cx={x} cy={y} r={i === 0 ? 9 : 5} fill={i === 0 ? "#fff" : W(0.55)} />
        {cop > 0 && <circle cx={x + Math.cos(a) * 16} cy={y + Math.sin(a) * 16} r={3.2} fill={POS} opacity={cop} />}</g>; })}
    {cop > 0 && <g opacity={cop}>
      <line x1={wx + 200} x2={cx - 170} y1={wy} y2={cy} stroke={POS} strokeWidth={1.6} strokeDasharray="3 9" strokeDashoffset={-t * 30} />
      <GlowC x={cx} y={cy} r={150} c={POS} e={cop} />
      <TickRing x={cx} y={cy} r={170} t={-t} n={60} major={6} c={POS} o={0.4} e={cop} />
      <Lb x={cx} y={cy + 12} s="copier" size={34} c={POS} />
    </g>}
    {t >= bHund && <Big x={cx} y={cy + 300} s={`$${fmtN(v)}`} size={110} />}
    <Rings x={cx} y={cy} t={t} at={bLand} c={POS} R={260} n={2} />
  </Svg>;
};

// ── same / size · same positions (open ▲ / close ■ on both lines), same time (dotted verticals), then the same size relative to each account (equal wedges).
const OPENS = [0.12, 0.33, 0.55, 0.74];
export const SamePos: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPos, bOpen, bClose, bTime] = b; const w = 1300, h = 380, x0 = 960, y0 = 440; const { whale, base, N } = shadowPts(w, h);
  const e = rp(t, 0, 1.1, EIO);
  const mk = (u: number, dy: number, kind: "o" | "c", ee: number, c: string) => { const i = Math.round(u * N); const p = whale[i]; const yy = dy === 0 ? p[1] : base(u);
    return ee > 0 && <g transform={`translate(${p[0]},${yy})`} opacity={ee}>{kind === "o" ? <path d="M0,-11 L10,7 L-10,7 Z" fill="none" stroke={c} strokeWidth={2.4} strokeLinejoin="round" /> : <rect x={-8} y={-8} width={16} height={16} fill="none" stroke={c} strokeWidth={2.4} />}</g>; };
  return <Svg>
    <Shadow2 x={x0} y={y0} w={w} h={h} t={t} e={e} />
    <g transform={`translate(${x0},${y0})`}>
      {OPENS.map((u, k) => { const uc = u + 0.07; const ep = rp(t, bPos + k * 0.12, 0.35); const eo = rp(t, bOpen + k * 0.08, 0.3); const ec = rp(t, bClose + k * 0.08, 0.3); const et = rp(t, bTime + k * 0.1, 0.4);
        return <g key={k}>
          {mk(u, 0, "o", Math.max(ep * 0.5, eo), W(0.95))}{mk(u, 1, "o", eo, POS)}
          {mk(uc, 0, "c", Math.max(ep * 0.5, ec), W(0.95))}{mk(uc, 1, "c", ec, POS)}
          {et > 0 && [u, uc].map((uu) => { const xx = lerp(-w / 2, w / 2, uu); return <line key={uu} x1={xx} x2={xx} y1={-h * 0.62} y2={lerp(-h * 0.62, h * 0.55, et)} stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="2 6" />; })}
        </g>; })}
    </g>
    <g opacity={rp(t, 0.3, 0.5)}><Lb x={285} y={372} s="whale" size={30} c={W(0.85)} a="end" /><Lb x={285} y={420} s="copier" size={30} c={POS} a="end" /></g>
    <g opacity={rp(t, bOpen, 0.4)}><Pill x={760} y={820} s="open" /></g>
    <g opacity={rp(t, bClose, 0.4)}><Pill x={960} y={820} s="close" /></g>
    <g opacity={rp(t, bTime, 0.4)}><Pill x={1190} y={820} s="same time" bg={GOLD} /></g>
  </Svg>;
};
export const SameSize: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRel, bAcc] = b; const sw = rp(t, bRel, 0.9, EIO) * 0.3; const eq = rp(t, bAcc, 0.5);
  const wedge = (x: number, y: number, r: number, f: number) => { if (f <= 0.001) return ""; const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2; const [x1, y1] = P(x, y, r, a0), [x2, y2] = P(x, y, r, a1);
    return `M${x},${y} L${x1},${y1} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x2},${y2} Z`; };
  return <Svg>
    <TickRing x={620} y={440} r={265} t={t} n={100} major={10} o={0.45} e={rp(t, 0, 0.7)} />
    <GlowC x={620} y={440} r={240} c={W(0.9)} e={rp(t, 0, 0.8)} />
    <GlowC x={1340} y={440} r={110} c={POS} e={rp(t, 0.15, 0.8)} />
    <TickRing x={1340} y={440} r={130} t={-t} n={100} major={10} c={POS} o={0.4} e={rp(t, 0.15, 0.7)} />
    {sw > 0 && <><path d={wedge(620, 440, 240, sw)} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={2.2} /><path d={wedge(1340, 440, 110, sw)} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={2.2} /></>}
    {sw > 0 && <line x1={620} y1={440} x2={1340} y2={440} stroke={W(0.25)} strokeDasharray="2 8" />}
    <Lb x={620} y={760} s="his account" size={32} c={W(0.85)} />
    <Lb x={1340} y={620} s="$100,000" size={34} c={POS} />
    <g opacity={eq}><Big x={980} y={470} s="=" size={110} c={GOLD} /><Lb x={980} y={540} s="same %" size={32} c={GOLD} /></g>
    <Rings x={980} y={440} t={t} at={bAcc} c={GOLD} R={200} n={2} />
  </Svg>;
};

// ── fee · Hyperliquid logo, 0.045% per trade, every trade tick nicks a coral chip.
export const Fee: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHl, bFee, bEvery] = b; const fe = rp(t, bFee, 0.5); const NT = 16;
  return <>
    <Svg>
      <TickRing x={960} y={420} r={230} t={t} n={120} major={10} c={W(0.45)} e={rp(t, 0, 0.9)} />
      <GlowC x={960} y={420} r={205} c={NEG} e={fe} o={0.8} />
      {fe > 0 && <g opacity={fe}><Big x={960} y={450} s={`${SRC.copy.feePct}%`} size={108} /><Lb x={960} y={520} s="per trade" size={32} c={NEG} /></g>}
      <line x1={260} x2={1660} y1={740} y2={740} stroke={W(0.4)} strokeWidth={1.5} />
      {Array.from({ length: NT }, (_, i) => { const x = lerp(300, 1620, i / (NT - 1)); const ee = rp(t, bEvery + i * 0.07, 0.3); const drop = rp(t, bEvery + i * 0.07 + 0.1, 0.6);
        return <g key={i}><line x1={x} x2={x} y1={712} y2={768} stroke={ee > 0 ? NEG : W(0.6)} strokeWidth={2} />
          {ee > 0 && <circle cx={x} cy={740 + drop * 70} r={5} fill={NEG} opacity={1 - drop * 0.7} />}</g>; })}
      <g opacity={rp(t, 0, 0.4)}><Lb x={260} y={700} s="trades" size={28} c={W(0.6)} a="start" /></g>
    </Svg>
    <LogoAt slug="hyperliquid" t={t} at={bHl} x={960} y={110} h={56} />
  </>;
};

// ── liq · the copier is liquidated at $0 (the dive draws on "liquidated", the dot sits on the floor on "zero").
export const Liq: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLiq, bAcc, bZero] = b; const [lx, ly] = shadowLast(); const z = rp(t, bZero, 0.45);
  return <Svg>
    <Shadow2 t={t} e={rp(t, 0, 0.9, EIO)} cut={bLiq} />
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={285} y={372} s="whale" size={30} c={W(0.85)} a="end" /><Lb x={285} y={420} s="copier" size={30} c={POS} a="end" /></g>
    <g opacity={rp(t, bAcc, 0.4)}><Pill x={960 + lx} y={440 + ly + 80} s="liquidated" bg={NEG} /></g>
    {z > 0 && <g opacity={z}><Big x={960 + lx + 70} y={440 + ly + 210} s="$0" size={110} c={NEG} a="start" /></g>}
    <Rings x={960 + lx} y={440 + ly} t={t} at={bZero} c={NEG} R={160} n={3} />
  </Svg>;
};

// ── px / coins / p87 · Binance archive in a 60-minute ring (1-minute candles), 5 ticker pills land on their names, the 87% arc + "87%" lands on "eighty-seven".
const COINS = SRC.copy.coins; const CANG = [-90, -18, 54, 126, 198].map((d) => (d * Math.PI) / 180);
export const Prices: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMin, bPx, bBtc, bEth, bHype, bZec, bSol, b87, bLand] = b; const cx = 960, cy = 450; const cb = [bBtc, bEth, bHype, bZec, bSol];
  const arc = rp(t, b87, bLand - b87, EIO) * SRC.copy.coinSharePct / 100; const v = count(t, b87, bLand - b87, SRC.copy.coinSharePct); const logoO = 1 - rp(t, b87 - 0.3, 0.4);
  const R0 = 250; const cand = Array.from({ length: 60 }, (_, i) => { const R = rng(i + 3); return [R(), R()] as const; });
  return <>
    <Svg>
      <CLK x={cx} y={cy} r={290} t={t} e={rp(t, 0, 0.8)} hand={t < b87 ? (t >= bMin ? (t - bMin) * 22 : 0) : undefined} o={0.9} />
      {Array.from({ length: 60 }, (_, i) => { const ee = rp(t, bPx + i * 0.012, 0.3); const a = -Math.PI / 2 + (i / 60) * Math.PI * 2; const [r1, r2] = cand[i]; const up = r1 > 0.42; const m = R0 - 20 + r2 * 20; const hh = 8 + r1 * 18;
        const [x0, y0] = P(cx, cy, m - hh, a), [x1, y1] = P(cx, cy, m + hh, a);
        return ee > 0 && <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={up ? POS : NEG} strokeWidth={3.4} strokeLinecap="round" opacity={ee * 0.85} />; })}
      {arc > 0 && <GlowE d={`M${P(cx, cy, 335, -Math.PI / 2).join(",")} A335,335 0 ${arc > 0.5 ? 1 : 0} 1 ${P(cx, cy, 335, -Math.PI / 2 + arc * Math.PI * 2 * 0.9999).join(",")}`} c={POS} sw={3} />}
      {COINS.map((s, i) => { const [x, y] = [cx + Math.cos(CANG[i]) * 560, cy + Math.sin(CANG[i]) * 370]; const ee = rp(t, cb[i], 0.4);
        return ee > 0 && <g key={s} opacity={ee}><line x1={cx + Math.cos(CANG[i]) * 345} y1={cy + Math.sin(CANG[i]) * 345} x2={x} y2={y} stroke={W(0.25)} strokeDasharray="2 6" />
          <Pill x={x} y={y + 8 - (1 - ee) * 12} s={s} size={32} /><Rings x={x} y={y} t={t} at={cb[i]} c={POS} R={90} n={1} /></g>; })}
      {t >= b87 && <g><Big x={cx} y={cy + 45} s={`${Math.round(v)}%`} size={140} c={POS} /><g opacity={rp(t, bLand, 0.4)}><Lb x={cx} y={cy + 110} s="of volume" size={30} c={W(0.75)} /></g></g>}
      <g opacity={rp(t, bMin, 0.4) * logoO}><Lb x={cx} y={cy + 95} s="1-minute" size={30} c={W(0.75)} /></g>
    </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: logoO }}><LogoAt slug="binance" t={t} at={0.1} x={cx} y={cy - 20} h={64} /></div>
  </>;
};

// ── lim / k10 · the free data keeps ~10,000 fills per wallet: a circular buffer (write head overwrites the oldest), 10,000 lands on "thousand".
export const Buffer: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHonest, bData, bTen, bLand, bPer] = b; const cx = 960, cy = 450; const n = 120; const on = rp(t, bData, 0.6);
  const head = (t - bData) * 2.2; const v = count(t, bTen, bLand - bTen, SRC.copy.fillsKept);
  return <Svg>
    <TickRing x={cx} y={cy} r={350} t={t} n={144} major={12} c={GOLD} o={0.55 * rp(t, bHonest, 0.6)} e={rp(t, bHonest, 0.8)} />
    <g opacity={rp(t, bHonest, 0.4) * (1 - rp(t, bData, 0.4))}><Pill x={cx} y={cy + 10} s="limit" bg={GOLD} /></g>
    {on > 0 && Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const age = ((head - a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2); const fr = 1 - age / (Math.PI * 2); const [x, y] = P(cx, cy, 290, a - Math.PI / 2);
      return <circle key={i} cx={x} cy={y} r={2 + 3.4 * fr} fill={fr > 0.97 ? "#fff" : fr < 0.15 ? NEG : POS} opacity={on * (0.15 + 0.8 * fr)} />; })}
    {on > 0 && (() => { const [hx, hy] = P(cx, cy, 290, head - Math.PI / 2), [ix, iy] = P(cx, cy, 250, head - Math.PI / 2); return <g opacity={on}><line x1={ix} y1={iy} x2={hx} y2={hy} stroke="#fff" strokeWidth={2.4} /><circle cx={hx} cy={hy} r={9} fill="none" stroke="#fff" strokeWidth={2} /></g>; })()}
    {t >= bTen && <Big x={cx} y={cy + 40} s={fmtN(v)} size={130} />}
    <g opacity={rp(t, bPer, 0.4)}><Lb x={cx} y={cy + 105} s="fills per wallet" size={32} c={POS} /></g>
    <g opacity={rp(t, bData, 0.4)}><Pill x={cx} y={115} s="free data" /></g>
  </Svg>;
};

// ── hrs · the 4-month copy window (Jul → Oct) on a ring; the buffer covers only a sliver at the end — "a few hours" for the busiest.
export const Hours: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBusy, bFew] = b; const cx = 960, cy = 470, r = 300; const a0 = (-210 * Math.PI) / 180, span = (240 * Math.PI) / 180; const ae = (u: number) => a0 + span * u;
  const e = rp(t, 0, 0.9, EIO); const sl = lerp(0.07, 0.006, rp(t, bBusy, 0.8, EIO)); const few = rp(t, bFew, 0.5);
  const arcD = (u0: number, u1: number, rr: number) => `M${P(cx, cy, rr, ae(u0)).join(",")} A${rr},${rr} 0 ${(u1 - u0) * 240 > 180 ? 1 : 0} 1 ${P(cx, cy, rr, ae(u1)).join(",")}`;
  const [sx, sy] = P(cx, cy, r, ae(1 - sl / 2));
  return <Svg>
    {dr(arcD(0, 1, r), e, W(0.3), 1.6, { strokeDasharray: "2 8" })}
    {["Jul", "Aug", "Sep", "Oct"].map((m, i) => { const [x, y] = P(cx, cy, r + 58, ae((i + 0.5) / 4)); const [t0x, t0y] = P(cx, cy, r - 12, ae(i / 4)), [t1x, t1y] = P(cx, cy, r + 12, ae(i / 4));
      return <g key={m} opacity={rp(t, 0.2 + i * 0.12, 0.4)}><line x1={t0x} y1={t0y} x2={t1x} y2={t1y} stroke={W(0.7)} strokeWidth={1.6} /><Lb x={x} y={y + 10} s={m} size={30} c={W(0.75)} /></g>; })}
    <GlowE d={arcD(1 - sl, 1, r)} c={few > 0 ? GOLD : POS} sw={5} e={rp(t, 0.5, 0.5)} />
    <Rings x={sx} y={sy} t={t} at={bFew} c={GOLD} R={120} n={2} />
    {few > 0 && <g opacity={few}><line x1={sx} y1={sy} x2={sx + 120} y2={sy + 140} stroke={GOLD} strokeWidth={1.4} strokeDasharray="2 6" /><Pill x={sx + 150} y={sy + 170} s="a few hours" bg={GOLD} /></g>}
    <Lb x={cx} y={cy - 10} s="10,000 fills" size={40} c={W(0.85)} />
    <g opacity={rp(t, bBusy, 0.4)}><Pill x={cx} y={cy + 60} s="busiest" bg={NEG} /></g>
    <g opacity={rp(t, 0.4, 0.4)}><Lb x={cx} y={cy + 140} s="no data" size={28} c={W(0.45)} /></g>
  </Svg>;
};

// ── n24 · the top 100 as a 10×10 waffle: 9 no trades / 29 full history / 62 cut off; 24 of the 29 copyable (lands on "twenty-four").
const WAF = Array.from({ length: 100 }, (_, i) => ({ x: 520 + (i % 10) * 48, y: 230 + Math.floor(i / 10) * 48, g: i < 9 ? 0 : i < 38 ? 1 : 2 }));
export const Split24: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTF, bLand, bFully] = b; const lit = rp(t, bTF, 0.5); const cols = [W(0.35), POS, NEG];
  const rows: [number, string, number][] = [[SRC.copy.split[2], "cut off", 2], [SRC.copy.split[1], "full history", 1], [SRC.copy.split[0], "no trades", 0]];
  const v = count(t, bTF, bLand - bTF, SRC.copy.copyable);
  return <Svg>
    {WAF.map((d, i) => { const ee = rp(t, d.g === 2 ? 0 : d.g === 1 ? 0.2 : 0.4, 0.4); const cp = d.g === 1 && i - 9 < 24; const dim = d.g === 1 && !cp ? lit * 0.6 : 0;
      return ee > 0 && <g key={i} opacity={ee * (1 - dim)}>
        <circle cx={d.x} cy={d.y} r={13} fill={d.g === 0 ? "none" : cols[d.g]} fillOpacity={d.g === 2 ? 0.35 : 0.8} stroke={cols[d.g]} strokeWidth={1.6} />
        {cp && lit > 0 && <circle cx={d.x} cy={d.y} r={19 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={GOLD} strokeWidth={2} opacity={lit} />}
      </g>; })}
    {rows.map(([n, s, g], k) => { const ee = rp(t, [0, 0.2, 0.4][k], 0.4); return <g key={s} opacity={ee * (g === 1 ? 1 : 1 - lit * 0.5)}>
      <circle cx={1110} cy={300 + k * 100 - 12} r={13} fill={g === 0 ? "none" : cols[g]} fillOpacity={0.8} stroke={cols[g]} strokeWidth={1.6} />
      <Lb x={1145} y={300 + k * 100} s={`${n}`} size={50} c="#fff" a="start" w={300} /><Lb x={1225} y={300 + k * 100} s={s} size={32} c={cols[g] === W(0.35) ? W(0.6) : cols[g]} a="start" /></g>; })}
    {t >= bTF && <Big x={1100} y={760} s={`${Math.round(v)}`} size={150} c={GOLD} a="start" />}
    <g opacity={rp(t, bFully, 0.4)}><Pill x={1440} y={720} s="copyable" bg={GOLD} /></g>
    <Rings x={1180} y={710} t={t} at={bLand} c={GOLD} R={180} n={2} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={736} y={760} s="top 100" size={30} c={W(0.7)} /></g>
  </Svg>;
};

// ── cut · the 62 busiest (cut off) on two fast orbits; the mint copy ring is broken (can't copy them).
export const CutOff: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBusy] = b; const cx = 960, cy = 450; const sp = 0.3 + 1.6 * rp(t, bBusy, 1.0, EIO); const ph = t * sp;
  return <Svg>
    <circle cx={cx} cy={cy} r={360} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="40 34" transform={`rotate(${t * 6} ${cx} ${cy})`} opacity={rp(t, 0.3, 0.5)} />
    {Array.from({ length: 62 }, (_, i) => { const ring = i % 2; const rr = ring ? 290 : 220; const a = (i / 62) * Math.PI * 2 + ph * (ring ? 1 : -1.2); const [x, y] = P(cx, cy, rr, a); const ee = rp(t, i * 0.008, 0.3);
      const tr = rp(t, bBusy, 0.6) * 0.22; const [tx, ty] = P(cx, cy, rr, a - tr * (ring ? 1 : -1.2));
      return ee > 0 && <g key={i} opacity={ee}>{tr > 0 && <line x1={tx} y1={ty} x2={x} y2={y} stroke={NEG} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />}<circle cx={x} cy={y} r={7} fill={NEG} fillOpacity={0.6} stroke={NEG} strokeWidth={1.4} /></g>; })}
    <Big x={cx} y={cy + 40} s="62" size={140} c={NEG} />
    <Lb x={cx} y={cy + 100} s="cut off" size={32} c={W(0.8)} />
    <g opacity={rp(t, bBusy, 0.4)}><Pill x={cx} y={850} s="busiest" bg={NEG} /></g>
  </Svg>;
};

// ── m170 · their own account histories after 1 Jul: a coral fall from the wall; −$170M lands on "million".
export const Lost170: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHist, bLost, bLand, bJul] = b; const wx = 560;
  const pre = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(200, wx, u), lerp(640, 330, Math.pow(u, 1.2)) + Math.sin(u * 17) * 14] as const; });
  const R = rng(5); const post = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(wx, 1640, u), lerp(330, 740, Math.pow(u, 0.8)) + (i && i < 80 ? (R() - 0.5) * 26 : 0)] as const; });
  const v = count(t, bLost, bLand - bLost, SRC.copy.cutOffLostM);
  return <Svg>
    <line x1={wx} x2={wx} y1={170} y2={790} stroke={W(0.7)} strokeWidth={1.6} strokeDasharray="3 7" />
    <Lb x={wx} y={835} s={`1 ${"Jul"}`} size={30} c={W(0.8)} />
    <GlowE d={path(pre)} c={W(0.85)} sw={2.2} e={rp(t, 0.15, Math.max(0.8, bHist + 0.4), EIO)} />
    <g opacity={rp(t, bHist, 0.4)}><Pill x={360} y={720} s="account history" /></g>
    <GlowE d={path(post)} c={NEG} sw={2.6} e={rp(t, bLost, bLand - bLost + 0.3, EIO)} />
    <line x1={180} x2={1700} y1={330} y2={330} stroke={W(0.15)} strokeDasharray="2 8" />
    {t >= bLost && <Big x={1640} y={250} s={`${MINUS}$${Math.round(Math.abs(v))}M`} size={130} c={NEG} a="end" />}
    <Rings x={1640} y={740} t={t} at={bLand} c={NEG} R={160} n={3} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={360} y={250} s="62 cut off" bg={NEG} /></g>
    <g opacity={rp(t, bJul, 0.4)}><Pill x={wx + 150} y={835 - 10} s="after" /></g>
    <Rings x={wx} y={330} t={t} at={bJul} c={W(0.9)} R={140} n={2} />
  </Svg>;
};

// ── friend · the real number is probably worse: the tested marker and a deeper dashed coral marker with "?".
export const Worse: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bReal, bWorse, bSee] = b; const y0 = 300; const r1 = rp(t, bReal, 0.5); const w2 = rp(t, bWorse, 0.8, EIO);
  return <Svg>
    <line x1={260} x2={1660} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={240} y={y0 + 10} s="$0" size={30} c={W(0.75)} a="end" />
    <rect x={620} y={y0} width={160} height={260 * rp(t, 0, 0.7)} fill={POS} fillOpacity={0.08} stroke={POS} strokeWidth={2} strokeDasharray="6 6" />
    <Lb x={700} y={y0 - 26} s="24 copied" size={30} c={POS} />
    {r1 > 0 && <g opacity={r1}><rect x={1140} y={y0} width={160} height={lerp(260, 450, w2)} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeWidth={2} strokeDasharray="6 6" />
      <Lb x={1220} y={y0 - 26} s="real" size={30} c={NEG} />
      <Big x={1220} y={y0 + lerp(260, 450, w2) + 110} s="?" size={100} c={C.peach} /></g>}
    {w2 > 0 && <g opacity={w2}><line x1={1380} x2={1380} y1={y0 + 260} y2={y0 + lerp(260, 450, w2)} stroke={NEG} strokeWidth={2.4} /><path d={`M1368,${y0 + lerp(260, 450, w2) - 14} L1380,${y0 + lerp(260, 450, w2)} L1392,${y0 + lerp(260, 450, w2) - 14}`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <Pill x={1490} y={y0 + 370} s="worse" bg={NEG} /></g>}
    <line x1={780} x2={1140} y1={y0 + 260} y2={y0 + 260} stroke={W(0.3)} strokeDasharray="2 8" opacity={r1} />
    <Rings x={700} y={y0 + 130} t={t} at={bSee} c={POS} R={160} n={2} />
    <g opacity={rp(t, bSee, 0.4)}><Pill x={700} y={y0 + 330} s="next" /></g>
  </Svg>;
};

// ── go / m24 · 24 copiers × $100,000 on a ring; spokes gather into $2.4M (lands on "million").
export const Copiers24: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEach, bTwo, bLand] = b; const v = count(t, bTwo, bLand - bTwo, SRC.copy.totalM);
  return <Svg>
    <TickRing x={960} y={450} r={370} t={t} n={96} major={4} o={0.4} e={rp(t, 0, 0.8)} />
    <Ring24 t={t} e={rp(t, 0, 1.1)} spokes={rp(t, bTwo, 0.8)} />
    <g opacity={rp(t, bEach, 0.4) * (1 - rp(t, bTwo, 0.3))}><Lb x={960} y={470} s="24 × $100,000" size={52} c="#fff" /></g>
    <g opacity={rp(t, bEach, 0.4)}><Lb x={960} y={890} s="$100k each" size={30} c={POS} /></g>
    {t >= bTwo && <Big x={960} y={500} s={`$${v.toFixed(1)}M`} size={140} />}
    <Rings x={960} y={450} t={t} at={bLand} c={POS} R={300} n={3} />
  </Svg>;
};

// ── four / m496 / p207 · 4 months later? the outer Jul→Oct arc sweeps; BOOM: −$496k lands on "ninety-six" (holds); −20.7% avg copier lands on "percent".
export const Result: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLater, bMinus, bLand, bAvg, bLand2] = b; const boom = rp(t, bMinus, 0.4); const v = count(t, bMinus, bLand - bMinus, SRC.copy.resultK); const p = count(t, bAvg, bLand2 - bAvg, SRC.copy.avgPct);
  const sw = rp(t, 0, 1.0, EIO); const cx = 960, cy = 450;
  return <Svg>
    <CLK x={cx} y={cy} r={385} t={t} e={1} arc={sw * 40} c={GOLD} o={0.8} />
    {["Jul", "Aug", "Sep", "Oct"].map((m, i) => { const [x, y] = P(cx, cy, 435, -Math.PI / 2 + ((i + 0.5) / 4) * (Math.PI * 4 / 3)); return <g key={m} opacity={rp(t, i * 0.2, 0.3)}><Lb x={x} y={y + 10} s={m} size={28} c={GOLD} /></g>; })}
    <Ring24 t={t} col={(i) => (boom > 0 && i % 4 !== 3 ? NEG : POS)} />
    <g opacity={1 - boom}><Lb x={cx} y={cy - 10} s="$2.4M" size={70} c="#fff" /><g opacity={rp(t, bLater, 0.4)}><Big x={cx} y={cy + 120} s="?" size={110} c={C.peach} /></g></g>
    {boom > 0 && <g opacity={boom}><Lb x={cx} y={cy - 120} s="$2.4M" size={36} c={W(0.5)} /><Big x={cx} y={cy + 40} s={fK(v)} size={140} c={NEG} /></g>}
    {t >= bAvg && <g><Big x={cx} y={cy + 150} s={`${MINUS}${Math.abs(p).toFixed(1)}%`} size={80} c={NEG} /><Lb x={cx} y={cy + 200} s="avg copier" size={28} c={W(0.75)} /></g>}
    <Rings x={cx} y={cy} t={t} at={bMinus} c={NEG} R={420} n={3} />
  </Svg>;
};

// ── six / unf · 6 of the 24 wiped out (a quarter sector struck); their tethers snap on "unfollowed".
export const Wiped: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTF, bWiped, bQ, bUnf] = b; const cx = 960, cy = 450; const s6 = rp(t, 0, 0.4); const wp = rp(t, bWiped, 0.5); const q = rp(t, bQ, 0.7, EIO);
  const a0 = -Math.PI / 2 - Math.PI / 24, a1 = a0 + q * Math.PI / 2;
  return <Svg>
    {q > 0 && <path d={`M${cx},${cy} L${P(cx, cy, 360, a0).join(",")} A360,360 0 0 1 ${P(cx, cy, 360, a1).join(",")} Z`} fill={NEG} fillOpacity={0.07} stroke={NEG} strokeWidth={2} />}
    <Ring24 t={t} spokes={1} snap={bUnf} col={(i) => (i < 6 && s6 > 0 ? NEG : POS)} hollow={(i) => (i < 6 ? wp : 0)} />
    <circle cx={cx} cy={cy} r={36} fill="none" stroke={W(0.5)} strokeWidth={1.4} />
    <g opacity={s6}><Big x={cx + 10} y={cy + 190} s={t >= bTF ? `6 / ${SRC.copy.copyable}` : "6"} size={100} c={NEG} /></g>
    <g opacity={wp}><Pill x={cx} y={cy - 60} s="$0" bg={NEG} /></g>
    <g opacity={q}><Big x={cx + 260} y={cy - 250} s="¼" size={100} c={NEG} a="start" /></g>
    <g opacity={rp(t, bUnf, 0.4)}><Pill x={cx} y={880} s="unfollowed" bg={NEG} /></g>
  </Svg>;
};

// ── sz · "?" on the sizing: a leverage dial (40 ticks) behind the motif "?".
export const SizingQ: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg><TickRing x={960} y={470} r={330} t={t} n={40} major={10} c={W(0.5)} e={rp(t, 0, 0.8)} spin={-20} />
    <g opacity={rp(t, b[0], 0.4)}><Pill x={960} y={880} s="sizing" /></g></Svg>
  <QMark t={t} />
</>;

export { PHYL, Strike, EZ };
