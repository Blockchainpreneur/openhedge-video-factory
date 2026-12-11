// LEGENDS v1 · 04_all — Copy 1: copy them all. Field → "25" + guess; 10 beat / 15 didn't (unlabelled clusters); median −0.7 pts/yr;
// 25 links converge → All 25 14.7% vs S&P 500 13.7% → "+1.0"; 2 and 20 fee rings; $1B → $20M / yr; after the 2% fee 12.7% (coral, left of the S&P line);
// the one point becomes a boat; hook: forget the crowd, the greatest one lights gold.
// Also exports helpers reused by figs/05 and figs/06 (ix, MiniField, Sparkle, Donut, Bracket, Check, Cross, Wave).
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, TEAL, C, display, Legends25, legendPos, IndexLine, RateBars, pct } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const ix = (n: string) => (SRC.names as readonly string[]).indexOf(n);
/** Dashed path that DRAWS ON with progress e (pathLength=1 + a finite dash list up to e). n = dash count over the full path. */
export const ddr = (d: string, e: number, stroke: string, sw = 1.6, extra: React.SVGProps<SVGPathElement> = {}, n = 40) => { const k = Math.floor(c01(e) * n); const seg = 1 / n;
  const arr = k <= 0 ? "0 1" : `${Array.from({ length: k }, () => `${(seg * 0.45).toFixed(4)} ${(seg * 0.55).toFixed(4)}`).join(" ")} 0 1`;
  return <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={arr} strokeLinecap="round" {...extra} />; };
/** Back-out overshoot 0→~1.1→1 over d seconds from `at`. */
export const os = (t: number, at: number, d = 0.55) => { const x = c01((t - at) / d) - 1; return x <= -1 ? 0 : 1 + 2.70158 * x * x * x + 1.70158 * x * x; };
/** Spread on a <g>: spring-in with overshoot (scale about its own box + rise) and an idle breathe with a per-element phase. */
export const pop = (t: number, at: number, d = 0.55) => { const s = os(t, at, d); const br = t > at + d ? 1 + 0.015 * Math.sin(t * 2.1 + at * 3.7) : 1;
  return { opacity: c01((t - at) / (d * 0.5)), style: { transformBox: "fill-box" as const, transformOrigin: "center", transform: `translateY(${(1 - Math.min(1, s)) * 18}px) scale(${(0.35 + 0.65 * s) * br})` } }; };
const BUF = ix("Buffett");

/** Persistent small field in a corner (dimmed). */
export const MiniField: React.FC<{ t: number; x?: number; y?: number; R?: number; hl?: number; col?: (i: number) => string | undefined; o?: number; gone?: number[] }> = ({ t, x = 210, y = 200, R = 96, hl = -1, col, o = 0.5, gone }) =>
  <g opacity={o}><Legends25 t={t} x={x} y={y} R={R} node={7} hl={hl} col={col} dim={0.6} gone={gone} /></g>;

/** Gold sparkle: 4-point star of thin lines. */
export const Sparkle: React.FC<{ x: number; y: number; t: number; at: number; s?: number; c?: string }> = ({ x, y, t, at, s = 26, c = GOLD }) => {
  const e = rp(t, at, 0.35); if (e <= 0) return null; const k = s * e * (0.85 + 0.15 * Math.sin((t - at) * 6));
  return <g transform={`translate(${x},${y}) rotate(${(t - at) * 40})`} opacity={e}><line x1={-k} x2={k} y1={0} y2={0} stroke={c} strokeWidth={2} strokeLinecap="round" /><line y1={-k} y2={k} x1={0} x2={0} stroke={c} strokeWidth={2} strokeLinecap="round" /><circle r={3} fill={c} /></g>;
};

