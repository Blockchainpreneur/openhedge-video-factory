// 12_why — native 1920×1080 figures: why a GPT writes paragraphs but loses on 1-minute charts.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, TXT, Tag, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { SRC, TICKS, MKTS10 } from "../data";
import CUES from "../cues.json";

// ---------- shared helpers (also used by figs/A13) ----------
export const FW = 1920, FH = 1080;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontWeight={p.w ?? 300} fontSize={p.size ?? 140} letterSpacing="-0.04em" textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Lb = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) => <TXT {...p} size={p.size ?? 28} />;
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 26} />;
export const pl = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
export const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
export const wedge = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => { const [x0, y0] = pol(cx, cy, r1, a0), [x1, y1] = pol(cx, cy, r1, a1), [x2, y2] = pol(cx, cy, r0, a1), [x3, y3] = pol(cx, cy, r0, a0);
  const lg = a1 - a0 > Math.PI ? 1 : 0; return `M${x3},${y3} L${x0},${y0} A${r1},${r1} 0 ${lg} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${lg} 0 ${x3},${y3} Z`; };
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹"; export const sup = (n: number) => String(n).split("").map((d) => SUP[+d]).join("");
type WordList = [number, string][];
export const wordT = (act: string) => { const W = (CUES as unknown as Record<string, { words: WordList }>)[act].words;
  return (w: string, after = 0) => { const f = W.find(([t, s]) => t >= after - 1e-6 && s.toLowerCase().replace(/[^a-z0-9-]/g, "").startsWith(w)); if (!f) throw new Error(`${act}: word ${w}`); return f[0]; }; };
type V2 = [number, number];
const rk4 = (f: (p: V2) => V2, p0: V2, dt: number, n: number): V2[] => { const out: V2[] = [p0]; let p = p0;
  for (let i = 0; i < n; i++) { const k1 = f(p), k2 = f([p[0] + dt / 2 * k1[0], p[1] + dt / 2 * k1[1]]), k3 = f([p[0] + dt / 2 * k2[0], p[1] + dt / 2 * k2[1]]), k4 = f([p[0] + dt * k3[0], p[1] + dt * k3[1]]);
    p = [p[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), p[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]; out.push(p); } return out; };
const W2 = "rgba(255,255,255,";

// ---------- 1 · Zipf's law of words morphs into the flat autocorrelation of 1-minute returns ----------
const ZP = (() => { const r = rng(12); return Array.from({ length: 40 }, (_, i) => { const lr = i < 5 ? Math.log10(i + 1) : Math.log10(6) + ((3 - Math.log10(6)) * (i - 5)) / 34; const z = (r() + r() + r() - 1.5) * 0.12; const acf = (r() + r() + r() - 1.5) * 1.05; return { lr, lf: -lr + z, acf }; }); })();
const ZTOP = ["the", "of", "and", "to", "a"];
export const ZipfACF: React.FC<{ t: number; bL: number }> = ({ t, bL }) => {
  const AX = 380, AY = 800, W = 1160, H = 560; const m = rp(t, bL, 1.2, EIO); const y0 = AY - H / 2, band = 82;
  const zx = (lr: number) => AX + (lr / 3) * W, zy = (lf: number) => AY - ((lf + 3.2) / 3.5) * H;
  const P = ZP.map((p, i) => { const mi = rp(t, bL + i * 0.018, 0.9, EIO); const bx = AX + ((i + 0.5) / 40) * W, by = y0 - p.acf * band; return { x: lerp(zx(p.lr), bx, mi), y: lerp(zy(p.lf), by, mi), mi, bx, o: rp(t, 0.15 + i * 0.035, 0.3) }; });
  const fit = rp(t, 1.5, 0.9, EIO) * (1 - m);
  return <Svg>
    <g opacity={1 - m}><line x1={AX} x2={AX + W} y1={AY} y2={AY} stroke={W2 + "0.4)"} /><line x1={AX} x2={AX} y1={AY} y2={AY - H} stroke={W2 + "0.4)"} />
      {[0, 1, 2, 3].map((k) => <Lb key={k} x={zx(k)} y={AY + 42} s={`${10 ** k}`} />)}
      <Lb x={AX + W} y={AY + 82} s="word rank" a="end" /><Lb x={AX - 20} y={AY - H - 22} s="frequency" a="start" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={zx(k)} x2={zx(k)} y1={AY} y2={AY - H} stroke={W2 + "0.07)"} />)}
      <line x1={zx(0)} y1={zy(0)} x2={lerp(zx(0), zx(3), fit)} y2={lerp(zy(0), zy(-3), fit)} stroke={C.peach} strokeWidth={3} strokeDasharray="10 8" />
      <Big x={zx(1.9) + 40} y={zy(-1.9) - 60} s="f ∝ 1/r" size={64} c={C.peach} o={rp(t, 1.9, 0.6)} a="start" />
      {ZTOP.map((s, i) => <Lb key={s} x={P[i].x + 16} y={P[i].y - 14 + i * 6} s={s} a="start" size={26} c="#fff" o={rp(t, 0.5 + i * 0.18)} />)}
      <Pill x={AX + 120} y={AY - H - 70} s="language" o={rp(t, 0.3)} /></g>
    <g opacity={m}><rect x={AX} y={y0 - band} width={W} height={band * 2} fill={W2 + "0.05)"} opacity={rp(t, bL + 0.9)} />
      {[-1, 1].map((s) => <line key={s} x1={AX} x2={AX + W} y1={y0 + s * band} y2={y0 + s * band} stroke={C.peach} strokeWidth={2} strokeDasharray="8 8" opacity={rp(t, bL + 0.9)} />)}
      <line x1={AX} x2={AX + W} y1={y0} y2={y0} stroke={W2 + "0.5)"} />
      {[1, 10, 20, 30, 40].map((k) => <Lb key={k} x={AX + ((k - 0.5) / 40) * W} y={y0 + band + 56} s={`${k}`} />)}
      <Lb x={AX + W} y={y0 + band + 100} s="lag (min)" a="end" /><Lb x={AX - 24} y={y0 + 10} s="ρ(k)" a="end" size={32} c="#fff" />
      <Lb x={AX + W + 18} y={y0 - band + 9} s="+1.96/√n" a="start" c={C.peach} size={26} /><Lb x={AX + W + 18} y={y0 + band + 9} s="−1.96/√n" a="start" c={C.peach} size={26} />
      <Big x={AX + W / 2} y={y0 - band - 120} s="ρ ≈ 0" size={110} c={C.peach} o={rp(t, bL + 0.7)} />
      <Pill x={AX + 150} y={y0 - band - 70} s="1-min returns" o={rp(t, bL + 0.6)} /></g>
    {P.map((p, i) => <g key={i} opacity={p.o}>{p.mi > 0.02 && <line x1={p.bx} x2={p.bx} y1={y0} y2={p.y} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={p.mi * 0.85} />}
      <circle cx={p.x} cy={p.y} r={lerp(9, 5, p.mi)} fill={i < 5 ? "#fff" : C.peach} /></g>)}
  </Svg>;
};

