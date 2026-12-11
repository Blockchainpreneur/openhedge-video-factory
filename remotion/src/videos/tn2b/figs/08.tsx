// TN2b · 08_finale — recap checklist (push · box · 1-2-3 · trap · locked stop) → the bookbinder returns → globe + TOP 5 · 12× + his board row → P & B → "?" → "!" → DISCIPLINE.
// Figures only from SRC: topFive 12 ("TOP 5 · 12×", never wins), board2026[0] (305.1%).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { Ambient, slam, shake, Rings, Rays, PhotoDisc, NamePlate, PBox, QMark } from "../kit";
import { SRC } from "../data";

type B = Record<string, number>;
const PillIn: React.FC<{ t: number; at: number; x: number; y: number; s: string; size?: number; bg?: string; o?: number }> = ({ t, at, x, y, s, size = 34, bg, o = 1 }) => {
  const e = rp(t, at, 0.4, EZ); if (e <= 0) return null;
  return <g opacity={o} transform={`translate(0,${(1 - e) * 22})`}><g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e + 0.08 * (slam(t, at) - 1)}) translate(${-x},${-y})`}><Pill x={x} y={y} s={s} size={size} bg={bg} o={e} /></g></g>;
};
const Check: React.FC<{ x: number; y: number; s: number; e: number; c?: string; sw?: number }> = ({ x, y, s, e, c = POS, sw = 7 }) => e <= 0 ? null :
  dr(`M${x - s},${y} L${x - s * 0.3},${y + s * 0.7} L${x + s},${y - s * 0.8}`, e, c, sw);

/** Padlock (peach) — the locked stop. */
export const Lock08: React.FC<{ x: number; y: number; k?: number; close: number; col?: string }> = ({ x, y, k = 1, close, col = C.peach }) =>
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <path d={`M-22,0 L-22,${-22 - 16 * (1 - close)} A22,22 0 0 1 22,${-22 - 16 * (1 - close)} L22,${-14 * (1 - close)}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />
    <rect x={-34} y={0} width={68} height={52} rx={10} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={4} /><circle cx={0} cy={22} r={6} fill={col} /></g>;

