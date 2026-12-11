// carry2 · 07_collapse (2022) — Bitcoin −64 %, FTX stops paying (both halves fall), LTCM 1998 (Scholes, Merton, −$4.6bn, 14 banks, the Fed),
// nickels vs steamroller, stairs/elevator, cash won (1.2 vs 2.0), tenants liquidated at 100×, then the OpenHedge rule and the plug.
// Illustrative shapes carry no numbers; printed values are SRC / CHAPTERS / narration / pure math.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { CHAPTERS } from "../data";
import { Svg, Lb, Hero, W, pth, dr, upto, walk, P2, Coin, money, Strike, PlugSocket } from "./05";

const PHY = (n: number, k = 17) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = k * Math.sqrt(i); return [Math.cos(a) * r, Math.sin(a) * r] as P2; });
const OH: React.FC<{ t: number; at: number; x?: number; y?: number; h?: number }> = ({ t, at, x = 1700, y = 120, h = 46 }) => <LogoAt slug="openhedge" t={t} at={at} x={x} y={y} h={h} />;

// ═════════ 1 · Bitcoin −64 %: 64 of 100 lattice cells fall away.  b = [sixty-four]
const ORD = (() => { const q = rng(64); return Array.from({ length: 100 }, (_, i) => ({ i, r: q() })).sort((a, b) => a.r - b.r).map((o) => o.i); })();
const FALL = new Set(ORD.slice(0, 64));
export const Btc64: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 520, y0 = 190, s = 62; const cnt = rp(t, b, 0.8, EIO);
  return <><Svg>
    {Array.from({ length: 100 }, (_, i) => { const cx = x0 + (i % 10) * s, cy = y0 + Math.floor(i / 10) * s; const e = rp(t, i * 0.006, 0.3); const f = FALL.has(i); const d = f ? ORD.indexOf(i) * 0.012 : 0; const tau = Math.max(0, t - b - d);
      const dy = f ? 900 * tau * tau : 0; const o = f ? c01(1 - tau * 1.3) : 1; const rot = f ? tau * (i % 2 ? 90 : -70) : 0;
      return <rect key={i} x={cx + 4} y={cy + 4 + dy} width={s - 8} height={s - 8} rx={8} fill={f && tau > 0 ? NEG : C.peach} fillOpacity={f && tau > 0 ? 0.8 : 0.55} opacity={e * o} transform={`rotate(${rot} ${cx + s / 2} ${cy + s / 2 + dy})`} />; })}
    <rect x={x0} y={y0} width={s * 10} height={s * 10} fill="none" stroke={W(0.35)} strokeDasharray="4 8" />
    <Hero x={1600} y={540} s={`−${Math.round(64 * cnt)}%`} size={150} c={NEG} o={rp(t, b - 0.1, 0.3)} />
  </Svg><LogoAt slug="bitcoin" t={t} at={0} x={300} y={190} h={70} /></>;
};

// ═════════ 2 · FTX stops paying: the hexagonal container pays out, then the flow stops and the container cracks.  b = [November, FTX, stops]
const hex = (cx: number, cy: number, R: number) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + (k / 6) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R] as P2; });
export const FtxStop: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 720, cy = 480, R = 230; const st = rp(t, b[2], 0.3); const crk = rp(t, b[2] + 0.15, 0.6, EIO); const ys = [1500, 480];
  const tf = Math.min(t, b[2]);
  const crack: P2[] = [[cx - 60, cy - R], [cx - 20, cy - 130], [cx - 70, cy - 40], [cx + 10, cy + 30], [cx - 30, cy + 120], [cx + 20, cy + R]];
  return <><Svg>
    <path d={`${pth(hex(cx, cy, R))} Z`} fill="rgba(4,9,13,0.45)" stroke={st > 0 ? NEG : "#fff"} strokeWidth={3} />
    <path d={`${pth(hex(cx, cy, R + 24))} Z`} fill="none" stroke={W(0.18)} strokeDasharray="3 9" />
    {crk > 0 && dr(pth(crack), crk, NEG, 5)}
    <line x1={cx + R} x2={ys[0] - 110} y1={cy} y2={cy} stroke={st > 0 ? W(0.15) : POS} strokeWidth={3} strokeDasharray="6 10" />
    {Array.from({ length: 9 }, (_, k) => { const u = ((tf * 0.55 + k / 9) % 1); const fade = 1 - rp(t, b[2] + 0.2, 0.6); return <circle key={k} cx={lerp(cx + R, ys[0] - 110, u)} cy={cy} r={9} fill={POS} opacity={fade * Math.sin(u * Math.PI)} />; })}
    <circle cx={ys[0]} cy={ys[1]} r={100} fill="rgba(4,9,13,0.5)" stroke={st > 0 ? W(0.3) : POS} strokeWidth={3} />
    <Lb x={ys[0]} y={ys[1] + 12} s="you" size={36} c="#fff" />
    <Tag x={960} y={150} s="Nov 2022" size={34} o={rp(t, b[0])} />
  </Svg><LogoAt slug="ftx" t={t} at={b[1]} x={cx} y={cy} h={74} /></>;
};