/** Donut share gauge: arc share 0..1 drawn with progress e; centre text left to caller. */
export const Donut: React.FC<{ x: number; y: number; r: number; share: number; e: number; c?: string; t: number; sw?: number }> = ({ x, y, r, share, e, c = NEG, t, sw = 22 }) => {
  const s = share * c01(e); const a1 = -Math.PI / 2 + s * Math.PI * 2; const big = s > 0.5 ? 1 : 0;
  const d = `M${x},${y - r} A${r},${r} 0 ${big} 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}`;
  return <g>
    <TickRing x={x} y={y} r={r + sw / 2 + 10} t={t} n={100} major={10} c={W(0.35)} spin={3} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.12)} strokeWidth={sw} />
    <circle cx={x} cy={y} r={r - sw / 2 - 6} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 7" />
    {s > 0.001 && <><path d={d} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={sw} /><path d={d} fill="none" stroke={c} strokeWidth={3} transform={`translate(0,0)`} />
      <path d={`M${x},${y - r - sw / 2} L${x},${y - r + sw / 2}`} stroke={c} strokeWidth={2} />
      <path d={`M${x + Math.cos(a1) * (r - sw / 2)},${y + Math.sin(a1) * (r - sw / 2)} L${x + Math.cos(a1) * (r + sw / 2)},${y + Math.sin(a1) * (r + sw / 2)}`} stroke={c} strokeWidth={2} /></>}
  </g>;
};

/** Horizontal bracket between x0..x1 at y (ticks down), drawn with progress e. */
export const Bracket: React.FC<{ x0: number; x1: number; y: number; e: number; c: string; h?: number }> = ({ x0, x1, y, e, c, h = 14 }) =>
  <g>{dr(`M${x0},${y + h} L${x0},${y} L${x1},${y} L${x1},${y + h}`, e, c, 2.2)}</g>;
export const Check: React.FC<{ x: number; y: number; e: number; r?: number }> = ({ x, y, e, r = 22 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={POS} /><path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Cross: React.FC<{ x: number; y: number; e: number; r?: number; c?: string }> = ({ x, y, e, r = 40, c = NEG }) => e <= 0 ? null :
  <g transform={`translate(${x},${y})`}><circle r={r} fill="none" stroke={c} strokeWidth={2.4} pathLength={1} strokeDasharray={`${e} 1`} />
    {dr(`M${-r * 0.45},${-r * 0.45} L${r * 0.45},${r * 0.45}`, c01(e * 2 - 0.6), c, 3)}{dr(`M${r * 0.45},${-r * 0.45} L${-r * 0.45},${r * 0.45}`, c01(e * 2 - 1), c, 3)}</g>;
/** Sine wave layer (sea). */
export const wavePts = (x0: number, x1: number, y: number, amp: number, k: number, ph: number) => Array.from({ length: 121 }, (_, i) => { const u = i / 120; const x = lerp(x0, x1, u); return [x, y + amp * Math.sin(x * k + ph)] as const; });

// ── r · Ladder overlay helper: the 25 legends as teal dots orbiting ring 1 of the ladder (step 1 = copy them all).
export const LadderDots: React.FC<{ t: number; r?: number; n?: number; c?: string; pulse?: number }> = ({ t, r = 70, n = 25, c = TEAL, pulse = 99 }) => {
  const p = rp(t, pulse, 0.3) * (1 - rp(t, pulse + 0.4, 0.6));
  return <g>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * 0.5; return <circle key={i} cx={560 + Math.cos(a) * r} cy={500 + Math.sin(a) * r} r={4 + 3 * p} fill={c} opacity={0.8} />; })}</g>;
};

// ── guess · field + heartbeat "?" at its centre; "25" counter on "twenty-five" (links from all nodes); "beat S&P 500?" pill + calm index line on "index".
export const Guess: React.FC<{ t: number; b25: number; bBeat: number; bIdx: number }> = ({ t, b25, bBeat, bIdx }) => {
  const FX = 600, FY = 470; const hb = 1 + 0.08 * Math.max(0, Math.sin(t * 7.5)) * (Math.sin(t * 1.25) > 0 ? 1 : 0.4);
  const n = Math.round(count(t, b25, 0.6, 25)); const lk = rp(t, b25, 0.7, EZ);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={300} e={rp(t, 0, 1.2, EIO)} lines={{ to: [1250, 400], e: lk, c: W(0.5) }} />
    <g transform={`translate(${FX},${FY}) scale(${hb}) translate(${-FX},${-FY})`}><QMark t={t} x={FX} y={FY - 10} size={170} fs={false} /></g>
    <g opacity={rp(t, b25 - 0.1, 0.3)} transform={`translate(1420,440) scale(${t >= b25 + 0.6 ? 0.9 + 0.1 * slam(t, b25 + 0.6) : 1})`}><Big x={0} y={0} s={`${n}`} size={190} /></g>
    <g {...pop(t, b25 + 0.3)}><Lb x={1420} y={510} s="legends" size={36} c={W(0.75)} /></g>
    {t >= b25 + 0.6 && <Rings x={1420} y={380} t={t} at={b25 + 0.6} c="#fff" R={200} n={2} />}
    <g {...pop(t, bBeat)}><Pill x={1420} y={600} s="beat the S&P 500?" size={34} /></g>
    <IndexLine t={t} e={rp(t, bIdx, 1.4, EIO)} x0={1180} x1={1700} y={900} rise={170} o={rp(t, bIdx, 0.3)} />
  </Svg>;
};