// ═════════ recap → r5: five glyph chips build a checklist row.  b = {r1, r2, r3, r4, trap, r5, never, ever, stop}
const CHIPS = ["hard push", "a box", "3 touches", "the trap", "locked stop"] as const;
export const Recap08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [360, 660, 960, 1260, 1560], Y = 420, R = 110; const at = [b.r1, b.r2, b.r3, b.r4, b.r5];
  const slots = rp(t, 0.1, 0.7, EIO); const jaw = rp(t, b.trap - 0.15, 0.35, EIO); const lock = rp(t, b.ever - 0.1, 0.35, EIO);
  const line = rp(t, b.stop - 0.1, 0.8, EIO);
  const glyph = (i: number, e: number) => { const x = xs[i];
    if (i === 0) return <g>{dr(`M${x - 60},${Y + 55} L${x + 50},${Y - 55}`, e, "#fff", 6)}<path d={`M${x + 50},${Y - 55} l-34,6 m34,-6 l-6,34`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={c01(e * 2 - 1)} /></g>;
    if (i === 1) { const zig = Array.from({ length: 6 }, (_, k) => [x - 62 + k * 25, (k % 2 ? Y - 26 : Y + 26) + 3 * Math.sin(t * 2 + k)] as const);
      return <g opacity={e}><rect x={x - 76} y={Y - 42} width={152} height={84} rx={8} fill={POS} fillOpacity={0.08} stroke={GOLD} strokeWidth={2.6} strokeDasharray="10 7" strokeDashoffset={-t * 14} />
        <path d={zig.map((p, k) => `${k ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke={W(0.75)} strokeWidth={2} /></g>; }
    if (i === 2) return <g>{[0, 1, 2].map((k) => { const kk = rp(t, b.r3 + k * 0.1, 0.3, EZ); return <g key={k} opacity={kk} transform={`translate(${x - 56 + k * 56},${Y + (k % 2 ? -18 : 18)}) scale(${0.6 + 0.4 * kk})`}>
      <circle r={24} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={3} /><text y={10} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={30}>{k + 1}</text></g>; })}</g>;
    if (i === 3) { const o = lerp(38, 6, jaw); const teeth = (up: boolean) => Array.from({ length: 5 }, (_, k) => { const tx = x - 60 + k * 30; const y0 = up ? Y - o : Y + o; return `M${tx - 12},${y0} L${tx},${y0 + (up ? 20 : -20)} L${tx + 12},${y0}`; }).join(" ");
      return <g opacity={e}><path d={`M${x - 80},${Y - o} Q${x},${Y - o - 40} ${x + 80},${Y - o}`} fill="none" stroke={C.peach} strokeWidth={4} /><path d={teeth(true)} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M${x - 80},${Y + o} Q${x},${Y + o + 40} ${x + 80},${Y + o}`} fill="none" stroke={C.peach} strokeWidth={4} /><path d={teeth(false)} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <circle key={k} cx={x - 30 + k * 30} cy={Y + 4 * Math.sin(t * 6 + k)} r={5} fill="#fff" opacity={1 - jaw * 0.6} />)}</g>; }
    return <g opacity={e} transform={`translate(${shake(t, b.ever, 8)},0)`}><line x1={x - 80} x2={x + 80} y1={Y + 40} y2={Y + 40} stroke={C.peach} strokeWidth={9} strokeLinecap="round" /><Lock08 x={x} y={Y - 30} k={1} close={lock} /></g>;
  };
  return <Svg><Ambient t={t} seed={81} />
    {/* the checklist rail */}
    {dr(`M${xs[0]},${Y} L${xs[4]},${Y}`, slots, W(0.12), 2)}
    {line > 0 && <Glow d={`M${xs[0] + R},${Y + R + 40} L${xs[4] - R},${Y + R + 40}`} c={POS} sw={2.4} e={line} />}
    {xs.map((x, i) => { const e = rp(t, at[i] - 0.05, 0.45, EZ); const done = rp(t, b.stop + i * 0.1, 0.3, EIO);
      return <g key={i}>
        <circle cx={x} cy={Y} r={R} fill="rgba(4,9,13,0.55)" stroke={e > 0 ? (i === 4 ? C.peach : i === 3 ? C.peach : GOLD) : W(0.3)} strokeWidth={e > 0 ? 3 : 2} strokeDasharray={e > 0 ? undefined : "6 8"} strokeDashoffset={-t * 10} opacity={slots} />
        <circle cx={x} cy={Y} r={R + 16} fill="none" stroke={W(0.12)} strokeDasharray="2 9" transform={`rotate(${t * (i % 2 ? 9 : -9)} ${x} ${Y})`} opacity={slots} />
        {e > 0 && <g transform={`translate(${x},${Y}) scale(${0.7 + 0.3 * e + 0.12 * (slam(t, at[i]) - 1)}) translate(${-x},${-Y})`}>{glyph(i, e)}</g>}
        {t >= at[i] && <Rings x={x} y={Y} t={t} at={at[i]} c={i >= 3 ? C.peach : GOLD} R={190} n={2} />}
        <PillIn t={t} at={at[i] + 0.1} x={x} y={Y + 190} s={CHIPS[i]} size={30} />
        {done > 0 && <g><circle cx={x + 78} cy={Y - 78} r={26} fill={POS} fillOpacity={0.9 * done} /><Check x={x + 78} y={Y - 80} s={12} e={done} c="#04090D" sw={5} /></g>}
      </g>; })}
  </Svg>;
};

