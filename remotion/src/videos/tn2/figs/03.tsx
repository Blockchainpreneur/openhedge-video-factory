// TN2 · 03_letters — Rung 1: what are P and B? Every figure is geometry; numbers only from the narration (70%, 20–30%, 15-minute, 4-hour, 3 touches, 1–2 setups, 20).
// Also exports small line-art helpers (Badge, Arrow, Candle, Flow, Lock, XMark) reused by figs/04 and figs/05 (all three files are mine).
import React from "react";
import { Scene, PBox, Lb, Big, Pill, W, dr, Glow, path, count, TickRing, QMark } from "../kit";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { C, display, POS } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";

type B = Record<string, number>;
export const PEACH = C.peach;

// ───────── shared line-art helpers ─────────
export const Badge: React.FC<{ x: number; y: number; n: string; t: number; at: number; col?: string; r?: number }> = ({ x, y, n, t, at, col = GOLD, r = 46 }) => {
  const k = rp(t, at, 0.4, EZ); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${(0.7 + 0.3 * k) * slamS(t, at)})`} opacity={k}>
    <circle r={r} fill="rgba(4,9,13,0.75)" stroke={col} strokeWidth={3.4} /><circle r={r + 10 + 3 * Math.sin(t * 3)} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={1.6} strokeDasharray="4 8" />
    <text y={r * 0.36} textAnchor="middle" fill={col} fontFamily={display} fontWeight={300} fontSize={r * 1.1}>{n}</text></g>;
};
export const Arrow: React.FC<{ x0: number; y0: number; x1: number; y1: number; e?: number; c?: string; sw?: number; o?: number; head?: number; dash?: string }> = ({ x0, y0, x1, y1, e = 1, c = "#fff", sw = 4, o = 1, head = 20, dash }) => {
  const k = c01(e); if (k <= 0) return null; const x = lerp(x0, x1, k), y = lerp(y0, y1, k); const a = Math.atan2(y1 - y0, x1 - x0);
  return <g opacity={o}><line x1={x0} y1={y0} x2={x} y2={y} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={dash} />
    <path d={`M${x - head * Math.cos(a - 0.45)},${y - head * Math.sin(a - 0.45)} L${x},${y} L${x - head * Math.cos(a + 0.45)},${y - head * Math.sin(a + 0.45)}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></g>;
};
export const Candle: React.FC<{ x: number; open: number; close: number; hi: number; lo: number; col?: string; e?: number; o?: number; w?: number; dash?: boolean }> = ({ x, open, close, hi, lo, col = "#fff", e = 1, o = 1, w = 34, dash }) => {
  const k = c01(e); if (k <= 0) return null; const top = Math.min(open, close), bot = Math.max(open, close); const my = (open + close) / 2;
  const s = (v: number) => my + (v - my) * k;
  return <g opacity={o}><line x1={x} x2={x} y1={s(hi)} y2={s(lo)} stroke={col} strokeWidth={3} strokeLinecap="round" strokeDasharray={dash ? "5 5" : undefined} />
    <rect x={x - w / 2} y={s(top)} width={w} height={Math.max(3, s(bot) - s(top))} rx={4} fill={col} fillOpacity={close < open ? 0.22 : 0.06} stroke={col} strokeWidth={3} strokeDasharray={dash ? "6 5" : undefined} /></g>;
};
export const XMark: React.FC<{ x: number; y: number; s?: number; e?: number; c?: string; sw?: number }> = ({ x, y, s = 26, e = 1, c = PEACH, sw = 6 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * c01(e)})`} opacity={c01(e * 2)}><line x1={-s} y1={-s} x2={s} y2={s} stroke={c} strokeWidth={sw} strokeLinecap="round" /><line x1={s} y1={-s} x2={-s} y2={s} stroke={c} strokeWidth={sw} strokeLinecap="round" /></g>;
export const Lock: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number }> = ({ x, y, s = 1, c = "#fff", e = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s * (0.7 + 0.3 * c01(e * 1.5))})`} opacity={c01(e * 3)}><rect x={-22} y={-4} width={44} height={36} rx={7} fill="rgba(4,9,13,0.8)" stroke={c} strokeWidth={3.6} />
    <path d="M-12,-4 V-16 a12,12 0 0 1 24,0 V-4" fill="none" stroke={c} strokeWidth={3.6} /><circle cy={14} r={4.5} fill={c} /></g>;