// ═════════ 3 · What no backtest can show: the backtest is a plane (time × price); the exchange is a third axis it never sees.  b = [backtest, show]
const BW = walk(14, 80, 1, 0.12);
export const ThirdAxis: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const O: P2 = [700, 640]; const ux: P2 = [880, 0], uy: P2 = [0, -380], uz: P2 = [-300, 220]; const pl = rp(t, 0, 0.6, EIO); const ax = rp(t, b[1] - 0.2, 0.6, EIO); const ghost = rp(t, b[1] + 0.4, 0.8, EIO);
  const at = (x: number, y: number, z: number): P2 => [O[0] + ux[0] * x + uy[0] * y + uz[0] * z, O[1] + ux[1] * x + uy[1] * y + uz[1] * z];
  const mx = Math.max(...BW), mn = Math.min(...BW); const path = (z: number) => BW.map((v, i) => at(i / 79, 0.15 + 0.7 * (v - mn) / (mx - mn), z));
  const plane = (z: number) => `${pth([at(0, 0, z), at(1, 0, z), at(1, 1, z), at(0, 1, z)])} Z`;
  return <Svg>
    <path d={plane(0)} fill="#fff" fillOpacity={0.06 * pl} stroke={W(0.5 * pl)} strokeWidth={2} />
    {[0.25, 0.5, 0.75].map((g) => <g key={g} opacity={pl}><line x1={at(g, 0, 0)[0]} y1={at(g, 0, 0)[1]} x2={at(g, 1, 0)[0]} y2={at(g, 1, 0)[1]} stroke={W(0.08)} /><line x1={at(0, g, 0)[0]} y1={at(0, g, 0)[1]} x2={at(1, g, 0)[0]} y2={at(1, g, 0)[1]} stroke={W(0.08)} /></g>)}
    {dr(smoothPath(path(0)), rp(t, 0.2, 1.0, EIO), "#fff", 4)}
    <Tag x={at(0.5, 1, 0)[0]} y={at(0.5, 1, 0)[1] - 40} s="backtest" size={30} o={rp(t, b[0])} />
    <Lb x={at(1, 0, 0)[0] + 20} y={at(1, 0, 0)[1] + 10} s="time" a="start" size={28} o={pl} /><Lb x={at(0, 1, 0)[0] - 20} y={at(0, 1, 0)[1] + 10} s="price" a="end" size={28} o={pl} />
    <line x1={O[0]} y1={O[1]} x2={lerp(O[0], at(0, 0, 1)[0], ax)} y2={lerp(O[1], at(0, 0, 1)[1], ax)} stroke={NEG} strokeWidth={4} strokeDasharray="10 8" />
    <Tag x={at(0, 0, 1)[0] - 10} y={at(0, 0, 1)[1] + 46} s="exchange" bg={NEG} size={30} o={ax} />
    <g opacity={ghost * 0.9}><path d={plane(ghost * 0.85)} fill={NEG} fillOpacity={0.06} stroke={NEG} strokeOpacity={0.6} strokeDasharray="6 8" />
      <path d={smoothPath(path(ghost * 0.85))} fill="none" stroke={NEG} strokeOpacity={0.55} strokeWidth={3} /></g>
    <Hero x={1660} y={360} s="?" size={200} c={NEG} o={ghost} />
  </Svg>;
};

