// TA v1 · 05_ctier — C tier: moving averages (60 crossovers, 53% vs 43%), the golden cross (12,511 → −0.06%),
// the turtles' breakout (1983; 20-day high 186,841 → −0.10%; 52-week −0.17%), and the man who invented half your chart "?".
import React from "react";
import { POS, NEG } from "../../../style/tokens";
import { LILAC } from "../../gpt2/hooks";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, CrossRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { TierStack, QMark, TIER_Y } from "../story";
import { SRC } from "../data";
import { fmtN, pct, slam, PHYL, SlamNum, Strike } from "./04";

// ── ct · TierStack step 2; the C row fills with dots on "everything" ──────────────────────────────────────────
export const TierC: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const y = TIER_Y[3]; const R = rng(55);
  const d = Array.from({ length: 140 }, (_, i) => ({ x: 520 + (i % 70) * 15.5 + R() * 4, y: y - 16 + Math.floor(i / 70) * 30 + R() * 4, k: R() * 0.8 }));
  return <TierStack t={t} step={2}>{d.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={LILAC} opacity={0.85 * rp(t, b[0] + p.k, 0.3)} />)}</TierStack>; };

// ── ma · a noisy price and its moving average (smoothing) drawn on "averages" ─────────────────────────────────
const NP = (() => { const R = rng(31); let w = 0; return Array.from({ length: 121 }, (_, i) => { const u = i / 120; w = w * 0.6 + (R() - 0.5) * 1.6; return -Math.sin(u * Math.PI * 1.6) * 120 + u * 60 + w * 40; }); })();
const MA = NP.map((_, i) => { const a = Math.max(0, i - 12); const s = NP.slice(a, i + 1); return s.reduce((x, y) => x + y, 0) / s.length; });
export const Smooth: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X = (i: number) => 300 + i * 11; const e = rp(t, 0, 0.9, EIO); const m = rp(t, b[0], 0.9, EIO); const wi = Math.round(lerp(12, 120, c01((t - b[0]) / 1.2)));
  return <Svg>
    <Glow d={path(NP.map((y, i) => [X(i), 470 + y] as const))} c={W(0.6)} sw={1.6} e={e} />
    <Glow d={path(MA.map((y, i) => [X(i), 470 + y] as const))} c={GOLD} sw={2.6} e={m} />
    {m > 0 && <rect x={X(wi - 12)} y={260} width={11 * 12} height={420} rx={10} fill="none" stroke={W(0.35)} strokeDasharray="3 7" opacity={m} />}
    <Lb x={X(120) + 20} y={470 + MA[120] + 10} s="average" c={GOLD} size={30} a="start" o={m} />
  </Svg>;
};

// ── x60 · 60 crossovers on a ring (simple / exponential alternate), the period axis 5-day → 200-day ────────────
export const Ring60: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bLand, bSim, bExp, b5, b200] = b; const cx = 960, cy = 470, r = 300; const n = Math.round(count(t, 0, bLand, SRC.maCrosses));
  const s = rp(t, bSim, 0.4), x = rp(t, bExp, 0.4); const ax = rp(t, b5, 0.5); const ax2 = rp(t, b200, 1.0, EIO);
  const A = (k: number) => -Math.PI / 2 + (k / 60) * Math.PI * 2;
  return <Svg>
    <TickRing x={cx} y={cy} r={r - 70} t={t} n={120} major={10} o={0.4} />
    {Array.from({ length: n }, (_, k) => { const a = A(k); const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; const ev = k % 2 === 0; const c = ev ? (s > 0 ? "#fff" : W(0.7)) : (x > 0 ? LILAC : W(0.7));
      const big = ev ? 1 + 0.3 * s * (t < bSim + 0.8 ? 1 : 0) : 1 + 0.3 * x * (t < bExp + 0.8 ? 1 : 0);
      return <g key={k} transform={`translate(${px},${py}) rotate(${(a * 180) / Math.PI + 45}) scale(${big})`}><line x1={-9} x2={9} y1={0} y2={0} stroke={c} strokeWidth={2.2} strokeLinecap="round" /><line x1={0} x2={0} y1={-9} y2={9} stroke={c} strokeWidth={2.2} strokeLinecap="round" /></g>; })}
    <Big x={cx} y={cy + 50} s={`${n}`} size={150} />
    <Pill x={cx - 520} y={cy} s="simple" o={s} />
    <Pill x={cx + 520} y={cy} s="exponential" bg={LILAC} o={x} />
    {ax > 0 && <g>
      <circle cx={cx} cy={cy} r={r + 70} transform={`rotate(-88 ${cx} ${cy})`} fill="none" stroke={GOLD} strokeWidth={2} pathLength={1} strokeDasharray={`${ax2 * 0.97} 1`} opacity={ax} />
      <Lb x={cx + 30} y={cy - r - 90} s="5-day" size={30} c={GOLD} a="start" o={ax} />
      <Lb x={cx - 60} y={cy - r - 90} s="200-day" size={30} c={GOLD} a="end" o={rp(t, b200, 0.4)} />
    </g>}
  </Svg>;
};

