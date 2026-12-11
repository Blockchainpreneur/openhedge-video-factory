// Geometric / mathematical visual hooks for the main card (1250 × 548). One strong figure every ~3–4 s.
// Each hook gets t = seconds since its start, and optional beat offsets (seconds, local).
import React from "react";
import { Easing, interpolate } from "remotion";
import { C, display, POS, NEG } from "../../style/tokens";
import { smoothPath } from "../../scenes/common";

export const HW = 1250, HH = 548;
export const CX = HW / 2, CY = HH / 2;
export const EZ = Easing.bezier(0.22, 1, 0.36, 1), EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const rp = (t: number, t0: number, d = 0.5, ez = EZ) => interpolate(t, [t0, t0 + d], [0, 1], { ...cl, easing: ez });
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
export const fmt = (v: number, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const LILAC = "#C9B8F0", TEAL = "#7FD1D9", GOLD = "#E9C77B";
export const TXT = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? C.text2} fontFamily={display} fontSize={p.size ?? 19} fontWeight={p.w ?? 400} textAnchor={p.a ?? "middle"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Tag = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => { const sz = p.size ?? 18; const w = p.s.length * sz * 0.56 + sz * 1.5;
  return <g opacity={p.o ?? 1} transform={`translate(${p.x - w / 2},${p.y - sz * 0.85})`}><rect width={w} height={sz * 1.7} rx={sz * 0.85} fill={p.bg ?? "#fff"} /><text x={w / 2} y={sz * 1.18} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={500} fontSize={sz} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text></g>; };
type H = { t: number; beats?: number[]; ticks: number[]; wordOf: (k: number) => number };

// 1 · Quantizer staircase: every candle's move falls onto a 64-step staircase (ticks → word)
export const Quantizer: React.FC<H> = ({ t, ticks, wordOf }) => {
  const AX = 620, AY = 470, AW = 540, AH = 400; const X = (k: number) => AX + ((k + 300) / 600) * AW, Y = (w: number) => AY - (w / 63) * AH;
  const stair: string[] = []; let prev = -1; for (let k = -300; k <= 300; k += 2) { const w = wordOf(k); if (prev < 0) stair.push(`M${X(k)},${Y(w)}`); else if (w !== prev) stair.push(`L${X(k)},${Y(prev)} L${X(k)},${Y(w)}`); prev = w; } stair.push(`L${X(300)},${Y(prev)}`);
  const draw = rp(t, 0.1, 1.3, EIO);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <line x1={AX} x2={AX + AW} y1={AY} y2={AY} stroke="rgba(255,255,255,0.35)" /><line x1={X(0)} x2={X(0)} y1={AY} y2={AY - AH} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 7" />
    <line x1={AX} x2={AX} y1={AY} y2={AY - AH} stroke="rgba(255,255,255,0.35)" />
    {[-300, -150, 0, 150, 300].map((k) => <TXT key={k} x={X(k)} y={AY + 28} s={`${k > 0 ? "+" : ""}${k}`} />)}
    {[0, 16, 32, 48, 63].map((w) => <TXT key={w} x={AX - 14} y={Y(w) + 6} s={`w${w}`} a="end" />)}
    <TXT x={AX + AW} y={AY + 56} s="ticks moved" a="end" /><TXT x={AX + 8} y={AY - AH - 14} s="word" a="start" />
    <path d={stair.join(" ")} fill="none" stroke={C.peach} strokeWidth={3.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
    {ticks.slice(0, 8).map((k, i) => { const cx = 90 + i * 58, base = 250; const e = rp(t, 0.15 + i * 0.26, 0.3); const fly = rp(t, 0.45 + i * 0.26, 0.55, EIO); const up = k >= 0; const h = Math.min(170, Math.abs(k) * 0.62 + 8);
      const tx = X(Math.max(-300, Math.min(300, k))), ty = Y(wordOf(k)); const sx = cx, sy = up ? base - h : base + h; const mx = (sx + tx) / 2, my = Math.min(sy, ty) - 110;
      const bx = (1 - fly) * (1 - fly) * sx + 2 * (1 - fly) * fly * mx + fly * fly * tx, by = (1 - fly) * (1 - fly) * sy + 2 * (1 - fly) * fly * my + fly * fly * ty;
      return <g key={i} opacity={e}>
        <line x1={cx} x2={cx} y1={(up ? base - h : base) - 16} y2={(up ? base : base + h) + 16} stroke={up ? POS : NEG} strokeWidth={2.5} />
        <rect x={cx - 17} y={up ? base - h * e : base} width={34} height={Math.max(3, h * e)} rx={6} fill={up ? POS : NEG} />
        <TXT x={cx} y={up ? base + 30 : base - 16} s={`${up ? "+" : "−"}${Math.abs(k)}`} c={up ? POS : NEG} size={17} />
        {fly > 0 && <path d={`M${sx},${sy} Q${mx},${my} ${tx},${ty}`} fill="none" stroke="#fff" strokeOpacity={0.22 * (1 - rp(t, 1.2 + i * 0.26, 0.6))} strokeDasharray="3 6" />}
        {fly > 0 && <circle cx={bx} cy={by} r={lerp(6, 9, fly)} fill="#fff" />}
        {fly >= 1 && <circle cx={tx} cy={ty} r={9 + 16 * c01((t - 1.0 - i * 0.26) * 2)} fill="none" stroke="#fff" opacity={1 - c01((t - 1.0 - i * 0.26) * 2)} />}
      </g>; })}
    <line x1={60} x2={530} y1={250} y2={250} stroke="rgba(255,255,255,0.2)" /><TXT x={60} y={452} s="NQ · 09:30 – 09:38" a="start" o={rp(t, 0.2)} />
    <Tag x={AX + 150} y={70} s="64 steps" bg={C.peach} o={rp(t, 1.3)} />
  </svg>;
};

// 2 · Sunflower (phyllotaxis) of words: golden angle 137.5°, area ∝ count
export const Phyllo: React.FC<H> = ({ t, ticks }) => {
  const n = Math.floor(2400 * rp(t, 0, 2.3, EIO)); const rot = t * 0.22; const sc = 4.55;
  const pts: React.ReactNode[] = [];
  for (let i = 1; i <= n; i++) { const a = i * 2.39996323 + rot, rr = sc * Math.sqrt(i); const k = ticks[i % ticks.length]; const fresh = c01((n - i) / 60);
    pts.push(<circle key={i} cx={CX - 150 + Math.cos(a) * rr} cy={CY + Math.sin(a) * rr} r={1.6 + Math.min(3.4, Math.abs(k) / 60) + (1 - fresh) * 3} fill={k >= 0 ? POS : NEG} opacity={0.35 + 0.6 * fresh} />); }
  const R = (m: number) => sc * Math.sqrt(2400 * m / 6.43);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {[1, 3, 6.43].map((m, i) => <g key={m} opacity={c01(n / (2400 * m / 6.43) - 0.9) * 0.9}><circle cx={CX - 150} cy={CY} r={R(m)} fill="none" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 8" />
      <TXT x={CX - 150 + R(m) * 0.72} y={CY - R(m) * 0.72 - 6} s={`${m === 6.43 ? "6.4" : m}M`} c="#fff" a="start" /></g>)}
    {pts}
    <g opacity={rp(t, 0.5)}>
      <path d={`M${CX + 250},${CY - 70} L${CX + 330},${CY - 70} M${CX + 250},${CY - 70} L${CX + 250 + 80 * Math.cos(2.39996)},${CY - 70 - 80 * Math.sin(2.39996)}`} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M${CX + 290},${CY - 70} A40 40 0 0 0 ${CX + 250 + 40 * Math.cos(2.39996)},${CY - 70 - 40 * Math.sin(2.39996)}`} fill="none" stroke={C.peach} strokeWidth={3} />
      <text x={CX + 246} y={CY - 214} fill="#fff" fontFamily={display} fontWeight={300} fontSize={76} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(Math.round(6432660 * rp(t, 0, 2.3, EIO)))}</text>
      <TXT x={CX + 262} y={CY - 150} s="137.5°" c={C.peach} size={30} a="start" /><TXT x={CX + 250} y={CY - 16} s="golden angle" a="start" />
      <TXT x={CX + 250} y={CY + 60} s="r = c·√n" c="#fff" size={34} a="start" /><TXT x={CX + 250} y={CY + 92} s="one dot = one word" a="start" />
      <circle cx={CX + 258} cy={CY + 130} r={7} fill={POS} /><TXT x={CX + 276} y={CY + 136} s="up" a="start" /><circle cx={CX + 338} cy={CY + 130} r={7} fill={NEG} /><TXT x={CX + 356} y={CY + 136} s="down" a="start" />
    </g>
  </svg>;
};

// 3 · Causal attention matrix: lower triangle, each row = what one minute may look at
export const AttnMatrix: React.FC<H> = ({ t, ticks, wordOf }) => {
  const n = 18, cs = 25, X0 = 100, Y0 = 44; const row = Math.min(n - 1, Math.floor(rp(t, 0.2, 2.3, Easing.linear) * n)); const q = rng(88);
  const W: number[][] = Array.from({ length: n }, (_, i) => { const raw = Array.from({ length: n }, (_, j) => (j <= i ? Math.exp(-(i - j) * 0.35) * (0.4 + q()) + (j % 5 === 0 ? 0.35 : 0) : 0)); const s = raw.reduce((a, b) => a + b, 0); return raw.map((v) => v / s); });
  const TX0 = 640, TY = 400, tg = 30;
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {W.map((r, i) => r.map((v, j) => { const live = i <= row; const masked = j > i; const pulse = i === row ? 1 : 0.55;
      return <rect key={`${i}-${j}`} x={X0 + j * cs} y={Y0 + i * cs} width={cs - 3} height={cs - 3} rx={5} fill={masked ? "rgba(255,255,255,0.035)" : C.peach} opacity={masked ? 1 : live ? Math.min(1, 0.12 + v * 3.2) * pulse : 0.06} stroke={i === row && !masked ? "#fff" : "none"} strokeOpacity={0.5} />; }))}
    <path d={`M${X0 + cs},${Y0 - 4} L${X0 + n * cs},${Y0 - 4} L${X0 + n * cs},${Y0 + (n - 1) * cs - 2} Z`} fill="none" stroke={NEG} strokeOpacity={0.5 * rp(t, 0.4)} strokeDasharray="5 7" />
    <Tag x={X0 + n * cs - 96} y={Y0 + 70} s="future · masked" bg={NEG} o={rp(t, 0.6)} />
    <TXT x={X0} y={Y0 + n * cs + 28} s="looks back at →" a="start" /><TXT x={X0 - 14} y={Y0 + row * cs + 16} s={`t${row + 1}`} a="end" c="#fff" />
    {/* live row unrolled as arcs over the token strip */}
    {Array.from({ length: n }, (_, j) => { const k = ticks[j]; const on = j <= row; return <g key={j} opacity={on ? 1 : 0.25}>
      <rect x={TX0 + j * tg} y={TY} width={tg - 5} height={tg - 5} rx={7} fill={j === row ? "#fff" : "rgba(255,255,255,0.1)"} stroke="rgba(255,255,255,0.3)" />
      <rect x={TX0 + j * tg + 9} y={k >= 0 ? TY + 12 - Math.min(10, Math.abs(k) / 20) : TY + 12} width={7} height={Math.max(2, Math.min(10, Math.abs(k) / 20))} fill={j === row ? "#0A0A0A" : k >= 0 ? POS : NEG} /></g>; })}
    {W[row].map((v, j) => j < row ? <path key={j} d={`M${TX0 + row * tg + 12},${TY - 4} Q${TX0 + ((row + j) / 2) * tg + 12},${TY - 30 - (row - j) * 15} ${TX0 + j * tg + 12},${TY - 4}`} fill="none" stroke={C.peach} strokeWidth={1 + v * 26} opacity={Math.min(0.95, 0.2 + v * 4)} strokeLinecap="round" /> : null)}
    <TXT x={TX0} y={TY + 62} s={`minute ${row + 1} reads ${row} earlier minutes`} a="start" c="#fff" size={22} />
    <TXT x={TX0} y={96} s="softmax( Q·Kᵀ / √d )" a="start" c="#fff" size={34} o={rp(t, 0.3)} /><TXT x={TX0} y={128} s="attention weights · each row sums to 1" a="start" o={rp(t, 0.5)} />
    {void wordOf}
  </svg>;
};

// 4 · Radial network growing 190×: rings of neurons, area ∝ parameters
export const RadialNet: React.FC<H> = ({ t }) => {
  const g = rp(t, 0.15, 2.3, EIO); const sizes: [string, number][] = [["134K", 133952], ["861K", 860992], ["4.9M", 4874304], ["25.5M", 25490496]];
  const R = (p: number) => Math.sqrt(p / 25490496) * 236; const cx = CX - 170; const cur = lerp(R(133952), R(25490496), g);
  const rings = [0.2, 0.4, 0.6, 0.8, 1].map((f) => f * cur); const q = rng(404);
  const nodes: { x: number; y: number; r: number }[][] = rings.map((rr, ri) => { const cnt = Math.max(3, Math.round(rr / 5.2) + ri * 2); return Array.from({ length: cnt }, (_, i) => { const a = (i / cnt) * Math.PI * 2 + ri * 0.4 + t * 0.12 * (ri % 2 ? 1 : -1); return { x: cx + Math.cos(a) * rr, y: CY + Math.sin(a) * rr, r: 2.2 + Math.min(2.6, rr / 90) }; }); });
  const edges: React.ReactNode[] = [];
  for (let ri = 0; ri < nodes.length - 1; ri++) nodes[ri].forEach((a, i) => { for (let m = 0; m < 2; m++) { const b = nodes[ri + 1][Math.floor(q() * nodes[ri + 1].length)]; const ph = (t * 1.6 + ri * 0.25 + i * 0.13) % 1;
    edges.push(<g key={`${ri}-${i}-${m}`}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={m ? POS : NEG} strokeOpacity={0.16} strokeWidth={1} />{(i + m) % 5 === 0 && <circle cx={lerp(a.x, b.x, ph)} cy={lerp(a.y, b.y, ph)} r={2.4} fill="#fff" opacity={0.9} />}</g>); } });
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {sizes.map(([s, p], i) => <g key={s} opacity={c01((cur - R(p)) / 14 + 1) * 0.95}><circle cx={cx} cy={CY} r={R(p)} fill="none" stroke={i === 3 ? GOLD : "rgba(255,255,255,0.4)"} strokeWidth={i === 3 ? 2.5 : 1.5} strokeDasharray="4 8" />
      <line x1={cx + R(p) * 0.707} y1={CY - R(p) * 0.707} x2={cx + 300} y2={CY - 190 + i * 118} stroke="rgba(255,255,255,0.25)" />
      <TXT x={cx + 312} y={CY - 184 + i * 118} s={s} c={i === 3 ? GOLD : "#fff"} size={34} a="start" /><TXT x={cx + 312} y={CY - 156 + i * 118} s={["< 2 min", "9 min", "24 min", "61 min"][i]} a="start" /></g>)}
    {edges}{nodes.flat().map((nd, i) => <circle key={i} cx={nd.x} cy={nd.y} r={nd.r} fill={C.peach} />)}
    <g opacity={rp(t, 1.9)}><TXT x={cx + 500} y={CY - 30} s="×190" c={GOLD} size={96} a="start" w={300} /><TXT x={cx + 506} y={CY + 10} s="area ∝ parameters" a="start" /></g>
  </svg>;
};

// 5 · Ring timeline: 6.83 years on a circle, the last arc locked, then opened once
export const RingTimeline: React.FC<H> = ({ t, beats = [2.0] }) => {
  const R = 196, cx = CX - 160; const tot = 6.83; const ang = (y: number) => ((y - 2026.42) / tot) * Math.PI * 2; const draw = rp(t, 0.1, 1.2, EIO) * tot + 2020;
  const arc = (a: number, b: number, rr: number) => { const e = Math.min(b, draw); if (e <= a) return ""; const a0 = ang(a) + 0.02, a1 = ang(e) - 0.02; return `M${cx + Math.cos(a0) * rr},${CY + Math.sin(a0) * rr} A${rr} ${rr} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * rr},${CY + Math.sin(a1) * rr}`; };
  const open = rp(t, beats[0], 0.45); const lockIn = rp(t, 0.9, 0.4); const mid = ang(2026.42);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <circle cx={cx} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={34} />
    {[2020, 2021, 2022, 2023, 2024].map((y) => <path key={y} d={arc(y, y + 1, R)} fill="none" stroke={TEAL} strokeWidth={34} strokeLinecap="butt" opacity={0.85} />)}
    <path d={arc(2025, 2026, R)} fill="none" stroke={LILAC} strokeWidth={34} /><path d={arc(2026, 2026.83, R)} fill="none" stroke={C.peach} strokeWidth={34 + 10 * open} />
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => { const a = ang(y + (y === 2026 ? 0.42 : 0.5)); return <TXT key={y} x={cx + Math.cos(a) * (R + 46)} y={CY + Math.sin(a) * (R + 46) + 7} s={String(y)} c="#fff" size={22} o={c01(draw - y)} />; })}
    {Array.from({ length: 60 }, (_, i) => { const a = ang(2020 + (i / 60) * tot); return <line key={i} x1={cx + Math.cos(a) * (R - 26)} y1={CY + Math.sin(a) * (R - 26)} x2={cx + Math.cos(a) * (R - 32 - (i % 5 === 0 ? 8 : 0))} y2={CY + Math.sin(a) * (R - 32 - (i % 5 === 0 ? 8 : 0))} stroke="rgba(255,255,255,0.3)" />; })}
    {/* lock in the centre */}
    <g transform={`translate(${cx},${CY + 4}) scale(1.5)`} opacity={lockIn}>
      <path d={`M -22 0 L -22 ${-26 - open * 16} A 22 22 0 0 1 22 ${-26 - open * 16} L 22 ${-open * 22}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      <rect x={-34} y={-2} width={68} height={52} rx={12} fill="#fff" /><circle cy={20} r={6} fill="#0A1418" /><rect x={-2.5} y={20} width={5} height={14} rx={2.5} fill="#0A1418" /></g>
    <line x1={cx} y1={CY} x2={cx + Math.cos(mid) * (R - 20)} y2={CY + Math.sin(mid) * (R - 20)} stroke={C.peach} strokeDasharray="4 7" opacity={lockIn * 0.8} />
    {/* trades bursting from the opened arc */}
    {Array.from({ length: 26 }, (_, i) => { const q = rng(60 + i); const a = ang(2026 + q() * 0.83); const d = R + 30 + q() * 86 * rp(t, beats[0] + i * 0.02, 0.7); const up = q() > 0.5; const x = cx + Math.cos(a) * d, y = CY + Math.sin(a) * d; const e = rp(t, beats[0] + i * 0.02, 0.3);
      return <path key={i} d={up ? `M${x - 8},${y + 7} L${x},${y - 8} L${x + 8},${y + 7} Z` : `M${x - 8},${y - 7} L${x},${y + 8} L${x + 8},${y - 7} Z`} fill={up ? POS : NEG} opacity={e} />; })}
    <g opacity={rp(t, 0.5)}>{[["Learn", "2020 – 2024", TEAL], ["Choose", "2025", LILAC], ["Test", "2026 · opened once", C.peach]].map(([a, b, col], i) => <g key={a}><rect x={CX + 250} y={150 + i * 92} width={18} height={56} rx={6} fill={col} /><TXT x={CX + 286} y={176 + i * 92} s={a} c="#fff" size={30} a="start" /><TXT x={CX + 286} y={204 + i * 92} s={b} a="start" /></g>)}</g>
  </svg>;
};

// 6 · Chord diagram: the next slot attends to every earlier minute
export const Chord: React.FC<H> = ({ t, ticks, wordOf }) => {
  const n = 24, R = 208, cx = CX - 150; const rot = t * 0.1; const P = (i: number, rr = R) => { const a = -Math.PI / 2 + ((i + 1) / (n + 1)) * Math.PI * 2 + rot; return [cx + Math.cos(a) * rr, CY + Math.sin(a) * rr] as const; };
  const slot = [cx + Math.cos(-Math.PI / 2 + rot) * R, CY + Math.sin(-Math.PI / 2 + rot) * R];
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <circle cx={cx} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.14)" />
    {Array.from({ length: n }, (_, i) => { const [x, y] = P(i); const w = 0.15 + 0.85 * Math.pow(Math.abs(Math.sin(i * 1.7 + t * 1.5)), 2) * (i > n - 9 ? 1 : 0.5); const e = rp(t, 0.1 + i * 0.03, 0.4);
      return <path key={i} d={`M${slot[0]},${slot[1]} Q${cx},${CY} ${x},${y}`} fill="none" stroke={C.peach} strokeWidth={0.8 + w * 6} opacity={e * (0.15 + w * 0.7)} strokeLinecap="round" />; })}
    {Array.from({ length: 14 }, (_, i) => { const a = P((i * 5) % n), b = P((i * 5 + 7 + i) % n); return <path key={`s${i}`} d={`M${a[0]},${a[1]} Q${cx},${CY} ${b[0]},${b[1]}`} fill="none" stroke="#fff" strokeOpacity={0.07} />; })}
    {Array.from({ length: n }, (_, i) => { const [x, y] = P(i); const [lx, ly] = P(i, R + 34); const k = ticks[i % 8 === i ? i : i + 20]; const e = rp(t, 0.05 + i * 0.03, 0.3);
      return <g key={i} opacity={e}><circle cx={x} cy={y} r={9} fill={k >= 0 ? POS : NEG} /><TXT x={lx} y={ly + 6} s={`w${wordOf(k)}`} size={16} c="#fff" /></g>; })}
    <circle cx={slot[0]} cy={slot[1]} r={17 + 3 * Math.sin(t * 7)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="5 5" /><TXT x={slot[0]} y={slot[1] + 8} s="?" c="#fff" size={22} />
    <g opacity={rp(t, 0.6)}><TXT x={CX + 210} y={CY - 70} s="P( next | past )" c="#fff" size={40} a="start" /><TXT x={CX + 210} y={CY - 34} s="one job: weigh every earlier minute" a="start" />
      <rect x={CX + 210} y={CY + 6} width={260} height={8} rx={4} fill="rgba(255,255,255,0.15)" /><rect x={CX + 210} y={CY + 6} width={260 * (0.5 + 0.5 * Math.sin(t * 2))} height={8} rx={4} fill={C.peach} /><TXT x={CX + 210} y={CY + 44} s="attention weight" a="start" /></g>
  </svg>;
};

// 7 · Softmax roulette: 64 probabilities around a wheel, the needle samples the next word
export const Roulette: React.FC<H> = ({ t, beats = [1.6] }) => {
  const cx = CX - 190, r0 = 104; const p = (j: number) => 0.75 * Math.exp(-Math.pow((j - 33) / 5.5, 2)) + 0.28 * Math.exp(-Math.pow((j - 58) / 3, 2)) + 0.2 * Math.exp(-Math.pow((j - 6) / 4, 2)) + 0.03;
  const grow = rp(t, 0.05, 0.8); const picks = [33, 58, 31, 6]; const spins = t < beats[0] ? 0 : Math.min(picks.length - 1, Math.floor((t - beats[0]) / 0.62) + 1);
  const target = (j: number) => -Math.PI / 2 + (j / 64) * Math.PI * 2; const st = t < beats[0] ? c01(t / beats[0]) : c01(((t - beats[0]) % 0.62) / 0.42);
  const from = spins === 0 ? -Math.PI / 2 - 9 : target(picks[spins - 1]); const to = target(picks[spins]) + (spins === 0 ? 0 : Math.PI * 2); const na = lerp(from, to, 1 - Math.pow(1 - st, 3)); const landed = st >= 1;
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <circle cx={cx} cy={CY} r={r0} fill="rgba(4,9,13,0.5)" stroke="rgba(255,255,255,0.25)" />
    {Array.from({ length: 64 }, (_, j) => { const a = target(j); const len = p(j) * 185 * grow * (1 + 0.12 * Math.sin(t * 5 + j)); const hit = landed && j === picks[spins];
      return <line key={j} x1={cx + Math.cos(a) * (r0 + 6)} y1={CY + Math.sin(a) * (r0 + 6)} x2={cx + Math.cos(a) * (r0 + 8 + len + (hit ? 16 : 0))} y2={CY + Math.sin(a) * (r0 + 8 + len + (hit ? 16 : 0))} stroke={hit ? "#fff" : j > 34 ? POS : j < 30 ? NEG : "rgba(255,255,255,0.75)"} strokeWidth={hit ? 9 : 6.5} strokeLinecap="round" />; })}
    {[0, 16, 32, 48].map((j) => { const a = target(j); return <TXT key={j} x={cx + Math.cos(a) * (r0 - 24)} y={CY + Math.sin(a) * (r0 - 24) + 6} s={`w${j}`} size={16} />; })}
    <line x1={cx} y1={CY} x2={cx + Math.cos(na) * (r0 + 170)} y2={CY + Math.sin(na) * (r0 + 170)} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><circle cx={cx} cy={CY} r={9} fill="#fff" />
    <TXT x={cx} y={CY + 44} s="Σ p = 1" c="#fff" size={22} />
    <g opacity={rp(t, 0.4)}><TXT x={CX + 180} y={120} s="softmax → 64 probabilities" c="#fff" size={30} a="start" /><TXT x={CX + 180} y={152} s="spin once per minute" a="start" /></g>
    {picks.slice(0, spins + (landed ? 1 : 0)).map((j, i) => { const e = rp(t, (i === 0 ? beats[0] : beats[0] + (i - 1) * 0.62 + 0.42), 0.3); return <g key={i} opacity={e} transform={`translate(${CX + 180 + i * 96},${230 + (1 - e) * 20})`}>
      <rect width={84} height={84} rx={20} fill="rgba(4,9,13,0.6)" stroke={i === spins && landed ? "#fff" : "rgba(255,255,255,0.3)"} strokeWidth={1.5} /><TXT x={42} y={50} s={`w${j}`} c="#fff" size={28} /></g>; })}
    <TXT x={CX + 180} y={350} s="sampled sequence" a="start" o={rp(t, beats[0])} />
  </svg>;
};

// 8–10 · Binomial lattice → Pascal probabilities → σ√t cone with a bell at the end
export const Lattice: React.FC<H> = ({ t, beats = [2.3, 5.2], ticks }) => {
  const X0 = 70, dx = 30, dy = 15, nReal = 19, nAll = 33; const yMid = CY + 6;
  const signs = ticks.slice(300, 300 + nReal).map((k) => (k >= 0 ? 1 : -1)); const walk = [0]; signs.forEach((s) => walk.push(walk[walk.length - 1] + s));
  const head = rp(t, 0.15, 1.9, Easing.linear) * nReal; const hi = Math.floor(head); const hx = X0 + head * dx; const hy = yMid - lerp(walk[Math.min(nReal, hi)], walk[Math.min(nReal, hi + 1)], head - hi) * dy;
  const fan = rp(t, beats[0], 2.4, EIO) * (nAll - nReal); const cone = rp(t, beats[1], 0.9, EIO);
  const logC = (n: number, k: number) => { let s = 0; for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i); return s; };
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i <= nAll; i++) for (let j = -i; j <= i; j += 2) { const x = X0 + i * dx, y = yMid - j * dy; if (y < 16 || y > HH - 16) continue;
    let o = 0.1, rad = 2, col = "#fff"; if (i > nReal) { const m = i - nReal, off = j - walk[nReal]; if (Math.abs(off) <= m && (m + off) % 2 === 0 && m <= fan) { const pr = Math.exp(logC(m, (m + off) / 2) - m * Math.LN2); o = Math.min(1, 0.18 + pr * 3.4); rad = 2 + Math.sqrt(pr) * 13; col = off > 0 ? POS : off < 0 ? NEG : "#fff"; } }
    nodes.push(<circle key={`${i}_${j}`} cx={x} cy={y} r={rad} fill={col} opacity={i <= head + 0.5 || i > nReal ? o : 0.05} />); }
  const path = walk.slice(0, hi + 1).map((w, i) => [X0 + i * dx, yMid - w * dy] as const); if (hi < nReal) path.push([hx, hy]);
  const ex = X0 + nReal * dx, ey = yMid - walk[nReal] * dy; const env = (sg: number) => Array.from({ length: 18 }, (_, i) => { const m = (i / 17) * (nAll - nReal); return [ex + m * dx * cone, ey - sg * Math.sqrt(m) * dy * 1.0] as const; });
  const bx = X0 + nAll * dx + 26;
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {nodes}
    <path d={path.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={hx} cy={hy} r={8} fill="#fff" /><circle cx={hx} cy={hy} r={8 + 16 * ((t * 1.3) % 1)} fill="none" stroke="#fff" opacity={0.7 * (1 - ((t * 1.3) % 1))} />
    <line x1={ex} x2={ex} y1={24} y2={HH - 24} stroke="#fff" strokeOpacity={0.35 * rp(t, beats[0] - 0.2)} strokeDasharray="5 8" />
    <Tag x={X0 + 96} y={46} s="up or down · each minute" o={rp(t, 0.3)} /><Tag x={ex + 110} y={46} s="every possible future" bg={C.peach} o={rp(t, beats[0])} />
    {cone > 0 && <g opacity={cone}>{[1, 2].map((sg) => <g key={sg}><path d={smoothPath(env(sg))} fill="none" stroke={C.peach} strokeWidth={sg === 1 ? 3 : 1.6} strokeDasharray={sg === 1 ? undefined : "5 7"} /><path d={smoothPath(env(-sg))} fill="none" stroke={C.peach} strokeWidth={sg === 1 ? 3 : 1.6} strokeDasharray={sg === 1 ? undefined : "5 7"} /></g>)}
      <TXT x={ex + (nAll - nReal) * dx * 0.62} y={ey - Math.sqrt((nAll - nReal) * 0.62) * dy - 14} s="σ√t" c={C.peach} size={30} />
      {Array.from({ length: 21 }, (_, i) => { const z = (i - 10) / 3.2; const w = Math.exp(-z * z / 2) * 150 * cone; return <rect key={i} x={bx} y={ey - (i - 10) * dy * 1.18 - 6} width={w} height={11} rx={5} fill={i > 10 ? NEG : i < 10 ? POS : "#fff"} opacity={0.85} />; })}
      <TXT x={bx + 96} y={ey + 6} s="?" c="#0A0A0A" size={30} w={500} /></g>}
  </svg>;
};

