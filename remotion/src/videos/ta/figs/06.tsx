// TA v1 · 06_wilder — J. Welles Wilder's 1978 book (RSI, Parabolic SAR, ADX); PSAR 189,437 → a perfect 0.00%; ADX −0.15%;
// Heikin-Ashi > 500,000 → 0; stochastic 155,901 → −0.02%; 9 chart patterns, 2 beat random; nobody holds a golden cross 2 weeks.
import React from "react";
import { POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, CrossRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { fmtN, pct, slam, SlamNum } from "./04";

// ── wilder · open book, 1978, three children (RSI, Parabolic SAR, ADX) ───────────────────────────────────────
const KID_Y = [250, 470, 690];
const KidGlyph = (i: number, c: string) => i === 0
  ? <g><line x1={-48} x2={48} y1={-22} y2={-22} stroke={W(0.35)} strokeDasharray="3 5" /><line x1={-48} x2={48} y1={22} y2={22} stroke={W(0.35)} strokeDasharray="3 5" /><path d={path(Array.from({ length: 25 }, (_, k) => [-48 + k * 4, -Math.sin(k * 0.5) * 32] as const))} fill="none" stroke={c} strokeWidth={2.4} /></g>
  : i === 1 ? <g><path d="M-48,20 Q-10,-40 48,-20" fill="none" stroke={W(0.6)} strokeWidth={2} />{Array.from({ length: 8 }, (_, k) => { const x = -44 + k * 12.5; return <circle key={k} cx={x} cy={k < 4 ? -34 + k * 2 : 30 - (k - 4) * 6} r={3.4} fill={c} />; })}</g>
  : <path d="M-48,30 L-24,22 L-6,6 L14,-4 L30,-24 L48,-34" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />;
export const Wilder: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bBook, b78, bRsi, bSar, bAdx] = b; const bx = 560, by = 470; const e = rp(t, bBook - 0.4, 0.8, EIO);
  const page = (s: number) => <g transform={`translate(${bx},${by}) rotate(${s * 4})`} opacity={e}>
    <path d={`M0,-160 Q${s * 110},-180 ${s * 220},-160 L${s * 220},160 Q${s * 110},140 0,160 Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.2} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={s * 30} x2={s * (i % 4 === 3 ? 120 : 190)} y1={-110 + i * 30} y2={-110 + i * 30} stroke={W(0.4)} strokeWidth={1.4} pathLength={1} strokeDasharray={`${rp(t, bBook + i * 0.05, 0.3)} 1`} />)}
  </g>;
  const kids = [bRsi, bSar, bAdx]; const names = ["RSI", "Parabolic SAR", "ADX"]; const cols = [TEAL, GOLD, LILAC];
  return <Svg>
    <Lb x={bx} y={220} s="J. Welles Wilder" size={46} c="#fff" o={rp(t, 0.05, 0.4)} />
    {page(-1)}{page(1)}
    <SlamNum t={t} at={b78} x={bx} y={800} s="1978" c={GOLD} size={120} />
    {kids.map((k, i) => { const e2 = rp(t, k, 0.6, EIO); const y = KID_Y[i]; return <g key={i} opacity={c01(e2 * 2)}>
      {dr(`M${bx + 240},${by} C${bx + 480},${by} ${1100},${y} ${1288},${y}`, e2, W(0.4), 1.6, { strokeDasharray: "3 7" })}
      <circle cx={1360} cy={y} r={72} fill="rgba(4,9,13,0.55)" stroke={cols[i]} strokeWidth={2.4} />
      <g transform={`translate(1360,${y})`}>{KidGlyph(i, cols[i])}</g>
      <Lb x={1460} y={y + 14} s={names[i]} size={40} c="#fff" a="start" />
      <Rings x={1360} y={y} t={t} at={k} c={cols[i]} R={140} n={2} />
    </g>; })}
  </Svg>;
};

// ── sar · price V, SAR dots above (coral) flip below (mint) on "flipping"; 189,437 counter ───────────────────────
const PV = Array.from({ length: 101 }, (_, i) => { const u = i / 100; return 300 + 300 * Math.exp(-(((u - 0.45) / 0.26) ** 2)) + Math.sin(u * 37) * 8; });
const PX = (i: number) => 300 + i * 13.2;
export const Psar: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bFlip, bBull, bStart, bLand] = b; const e = rp(t, 0, 1.0, EIO); const f = rp(t, bFlip, 0.5); const n = count(t, bStart, bLand - bStart, SRC.psar.n);
  const dots = Array.from({ length: 34 }, (_, k) => { const i = k * 3; const u = i / 100; const above = u < 0.49; const ph = above ? c01(u / 0.49) : c01((u - 0.49) / 0.51);
    return { i, above, y: above ? PV[i] - lerp(130, 30, ph * ph) : PV[i] + lerp(120, 34, ph * ph) }; });
  return <Svg>
    <Glow d={path(PV.map((y, i) => [PX(i), y] as const))} c={W(0.85)} sw={2.2} e={e} />
    {dots.map((d, k) => { const show = d.above ? c01(e * 1.2 - d.i / 100) : f * c01((t - bFlip) * 3 - (d.i - 48) / 30); return <circle key={k} cx={PX(d.i)} cy={d.y} r={5} fill={d.above ? NEG : POS} opacity={show} />; })}
    <Rings x={PX(48)} y={PV[48] + 120} t={t} at={bFlip} c={POS} R={180} n={3} />
    <Pill x={PX(70)} y={250} s="bullish" bg={POS} o={rp(t, bBull, 0.4)} />
    <Lb x={PX(8)} y={PV[8] - 150} s="Parabolic SAR" size={32} c={GOLD} a="start" o={rp(t, 0.3, 0.4)} />
    <g opacity={rp(t, bStart, 0.3)}><Big x={960} y={840} s={fmtN(n)} size={120} /></g>
  </Svg>;
};

// ── z · DING: precision reticle snaps onto a dot exactly on the random axis; "0.00%" typed on zero · zero · zero;
//        magnifier on "almost", perfect gold circle on "perfect", micrometer ring on "precision" ───────────────────
export const Zero: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bZ1, bZ2, bZ3, bAlmost, bPerf, bPrec] = b; const cx = 960, cy = 440; const snap = lerp(1.7, 1, rp(t, 0, 0.35, EIO)); const so = rp(t, 0, 0.2);
  const mag = rp(t, bAlmost, 0.7, EIO); const pf = rp(t, bPerf, 0.9, EIO); const pr = rp(t, bPrec, 0.6);
  const s = (t >= bZ1 ? "0" : "") + (t >= bZ2 ? ".0" : "") + (t >= bZ3 ? "0%" : "");
  return <Svg>
    <line x1={160} x2={1760} y1={cy} y2={cy} stroke={POS} strokeWidth={2} strokeDasharray="7 8" />
    <Lb x={160} y={cy - 18} s="random" c={POS} size={30} a="start" />
    <g transform={`translate(${cx},${cy}) scale(${snap})`} opacity={so}>
      {[70, 140].map((r) => <circle key={r} r={r} fill="none" stroke={W(0.55)} strokeWidth={1.6} />)}
      {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-90} x2={0} y2={-210} stroke={W(0.6)} strokeWidth={1.6} transform={`rotate(${a})`} />)}
      {mag > 0 && <g opacity={mag}><circle r={lerp(140, 230, mag)} fill="rgba(4,9,13,0.4)" stroke={TEAL} strokeWidth={2} />
        {Array.from({ length: 41 }, (_, k) => { const x = (k - 20) * 10 * mag; return Math.abs(x) < 210 * mag ? <line key={k} x1={x} x2={x} y1={-(k % 5 ? 10 : 22)} y2={k % 5 ? 10 : 22} stroke={TEAL} strokeWidth={k % 5 ? 1.2 : 2} /> : null; })}</g>}
      {pf > 0 && <circle r={100} fill="none" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${pf} 1`} transform="rotate(-90)" />}
      <circle r={11} fill={GOLD} />
    </g>
    {pr > 0 && <TickRing x={cx} y={cy} r={268} t={t * 6} n={360} major={30} c={W(0.55)} o={pr} />}
    <Rings x={cx} y={cy} t={t} at={0} c={TEAL} R={300} n={3} />
    <Rings x={cx} y={cy} t={t} at={bPerf} c={GOLD} R={260} n={2} />
    <Big x={cx} y={840} s={s} size={150} c="#fff" />
    <Pill x={cx + 470} y={cy - 120} s="perfect zero" bg={GOLD} o={pf} />
  </Svg>;
};

