// 08_direction — native 1920×1080 figures + shared primitives (also used by figs/A09, figs/A10).
import React from "react";
import { Easing } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, TXT, Tag, EZ, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { TICKS, SRC, MKTS } from "../data";

// ───────── shared primitives ─────────
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const L = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) => <TXT {...p} size={p.size ?? 28} />;
export const Hero = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontWeight={300} fontSize={p.size ?? 120} letterSpacing="-0.04em" textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Arrow = (p: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; o?: number; h?: number; dash?: string }) => {
  const a = Math.atan2(p.y2 - p.y1, p.x2 - p.x1), h = p.h ?? 18, len = Math.hypot(p.x2 - p.x1, p.y2 - p.y1); if (len < 1) return null; const hh = Math.min(h, len * 0.6);
  const bx = p.x2 - Math.cos(a) * hh, by = p.y2 - Math.sin(a) * hh;
  return <g opacity={p.o ?? 1}><line x1={p.x1} y1={p.y1} x2={bx} y2={by} stroke={p.c ?? "#fff"} strokeWidth={p.w ?? 4} strokeLinecap="round" strokeDasharray={p.dash} />
    <polygon points={`${p.x2},${p.y2} ${bx + Math.cos(a + Math.PI / 2) * hh * 0.5},${by + Math.sin(a + Math.PI / 2) * hh * 0.5} ${bx - Math.cos(a + Math.PI / 2) * hh * 0.5},${by - Math.sin(a + Math.PI / 2) * hh * 0.5}`} fill={p.c ?? "#fff"} /></g>;
};
export const gauss = (r: () => number) => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const stdz = (a: number[]) => { const m = a.reduce((s, v) => s + v, 0) / a.length; const sd = Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); return a.map((v) => (v - m) / sd); };
// standardised x and z with corr(x, z) = 0 exactly ⇒ y = r·x + √(1−r²)·z has sample correlation exactly r
export const cloud = (n: number, seed: number) => { const q = rng(seed); const xs = stdz(Array.from({ length: n }, () => gauss(q))); let zs = Array.from({ length: n }, () => gauss(q));
  const b = zs.reduce((s, z, i) => s + z * xs[i], 0) / xs.reduce((s, x) => s + x * x, 0); zs = stdz(zs.map((z, i) => z - b * xs[i])); return { xs, zs }; };
export const yOf = (x: number, z: number, r: number) => r * x + Math.sqrt(Math.max(0, 1 - r * r)) * z;
export const sgn = (v: number, d = 2) => `${v > 0.00001 ? "+" : v < -0.00001 ? "−" : ""}${Math.abs(v).toFixed(d)}`;
export const arc = (cx: number, cy: number, R: number, a0: number, a1: number) => { const la = Math.abs(a1 - a0) > Math.PI ? 1 : 0, sw = a1 > a0 ? 1 : 0;
  return `M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R} ${R} 0 ${la} ${sw} ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`; };
export const sector = (cx: number, cy: number, R: number, a0: number, a1: number) => `M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R} ${R} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R} Z`;
export const seg = (from: number, d: number) => ({ from, d });
const W1 = "rgba(255,255,255,0.35)", W2 = "rgba(255,255,255,0.16)";

// 1 · The 1.6%: a wedge cut from the counting-rule error disk, magnified and split in two
export const PieCut: React.FC<{ t: number }> = ({ t }) => {
  const cx = 700, cy = 470, R = 250; const ring = rp(t, 0.05, 1.0, EIO), pop = rp(t, 0.8, 0.6), mag = rp(t, 1.2, 0.9, EIO), split = rp(t, 2.2, 0.6);
  const h = (2.88 * Math.PI) / 180; const ox = pop * 60; const ax = 1090, B = 600 * mag, hb = (21 * Math.PI) / 180;
  return <Svg>
    {Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2 + 0.05; if (Math.abs(a - Math.PI * 2) < h * 2 || a < h * 2) return null; return <line key={i} x1={cx + Math.cos(a) * 40} y1={cy + Math.sin(a) * 40} x2={cx + Math.cos(a) * R * ring} y2={cy + Math.sin(a) * R * ring} stroke="#fff" strokeOpacity={0.1} />; })}
    <path d={`M${cx},${cy} ${arc(cx, cy, R, h, Math.PI * 2 - h).replace("M", "L")} Z`} fill="#fff" fillOpacity={0.07 * ring} stroke="#fff" strokeWidth={3} pathLength={1} strokeDasharray={`${ring} 1`} />
    {[0.33, 0.66].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fff" strokeOpacity={0.12 * ring} strokeDasharray="3 8" />)}
    <path d={sector(cx + ox, cy, R, -h, h)} fill={C.peach} opacity={ring} />
    <g opacity={rp(t, 0.5)}><Hero x={cx} y={cy + R + 92} s="3.8647" size={64} /><L x={cx} y={cy + R + 132} s="bits · counting rule" /></g>
    {mag > 0 && <g>
      <line x1={cx + ox + Math.cos(h) * R} y1={cy - Math.sin(h) * R} x2={ax + Math.cos(hb) * B} y2={cy - Math.sin(hb) * B} stroke={C.peach} strokeOpacity={0.4} strokeDasharray="4 8" />
      <line x1={cx + ox + Math.cos(h) * R} y1={cy + Math.sin(h) * R} x2={ax + Math.cos(hb) * B} y2={cy + Math.sin(hb) * B} stroke={C.peach} strokeOpacity={0.4} strokeDasharray="4 8" />
      <path d={sector(ax, cy, B, -hb, 0)} fill={split > 0 ? POS : C.peach} fillOpacity={lerp(0.22, 0.3, split)} stroke={split > 0 ? POS : C.peach} strokeWidth={3} />
      <path d={sector(ax, cy, B, 0, hb)} fill={C.peach} fillOpacity={lerp(0.22, 0.3, split)} stroke={C.peach} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={arc(ax, cy, B * (0.2 + i * 0.1), -hb, hb)} fill="none" stroke="#fff" strokeOpacity={0.12} />)}
      <Hero x={ax + B * 0.98} y={cy - Math.sin(hb) * B - 40} s="1.6%" size={110} c={C.peach} a="end" o={rp(t, 1.5)} />
      <g opacity={split}><Hero x={ax + B * 0.72} y={cy - B * 0.12} s="?" size={96} c={POS} /><Hero x={ax + B * 0.72} y={cy + B * 0.22} s="?" size={96} c={C.peach} /></g>
    </g>}
  </Svg>;
};