// ═════════ 4 · The trade assumes the exchange pays you: tenants → exchange → you; every payment passes one node.  b = [pays]
export const OneNode: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const A: P2 = [380, 470], X: P2 = [960, 470], Y: P2 = [1540, 470]; const e = rp(t, 0, 0.5); const pay = rp(t, b, 0.5);
  return <Svg>
    {PHY(40).map((d, i) => <circle key={i} cx={A[0] + d[0]} cy={A[1] + d[1]} r={7} fill={C.peach} opacity={0.85 * rp(t, i * 0.01, 0.3)} />)}
    <line x1={A[0] + 130} x2={X[0] - 120} y1={470} y2={470} stroke={W(0.25)} strokeWidth={3} />
    <line x1={X[0] + 120} x2={Y[0] - 130} y1={470} y2={470} stroke={pay > 0 ? POS : W(0.25)} strokeWidth={3 + 3 * pay} />
    {Array.from({ length: 12 }, (_, k) => { const u = (t * 0.5 + k / 12) % 1; const x = u < 0.5 ? lerp(A[0] + 130, X[0] - 120, u * 2) : lerp(X[0] + 120, Y[0] - 130, (u - 0.5) * 2); return <circle key={k} cx={x} cy={470} r={8} fill={POS} opacity={e} />; })}
    <path d={`${pth(hex(X[0], X[1], 120))} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} opacity={e} />
    <circle cx={X[0]} cy={X[1]} r={150 + 20 * Math.sin(t * 4)} fill="none" stroke={W(0.3)} strokeDasharray="2 8" opacity={e} />
    <Coin x={Y[0]} y={Y[1]} r={110} v={money(CHAPTERS[3].bal)} t={t} o={e} />
    <Tag x={A[0]} y={680} s="tenants" size={28} o={e} /><Tag x={X[0]} y={680} s="exchange" size={28} o={e} /><Tag x={Y[0]} y={680} s="you" bg={POS} size={28} o={pay} />
  </Svg>;
};

// ═════════ 5 · Perfectly hedged, lost both halves: +1 and −1 balanced on a beam inside the exchange; the floor gives way.  b = [perfectly, lost]
export const BothFall: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const L = 560, R = 1360, top = 300, fl = 780; const hed = rp(t, b[0], 0.5); const tau = Math.max(0, t - b[1]); const open = c01(tau / 0.5); const fall = 520 * Math.max(0, tau - 0.15) ** 2;
  const p = 0.5 * Math.sin(t * 2.2) + 0.3 * Math.sin(t * 5.1); const e = rp(t, 0, 0.5);
  const wave = Array.from({ length: 120 }, (_, k) => [L + k * ((R - L) / 119), 190 + 50 * Math.sin(k * 0.12 + t * 2.2) * Math.sin((k / 119) * Math.PI)] as P2);
  const hB = 120 + 70 * p, hS = 120 - 70 * p;
  return <><Svg>
    <path d={pth(wave)} fill="none" stroke={W(0.6)} strokeWidth={3} opacity={e * (1 - open)} />
    <path d={`M${L},${top} L${L},${fl} M${R},${top} L${R},${fl}`} stroke={open > 0 ? NEG : "#fff"} strokeWidth={5} strokeLinecap="round" opacity={e} />
    <line x1={L} y1={fl} x2={L + Math.cos(open * 1.2) * 400} y2={fl + Math.sin(open * 1.2) * 400} stroke={open > 0 ? NEG : "#fff"} strokeWidth={5} strokeLinecap="round" opacity={e} />
    <line x1={R} y1={fl} x2={R - Math.cos(open * 1.2) * 400} y2={fl + Math.sin(open * 1.2) * 400} stroke={open > 0 ? NEG : "#fff"} strokeWidth={5} strokeLinecap="round" opacity={e} />
    <g transform={`translate(0,${fall}) rotate(${tau * 25} 960 640)`} opacity={e * c01(1 - (tau - 0.8) * 1.2)}>
      <path d="M960,650 L915,740 L1005,740 Z" fill="none" stroke="#fff" strokeWidth={3} />
      <line x1={680} x2={1240} y1={650} y2={650} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <rect x={720} y={650 - hB} width={150} height={hB} rx={10} fill={POS} fillOpacity={0.75} />
      <rect x={1050} y={650 - hS} width={150} height={hS} rx={10} fill={NEG} fillOpacity={0.75} />
      <Lb x={795} y={650 - hB - 18} s="+1" size={40} c={POS} /><Lb x={1125} y={650 - hS - 18} s="−1" size={40} c={NEG} />
      <Lb x={960} y={600} s="Δ = 0" size={44} c="#fff" o={hed} />
    </g>
  </Svg><LogoAt slug="ftx" t={t} at={0} x={960} y={110} h={52} /></>;
};

// ═════════ 6 · More zeros: nested squares, powers of ten.
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export const PowersTen: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470;
  return <Svg>{Array.from({ length: 7 }, (_, j) => { const k = 3 + j; const s = 40 * Math.pow(1.6, j); const e = rp(t, 0.1 + j * 0.28, 0.4, EIO); const hot = k === 9;
    return <g key={k} opacity={e}><rect x={cx - (s / 2) * e} y={cy - (s / 2) * e} width={s * e} height={s * e} fill="none" stroke={hot ? C.peach : W(0.25 + j * 0.08)} strokeWidth={hot ? 3.5 : 1.8} />
      {j >= 2 && <Lb x={cx + s / 2 - 10} y={cy - s / 2 + 38} s={`10${SUP[k]}`} a="end" size={hot ? 44 : 22 + j * 3} c={hot ? C.peach : "#fff"} />}</g>; })}</Svg>;
};

// ═════════ 7 · 1998, LTCM: small, steady spreads — a sawtooth of tiny convergences; each one a nickel and a step up.  b = [LTCM, small]
export const Spreads98: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const N = 12, x0 = 300, x1 = 1640; const cw = (x1 - x0) / N; const d = rp(t, 0.3, 4.0, (x) => x); const xs = x0 + (x1 - x0) * d;
  const saw = Array.from({ length: 241 }, (_, k) => { const x = x0 + (k / 240) * (x1 - x0); const u = ((x - x0) / cw) % 1; return [x, 470 - 120 * (1 - u) * (u < 0.92 ? 1 : (1 - u) / 0.08 * 0 + 1)] as P2; }).filter((p) => p[0] <= xs);
  const steps = Math.floor((xs - x0) / cw); const stair: P2[] = [[x0, 800]]; for (let k = 0; k < steps; k++) { stair.push([x0 + (k + 1) * cw, 800 - k * 9]); stair.push([x0 + (k + 1) * cw, 800 - (k + 1) * 9]); } stair.push([xs, 800 - steps * 9]);
  return <Svg>
    <Hero x={300} y={250} s="1998" size={120} c={C.peach} a="start" o={rp(t, 0.1)} />
    <Tag x={640} y={210} s="LTCM" size={34} o={rp(t, b[0])} />
    <line x1={x0} x2={x1} y1={470} y2={470} stroke={W(0.4)} strokeDasharray="4 8" />
    <path d={pth(saw)} fill="none" stroke="#fff" strokeWidth={3} />
    {Array.from({ length: steps }, (_, k) => { const x = x0 + (k + 1) * cw; const f = c01((xs - x) / 60); return <g key={k}><circle cx={x} cy={lerp(470, 800 - (k + 1) * 9 - 26, f)} r={13} fill={GOLD} opacity={0.9} /></g>; })}
    <path d={pth(stair)} fill="none" stroke={POS} strokeWidth={4} />
    <Lb x={x0 - 16} y={478} s="spread" a="end" size={24} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ 8 · Scholes and Merton, Nobel 1997: the Black–Scholes price curves behind two portraits.  b = [Myron, Robert, Nobel, before]
const Ncdf = (x: number) => { const k = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * k * (0.3193815 + k * (-0.3565638 + k * (1.781478 + k * (-1.821256 + k * 1.330274)))); return x > 0 ? 1 - p : p; };
const BS = (S: number, T: number) => { const sg = 0.3; const d1 = (Math.log(S) + 0.5 * sg * sg * T) / (sg * Math.sqrt(T)); return S * Ncdf(d1) - Ncdf(d1 - sg * Math.sqrt(T)); };
export const NobelBS: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const X = (S: number) => 200 + (S - 0.3) / 1.5 * 1520, Y = (v: number) => 860 - v * 720;
  return <><Svg>
    {[0.05, 0.3, 0.8, 1.6, 3].map((T, k) => dr(pth(Array.from({ length: 80 }, (_, i) => { const S = 0.3 + (i / 79) * 1.5; return [X(S), Y(BS(S, T))] as P2; })), rp(t, 0.1 + k * 0.2, 1.2, EIO), C.peach, 2, { key: k, strokeOpacity: 0.22 + k * 0.05 }))}
    {dr(`M${X(0.3)},${Y(0)} L${X(1)},${Y(0)} L${X(1.8)},${Y(0.8)}`, rp(t, 0.1, 1.0), W(0.35), 2, { strokeDasharray: "6 8" })}
    <Lb x={960} y={130} s="∂V/∂t + ½σ²S² ∂²V/∂S² + rS ∂V/∂S − rV = 0" size={32} c={W(0.75)} o={rp(t, 0.3)} />
    <Hero x={960} y={850} s="1997" size={110} c={C.peach} o={rp(t, b[3] - 0.2)} />
  </Svg>
    <PersonBadge slug="myron-scholes" name="Myron Scholes" t={t} at={b[0]} x={560} y={430} r={190} />
    <PersonBadge slug="robert-merton" name="Robert Merton" t={t} at={b[1]} x={1360} y={430} r={190} />
    <LogoAt slug="nobel-prize" t={t} at={b[2]} x={960} y={430} h={120} /></>;
};

// ═════════ 9 · −$4.6bn in a few months: the capital disc shatters into shards.  b = [four, few]
const SH = (() => { const q = rng(46); const n = 26; const cuts = Array.from({ length: n }, (_, k) => (k + 0.5 * q()) / n * Math.PI * 2); return cuts.map((a, k) => ({ a0: a, a1: cuts[(k + 1) % n] + (k === n - 1 ? Math.PI * 2 : 0), v: 0.6 + 0.8 * q(), sp: (q() - 0.5) * 200 })); })();
export const Shatter: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, R = 250; const tau = Math.max(0, t - b[0] + 0.25); const cnt = rp(t, b[0], 1.3, (x) => x);
  return <Svg>
    {SH.map((s, k) => { const am = (s.a0 + s.a1) / 2; const d = 420 * s.v * (1 - Math.exp(-tau * 2.2)); const dy = 260 * tau * tau; const pts: P2[] = [[0, 0], [Math.cos(s.a0) * R, Math.sin(s.a0) * R], [Math.cos(am) * R * 1.02, Math.sin(am) * R * 1.02], [Math.cos(s.a1) * R, Math.sin(s.a1) * R]];
      return <path key={k} d={`${pth(pts)} Z`} transform={`translate(${cx + Math.cos(am) * d},${cy + Math.sin(am) * d + dy}) rotate(${s.sp * tau})`} fill={tau > 0 ? NEG : C.peach} fillOpacity={0.22} stroke={tau > 0 ? NEG : C.peach} strokeWidth={2} opacity={rp(t, 0, 0.4) * c01(1.6 - tau * 0.5)} />; })}
    <Hero x={cx} y={cy + 45} s={`−$${(4.6 * cnt).toFixed(1)}bn`} size={130} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
    <Tag x={cx} y={180} s="LTCM" size={30} o={rp(t, 0) * (1 - rp(t, b[0] + 0.3))} />
    <Tag x={cx} y={620} s="few months" bg={NEG} size={30} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ 10 · The New York Fed organises a rescue by 14 banks: a catenary net of 14 anchors catches the falling node.  b = [Fed, fourteen]
export const FedNet: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = 14, x0 = 280, x1 = 1640, ya = 380; const drop = c01((t - b[1] + 0.5) / 0.6); const land = Math.max(0, t - b[1] - 0.1);
  const ly = drop < 1 ? lerp(-80, 660, drop * drop) : 660 + 70 * Math.exp(-3.5 * land) * Math.sin(land * 12);
  const L: P2 = [960, ly];
  return <><Svg>
    {Array.from({ length: n }, (_, k) => { const x = lerp(x0, x1, k / (n - 1)); const e = rp(t, 0.2 + k * ((b[1] - 0.2) / n), 0.3); const ln = rp(t, b[1] + k * 0.03, 0.4);
      const mxp = (x + L[0]) / 2, myp = Math.max(ya, L[1]) + 60;
      return <g key={k}>{ln > 0 && dr(`M${x},${ya} Q${mxp},${myp} ${L[0]},${L[1]}`, ln, W(0.55), 2, { strokeDasharray: undefined })}
        <circle cx={x} cy={ya} r={22} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.5} opacity={e} /><Lb x={x} y={ya + 8} s={String(k + 1)} size={20} c="#fff" o={e} /></g>; })}
    <circle cx={L[0]} cy={L[1]} r={46} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={3} />
    <Lb x={L[0]} y={L[1] + 9} s="LTCM" size={22} c="#fff" />
    <Hero x={1680} y={860} s="14" size={130} c="#fff" o={rp(t, b[1])} />
  </Svg><LogoAt slug="federal-reserve" t={t} at={b[0]} x={960} y={200} h={110} /></>;
};

// ═════════ 11 · Nickels in front of a steamroller.  b = [steamroller]
export const Steamroller: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const g = 760, n = 24; const px = 420 + t * 330; const hit = b + 0.55; const Rr = 150; const rx = t < b - 1.2 ? -400 : lerp(-260, px - Rr * 0.3, c01((t - (b - 1.2)) / (hit - b + 1.2)) ** 1.6);
  const picked = Math.max(0, Math.min(n, Math.floor((Math.min(px, 420 + hit * 330) - 440) / 52)));
  const crash = rp(t, hit, 0.4, EIO);
  const stair: P2[] = [[420, 380]]; for (let k = 0; k < picked; k++) { const x = 440 + (k + 1) * 52; stair.push([x, 380 - k * 8], [x, 380 - (k + 1) * 8]); } const last = stair[stair.length - 1];
  return <Svg>
    <line x1={120} x2={1800} y1={g} y2={g} stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: n }, (_, k) => { const x = 440 + (k + 1) * 52; return k >= picked && <g key={k}><ellipse cx={x} cy={g - 10} rx={18} ry={8} fill={GOLD} opacity={0.9} /><ellipse cx={x} cy={g - 14} rx={18} ry={8} fill="none" stroke="#fff" strokeOpacity={0.5} /></g>; })}
    <path d={pth(stair)} fill="none" stroke={POS} strokeWidth={4} />
    {crash > 0 && <path d={`M${last[0]},${last[1]} L${last[0] + 30},${lerp(last[1], 700, crash)}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}
    <circle cx={Math.min(px, 420 + hit * 330)} cy={g - 40} r={14} fill="#fff" opacity={1 - crash} />
    <g transform={`translate(${rx},${g - Rr})`}>
      <rect x={-Rr - 40} y={-Rr - 150} width={260} height={170} rx={14} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3} />
      <circle r={Rr} fill="rgba(4,9,13,0.65)" stroke={NEG} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, k) => { const a = rx / Rr + (k / 8) * Math.PI * 2; return <line key={k} x1={0} y1={0} x2={Math.cos(a) * Rr * 0.9} y2={Math.sin(a) * Rr * 0.9} stroke={NEG} strokeOpacity={0.6} strokeWidth={3} />; })}
    </g>
    <Tag x={1500} y={g + 60} s="nickels" bg={GOLD} size={28} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ 12 · Up by the stairs, down by the elevator.  b = [down]