// 11–12 · 17,096 trades filled as a square spiral, then sorted around the 50% line + 8 market rings
export const SpiralGrid: React.FC<H & { mkts: string[] }> = ({ t, beats = [3.1], mkts }) => {
  const n = 64, cs = 7.2, X0 = 86, Y0 = 44; const total = n * n; const fill = rp(t, 0.05, 2.5, EIO); const sort = rp(t, beats[0], 1.1, EIO);
  const order = React.useMemo(() => { const o: [number, number][] = []; let x = n / 2 - 1, y = n / 2 - 1, dxx = 1, dyy = 0, seg = 1, k = 0, turns = 0; while (o.length < total) { if (x >= 0 && x < n && y >= 0 && y < n) o.push([x, y]); x += dxx; y += dyy; k++; if (k === seg) { k = 0; const tmp = dxx; dxx = -dyy; dyy = tmp; turns++; if (turns % 2 === 0) seg++; } } return o; }, []);
  const wins = React.useMemo(() => { const q = rng(1709); return order.map(() => q() < 0.488); }, [order]);
  const rank = React.useMemo(() => { let w = 0, l = 0; const nW = wins.filter(Boolean).length; return wins.map((v) => (v ? w++ : nW + l++)); }, [wins]);
  const shown = Math.floor(total * fill); const cells: React.ReactNode[] = [];
  for (let i = 0; i < shown; i++) { const [gx, gy] = order[i]; const rk = rank[i]; const sx = Math.floor(rk / n), sy = n - 1 - (rk % n); const x = X0 + lerp(gx, sx, sort) * cs, y = Y0 + lerp(gy, sy, sort) * cs;
    cells.push(<rect key={i} x={x} y={y} width={cs - 1.4} height={cs - 1.4} rx={1.4} fill={sort > 0.15 || i < shown - 90 ? (wins[i] ? POS : NEG) : "#fff"} opacity={0.9} />); }
  const half = X0 + (n / 2) * cs;
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {cells}
    <g opacity={sort}><line x1={half} x2={half} y1={Y0 - 16} y2={Y0 + n * cs + 16} stroke="#fff" strokeWidth={2.5} strokeDasharray="7 6" /><TXT x={half} y={Y0 - 22} s="50%" c="#fff" size={22} />
      <TXT x={X0 + 4} y={Y0 + n * cs + 30} s="won" c={POS} a="start" size={22} /><TXT x={X0 + n * cs - 4} y={Y0 + n * cs + 30} s="lost" c={NEG} a="end" size={22} /></g>
    <TXT x={X0 + n * cs / 2} y={Y0 + n * cs + 30} s="1 cell ≈ 4 trades" o={1 - sort} />
    <text x={660} y={520} fill="#fff" fontFamily={display} fontWeight={300} fontSize={84} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(Math.round(17096 * fill))}</text><TXT x={916} y={518} s="trades · 2026" a="start" size={24} />
    {mkts.map((m, i) => { const cx = 700 + (i % 4) * 136, cy = 96 + Math.floor(i / 4) * 170, R = 46; const e = rp(t, 0.3 + i * 0.1, 0.4); const a = rp(t, beats[0] + 0.2 + i * 0.1, 0.8, EIO) * 0.486; const end = -Math.PI / 2 + a * Math.PI * 2;
      return <g key={m} opacity={e}><circle cx={cx} cy={cy} r={R} fill="none" stroke={NEG} strokeOpacity={0.55} strokeWidth={12} />
        {a > 0.002 && <path d={`M${cx},${cy - R} A${R} ${R} 0 ${a > 0.5 ? 1 : 0} 1 ${cx + Math.cos(end) * R},${cy + Math.sin(end) * R}`} fill="none" stroke={POS} strokeWidth={12} strokeLinecap="round" />}
        <line x1={cx} x2={cx} y1={cy + R - 12} y2={cy + R + 12} stroke="#fff" strokeWidth={3} /><TXT x={cx} y={cy + 8} s={m} c="#fff" size={24} w={500} /><TXT x={cx} y={cy + R + 38} s="< 50%" c={NEG} size={19} o={rp(t, beats[0] + 0.8 + i * 0.1, 0.3)} /></g>; })}
  </svg>;
};