// 2 · x = sign(x)·|x| — 390 minutes as dots: histogram → direction (two blocks) → magnitude (folded about 0) → back to sign
const DAY = TICKS.slice(0, 390);
const FOLD = (() => { const X = (k: number) => 960 + Math.max(-290, Math.min(290, k)) * 1.95; const bw = 7; const base = 690;
  const hc: Record<number, number> = {}, fc: Record<number, number> = {}; let mh = 0, mf = 0; const hi: number[] = [], fi: number[] = [];
  DAY.forEach((k) => { const b = Math.round(k / bw); hc[b] = (hc[b] ?? 0) + 1; hi.push(hc[b] - 1); mh = Math.max(mh, hc[b]); const f = Math.round(Math.abs(k) / bw); fc[f] = (fc[f] ?? 0) + 1; fi.push(fc[f] - 1); mf = Math.max(mf, fc[f]); });
  const sh = Math.min(13, 300 / mh), sf = Math.min(13, 330 / mf); let nu = 0, nd = 0;
  return DAY.map((k, i) => { const up = k >= 0; const j = up ? nu++ : nd++; const bx = (up ? 1210 : 710) + ((j % 16) - 7.5) * 15, by = base - Math.floor(j / 16) * 15;
    return { up, A: [X(Math.round(k / bw) * bw), base - hi[i] * sh] as const, B: [bx, by] as const, Cc: [X(Math.round(Math.abs(k) / bw) * bw), base - fi[i] * sf] as const }; }); })();
export const SignAbs: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const [bw, bf, bm] = beats; const base = 690;
  const sOn = rp(t, bw, 0.5) * (1 - rp(t, bf, 0.4)) + rp(t, bm, 0.5), aOn = rp(t, bf, 0.5) * (1 - rp(t, bm, 0.4));
  return <Svg>
    <line x1={360} x2={1560} y1={base + 14} y2={base + 14} stroke={W1} /><line x1={960} x2={960} y1={base + 30} y2={base - 330} stroke="#fff" strokeOpacity={0.25} strokeDasharray="4 8" />
    <L x={960} y={base + 56} s="0" /><L x={1560} y={base + 56} s="ticks" a="end" o={1 - rp(t, bw)} />
    {FOLD.map((d, i) => { const e0 = rp(t, 0.05 + (i % 97) * 0.009, 0.5); const e1 = rp(t, bw + (i % 61) * 0.005, 0.6, EIO), e2 = rp(t, bf + (i % 61) * 0.004, 0.6, EIO), e3 = rp(t, bm + 0.35 + (i % 61) * 0.004, 0.6, EIO);
      let x = d.A[0], y = lerp(d.A[1] - 240, d.A[1], e0); x = lerp(x, d.B[0], e1); y = lerp(y, d.B[1], e1); x = lerp(x, d.Cc[0], e2); y = lerp(y, d.Cc[1], e2) - Math.sin(e2 * Math.PI) * (d.up ? 40 : 160); x = lerp(x, d.B[0], e3); y = lerp(y, d.B[1], e3);
      const col = aOn > 0.5 ? C.peach : d.up ? POS : NEG; return <circle key={i} cx={x} cy={y} r={5.2} fill={col} opacity={e0 * 0.92} />; })}
    <g opacity={sOn}><Hero x={710} y={base + 90} s="−" size={80} c={NEG} /><Hero x={1210} y={base + 90} s="+" size={80} c={POS} /></g>
    <g opacity={aOn}><Arrow x1={980} y1={base + 60} x2={1500} y2={base + 60} c={C.peach} w={3} /><L x={1520} y={base + 70} s="|x|" c={C.peach} a="start" size={36} /></g>
    <g opacity={rp(t, 0.3)}>
      <Hero x={740} y={240} s="x =" size={84} a="end" c="#fff" />
      <Hero x={900} y={240} s="sign(x)" size={84} c={sOn > 0.3 ? POS : "rgba(255,255,255,0.55)"} />
      <Hero x={1050} y={240} s="·" size={84} c="rgba(255,255,255,0.55)" />
      <Hero x={1160} y={240} s="|x|" size={84} c={aOn > 0.3 ? C.peach : "rgba(255,255,255,0.55)"} />
      <rect x={790} y={262} width={220 * sOn} height={5} rx={2.5} fill={POS} /><rect x={1110} y={262} width={100 * aOn} height={5} rx={2.5} fill={C.peach} />
    </g>
    <Tag x={1360} y={150} s="1 dot = 1 minute" o={rp(t, 0.6) * (1 - rp(t, bw))} size={24} />
    <Tag x={900} y={140} s="$" bg={POS} size={40} o={rp(t, bm + 0.2)} />
  </Svg>;
};