export const StairsElevator: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const n = 12, x0 = 360, y0 = 820, sw = 72, sh = 46; const up = rp(t, 0, Math.max(0.6, b - 0.1), (x) => x); const k = Math.floor(up * n);
  const st: P2[] = [[x0, y0]]; for (let i = 0; i < n; i++) st.push([x0 + i * sw, y0 - (i + 1) * sh], [x0 + (i + 1) * sw, y0 - (i + 1) * sh]);
  const topX = x0 + n * sw, topY = y0 - n * sh; const tau = Math.max(0, t - b); const cab = Math.min(y0 - 70, topY - 70 + 2400 * tau * tau);
  return <Svg>
    <path d={pth(st)} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="4 8" />
    <path d={pth(st.slice(0, 2 * k + 1))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={st[Math.min(st.length - 1, 2 * k)][0]} cy={st[Math.min(st.length - 1, 2 * k)][1] - 16} r={14} fill="#fff" opacity={tau > 0 ? 0 : 1} />
    <g opacity={rp(t, b - 0.3, 0.3)}><line x1={topX + 80} x2={topX + 80} y1={topY - 90} y2={y0} stroke={W(0.4)} strokeDasharray="6 6" /><line x1={topX + 220} x2={topX + 220} y1={topY - 90} y2={y0} stroke={W(0.4)} strokeDasharray="6 6" />
      <rect x={topX + 90} y={cab} width={120} height={140} rx={8} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={3} />
      {tau > 0 && <line x1={topX + 150} x2={topX + 150} y1={topY - 70} y2={cab} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}</g>
  </Svg>;
};