// ── s53 / e43 / fancy · two 100-tick rings: simple 53% vs exponential 43%; the fancier one gets ornaments, then ">" ───
const Ring100 = (p: { x: number; y: number; t: number; lit: number; c: string; o?: number }) => <g transform={`translate(${p.x},${p.y})`} opacity={p.o ?? 1}>
  {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const on = i < p.lit; const r0 = 210, L = on ? 34 : 18;
    return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + L)} y2={Math.sin(a) * (r0 + L)} stroke={on ? p.c : W(0.25)} strokeWidth={on ? 3 : 1.5} strokeLinecap="round" />; })}
  <circle r={196} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
</g>;
export const TwoRings: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [b53, bExp, b43, bFancy, bWorse] = b; const L = 590, R = 1330, Y = 440;
  const n1 = Math.round(count(t, 0.1, b53 + 0.35 - 0.1, SRC.maSimpleBeat)); const e2 = rp(t, bExp, 0.4); const n2 = Math.round(count(t, bExp + 0.1, b43 + 0.35 - bExp - 0.1, SRC.maExpBeat));
  const orn = rp(t, bFancy, 0.8); const w = rp(t, bWorse, 0.4);
  return <Svg>
    <Ring100 x={L} y={Y} t={t} lit={n1} c={POS} />
    <Big x={L} y={Y + 45} s={`${n1}%`} size={130} />
    <Lb x={L} y={Y + 330} s="simple" size={36} c="#fff" />
    <g opacity={e2}>
      <Ring100 x={R} y={Y} t={t} lit={n2} c={w > 0 ? NEG : POS} />
      <Big x={R} y={Y + 45} s={`${n2}%`} size={130} c={w > 0 ? NEG : "#fff"} />
      <Lb x={R} y={Y + 330} s="exponential" size={36} c={LILAC} />
    </g>
    {orn > 0 && <g transform={`translate(${R},${Y}) rotate(${t * 20})`} opacity={orn}>
      {[262, 282, 302].map((rr, k) => <circle key={k} r={rr} fill="none" stroke={LILAC} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray={k === 1 ? "14 10" : "2 7"} transform={`rotate(${k * 40 * (k % 2 ? -1 : 1)})`} />)}
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 282} cy={Math.sin(a) * 282} r={5} fill={LILAC} />; })}
    </g>}
    {w > 0 && <g transform={`translate(960,${Y + 40}) scale(${slam(t, bWorse)})`}><Big x={0} y={0} s=">" size={150} c="#fff" /></g>}
    <Rings x={R} y={Y} t={t} at={bWorse} c={NEG} R={300} n={3} />
  </Svg>;
};

// ── gc · the golden cross: pill on "golden", 50-day / 200-day labels, mint flash on "crossing" ─────────────────
export const GoldenX: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bGold, b50, bCross, bAbove, b200] = b; const cx = 960, cy = 470, r = 290;
  return <Svg>
    <CrossRing x={cx} y={cy} r={r} t={t} golden hit={bCross} />
    <Pill x={cx} y={110} s="golden cross" bg={GOLD} o={rp(t, bGold, 0.4)} size={34} />
    <Lb x={cx + r + 34} y={cy - 0.446 * r + 10} s="50-day" size={34} c={GOLD} a="start" o={rp(t, b50, 0.4)} />
    <Lb x={cx + r + 34} y={cy + 0.06 * r + 22} s="200-day" size={34} c={LILAC} a="start" o={rp(t, b200, 0.4)} />
    <Lb x={cx - r - 60} y={cy + 20} s="50 > 200" size={60} c="#fff" a="end" w={300} o={rp(t, bAbove, 0.4)} />
    <Rings x={cx} y={cy} t={t} at={bCross} c={POS} R={380} n={2} />
  </Svg>;
};