// ── ten / fifteen · 25 fresh unlabelled nodes leave the field's centre: 10 to a mint cluster ("10 beat"), 15 to a coral cluster ("15 didn't").
const clusterPos = (k: number, n: number, cx: number, cy: number, cols = 5) => { const r = Math.floor(k / cols), c = k % cols; const rows = Math.ceil(n / cols); return [cx + (c - (cols - 1) / 2) * 64, cy + (r - (rows - 1) / 2) * 64] as const; };
export const Split: React.FC<{ t: number; bFif: number; bDid: number }> = ({ t, bFif, bDid }) => {
  const FX = 520, FY = 480;
  const dot = (k: number, mint: boolean) => { const t0 = (mint ? 0 : bFif) + (k / (mint ? 10 : 15)) * 0.45; const e = rp(t, t0, 0.6, EZ); if (e <= 0) return null;
    const [tx, ty] = clusterPos(k, mint ? 10 : 15, 1180, mint ? 300 : 650); const x = lerp(FX, tx, e), y = lerp(FY, ty, e); const c = mint ? POS : NEG; const br = 1 + 0.08 * Math.sin(t * 2 + k);
    return <g key={`${mint}${k}`}><line x1={FX} y1={FY} x2={x} y2={y} stroke={c} strokeOpacity={0.18 * (1 - 0.5 * e)} strokeWidth={1} />
      <circle cx={x} cy={y} r={20 * br} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={2} /><circle cx={x} cy={y} r={4} fill={c} /></g>; };
  const n10 = Math.round(count(t, 0, 0.45, 10)), n15 = Math.round(count(t, bFif, 0.45, 15));
  return <Svg>
    <Legends25 t={t + 2} x={FX} y={FY} R={300} o={0.35} />
    <circle cx={FX} cy={FY} r={10 + 3 * Math.sin(t * 4)} fill="#fff" />
    {Array.from({ length: 10 }, (_, k) => dot(k, true))}
    {Array.from({ length: 15 }, (_, k) => dot(k, false))}
    <g transform={`translate(1600,360) scale(${0.9 + 0.1 * slam(t, 0.1)})`}><Big x={0} y={0} s={`${n10}`} size={170} c={POS} /></g>
    <Lb x={1600} y={420} s="beat the index" size={34} c={POS} />
    <g {...pop(t, bFif - 0.05)}><g transform={`translate(1600,720) scale(${t > bFif ? 0.9 + 0.1 * slam(t, bFif + 0.1) : 1})`}><Big x={0} y={0} s={`${n15}`} size={170} c={NEG} /></g>
      <g {...pop(t, bDid)}><Lb x={1600} y={780} s="didn't" size={34} c={NEG} /></g></g>
    <Rings x={1600} y={300} t={t} at={0.1} c={POS} R={220} n={2} />
    {t > bFif && <Rings x={1600} y={660} t={t} at={bFif + 0.1} c={NEG} R={220} n={2} />}
  </Svg>;
};