// ═════════ 13 · Cash won: a balance — 1.2 % (the dollar, Binance) vs 2.0 % (T-bills).  b = [two, cash, first]
export const CashWon: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, py = 330, arm = 480; const th = rp(t, b[0], 0.9, EIO) * 7 * Math.PI / 180 + 0.01 * Math.sin(t * 3) * (1 - rp(t, b[0], 0.5));
  const end = (s: number): P2 => [cx + s * Math.cos(th) * arm, py + s * Math.sin(th) * arm];
  const pan = (s: number, col: string, v: string, k: string) => { const [x, y] = end(s); return <g key={k}><line x1={x} y1={y} x2={x - 110} y2={y + 220} stroke={W(0.5)} /><line x1={x} y1={y} x2={x + 110} y2={y + 220} stroke={W(0.5)} />
    <path d={`M${x - 140},${y + 220} Q${x},${y + 300} ${x + 140},${y + 220} Z`} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
    <Hero x={x} y={y + 200} s={v} size={84} c={col} /></g>; };
  return <><Svg>
    <path d={`M${cx},${py} L${cx - 70},840 L${cx + 70},840 Z`} fill="none" stroke={W(0.5)} strokeWidth={2.5} />
    <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={cx} cy={py} r={12} fill="#fff" />
    {pan(-1, POS, "1.2%", "l")}{pan(1, "#fff", "2.0%", "r")}
    <Tag x={end(1)[0]} y={end(1)[1] + 380} s="cash won" size={32} o={rp(t, b[1])} />
    <Tag x={end(1)[0]} y={end(1)[1] + 440} s="first time" bg={C.peach} size={28} o={rp(t, b[2])} />
  </Svg>
    <LogoAt slug="binance" t={t} at={0.1} x={end(-1)[0]} y={140} h={50} />
    <LogoAt slug="us-treasury" t={t} at={0.2} x={end(1)[0]} y={150} h={120} /></>;
};