// ── n12 / res · 12,511 golden crosses (sunflower of small crosses) → shrink left; −0.06% on a precision axis ──────
const SUNX = PHYL(620, 3, 12);
export const Count12511: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bStart, bLand, bRes, bSix] = b; const n = count(t, bStart, bLand - bStart, SRC.goldenCross.n); const shown = Math.round(SUNX.length * c01(n / SRC.goldenCross.n));
  const m = rp(t, bRes, 0.8, EIO); const gx = lerp(960, 520, m), sc = lerp(1, 0.62, m); const K = 900; const dy = -SRC.goldenCross.v * K;
  return <Svg>
    <g transform={`translate(${gx},450) scale(${sc})`}>
      {SUNX.slice(0, shown).map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) rotate(45)`} opacity={0.5 + 0.5 * ((i * 37) % 11) / 11}><line x1={-5} x2={5} y1={0} y2={0} stroke={POS} strokeWidth={1.8} /><line x1={0} x2={0} y1={-5} y2={5} stroke={POS} strokeWidth={1.8} /></g>)}
      <circle r={Math.sqrt(SUNX.length + 3) * 12 + 22} fill="none" stroke={W(0.25)} strokeDasharray="2 8" />
    </g>
    <g transform={`translate(${gx},${lerp(500, 820, m)}) scale(${lerp(1, 0.5, m)})`}><Big x={0} y={0} s={fmtN(n)} size={150} /></g>
    {m > 0 && <g opacity={m}>
      <line x1={1020} x2={1760} y1={430} y2={430} stroke={POS} strokeWidth={2} strokeDasharray="6 8" /><Lb x={1760} y={414} s="random" size={28} c={POS} a="end" />
      {[-3, -2, -1, 1, 2, 3].map((k) => <line key={k} x1={1370} x2={1390} y1={430 + k * 18} y2={430 + k * 18} stroke={W(0.4)} strokeWidth={1.2} />)}
      <line x1={1380} x2={1380} y1={360} y2={500} stroke={W(0.4)} strokeWidth={1.2} />
      <circle cx={1380} cy={430 + dy} r={10} fill={NEG} /><circle cx={1380} cy={430 + dy} r={28} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.8} />
      <Lb x={1270} y={800} s="2 weeks" size={28} o={0.8} />
    </g>}
    <SlamNum t={t} at={bSix} x={1390} y={680} s={pct(SRC.goldenCross.v, 2)} size={130} />
  </Svg>;
};

// ── fame · a small golden cross orbited by a crowd; "famous ≠ strategy" ──────────────────────────────────────────
export const Famous: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const [bNot, bStrat] = b; const k = rp(t, bNot, 0.4); const cx = 960, cy = 430;
  return <Svg>
    <CrossRing x={cx} y={cy} r={170} t={t + 2} golden hit={0} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 22})`}>{Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const rr = 270 + Math.sin(i * 2.3) * 16; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={4} fill={k > 0 ? NEG : "#fff"} opacity={0.75} />; })}</g>
    <Pill x={cx - 150} y={790} s="famous" size={36} o={rp(t, 0, 0.4)} />
    <g opacity={k} stroke={NEG} strokeWidth={4} strokeLinecap="round"><line x1={cx - 26} x2={cx + 26} y1={780} y2={780} /><line x1={cx - 26} x2={cx + 26} y1={800} y2={800} /><line x1={cx + 14} x2={cx - 14} y1={760} y2={820} /></g>
    <Pill x={cx + 190} y={790} s="strategy" size={36} o={rp(t, bStrat, 0.4)} />
  </Svg>; };