// ── med · a pts/yr number line around the index (0 = S&P 500); the typical legend's marker slides to −0.7 on "seven"; 10 / 15 stay small top-right.
export const Median: React.FC<{ t: number; bTyp: number; bTrail: number; bSeven: number }> = ({ t, bTyp, bTrail, bSeven }) => {
  const X0 = 960, Y = 560, S = 420; const xv = (v: number) => X0 + v * S; const mv = -0.7 * rp(t, bTrail, bSeven - bTrail + 0.35, EIO); const landed = t >= bSeven + 0.35;
  return <Svg>
    <MiniField t={t} />
    <line x1={xv(-1.5)} x2={xv(1.5)} y1={Y} y2={Y} stroke={W(0.5)} strokeWidth={1.6} />
    {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((v) => <g key={v}><line x1={xv(v)} x2={xv(v)} y1={Y - (v % 1 === 0 ? 14 : 8)} y2={Y + (v % 1 === 0 ? 14 : 8)} stroke={W(0.5)} strokeWidth={1.4} />
      {v % 1 === 0 && v !== 0 && <Lb x={xv(v)} y={Y + 52} s={`${v > 0 ? "+" : "−"}${Math.abs(v)}`} size={28} c={W(0.5)} />}</g>)}
    {Array.from({ length: 60 }, (_, k) => { const x = lerp(xv(-1.5), xv(1.5), ((k / 60 + t * 0.02) % 1)); return <line key={k} x1={x} x2={x} y1={Y + 3} y2={Y + 8} stroke={W(0.25)} />; })}
    <line x1={X0} x2={X0} y1={Y - 300} y2={Y + 120} stroke={W(0.8)} strokeWidth={2} strokeDasharray="6 8" />
    <Pill x={X0} y={Y - 330} s="S&P 500 = 0" size={30} />
    {t > bTrail && dr(`M${X0},${Y - 70} L${xv(mv)},${Y - 70}`, 1, NEG, 2.4)}
    <g {...pop(t, bTyp)}>
      <circle cx={xv(mv)} cy={Y} r={18 + 2 * Math.sin(t * 4)} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={3} /><circle cx={xv(mv)} cy={Y} r={6} fill={NEG} />
      <Pill x={xv(mv)} y={Y + 130} s="typical legend" size={30} />
    </g>
    <g opacity={rp(t, bSeven, 0.3)} transform={`translate(${xv(-0.7)},${Y - 120}) scale(${landed ? 0.9 + 0.1 * slam(t, bSeven + 0.35) : 1})`}><Big x={0} y={0} s="−0.7" size={140} c={NEG} /></g>
    <g {...pop(t, bSeven + 0.2)}><Lb x={xv(-0.7) - 230} y={Y - 140} s="pts / yr" size={34} c={W(0.75)} a="end" /></g>
    {landed && <Rings x={xv(-0.7)} y={Y} t={t} at={bSeven + 0.35} c={NEG} R={160} n={2} />}
    <g opacity={0.5}><Big x={1640} y={250} s={`${SRC.beat}`} size={72} c={POS} /><Big x={1760} y={250} s={`${SRC.lagged}`} size={72} c={NEG} /></g>
  </Svg>;
};