// 13 · Before costs: the P&L never leaves the ±σ√n band of pure luck
export const NoiseCone: React.FC<H & { gross: number[] }> = ({ t, gross }) => {
  const X0 = 110, W = 1040, yz = 250, sc = 0.046; const n = gross.length - 1; const draw = rp(t, 0.2, 2.6, EIO); const band = rp(t, 0.05, 0.9, EIO);
  const env = (s: number) => Array.from({ length: 40 }, (_, i) => [X0 + (i / 39) * W * band, yz - s * Math.sqrt(i / 39) * 104] as const);
  const up2 = env(2), dn2 = env(-2); const pts = gross.map((v, i) => [X0 + (i / n) * W, yz - v * sc] as const); const hi = Math.floor(draw * n);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <path d={`${smoothPath(up2)} L${dn2[39][0]},${dn2[39][1]} ${[...dn2].reverse().map((p) => `L${p[0]},${p[1]}`).join(" ")} Z`} fill={C.peach} opacity={0.08} />
    {[1, 2].map((s) => <g key={s}><path d={smoothPath(env(s))} fill="none" stroke={C.peach} strokeWidth={s === 1 ? 2.5 : 1.5} strokeDasharray={s === 2 ? "5 7" : undefined} /><path d={smoothPath(env(-s))} fill="none" stroke={C.peach} strokeWidth={s === 1 ? 2.5 : 1.5} strokeDasharray={s === 2 ? "5 7" : undefined} /></g>)}
    <line x1={X0} x2={X0 + W} y1={yz} y2={yz} stroke="rgba(255,255,255,0.4)" /><TXT x={X0 - 14} y={yz + 6} s="$0" a="end" />
    <TXT x={X0 + W * 0.66} y={yz - Math.sqrt(0.66) * 104 - 12} s="±σ√n · pure luck" c={C.peach} size={24} o={band} />
    <clipPath id="ncC"><rect x={X0} y={0} width={W * draw} height={HH} /></clipPath>
    <path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3} clipPath="url(#ncC)" />
    <circle cx={pts[hi][0]} cy={pts[hi][1]} r={8} fill="#fff" />
    <Tag x={pts[n][0] - 70} y={pts[n][1] + 44} s="−$979" o={rp(t, 2.8)} size={24} />
    {["Jan 2026", "Apr 2026", "Jul 2026", "Oct 2026"].map((s, i) => <TXT key={s} x={X0 + [0, 0.31, 0.62, 0.93][i] * W} y={HH - 30} s={s} a="start" />)}
  </svg>;
};