// ── turtle · Richard Dennis, the turtle traders (hex-lattice shell), the breakout, 1983 ───────────────────────────
const HEX = (() => { const o: [number, number][] = []; for (let r = -6; r <= 6; r++) for (let q = -8; q <= 8; q++) o.push([q * 52 + (r % 2 ? 26 : 0), r * 45]); return o; })();
const hexP = (x: number, y: number, s: number) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return `${k ? "L" : "M"}${(x + Math.cos(a) * s).toFixed(1)},${(y + Math.sin(a) * s).toFixed(1)}`; }).join(" ") + " Z";
const BKP = (() => { const R = rng(12); return Array.from({ length: 61 }, (_, i) => { const u = i / 60; return u < 0.7 ? (R() - 0.5) * 80 : -40 - (u - 0.7) * 520 + (R() - 0.5) * 20; }); })();
export const Turtle: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bTurtle, bBreak, b83] = b; const tx = 640, ty = 470; const e = rp(t, 0, 1.2, EIO); const br = rp(t, bBreak, 0.8, EIO);
  return <Svg>
    <defs><clipPath id="tt-shell"><ellipse cx={tx} cy={ty} rx={230} ry={165} /></clipPath></defs>
    <Lb x={tx} y={200} s="Richard Dennis" size={44} c="#fff" o={rp(t, 0, 0.4)} />
    <g clipPath="url(#tt-shell)">{HEX.map(([x, y], i) => <path key={i} d={hexP(tx + x, ty + y, 26)} fill="none" stroke={POS} strokeOpacity={0.55} strokeWidth={1.5} opacity={c01(e * 1.6 - (Math.hypot(x, y) / 300))} />)}</g>
    <Glow d={`M${tx - 230},${ty} A230,165 0 1 1 ${tx + 230},${ty} A230,165 0 1 1 ${tx - 230},${ty}`} c={POS} sw={2.4} e={e} />
    <g opacity={e}>
      <circle cx={tx + 290} cy={ty - 20} r={44} fill="none" stroke={POS} strokeWidth={2.2} />
      {[[-150, 140], [150, 140], [-170, -120], [170, -120]].map(([dx, dy], i) => <line key={i} x1={tx + dx * 0.95} y1={ty + dy * 0.95} x2={tx + dx * 1.25} y2={ty + dy * 1.25} stroke={POS} strokeWidth={2.4} strokeLinecap="round" />)}
    </g>
    <Pill x={tx} y={740} s="turtle traders" size={34} o={rp(t, bTurtle, 0.4)} />
    <g transform="translate(1380,470)" opacity={rp(t, bBreak - 0.3, 0.5)}>
      <line x1={-280} x2={280} y1={-60} y2={-60} stroke={GOLD} strokeWidth={2} strokeDasharray="6 7" /><line x1={-280} x2={280} y1={60} y2={60} stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="6 7" />
      <Glow d={path(BKP.map((y, i) => [-280 + i * (560 / 60), y] as const))} c={W(0.85)} sw={2.2} e={br} />
      <Rings x={-280 + 0.74 * 560} y={-66} t={t} at={bBreak + 0.55} c={POS} R={140} n={3} />
      <Lb x={0} y={-210} s="breakout" size={32} c={POS} o={br} />
    </g>
    <SlamNum t={t} at={b83} x={1380} y={760} s="1983" c={GOLD} size={120} />
  </Svg>;
};