// ---------- 2 · English letter frequencies as a polar rose: a billion learners, the same rose (∂p/∂N = 0) ----------
const ENG = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77, 4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98, 2.4, 0.15, 2.0, 0.074];
const ENG_CDF = (() => { const s = ENG.reduce((a, b) => a + b, 0); let c = 0; return ENG.map((v) => (c += v / s)); })();
const LEARN = (() => { const r = rng(77); return Array.from({ length: 160 }, () => { const u = r(); const k = ENG_CDF.findIndex((c) => u <= c); return { k: Math.max(0, k), a0: r() * Math.PI * 2, f: 0.55 + 0.45 * r(), j: (r() - 0.5) * 0.7 }; }); })();
export const LetterRose: React.FC<{ t: number; bE: number; bC: number }> = ({ t, bE, bC }) => {
  const cx = 960, cy = 500; const rot = t * 0.1; const R = (i: number) => 48 + 300 * Math.sqrt(ENG[i] / 12.7); const st = (2 * Math.PI) / 26, hw = st * 0.41;
  const ang = (i: number) => -Math.PI / 2 + i * st + rot; const conv = rp(t, bE + 0.2, 2.0, EIO); 
  const rose = (dr: number, sc: number) => ENG.map((_, i) => wedge(cx, cy, 34, 34 + (R(i) - 34) * sc, ang(i) + dr - hw, ang(i) + dr + hw)).join(" ");
  return <Svg>
    <circle cx={cx} cy={cy} r={34} fill="none" stroke={W2 + "0.3)"} />
    {[120, 220, 320].map((r) => <circle key={r} cx={cx} cy={cy} r={r + 34} fill="none" stroke={W2 + "0.08)"} strokeDasharray="2 8" />)}
    {[1, 2, 3, 4, 5].map((k) => <path key={k} d={rose((k % 2 ? 1 : -1) * k * 0.09 * (1 - conv), 1 + 0.05 * k * (1 - conv))} fill="none" stroke={k % 2 ? TEAL : LILAC} strokeWidth={1.4} opacity={rp(t, bE, 0.5) * (0.65 - 0.4 * conv)} />)}
    {ENG.map((f, i) => { const g = rp(t, 0.1 + i * 0.035, 0.6); const r = 34 + (R(i) - 34) * g; const [lx, ly] = pol(cx, cy, R(i) + 28, ang(i));
      return <g key={i}><path d={wedge(cx, cy, 34, r, ang(i) - hw, ang(i) + hw)} fill={C.peach} fillOpacity={0.22 + 0.5 * (f / 12.7)} stroke={C.peach} strokeWidth={2} />
        <Lb x={lx} y={ly + 9} s={String.fromCharCode(65 + i)} size={26} c="#fff" o={g} /></g>; })}
    {LEARN.map((L, j) => { const ts = bE + (j / LEARN.length) * 2.6; const e = rp(t, ts, 0.7, EIO); if (t < ts) return null; const sx = cx + 640 * Math.cos(L.a0), sy = cy + 380 * Math.sin(L.a0);
      const [tx, ty] = pol(cx, cy, 34 + (R(L.k) - 34) * L.f, ang(L.k) + L.j * hw); return <circle key={j} cx={lerp(sx, tx, e)} cy={lerp(sy, ty, e)} r={4} fill="#fff" opacity={0.9} />; })}
    <Big x={250} y={290} s="N → ∞" size={78} o={rp(t, bE)} a="start" /><Lb x={254} y={340} s="learners" a="start" o={rp(t, bE)} />
    <Big x={1660} y={290} s="∂p / ∂N = 0" size={66} c={C.peach} o={rp(t, bC)} a="end" />
    <Lb x={1660} y={780} s="H = −Σ p log₂ p" a="end" size={34} o={rp(t, 1.1)} /><Pill x={960} y={96} s="English" o={rp(t, 0.2)} />
  </Svg>;
};