// ── all → y147 → y137 → one · field links converge into one mint dot, which flies into the "All 25" bar; 14.7% vs S&P 500 13.7%; "+1.0" bracket.
export const AllBars: React.FC<{ t: number; bConv: number; b147: number; b137: number; bOne: number; bFree: number }> = ({ t, bConv, b147, b137, bOne, bFree }) => {
  const FX = 430, FY = 470; const conv = rp(t, bConv, 1.1, EIO); const fly = rp(t, b147 - 0.6, 0.6, EZ);
  const BX = 1010, SC = 40, Y0 = 360, G = 150; const one = rp(t, bOne, 0.5, EZ);
  const dx = lerp(FX, BX, fly), dy = lerp(FY, Y0, fly);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={250} node={17} col={() => (conv > 0.95 ? POS : undefined)} lines={{ to: [FX, FY], e: conv, c: POS }} o={lerp(1, 0.55, fly)} />
    {conv > 0.2 && <><circle cx={dx} cy={dy} r={14 + 6 * conv + 2 * Math.sin(t * 5)} fill={POS} opacity={0.9} /><circle cx={dx} cy={dy} r={34} fill="none" stroke={POS} strokeOpacity={0.4} /></>}
    {fly > 0 && ddr(`M${FX},${FY} Q${(FX + BX) / 2},${FY - 160} ${BX},${Y0}`, fly, POS, 1.6)}
    {t >= bConv + 1.1 && t < b147 && <Rings x={FX} y={FY} t={t} at={bConv + 1.1} c={POS} R={180} n={2} />}
    <g {...pop(t, bConv + 0.6)}><Lb x={FX} y={FY + 330} s="25 → 1 copy" size={34} c={W(0.8)} /></g>
    <g {...pop(t, b147 - 0.5)}>
      <RateBars t={t} x={BX} y={Y0} gap={G} scale={SC} size={64} rows={[{ l: "All 25", v: SRC.all25, c: POS }, { l: "S&P 500", v: SRC.spx, c: W(0.9) }]} land={[b147, b137]} hl={t > bOne ? 0 : -1} />
    </g>
    <g opacity={one}><Bracket x0={BX + SRC.spx * SC} x1={BX + SRC.all25 * SC} y={Y0 + G + 70} e={one} c={POS} h={-14} />
      <line x1={BX + SRC.spx * SC} x2={BX + SRC.spx * SC} y1={Y0 + G - 20} y2={Y0 + G + 70} stroke={W(0.6)} strokeDasharray="3 5" />
      <line x1={BX + SRC.all25 * SC} x2={BX + SRC.all25 * SC} y1={Y0 + 20} y2={Y0 + G + 70} stroke={POS} strokeOpacity={0.6} strokeDasharray="3 5" /></g>
    <g opacity={one} transform={`translate(1560,${Y0 + G + 220}) scale(${t > bOne ? 0.9 + 0.1 * slam(t, bOne) : 1})`}><Big x={0} y={0} s={`+${SRC.plusPts.toFixed(1)}`} size={130} c={POS} /></g>
    <g opacity={one}><Lb x={1350} y={Y0 + G + 190} s="pt / yr" size={34} c={W(0.75)} a="end" /></g>
    <g {...pop(t, bFree)}><Pill x={1560} y={Y0 + G + 300} s="for free" size={34} /></g>
    {t > b147 + 0.7 && t < b147 + 2.2 && <Rings x={BX + SRC.all25 * SC + 90} y={Y0} t={t} at={b147 + 0.7} c={POS} R={160} n={2} />}
    {t > b137 + 0.7 && t < b137 + 2.2 && <Rings x={BX + SRC.spx * SC + 90} y={Y0 + G} t={t} at={b137 + 0.7} c="#fff" R={160} n={2} />}
    {t > bOne && <Rings x={1560} y={Y0 + G + 180} t={t} at={bOne} c={POS} R={200} n={2} />}
  </Svg>;
};