// 3 · Correlation as a scatter whose r is exact, with r = cos θ between the two vectors
const CL3 = cloud(240, 3301);
const rPath = (t: number, keys: [number, number][]) => { let r = keys[0][1]; for (let i = 1; i < keys.length; i++) r = lerp(r, keys[i][1], rp(t, keys[i - 1][0], keys[i][0] - keys[i - 1][0], EIO)); return r; };
export const CorrCloud: React.FC<{ t: number }> = ({ t }) => {
  const r = rPath(t, [[0.9, 0], [2.2, 0.8], [3.6, -0.6], [4.8, 0.35]]); const cx = 700, cy = 470, s = 118; const ax = rp(t, 0, 0.7, EIO);
  const th = Math.acos(r); const px = 1240, py = 730, VR = 300;
  return <Svg>
    <line x1={cx - 330 * ax} x2={cx + 330 * ax} y1={cy} y2={cy} stroke={W1} /><line x1={cx} x2={cx} y1={cy + 330 * ax} y2={cy - 330 * ax} stroke={W1} />
    <L x={cx + 330} y={cy + 44} s="expected" a="end" o={ax} /><L x={cx + 14} y={cy - 312} s="happened" a="start" o={ax} />
    {CL3.xs.map((x, i) => { const e = rp(t, 0.15 + i * 0.004, 0.4); return <circle key={i} cx={cx + x * s} cy={cy - yOf(x, CL3.zs[i], r) * s} r={6} fill={i === 17 ? "#fff" : C.peach} opacity={e * 0.8} />; })}
    <g opacity={rp(t, 0.9)}><line x1={cx - 2.6 * s} x2={cx + 2.6 * s} y1={cy + r * 2.6 * s} y2={cy - r * 2.6 * s} stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>
    <g opacity={rp(t, 1.0)}>
      <path d={arc(px, py, 120, 0, -th)} fill="none" stroke={C.peach} strokeWidth={3} />
      <path d={sector(px, py, 120, -th, 0)} fill={C.peach} opacity={0.12} />
      <line x1={px + Math.cos(th) * VR} y1={py - Math.sin(th) * VR} x2={px + Math.cos(th) * VR} y2={py} stroke="#fff" strokeOpacity={0.5} strokeDasharray="5 7" />
      <line x1={px} x2={px + Math.cos(th) * VR} y1={py + 12} y2={py + 12} stroke={r >= 0 ? POS : NEG} strokeWidth={10} strokeLinecap="round" />
      <Arrow x1={px} y1={py} x2={px + VR} y2={py} c="rgba(255,255,255,0.8)" w={4} /><Arrow x1={px} y1={py} x2={px + Math.cos(th) * VR} y2={py - Math.sin(th) * VR} c="#fff" w={5} />
      <L x={px + VR + 18} y={py + 10} s="expected" a="start" size={26} /><L x={px + Math.cos(th) * VR * 1.1} y={py - Math.sin(th) * VR * 1.1 - 6} s="happened" size={26} />
      <L x={px + Math.cos(-th / 2) * 155} y={py + Math.sin(-th / 2) * 155 + 10} s="θ" c={C.peach} size={34} />
      <Hero x={px + 160} y={220} s={`r = ${sgn(r)}`} size={92} c={r >= 0 ? POS : NEG} />
      <L x={px + 160} y={272} s="r = cos θ" c={C.peach} size={34} />
    </g>
  </Svg>;
};