export const posAt = (pts: readonly (readonly [number, number])[], u: number) => {
  const L: number[] = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = L[L.length - 1] * (((u % 1) + 1) % 1); let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)] as const;
};
/** dots flowing along a polyline (idle motion) */
export const Flow: React.FC<{ pts: readonly (readonly [number, number])[]; t: number; n?: number; c?: string; r?: number; sp?: number; o?: number }> = ({ pts, t, n = 6, c = "#fff", r = 4.5, sp = 0.3, o = 1 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = (t * sp + i / n) % 1; const p = posAt(pts, u); return <circle key={i} cx={p[0]} cy={p[1]} r={r} fill={c} opacity={0.85 * Math.sin(u * Math.PI)} />; })}</g>;
/** geometry of the PBox push line (matches kit.tsx) */
export const pushPts = (x: number, y: number, h: number, dir: "up" | "down", pushLen: number) => { const up = dir === "up"; return [[x - pushLen, up ? y + h + pushLen * 0.55 : y - pushLen * 0.55], [x - 8, up ? y + h : y]] as const; };
export const chop = (x: number, y: number, w: number, h: number, t: number, n = 11, ph = 0) => Array.from({ length: n }, (_, i) => [x + 20 + i * ((w - 40) / (n - 1)), (i % 2 ? y + 22 : y + h - 22) + 7 * Math.sin(t * 2 + i + ph)] as const);

// ───────── ranges: 70% gauge, 20–30% trending ─────────
export const Ranges: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 560, cy = 470, R = 200; const e = rp(t, b.seventy - 0.3, b.pct1 - b.seventy + 0.3, EIO); const v = count(t, b.seventy - 0.3, b.pct1 - b.seventy + 0.3, 70);
  const l1 = rp(t, b.twenty - 0.1, Math.max(0.2, b.thirty - b.twenty + 0.1), EIO), l2 = rp(t, b.thirty, 0.5, EZ);
  const zz = chop(1060, 660, 640, 140, t, 15);
  const tr = Array.from({ length: 26 }, (_, i) => [1080 + i * 24, 480 - i * 5.6 + 18 * Math.sin(i * 1.4 + t * 2)] as const);
  return <Scene t={t} seed={61}>
    <g transform={`translate(${cx},${cy})`}>
      <circle r={R} fill="none" stroke={W(0.16)} strokeWidth={28} />
      <circle r={R} fill="none" stroke={POS} strokeWidth={28} strokeLinecap="round" pathLength={100} strokeDasharray={`${70 * e} 100`} transform="rotate(-90)" />
      <circle r={R + 36} fill="none" stroke={LILAC} strokeWidth={14} strokeLinecap="round" pathLength={100} strokeDasharray={`${20 * l1} 100`} transform="rotate(162)" />
      <circle r={R + 36} fill="none" stroke={LILAC} strokeWidth={6} strokeOpacity={0.55} pathLength={100} strokeDasharray={`0 20 ${10 * l2} 100`} transform="rotate(162)" />
      <TickRing x={0} y={0} r={R + 76} t={t} n={100} major={10} c={W(0.55)} o={0.4} spin={5} />
      <g transform={`translate(0,40) scale(${slamS(t, b.pct1)})`}><Big x={0} y={0} s={`${Math.round(v)}%`} size={150} c={t >= b.pct1 ? "#fff" : W(0.85)} /></g>
      {Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + 0.7 * Math.PI * 2 * e + (i - 2) * 0.1 + t * 0.2; return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r={i === 2 ? 11 : 4} fill={POS} opacity={i === 2 ? 1 : 0.4} />; })}
    </g>
    {t >= b.pct1 && <Rings x={cx} y={cy} t={t} at={b.pct1} c={POS} R={330} n={3} />}
    <g opacity={rp(t, b.rng - 0.1, 0.3)}><Pill x={cx} y={150} s="ranges" size={46} bg={POS} /></g>
    <g opacity={rp(t, b.rng, 0.5)}><rect x={1060} y={660} width={640} height={140} rx={12} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={2.4} strokeDasharray="12 9" strokeDashoffset={-t * 16} /><path d={path(zz)} fill="none" stroke={W(0.7)} strokeWidth={2.6} strokeLinejoin="round" /></g>
    <g opacity={rp(t, b.twenty - 0.2, 0.4)}>
      <g transform={`translate(1380,330) scale(${slamS(t, b.thirty)})`}><Big x={0} y={0} s={t >= b.thirty ? "20–30%" : "20%"} size={120} c={LILAC} /></g>
      <path d={path(tr.slice(0, Math.max(2, Math.round(26 * rp(t, b.twenty, 1.2, EIO)))))} fill="none" stroke={LILAC} strokeWidth={3.2} strokeLinejoin="round" /></g>
    <g opacity={rp(t, b.trend, 0.3)}><Pill x={1380} y={190} s="trends" size={44} bg={LILAC} /></g>
    {t >= b.thirty && <Rings x={1380} y={300} t={t} at={b.thirty} c={LILAC} R={200} n={2} />}
  </Scene>;
};