// ── adx · trend strength line rising (ADX panel) under a trend; −0.15% on "five" ────────────────────────────────
export const Adx: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const [bTrend, bFive] = b; const e = rp(t, 0, 1.2, EIO); const tr = rp(t, bTrend, 0.9, EIO); const R = rng(71);
  const P = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [320 + u * 1280, 470 - u * 210 + (R() - 0.5) * 26 + Math.sin(u * 14) * 14] as const; });
  const A = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [320 + u * 1280, 700 - 120 * (1 - Math.exp(-u * 3)) + Math.sin(u * 9) * 6] as const; });
  return <Svg>
    <Glow d={path(P)} c={W(0.8)} sw={2} e={tr} />
    <line x1={320} x2={1600} y1={620} y2={620} stroke={W(0.3)} strokeDasharray="4 8" opacity={e} />
    <Glow d={path(A)} c={LILAC} sw={2.6} e={e} />
    <Lb x={300} y={712} s="ADX" size={40} c={LILAC} a="end" o={rp(t, 0, 0.4)} />
    <Lb x={300} y={480} s="trend" size={30} a="end" o={tr} />
    <SlamNum t={t} at={bFive} x={1380} y={850} s={pct(SRC.adx, 2)} size={110} />
  </Svg>;
};

// ── ha · Heikin-Ashi outline candles: coral run, then green; > 500,000 counter; "0" on "zero" ──────────────────
const HA = (() => { const R = rng(66); let y = 260; return Array.from({ length: 14 }, (_, i) => { const up = i >= 8; const h = 40 + R() * 40; const o = y; const c = up ? y - h : y + h; y = c + (up ? 6 : -6); return { o, c, hi: Math.min(o, c) - 14 - R() * 16, lo: Math.max(o, c) + 14 + R() * 16, up }; }); })();
export const Heikin: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bGreen, bMillion, bZero] = b; const n = count(t, 0.4, bMillion + 0.3 - 0.4, SRC.heikin.nOver);
  return <Svg>
    {HA.map((k, i) => { const x = 420 + i * 82; const show = k.up ? rp(t, bGreen + (i - 8) * 0.12, 0.3) : rp(t, i * 0.08, 0.3); const c = k.up ? POS : NEG; const top = Math.min(k.o, k.c), h = Math.abs(k.o - k.c);
      return <g key={i} opacity={show}><line x1={x} x2={x} y1={k.hi} y2={k.lo} stroke={c} strokeWidth={2} /><rect x={x - 20} y={top} width={40} height={h} rx={4} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} /></g>; })}
    <Rings x={420 + 8 * 82} y={(HA[8].o + HA[8].c) / 2} t={t} at={bGreen} c={POS} R={150} n={3} />
    <Lb x={420} y={210} s="Heikin-Ashi" size={36} c="#fff" a="start" o={rp(t, 0, 0.4)} />
    <g opacity={rp(t, 0.4, 0.3)}><Big x={700} y={850} s={`> ${fmtN(n)}`} size={110} /></g>
    <SlamNum t={t} at={bZero} x={1450} y={850} s={`${SRC.heikin.v}`} c="#fff" size={130} />
  </Svg>;
};