// ═════════ book → world: the bookbinder returns; a book turns into the globe; TOP 5 · 12×; his row on the board.  b = {bookbinder, laughed, family, world, consistent, traders, worldw}
/** Wire globe (gold): tilted parallels + rotating meridians + orbiting nodes. Not the OpenHedge mark. */
export const Globe08: React.FC<{ x: number; y: number; r: number; t: number; e: number }> = ({ x, y, r, t, e }) => {
  const tilt = -16;
  return <g opacity={e} transform={`rotate(${tilt} ${x} ${y})`}>
    <circle cx={x} cy={y} r={r} fill={GOLD} fillOpacity={0.04} stroke={GOLD} strokeWidth={2.6} pathLength={1} strokeDasharray={`${e} 1`} />
    {[-0.66, -0.33, 0, 0.33, 0.66].map((k, i) => { const yy = y + k * r; const rx = r * Math.sqrt(1 - k * k); return <ellipse key={i} cx={x} cy={yy} rx={rx} ry={rx * 0.16} fill="none" stroke={GOLD} strokeOpacity={0.45} strokeWidth={1.6} />; })}
    {[0, 1, 2, 3, 4, 5].map((i) => { const ph = ((i / 6) * Math.PI + t * 0.5) % Math.PI; const rx = Math.abs(Math.cos(ph)) * r; return <ellipse key={i} cx={x} cy={y} rx={rx} ry={r} fill="none" stroke={GOLD} strokeOpacity={0.3 + 0.35 * Math.abs(Math.sin(ph))} strokeWidth={1.6} />; })}
    {[0, 1, 2].map((i) => { const a = t * (0.7 + i * 0.2) + i * 2.1; const R = r * (1.22 + i * 0.12); return <g key={i}>
      <ellipse cx={x} cy={y} rx={R} ry={R * 0.3} fill="none" stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="3 8" />
      <circle cx={x + Math.cos(a) * R} cy={y + Math.sin(a) * R * 0.3} r={7} fill={i === 0 ? GOLD : "#fff"} opacity={0.9} /></g>; })}
  </g>;
};
const Book: React.FC<{ x: number; y: number; t: number; e: number }> = ({ x, y, t, e }) => { const fl = Math.sin(t * 2.4) * 10;
  return <g opacity={e}>
    {dr(`M${x},${y - 90} Q${x - 90},${y - 120} ${x - 190},${y - 90} L${x - 190},${y + 90} Q${x - 90},${y + 60} ${x},${y + 90} Z`, e, "#fff", 2.6)}
    {dr(`M${x},${y - 90} Q${x + 90},${y - 120} ${x + 190},${y - 90} L${x + 190},${y + 90} Q${x + 90},${y + 60} ${x},${y + 90} Z`, e, "#fff", 2.6)}
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 160},${y - 50 + k * 34} Q${x - 90},${y - 70 + k * 34} ${x - 26},${y - 50 + k * 34}`} fill="none" stroke={W(0.3)} strokeWidth={1.6} />)}
    <path d={`M${x},${y - 90} Q${x + 60 + fl},${y - 140} ${x + 150},${y - 104}`} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={0.8} />
    {/* stitches on the spine */}
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x - 6} x2={x + 6} y1={y - 70 + k * 36} y2={y - 62 + k * 36} stroke={GOLD} strokeWidth={2.4} />)}
  </g>; };
export const Book08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const gx = 1300, gy = 300; const bk = rp(t, 0.05, 0.6, EZ) * (1 - rp(t, b.world - 0.1, 0.4)); const gl = rp(t, b.world, 0.7, EIO);
  const row = rp(t, b.consistent - 0.1, 0.5, EZ); const r0 = SRC.board2026[0];
  return <>
    <PhotoDisc src={SRC.photos.face} t={t} x={500} y={400} r={220} ring={GOLD} />
    <NamePlate t={t} at={0.3} x={500} y={700} name={SRC.name.toUpperCase()} size={40} />
    <Svg><Ambient t={t} seed={82} />
      <TickRing x={gx} y={gy} r={220} t={t} n={96} major={8} c={W(0.35)} o={0.6} e={rp(t, 0, 1, EIO)} spin={5} />
      <g transform={`translate(${gx},${gy}) scale(${lerp(1, 0.6, rp(t, b.world - 0.1, 0.4))}) translate(${-gx},${-gy})`}><Book x={gx} y={gy} t={t} e={bk} /></g>
      <Globe08 x={gx} y={gy} r={170} t={t} e={gl} />
      {t >= b.world && <Rings x={gx} y={gy} t={t} at={b.world} c={GOLD} R={300} n={3} />}
      <PillIn t={t} at={b.bookbinder} x={gx} y={575} s={SRC.life.job} size={36} o={1 - rp(t, b.world - 0.1, 0.3)} />
      <g opacity={rp(t, b.laughed, 0.3) * (1 - rp(t, b.world - 0.1, 0.3))}>
        <PillIn t={t} at={b.family - 0.25} x={gx} y={665} s="family" size={30} bg="rgba(255,255,255,0.55)" />
        {[0, 1, 2].map((k) => <circle key={k} cx={gx - 170 + k * 170} cy={665} r={6 + 3 * Math.sin(t * 7 + k)} fill="#fff" opacity={0.35} />)}
      </g>
      <PillIn t={t} at={b.traders - 0.1} x={gx} y={585} s={`TOP 5 · ${SRC.topFive}×`} size={48} bg={GOLD} />
      {/* his row on the 2026 board (interim) */}
      {row > 0 && <g opacity={row} transform={`translate(${(1 - row) * 60},0)`}>
        <rect x={900} y={652} width={800} height={78} rx={14} fill={GOLD} fillOpacity={0.12} stroke={GOLD} strokeWidth={2.4} />
        <Lb x={940} y={704} s={`${r0.rank}`} size={36} c={GOLD} a="start" />
        <Lb x={1000} y={704} s={r0.name} size={36} c="#fff" a="start" />
        <Lb x={1560} y={704} s={`${r0.pct.toFixed(1)}%`} size={36} c={POS} a="end" w={500} />
        <Lb x={1670} y={704} s={r0.cc} size={30} c={W(0.6)} a="end" />
      </g>}
      {t >= b.worldw && <Rays x={gx} y={gy} t={t} at={b.worldw} c={GOLD} n={20} r0={200} r1={130} />}
    </Svg>
  </>;
};

// ═════════ letters → luck: P and B, the "?" in the middle turns "!", stamp DISCIPLINE.  b = {two, luck, notluck, that2, disc}
export const Letters08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dim = 1 - 0.55 * rp(t, b.luck, 0.4); const st = rp(t, b.disc - 0.05, 0.3, EZ);
  return <Svg><Ambient t={t} seed={83} />
    <g opacity={dim}>
      <PBox t={t} x={430} y={300} w={300} h={150} dir="up" at={0.02} pushLen={200} />
      <PBox t={t} x={1290} y={500} w={300} h={150} dir="down" at={0.2} pushLen={200} />
      {[[250, 400, b.two - 0.1, "P", "#fff"], [1450, 450, b.two + 0.05, "B", C.peach]].map(([x, y, at, s, col]) => { const k = rp(t, at as number, 0.45, EZ); if (k <= 0) return null;
        return <g key={s as string} opacity={k} transform={`translate(${x},${(y as number) - 60}) scale(${0.8 + 0.2 * k + 0.1 * (slam(t, at as number) - 1)}) translate(${-(x as number)},${-((y as number) - 60)})`}><Big x={x as number} y={y as number} s={s as string} size={170} c={col as string} /></g>; })}
    </g>
    {t >= b.two && <><Rings x={250} y={340} t={t} at={b.two - 0.1} c="#fff" R={200} n={2} /><Rings x={1450} y={390} t={t} at={b.two + 0.05} c={C.peach} R={200} n={2} /></>}
    {t >= b.luck - 0.05 && <QMark t={t} fs={false} at={b.luck - 0.05} bang={b.that2} x={960} y={420} size={300} />}
    {t >= b.that2 && <Rings x={960} y={420} t={t} at={b.that2} c={POS} R={360} n={3} />}
    {st > 0 && <g opacity={st} transform={`translate(960,760) rotate(-4) scale(${1 + 0.6 * (1 - st) + 0.1 * (slam(t, b.disc) - 1)}) translate(-960,-760)`}>
      <rect x={600} y={705} width={720} height={110} rx={18} fill="rgba(4,9,13,0.7)" stroke={POS} strokeWidth={5} />
      <rect x={612} y={717} width={696} height={86} rx={12} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} />
      <text x={960} y={784} textAnchor="middle" fontFamily={display} fontWeight={500} fontSize={64} letterSpacing="0.12em" fill={POS}>DISCIPLINE</text>
    </g>}
  </Svg>;
};