// 4 · Protractor: r = 1 (vectors aligned, cloud a line) → r = 0 (orthogonal, cloud a disk)
const CL4 = cloud(160, 4407);
export const OneZero: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const toOne = rp(t, 0.0, 0.6, EIO), toZero = rp(t, beats[0], 1.0, EIO); const r = lerp(lerp(0.35, 1, toOne), 0, toZero); const th = Math.acos(r);
  const px = 1080, py = 720, R = 470; const cx = 440, cy = 400, s = 78;
  return <Svg>
    <path d={arc(px, py, R, -Math.PI / 2, 0)} fill="none" stroke={W1} strokeWidth={2} />
    {Array.from({ length: 19 }, (_, i) => { const a = -(i * 5 * Math.PI) / 180; const big = i % 3 === 0; return <g key={i}><line x1={px + Math.cos(a) * (R - (big ? 26 : 12))} y1={py + Math.sin(a) * (R - (big ? 26 : 12))} x2={px + Math.cos(a) * R} y2={py + Math.sin(a) * R} stroke="#fff" strokeOpacity={big ? 0.6 : 0.3} strokeWidth={2} />
      {big && <L x={px + Math.cos(a) * (R + 40)} y={py + Math.sin(a) * (R + 40) + 9} s={`${i * 5}°`} size={22} o={0.7} />}</g>; })}
    <path d={sector(px, py, 150, -th, 0)} fill={C.peach} opacity={0.16} /><path d={arc(px, py, 150, 0, -th)} fill="none" stroke={C.peach} strokeWidth={3} />
    <line x1={px + Math.cos(th) * (R - 40)} y1={py - Math.sin(th) * (R - 40)} x2={px + Math.cos(th) * (R - 40)} y2={py} stroke="#fff" strokeOpacity={0.45} strokeDasharray="5 7" />
    <line x1={px} x2={px + Math.cos(th) * (R - 40)} y1={py + 16} y2={py + 16} stroke={C.peach} strokeWidth={12} strokeLinecap="round" opacity={r > 0.01 ? 1 : 0} />
    <Arrow x1={px} y1={py} x2={px + R - 40} y2={py} c="rgba(255,255,255,0.8)" w={4} /><Arrow x1={px} y1={py} x2={px + Math.cos(th) * (R - 40)} y2={py - Math.sin(th) * (R - 40)} c="#fff" w={6} h={22} />
    <rect x={px} y={py - 22} width={22 * toZero} height={22 * toZero} fill="none" stroke="#fff" strokeOpacity={0.7} />
    <line x1={cx - 3 * s} x2={cx + 3 * s} y1={cy} y2={cy} stroke={W2} /><line x1={cx} x2={cx} y1={cy - 3 * s} y2={cy + 3 * s} stroke={W2} />
    {CL4.xs.map((x, i) => <circle key={i} cx={cx + x * s} cy={cy - yOf(x, CL4.zs[i], r) * s} r={5} fill={C.peach} opacity={0.8} />)}
    <Hero x={cx} y={cy + 3 * s + 150} s={r > 0.995 ? "1" : r < 0.005 ? "0" : r.toFixed(2)} size={150} c={r > 0.5 ? POS : "#fff"} />
    <Tag x={cx} y={cy + 3 * s + 210} s={toZero > 0.5 ? "coin flip" : "perfect"} bg={toZero > 0.5 ? "#fff" : POS} size={26} o={toZero > 0.5 ? rp(t, beats[0] + 0.6) : rp(t, 0.6) * (1 - rp(t, beats[0], 0.3))} />
    <L x={px + Math.cos(-th / 2) * 190} y={py + Math.sin(-th / 2) * 190 + 10} s="θ" c={C.peach} size={36} />
  </Svg>;
};

// 5 · Eight markets as eight correlation clouds on a ring, each appearing when it is named
const CL5 = MKTS.map((_, i) => cloud(90, 5100 + i * 13));
export const Markets8: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 960, cy = 430, RX = 610, RY = 250;
  return <Svg>
    <ellipse cx={cx} cy={cy} rx={RX} ry={RY} fill="none" stroke="#fff" strokeOpacity={0.14 * rp(t, 0, 0.8)} strokeDasharray="3 9" />
    <Hero x={cx} y={cy + 34} s="2026" size={96} o={rp(t, 0.2)} /><L x={cx} y={cy + 80} s="r · medium model" o={rp(t, 0.4)} />
    {MKTS.map((m, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const x0 = cx + Math.cos(a) * RX, y0 = cy + Math.sin(a) * RY; const e = rp(t, beats[i] - 0.1, 0.5); const r = SRC.corr[m]; const s = 28; const sp = rp(t, beats[i] + 0.1, 0.8, EIO); const sl = r;
      return <g key={m} opacity={e}>
        <circle cx={x0} cy={y0} r={96} fill="none" stroke="#fff" strokeOpacity={0.14} />
        {CL5[i].xs.map((x, j) => <circle key={j} cx={x0 + x * s * sp} cy={y0 - yOf(x, CL5[i].zs[j], r) * s * sp} r={3.6} fill={C.peach} opacity={0.8} />)}
        <line x1={x0 - 84} x2={x0 + 84} y1={y0 + sl * 84} y2={y0 - sl * 84} stroke="#fff" strokeWidth={3} />
        <Tag x={x0} y={y0 + 98} s={m} size={26} />
        <L x={x0} y={y0 + 150} s={sgn(r)} c={r > 0 ? POS : r < 0 ? NEG : "#fff"} size={30} o={rp(t, beats[i] + 0.3)} />
      </g>; })}
  </Svg>;
};