// ═════════ 14 · Tenants liquidated at 100×: each entry carries a stop 1 % below; the price walks through them.  b = [hundred]
const LW = walk(99, 200, 1.2, -0.05);
export const Liq100: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X = (i: number) => 200 + i * 7.6; const mx = Math.max(...LW), mn = Math.min(...LW); const Y = (v: number) => 760 - (v - mn) / (mx - mn) * 460; const gap = 30;
  const d = rp(t, 0, 3.6, (x) => x); const n = Math.max(2, Math.round(200 * d)); const pts = LW.slice(0, n).map((v, i) => [X(i), Y(v)] as P2);
  const entries = Array.from({ length: 24 }, (_, k) => 4 + k * 8);
  return <Svg>
    <path d={pth(pts)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
    {entries.filter((i) => i < n).map((i) => { const ey = Y(LW[i]); const ly = ey + gap; let hitAt = -1; for (let j = i + 1; j < n; j++) if (Y(LW[j]) >= ly) { hitAt = j; break; }
      const xe = hitAt > 0 ? X(hitAt) : X(n - 1); const age = hitAt > 0 ? (n - hitAt) / 30 : 0;
      return <g key={i}><line x1={X(i)} x2={xe} y1={ly} y2={ly} stroke={NEG} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="3 5" /><circle cx={X(i)} cy={ey} r={7} fill={POS} opacity={hitAt > 0 ? 0.3 : 1} />
        {hitAt > 0 && <><circle cx={xe} cy={ly} r={9} fill={NEG} /><circle cx={xe} cy={ly} r={9 + 60 * c01(age)} fill="none" stroke={NEG} strokeWidth={2.5} opacity={1 - c01(age)} /></>}</g>; })}
    <Hero x={1700} y={250} s="100×" size={120} c={NEG} a="end" o={rp(t, b - 0.1)} />
    <Lb x={1700} y={320} s="1/L = 1%" size={38} c="#fff" a="end" o={rp(t, b + 0.5)} />
  </Svg>;
};

