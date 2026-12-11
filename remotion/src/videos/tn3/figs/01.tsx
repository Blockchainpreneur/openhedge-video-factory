// TN3 v1 · 01_cold — the first 24 s: hectic, an event every ~0.8 s, every one on a spoken word. NO failure imagery, no offer, no CTA.
// Numbers: only 100, 4, 400 (SRC.table) and +8.91% (SRC.res.agent.pct, "his backtest · EURUSD H1"). Table cells are neutral (outline/shimmer only).
// Shared glyphs exported for 02/03: burst, slamK, rr, IARing, BotG, Thumb, CellHit.
import React from "react";
import { Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { TEAL } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Scene } from "../../bots3/figs/03";
import { QTable, ACT, ACT_COL, pct } from "../kit";
import { SRC } from "../data";

type B = Record<string, number>;
const G = (x: number) => Math.max(0.05, x);
/** expanding rings that START at r0 (keep r0 > half the width of any number/pill at the centre, so nothing crosses it). */
export const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3, r0 = R * 0.3) => t >= at && t < at + 1.1 ? <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g> : null;
/** slam scale: 1 before, overshoot then settle to 1 after `at`. */
export const slamK = (t: number, at: number) => (t < at ? 1 : 0.9 + 0.1 * slam(t, at));
/** rounded-rect path (for draw-on with dr/Glow). */
export const rr = (x: number, y: number, w: number, h: number, r: number) => `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`;
const FULL = 1.08; // QTable rows reach full opacity only for e >= (rows+5)/rows