// ───────── why: liquidity pools; big circles absorb the small dots ─────────
const WD = (() => { const R = rng(33); return Array.from({ length: 90 }, () => ({ x: 160 + R() * 1600, y: 440 + (R() - 0.5) * 60, k: Math.floor(R() * 4), ta: 0.9 + R() * 2.9, ph: R() * 6 })); })();
export const Why: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const CX = [420, 760, 1100, 1440]; const bandY = [230, 440, 650]; const fillBand = rp(t, b.rg, 0.7, EZ);
  const absorbed = [0, 0, 0, 0]; WD.forEach((d) => { if (t >= d.ta) absorbed[d.k]++; });
  return <Scene t={t} seed={62}>
    {bandY.map((y, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.12, 0.4)}><rect x={140} y={y - 56} width={1640} height={112} rx={14} fill={i === 1 ? POS : "#fff"} fillOpacity={i === 1 ? 0.05 + 0.05 * fillBand : 0.03} stroke={i === 1 && fillBand > 0 ? POS : W(0.28)} strokeWidth={2} strokeDasharray="10 9" strokeDashoffset={-t * 12} /></g>)}
    {[230, 650].map((y, j) => Array.from({ length: 16 }, (_, i) => { const u = (t * 0.05 + i / 16 + j * 0.3) % 1; return <circle key={`${j}${i}`} cx={160 + u * 1600} cy={y + 18 * Math.sin(i * 2.1 + t * 1.6)} r={3} fill="#fff" opacity={0.3} />; }))}
    {WD.map((d, i) => { const gone = t >= d.ta; if (gone) return null; const m = rp(t, d.ta - 1.1, 1.1, EIO); const bx = CX[d.k]; return <circle key={i} cx={lerp(d.x, bx, m) + 6 * Math.sin(t * 2 + d.ph)} cy={lerp(d.y, 440, m)} r={3.6} fill="#fff" opacity={0.75 * rp(t, 0.2, 0.5)} />; })}
    {CX.map((x, k) => { const r = 30 + 4 * Math.sqrt(absorbed[k]) * 2.2; const e = rp(t, b.big + k * 0.12, 0.5, EZ); return <g key={k} opacity={e}><circle cx={x} cy={440} r={r * (1 + 0.03 * Math.sin(t * 3 + k))} fill={GOLD} fillOpacity={0.16} stroke={GOLD} strokeWidth={3} /><circle cx={x} cy={440} r={r + 14} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.6} strokeDasharray="3 8" strokeDashoffset={t * 16} /></g>; })}
    <g opacity={rp(t, b.liq - 0.1, 0.3)}><Pill x={960} y={140} s="liquidity" size={48} /></g>
    <g opacity={rp(t, b.big, 0.3)}><Pill x={960} y={850} s="big players" size={36} bg={GOLD} /></g>
    {fillBand > 0 && [0, 1].map((j) => Array.from({ length: 5 }, (_, i) => { const u = (t * 0.4 + i / 5) % 1; const sy = j ? 650 : 230; return <circle key={`${j}${i}`} cx={lerp(300 + i * 260, 960, u * 0.0 + 0)} cy={lerp(sy, 440, u)} r={4} fill={POS} opacity={0.7 * Math.sin(u * Math.PI) * fillBand} />; }))}
    {fillBand > 0 && <g opacity={fillBand}><Pill x={1560} y={300} s="a range" size={38} bg={POS} /></g>}
  </Scene>;
};