// ═════════ 15 · Leverage without a rule → with a rule: a log dial; the needle thrashes, then a band (the rule) bounds it.  b = [without, rule]
export const RuleDial: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 700, R = 420; const A = (u: number) => Math.PI + u * Math.PI; const P = (u: number, r: number): P2 => [cx + Math.cos(A(u)) * r, cy + Math.sin(A(u)) * r];
  const rule = rp(t, b[1], 0.7, EIO); const lo = 0.12, hi = 0.42; const wild = c01(0.5 + 0.48 * Math.sin(t * 3.1) * Math.cos(t * 1.7) + 0.2 * Math.sin(t * 9));
  const tame = lerp(lo + 0.03, hi - 0.03, 0.5 + 0.5 * Math.sin(t * 1.4)); const u = lerp(wild, tame, rule); const danger = rp(t, b[0], 0.4) * (1 - rule);
  const arc = (u0: number, u1: number, r: number) => { const [x0, y0] = P(u0, r), [x1, y1] = P(u1, r); return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`; };
  return <Svg>
    <path d={arc(0, 1, R)} fill="none" stroke={W(0.35)} strokeWidth={3} />
    <path d={arc(0.8, 1, R)} fill="none" stroke={NEG} strokeWidth={14} opacity={0.35 + 0.6 * danger * (0.5 + 0.5 * Math.sin(t * 12))} />
    {Array.from({ length: 41 }, (_, k) => { const uu = k / 40; const [x0, y0] = P(uu, R - 8), [x1, y1] = P(uu, R - (k % 20 === 0 ? 46 : k % 4 === 0 ? 28 : 16)); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.6)} strokeWidth={k % 20 === 0 ? 3 : 1.4} />; })}
    {[[0, "1×"], [0.5, "10×"], [1, "100×"]].map(([uu, s]) => { const [x, y] = P(uu as number, R + 50); return <Lb key={s as string} x={x} y={y + 10} s={s as string} size={32} c={uu === 1 ? NEG : "#fff"} />; })}
    <path d={arc(lo, hi, R - 70)} fill="none" stroke={TEAL} strokeWidth={22 * rule} strokeLinecap="round" opacity={rule} />
    {[lo, hi].map((uu) => { const [x, y] = P(uu, R - 70); return <circle key={uu} cx={x} cy={y} r={14 * rule} fill={TEAL} />; })}
    <line x1={cx} y1={cy} x2={P(u, R - 40)[0]} y2={P(u, R - 40)[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={18} fill="#fff" />
    <Lb x={cx} y={cy + 80} s="L" size={56} c="#fff" />
    <Tag x={P((lo + hi) / 2, R - 170)[0]} y={P((lo + hi) / 2, R - 170)[1]} s="rule" bg={TEAL} size={32} o={rp(t, b[1] + 0.3)} />
  </Svg>;
};

// ═════════ 16 · The leveraged S&P 500 at OpenHedge: a lever amplifies the index; small logo.  b = [S&P, OpenHedge]
export const LeverSP: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const px = 700, py = 640; const ang = (-8 + 6 * Math.sin(t * 1.6)) * Math.PI / 180; const e = rp(t, 0, 0.5);
  const E = (d: number): P2 => [px + Math.cos(ang) * d, py + Math.sin(ang) * d]; const [ax, ay] = E(-300), [bx, by] = E(900);
  return <><Svg>
    <path d={`M${px},${py} L${px - 70},${py + 160} L${px + 70},${py + 160} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} opacity={e} />
    <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={e} />
    <rect x={ax - 70} y={ay - 120} width={140} height={120} rx={10} fill={W(0.12)} stroke="#fff" strokeWidth={2.5} transform={`rotate(${(ang * 180) / Math.PI} ${ax} ${ay})`} opacity={e} />
    {[1, 2, 3].map((k) => { const r = 300 * k; const a0 = -14 * Math.PI / 180, a1 = 2 * Math.PI / 180; return <path key={k} d={`M${px + Math.cos(a0) * r},${py + Math.sin(a0) * r} A${r},${r} 0 0 1 ${px + Math.cos(a1) * r},${py + Math.sin(a1) * r}`} fill="none" stroke={POS} strokeOpacity={0.25 + k * 0.2} strokeWidth={2 + k} strokeDasharray="4 6" opacity={rp(t, 0.6 + k * 0.25)} />; })}
    <circle cx={bx} cy={by} r={16} fill={POS} />
    <Tag x={ax} y={ay - 170} s="S&P 500" size={32} o={rp(t, b[0])} />
    <Tag x={bx} y={by - 70} s="leveraged" bg={POS} size={30} o={rp(t, 0.1)} />
    <Lb x={px} y={py + 220} s="d₂ / d₁ = L" size={36} c="#fff" o={rp(t, 1.4)} />
  </Svg><OH t={t} at={b[1]} x={960} y={190} h={64} /></>;
};

// ═════════ 17 · Price against its 90-day average (illustrative S&P path); deviation hatching.  b = [price, average]
const SP = (() => { const q = rng(500); const r: number[] = []; const plan: [number, number, number][] = [[200, 0.0012, 0.008], [60, -0.004, 0.018], [90, 0.002, 0.009]]; plan.forEach(([n, m, s]) => { for (let i = 0; i < n; i++) r.push(m + s * (q() + q() + q() - 1.5) * 1.4); });
  let v = 0; const px = r.map((x) => Math.exp((v += x))); const ma = px.map((_, i) => { const a = px.slice(Math.max(0, i - 89), i + 1); return a.reduce((s, y) => s + y, 0) / a.length; }); return { S: px.slice(90), M: ma.slice(90) }; })();
export const PriceMA: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = SP.S.length; const lo = Math.min(...SP.S, ...SP.M), hi = Math.max(...SP.S, ...SP.M); const X = (i: number) => 220 + (i / (n - 1)) * 1440, Y = (v: number) => 800 - (v - lo) / (hi - lo) * 520;
  const S = SP.S.map((v, i) => [X(i), Y(v)] as P2), M = SP.M.map((v, i) => [X(i), Y(v)] as P2); const ps = rp(t, 0, 1.3, EIO); const glow = rp(t, b[0], 0.5); const ma = rp(t, b[1], 1.2, EIO);
  const sh = upto(S, ps); const h = sh[sh.length - 1]; const mm = upto(M, ma);
  return <><Svg>
    {ma > 0 && S.map((p, i) => i % 3 === 0 && i < mm.length && <line key={i} x1={p[0]} x2={p[0]} y1={p[1]} y2={M[i][1]} stroke={SP.S[i] >= SP.M[i] ? POS : NEG} strokeWidth={2} opacity={0.55} />)}
    <path d={pth(sh)} fill="none" stroke="#fff" strokeWidth={3.5 + 2.5 * glow} strokeLinejoin="round" />
    <circle cx={h[0]} cy={h[1]} r={10} fill="#fff" />{glow > 0 && <circle cx={h[0]} cy={h[1]} r={10 + 40 * ((t * 1.2) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.2) % 1)} />}
    {ma > 0 && <path d={smoothPath(mm)} fill="none" stroke={TEAL} strokeWidth={5} />}
    <Tag x={330} y={200} s="S&P 500" size={30} o={rp(t, 0.1)} />
    <Tag x={560} y={200} s="90-day average" bg={TEAL} size={30} o={rp(t, b[1])} />
  </Svg><OH t={t} at={-1} /></>;
};

