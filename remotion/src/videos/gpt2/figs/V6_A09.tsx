// v6 · 09_vol — new figures: BSFan with logo slots, and the OpenHedge regime figure (implicit CTA) in three beats.
// The regime figure grows out of the vol-target look: σ̂ₜ band with a dashed σ* threshold → S&P 500 path →
// direction dial dies → 90-day average → volume + volatility decide out / in. Illustrative series, no performance numbers.
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, GOLD, TEAL, LILAC } from "../hooks";
import { SRC } from "../data";
import { Sphere } from "./A09";
import { Svg, L, Hero, Arrow, gauss, arc } from "./A08";
import { LogoAt, hasLogo } from "../media";

const W1 = "rgba(255,255,255,0.35)";
const pathOf = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// ───────── Options price volatility (copy of v5 BSFan; firm names moved to a right column with logo slots) ─────────
const ncdf = (x: number) => { const k = 1 / (1 + 0.2316419 * Math.abs(x)); const p = 1 - (Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)) * k * (0.31938153 + k * (-0.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429)))); return x >= 0 ? p : 1 - p; };
const bs = (S: number, K: number, s: number, T: number) => { const d1 = (Math.log(S / K) + 0.5 * s * s * T) / (s * Math.sqrt(T)); return S * ncdf(d1) - K * ncdf(d1 - s * Math.sqrt(T)); };
export const BSFanV6: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 300, XW = 1120, Y0 = 790, S0 = 60, S1 = 140, py = 13; const X = (S: number) => X0 + ((S - S0) / (S1 - S0)) * XW, Y = (c: number) => Y0 - c * py;
  const curve = (s: number) => Array.from({ length: 81 }, (_, i) => { const S = S0 + i; return [X(S), Y(bs(S, 100, s, 0.5))] as [number, number]; });
  const sg = [0.1, 0.2, 0.3, 0.4, 0.5]; const live = 0.1 + 0.4 * (0.5 - 0.5 * Math.cos(Math.max(0, t - beats[0]) * 2.2)); const lv = rp(t, beats[0], 0.5);
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y0} y2={Y0} stroke="#fff" strokeOpacity={0.5} /><line x1={X0} x2={X0} y1={Y0} y2={Y(44)} stroke="#fff" strokeOpacity={0.5} />
    <path d={`M${X(S0)},${Y0} L${X(100)},${Y0} L${X(S1)},${Y(40)}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" opacity={0.7} />
    {sg.map((s, i) => { const e = rp(t, 0.2 + i * 0.3, 0.7, EIO); const p = curve(s); return <path key={s} d={smoothPath(p.slice(0, Math.max(2, Math.floor(81 * e))))} fill="none" stroke={[TEAL, POS, C.peach, GOLD, LILAC][i]} strokeWidth={3} opacity={1 - lv * 0.6} />; })}
    <path d={smoothPath(curve(live))} fill="none" stroke="#fff" strokeWidth={6} opacity={lv} />
    <g opacity={lv}><line x1={X(100)} x2={X(100)} y1={Y0} y2={Y(bs(100, 100, live, 0.5))} stroke="#fff" strokeWidth={3} /><circle cx={X(100)} cy={Y(bs(100, 100, live, 0.5))} r={11} fill="#fff" />
      <Hero x={X(100) - 30} y={Y(bs(100, 100, live, 0.5)) - 30} s={`σ = ${Math.round(live * 100)}%`} size={60} a="end" /></g>
    <L x={X(100)} y={Y0 + 46} s="K" c="#fff" size={34} /><L x={X0 + XW} y={Y0 + 46} s="S" a="end" size={34} /><L x={X0 - 20} y={Y(44) - 18} s="C(S, σ)" a="start" size={32} c="#fff" />
    <L x={X(S1) + 20} y={Y(bs(S1, 100, 0.5, 0.5)) + 8} s="σ ↑" a="start" c={LILAC} size={34} o={rp(t, 1.5)} />
    <Tag x={1660} y={hasLogo("jane-street") ? 470 : 420} s="Jane Street" size={32} o={rp(t, 0.1)} />
    <Tag x={1660} y={hasLogo("optiver") ? 720 : 560} s="Optiver" size={32} o={rp(t, 0.5)} />
    <Hero x={X0 + 40} y={340} s="∂C/∂σ > 0" size={64} a="start" o={rp(t, beats[0] + 0.4)} />
  </Svg>;
};
export const BSFanLogos: React.FC<{ t: number }> = ({ t }) => <>
  <LogoAt slug="jane-street" t={t} at={0.1} x={1660} y={395} h={70} />
  <LogoAt slug="optiver" t={t} at={0.5} x={1660} y={645} h={70} />
</>;

// ───────── OpenHedge regime figure: shared illustrative series ─────────
const RG = (() => {
  const q = rng(9090); const N = 350, W0 = 90; // 90 warm-up days for the 90-day average; days W0..N-1 are shown
  // piecewise regimes: [length, drift, vol] (daily log-return units)
  const plan: [number, number, number][] = [[120, 0.0009, 0.008], [40, 0.0006, 0.007], [26, -0.0042, 0.024], [18, 0.0005, 0.017], [46, 0.0016, 0.008], [22, 0.0003, 0.011], [20, -0.0036, 0.021], [58, 0.0017, 0.008]];
  const r: number[] = [], vol: number[] = []; plan.forEach(([n, m, s]) => { for (let i = 0; i < n; i++) { r.push(m + s * gauss(q)); vol.push(s); } });
  const lp: number[] = []; let v = 0; r.forEach((x) => { v += x; lp.push(v); }); const px = lp.map(Math.exp);
  const ma = px.map((_, i) => { const a = px.slice(Math.max(0, i - 89), i + 1); return a.reduce((s, y) => s + y, 0) / a.length; });
  const sig = r.map((_, i) => { const a = r.slice(Math.max(0, i - 14), i + 1); const m = a.reduce((s, y) => s + y, 0) / a.length; return Math.sqrt(a.reduce((s, y) => s + (y - m) ** 2, 0) / a.length); });
  const volu = vol.map((s, i) => (0.35 + s * 38) * (0.7 + 0.6 * q()) * (i % 5 === 4 ? 0.8 : 1));
  const S = px.slice(W0), M = ma.slice(W0), G = sig.slice(W0), V = volu.slice(W0); const n = S.length; const SIGSTAR = 0.0135;
  // in/out with 3-day hysteresis: out when price < MA90 or σ̂ > σ*
  const raw = S.map((p, i) => (p >= M[i] && G[i] <= SIGSTAR ? 1 : 0)); const st: number[] = []; let cur = 1, run = 0;
  raw.forEach((x) => { if (x !== cur) { run++; if (run >= 3) { cur = x; run = 0; } } else run = 0; st.push(cur); });
  const lo = Math.min(...S, ...M), hi = Math.max(...S, ...M);
  return { S, M, G, V, n, st, lo, hi, SIGSTAR };
})();
const PX0 = 220, PXW = 1280, PY0 = 250, PY1 = 640, SY0 = 700, SY1 = 870; // price panel and σ̂ / volume strip; right zone 1540–1780
const RX = (i: number) => PX0 + (i / (RG.n - 1)) * PXW;
const RY = (p: number) => PY1 - ((p - RG.lo) / (RG.hi - RG.lo)) * (PY1 - PY0);
const GMAX = 0.032; const GY = (g: number) => SY1 - Math.min(1, g / GMAX) * (SY1 - SY0);
const PRICE: [number, number][] = RG.S.map((p, i) => [RX(i), RY(p)]);
const MA: [number, number][] = RG.M.map((p, i) => [RX(i), RY(p)]);
const SIGP: [number, number][] = RG.G.map((g, i) => [RX(i), GY(g)]);
const SEGS = (() => { const out: { a: number; b: number; s: number }[] = []; let a = 0; for (let i = 1; i <= RG.n; i++) if (i === RG.n || RG.st[i] !== RG.st[a]) { out.push({ a, b: i - 1, s: RG.st[a] }); a = i; } return out; })();
const upto = (p: [number, number][], u: number) => p.slice(0, Math.max(2, Math.floor(p.length * c01(u))));

const SigStrip: React.FC<{ t: number; draw: number; band?: number }> = ({ draw, band = 1 }) => <g>
  <line x1={PX0} x2={PX0 + PXW} y1={SY1} y2={SY1} stroke={W1} />
  <path d={`${smoothPath(upto(SIGP, draw))} L${upto(SIGP, draw).slice(-1)[0][0]},${SY1} L${PX0},${SY1} Z`} fill={C.peach} fillOpacity={0.12} />
  <path d={smoothPath(upto(SIGP, draw))} fill="none" stroke={C.peach} strokeWidth={3} />
  <line x1={PX0} x2={PX0 + PXW * band} y1={GY(RG.SIGSTAR)} y2={GY(RG.SIGSTAR)} stroke="#fff" strokeWidth={2} strokeDasharray="8 8" opacity={0.8} />
  <L x={PX0 - 18} y={GY(0.02) + 10} s="σ̂ₜ" a="end" c={C.peach} size={34} />
  <L x={PX0 + PXW + 16} y={GY(RG.SIGSTAR) + 9} s="σ*" a="start" c="#fff" size={30} o={band} />
</g>;
const PricePanel: React.FC<{ draw: number; w?: number; o?: number }> = ({ draw, w = 4, o = 1 }) => { const p = upto(PRICE, draw); const h = p[p.length - 1];
  return <g opacity={o}>
    <path d={smoothPath(p)} fill="none" stroke="#fff" strokeWidth={w} strokeLinejoin="round" />
    <circle cx={h[0]} cy={h[1]} r={10} fill="#fff" />
  </g>; };
const Brand: React.FC<{ t: number; at: number }> = ({ t, at }) => !hasLogo("openhedge") ? <Tag x={1660} y={110} s="OpenHedge" size={30} o={rp(t, at)} /> : null;

// Beat 1 (oh): σ̂ band redrawn in the vol-target look, then the S&P 500 path grows above it.
export const OHGrow: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const sd = rp(t, 0.0, 1.3, EIO), band = rp(t, 0.6, 0.7), pd = rp(t, 1.0, 3.0, Easing.linear); const h = upto(PRICE, pd).slice(-1)[0];
  return <Svg>
    <SigStrip t={t} draw={sd} band={band} />
    <line x1={PX0} x2={PX0 + PXW} y1={PY1 + 20} y2={PY1 + 20} stroke={W1} opacity={rp(t, 0.8)} />
    <PricePanel draw={pd} />
    {pd > 0 && pd < 1 && <circle cx={h[0]} cy={h[1]} r={10 + 22 * ((t * 1.5) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.5) % 1)} />}
    <Tag x={PX0 + 110} y={170} s="S&P 500" size={34} o={rp(t, beats[0])} /><Tag x={PX0 + 330} y={170} s="leveraged" bg={C.peach} size={30} o={rp(t, beats[0] + 0.3)} />
    <Brand t={t} at={beats[1]} />
  </Svg>;
};

// Beat 2 (nodir → avg): a direction dial at the price head spins, gets struck out; then the 90-day average draws.
export const OHNoDir: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const h = PRICE[PRICE.length - 1]; const cx = 1660, cy = h[1], R = 120; const strike = rp(t, beats[0], 0.5, EIO); const dial = 1 - 0.75 * rp(t, beats[0] + 0.4, 0.6);
  const ang = -0.9 * Math.sin(t * 3.1) - 0.4 * Math.sin(t * 5.3); const ma = rp(t, beats[1], 1.3, EIO); const pm = upto(MA, ma); const me = pm[pm.length - 1];
  const fan = Array.from({ length: 9 }, (_, k) => { const s = (k - 4) / 4; return Array.from({ length: 12 }, (_, j) => [h[0] + j * 10, h[1] - s * Math.sqrt(j / 11) * 150] as [number, number]); });
  return <Svg>
    <SigStrip t={t} draw={1} />
    <line x1={PX0} x2={PX0 + PXW} y1={PY1 + 20} y2={PY1 + 20} stroke={W1} />
    <PricePanel draw={1} />
    <g opacity={dial}>{fan.map((p, k) => <path key={k} d={pathOf(p)} fill="none" stroke={k < 4 ? NEG : k > 4 ? POS : "#fff"} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="3 6" />)}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
      <path d={`M${cx - R},${cy} A${R} ${R} 0 0 1 ${cx + R},${cy} Z`} fill={POS} opacity={0.1} /><path d={`M${cx - R},${cy} A${R} ${R} 0 0 0 ${cx + R},${cy} Z`} fill={NEG} opacity={0.1} />
      <path d={arc(cx, cy, 56, 0, ang)} fill="none" stroke={C.peach} strokeWidth={4} />
      <Arrow x1={cx} y1={cy} x2={cx + Math.cos(ang) * (R - 12)} y2={cy + Math.sin(ang) * (R - 12)} c="#fff" w={6} h={22} />
      <L x={cx} y={cy - R - 22} s="+" c={POS} size={40} /><L x={cx} y={cy + R + 44} s="−" c={NEG} size={40} />
      <L x={cx + R + 18} y={cy + 12} s="θ ?" a="start" c={C.peach} size={34} /></g>
    <g opacity={strike}><line x1={cx - R - 20} y1={cy + R + 20} x2={lerp(cx - R - 20, cx + R + 20, strike)} y2={lerp(cy + R + 20, cy - R - 20, strike)} stroke={NEG} strokeWidth={9} strokeLinecap="round" /></g>
    {ma > 0 && <g><path d={smoothPath(pm)} fill="none" stroke={TEAL} strokeWidth={5} strokeLinejoin="round" /><circle cx={me[0]} cy={me[1]} r={8} fill={TEAL} /></g>}
    <Tag x={PX0 + 160} y={170} s="90-day average" bg={TEAL} size={32} o={rp(t, beats[1] + 0.2)} />
    <Brand t={t} at={-1} />
  </Svg>;
};

// Beat 3 (exits): volume + volatility strip; a sweep shades each regime in (mint) or out (grey) and flips the state pill.
export const OHRegime: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const vb = rp(t, beats[0], 0.8, Easing.linear), vs = rp(t, beats[1], 0.6), sw = rp(t, beats[1] + 0.35, 3.2, Easing.linear); const head = sw * (RG.n - 1);
  const headSt = RG.st[Math.min(RG.n - 1, Math.floor(head))]; const flips = SEGS.slice(1).map((s) => s.a);
  const vmax = Math.max(...RG.V);
  return <Svg>
    {/* regime shading over the price panel, revealed by the sweep */}
    {SEGS.map((s, k) => { if (s.a > head) return null; const b = Math.min(s.b + 1, head); const x0 = RX(s.a), x1 = RX(Math.min(RG.n - 1, b));
      const top: [number, number][] = PRICE.slice(s.a, Math.min(RG.n, Math.floor(b) + 2)).map((p) => [Math.min(x1, p[0]), p[1]]);
      return s.s ? <path key={k} d={`M${x0},${PY1 + 20} ${top.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${x1},${PY1 + 20} Z`} fill={POS} fillOpacity={0.22} />
        : <rect key={k} x={x0} y={PY0 - 30} width={Math.max(0, x1 - x0)} height={PY1 + 50 - PY0} fill="#fff" fillOpacity={0.07} stroke="#fff" strokeOpacity={0.18} strokeDasharray="4 8" />; })}
    {/* volume bars in the strip, behind σ̂ */}
    {RG.V.map((v, i) => i <= vb * RG.n && <rect key={i} x={RX(i) - 1.6} y={SY1 - (v / vmax) * (SY1 - SY0) * 0.8} width={3.2} height={(v / vmax) * (SY1 - SY0) * 0.8} fill="#fff" opacity={0.34} />)}
    <SigStrip t={t} draw={1} />
    {RG.G.map((g, i) => g > RG.SIGSTAR && i <= head && <circle key={i} cx={RX(i)} cy={GY(g)} r={3.5} fill={NEG} opacity={vs} />)}
    <line x1={PX0} x2={PX0 + PXW} y1={PY1 + 20} y2={PY1 + 20} stroke={W1} />
    <path d={smoothPath(MA)} fill="none" stroke={TEAL} strokeWidth={4} opacity={0.9} />
    <PricePanel draw={1} />
    {flips.map((i, k) => { const e = rp(t, beats[1] + 0.35 + (i / (RG.n - 1)) * 3.2, 0.4); const st = RG.st[i]; const x = RX(i), y = RY(RG.S[i]); const p = c01((t - (beats[1] + 0.35 + (i / (RG.n - 1)) * 3.2)) * 1.4);
      return e > 0 && <g key={k}><line x1={x} x2={x} y1={PY0 - 30} y2={SY1} stroke={st ? POS : NEG} strokeWidth={2.5} opacity={0.7 * e} />
        <circle cx={x} cy={y} r={12 * e} fill={st ? POS : NEG} /><circle cx={x} cy={y} r={12 + 30 * p} fill="none" stroke={st ? POS : NEG} opacity={(1 - p) * e} />
        <Tag x={x} y={PY0 - 60} s={st ? "in" : "out"} bg={st ? POS : NEG} size={26} o={e} /></g>; })}
    {sw > 0 && sw < 1 && <line x1={RX(head)} x2={RX(head)} y1={PY0 - 30} y2={SY1} stroke="#fff" strokeWidth={2} opacity={0.6} />}
    <Tag x={PX0 + 120} y={SY0 - 24} s="volume" size={26} o={rp(t, beats[0])} />
    <g opacity={rp(t, beats[1] + 0.35)}><circle cx={1660} cy={440} r={86} fill={headSt ? POS : NEG} fillOpacity={0.18} stroke={headSt ? POS : NEG} strokeWidth={4} />
      <Hero x={1660} y={466} s={headSt ? "in" : "out"} size={76} c={headSt ? POS : NEG} /></g>
    <L x={1660} y={600} s="price > avg" a="middle" c={TEAL} size={26} o={rp(t, beats[1] + 0.6)} /><L x={1660} y={638} s="σ̂ < σ*" a="middle" c={C.peach} size={26} o={rp(t, beats[1] + 0.8)} />
    <Brand t={t} at={-1} />
  </Svg>;
};
export const OHLogo: React.FC<{ t: number; at: number }> = ({ t, at }) => <LogoAt slug="openhedge" t={t} at={at} x={1660} y={110} h={56} />;

// ───────── Distribution shift (copy of v5 Shift; the "2026" pill waits for the shift so it no longer covers "learned") ─────────
const npdf = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s;
export const ShiftV6: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 260, XW = 1400, y0 = 720; const X = (v: number) => X0 + ((v + 4) / 10) * XW; const sh = rp(t, beats[0], 1.2, EIO); const m2 = lerp(0, 2.2, sh), s2 = lerp(1, 1.6, sh);
  const curve = (m: number, s: number) => Array.from({ length: 121 }, (_, i) => { const v = -4 + i / 12; return [X(v), y0 - npdf(v, m, s) * 420] as [number, number]; });
  const A = curve(0, 1), B = curve(m2, s2); const fill = (p: [number, number][]) => `${smoothPath(p)} L${p[p.length - 1][0]},${y0} L${p[0][0]},${y0} Z`;
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={y0} y2={y0} stroke={W1} />
    <path d={fill(A)} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={3} opacity={rp(t, 0.1, 0.6)} />
    <path d={fill(B)} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={4} opacity={rp(t, 0.6, 0.6)} />
    <path d={smoothPath(A.map((p) => [p[0], p[1] - 6] as [number, number]))} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" opacity={rp(t, 0.3)} />
    <Tag x={X(0)} y={y0 - 470} s="learned" bg={C.peach} size={30} o={rp(t, 0.3)} />
    <Tag x={X(m2)} y={y0 - 420 / s2 - 50} s="became" bg={GOLD} size={30} o={rp(t, beats[0] + 0.5)} />
    <g opacity={sh}><Arrow x1={X(0)} y1={y0 + 50} x2={X(m2)} y2={y0 + 50} c={GOLD} w={4} /><L x={(X(0) + X(m2)) / 2} y={y0 + 96} s="Δμ, Δσ" c={GOLD} /></g>
    <Tag x={1620} y={200} s="GC" bg={GOLD} size={34} o={rp(t, 0.2)} />
  </Svg>;
};

// ───────── ×10 data (copy of v5 TenX; only the data axis — v6 narration says "ten times the data", not the model) ─────────
export const TenXData: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 360, XW = 1100, Y0 = 820, YH = 620; const lx = (v: number) => X0 + ((Math.log10(v) - 6) / 2.5) * XW, ly = (v: number) => Y0 - ((Math.log10(v) - 6) / 2.5) * YH;
  const D = SRC.words, N = SRC.sizes[2][1]; const a1 = rp(t, 0.25, 0.9, EIO), fl = rp(t, beats[0], 0.6);
  const contours = [0.022, 0.017, 0.013, 0.010].map((Lv, k) => { const pts: [number, number][] = []; for (let i = 0; i <= 60; i++) { const ld = 6 + (i / 60) * 2.5; const d = 10 ** ld; const rem = Lv - 1.4 / Math.pow(d, 0.28); if (rem <= 0) continue; const n = Math.pow(1 / rem, 1 / 0.34); if (n < 1e6 || n > 10 ** 8.5) continue; pts.push([lx(d), ly(n)]); } return { pts, k }; });
  const hx = lerp(lx(D), lx(D * 10), a1);
  return <Svg>
    {[6, 7, 8].map((k) => <g key={k}><line x1={lx(10 ** k)} x2={lx(10 ** k)} y1={Y0} y2={Y0 - YH} stroke="#fff" strokeOpacity={0.08} /><line x1={X0} x2={X0 + XW} y1={ly(10 ** k)} y2={ly(10 ** k)} stroke="#fff" strokeOpacity={0.08} />
      <L x={lx(10 ** k)} y={Y0 + 40} s={`10${["⁶", "⁷", "⁸"][k - 6]}`} size={28} /><L x={X0 - 16} y={ly(10 ** k) + 9} s={`10${["⁶", "⁷", "⁸"][k - 6]}`} a="end" size={28} /></g>)}
    <L x={X0 + XW} y={Y0 + 84} s="words" a="end" size={30} /><L x={X0 - 16} y={Y0 - YH - 22} s="params" a="start" size={30} />
    {contours.map(({ pts, k }) => pts.length > 1 && <path key={k} d={smoothPath(pts)} fill="none" stroke={C.peach} strokeOpacity={0.25 + k * 0.12} strokeWidth={2} strokeDasharray="6 8" />)}
    {Array.from({ length: 10 }, (_, i) => { const x = lerp(lx(D), lx(D * 10), (i + 1) / 10); return x <= hx && <rect key={i} x={x - 4} y={ly(N) - 60} width={8} height={36} rx={3} fill={TEAL} opacity={0.8} />; })}
    <Arrow x1={lx(D)} y1={ly(N)} x2={hx} y2={ly(N)} c={TEAL} w={6} />
    <Sphere t={t} cx={lx(D)} cy={ly(N)} R={46} o={0.5} />
    <Sphere t={t + 2} cx={hx} cy={ly(N)} R={lerp(46, 90, a1)} hot={1} />
    <Hero x={(lx(D) + lx(D * 10)) / 2} y={ly(N) + 140} s="×10" size={lerp(60, 130, a1)} c={TEAL} o={a1} /><L x={(lx(D) + lx(D * 10)) / 2} y={ly(N) + 190} s="data" c={TEAL} size={32} o={a1} />
    <Tag x={1640} y={220} s="Part 2" bg={C.peach} size={40} o={fl} />
    <L x={X0 + 10} y={Y0 - YH + 50} s={`${fmt(D)} words`} a="start" size={26} o={rp(t, 0.1)} />
  </Svg>;
};