// 6 · Number line −1 … +1: all eight collapse onto 0, the axis is re-scaled 20× to read them
export const NumLine: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const zoom = rp(t, 1.0, 1.4, EIO); const dom = Math.exp(lerp(Math.log(1), Math.log(0.05), zoom)); const y0 = 640, X = (v: number) => 960 + (v / dom) * 720;
  const vals = MKTS.map((m) => SRC.corr[m]); const stack: Record<string, number> = {}; const lev = vals.map((v) => { const k = v.toFixed(2); stack[k] = (stack[k] ?? 0) + 1; return stack[k] - 1; });
  const ticks: React.ReactNode[] = []; for (let i = -100; i <= 100; i++) { const v = i / 100; const x = X(v); if (x < 200 || x > 1720) continue; const big = i % 50 === 0, mid = i % 5 === 0;
    ticks.push(<line key={i} x1={x} x2={x} y1={y0} y2={y0 + (big ? 22 : mid ? 14 : 8)} stroke="#fff" strokeOpacity={big ? 0.7 : mid ? 0.45 : 0.25} strokeWidth={big ? 2.5 : 1.5} />); }
  const lA = [-1, -0.5, 0, 0.5, 1], lB = [-0.04, -0.02, 0, 0.02, 0.04]; const lo = rp(t, 0.4, 0.6), hi = rp(t, beats[0], 0.6);
  return <Svg>
    <line x1={200} x2={1720} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />{ticks}
    {lA.map((v) => <L key={`a${v}`} x={X(v)} y={y0 + 58} s={v === 0 ? "0" : sgn(v, v % 1 ? 1 : 0)} o={1 - zoom} size={30} />)}
    {lB.map((v) => <L key={`b${v}`} x={X(v)} y={y0 + 58} s={v === 0 ? "0" : sgn(v)} o={zoom} size={30} />)}
    <g opacity={zoom}><L x={1735} y={y0 - 20} s="+1 →" a="end" c={POS} size={26} /><L x={185} y={y0 - 20} s="← −1" a="start" c={NEG} size={26} /></g>
    <rect x={X(-0.02)} y={y0 - 330} width={Math.max(0, (X(0.04) - X(-0.02)) * hi)} height={330} fill={C.peach} opacity={0.08 * zoom} />
    <g opacity={lo * zoom}><line x1={X(-0.02)} x2={X(-0.02)} y1={y0 - 330} y2={y0 + 8} stroke={NEG} strokeWidth={3} strokeDasharray="6 6" /><Hero x={X(-0.02) - 16} y={y0 - 360} s="−0.02" size={84} c={NEG} a="end" /></g>
    <g opacity={hi * zoom}><line x1={X(0.04)} x2={X(0.04)} y1={y0 - 330} y2={y0 + 8} stroke={POS} strokeWidth={3} strokeDasharray="6 6" /><Hero x={X(0.04) + 16} y={y0 - 360} s="+0.04" size={84} c={POS} a="start" /></g>
    {MKTS.map((m, i) => { const e = rp(t, 0.05 + i * 0.08, 0.5); const x = X(vals[i]); const y = y0 - 40 - lev[i] * 74 * zoom - (1 - e) * 200; return <g key={m} opacity={e}>
      <line x1={x} x2={x} y1={y} y2={y0} stroke="#fff" strokeOpacity={0.3} /><circle cx={x} cy={y} r={13} fill={vals[i] > 0 ? POS : vals[i] < 0 ? NEG : "#fff"} />
      <L x={x + 24} y={y + 10} s={m} a="start" size={28} c="#fff" o={zoom} /></g>; })}
  </Svg>;
};