// ── t20 / t10 / w52 · Donchian-style channel: 20-day high breakout (186,841 → −0.10%), 52-week high (−0.17%) ─────
const PB = (() => { const R = rng(64); return Array.from({ length: 141 }, (_, i) => 0.55 * Math.exp(-(((i - 22) / 9) ** 2)) + Math.max(0, i - 62) * 0.011 + (R() - 0.5) * 0.06); })();
const H20 = PB.map((_, i) => Math.max(...PB.slice(Math.max(0, i - 20), Math.max(1, i))));
const H52 = PB.map((_, i) => Math.max(...PB.slice(0, Math.max(1, i))));
const BX = (i: number) => 260 + i * 10, BY = (p: number) => 600 - p * 380;
const B20 = PB.findIndex((p, i) => i > 50 && p > H20[i]); const B52 = PB.findIndex((p, i) => i > 60 && p > H52[i]);
export const Breakout: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bHigh, bStart, bLand, bT10, bOne, bW52, bSeven] = b; const e = rp(t, 0, 1.0, EIO); const h = rp(t, bHigh - 0.6, 0.8); const w = rp(t, bW52, 0.9, EIO);
  const n = count(t, bStart, bLand - bStart, SRC.high20.n); const cnt = rp(t, bStart, 0.3);
  const step = (H: number[], to: number) => path(H.slice(1, to).map((v, i) => [BX(i + 1), BY(v)] as const));
  return <Svg>
    <Glow d={path(PB.map((p, i) => [BX(i), BY(p)] as const))} c={W(0.85)} sw={2.2} e={e} />
    {h > 0 && dr(step(H20, 141), h, GOLD, 2, { strokeDasharray: "5 6" })}
    <Lb x={BX(B20) - 30} y={BY(H20[B20]) + 50} s="20-day high" size={30} c={GOLD} a="end" o={h} />
    <Rings x={BX(B20)} y={BY(PB[B20])} t={t} at={bHigh} c={POS} R={160} n={3} />
    <circle cx={BX(B20)} cy={BY(PB[B20])} r={10} fill={POS} opacity={rp(t, bHigh, 0.3)} />
    {w > 0 && dr(step(H52, 141), w, LILAC, 2, { strokeDasharray: "2 6" })}
    <Lb x={BX(B52) - 30} y={BY(H52[B52]) - 26} s="52-week high" size={30} c={LILAC} a="end" o={w} />
    <Rings x={BX(B52)} y={BY(PB[B52])} t={t} at={bW52 + 0.5} c={POS} R={160} n={3} />
    <circle cx={BX(B52)} cy={BY(PB[B52])} r={10} fill={POS} opacity={rp(t, bW52 + 0.5, 0.3)} />
    <g opacity={cnt}><Big x={480} y={820} s={fmtN(n)} size={100} c={t > bT10 ? W(0.75) : "#fff"} /><Lb x={480} y={720} s="20-day" size={28} c={GOLD} /></g>
    <Lb x={1080} y={720} s="20-day" size={28} c={GOLD} o={rp(t, bOne, 0.3)} />
    <SlamNum t={t} at={bOne} x={1080} y={820} s={pct(SRC.high20.v, 2)} size={100} />
    <Lb x={1560} y={720} s="52-week" size={28} c={LILAC} o={rp(t, bSeven, 0.3)} />
    <SlamNum t={t} at={bSeven} x={1560} y={820} s={pct(SRC.high52w, 2)} size={100} />
  </Svg>;
};

// ── next · a chart with indicator panels; half of them light gold on "half"; "?" on "man" ───────────────────────
const HP = (() => { const R = rng(90); let w = 0; return Array.from({ length: 101 }, (_, i) => { const u = i / 100; w = w * 0.7 + (R() - 0.5); return 400 - Math.sin(u * Math.PI * 1.4) * 90 - u * 40 + w * 14; }); })();
export const HalfChart: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const [bMan, bHalf] = b; const g = rp(t, bHalf, 0.5); const X = (i: number) => 380 + i * 11.6; const e = rp(t, 0, 0.8);
  const col = (on: boolean) => (on ? GOLD : W(0.55));
  return <Svg>
    <rect x={350} y={200} width={1220} height={560} rx={16} fill="rgba(4,9,13,0.45)" stroke={W(0.35)} strokeWidth={1.5} opacity={e} />
    {[520, 640].map((y) => <line key={y} x1={350} x2={1570} y1={y} y2={y} stroke={W(0.2)} opacity={e} />)}
    <Glow d={path(HP.map((y, i) => [X(i), y] as const))} c={W(0.85)} sw={2} e={e} />
    {HP.map((y, i) => i % 5 === 2 ? <circle key={i} cx={X(i)} cy={y + (i < 45 ? -34 : 34)} r={3.4} fill={col(g > 0)} opacity={e} /> : null)}
    <path d={path(HP.map((_, i) => [X(i), 580 + Math.sin(i * 0.31) * 34] as const))} fill="none" stroke={col(g > 0)} strokeWidth={2} opacity={e} />
    <path d={path(HP.map((_, i) => [X(i), 720 - 40 * (0.5 + 0.5 * Math.sin(i * 0.07 + 1))] as const))} fill="none" stroke={col(g > 0)} strokeWidth={2} opacity={e} />
    <Rings x={960} y={480} t={t} at={bHalf} c={GOLD} R={420} n={2} />
    <QMark t={t} at={bMan} x={1660} y={230} size={190} fs={false} />
  </Svg>;
};