// ── sto · stochastic: %K / %D in a band, cross up in the low zone on "buy"; 155,901 → −0.02% ───────────────────
export const Stoch: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bBuy, bStart, bLand, bTwo] = b; const e = rp(t, 0, 1.2, EIO); const n = count(t, bStart, bLand - bStart, SRC.stoch.n); const X = (i: number) => 320 + i * 12.8;
  const K = Array.from({ length: 101 }, (_, i) => 450 - Math.sin(i * 0.075 + 0.9) * 170 - Math.sin(i * 0.31) * 26);
  const D = K.map((_, i) => { const s = K.slice(Math.max(0, i - 6), i + 1); return s.reduce((a, c) => a + c, 0) / s.length; });
  let ci = 50; for (let i = 40; i < 100; i++) { if (K[i] < D[i] && K[i - 1] >= D[i - 1] && K[i] > 520) { ci = i; break; } }
  return <Svg>
    <rect x={320} y={250} width={1280} height={400} rx={12} fill="none" stroke={W(0.25)} strokeWidth={1.4} opacity={e} />
    {[330, 570].map((y) => <line key={y} x1={320} x2={1600} y1={y} y2={y} stroke={W(0.35)} strokeDasharray="4 8" opacity={e} />)}
    <Glow d={path(K.map((y, i) => [X(i), y] as const))} c="#fff" sw={2} e={e} />
    <Glow d={path(D.map((y, i) => [X(i), y] as const))} c={GOLD} sw={2} e={e} />
    <Lb x={300} y={460} s="stochastic" size={32} a="end" o={e} />
    <circle cx={X(ci)} cy={K[ci]} r={10} fill={POS} opacity={rp(t, bBuy, 0.3)} />
    <Rings x={X(ci)} y={K[ci]} t={t} at={bBuy} c={POS} R={150} n={3} />
    <Pill x={X(ci)} y={K[ci] + 90} s="buy" bg={POS} o={rp(t, bBuy, 0.4)} />
    <g opacity={rp(t, bStart, 0.3)}><Big x={700} y={850} s={fmtN(n)} size={110} /></g>
    <SlamNum t={t} at={bTwo} x={1420} y={850} s={pct(SRC.stoch.v, 2)} size={110} />
  </Svg>;
};