// ---------- 3 · Lotka–Volterra: the pattern (prey) and the traders (predators) ----------
const LV = (p: V2): V2 => [p[0] * (1 - p[1]), p[1] * (p[0] - 1)];
const LVE = (p: V2): V2 => [p[0] * (1 - 3 * p[1]), p[1] * (p[0] - 1) + 0.5];
const LV_DT = 0.02, LV_K = 1.9;
const LV_MAIN = rk4(LV, [0.5, 0.33], LV_DT, 900);
const LV_ORB = [0.22, 0.42, 0.68].map((x0) => rk4(LV, [x0, 1], LV_DT, 700));
const lvCache = new Map<number, V2[]>();
export const LotkaVolterra: React.FC<{ t: number; bT: number; bE: number }> = ({ t, bT, bE }) => {
  const PX = 170, PY = 830, PW = 780, PH = 660; const X = (x: number) => PX + (x / 3) * PW, Y = (y: number) => PY - (y / 3) * PH;
  const iE = Math.round((bE * LV_K) / LV_DT); if (!lvCache.has(iE)) lvCache.set(iE, rk4(LVE, LV_MAIN[Math.min(iE, LV_MAIN.length - 1)], LV_DT, 700)); const ER = lvCache.get(iE)!;
  const st = (i: number): V2 => (i <= iE ? LV_MAIN[Math.min(i, LV_MAIN.length - 1)] : ER[Math.min(i - iE, ER.length - 1)]);
  const now = Math.max(1, Math.round((t * LV_K) / LV_DT)); const cur = st(now); const er = t > bE;
  const trail: V2[] = []; for (let i = Math.max(0, now - 160); i <= now; i += 2) trail.push(st(i));
  const field: React.ReactNode[] = []; for (let a = 0; a < 11; a++) for (let b = 0; b < 10; b++) { const x = 0.14 + a * 0.27, y = 0.15 + b * 0.3; const v = er ? LVE([x, y]) : LV([x, y]); const n = Math.hypot(v[0], v[1]) || 1;
    const L = 20, ux = (v[0] / n) * L, uy = (-v[1] / n) * L; const sx = X(x), sy = Y(y); const o = rp(t, 0.1 + (a + b) * 0.03, 0.4) * (0.18 + 0.25 * c01(n / 2));
    field.push(<g key={`${a}-${b}`} opacity={o}><line x1={sx - ux / 2} y1={sy - uy / 2} x2={sx + ux / 2} y2={sy + uy / 2} stroke="#fff" strokeWidth={2} /><circle cx={sx + ux / 2} cy={sy + uy / 2} r={2.6} fill="#fff" /></g>); }
  const TX = 1090, TW = 720, TB = 640, TU = 120; const sMax = 5.4 * LV_K; const TXs = (i: number) => TX + ((i * LV_DT) / sMax) * TW;
  const ser = (k: 0 | 1) => { const p: [number, number][] = []; for (let i = 0; i <= now; i += 3) p.push([TXs(i), TB - st(i)[k] * TU]); return p; };
  return <Svg>
    <line x1={PX} x2={PX + PW} y1={PY} y2={PY} stroke={W2 + "0.45)"} /><line x1={PX} x2={PX} y1={PY} y2={PY - PH} stroke={W2 + "0.45)"} />
    <Lb x={PX + PW} y={PY + 46} s="pattern  x" a="end" c={POS} /><Lb x={PX + 14} y={PY - PH - 18} s="traders  y" a="start" c={NEG} />
    {field}
    <g opacity={rp(t, 0.4) * (1 - rp(t, bE, 0.5))}><line x1={X(1)} x2={X(1)} y1={PY} y2={PY - PH} stroke={W2 + "0.35)"} strokeDasharray="6 8" /><line x1={PX} x2={PX + PW} y1={Y(1)} y2={Y(1)} stroke={W2 + "0.35)"} strokeDasharray="6 8" />
      <circle cx={X(1)} cy={Y(1)} r={7} fill="none" stroke="#fff" strokeWidth={2} /></g>
    {LV_ORB.map((o, k) => { const d = rp(t, 0.3 + k * 0.25, 1.3, EIO); return <path key={k} d={smoothPath(o.filter((_, i) => i % 6 === 0).map((p) => [X(p[0]), Y(p[1])] as const))} fill="none" stroke={TEAL} strokeWidth={1.6} opacity={0.5 * (1 - 0.6 * rp(t, bE, 0.6))} pathLength={1} strokeDasharray={`${d} 1`} />; })}
    <path d={pl(trail.map((p) => [X(p[0]), Y(p[1])] as const))} fill="none" stroke={er ? NEG : C.peach} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={X(cur[0])} cy={Y(cur[1])} r={22} fill={er ? NEG : C.peach} opacity={0.25} /><circle cx={X(cur[0])} cy={Y(cur[1])} r={9} fill="#fff" />
    <g opacity={rp(t, bE + 0.5)}><circle cx={X(0)} cy={Y(0.5)} r={14} fill="none" stroke={NEG} strokeWidth={3} /><Pill x={X(0) + 170} y={Y(0.5) - 100} s="pattern erased" bg={NEG} /></g>
    <Pill x={X(cur[0]) + 90} y={Y(cur[1]) - 46} s="traded" o={rp(t, bT) * (1 - rp(t, bE + 0.6))} />
    <text x={TX} y={150} fill="#fff" fontFamily={display} fontWeight={300} fontSize={40} opacity={rp(t, 0.5)}>dx/dt = αx − βxy</text>
    <text x={TX} y={208} fill="#fff" fontFamily={display} fontWeight={300} fontSize={40} opacity={rp(t, 0.7)}>dy/dt = δxy − γy<tspan fill={NEG} opacity={rp(t, bE)}> + μ</tspan></text>
    <line x1={TX} x2={TX + TW} y1={TB} y2={TB} stroke={W2 + "0.35)"} opacity={rp(t, 0.5)} /><Lb x={TX + TW} y={TB + 42} s="t" a="end" o={rp(t, 0.5)} />
    <path d={pl(ser(0))} fill="none" stroke={POS} strokeWidth={3.5} /><path d={pl(ser(1))} fill="none" stroke={NEG} strokeWidth={3.5} />
    <line x1={TXs(iE)} x2={TXs(iE)} y1={TB} y2={TB - 330} stroke={NEG} strokeDasharray="5 7" opacity={rp(t, bE)} />
  </Svg>;
};

// ---------- 4 · McLean & Pontiff: 97 published predictors as a polar bar ring ----------
const P97 = (() => { const r = rng(97); return Array.from({ length: 97 }, () => 0.25 + 0.75 * Math.pow(r(), 1.2)); })();
const P97M = P97.reduce((a, b) => a + b, 0) / 97;
export const Predictors97: React.FC<{ t: number; bS: number; bN: number }> = ({ t, bS, bN }) => {
  const cx = 960, cy = 505, r0 = 132, L = 225; const rot = -Math.PI / 2 + t * 0.07; const ti = (i: number) => 0.15 + (i / 96) * Math.max(0.5, bN - 0.3);
  const n = P97.filter((_, i) => t >= ti(i)).length; const done = rp(t, bN, 0.5);
  return <Svg>
    <circle cx={cx} cy={cy} r={r0} fill="none" stroke={W2 + "0.35)"} /><circle cx={cx} cy={cy} r={r0 + L} fill="none" stroke={W2 + "0.08)"} strokeDasharray="2 9" />
    {P97.map((v, i) => { const g = rp(t, ti(i), 0.4); const a = rot + (i / 97) * Math.PI * 2; const [x0, y0] = pol(cx, cy, r0 + 8, a), [x1, y1] = pol(cx, cy, r0 + 8 + v * L * g, a);
      return g > 0 && <g key={i}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.peach} strokeWidth={6} strokeLinecap="round" opacity={0.85} /><circle cx={x1} cy={y1} r={4.5} fill="#fff" /></g>; })}
    <circle cx={cx} cy={cy} r={r0 + 8 + P97M * L} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="10 8" opacity={rp(t, bN + 0.4)} />
    <Big x={cx} y={cy + 48} s={`${n}`} size={lerp(120, 150, done)} />
    <Pill x={960} y={96} s="McLean & Pontiff" o={rp(t, bS)} /><Pill x={1530} y={cy - 160} s="in-sample return" o={rp(t, bN + 0.5)} />
    <line x1={cx + (r0 + 8 + P97M * L) * 0.78} y1={cy - (r0 + 8 + P97M * L) * 0.62} x2={1400} y2={cy - 150} stroke={W2 + "0.5)"} opacity={rp(t, bN + 0.5)} />
    <Lb x={cx} y={cy + 100} s="predictors" size={26} o={done} />
  </Svg>;
};