// 7 · Radar: 8 spokes from −1 (centre) to +1 (rim); every market sits on the r = 0 ring, then coin-flip arrows fill the ring
export const ZeroRing: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 960, cy = 450, R = 320; const Rr = (v: number) => ((v + 1) / 2) * R; const e = rp(t, 0.05, 0.9, EIO); const flips = Math.floor(c01((t - beats[0]) / 2.2) * 96);
  const q = rng(77); const fl = Array.from({ length: 96 }, () => q() < 0.5);
  const poly = MKTS.map((m, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const rr = Rr(SRC.corr[m]) * e + 8 * (1 - e); return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(" ");
  return <Svg>
    {[-0.5, 0.5, 1].map((v) => <circle key={v} cx={cx} cy={cy} r={Rr(v)} fill="none" stroke="#fff" strokeOpacity={0.14} />)}
    {MKTS.map((m, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; return <g key={m}><line x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke="#fff" strokeOpacity={0.2} />
      <L x={cx + Math.cos(a) * (R + 52)} y={cy + Math.sin(a) * (R + 52) + 10} s={m} c="#fff" size={28} /></g>; })}
    
    <circle cx={cx} cy={cy} r={Rr(0)} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />
    <polygon points={poly} fill={C.peach} fillOpacity={0.18} stroke={C.peach} strokeWidth={4} strokeLinejoin="round" />
    {MKTS.map((m, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const rr = Rr(SRC.corr[m]) * e; return <circle key={m} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={8} fill="#fff" opacity={e} />; })}
    <Hero x={cx} y={cy + 44} s="0" size={140} c="#fff" o={rp(t, 0.5)} />
    {fl.slice(0, flips).map((up, i) => { const a = -Math.PI / 2 + (i / 96) * Math.PI * 2 + 0.03; const rr = R + 84; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (y > 900) return null; return <Arrow key={i} x1={x} y1={y + (up ? 13 : -13)} x2={x} y2={y + (up ? -13 : 13)} c={up ? POS : NEG} w={3} h={10} />; })}
  </Svg>;
};

// 8 · Law of large numbers: running hit-rate p̂ of 26 bettors with a tiny edge, log N; the ±1/(2√N) funnel closes onto ½ + ε
const LLN = (() => { const q = rng(8080); const eps = 0.015; const Ns = Array.from({ length: 61 }, (_, i) => Math.round(Math.pow(10, (i / 60) * 6))).filter((v, i, a) => i === 0 || v > a[i - 1]);
  return { eps, Ns, paths: Array.from({ length: 26 }, () => { let k = 0, n = 0; return Ns.map((N) => { const m = N - n; if (m < 40) for (let j = 0; j < m; j++) k += q() < 0.5 + eps ? 1 : 0; else k += m * (0.5 + eps) + gauss(q) * Math.sqrt(m * 0.25); n = N; return k / N; }); }) }; })();
export const LLNFunnel: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, XW = 1300, y5 = 520, S = 820; const X = (N: number) => X0 + (Math.log10(N) / 6) * XW, Y = (p: number) => y5 - (p - 0.5) * S; const draw = rp(t, 0.1, 3.0, Easing.linear) * 6;
  const env = (sg: number, mu: number) => LLN.Ns.filter((N) => Math.log10(N) <= draw).map((N) => [X(N), Y(Math.max(0.22, Math.min(0.78, mu + sg / (2 * Math.sqrt(N)))))] as const);
  const hl = rp(t, 3.3, 0.6);
  return <Svg>
    <defs><clipPath id="a8lln"><rect x={X0 - 10} y={180} width={XW + 20} height={680} /></clipPath></defs>
    <line x1={X0} x2={X0 + XW} y1={Y(0.5)} y2={Y(0.5)} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    <line x1={X0} x2={X0 + XW} y1={Y(0.5 + LLN.eps)} y2={Y(0.5 + LLN.eps)} stroke={POS} strokeOpacity={0.8} strokeWidth={2} strokeDasharray="8 8" />
    <L x={X0 - 18} y={Y(0.5) + 12} s="½" a="end" size={36} c="#fff" /><L x={X0 + XW + 16} y={Y(0.5 + LLN.eps) - 4} s="½ + ε" a="start" size={32} c={POS} />
    {[0, 2, 4, 6].map((k) => <g key={k}><line x1={X(Math.pow(10, k))} x2={X(Math.pow(10, k))} y1={Y(0.5) + 300} y2={Y(0.5) + 312} stroke="#fff" strokeOpacity={0.6} /><L x={X(Math.pow(10, k))} y={Y(0.5) + 350} s={k === 0 ? "1" : `10${["", "", "²", "", "⁴", "", "⁶"][k]}`} size={30} /></g>)}
    <L x={X0 + XW} y={Y(0.5) + 400} s="N bets" a="end" />
    <g clipPath="url(#a8lln)">
      {[1, -1].map((sg) => <path key={sg} d={smoothPath(env(sg, 0.5))} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} strokeDasharray="5 7" />)}
      {LLN.paths.map((p, i) => { const pts = LLN.Ns.map((N, j) => [X(N), Y(p[j])] as const).filter((pt, j) => Math.log10(LLN.Ns[j]) <= draw); return <path key={i} d={pts.map((q, k) => `${k ? "L" : "M"}${q[0]},${q[1]}`).join(" ")} fill="none" stroke={C.peach} strokeOpacity={0.55} strokeWidth={2.2} />; })}
    </g>
    <L x={X0 - 18} y={150} s="p̂ = wins / N" a="start" size={34} c="#fff" o={rp(t, 0.4)} />
    <g opacity={hl}><Tag x={X(1e6) - 90} y={Y(0.5 + LLN.eps) - 60} s="edge" bg={POS} size={28} /><Hero x={X(1e5)} y={Y(0.5) + 200} s="±1/2√N" size={60} c="#fff" /></g>
  </Svg>;
};