// ── pat · 9 chart patterns (3×3 lattice); named ones light as spoken; 2 (unnamed) of 9 beat random ─────────────
const PAT = [
  "M-60,30 L-42,-2 L-30,16 L0,-40 L30,16 L42,-2 L60,30", "M-62,-34 Q-10,70 40,-30 L48,-14 L60,-30", "M-60,40 L-30,-40 L0,-26 L-14,-6 L16,8 L2,26",
  "M-60,-40 L-40,30 L-20,-24 L0,20 L18,-12 L36,10 L54,-2", "M-60,34 L-30,-34 L0,10 L30,-34 L60,34", "M-60,-34 L-30,34 L0,-10 L30,34 L60,-34",
  "M-60,-36 L-40,26 L-16,-18 L6,18 L28,-6 L50,10", "M-60,-20 L-36,20 L-12,-20 L12,20 L36,-20 L60,20", "M-60,-34 Q0,80 60,-34",
];
const PAT_N = ["head & shoulders", "cup & handle", "flag", "triangle"];
const WIN = [5, 7]; // illustrative: which two light is not stated in the narration (unnamed cells)
export const Patterns9: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bHead, bCup, bFlag, bTri, bNine, bTwo] = b; const on = [bHead, bCup, bFlag, bTri, ...[0, 1, 2, 3, 4].map((k) => bNine - 0.5 + k * 0.1)];
  const w = rp(t, bTwo, 0.4);
  return <Svg>
    {PAT.map((d, i) => { const x = 560 + (i % 3) * 400, y = 200 + Math.floor(i / 3) * 255; const e = rp(t, on[i], 0.5); const win = WIN.includes(i); const c = w > 0 ? (win ? POS : W(0.35)) : "#fff";
      return <g key={i} opacity={c01(e * 2) * (w > 0 && !win ? 0.55 : 1)}>
        <circle cx={x} cy={y} r={80} fill="rgba(4,9,13,0.5)" stroke={w > 0 && win ? POS : W(0.3)} strokeWidth={w > 0 && win ? 3 : 1.4} />
        <g transform={`translate(${x},${y}) scale(0.88)`}>{dr(d, e, c, 2.6)}</g>
        {i < 4 && <Lb x={x} y={y + 118} s={PAT_N[i]} size={28} />}
        {win && <Rings x={x} y={y} t={t} at={bTwo} c={POS} R={130} n={2} />}
      </g>; })}
    <g opacity={rp(t, bNine, 0.3) * (1 - w)}><Big x={1720} y={510} s={`${SRC.patterns.tested}`} size={150} /></g>
    {w > 0 && <g transform={`translate(1720,510) scale(${slam(t, bTwo)})`}><Big x={0} y={0} s={`${SRC.patterns.beat}/${SRC.patterns.tested}`} size={130} c={POS} /></g>}
  </Svg>;
};

// ── fair / weeks · a golden cross inside a clock ring; the 2-week arc (10 trading days) is a tiny slice → "?" ──────
export const TwoWeeks: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bFair, bHolds, bTwo, bQ] = b; const cx = 960, cy = 470; const ck = rp(t, bHolds, 0.8, EIO); const two = rp(t, bTwo, 0.5);
  const A = (k: number) => -Math.PI / 2 + (k / 120) * Math.PI * 2;
  return <Svg>
    <CrossRing x={cx} y={cy} r={220} t={t} golden hit={0.5} />
    <Rings x={cx} y={cy} t={t} at={bFair} c={POS} R={300} n={2} />
    {ck > 0 && Array.from({ length: Math.round(120 * ck) }, (_, k) => { const a = A(k); const sl = k < 10 && two > 0; const L = sl ? 34 : k % 10 === 0 ? 20 : 10;
      return <line key={k} x1={cx + Math.cos(a) * 340} y1={cy + Math.sin(a) * 340} x2={cx + Math.cos(a) * (340 + L)} y2={cy + Math.sin(a) * (340 + L)} stroke={sl ? GOLD : W(0.45)} strokeWidth={sl ? 4 : 1.4} strokeLinecap="round" />; })}
    {two > 0 && <Pill x={cx + 330} y={cy - 380} s="2 weeks" bg={GOLD} o={two} />}
    <QMark t={t} at={bQ} x={1640} y={720} size={170} fs={false} />
  </Svg>;
};