// ---------- 5 · 97 return paths: in-sample → out-of-sample (−26%) → after publication (−58%) ----------
const SPAG = (() => { const r = rng(26); return P97.map((v) => { const a = 0.35 + 1.3 * (v - 0.25) / 0.75; const seg = (lvl: number) => Array.from({ length: 9 }, () => lvl + (r() - 0.5) * 0.16);
  return [seg(a), seg(a * 0.74 + (r() - 0.5) * 0.12), seg(a * 0.42 + (r() - 0.5) * 0.12)]; }); })();
export const DecaySpaghetti: React.FC<{ t: number; b26: number; bP: number; b58: number }> = ({ t, b26, bP, b58 }) => {
  const X0 = 210, SW = 500, Yb = 800, U = 400; const Y = (v: number) => Yb - v * U; const lv = [1, 0.74, 0.42];
  const dr = [rp(t, 0, 0.9, EIO), rp(t, 0.7, Math.max(0.6, b26 - 0.8), EIO), rp(t, bP, Math.max(0.6, b58 - bP - 0.1), EIO)];
  const segPts = (vals: number[], s: number) => vals.map((v, k) => [X0 + s * SW + (k / 8) * (SW - 20) + 10, Y(v)] as const);
  return <Svg>
    <line x1={X0} x2={X0 + 3 * SW} y1={Yb} y2={Yb} stroke={W2 + "0.45)"} />
    {[1, 2].map((s) => <line key={s} x1={X0 + s * SW} x2={X0 + s * SW} y1={Yb} y2={130} stroke={W2 + "0.2)"} strokeDasharray="4 8" opacity={rp(t, s === 1 ? 0.6 : bP - 0.2)} />)}
    {["in-sample", "out-of-sample", "published"].map((s, k) => <Lb key={s} x={X0 + k * SW + SW / 2} y={Yb + 48} s={s} c={k ? "#fff" : undefined} o={k === 2 ? rp(t, bP) : k === 1 ? rp(t, 0.6) : 1} />)}
    <Lb x={X0 - 18} y={Y(1) + 9} s="100%" a="end" /><Lb x={X0 - 18} y={Yb + 9} s="0" a="end" />
    {SPAG.map((p, i) => <g key={i}>{p.map((seg, s) => dr[s] > 0 && <path key={s} d={pl(segPts(seg, s))} fill="none" stroke={s === 0 ? C.peach : "#fff"} strokeWidth={1.3} opacity={0.2} pathLength={1} strokeDasharray={`${dr[s]} 1`} />)}</g>)}
    {lv.map((v, s) => dr[s] > 0 && <line key={s} x1={X0 + s * SW} x2={X0 + s * SW + SW * dr[s]} y1={Y(v)} y2={Y(v)} stroke={s ? NEG : C.peach} strokeWidth={7} strokeLinecap="round" />)}
    {[1, 2].map((s) => { const o = rp(t, s === 1 ? b26 - 0.3 : b58 - 0.3, 0.5); const x = X0 + s * SW + 30;
      return <g key={s} opacity={o}><line x1={x} x2={x} y1={Y(1)} y2={Y(lv[s]) - 8} stroke="#fff" strokeWidth={2} strokeDasharray="5 6" /><path d={`M${x - 9},${Y(lv[s]) - 18} L${x},${Y(lv[s]) - 4} L${x + 9},${Y(lv[s]) - 18}`} fill="none" stroke="#fff" strokeWidth={2.5} />
        <line x1={x - 20} x2={X0 + s * SW} y1={Y(1)} y2={Y(1)} stroke="#fff" strokeWidth={1.5} strokeDasharray="3 6" /></g>; })}
    <Big x={X0 + SW + SW / 2 + 40} y={Y(0.74) - 150} s={`−${Math.round(26 * rp(t, b26 - 0.2, 0.7))}%`} size={120} c={NEG} o={rp(t, b26 - 0.3)} />
    <Big x={X0 + 2 * SW + SW / 2 + 40} y={Y(0.42) - 200} s={`−${Math.round(58 * rp(t, b58 - 0.2, 0.7))}%`} size={140} c={NEG} o={rp(t, b58 - 0.3)} />
    <Pill x={X0 + SW / 2} y={Y(1)} s="mean return" bg={C.peach} o={rp(t, 0.6)} />
  </Svg>;
};

// ---------- 6 · Heat equation: the edge diffuses away as readers trade it ----------
export const HeatEdge: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, X1 = 1620, xc = 960, Yb = 760, Ap = 560; const tau = (s: number) => 0.004 + 0.5 * Math.pow(c01(s / 2.2), 2.2);
  const curve = (tt: number) => { const sg = Math.sqrt(2 * tt), h = Math.sqrt(0.004 * 2) / sg; return Array.from({ length: 121 }, (_, k) => { const u = (k - 60) / 60; return [lerp(X0, X1, k / 120), Yb - Ap * h * Math.exp(-(u * u) / (2 * sg * sg))] as const; }); };
  const now = tau(t); const cur = curve(now); const pk = cur[60];
  const ghosts = [0.15, 0.35, 0.6, 0.9, 1.25, 1.6].filter((s) => s < t - 0.05);
  const r = rng(5); const readers = Array.from({ length: 46 }, () => ({ x: lerp(X0, X1, r()), d: r() }));
  return <Svg>
    <line x1={X0 - 40} x2={X1 + 40} y1={Yb} y2={Yb} stroke={W2 + "0.45)"} />
    {ghosts.map((s, i) => <path key={i} d={smoothPath(curve(tau(s)))} fill="none" stroke={TEAL} strokeWidth={1.6} opacity={0.35} />)}
    <path d={`${smoothPath(cur)} L${X1},${Yb} L${X0},${Yb} Z`} fill={C.peach} opacity={0.16} />
    <path d={smoothPath(cur)} fill="none" stroke={C.peach} strokeWidth={4.5} />
    <Pill x={xc} y={pk[1] - 44} s="edge" o={rp(t, 0.1) * (1 - rp(t, 1.6, 0.4))} />
    {readers.map((p, i) => { const e = rp(t, 0.2 + p.d * 1.3, 0.5, EIO); return <circle key={i} cx={lerp(p.x, xc + (p.x - xc) * 0.15, e)} cy={Yb + 40 - 30 * e} r={4} fill="#fff" opacity={rp(t, 0.1 + p.d * 0.4) * (1 - 0.5 * e)} />; })}
    <Lb x={xc} y={Yb + 98} s="readers" o={rp(t, 0.3)} />
    <Big x={X0 - 40} y={200} s="∂u/∂t = D ∂²u/∂x²" size={58} a="start" o={rp(t, 0.15)} />
  </Svg>;
};