// 9 · Grinold: N bets as an n×n lattice; its side is √N; IR = IC · √N
export const GrinoldLattice: React.FC<{ t: number }> = ({ t }) => {
  const nMax = 17, sp = 30; const g = rp(t, 0.15, 3.0, Easing.bezier(0.4, 0, 0.6, 1)); const nf = 1 + g * (nMax - 1); const n = Math.floor(nf); const N = n * n; const cx = 600, cy = 470; const x0 = cx - (nMax * sp) / 2, y1 = cy + (nMax * sp) / 2;
  const q = rng(909); const col = Array.from({ length: nMax * nMax }, () => q() < 0.52);
  const dots: React.ReactNode[] = []; for (let i = 0; i < nMax; i++) for (let j = 0; j < nMax; j++) { if (i >= n || j >= n) continue; const fresh = i === n - 1 || j === n - 1; dots.push(<circle key={`${i}_${j}`} cx={x0 + i * sp + sp / 2} cy={y1 - j * sp - sp / 2} r={fresh ? 9 : 8} fill={col[i * nMax + j] ? POS : NEG} opacity={fresh ? 1 : 0.75} />); }
  const side = n * sp; const hl = rp(t, 2.2, 0.6);
  return <Svg>
    {dots}
    <line x1={x0} x2={x0 + side} y1={y1 + 30} y2={y1 + 30} stroke={hl > 0 ? C.peach : "#fff"} strokeWidth={4} /><line x1={x0} x2={x0} y1={y1 + 18} y2={y1 + 42} stroke="#fff" strokeWidth={3} /><line x1={x0 + side} x2={x0 + side} y1={y1 + 18} y2={y1 + 42} stroke="#fff" strokeWidth={3} />
    <L x={x0 + side / 2} y={y1 + 80} s={`√N = ${n}`} c={C.peach} size={34} />
    <line x1={x0 - 30} x2={x0 - 30} y1={y1} y2={y1 - side} stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
    <Hero x={1500} y={400} s={`N = ${fmt(N)}`} size={84} a="middle" o={rp(t, 0.2)} />
    <g opacity={rp(t, 0.6)}>
      <Hero x={1500} y={560} s="IR = IC · √N" size={96} c="#fff" />
      <rect x={1590} y={584} width={150 * hl} height={6} rx={3} fill={C.peach} />
    </g>
    <L x={1500} y={650} s="Grinold" o={rp(t, 1.0)} size={30} />
  </Svg>;
};