// ───────── push: the pool dries, price pushes to the next pool, a new box forms ─────────
export const PushNext: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dry = rp(t, b.dries, 1.1, EIO); const mv = rp(t, b.pushes, 0.9, EIO); const nb = rp(t, b.pool, 0.5, EZ);
  const dots = Array.from({ length: 38 }, (_, i) => { const R = rng(70 + i); return [220 + R() * 520, 710 + R() * 70, R()] as const; });
  const up = pushPts(1120, 300, 220, "up", 560);
  return <Scene t={t} seed={63}>
    <rect x={180} y={680} width={620} height={130} rx={14} fill="#fff" fillOpacity={0.03 * (1 - dry)} stroke={W(0.3 * (1 - 0.7 * dry))} strokeWidth={2} strokeDasharray="10 9" strokeDashoffset={-t * 10} />
    {dots.map((d, i) => <circle key={i} cx={d[0] + 8 * Math.sin(t * 2 + i)} cy={d[1] - dry * d[2] * 60} r={3.6} fill="#fff" opacity={0.7 * (1 - c01(dry * 1.5 - d[2] * 0.5))} />)}
    <g opacity={rp(t, b.dries, 0.3)}><Pill x={330} y={880} s="pool dries up" size={36} /></g>
    <rect x={1070} y={270} width={660} height={290} rx={14} fill="none" stroke={W(0.28)} strokeWidth={2} strokeDasharray="4 10" opacity={nb} />
    <g opacity={nb}><Pill x={1400} y={210} s="next pool" size={38} bg={GOLD} /></g>
    <PBox t={t} x={1120} y={300} w={560} h={220} dir="up" at={b.rf - 0.6} pushLen={560} />
    {mv > 0 && <circle cx={lerp(up[0][0], up[1][0], mv)} cy={lerp(up[0][1], up[1][1], mv)} r={11} fill="#fff" opacity={1 - c01((t - b.rf) * 2)} />}
    <Flow pts={up} t={t} n={5} c={POS} o={rp(t, b.pushes, 0.4)} />
    {t >= b.rf && <Rings x={1400} y={410} t={t} at={b.rf} c={POS} R={260} n={3} />}
    <g opacity={rp(t, b.rf, 0.3)}><Pill x={1400} y={650} s="new range" size={42} bg={POS} /></g>
  </Scene>;
};

// ───────── p / b: a strong push, then a range ─────────
export const Letter: React.FC<{ t: number; b: B; dir: "up" | "down" }> = ({ t, b, dir }) => {
  const up = dir === "up"; const x = 1060, y = up ? 330 : 470, w = 640, h = 230, pl = 440; const pp = pushPts(x, y, h, dir, pl); const col = up ? "#fff" : PEACH;
  return <Scene t={t} seed={up ? 64 : 65}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir={dir} at={0.15} pushLen={pl} letterAt={b.letter} col={POS} />
    <Flow pts={pp} t={t} n={6} c={col} o={rp(t, 0.5, 0.4)} />
    <g opacity={rp(t, b.push - 0.1, 0.3)}><Pill x={x + w * 0.3} y={up ? y + h + 130 : y - 100} s={up ? "strong push up" : "strong push down"} size={34} bg={col} /></g>
    <g opacity={rp(t, b.rng - 0.1, 0.3)}><Pill x={x + w / 2} y={up ? y - 50 : y + h + 70} s="range" size={38} bg={POS} /></g>
    {t >= b.letter && <Rings x={x - pl * 0.55} y={up ? y + h + pl * 0.1 - 50 : y - pl * 0.1 - 50} t={t} at={b.letter} c={col} R={240} n={3} />}
    {!up && <g opacity={0.45}><text x={1700} y={170} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={110} fill="#fff">P</text></g>}
    {up && <g opacity={rp(t, b.letter, 0.4)}><Pill x={1700} y={160} s="P" size={44} /></g>}
  </Scene>;
};