// ═════════ 18 · Out when volume and volatility turn, back in when they calm: a phase plane with hysteresis.  b = [turn, back, calm]
export const Hysteresis: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const O: P2 = [360, 820], Ro = 600, Ri = 400; const e = rp(t, 0, 0.5);
  const rAt = (s: number) => { const up = rp(s, b[0] - 0.9, 1.1, EIO), dn = rp(s, b[1], b[2] - b[1] + 0.5, EIO); return 260 + 40 * Math.sin(s * 3) + up * 440 - dn * 470; };
  const thAt = (s: number) => (45 + 16 * Math.sin(s * 1.3)) * Math.PI / 180; const pos = (s: number): P2 => [O[0] + Math.cos(thAt(s)) * rAt(s), O[1] - Math.sin(thAt(s)) * rAt(s)];
  let out = false; const states: boolean[] = []; const trail: P2[] = []; for (let s = 0; s <= t + 1e-6; s += 1 / 30) { const r = rAt(s); if (!out && r > Ro) out = true; else if (out && r < Ri) out = false; states.push(out); trail.push(pos(s)); }
  const cur = trail[trail.length - 1] ?? pos(0); const col = out ? NEG : POS;
  const q = (r: number) => `M${O[0] + r},${O[1]} A${r},${r} 0 0 0 ${O[0]},${O[1] - r}`;
  return <><Svg>
    <line x1={O[0]} x2={O[0] + 880} y1={O[1]} y2={O[1]} stroke={W(0.6)} strokeWidth={2} /><line x1={O[0]} x2={O[0]} y1={O[1]} y2={O[1] - 700} stroke={W(0.6)} strokeWidth={2} />
    <Lb x={O[0] + 880} y={O[1] + 44} s="volume" a="end" size={30} c="#fff" /><Lb x={O[0] - 20} y={O[1] - 670} s="volatility" a="end" size={30} c="#fff" />
    <path d={`${q(Ro)} L${O[0]},${O[1] - Ri} A${Ri},${Ri} 0 0 1 ${O[0] + Ri},${O[1]} Z`} fill={W(0.04)} opacity={e} />
    <path d={q(Ro)} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="10 8" opacity={e} />
    <path d={q(Ri)} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="10 8" opacity={e} />
    {trail.slice(-150).map((p, i, a) => i > 0 && <line key={i} x1={a[i - 1][0]} y1={a[i - 1][1]} x2={p[0]} y2={p[1]} stroke={states[states.length - a.length + i] ? NEG : POS} strokeWidth={3} opacity={0.15 + 0.85 * (i / a.length)} />)}
    <circle cx={cur[0]} cy={cur[1]} r={16} fill={col} /><circle cx={cur[0]} cy={cur[1]} r={16 + 26 * ((t * 1.5) % 1)} fill="none" stroke={col} opacity={1 - ((t * 1.5) % 1)} />
    <Tag x={cur[0] + 70} y={cur[1] - 40} s={out ? "out" : "in"} bg={col} size={34} />
    <g transform="translate(1560,0)" opacity={e}><rect x={-40} y={240} width={80} height={520} rx={12} fill="none" stroke={W(0.4)} strokeWidth={2} />
      {(() => { const lv = out ? 0.06 : 0.9; return <rect x={-30} y={750 - 500 * lv} width={60} height={500 * lv} rx={8} fill={col} opacity={0.8} />; })()}
      <Lb x={0} y={810} s="L" size={40} c="#fff" /></g>
  </Svg><OH t={t} at={-1} /></>;
};

// ═════════ 19 · You don't code anything; plug it in and the rule does the rest.  b = [code, plug, rule]
export const PlugRule: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const s = rp(t, b[1] - 0.45, 0.45, EIO); const click = c01((t - b[1]) / 0.9); const run = rp(t, b[2] - 0.3, 0.5);
  const code = 1 - rp(t, b[1] - 0.6, 0.5);
  const segs = Array.from({ length: 30 }, (_, k) => { const ph = k - t * 4; const v = Math.sin(ph * 0.37) + 0.6 * Math.sin(ph * 0.11 + 1); return v > 0.1; });
  return <><Svg>
    <g opacity={code}><Hero x={420} y={300} s="</>" size={170} c="#fff" /><Strike t={t} at={b[0]} x={420} y={240} s={120} /></g>
    <PlugSocket x={860} y={470} s={s} click={click} />
    <g opacity={run}>
      <line x1={1010} x2={1100} y1={470} y2={470} stroke={POS} strokeWidth={4} />
      {segs.map((on, k) => <rect key={k} x={1110 + k * 21} y={on ? 420 : 470} width={18} height={50} rx={4} fill={on ? POS : NEG} opacity={0.85} />)}
      <line x1={1100} x2={1740} y1={470} y2={470} stroke={W(0.4)} />
      <Lb x={1100} y={400} s="in" a="start" size={28} c={POS} /><Lb x={1100} y={560} s="out" a="start" size={28} c={NEG} />
    </g>
  </Svg><OH t={t} at={b[1] + 0.2} x={960} y={780} h={62} /></>;
};