/** Monogram ring "IA" (Ignacio Ayago) — never a photo. */
export const IARing: React.FC<{ t: number; x: number; y: number; r: number; e?: number; o?: number }> = ({ t, x, y, r, e = 1, o = 1 }) => <g opacity={o * c01(e * 3)}>
  <TickRing x={x} y={y} r={r * 1.16} t={t} n={72} major={6} c={GOLD} o={0.55} e={e} spin={10} />
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${c01(e * 1.4)} 1`} />
  <circle cx={x} cy={y} r={r * 1.32} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="5 9" strokeDashoffset={-t * 18} />
  <circle cx={x + Math.cos(t * 1.7) * r * 1.32} cy={y + Math.sin(t * 1.7) * r * 1.32} r={Math.max(4, r * 0.05)} fill={GOLD} />
  <text x={x} y={y + r * 0.3} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={r * 0.86} fill="#fff" opacity={c01(e * 2 - 0.6)} letterSpacing="0.02em">IA</text>
</g>;

/** Thin-line bot glyph drawn part by part (e 0..1). eyes = eye light 0..1; slot = dashed empty memory slot on the chest 0..1. */
export const BotG: React.FC<{ t: number; x: number; y: number; s?: number; e?: number; eyes?: number; slot?: number; c?: string; chest?: React.ReactNode }> = ({ t, x, y, s = 1, e = 1, eyes = 0, slot = 0, c = "#fff", chest }) => {
  const k = (i: number) => c01(e * 5 - i); const bob = 4 * Math.sin(t * 2.4);
  return <g transform={`translate(${x},${y + bob}) scale(${s})`}>
    <Glow d={rr(-95, -150, 190, 130, 26)} c={c} sw={3} e={k(0)} />
    <Glow d="M0,-150 V-196" c={c} sw={3} e={k(1)} />
    <circle cx={0} cy={-206} r={11} fill="none" stroke={GOLD} strokeWidth={3} opacity={k(1)} />
    <Glow d={rr(-120, -4, 240, 190, 24)} c={c} sw={3} e={k(2)} />
    <Glow d="M-120,40 L-175,110 M120,40 L175,110" c={c} sw={3} e={k(3)} />
    <Glow d="M-60,186 V226 M60,186 V226" c={c} sw={3} e={k(4)} />
    {[-40, 40].map((ex) => <g key={ex}><circle cx={ex} cy={-86} r={15} fill="none" stroke={c} strokeWidth={3} opacity={k(1)} />
      <circle cx={ex} cy={-86} r={8} fill={POS} opacity={eyes * (0.75 + 0.25 * Math.sin(t * 5))} /><circle cx={ex} cy={-86} r={24} fill={POS} opacity={0.18 * eyes} /></g>)}
    {slot > 0 && <rect x={-70} y={34} width={140} height={110} rx={12} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 20} opacity={slot} />}
    {chest}
  </g>;
};

/** Corner QTable thumbnail (the persistent motif). Neutral cells only. */
export const Thumb: React.FC<{ t: number; x?: number; y?: number; o?: number }> = ({ t, x = 70, y = 40, o = 1 }) => <g opacity={o}>
  <QTable t={t} x={x} y={y} w={120} h={130} rows={12} e={1.5} headers={false} hl={Math.floor(t * 2) % 12} hlE={0.5} />
</g>;

/** outline-only cell highlight (NOT a value). */
export const CellHit: React.FC<{ t: number; x: number; y: number; w: number; h: number; at: number; c?: string }> = ({ t, x, y, w, h, at, c = GOLD }) => { const k = rp(t, at, 0.25, EZ); if (k <= 0) return null;
  return <g opacity={k}><rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={c} strokeWidth={4} /><rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={8} fill="none" stroke={c} strokeOpacity={0.22} strokeWidth={14} />{burst(t, at, x + w / 2, y + h / 2, c, 120, 2)}</g>; };

const Headers: React.FC<{ t: number; x: number; y: number; w: number; at: number; size?: number }> = ({ t, x, y, w, at, size = 34 }) => <g>
  {ACT.map((a, i) => { const k = rp(t, at + i * 0.08, 0.3, EZ); return <g key={a} opacity={k} transform={`translate(${x + (i + 0.5) * (w / 4)},${y + (1 - k) * 20})`}>
    <text textAnchor="middle" fill={ACT_COL[i]} fontFamily={display} fontSize={size} letterSpacing="0.06em">{a}</text></g>; })}
</g>;

// ───────── q1 · the table draws row by row; "100" rows and "4" columns slam ─────────
const T1 = { x: 600, y: 160, w: 720, h: 640 };
export const Q1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.02, 1.5, (x) => x) * FULL; const n100 = Math.round(count(t, 0, G(b.hundred), 100)); const drawn = Math.min(100, Math.round(100 * e / FULL));
  const brk = rp(t, b.rows, 0.4, EIO), brk2 = rp(t, b.columns, 0.4, EIO);
  return <Scene t={t} seed={31}>
    <TickRing x={960} y={480} r={470} t={t} n={140} major={10} c={GOLD} o={0.22} e={rp(t, 0, 1)} spin={6} />
    <QTable t={t} {...T1} e={e} headers={false} />
    <Headers t={t} x={T1.x} y={T1.y - 22} w={T1.w} at={b.four} />
    {/* row cursor while drawing */}
    {drawn < 100 && <line x1={T1.x - 20} x2={T1.x + T1.w + 20} y1={T1.y + T1.h * drawn / 100} y2={T1.y + T1.h * drawn / 100} stroke={GOLD} strokeWidth={3} opacity={0.9} />}
    {/* left bracket = rows */}
    {dr(`M${T1.x - 40},${T1.y} H${T1.x - 60} V${T1.y + T1.h} H${T1.x - 40}`, brk, W(0.7), 3)}
    <g transform={`translate(340,430) scale(${slamK(t, b.hundred)})`}><Big x={0} y={40} s={String(n100)} size={150} c="#fff" /></g>
    <g opacity={rp(t, b.rows, 0.3)}><Pill x={340} y={560} s="rows" size={40} /></g>
    {burst(t, b.hundred, 340, 400, "#fff", 200, 3, 170)}
    {/* top bracket = columns */}
    {dr(`M${T1.x},${T1.y - 70} V${T1.y - 86} H${T1.x + T1.w} V${T1.y - 70}`, brk2, W(0.7), 3)}
    <g opacity={rp(t, b.four - 0.05, 0.2)} transform={`translate(1600,430) scale(${slamK(t, b.four)})`}><Big x={0} y={40} s={String(SRC.table.cols)} size={150} c={POS} /></g>
    <g opacity={rp(t, b.columns, 0.3)}><Pill x={1600} y={560} s="columns" size={40} bg={POS} /></g>
    {burst(t, b.four, 1600, 400, POS, 200, 3, 130)}
    {t >= b.four && <Rays x={1600} y={400} t={t} at={b.four} c={POS} n={16} r0={90} r1={120} />}
  </Scene>;
};

// ───────── q2 · the table collapses into a brain-ring (line art), table at the centre ─────────
export const Q2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 480; const k = rp(t, 0.02, 0.8, EIO); const s = lerp(1, 0.4, k);
  const rings = [210, 262, 318]; const ap = [0.3, b.whole, b.whole + 0.25];
  return <Scene t={t} seed={32}>
    {rings.map((r, i) => { const e = rp(t, ap[i], 0.5, EZ); return <g key={i}><circle cx={cx} cy={cy} r={r} fill="none" stroke={i === 2 ? GOLD : POS} strokeWidth={2.2} strokeOpacity={0.6} pathLength={1} strokeDasharray={`${e} 1`} transform={`rotate(${-90 + i * 40 + t * (6 + i * 3)} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={i === 2 ? GOLD : POS} strokeWidth={12} strokeOpacity={0.06 * e} /></g>; })}
    <TickRing x={cx} y={cy} r={350} t={t} n={120} major={10} c={GOLD} o={0.6} e={rp(t, b.brain - 0.2, 0.6)} spin={10} />
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283 + t * 0.3; const e = rp(t, b.whole + i * 0.03, 0.3); return <line key={i} x1={cx + Math.cos(a) * 160} y1={cy + Math.sin(a) * 160} x2={cx + Math.cos(a) * lerp(160, 205, e)} y2={cy + Math.sin(a) * lerp(160, 205, e)} stroke={W(0.45)} strokeWidth={1.6} />; })}
    {[0, 1, 2].map((j) => { const a = t * (1.2 + j * 0.4) + j * 2.1; const r = rings[j]; return <circle key={j} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={7} fill={j === 2 ? GOLD : POS} opacity={rp(t, ap[j], 0.3)} />; })}
    <g transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}><QTable t={t} {...T1} e={FULL} headers={false} /></g>
    {burst(t, b.whole, cx, cy, POS, 330, 3)}{burst(t, b.brain, cx, cy, GOLD, 380, 3)}
    <g opacity={rp(t, b.brain, 0.25)} transform={`translate(${cx},840) scale(${slamK(t, b.brain)}) translate(${-cx},-840)`}><Pill x={cx} y={840} s="the whole brain" size={48} bg={GOLD} /></g>
    <g opacity={rp(t, b.whole, 0.3)}><Lb x={cx} y={110} s="100 × 4" size={40} c={W(0.7)} /></g>
  </Scene>;
};