/** Fee rings: inner GOLD "2%" per year ring, outer coral "20%" of profits ring. */
const FeeRings: React.FC<{ t: number; x: number; y: number; e2: number; e20: number; s?: number; labels?: boolean }> = ({ t, x, y, e2, e20, s = 1, labels = true }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <TickRing x={0} y={0} r={150} t={t} n={50} major={5} c={GOLD} e={e2} spin={6} />
    {e2 > 0 && <circle r={150} fill="none" stroke={GOLD} strokeWidth={10} strokeOpacity={0.12} />}
    <g opacity={c01(e2 * 2)}><Big x={0} y={34} s={`${SRC.fee.mgmt}%`} size={110} c={GOLD} /></g>
    {labels && <g opacity={c01(e2 * 2 - 1)}><Lb x={0} y={84} s="a year" size={30} c={W(0.75)} /></g>}
    <circle r={225} fill="none" stroke={W(0.16)} strokeWidth={1.2} strokeDasharray="2 8" />
    {e20 > 0 && <>{dr(`M0,-225 A225,225 0 0 1 ${Math.cos(-Math.PI / 2 + 0.2 * Math.PI * 2) * 225},${Math.sin(-Math.PI / 2 + 0.2 * Math.PI * 2) * 225}`, e20, NEG, 14, { strokeOpacity: 0.25, strokeLinecap: "butt" })}
      {dr(`M0,-225 A225,225 0 0 1 ${Math.cos(-Math.PI / 2 + 0.2 * Math.PI * 2) * 225},${Math.sin(-Math.PI / 2 + 0.2 * Math.PI * 2) * 225}`, e20, NEG, 3)}
      <g opacity={c01(e20 * 2 - 0.6)}><Big x={250} y={-190} s={`${SRC.fee.perf}%`} size={84} c={NEG} a="start" />{labels && <Lb x={252} y={-140} s="of profits" size={30} c={W(0.75)} a="start" />}</g></>}
  </g>;

// ── fee · "hand that to an actual hedge fund": the +1.0 mint dot drifts to a "hedge fund" ring; "2%" GOLD ring on "two"; "20%" coral arc on "twenty".
export const Fee: React.FC<{ t: number; bFund: number; bTwo: number; bTw: number; bProf: number }> = ({ t, bFund, bTwo, bTw, bProf }) => {
  const mv = rp(t, 0.2, 1.4, EIO); const px = lerp(1500, 760, mv), py = lerp(300, 470, mv);
  return <Svg>
    <MiniField t={t} />
    <FeeRings t={t} x={760} y={480} e2={rp(t, bTwo, 0.8, EZ)} e20={rp(t, bTw, 0.8, EZ)} />
    <g opacity={rp(t, bFund, 0.4) * (1 - rp(t, bTwo - 0.1, 0.3))}><Pill x={760} y={480} s="hedge fund" size={36} /></g>
    <g opacity={1 - rp(t, bTwo, 0.5)}><circle cx={px} cy={py} r={14 + 2 * Math.sin(t * 5)} fill={POS} /><Lb x={px} y={py - 34} s={`+${SRC.plusPts.toFixed(1)}`} size={44} c={POS} /></g>
    {t > bTwo && <Rings x={760} y={480} t={t} at={bTwo} c={GOLD} R={260} n={2} />}
    <g {...pop(t, bProf)}>
      <Big x={1500} y={560} s={`${SRC.fee.mgmt} & ${SRC.fee.perf}`} size={130} c="#fff" />
      <Pill x={1500} y={650} s="hedge-fund fee" size={32} />
    </g>
    <g opacity={0.45}><RateBars t={t + 5} x={1260} y={860} gap={80} scale={22} size={44} rows={[{ l: "All 25", v: SRC.all25, c: POS }]} land={[0]} /></g>
  </Svg>;
};

// ── bil · "$1B" fund ring → particles stream into the "$20M / yr" counter (lands on "million", holds); "before any profit" pill.
export const Billion: React.FC<{ t: number; bBil: number; b20: number; bMil: number; bBefore: number; bCent: number }> = ({ t, bBil, b20, bMil, bBefore, bCent }) => {
  const v = count(t, b20, bMil - b20 + 0.35, 20); const landed = t >= bMil + 0.35; const st = rp(t, b20 - 0.3, 0.4);
  const P0 = [520, 470], P1 = [1380, 470];
  return <Svg>
    <MiniField t={t} />
    <TickRing x={P0[0]} y={P0[1]} r={200} t={t} n={100} major={10} c={W(0.5)} e={rp(t, 0, 0.8)} />
    <FeeRings t={t} x={P0[0]} y={P0[1]} e2={1} e20={1} s={0.5} labels={false} />
    <g {...pop(t, bBil)}><Big x={P0[0]} y={P0[1] + 290} s="$1B" size={120} /><Lb x={P0[0]} y={P0[1] + 340} s="fund" size={32} c={W(0.7)} /></g>
    {st > 0 && Array.from({ length: 26 }, (_, k) => { const u = ((t * 0.55 + k / 26) % 1); const x = lerp(P0[0] + 230, P1[0] - 160, u); const y = P0[1] - Math.sin(u * Math.PI) * 120 + Math.sin(k * 7.3) * 18;
      return <circle key={k} cx={x} cy={y} r={3.2} fill={GOLD} opacity={st * (0.3 + 0.7 * Math.sin(u * Math.PI))} />; })}
    {st > 0 && ddr(`M${P0[0] + 230},${P0[1]} Q${(P0[0] + P1[0]) / 2},${P0[1] - 240} ${P1[0] - 160},${P1[1]}`, st, GOLD, 1.2, { strokeOpacity: 0.5 })}
    <g opacity={st} transform={`translate(${P1[0]},${P1[1] + 40}) scale(${landed ? 0.9 + 0.1 * slam(t, bMil + 0.35) : 1})`}><Big x={0} y={0} s={`$${Math.round(v)}M`} size={170} c={landed ? GOLD : "#fff"} /></g>
    <g {...pop(t, bMil + 0.3)}><Lb x={P1[0]} y={P1[1] + 110} s="a year · in fees" size={36} c={W(0.8)} /></g>
    {landed && <Rings x={P1[0]} y={P1[1]} t={t} at={bMil + 0.35} c={GOLD} R={260} n={3} />}
    <g {...pop(t, bBefore)}><Pill x={P1[0]} y={P1[1] + 210} s="before any profit" size={34} /></g>
    {t > bCent && <Rings x={P1[0]} y={P1[1] + 210} t={t} at={bCent} c="#fff" R={180} n={2} />}
  </Svg>;
};

// ── y127 · three bars: All 25 14.7% / After 2% fee 12.7% (coral, left of the dashed S&P line) / S&P 500 13.7%; the 2% GOLD chunk is eaten;
//    flip: "beat" bracket (mint) on "beating", the fee bar's coral ✕ on "losing".
export const AfterFee: React.FC<{ t: number; bTw: number; bBeat: number; bLose: number }> = ({ t, bTw, bBeat, bLose }) => {
  const BX = 760, SC = 54, Y0 = 300, G = 150; const eat = rp(t, bTw - 0.9, 0.9, EIO); const xs = (v: number) => BX + v * SC;
  const beat = rp(t, bBeat, 0.5, EZ), lose = rp(t, bLose, 0.5, EZ);
  return <Svg>
    <MiniField t={t} />
    <RateBars t={t} x={BX} y={Y0} gap={G} scale={SC} size={60} ref={{ v: SRC.spx, l: "", at: 0 }}
      rows={[{ l: "All 25", v: SRC.all25, c: POS }, { l: "After 2% fee", v: SRC.after2pct, c: NEG }, { l: "S&P 500", v: SRC.spx, c: W(0.9) }]} land={[0, bTw - 0.3, 0.15]} hl={t > bLose ? 1 : -1} />
    {/* the 2% chunk: GOLD ring slides from the All-25 bar end down to row 2 and bites 14.7 → 12.7 */}
    <g opacity={c01(eat * 3) * (1 - rp(t, bTw + 0.8, 0.5))}>
      <rect x={xs(SRC.after2pct)} y={lerp(Y0, Y0 + G, eat) - 20} width={SC * SRC.fee.mgmt} height={40} rx={4} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={2} strokeDasharray="5 6" />
      <Lb x={xs(SRC.after2pct) + SC} y={lerp(Y0, Y0 + G, eat) - 34} s={`−${SRC.fee.mgmt}%`} size={36} c={GOLD} />
    </g>
    <g opacity={beat * (1 - 0.6 * lose)}><Bracket x0={xs(SRC.spx)} x1={xs(SRC.all25)} y={Y0 - 50} e={beat} c={POS} />
      <Lb x={(xs(SRC.spx) + xs(SRC.all25)) / 2} y={Y0 - 66} s="beat" size={34} c={POS} /></g>
    <g opacity={lose}><Bracket x0={xs(SRC.after2pct)} x1={xs(SRC.spx)} y={Y0 + G + 46} e={lose} c={NEG} h={-14} />
      <Lb x={(xs(SRC.after2pct) + xs(SRC.spx)) / 2} y={Y0 + G + 92} s="lose" size={34} c={NEG} /></g>
    <Cross x={1770} y={Y0 + G} e={lose} r={42} />
    {t > bLose && <Rings x={1770} y={Y0 + G} t={t} at={bLose} c={NEG} R={160} n={2} />}
    <g {...pop(t, bTw + 0.6)}><Pill x={960} y={840} s="2% fee only" size={32} /></g>
    <Lb x={xs(SRC.spx)} y={Y0 + G * 2 + 110} s="S&P line" size={28} c={W(0.6)} />
  </Svg>;
};

// ── boat · the "+1.0" flies off the bar and becomes a boat: thin hull (3 strokes) rocking on layered sine waves; GOLD "2%" sun; sparkles on "nice".
export const Boat: React.FC<{ t: number; bBec: number; bBoat: number; bNice: number }> = ({ t, bBec, bBoat, bNice }) => {
  const fly = rp(t, bBec, 0.9, EIO); const bt = rp(t, bBoat - 0.3, 0.8, EZ); const BXp = 960, WY = 700;
  const yb = WY - 14 + 10 * Math.sin(t * 1.8); const rot = 4 * Math.sin(t * 1.4);
  const hull = `M-170,-10 L170,-10 Q140,60 0,62 Q-140,60 -170,-10 Z`; const mast = `M0,-10 L0,-250`; const sail = `M10,-240 L10,-30 L150,-30 Z M-10,-210 L-10,-30 L-120,-30 Z`;
  const ox = lerp(560, BXp, fly), oy = lerp(300, yb - 150, fly);
  return <Svg>
    {[0, 1, 2].map((k) => <path key={k} d={path(wavePts(120, 1800, WY + 40 + k * 46, 14 - k * 3, 0.012 + k * 0.003, t * (1.6 - k * 0.3) + k))} fill="none" stroke={TEAL} strokeOpacity={0.6 - k * 0.15} strokeWidth={2 - k * 0.4} />)}
    <TickRing x={1520} y={260} r={90} t={t} n={50} major={5} c={GOLD} spin={8} />
    <Big x={1520} y={290} s={`${SRC.fee.mgmt}%`} size={80} c={GOLD} />
    <g transform={`translate(${BXp},${yb}) rotate(${rot})`}><Glow d={hull} c="#fff" sw={2.4} e={bt} /><Glow d={mast} c="#fff" sw={2} e={c01(bt * 1.4 - 0.2)} /><Glow d={sail} c={GOLD} sw={2} e={c01(bt * 1.6 - 0.5)} /></g>
    <g opacity={1 - rp(t, bBoat + 0.2, 0.4)}><circle cx={ox} cy={oy} r={14} fill={POS} /><Big x={ox} y={oy - 30} s={`+${SRC.plusPts.toFixed(1)}`} size={84} c={POS} /></g>
    <g {...pop(t, bBoat + 0.2)}><Pill x={BXp + 260} y={yb - 220} s={`+${SRC.plusPts.toFixed(1)} pt / yr`} size={32} /></g>
    {[[-220, -260], [230, -320], [-300, -120], [330, -140], [0, -330]].map(([dx, dy], k) => <Sparkle key={k} x={BXp + dx} y={yb + dy} t={t} at={bNice + k * 0.08} s={22} />)}
    <MiniField t={t} />
  </Svg>;
};

// ── hook · "forget the crowd": links to the centre fade, the field dims; "the greatest investor alive": one node lights GOLD; "?" rises beside it.
export const Hook04: React.FC<{ t: number; bForget: number; bGreat: number; bAlive: number }> = ({ t, bForget, bGreat, bAlive }) => {
  const fade = rp(t, bForget, 0.6); const g = rp(t, bGreat, 0.4); const p = legendPos(BUF, 820, 480, 320, t, 2);
  return <Svg>
    <Legends25 t={t} x={820} y={480} R={320} lines={{ to: [820, 480], e: 1 - fade, c: POS }} col={(i) => (i === BUF && g > 0 ? GOLD : undefined)} hl={g > 0 ? BUF : -1} dim={lerp(1, 0.3, fade)} />
    <g opacity={1 - 0.7 * rp(t, bGreat, 0.5)}><circle cx={820} cy={480} r={16 + 3 * Math.sin(t * 4)} fill={POS} /><Lb x={820} y={560} s="the crowd" size={34} c={W(0.8)} />
      <Cross x={820} y={480} e={rp(t, bForget, 0.5)} r={52} /></g>
    {g > 0 && <Rings x={p.x} y={p.y} t={t} at={bGreat} c={GOLD} R={160} n={3} />}
    <g opacity={g}><line x1={p.x} y1={p.y} x2={1400} y2={300} stroke={GOLD} strokeWidth={1.4} strokeDasharray="3 6" /><Pill x={1400} y={300} s="the greatest" size={36} /></g>
    {t > bAlive && <QMark t={t} at={bAlive} x={1480} y={560} size={260} fs={false} />}
  </Svg>;
};
void TEAL; void Rays; void display; void C; void pct; void rng;