// 14 · Galton board: coin flips stack into a bell, the model sits in the middle
export const Galton: React.FC<H> = ({ t, beats = [1.4] }) => {
  const rows = 9, px = 44, py = 34, cx = CX - 150, top = 44; const nb = 120; const bins = new Array(rows + 1).fill(0); const balls: React.ReactNode[] = [];
  for (let b = 0; b < nb; b++) { const q = rng(900 + b * 7); const start = b * 0.02; const lt = (t - start) * 7.5; if (lt < 0) continue; let x = 0; const steps: number[] = []; for (let i = 0; i < rows; i++) { x += q() > 0.5 ? 1 : -1; steps.push(x); }
    const bin = (x + rows) / 2; if (lt >= rows) { bins[bin]++; continue; } const i = Math.floor(lt), fr = lt - i; const x0 = i === 0 ? 0 : steps[i - 1], x1 = steps[i];
    balls.push(<circle key={b} cx={cx + lerp(x0, x1, fr) * (px / 2)} cy={top + (i + fr) * py - Math.sin(fr * Math.PI) * 9} r={6} fill="#fff" />); }
  const baseY = top + rows * py + 150;
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {Array.from({ length: rows }, (_, i) => Array.from({ length: i + 1 }, (_, j) => <circle key={`${i}-${j}`} cx={cx + (j - i / 2) * px} cy={top + i * py + py * 0.5} r={4} fill="rgba(255,255,255,0.35)" />))}
    {balls}
    {bins.map((c, i) => <g key={i}><rect x={cx + (i - rows / 2) * px - 17} y={baseY - c * 4.6} width={34} height={c * 4.6} rx={6} fill={i * 2 === rows || i * 2 === rows + 1 || i * 2 === rows - 1 ? C.peach : "rgba(255,255,255,0.55)"} /></g>)}
    <line x1={cx - (rows / 2 + 0.6) * px} x2={cx + (rows / 2 + 0.6) * px} y1={baseY} y2={baseY} stroke="rgba(255,255,255,0.4)" />
    <path d={smoothPath(Array.from({ length: 31 }, (_, i) => { const z = (i - 15) / 5; return [cx + z * px * 1.55, baseY - Math.exp(-z * z / 2) * 138 * c01(t / 3)] as const; }))} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="5 6" />
    <g opacity={rp(t, 0.4)}><TXT x={CX + 170} y={150} s="p = ½" c="#fff" size={60} a="start" w={300} /><TXT x={CX + 174} y={186} s="a fair coin, 17,096 times" a="start" /></g>
    <g opacity={rp(t, beats[0])}><line x1={cx - 2} x2={cx - 2} y1={baseY - 170} y2={baseY + 14} stroke={NEG} strokeWidth={3} /><Tag x={cx - 2} y={baseY + 34} s="the model" bg={NEG} />
      <TXT x={CX + 170} y={290} s="−$0.06" c={NEG} size={60} a="start" w={300} /><TXT x={CX + 174} y={326} s="per trade · dead centre" a="start" /></g>
  </svg>;
};