// small brain-ring (q3 onwards, the hand-off)
const MiniBrain: React.FC<{ t: number; x: number; y: number; r: number; o?: number }> = ({ t, x, y, r, o = 1 }) => <g opacity={o}>
  {[0.66, 0.83, 1].map((f, i) => <circle key={i} cx={x} cy={y} r={r * f} fill="none" stroke={i === 2 ? GOLD : POS} strokeWidth={1.8} strokeOpacity={0.55} strokeDasharray={i === 1 ? "6 8" : undefined} strokeDashoffset={-t * 14} />)}
  <TickRing x={x} y={y} r={r * 1.1} t={t} n={72} major={6} c={GOLD} o={0.5} spin={10} />
  <QTable t={t} x={x - r * 0.42} y={y - r * 0.48} w={r * 0.84} h={r * 0.96} rows={30} e={1.3} headers={false} />
  <circle cx={x + Math.cos(t * 1.8) * r} cy={y + Math.sin(t * 1.8) * r} r={6} fill={GOLD} />
</g>;

// ───────── q3 · EURUSD · H1 → +8.91% (his backtest), lands on "percent" ─────────
export const Q3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const to = SRC.res.agent.pct; const v = count(t, b.eight, G(b.land - b.eight), to); const landed = t >= b.land; const shown = rp(t, b.up, 0.3);
  const mv = rp(t, 0, 0.6, EIO); const bx = lerp(960, 330, mv), by = lerp(480, 430, mv), br = lerp(330, 150, mv);
  const fin = rp(t, 0.15, G(b.finished - 0.15), (x) => x); const X0 = 640, X1 = 1560, BY = 300;
  return <Scene t={t} seed={33}>
    <MiniBrain t={t} x={bx} y={by} r={br} />
    {/* period bar (no values): start → finish, the dot reaches the flag on "finished" */}
    <line x1={X0} x2={X1} y1={BY} y2={BY} stroke={W(0.3)} strokeWidth={2} strokeDasharray="4 8" opacity={rp(t, 0.1, 0.3)} />
    <line x1={X0} x2={lerp(X0, X1, fin)} y1={BY} y2={BY} stroke={GOLD} strokeWidth={3} />
    <circle cx={lerp(X0, X1, fin)} cy={BY} r={9} fill={GOLD} opacity={rp(t, 0.1, 0.3)} />
    <g opacity={rp(t, b.finished, 0.25)}>{dr(`M${X1},${BY} V${BY - 70} L${X1 + 46},${BY - 56} L${X1},${BY - 42}`, rp(t, b.finished, 0.35), GOLD, 3)}</g>
    {burst(t, b.finished, X1, BY, GOLD, 140, 2)}
    <g opacity={rp(t, b.euro, 0.25)} transform={`translate(1100,190) scale(${slamK(t, b.euro)}) translate(-1100,-190)`}><Pill x={1100} y={190} s={`${SRC.test.pair} · ${SRC.test.tf}`} size={46} bg={GOLD} /></g>
    {burst(t, b.euro, 1100, 190, GOLD, 180, 2)}
    {/* hand-off: dashed link brain → counter */}
    <path d={`M${bx + br + 20},${by} C${bx + br + 200},${by} 760,560 840,540`} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="5 10" strokeDashoffset={-t * 30} opacity={shown} />
    <g opacity={shown} transform={`translate(1110,580) scale(${landed ? slamK(t, b.land) : 1})`}><Big x={0} y={0} s={pct(v, 2, true)} size={150} c={landed ? POS : W(0.85)} /></g>
    {landed && <>{burst(t, b.land, 1110, 530, POS, 40, 3, 285)}<Rays x={1110} y={530} t={t} at={b.land} c={POS} n={20} r0={170} r1={120} /></>}
    <g opacity={rp(t, b.land + 0.15, 0.3)}><Pill x={1110} y={720} s="his backtest" size={40} /></g>
  </Scene>;
};