// ---------- 7 · Scaling hope vs what the four sizes actually did (% lower error than counting) ----------
export const ScalingHope: React.FC<{ t: number; bD: number; bB: number }> = ({ t, bD, bB }) => {
  const X0 = 250, X1 = 1680, Yb = 790, U = 240; const lx0 = 4.8, lx1 = 9.2; const X = (n: number) => X0 + ((Math.log10(n) - lx0) / (lx1 - lx0)) * (X1 - X0); const Y = (v: number) => Yb - v * U;
  const pts = SRC.sizes.map((s, i) => [X(s[1]), Y(SRC.vsCounting[i])] as const); const ln = rp(t, 1.6, 0.9, EIO);
  const hope = Array.from({ length: 30 }, (_, k) => { const n = lerp(Math.log10(SRC.sizes[3][1]), 9.1, k / 29); return [X(10 ** n), Y(1.6 + 0.9 * Math.pow((n - 7.406) / 1.7, 1.4))] as const; });
  return <Svg>
    <line x1={X0} x2={X1} y1={Yb} y2={Yb} stroke={W2 + "0.45)"} /><line x1={X0} x2={X0} y1={Yb} y2={Yb - 2.7 * U} stroke={W2 + "0.45)"} />
    {[5, 6, 7, 8, 9].map((k) => <g key={k}><line x1={X(10 ** k)} x2={X(10 ** k)} y1={Yb} y2={Yb - 2.7 * U} stroke={W2 + "0.07)"} /><Lb x={X(10 ** k)} y={Yb + 44} s={`10${sup(k)}`} size={30} /></g>)}
    {[0, 1, 2].map((v) => <Lb key={v} x={X0 - 18} y={Y(v) + 9} s={`${v}%`} a="end" />)}
    <Lb x={X1} y={Yb + 86} s="parameters" a="end" /><Lb x={X0 + 10} y={Yb - 2.7 * U - 24} s="error below counting" a="start" />
    <path d={pl(pts)} fill="none" stroke="#fff" strokeWidth={4} pathLength={1} strokeDasharray={`${ln} 1`} />
    {pts.map((p, i) => { const g = rp(t, 0.3 + i * 0.32, 0.45); return <g key={i} opacity={g}><circle cx={p[0]} cy={p[1]} r={10 + 22 * g * (i + 1) / 4} fill={C.peach} opacity={0.18} /><circle cx={p[0]} cy={p[1]} r={9} fill="#fff" />
      <Lb x={p[0]} y={p[1] - 50 - (i === 0 ? 0 : 6)} s={`${SRC.vsCounting[i].toFixed(1)}%`} size={30} c="#fff" />
      <Lb x={p[0]} y={Yb + 86} s={SRC.sizes[i][0]} size={26} c={C.peach} /></g>; })}
    <path d={smoothPath(hope)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="10 9" opacity={rp(t, bD)} />
    <Pill x={hope[29][0] - 40} y={hope[29][1] - 50} s="more data · bigger" bg={C.peach} o={rp(t, bD + 0.6)} />
    <Big x={hope[29][0] - 40} y={hope[29][1] + 120} s="?" size={110} c={C.peach} o={rp(t, bB)} />
    <text x={X0 + 40} y={200} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={60} opacity={rp(t, bD + 0.2)}>L ∝ N<tspan baselineShift="super" fontSize={36}>−α</tspan></text>
  </Svg>;
};

// ---------- 8 · Too big: parameters vs words, area ∝ count (7 years × 10 markets) ----------
export const TooBig: React.FC<{ t: number; bY: number; bR: number }> = ({ t, bY, bR }) => {
  const Yb = 830, sD = 300, sP = sD * Math.sqrt(SRC.sizes[3][1] / SRC.words); const dx0 = 330, px0 = 790; const gP = rp(t, 0.1, 1.5, EIO); const s = sP * gP;
  const lines: React.ReactNode[] = []; const nG = 48; for (let k = 1; k < nG; k++) { const v = (k / nG) * s; lines.push(<line key={`a${k}`} x1={px0 + v} x2={px0 + v} y1={Yb} y2={Yb - s} />, <line key={`b${k}`} x1={px0} x2={px0 + s} y1={Yb - v} y2={Yb - v} />); }
  const fill = rp(t, bY, 1.1, EIO); const cw = sD / 10, ch = sD / 7;
  return <Svg>
    <rect x={px0} y={Yb - s} width={s} height={s} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={3} />
    <g stroke={C.peach} strokeOpacity={0.22} strokeWidth={1}>{lines}</g>
    <Big x={px0 + sP / 2} y={Yb - sP - 46} s={fmt(Math.round(SRC.sizes[3][1] * gP))} size={76} o={rp(t, 0.15)} /><Lb x={px0 + sP / 2} y={Yb - sP / 2 + 10} s="Large · parameters" size={32} c="#fff" o={rp(t, 0.8)} />
    {Array.from({ length: 70 }, (_, k) => { const yr = Math.floor(k / 10), mk = k % 10; const e = c01(fill * 70 - k); return <rect key={k} x={dx0 + mk * cw + 2} y={Yb - (yr + 1) * ch + 2} width={cw - 4} height={ch - 4} rx={3} fill={TEAL} opacity={0.15 + 0.6 * e} />; })}
    <rect x={dx0} y={Yb - sD} width={sD} height={sD} fill="none" stroke={TEAL} strokeWidth={3} opacity={rp(t, bY - 0.3)} />
    {MKTS10.map((m, i) => <text key={m} x={dx0 + i * cw + cw / 2} y={Yb - sD - 12} fill="#fff" fontFamily={display} fontSize={14} textAnchor="middle" opacity={rp(t, bY + 0.6)}>{m}</text>)}
    {[2020, 2026].map((y, i) => <Lb key={y} x={dx0 - 14} y={Yb - (i ? 6.5 : 0.5) * ch + 8} s={`${y}`} a="end" size={22} o={rp(t, bY + 0.3)} />)}
    <Big x={dx0 + sD / 2} y={Yb - sD - 96} s={fmt(SRC.words)} size={56} c={TEAL} o={rp(t, bY + 0.5)} /><Lb x={dx0 + sD / 2} y={Yb - sD - 50} s="words · 7 yr × 10" size={24} o={rp(t, bY + 0.6)} />
    <Pill x={px0 + sP + 200} y={Yb - sP / 2} s="≈ 4 params per word" bg={C.peach} o={rp(t, bR)} />
  </Svg>;
};

// ---------- 9 · Information set: prices only — no order book, no news, a 1-minute horizon ----------
const IPATH = (() => { let c = 0; return TICKS.slice(0, 120).map((k) => (c += k)); })();
const INEWS = (() => { const r = rng(31); return Array.from({ length: 9 }, () => ({ x: r(), h: 0.4 + 0.6 * r() })); })();
export const InfoSet: React.FC<{ t: number; bB: number; bN: number; bM: number }> = ({ t, bB, bN, bM }) => {
  const X0 = 200, X1 = 1180, yc = 500; const mn = Math.min(...IPATH), mx = Math.max(...IPATH); const Y = (v: number) => yc + 150 - ((v - mn) / (mx - mn)) * 300;
  const d = rp(t, 0.05, 1.3, EIO); const n = Math.max(2, Math.round(IPATH.length * d)); const path = IPATH.slice(0, n).map((v, i) => [X0 + (i / 119) * (X1 - X0), Y(v)] as const); const P = path[path.length - 1];
  const ob = rp(t, bB, 0.6), nw = rp(t, bN, 0.6), cn = rp(t, bM, 0.7, EIO); const ox = 1560, oy = 290;
  const cone = Array.from({ length: 16 }, (_, k) => k / 15);
  return <Svg>
    <path d={pl(path)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={P[0]} cy={P[1]} r={9} fill="#fff" /><Pill x={X0 + 70} y={Y(IPATH[0]) - 60} s="prices" o={rp(t, 0.3)} />
    <Big x={X0} y={170} s="𝓕ₜ = σ(p₀ … pₜ)" size={56} a="start" o={rp(t, 0.6)} />
    <g opacity={ob}><line x1={ox - 260} x2={ox + 260} y1={oy} y2={oy} stroke={W2 + "0.35)"} />
      {Array.from({ length: 10 }, (_, k) => { const h = (18 + k * k * 2.2 + k * 8) * 0.68; return <g key={k}><rect x={ox - (k + 1) * 26} y={oy - h} width={24} height={h} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="4 4" />
        <rect x={ox + k * 26 + 2} y={oy - h * 1.1} width={24} height={h * 1.1} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="4 4" /></g>; })}
      <line x1={ox - 270} y1={oy + 16} x2={ox + 270} y2={oy - 190} stroke={NEG} strokeWidth={4} /><Pill x={ox} y={oy + 50} s="order book" /></g>
    <g opacity={nw}><line x1={X0} x2={X1} y1={830} y2={830} stroke={W2 + "0.3)"} />
      {INEWS.map((e, i) => { const x = X0 + e.x * (X1 - X0); return <g key={i}><line x1={x} x2={x} y1={830} y2={830 - e.h * 110} stroke={GOLD} strokeWidth={2.5} strokeDasharray="5 5" /><circle cx={x} cy={830 - e.h * 110} r={7} fill="none" stroke={GOLD} strokeWidth={2.5} /></g>; })}
      <line x1={X0 + 300} y1={850} x2={X0 + 680} y2={700} stroke={NEG} strokeWidth={4} /><Pill x={X1 + 110} y={800} s="news" /></g>
    <g opacity={cn}><path d={`${pl(cone.map((u) => [P[0] + u * 230, P[1] - Math.sqrt(u) * 120] as const))} ${cone.slice().reverse().map((u) => `L${P[0] + u * 230},${P[1] + Math.sqrt(u) * 120}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.18} stroke={C.peach} strokeWidth={2.5} />
      <line x1={P[0]} x2={P[0] + 230} y1={P[1]} y2={P[1]} stroke={C.peach} strokeDasharray="5 6" /><Pill x={P[0] + 140} y={P[1] + 172} s="1 min" bg={C.peach} /><Lb x={P[0] + 250} y={P[1] + 12} s="σ√t" c={C.peach} size={34} a="start" /></g>
  </Svg>;
};

// ---------- 10 · XTX Markets: >25,000 GPUs as an isometric 25 × 25 × 40 lattice ----------
export const GPUCube: React.FC<{ t: number; bN: number }> = ({ t, bN }) => {
  const s = 9.6, c30 = Math.cos(Math.PI / 6); const ox = 720, oy = 860; const P = (x: number, y: number, z: number) => [ox + (x - y) * c30 * s, oy - (x + y) * 0.5 * s - z * s] as const;
  const g = rp(t, 0.2, Math.max(1, bN - 0.1), EIO); const h = 40 * g; const N = 25; const count = Math.round(625 * Math.floor(h + 1e-6) + 0);
  const face = (pts: (readonly [number, number])[], fill: string) => <path d={`${pl(pts)} Z`} fill={fill} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.5} />;
  const L: React.ReactNode[] = [];
  for (let k = 1; k < N; k++) { const a = P(k, 0, 0), b = P(k, 0, h); L.push(<line key={`l${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />); const c = P(0, k, 0), d = P(0, k, h); L.push(<line key={`r${k}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />);
    const e = P(k, 0, h), f = P(k, N, h); L.push(<line key={`t${k}`} x1={e[0]} y1={e[1]} x2={f[0]} y2={f[1]} />); const p = P(0, k, h), q = P(N, k, h); L.push(<line key={`u${k}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />); }
  for (let z = 1; z < Math.floor(h); z++) { const a = P(N, 0, z), b = P(0, 0, z), c = P(0, N, z); L.push(<path key={`z${z}`} d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} fill="none" />); }
  // rotate the label so visible faces are x=N? we draw faces y=0 (left-front) and x=0 (right-front) seen from the front corner
  const r = rng(9); const hot = Array.from({ length: 70 }, () => [Math.floor(r() * N), Math.floor(r() * N), r()] as const);
  return <Svg>
    {face([P(0, 0, 0), P(N, 0, 0), P(N, 0, h), P(0, 0, h)], "rgba(242,211,190,0.20)")}
    {face([P(0, 0, 0), P(0, N, 0), P(0, N, h), P(0, 0, h)], "rgba(242,211,190,0.11)")}
    {face([P(0, 0, h), P(N, 0, h), P(N, N, h), P(0, N, h)], "rgba(255,255,255,0.16)")}
    <g stroke="#fff" strokeOpacity={0.22} strokeWidth={1}>{L}</g>
    {g > 0.98 && hot.map(([i, j, ph], k) => { const c = P(i + 0.5, j + 0.5, h); const o = 0.5 + 0.5 * Math.sin((t * 3 + ph * 6.28)); return <circle key={k} cx={c[0]} cy={c[1]} r={3} fill={C.peach} opacity={o * rp(t, bN + 0.2)} />; })}
    <Pill x={1330} y={290} s="XTX Markets" o={rp(t, 0.1)} />
    <Big x={1150} y={520} s={`${g > 0.98 ? ">" : ""}${fmt(count)}`} size={150} a="start" /><Lb x={1158} y={584} s="GPUs · research" a="start" size={32} c="#fff" o={rp(t, 0.6)} />
    <g opacity={rp(t, bN + 0.4)}>{(() => { const u = 22, x = 1170, y = 720, Q = (a: number, b: number, z: number) => [x + (a - b) * c30 * u, y - (a + b) * 0.5 * u - z * u] as const;
      return <><path d={`${pl([Q(0, 0, 0), Q(1, 0, 0), Q(1, 0, 1), Q(0, 0, 1)])} Z`} fill="rgba(242,211,190,0.35)" stroke="#fff" /><path d={`${pl([Q(0, 0, 0), Q(0, 1, 0), Q(0, 1, 1), Q(0, 0, 1)])} Z`} fill="rgba(242,211,190,0.2)" stroke="#fff" /><path d={`${pl([Q(0, 0, 1), Q(1, 0, 1), Q(1, 1, 1), Q(0, 1, 1)])} Z`} fill="rgba(255,255,255,0.3)" stroke="#fff" />
        <Lb x={x + 50} y={y - 4} s="= 1 GPU" a="start" size={28} /></>; })()}</g>
    <Lb x={P(N, 0, 0)[0] + 20} y={P(N, 0, 0)[1] + 34} s="25" size={24} o={rp(t, 0.4)} /><Lb x={P(0, N, 0)[0] - 20} y={P(0, N, 0)[1] + 34} s="25" size={24} o={rp(t, 0.4)} />
    <Lb x={P(N, 0, h)[0] - 24} y={(P(N, 0, h)[1] + P(N, 0, 0)[1]) / 2} s={`${Math.round(h)}`} size={24} a="end" o={rp(t, 0.4)} />
  </Svg>;
};

// ---------- 11 · Bridgewater: an ML optimiser descends, humans impose the risk constraint (projected gradient) ----------
const CO = (() => { const th = Math.PI / 6, c = Math.cos(th), s = Math.sin(th); const m: V2 = [1.55, 0.75]; const A = [1, 7];
  const grad = (p: V2): V2 => { const dx = p[0] - m[0], dy = p[1] - m[1]; const u = c * dx + s * dy, v = -s * dx + c * dy; const gu = A[0] * u, gv = A[1] * v; return [c * gu - s * gv, s * gu + c * gv]; };
  const run = (proj: boolean) => { let p: V2 = [-0.85, 0.2]; const out: V2[] = [p]; for (let i = 0; i < 46; i++) { const g = grad(p); p = [p[0] - 0.2 * g[0], p[1] - 0.2 * g[1]]; if (proj) { const n = Math.hypot(p[0], p[1]); if (n > 1) p = [p[0] / n, p[1] / n]; } out.push(p); } return out; };
  const ell = (lv: number) => Array.from({ length: 73 }, (_, k) => { const a = (k / 72) * Math.PI * 2; const u = Math.sqrt((2 * lv) / A[0]) * Math.cos(a), v = Math.sqrt((2 * lv) / A[1]) * Math.sin(a); return [m[0] + c * u - s * v, m[1] + s * u + c * v] as V2; });
  return { m, free: run(false), proj: run(true), levels: [0.02, 0.08, 0.18, 0.32, 0.5, 0.72, 0.95, 1.18].map(ell) }; })();
export const RiskConstraint: React.FC<{ t: number; bB: number; bY: number; bH: number }> = ({ t, bB, bY, bH }) => {
  const cx = 1000, cy = 540, S = 260; const X = (p: V2) => cx + p[0] * S, Y = (p: V2) => cy - p[1] * S; const hu = rp(t, bH, 0.7, EIO);
  const nf = Math.max(2, Math.round(CO.free.length * rp(t, 0.3, Math.max(1, bH - 0.5), EIO))); const np = Math.max(2, Math.round(CO.proj.length * rp(t, bH + 0.2, 0.9, EIO)));
  const fp = CO.free.slice(0, nf), pp = CO.proj.slice(0, np); const kkt = CO.proj[CO.proj.length - 1];
  return <Svg>
    {CO.levels.map((e, i) => <path key={i} d={`${smoothPath(e.map((p) => [X(p), Y(p)] as const))} Z`} fill="none" stroke={TEAL} strokeWidth={1.6} opacity={rp(t, 0.1 + i * 0.07) * (0.55 - i * 0.04)} />)}
    <circle cx={X(CO.m)} cy={Y(CO.m)} r={7} fill={TEAL} opacity={rp(t, 0.3)} />
    <path d={pl(fp.map((p) => [X(p), Y(p)] as const))} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" opacity={1 - 0.75 * hu} />
    {fp.map((p, i) => <circle key={i} cx={X(p)} cy={Y(p)} r={4} fill="#fff" opacity={1 - 0.65 * hu} />)}
    <Pill x={X(CO.free[0]) - 60} y={Y(CO.free[0]) + 70} s="machine learning" o={rp(t, 0.6)} />
    <g opacity={hu}><circle cx={cx} cy={cy} r={S} fill={C.peach} fillOpacity={0.07} stroke={C.peach} strokeWidth={4} />
      <Pill x={cx - S * 0.72} y={cy - S * 0.72 - 30} s="human risk limit" bg={C.peach} /></g>
    {hu > 0 && <path d={pl(pp.map((p) => [X(p), Y(p)] as const))} fill="none" stroke={C.peach} strokeWidth={4.5} strokeLinejoin="round" />}
    <g opacity={rp(t, bH + 1.0)}><circle cx={X(kkt)} cy={Y(kkt)} r={12} fill="#fff" /><line x1={X(kkt)} y1={Y(kkt)} x2={X(kkt) + kkt[0] * 110} y2={Y(kkt) - kkt[1] * 110} stroke="#fff" strokeWidth={3} />
      <Big x={X(kkt) + 60} y={Y(kkt) + 150} s="∇f = λ∇g" size={48} c="#fff" a="start" /></g>
    <Pill x={330} y={250} s="Bridgewater" o={rp(t, 0.15)} />
    <Big x={250} y={450} s={`$${(2 * rp(t, bB - 0.2, 0.8)).toFixed(0)}B`} size={170} a="start" o={rp(t, bB - 0.3)} />
    <Big x={258} y={560} s="2024" size={72} a="start" c={C.peach} o={rp(t, bY)} />
  </Svg>;
};

// ---------- 12 · Time-series foundation model: nails a seasonal signal, fails on market data ----------
const TS = (() => { const r = rng(64); const NH = 90, NF = 62; const N = NH + NF; const seas = Array.from({ length: N }, (_, i) => Math.sin((2 * Math.PI * i) / 30) + 0.35 * Math.sin((2 * Math.PI * i) / 10));
  const noise = Array.from({ length: N }, () => (r() - 0.5) * 0.2); let c = 0; const raw = TICKS.slice(150, 150 + N).map((k) => (c += k)); const hm = raw.slice(0, NH); const mu = hm.reduce((a, b) => a + b, 0) / NH; const sd = Math.max(...hm.map((v) => Math.abs(v - mu)));
  const mkt = raw.map((v) => ((v - mu) / sd) * 1.35); return { NH, NF, N, seas, noise, mkt }; })();
export const TSFMFail: React.FC<{ t: number; bR: number; bO: number; bF: number; bP: number }> = ({ t, bR, bO, bF, bP }) => {
  const X0 = 200, XS = 1100, X1 = 1720, yc = 470, U = 125; const M = rp(t, bF, 1.0, EIO); const { NH, N, seas, noise, mkt } = TS;
  const X = (i: number) => (i < NH ? X0 + (i / (NH - 1)) * (XS - X0) : XS + ((i - NH + 1) / (N - NH)) * (X1 - XS)); const Y = (v: number) => yc - v * U;
  const ser = (i: number) => lerp(seas[i] + noise[i], mkt[i], M); const fc = (i: number) => lerp(seas[i], mkt[NH - 1] * 0.55 + 0.6 * seas[i] * Math.exp(-(i - NH) / 40), M);
  const hd = rp(t, 0.05, 1.2, EIO); const hist = Array.from({ length: Math.max(2, Math.round(NH * hd)) }, (_, i) => [X(i), Y(ser(i))] as const);
  const fo = rp(t, bO, 0.6); const sg = (i: number) => 0.12 + 0.045 * Math.sqrt(i - NH + 1);
  const fi = Array.from({ length: N - NH }, (_, k) => k + NH); const up = fi.map((i) => [X(i), Y(fc(i) + 2 * sg(i))] as const), dn = fi.map((i) => [X(i), Y(fc(i) - 2 * sg(i))] as const);
  const ad = M < 0.5 ? rp(t, bO + 0.4, 1.4, EIO) : rp(t, bF + 0.9, 1.6, EIO); const na = Math.round((N - NH) * ad); const act = [[X(NH - 1), Y(ser(NH - 1))] as const, ...fi.slice(0, na).map((i) => [X(i), Y(ser(i))] as const)];
  const err = rp(t, bP, 0.6) * M;
  return <Svg>
    <line x1={X0} x2={X1} y1={yc + 300} y2={yc + 300} stroke={W2 + "0.3)"} /><line x1={XS} x2={XS} y1={130} y2={yc + 300} stroke={W2 + "0.3)"} strokeDasharray="5 8" />
    <Lb x={XS - 16} y={yc + 344} s="history" a="end" /><Lb x={XS + 16} y={yc + 344} s="forecast" a="start" />
    <g opacity={fo}><path d={`${pl(up)} ${dn.slice().reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={POS} fillOpacity={0.14} stroke={POS} strokeOpacity={0.5} />
      <path d={smoothPath(fi.map((i) => [X(i), Y(fc(i))] as const))} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="9 7" /></g>
    {err > 0 && <path d={`${pl(fi.slice(0, na).map((i) => [X(i), Y(fc(i))] as const))} ${fi.slice(0, na).reverse().map((i) => `L${X(i)},${Y(ser(i))}`).join(" ")} Z`} fill={NEG} opacity={0.35 * err} />}
    <path d={pl(hist)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
    {na > 0 && <path d={pl(act)} fill="none" stroke={M > 0.5 ? NEG : "#fff"} strokeWidth={3.5} strokeLinejoin="round" />}
    <Pill x={340} y={140} s={M > 0.5 ? "financial data" : "seasonal signal"} bg={M > 0.5 ? NEG : "#fff"} o={rp(t, 0.3)} />
    <Pill x={1410} y={140} s="foundation model" o={fo} />
    <Pill x={960} y={86} s="2025 review" o={rp(t, bR)} />
    <Big x={X1 - 10} y={yc + 380} s="|ŷ − y| ↑" size={56} c={NEG} a="end" o={err} />
  </Svg>;
};