// ───────── job: from one fair value to the next ─────────
export const Job: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = [[220, 560, 560, 190], [1100, 260, 560, 190]]; const curve = [[790, 650], [900, 640], [1020, 420], [1100, 360]] as const;
  const mv = rp(t, b.moving, 1.1, EIO); const stk = rp(t, b.pred, 0.4, EIO);
  const flow = Array.from({ length: 24 }, (_, i) => { const u = i / 23; const x = lerp(790, 1100, u), y = lerp(650, 360, EIO(u)); return [x, y] as const; });
  return <Scene t={t} seed={66}>
    {bx.map((r, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.5, 0.5)}><rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={12} fill={POS} fillOpacity={0.07} stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
      <path d={path(chop(r[0], r[1], r[2], r[3], t, 9, i))} fill="none" stroke={W(0.65)} strokeWidth={2.4} strokeLinejoin="round" /></g>)}
    <path d={path(flow)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${mv} 1`} />
    <Arrow x0={flow[0][0]} y0={flow[0][1]} x1={flow[23][0]} y1={flow[23][1]} e={mv} c="#fff" sw={4} />
    <Flow pts={flow} t={t} n={7} c={POS} r={5} sp={0.45} o={mv} />
    <g opacity={rp(t, b.pred - 0.1, 0.3) * (1 - 0.6 * stk)}><text x={1480} y={800} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150} fill={C.peach} opacity={0.7}>?</text></g>
    <Strike x0={1400} y0={870} x1={1560} y1={690} e={stk} c={PEACH} sw={7} />
    <g opacity={rp(t, b.pred, 0.3)}><Pill x={1480} y={880} s="not predicting" size={34} bg={PEACH} /></g>
    <g opacity={rp(t, b.fv, 0.3)}><Pill x={760} y={160} s="fair value → fair value" size={44} /></g>
    {t >= b.moving && <Rings x={1100} y={360} t={t} at={b.moving + 0.8} c={POS} R={200} n={2} />}
  </Scene>;
};

// ───────── tf: 15-minute dial ─────────
export const Dial15: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, b.fif - 0.3, 0.8, EIO); const R = 230; const a = (v: number) => (v / 60) * Math.PI * 2 - Math.PI / 2;
  const sx = Math.cos(a(0)) * R, sy = Math.sin(a(0)) * R, ex = Math.cos(a(15 * e)) * R, ey = Math.sin(a(15 * e)) * R;
  return <Scene t={t} seed={67}>
    <g transform="translate(700,470)">
      <circle r={R} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2.6} />
      <TickRing x={0} y={0} r={R + 28} t={t} n={60} major={5} c={W(0.6)} o={0.55} spin={0} />
      <path d={`M0,0 L${sx},${sy} A${R},${R} 0 0 1 ${ex},${ey} Z`} fill={POS} fillOpacity={0.28} stroke={POS} strokeWidth={3} />
      <line x1={0} y1={0} x2={Math.cos(a(15 * e)) * (R - 10)} y2={Math.sin(a(15 * e)) * (R - 10)} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <circle r={10} fill="#fff" />
      {Array.from({ length: 5 }, (_, i) => { const u = (t * 0.5 + i / 5) % 1; return <circle key={i} cx={Math.cos(a(u * 60)) * (R + 62)} cy={Math.sin(a(u * 60)) * (R + 62)} r={4} fill={POS} opacity={0.6} />; })}
    </g>
    {t >= b.fif + 0.6 && <Rings x={700} y={470} t={t} at={b.fif + 0.6} c={POS} R={300} n={3} />}
    <g transform={`translate(1360,470) scale(${slamS(t, b.fif)})`} opacity={rp(t, b.fif - 0.1, 0.3)}><Pill x={0} y={0} s="15-minute" size={84} bg={POS} /></g>
    <g opacity={rp(t, b.fif + 0.5, 0.4)}><Lb x={1360} y={590} s="decides here" size={36} c={W(0.8)} /></g>
  </Scene>;
};

// ───────── tf4: 4-hour frame with the 15-minute frame nested ─────────
const CAND = (() => { const R = rng(41); let p = 520; return Array.from({ length: 22 }, (_, i) => { const o = p; p += (R() - 0.46) * 50 - 3; return { o, c: p, h: Math.min(o, p) - R() * 24, l: Math.max(o, p) + R() * 24, x: 330 + i * 56 }; }); })();
export const Frame4h: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.1, 0.8, EZ); const nest = rp(t, b.picture - 0.5, 0.6, EZ); const k = Math.round(22 * rp(t, 0.15, 1.6, EIO));
  return <Scene t={t} seed={68}>
    <g opacity={e}><rect x={250} y={250} width={1300} height={470} rx={20} fill={TEAL} fillOpacity={0.05} stroke={TEAL} strokeWidth={3} strokeDasharray="14 9" strokeDashoffset={-t * 12} /></g>
    {CAND.slice(0, k).map((c, i) => <Candle key={i} x={c.x + 20} open={c.o + 40} close={c.c + 40} hi={c.h + 40} lo={c.l + 40} col={W(0.75)} w={26} />)}
    <g opacity={nest}><rect x={CAND[15].x - 36} y={300} width={190} height={380} rx={14} fill={POS} fillOpacity={0.1} stroke={POS} strokeWidth={3.4} strokeDasharray="8 6" strokeDashoffset={-t * 18} /></g>
    {t >= b.picture - 0.5 && <Rings x={CAND[15].x + 60} y={490} t={t} at={b.picture - 0.5} c={POS} R={160} n={2} />}
    <g opacity={e}><Pill x={900} y={190} s="4-hour" size={76} bg={TEAL} /></g>
    <g opacity={nest}><Pill x={CAND[15].x + 60} y={780} s="15-min" size={36} bg={POS} /></g>
    <g opacity={rp(t, b.picture, 0.4)}><Lb x={900} y={850} s="the big picture" size={38} c={W(0.85)} /></g>
    <g transform="translate(1700,470)" opacity={0.55}><circle r={70} fill="none" stroke={POS} strokeWidth={2.4} /><path d="M0,0 L0,-70 A70,70 0 0 1 70,0 Z" fill={POS} fillOpacity={0.3} /><line x1={0} y1={0} x2={Math.cos(t * 1.2 - 1.57) * 60} y2={Math.sin(t * 1.2 - 1.57) * 60} stroke="#fff" strokeWidth={3} /></g>
  </Scene>;
};

// ───────── three: three touches validate the range ─────────
export const Three: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 700, y = 330, w = 760, h = 280; const v = rp(t, b.three + 0.15, 0.5, EZ);
  return <Scene t={t} seed={69}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0} pushLen={400} touches={[b.t1, b.t2, b.three]} fill={1 + v} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={POS} strokeWidth={5} opacity={v} />
    <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={16} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={2} opacity={v} />
    <g transform={`translate(1650,470) scale(${slamS(t, b.three)})`} opacity={rp(t, b.three - 0.1, 0.2)}><Big x={0} y={0} s="3" size={170} c={GOLD} /></g>
    <g opacity={rp(t, b.touches, 0.3)}><Pill x={1650} y={640} s="3 touches" size={42} bg={GOLD} /></g>
    {t >= b.three && <Rings x={x + 0.88 * w} y={y + h} t={t} at={b.three} c={GOLD} R={200} n={2} />}
    <g opacity={v}><Pill x={x + w / 2} y={y - 60} s="valid range" size={36} bg={POS} /></g>
    {[0.12, 0.5, 0.88].map((u, i) => <circle key={i} cx={x + u * w} cy={(i % 2 === 0) ? y + h : y} r={4} fill={GOLD} opacity={0.5 * (0.5 + 0.5 * Math.sin(t * 3 + i))} />)}
  </Scene>;
};

// ───────── wait: the price leaves; he waits; misses the move ─────────
export const Wait: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 520, y = 420, w = 520, h = 200; const lv = rp(t, b.miss - 0.4, 1.4, EIO); const fade = rp(t, b.miss + 0.8, 0.9);
  const gh = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [x + w - 20 + u * 760, y + 20 - 340 * u * u - 40 * u + 10 * Math.sin(u * 14)] as const; });
  const k = Math.max(2, Math.round(30 * lv));
  return <Scene t={t} seed={70}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0} pushLen={340} />
    <path d={path(gh.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 10" strokeLinecap="round" opacity={0.85 * (1 - fade)} strokeDashoffset={-t * 20} />
    <circle cx={gh[k - 1][0]} cy={gh[k - 1][1]} r={9} fill="#fff" opacity={lv * (1 - fade)} />
    <g opacity={rp(t, b.waits - 0.1, 0.3)}><Pill x={x + w / 2} y={y + h + 130} s="he waits" size={50} /></g>
    <g transform={`translate(${x + w / 2},${y + h + 250})`} opacity={rp(t, b.waits, 0.4)}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={Math.cos(a) * 36} cy={Math.sin(a) * 36} r={4} fill={i <= Math.floor(((t * 1.6) % 12)) ? POS : W(0.25)} />; })}</g>
    <g opacity={rp(t, b.miss, 0.3)}><Pill x={1450} y={250} s="misses the move" size={38} bg={PEACH} /></g>
    {fade > 0 && <XMark x={1500} y={460} s={34} e={fade} />}
    <g opacity={rp(t, b.fine, 0.3)}><Pill x={1450} y={760} s="fine with that" size={40} bg={POS} /></g>
    {t >= b.fine && <g transform="translate(1450,690)"><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </Scene>;
};

// ───────── day: a candle strip fills half a day, then a full day ─────────
const DC = (() => { const R = rng(88); let p = 520; return Array.from({ length: 48 }, () => { const o = p; p += (R() - 0.5) * 46 + (p > 560 ? -8 : p < 470 ? 8 : 0); return { o, c: p, h: Math.min(o, p) - R() * 18, l: Math.max(o, p) + R() * 18 }; }); })();
export const Day: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const k1 = Math.round(24 * rp(t, 0.1, Math.max(0.3, b.half - 0.1), EIO)); const k2 = k1 + Math.round(24 * rp(t, b.full - 0.1, Math.max(0.3, b.form - b.full + 0.3), EIO));
  const X = (i: number) => 220 + i * 33;
  return <Scene t={t} seed={71}>
    <rect x={190} y={290} width={1560} height={470} rx={20} fill="#fff" fillOpacity={0.03} stroke={W(0.35)} strokeWidth={2.4} />
    <line x1={190 + 780} x2={190 + 780} y1={290} y2={760} stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 8" opacity={rp(t, b.half - 0.3, 0.3)} />
    {DC.slice(0, Math.min(48, k2)).map((c, i) => <Candle key={i} x={X(i)} open={c.o} close={c.c} hi={c.h} lo={c.l} col={i < 24 ? W(0.8) : POS} w={20} />)}
    <rect x={X(10)} y={420} width={X(40) - X(10)} height={210} rx={10} fill="none" stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} opacity={rp(t, b.form - 0.4, 0.6)} />
    <g opacity={rp(t, b.half - 0.1, 0.3)}><Pill x={600} y={200} s="half a day" size={46} /></g>
    <g opacity={rp(t, b.full - 0.1, 0.3)}><Pill x={1300} y={200} s="a full day" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, b.gp, 0.3)}><Pill x={960} y={850} s="a good P" size={40} bg={POS} /></g>
    {t >= b.half && <Rings x={X(24)} y={500} t={t} at={b.half} c={W(0.8)} R={200} n={2} />}{t >= b.full && <Rings x={X(47)} y={500} t={t} at={b.full} c={GOLD} R={200} n={2} />}
  </Scene>;
};

// ───────── few: 1–2 setups, not twenty ─────────
export const Few: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e1 = rp(t, b.one, 0.4, EZ), e2 = rp(t, b.two, 0.4, EZ), n20 = rp(t, b.not, 0.5), x20 = rp(t, b.twenty, 0.6, EIO);
  return <Scene t={t} seed={72}>
    {[0, 1].map((i) => { const e = i ? e2 : e1; return <g key={i} transform={`translate(${380 + i * 200},400) scale(${(0.7 + 0.3 * e) * slamS(t, i ? b.two : b.one)})`} opacity={e}><circle r={64} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={4} /><circle r={36} fill={POS} /><circle r={80 + 5 * Math.sin(t * 3 + i)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} /></g>; })}
    {t >= b.one && t < b.one + 0.8 && <Rings x={380} y={400} t={t} at={b.one} c={POS} R={160} n={2} />}{t >= b.two && t < b.two + 0.8 && <Rings x={580} y={400} t={t} at={b.two} c={POS} R={160} n={2} />}
    <g opacity={rp(t, b.one - 0.1, 0.3)}><Pill x={480} y={230} s="1–2 setups / day" size={44} bg={POS} /></g>
    <g opacity={n20}>{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={1000 + (i % 5) * 150} cy={300 + Math.floor(i / 5) * 130} r={34 + 2 * Math.sin(t * 2 + i)} fill="#fff" fillOpacity={0.05} stroke={W(0.35)} strokeWidth={2.4} strokeDasharray="6 6" />)}</g>
    {Array.from({ length: 20 }, (_, i) => { const kk = c01(x20 * 24 - i * 1.0); return kk > 0 ? <g key={i}><line x1={1000 + (i % 5) * 150 - 30} y1={300 + Math.floor(i / 5) * 130 - 30} x2={1000 + (i % 5) * 150 - 30 + 60 * kk} y2={300 + Math.floor(i / 5) * 130 - 30 + 60 * kk} stroke={PEACH} strokeWidth={4} strokeLinecap="round" opacity={0.85} /></g> : null; })}
    <g opacity={n20}><Pill x={1300} y={880} s="not twenty" size={42} bg={PEACH} /></g>
  </Scene>;
};

// ───────── hook: the box, the price leaves it, "?" ─────────
export const BoxHook: React.FC<{ t: number; b: B; leaves?: number }> = ({ t, b }) => {
  const x = 520, y = 400, w = 560, h = 220; const lv = rp(t, b.leaves, 1.0, EIO); const gh = Array.from({ length: 20 }, (_, i) => { const u = i / 19; return [x + w - 10 + u * 300, y + 30 - 230 * u + 12 * Math.sin(u * 9)] as const; });
  const k = Math.max(2, Math.round(20 * lv));
  return <Scene t={t} seed={73}>
    <PBox t={t} x={x} y={y} w={w} h={h} dir="up" at={0} pushLen={340} touches={[0.4, 0.8, 1.2]} />
    <path d={path(gh.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeDasharray="10 8" strokeDashoffset={-t * 22} />
    <circle cx={gh[k - 1][0]} cy={gh[k - 1][1]} r={10} fill="#fff" />
    <Arrow x0={x + w - 6} y0={y + 40} x1={x + w + 220} y1={y - 120} e={lv} c={PEACH} sw={4} dash="10 8" />
    <g opacity={rp(t, b.box, 0.3)}><Pill x={x + w / 2} y={y + h + 110} s="his box" size={42} /></g>
    <g transform="translate(1500,450)" opacity={rp(t, b.q, 0.3)}><QMark t={t} at={b.q} x={0} y={0} size={300} fs={false} /></g>
  </Scene>;
};
void LILAC; void dr; void Glow;