// ───────── q4 · ChatGPT bubble struck, neural net struck; a plain table remains ─────────
const NET = [[0, 4], [1, 5], [2, 3]] as const;
const netPts = (x: number, y: number) => NET.map(([li, n]) => Array.from({ length: n }, (_, j) => [x - 150 + li * 150, y + (j - (n - 1) / 2) * 62] as const));
export const Q4: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = 470, by = 430, nx = 1450, ny = 430; const e1 = rp(t, 0, 0.45, EIO), s1 = rp(t, b.s1, 0.3, EIO), e2 = rp(t, b.no2, 0.5, EIO), s2 = rp(t, b.s2, 0.3, EIO);
  const bub = `M${bx - 150},${by - 110} H${bx + 150} A30,30 0 0 1 ${bx + 180},${by - 80} V${by + 40} A30,30 0 0 1 ${bx + 150},${by + 70} H${bx - 40} L${bx - 100},${by + 130} V${by + 70} H${bx - 150} A30,30 0 0 1 ${bx - 180},${by + 40} V${by - 80} A30,30 0 0 1 ${bx - 150},${by - 110} Z`;
  const P = netPts(nx, ny);
  return <Scene t={t} seed={34}>
    <g opacity={1 - 0.55 * s1}>
      <Glow d={bub} c="#fff" sw={3} e={e1} />
      {[-60, 0, 60].map((dx, i) => <circle key={i} cx={bx + dx} cy={by - 20 + 6 * Math.sin(t * 6 + i)} r={12} fill="#fff" opacity={rp(t, 0.25 + i * 0.06, 0.2)} />)}
    </g>
    <g opacity={rp(t, 0.1, 0.3)}><Lb x={bx} y={by + 210} s="ChatGPT" size={40} c="#fff" /></g>
    {s1 > 0 && <line x1={bx - 230} y1={by + 170} x2={lerp(bx - 230, bx + 230, s1)} y2={lerp(by + 170, by - 170, s1)} stroke={C.peach} strokeWidth={10} strokeLinecap="round" />}
    {burst(t, b.s1, bx, by, C.peach, 240, 2)}
    <g opacity={e2 * (1 - 0.55 * s2)}>
      {P[0].flatMap((a, i) => P[1].map((c, j) => <line key={`a${i}${j}`} x1={a[0]} y1={a[1]} x2={lerp(a[0], c[0], e2)} y2={lerp(a[1], c[1], e2)} stroke={W(0.35)} strokeWidth={1.4} />))}
      {P[1].flatMap((a, i) => P[2].map((c, j) => <line key={`b${i}${j}`} x1={a[0]} y1={a[1]} x2={lerp(a[0], c[0], e2)} y2={lerp(a[1], c[1], e2)} stroke={W(0.35)} strokeWidth={1.4} />))}
      {P.flat().map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={13} fill="rgba(4,9,13,0.8)" stroke={i % 3 ? "#fff" : TEAL} strokeWidth={3} />)}
    </g>
    <g opacity={rp(t, b.no2 + 0.1, 0.3)}><Lb x={nx} y={ny + 210} s="neural network" size={40} c="#fff" /></g>
    {s2 > 0 && <line x1={nx - 230} y1={ny + 170} x2={lerp(nx - 230, nx + 230, s2)} y2={lerp(ny + 170, ny - 170, s2)} stroke={C.peach} strokeWidth={10} strokeLinecap="round" />}
    {burst(t, b.s2, nx, ny, C.peach, 240, 2)}
    {/* what remains: the plain table, breathing */}
    <g transform={`translate(960,450) scale(${(0.96 + 0.03 * Math.sin(t * 3)) * slamK(t, b.s2 + 0.3)}) translate(-960,-450)`}><QTable t={t} x={840} y={290} w={240} h={320} rows={40} e={1.2} headers={false} hl={Math.floor(t * 3) % 40} hlE={0.45} /></g>
    <g opacity={rp(t, b.s2 + 0.3, 0.3)}><Pill x={960} y={700} s="a table" size={44} bg={POS} /></g>
  </Scene>;
};