// 10 · log–log: IR = IC·√N is a family of slope-½ lines; a point climbs the IC = 0.02 line
export const LogLog: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 360, XW = 1200, Y0 = 800, YH = 600; const X = (N: number) => X0 + (Math.log10(N) / 6) * XW, Y = (ir: number) => Y0 - ((Math.log10(ir) + 2) / 4) * YH;
  const ics = [0.01, 0.02, 0.04]; const draw = rp(t, 0.2, 1.6, EIO); const run = rp(t, 1.4, 2.4, EIO); const Np = Math.pow(10, run * 6); const ir = 0.02 * Math.sqrt(Np);
  return <Svg>
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <line key={`x${k}`} x1={X(10 ** k)} x2={X(10 ** k)} y1={Y0} y2={Y0 - YH} stroke="#fff" strokeOpacity={0.08} />)}
    {[-2, -1, 0, 1, 2].map((k) => <g key={`y${k}`}><line x1={X0} x2={X0 + XW} y1={Y(10 ** k)} y2={Y(10 ** k)} stroke="#fff" strokeOpacity={0.08} /><L x={X0 - 16} y={Y(10 ** k) + 9} s={["0.01", "0.1", "1", "10", "100"][k + 2]} a="end" size={26} /></g>)}
    {[0, 2, 4, 6].map((k) => <L key={k} x={X(10 ** k)} y={Y0 + 44} s={k === 0 ? "1" : `10${["", "", "²", "", "⁴", "", "⁶"][k]}`} size={28} />)}
    <L x={X0 + XW} y={Y0 + 88} s="N" a="end" size={30} /><L x={X0 - 16} y={Y0 - YH - 24} s="IR" a="end" size={30} />
    {ics.map((ic, i) => { const N1 = Math.min(1e6, (100 / ic) ** 2); const pts = [[X(1), Y(ic)], [X(N1), Y(ic * Math.sqrt(N1))]]; const col = [LILAC, C.peach, POS][i];
      return <g key={ic}><line x1={pts[0][0]} y1={pts[0][1]} x2={lerp(pts[0][0], pts[1][0], draw)} y2={lerp(pts[0][1], pts[1][1], draw)} stroke={col} strokeWidth={4} />
        <L x={pts[1][0] + 16} y={pts[1][1] + 10} s={`IC ${ic.toFixed(2)}`} a="start" c={col} size={28} o={draw} /></g>; })}
    <g opacity={rp(t, 0.9)}><path d={`M${X(1e2)},${Y(0.02 * 10)} L${X(1e4)},${Y(0.02 * 10)} L${X(1e4)},${Y(0.02 * 100)}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeDasharray="5 6" /><L x={X(1e4) + 18} y={Y(0.02 * 30)} s="½" a="start" size={40} c="#fff" /></g>
    <g opacity={rp(t, 1.4)}><line x1={X(Np)} x2={X(Np)} y1={Y(ir)} y2={Y0} stroke="#fff" strokeOpacity={0.4} strokeDasharray="4 6" /><circle cx={X(Np)} cy={Y(ir)} r={13} fill="#fff" /><circle cx={X(Np)} cy={Y(ir)} r={13 + 20 * ((t * 1.4) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.4) % 1)} />
      </g><g opacity={rp(t, 1.4)}><Hero x={X0 + XW} y={Y0 - 90} s={`×${fmt(Math.sqrt(Np), Math.sqrt(Np) < 10 ? 1 : 0)}`} size={110} c={C.peach} a="end" /><L x={X0 + XW} y={Y0 - 40} s="√N" a="end" c={C.peach} size={32} /></g>
    <Hero x={X0 + 30} y={Y0 - YH + 20} s="IR = IC · √N" size={64} a="start" o={rp(t, 0.1)} />
  </Svg>;
};

// 11 · Tiny edge, repeated: the fair and the edged binomial distributions separate as N grows (σ ∝ 1/√N)
export const Separate: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const lg = 1 + rp(t, 0.2, beats[0], EIO) * 1.6 + rp(t, beats[0], 2.4, EIO) * 2.4; const N = Math.pow(10, lg); const eps = 0.01, pxE = 70; const cx = 960, base = 680;
  const sdPx = (0.5 / Math.sqrt(N)) / eps * pxE; const X = (d: number) => cx + d * pxE; // d in units of ε from ½
  const bell = (mu: number) => { const pts: [number, number][] = []; for (let i = -60; i <= 60; i++) { const z = i / 15; const x = X(mu) + z * sdPx; if (x < 120 || x > 1800) continue; pts.push([x, base - Math.exp(-z * z / 2) * 380]); } return pts; };
  const f = bell(0), e = bell(1);
  return <Svg>
    <line x1={140} x2={1780} y1={base} y2={base} stroke={W1} />
    <line x1={X(0)} x2={X(0)} y1={base} y2={base - 420} stroke="#fff" strokeOpacity={0.5} strokeDasharray="5 7" /><line x1={X(1)} x2={X(1)} y1={base} y2={base - 420} stroke={POS} strokeOpacity={0.7} strokeDasharray="5 7" />
    <L x={X(0) - 12} y={base + 48} s="½" a="end" size={36} c="#fff" /><L x={X(1) + 12} y={base + 48} s="½ + ε" a="start" size={32} c={POS} />
    {f.length > 1 && <path d={`${smoothPath(f)} L${f[f.length - 1][0]},${base} L${f[0][0]},${base} Z`} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={3} />}
    {e.length > 1 && <path d={`${smoothPath(e)} L${e[e.length - 1][0]},${base} L${e[0][0]},${base} Z`} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={3.5} />}
    <Hero x={960} y={170} s={`N = ${fmt(Math.round(N / Math.pow(10, Math.floor(lg) - 1)) * Math.pow(10, Math.floor(lg) - 1))}`} size={92} />
    <L x={960} y={222} s="σ ∝ 1/√N" c={C.peach} size={34} o={rp(t, 0.6)} />
    <Tag x={1560} y={160} s="Renaissance" size={28} o={rp(t, 0.3)} />
  </Svg>;
};

// 12 · The law assumes the edge survives costs: expected P&L edge·N vs (edge − c)·N
export const CostLaw: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 320, XW = 1280, y0 = 500; const X = (u: number) => X0 + u * XW; const draw = rp(t, 0.1, 1.6, EIO), fm = rp(t, 1.2, 0.6), hold = rp(t, beats[0], 0.8, EIO), cost = rp(t, beats[1], 1.2, EIO);
  const q = rng(1212); const path: [number, number][] = []; let w = 0; for (let i = 0; i <= 120; i++) { const u = i / 120; if (i) w += gauss(q) * 14; path.push([X(u), y0 - (u * 230 + w * 0.6)]); }
  const vis = path.filter((p) => p[0] <= X(draw)); const net = (u: number) => y0 - u * 230 + u * 480 * cost;
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.5} /><L x={X0 - 16} y={y0 + 10} s="0" a="end" />
    <L x={X0 + XW} y={y0 + 50} s="N" a="end" size={30} />
    <path d={`M${X(0)},${y0} ${Array.from({ length: 30 }, (_, i) => { const u = (i / 29) * draw; return `L${X(u)},${y0 - u * 230 - Math.sqrt(u) * 110}`; }).join(" ")} ${Array.from({ length: 30 }, (_, i) => { const u = ((29 - i) / 29) * draw; return `L${X(u)},${y0 - u * 230 + Math.sqrt(u) * 110}`; }).join(" ")} Z`} fill={POS} opacity={0.08} />
    <line x1={X(0)} y1={y0} x2={X(draw)} y2={y0 - draw * 230} stroke={POS} strokeWidth={4} />
    {vis.length > 1 && <path d={smoothPath(vis)} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />}
    <L x={X(1) + 16} y={y0 - 230 + 8} s="edge" a="start" c={POS} o={draw} />
    {hold > 0 && <g><path d={`M${X(0)},${y0} L${X(1)},${y0 - 230} L${X(1)},${net(1)} Z`} fill={NEG} opacity={0.12 * cost} />
      <line x1={X(0)} y1={y0} x2={X(hold)} y2={y0 + hold * 250} stroke={NEG} strokeWidth={3} strokeDasharray="8 8" opacity={1 - cost} />
      {cost > 0 && <line x1={X(0)} y1={y0} x2={X(1)} y2={net(1)} stroke={NEG} strokeWidth={5} />}
      <L x={X(1) + 16} y={net(1) + 8} s="edge − costs" a="start" c={NEG} o={cost} />
      <Arrow x1={X(0.82)} y1={y0 - 0.82 * 230 + 20} x2={X(0.82)} y2={net(0.82) - 20} c={NEG} w={4} o={cost} /></g>}
    <g opacity={fm}><Hero x={960} y={200} s="IR = IC · √N" size={84} /></g>
  </Svg>;
};
export { TEAL, GOLD, LILAC, EZ };