// 15 · Costs: a straight line with a slope triangle of −$3.05 per trade
export const Slope: React.FC<H & { net: number[]; gross: number[] }> = ({ t, net, gross, beats = [1.5] }) => {
  const X0 = 120, W = 1010, y0 = 46, sc = (HH - 130) / 56000; const n = net.length - 1; const draw = rp(t, 0.1, 3.4, EIO); const hi = Math.floor(draw * n);
  const P = (a: number[]) => a.map((v, i) => [X0 + (i / n) * W, y0 - v * sc] as const); const np = P(net), gp = P(gross);
  const i0 = Math.floor(n * 0.36), i1 = Math.floor(n * 0.58); const tri = rp(t, beats[0] + 0.6, 0.6);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    {[0, -20000, -40000].map((v) => <g key={v}><line x1={X0} x2={X0 + W} y1={y0 - v * sc} y2={y0 - v * sc} stroke={v === 0 ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)"} strokeDasharray={v === 0 ? undefined : "2 10"} /><TXT x={X0 - 14} y={y0 - v * sc + 6} s={v === 0 ? "$0" : `−$${-v / 1000}k`} a="end" /></g>)}
    {["Jan 2026", "Apr 2026", "Jul 2026", "Oct 2026"].map((s, i) => <TXT key={s} x={X0 + [0, 0.31, 0.62, 0.93][i] * W} y={HH - 26} s={s} a="start" />)}
    <path d={smoothPath(gp)} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={2.2} />
    <clipPath id="slC"><rect x={X0} y={0} width={W * draw} height={HH} /></clipPath>
    <path d={`${smoothPath(np)} L${X0 + W},${y0} L${X0},${y0} Z`} fill={NEG} opacity={0.16} clipPath="url(#slC)" />
    <path d={smoothPath(np)} fill="none" stroke={NEG} strokeWidth={4.5} strokeLinecap="round" clipPath="url(#slC)" />
    <circle cx={np[hi][0]} cy={np[hi][1]} r={22} fill={NEG} opacity={0.22} /><circle cx={np[hi][0]} cy={np[hi][1]} r={8} fill="#fff" />
    <Tag x={np[hi][0] - 96} y={np[hi][1] + 6} s={`−$${fmt(Math.round(-net[hi]))}`} bg={NEG} size={20} />
    <g opacity={tri * c01(draw * 2.4 - 0.9)}><path d={`M${np[i0][0]},${np[i0][1]} L${np[i1][0]},${np[i0][1]} L${np[i1][0]},${np[i1][1]}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" />
      <TXT x={(np[i0][0] + np[i1][0]) / 2} y={np[i0][1] - 12} s="1 trade" c="#fff" size={22} /><TXT x={np[i1][0] + 14} y={(np[i0][1] + np[i1][1]) / 2 + 8} s="−$3.05" c={NEG} size={34} a="start" /></g>
    <Tag x={X0 + W - 110} y={y0 + 40} s="before costs −$979" o={0.95} />
    <TXT x={X0 + 40} y={HH - 150} s="costs" a="start" size={24} /><text x={X0 + 36} y={HH - 78} fill={NEG} fontFamily={display} fontWeight={300} fontSize={84} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>−${fmt(Math.round(52143 * draw))}</text>
  </svg>;
};

// 16 · Lever: a 6-cent edge against a $3.05 cost
export const Lever: React.FC<H> = ({ t, beats = [2.1] }) => {
  const fx = CX - 60, fy = 400, L = 400; const drop = rp(t, 0.5, 0.7, Easing.bounce); const need = rp(t, beats[0], 0.7, EIO); const ang = lerp(0, 17, drop) * (1 - need) * (Math.PI / 180);
  const R = (x: number, y: number) => [fx + x * Math.cos(ang) - y * Math.sin(ang), fy - 34 + x * Math.sin(ang) + y * Math.cos(ang)] as const; const a = R(-L, 0), b = R(L, 0);
  const cs = 150, es = Math.sqrt(0.06 / 3.05) * cs; const cb = R(L - cs / 2 - 20, -6), eb = R(-L + 60, -6);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <path d={`M${fx - 46},${fy + 46} L${fx},${fy - 30} L${fx + 46},${fy + 46} Z`} fill="rgba(255,255,255,0.85)" /><line x1={fx - 320} x2={fx + 320} y1={fy + 46} y2={fy + 46} stroke="rgba(255,255,255,0.3)" />
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <g transform={`translate(${cb[0]},${cb[1]}) rotate(${(ang * 180) / Math.PI})`} opacity={rp(t, 0.3, 0.3)}><rect x={-cs / 2} y={-cs - (1 - drop) * 120} width={cs} height={cs} rx={18} fill={NEG} /><TXT x={0} y={-cs / 2 + 4 - (1 - drop) * 120} s="$3.05" c="#0A0A0A" size={40} w={500} /><TXT x={0} y={-cs / 2 + 34 - (1 - drop) * 120} s="cost" c="#0A0A0A" /></g>
    <g transform={`translate(${eb[0]},${eb[1]}) rotate(${(ang * 180) / Math.PI})`} opacity={rp(t, 0.1, 0.3)}><rect x={-es / 2} y={-es} width={es} height={es} rx={4} fill="#fff" />
      <rect x={-cs / 2} y={-cs} width={cs} height={cs} rx={18} fill={POS} fillOpacity={0.14 * need} stroke={POS} strokeWidth={3} strokeDasharray="9 7" opacity={need} /><TXT x={0} y={-cs / 2 + 12} s="+$3.05" c={POS} size={36} o={need} /></g>
    <line x1={eb[0]} y1={eb[1] - es - 8} x2={eb[0] - 40} y2={eb[1] - 120} stroke="rgba(255,255,255,0.4)" opacity={(1 - need) * rp(t, 0.3)} /><TXT x={eb[0] - 46} y={eb[1] - 132} s="−$0.06 edge" c="#fff" size={26} o={(1 - need) * rp(t, 0.3)} />
    <TXT x={fx} y={90} s="per trade" size={22} /><TXT x={fx} y={140} s={need > 0.5 ? "edge needed to break even" : "50 × heavier than the edge"} c="#fff" size={34} />
  </svg>;
};

// 17 · Total: the bar that is almost all cost
export const Total: React.FC<H> = ({ t }) => {
  const X0 = 110, W = 1030, y = 330, h = 84; const g = rp(t, 0.15, 0.7, EIO); const gw = Math.max(5, (979 / 53122) * W);
  return <svg width={HW} height={HH} style={{ overflow: "visible" }}>
    <TXT x={X0} y={110} s="Net result · 2026 · 17,096 trades" a="start" size={24} o={rp(t, 0.1)} />
    <text x={X0 - 6} y={250} fill={NEG} fontFamily={display} fontWeight={300} fontSize={lerp(120, 168, g)} letterSpacing="-0.045em" opacity={g} style={{ fontVariantNumeric: "tabular-nums" }}>−$53,122</text>
    <rect x={X0} y={y} width={gw} height={h} rx={4} fill="#fff" opacity={g} /><rect x={X0 + gw + 6} y={y} width={(W - gw - 6) * rp(t, 0.5, 1.1, EIO)} height={h} rx={14} fill={NEG} />
    <line x1={X0 + gw / 2} y1={y + h + 6} x2={X0 + 60} y2={y + h + 50} stroke="rgba(255,255,255,0.5)" opacity={rp(t, 0.9)} /><TXT x={X0} y={y + h + 80} s="model  −$979" c="#fff" size={26} a="start" o={rp(t, 0.9)} />
    <TXT x={X0 + W} y={y + h + 80} s="costs  −$52,143" c={NEG} size={26} a="end" o={rp(t, 1.3)} /><TXT x={X0 + W / 2} y={y + h / 2 + 12} s="98%" c="#0A0A0A" size={40} w={500} o={rp(t, 1.5)} />
  </svg>;
};