// ───────── q5 · "his backtest" slams forward; a not-mine arrow to the IA ring + source tag ─────────
export const Q5: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const fly = rp(t, 0, 0.5, EIO); const arr = rp(t, b.not, 0.45, EIO); const tag = rp(t, b.mine, 0.35, EZ);
  return <Scene t={t} seed={35}>
    {/* the result card, shrinking out of q3 */}
    <g opacity={lerp(1, 0.55, fly)} transform={`translate(${lerp(1110, 700, fly)},${lerp(580, 300, fly)}) scale(${lerp(1, 0.5, fly)})`}>
      <rect x={-300} y={-130} width={600} height={190} rx={22} fill="rgba(4,9,13,0.6)" stroke={W(0.4)} strokeWidth={2} />
      <Big x={0} y={10} s={pct(SRC.res.agent.pct, 2, true)} size={140} c={POS} /></g>
    <g opacity={rp(t, b.backtest - 0.05, 0.2)} transform={`translate(700,470) scale(${slamK(t, b.backtest) * 1.0})`}><Pill x={0} y={0} s="his backtest" size={66} bg={GOLD} /></g>
    {t >= b.backtest && <Rays x={700} y={470} t={t} at={b.backtest} c={GOLD} n={14} r0={250} r1={60} />}
    <IARing t={t} x={1450} y={430} r={150} e={rp(t, 0.25, 0.8, EIO)} />
    <path d="M920,470 C1060,470 1150,440 1270,435" fill="none" stroke={W(0.75)} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${arr} 1`} />
    {arr >= 1 && <path d="M1248,415 L1276,435 L1248,458" fill="none" stroke={W(0.75)} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
    {[0, 1, 2].map((i) => { const u = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={lerp(920, 1270, u)} cy={470 - 30 * Math.sin(u * Math.PI) * 0.5} r={6} fill={GOLD} opacity={arr * Math.sin(u * Math.PI)} />; })}
    {/* source tag glyph */}
    <g opacity={tag} transform={`translate(1450,${650 + (1 - tag) * 30})`}>
      <path d="M-120,-36 H90 L124,0 L90,36 H-120 Z" fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} /><circle cx={92} cy={0} r={7} fill={GOLD} />
      <text x={-12} y={11} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>source</text></g>
    <g opacity={rp(t, b.mine, 0.25)} transform={`translate(700,640) scale(${slamK(t, b.mine)})`}><Pill x={0} y={0} s="not mine" size={44} /></g>
    {burst(t, b.mine, 1450, 430, GOLD, 260, 3)}
  </Scene>;
};

// ───────── q6 · IA ring + "Ignacio Ayago"; the bot draws line by line ─────────
export const Q6: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const be = rp(t, b.built, G(b.bot - b.built), (x) => x); const link = rp(t, b.built, 0.5, EIO);
  return <Scene t={t} seed={36}>
    <IARing t={t} x={560} y={400} r={170} e={rp(t, 0, 0.7, EIO)} />
    <g opacity={rp(t, b.ayago, 0.25)} transform={`translate(560,690) scale(${slamK(t, b.ayago)})`}><Pill x={0} y={0} s={SRC.creator.name} size={48} bg={GOLD} /></g>
    {burst(t, b.ayago, 560, 400, GOLD, 280, 3)}
    <path d="M770,400 C900,330 1080,330 1180,380" fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 30} pathLength={1} opacity={link} />
    <g opacity={1 - rp(t, b.bot, 0.4)}><circle cx={1380} cy={430} r={290} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 12" strokeDashoffset={-t * 24} /><TickRing x={1380} y={430} r={310} t={t} n={90} major={9} c={POS} o={0.4} e={rp(t, 0.1, 0.8)} spin={12} /></g>
    <BotG t={t} x={1380} y={430} s={1.15} e={be} eyes={rp(t, b.bot, 0.3)} chest={<g opacity={rp(t, b.bot - 0.2, 0.3)}><QTable t={t} x={-60} y={30} w={120} h={130} rows={16} e={1.4} headers={false} /></g>} />
    {burst(t, b.bot, 1380, 380, POS, 300, 3, 280)}
    <g opacity={rp(t, b.bot, 0.25)}><Pill x={1380} y={790} s="his bot" size={40} bg={POS} /></g>
  </Scene>;
};

// ───────── q7 · loop: trade → a table cell lights (neutral outline) → trade ─────────
export const Q7: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const tx = 520, ty = 460, qx = 1180, qy = 250, qw = 440, qh = 420, rows = 20; const lp = rp(t, b.learns, 0.6, EIO);
  const top = `M${tx + 120},${ty - 60} C${tx + 300},${ty - 260} ${qx - 200},${qy - 40} ${qx - 30},${qy + 80}`;
  const bot = `M${qx - 30},${qy + qh - 60} C${qx - 220},${qy + qh + 140} ${tx + 260},${ty + 260} ${tx + 110},${ty + 80}`;
  const u = (t * 0.7) % 1; const cell = (r: number, c: number) => ({ x: qx + c * qw / 4 + 2, y: qy + r * qh / rows, w: qw / 4 - 4, h: qh / rows });
  const c1 = cell(7, 1), c2 = cell(13, 3);
  return <Scene t={t} seed={37}>
    {/* trade node: a candle + arrow in a ring */}
    <g transform={`translate(${tx},${ty}) scale(${slamK(t, b.own)})`}>
      <circle r={130} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      <circle r={150 + 6 * Math.sin(t * 3)} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 8" />
      <line x1={-30} x2={-30} y1={-80} y2={70} stroke={W(0.7)} strokeWidth={3} /><rect x={-50} y={-40} width={40} height={80} rx={4} fill="none" stroke={POS} strokeWidth={3} />
      <path d="M30,50 L30,-60 M8,-36 L30,-60 L52,-36" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g opacity={rp(t, b.own, 0.25)}><Pill x={tx} y={ty + 220} s="its own trades" size={40} /></g>
    {burst(t, b.own, tx, ty, "#fff", 220, 2)}
    <Glow d={top} c={GOLD} sw={3} e={lp} /><Glow d={bot} c={TEAL} sw={3} e={rp(t, b.learns + 0.3, 0.6, EIO)} />
    <QTable t={t} x={qx} y={qy} w={qw} h={qh} rows={rows} e={1.3} headers={false} />
    <CellHit t={t} {...c1} at={b.trades} />
    <CellHit t={t} {...c2} at={b.trades + 0.6} c={TEAL} />
    {lp >= 1 && <circle cx={lerp(tx + 120, qx - 30, u)} cy={lerp(ty - 60, qy + 80, u) - 120 * Math.sin(u * Math.PI)} r={9} fill={GOLD} />}
    <g opacity={rp(t, b.learns, 0.25)}><Pill x={qx + qw / 2} y={qy - 60} s="learns" size={44} bg={GOLD} /></g>
  </Scene>;
};

// ───────── q8 · open the brain: push into the table, a magnifier lens, cells light one by one ─────────
export const Q8: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const push = rp(t, b.open, 0.9, EIO); const s = lerp(1, 1.55, push); const lx = 960, ly = 470, R = 250; const lens = rp(t, b.brain, 0.45, EZ);
  const cw = 104, ch = 66, gx = lx - 2 * cw, gy = ly - 2.5 * ch; const hits = [{ r: 1, c: 1, at: b.cell1 }, { r: 2, c: 2, at: b.by }, { r: 3, c: 0, at: b.cell2 }];
  return <Scene t={t} seed={38}>
    <g opacity={1 - 0.6 * lens} transform={`translate(${lx},${ly}) scale(${s}) translate(${-lx},${-ly})`}><QTable t={t} x={620} y={140} w={680} h={660} e={FULL} headers={false} /></g>
    <defs><clipPath id="q8lens"><circle cx={lx} cy={ly} r={R * lens} /></clipPath></defs>
    <circle cx={lx} cy={ly} r={R * lens} fill="rgba(4,9,13,0.88)" />
    <g clipPath="url(#q8lens)">
      {[0, 1, 2, 3].map((c) => <rect key={`h${c}`} x={gx + c * cw + 6} y={gy - 26} width={cw - 12} height={8} rx={4} fill={ACT_COL[c]} opacity={0.85} />)}
      {Array.from({ length: 5 }, (_, r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={gx + c * cw + 4} y={gy + r * ch + 4} width={cw - 8} height={ch - 8} rx={8} fill={W(0.04)} stroke={W(0.4)} strokeWidth={2} />))}
      <rect x={gx} y={gy + ((t * 0.5) % 1) * 5 * ch - 6} width={4 * cw} height={12} fill={GOLD} fillOpacity={0.1} />
    </g>
    {hits.map((h, i) => <CellHit key={i} t={t} x={gx + h.c * cw + 4} y={gy + h.r * ch + 4} w={cw - 8} h={ch - 8} at={h.at} c={i === 1 ? TEAL : GOLD} />)}
    <g opacity={lens}>
      <circle cx={lx} cy={ly} r={R * lens} fill="none" stroke="#fff" strokeWidth={5} /><circle cx={lx} cy={ly} r={R * lens + 14} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={16} />
      <line x1={lx + R * 0.72} y1={ly + R * 0.72} x2={lx + R * 1.1} y2={ly + R * 1.1} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={lens} />
    </g>
    <TickRing x={lx} y={ly} r={R + 36} t={t} n={90} major={9} c={GOLD} o={0.5 * lens} spin={-12} />
    <g opacity={rp(t, b.open, 0.25)}><Pill x={330} y={200} s="open the brain" size={42} bg={GOLD} /></g>
    <g opacity={rp(t, b.cell2, 0.25)} transform={`translate(1560,780) scale(${slamK(t, b.cell2)})`}><Pill x={0} y={0} s="cell by cell" size={46} /></g>
  </Scene>;
};

// ───────── q9 · 400 numbers + "?" over the table ─────────
export const Q9: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = Math.round(count(t, 0.05, G(b.hundred - 0.05), SRC.table.cells)); const landed = t >= b.hundred;
  return <Scene t={t} seed={39}>
    <g opacity={1 - 0.35 * rp(t, b.learn, 0.4)}><QTable t={t} x={770} y={170} w={380} h={600} rows={100} e={FULL} headers={false} /></g>
    {/* shimmer sweep on "numbers" (motion only, not values) */}
    {t >= b.numbers && <rect x={760} y={170 + c01((t - b.numbers) / 0.8) * 600 - 30} width={400} height={60} fill={GOLD} opacity={0.14 * (1 - c01((t - b.numbers) / 0.8))} />}
    <g transform={`translate(380,470) scale(${landed ? slamK(t, b.hundred) : 1})`} opacity={rp(t, 0, 0.2)}><Big x={0} y={50} s={String(v)} size={160} c={landed ? "#fff" : W(0.8)} /></g>
    {burst(t, b.hundred, 380, 420, "#fff", 240, 3, 180)}
    <g opacity={rp(t, b.four, 0.3)}><Lb x={380} y={610} s="100 × 4" size={40} c={W(0.7)} /></g>
    <g opacity={rp(t, b.numbers, 0.3)}><Pill x={380} y={700} s="numbers" size={40} /></g>
    <g opacity={rp(t, b.learn, 0.3)}><QMark t={t} at={b.learn} x={1500} y={440} size={360} fs={false} /></g>
    {burst(t, b.learn, 1500, 440, C.peach, 320, 3)}
    <g opacity={rp(t, b.trade, 0.25)}><Pill x={1500} y={760} s="learn to trade?" size={44} bg={GOLD} /></g>
  </Scene>;
};
export { EZ, ACT, Svg };
