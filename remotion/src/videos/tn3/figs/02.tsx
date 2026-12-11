// TN3 v1 · 02_setup — who (IA ring, his claims), four skills → one table, the pedigree (1989 · 1992 · 2016), net vs readable table,
// "his experiment, his numbers", recreating not rerunning, "?". Numbers: 15 (his claim), 1989, 1992, 2016, 4–1 (SRC.hist / SRC.creator). No failure imagery.
import React from "react";
import { Rays } from "../../orb2/figs/01";
import { Lb, Big, Pill, Glow, dr, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Scene } from "../../bots3/figs/03";
import { QTable, ACT_COL } from "../kit";
import { SRC } from "../data";
import { burst, slamK, rr, IARing, BotG, Thumb, CellHit } from "./01";

type B = Record<string, number>;
const G = (x: number) => Math.max(0.05, x);
const yr = (v: number) => String(Math.round(v));

// ───────── a-b · meet Ignacio Ayago: IA ring, Spanish-language trading-bot channel ─────────
export const Meet02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ch = rp(t, b.runs, 0.5, EIO); const cx = 1360, cy = 380;
  return <Scene t={t} seed={41}>
    <Thumb t={t} />
    <IARing t={t} x={560} y={400} r={170} e={rp(t, 0, 0.8, EIO)} />
    <g opacity={rp(t, b.ignacio, 0.25)} transform={`translate(560,690) scale(${slamK(t, b.ayago)})`}><Pill x={0} y={0} s={SRC.creator.name} size={48} bg={GOLD} /></g>
    {burst(t, b.ayago, 560, 400, GOLD, 280, 3)}
    <g opacity={rp(t, 0.3, 0.4) * (1 - ch)}><rect x={cx - 230} y={cy - 150} width={460} height={290} rx={28} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 20} />
      <TickRing x={cx} y={cy} r={110} t={t} n={60} major={6} c={GOLD} o={0.45} e={rp(t, 0.4, 0.8)} spin={14} /></g>
    {/* channel card: a screen with a play triangle; a small bot inside on "trading-bot" */}
    <g opacity={c01(ch * 2)}>
      <Glow d={rr(cx - 230, cy - 150, 460, 290, 28)} c="#fff" sw={3} e={ch} />
      <path d={`M${cx - 40},${cy - 55} L${cx + 50},${cy - 5} L${cx - 40},${cy + 45} Z`} fill={rp(t, b.channel, 0.3) > 0 ? POS : "none"} fillOpacity={0.85 * rp(t, b.channel, 0.3)} stroke={POS} strokeWidth={4} strokeLinejoin="round" opacity={rp(t, b.runs + 0.3, 0.3)} />
      <line x1={cx - 190} x2={lerp(cx - 190, cx + 190, (t * 0.12) % 1)} y1={cy + 110} y2={cy + 110} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <line x1={cx - 190} x2={cx + 190} y1={cy + 110} y2={cy + 110} stroke={W(0.2)} strokeWidth={5} strokeLinecap="round" />
    </g>
    <g opacity={rp(t, b.bot, 0.3)}><BotG t={t} x={cx + 300} y={cy - 40} s={0.42} e={rp(t, b.bot, 0.5)} eyes={rp(t, b.bot + 0.4, 0.3)} /></g>
    <path d="M760,400 C900,330 1000,360 1120,380" fill="none" stroke={W(0.45)} strokeWidth={2.2} strokeDasharray="6 10" strokeDashoffset={-t * 30} opacity={ch} />
    {burst(t, b.channel, cx, cy - 5, POS, 260, 3)}
    <g opacity={rp(t, b.spanish, 0.25)} transform={`translate(${cx},${cy + 230}) scale(${slamK(t, b.spanish)})`}><Pill x={0} y={0} s="Spanish-language channel" size={42} /></g>
    <g opacity={rp(t, b.bot, 0.25)}><Lb x={cx} y={cy + 320} s="trading bots" size={32} c={W(0.6)} /></g>
  </Scene>;
};

// ───────── c · "fifteen years" (his claim): a 15-tick ring lights while the counter lands on "fifteen" ─────────
export const Fifteen02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const N = SRC.creator.years; const v = count(t, 0.02, G(b.fifteen - 0.02), N); const lit = Math.round(v); const cx = 1060, cy = 420, r = 230; const landed = t >= b.fifteen;
  const mv = rp(t, 0, 0.6, EIO);
  return <Scene t={t} seed={42}>
    <Thumb t={t} />
    <IARing t={t} x={lerp(560, 330, mv)} y={lerp(400, 420, mv)} r={lerp(170, 110, mv)} />
    <TickRing x={cx} y={cy} r={r + 60} t={t} n={120} major={8} c={W(0.5)} o={0.4} spin={6} />
    {Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.283 - Math.PI / 2; const on = i < lit; return <g key={i}>
      <line x1={cx + Math.cos(a) * (r - 30)} y1={cy + Math.sin(a) * (r - 30)} x2={cx + Math.cos(a) * (r + 20)} y2={cy + Math.sin(a) * (r + 20)} stroke={on ? GOLD : W(0.25)} strokeWidth={on ? 8 : 4} strokeLinecap="round" />
      {on && <line x1={cx + Math.cos(a) * (r - 30)} y1={cy + Math.sin(a) * (r - 30)} x2={cx + Math.cos(a) * (r + 20)} y2={cy + Math.sin(a) * (r + 20)} stroke={GOLD} strokeWidth={20} strokeOpacity={0.14} strokeLinecap="round" />}</g>; })}
    <circle cx={cx + Math.cos(t * 1.4) * (r + 60)} cy={cy + Math.sin(t * 1.4) * (r + 60)} r={8} fill={GOLD} />
    <g transform={`translate(${cx},${cy}) scale(${landed ? slamK(t, b.fifteen) : 1})`}><Big x={0} y={50} s={String(lit)} size={160} c={landed ? "#fff" : W(0.8)} /></g>
    {burst(t, b.fifteen, cx, cy, GOLD, 300, 3, 140)}
    <g opacity={rp(t, b.years, 0.25)}><Pill x={cx} y={750} s="15 years · his claim" size={44} bg={GOLD} /></g>
    <g opacity={rp(t, b.trading, 0.3)}><Lb x={cx} y={cy + 105} s="years" size={34} c={W(0.7)} /></g>
    {/* a speech tick on "says" + "professionally" sparkle */}
    <g opacity={rp(t, 0.1, 0.3)} transform={`translate(${lerp(560, 330, mv) + 130},${lerp(400, 420, mv) - 130})`}><path d="M0,0 h90 a16,16 0 0 1 16,16 v34 a16,16 0 0 1 -16,16 h-50 l-24,22 v-22 h-16 a16,16 0 0 1 -16,-16 v-34 a16,16 0 0 1 16,-16 Z" fill="none" stroke={W(0.7)} strokeWidth={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={28 + i * 26} cy={33} r={5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 7 + i)} />)}</g>
    {t >= b.prof && <Rays x={cx} y={cy} t={t} at={b.prof} c={GOLD} n={18} r0={r + 30} r1={90} />}
  </Scene>;
};

// ───────── skill icons ─────────
const Eye: React.FC<{ t: number; c: string }> = ({ t, c }) => <g>
  <path d="M-62,0 Q0,-52 62,0 Q0,52 -62,0 Z" fill="none" stroke={c} strokeWidth={4} /><circle cx={10 * Math.sin(t * 1.8)} cy={0} r={19} fill="none" stroke={c} strokeWidth={4} /><circle cx={10 * Math.sin(t * 1.8)} cy={0} r={7} fill={c} /></g>;
const Cell: React.FC<{ t: number; c: string }> = ({ t, c }) => <g>
  {[0, 1].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-54 + k * 56} y={-44 + r * 46} width={50} height={40} rx={6} fill="none" stroke={W(0.55)} strokeWidth={2.5} />))}
  <rect x={-54 + 56 * (Math.floor(t * 1.2) % 2)} y={-44 + 46 * (Math.floor(t * 0.6) % 2)} width={50} height={40} rx={6} fill="none" stroke={c} strokeWidth={4} /></g>;
const Scale: React.FC<{ t: number; c: string }> = ({ t, c }) => { const a = 8 * Math.sin(t * 1.6); return <g>
  <line x1={0} x2={0} y1={-40} y2={50} stroke={c} strokeWidth={4} /><line x1={-30} x2={30} y1={50} y2={50} stroke={c} strokeWidth={4} />
  <g transform={`rotate(${a} 0 -40)`}><line x1={-62} x2={62} y1={-40} y2={-40} stroke={c} strokeWidth={4} />
    {[-62, 62].map((x) => <g key={x} transform={`translate(${x},-40) rotate(${-a})`}><path d="M-22,22 H22 L0,0 Z" fill="none" stroke={c} strokeWidth={3} /></g>)}</g></g>; };
const Pause: React.FC<{ t: number; c: string }> = ({ c }) => <g><rect x={-30} y={-42} width={20} height={84} rx={6} fill={c} fillOpacity={0.85} /><rect x={10} y={-42} width={20} height={84} rx={6} fill={c} fillOpacity={0.85} /></g>;
const SKILLS = [{ s: "reads", I: Eye, c: GOLD }, { s: "learns", I: Cell, c: POS }, { s: "sizes risk", I: Scale, c: TEAL }, { s: "stops itself", I: Pause, c: C.peach }];

// ───────── d-h · his claim: four skills (rings on reads/learns/sizes/stops) → merge into ONE table ─────────
export const Skills02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const at = [b.reads, b.learns, b.sizes, b.stops]; const merge = rp(t, b.skills, G(b.one - b.skills), EIO); const tab = rp(t, b.one, 0.5, EZ);
  const X = [360, 760, 1160, 1560], Y = 400;
  return <Scene t={t} seed={43}>
    <Thumb t={t} o={1 - tab} />
    <IARing t={t} x={1760} y={120} r={60} />
    <g opacity={rp(t, b.claim, 0.25)} transform={`translate(960,110) scale(${slamK(t, b.claim)})`}><Pill x={0} y={0} s="his claim" size={44} bg={GOLD} /></g>
    {burst(t, b.claim, 960, 110, GOLD, 160, 2)}
    {/* rail linking the four slots ("this bot") */}
    <line x1={X[0]} x2={lerp(X[0], X[3], rp(t, 0.15, 0.8, EIO))} y1={Y} y2={Y} stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 10" strokeDashoffset={-t * 24} opacity={1 - merge} />
    {X.map((x, i) => <circle key={i} cx={x} cy={Y} r={128} fill="none" stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="5 9" opacity={rp(t, 0.1 + i * 0.1, 0.3) * (1 - rp(t, at[i], 0.3))} />)}
    {SKILLS.map((k, i) => { const e = rp(t, at[i], 0.4, EZ); if (e <= 0) return null; const x = lerp(X[i], 960, merge), y = lerp(Y, 440, merge), s = lerp(1, 0.35, merge) * slamK(t, at[i]);
      const pulse = i === 3 && t >= b.worse ? 1 + 0.12 * Math.max(0, Math.sin((t - b.worse) * 9)) * (1 - c01((t - b.worse) / 0.8)) : 1;
      const four = t >= b.four && t < b.four + 0.5 ? 1 + 0.12 * Math.sin((t - b.four) / 0.5 * Math.PI) : 1;
      return <g key={i} opacity={e * (1 - 0.9 * tab)}>
        <g transform={`translate(${x},${y}) scale(${s * pulse * four})`}>
          <circle r={120} fill="rgba(4,9,13,0.6)" stroke={k.c} strokeWidth={3} pathLength={1} strokeDasharray={`${e} 1`} />
          <circle r={138 + 4 * Math.sin(t * 2.5 + i)} fill="none" stroke={k.c} strokeOpacity={0.25} strokeWidth={1.4} />
          <circle cx={Math.cos(t * 1.5 + i * 1.6) * 138} cy={Math.sin(t * 1.5 + i * 1.6) * 138} r={6} fill={k.c} />
          <k.I t={t} c={k.c} /></g>
        <g opacity={1 - merge}><Pill x={X[i]} y={Y + 200} s={k.s} size={36} bg={k.c} /></g>
        {burst(t, at[i], X[i], Y, k.c, 220, 2)}
      </g>; })}
    {t >= b.worse && t < b.worse + 1 && <Lb x={X[3]} y={Y - 160} s="gets worse" size={30} c={C.peach} o={1 - c01((t - b.worse - 0.6) / 0.4)} />}
    {/* ONE table */}
    <g opacity={tab} transform={`translate(960,440) scale(${(0.6 + 0.4 * tab) * slamK(t, b.table)}) translate(-960,-440)`}>
      <QTable t={t} x={780} y={250} w={360} h={380} rows={40} e={1.2} headers={false} /></g>
    {burst(t, b.one, 960, 440, POS, 360, 3)}
    <g opacity={rp(t, b.four, 0.25)}><Pill x={600} y={780} s="four skills" size={44} /></g>
    <g opacity={rp(t, b.table, 0.25)} transform={`translate(1320,780) scale(${slamK(t, b.table)})`}><Pill x={0} y={0} s="one table" size={48} bg={POS} /></g>
  </Scene>;
};

// ───────── i-m · the pedigree: 1989 · 1992 · 2016 cards, one family ring ─────────
const CX = [380, 960, 1540], CW = 500, CT = 200, CH = 540;
const Card: React.FC<{ t: number; i: number; slot: number; at: number; year: number; yFrom: number; yAt: number; yLand: number; children?: React.ReactNode; o?: number }> = ({ t, i, slot, at, year, yFrom, yAt, yLand, children, o = 1 }) => {
  const x = CX[i] - CW / 2; const e = rp(t, at, 0.6, EIO); const v = year; void yFrom; const landed = t >= yLand; // no counting through unrelated years on screen
  return <g opacity={o}>
    <rect x={x} y={CT} width={CW} height={CH} rx={26} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 16} opacity={slot * (1 - e)} />
    {e > 0 && <><rect x={x} y={CT} width={CW} height={CH} rx={26} fill="rgba(4,9,13,0.88)" opacity={e} /><Glow d={rr(x, CT, CW, CH, 26)} c={i === 2 ? TEAL : GOLD} sw={2.4} e={e} /></>}
    {t >= yAt && <g transform={`translate(${CX[i]},${CT + 100}) scale(${landed ? slamK(t, yLand) : 1})`}><Big x={0} y={0} s={yr(v)} size={96} c={landed ? GOLD : W(0.75)} /></g>}
    {t >= yLand && t < yLand + 0.6 && <Rays x={CX[i]} y={CT + 75} t={t} at={yLand} c={GOLD} n={14} r0={110} r1={70} />}
    {burst(t, yLand, CX[i], CT + 75, GOLD, 200, 2, 130)}
    {children}
  </g>;
};
export const Pedigree02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const h = SRC.hist; const ax = rp(t, 0, 0.8, EIO); const slot = rp(t, b.pedigree, 0.4); const fam = rp(t, b.same, 0.8, EIO);
  // card 1 glyph: a book (spine + pages)
  const bk = rp(t, b.watkins - 0.1, 0.6, EIO); const B1 = CX[0];
  // card 2 glyph: converging curve to a dashed asymptote (no numbers)
  const cv = rp(t, b.conv, 0.9, EIO); const B2 = CX[1]; const pts = Array.from({ length: 40 }, (_, k) => { const u = k / 39; return [B2 - 170 + u * 340, 490 - 130 * (1 - Math.exp(-u * 4)) + 18 * Math.sin(u * 22) * Math.exp(-u * 4)] as const; });
  const cpath = pts.map((p, k) => `${k ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  // card 3 glyph: 9x9 Go grid + stones
  const B3 = CX[2] - 90, gs = 184, gy = 342, gr = rp(t, b.deepmind, 0.6, EIO); const stones = [[2, 2, 0], [6, 6, 1], [2, 6, 0], [6, 2, 1], [4, 4, 0], [3, 5, 1], [5, 3, 0], [4, 6, 1], [3, 3, 0]] as const;
  const four = t >= b.four, one = t >= b.one;
  return <Scene t={t} seed={44}>
    {/* timeline axis on top with three year nodes */}
    <line x1={CX[0]} x2={lerp(CX[0], CX[2], ax)} y1={110} y2={110} stroke={W(0.45)} strokeWidth={2.4} />
    {CX.map((x, i) => <g key={i} opacity={slot}><circle cx={x} cy={110} r={10} fill={[b.y1, b.y2, b.y3][i] <= t ? GOLD : "rgba(4,9,13,0.9)"} stroke={GOLD} strokeWidth={2.5} /><line x1={x} x2={x} y1={120} y2={CT} stroke={W(0.25)} strokeWidth={1.6} strokeDasharray="4 6" /></g>)}
    <circle cx={lerp(CX[0], CX[2], (t * 0.15) % 1)} cy={110} r={6} fill="#fff" opacity={0.8 * ax} />
    <g opacity={rp(t, b.idea, 0.3) * (1 - fam)}><Pill x={960} y={60} s="the idea" size={34} /></g>
    {/* the family ring links the three cards */}
    <ellipse cx={960} cy={CT + CH / 2} rx={900} ry={CH / 2 + 60} fill="none" stroke={POS} strokeWidth={2.6} pathLength={1} strokeDasharray={`${fam} 1`} opacity={0.85} />
    <ellipse cx={960} cy={CT + CH / 2} rx={900} ry={CH / 2 + 60} fill="none" stroke={POS} strokeWidth={14} strokeOpacity={0.06} pathLength={1} strokeDasharray={`${fam} 1`} />
    {fam > 0 && <circle cx={960 + Math.cos(t * 0.9) * 900} cy={CT + CH / 2 + Math.sin(t * 0.9) * (CH / 2 + 60)} r={8} fill={POS} />}
    <g opacity={rp(t, b.family, 0.25)} transform={`translate(960,60) scale(${slamK(t, b.family)})`}><Pill x={0} y={0} s="same family" size={36} bg={POS} /></g>

    <Card t={t} i={0} slot={slot} at={b.y1 - 0.4} year={h[0].y} yFrom={1950} yAt={b.y1 - 0.45} yLand={b.y1}>
      <g opacity={bk}>
        <Glow d={rr(B1 - 80, 330, 160, 175, 10)} c="#fff" sw={2.6} e={bk} />
        {dr(`M${B1 - 52},330 V505`, bk, GOLD, 4)}
        {[365, 400, 435, 470].map((y, k) => <line key={k} x1={B1 - 30} x2={lerp(B1 - 30, B1 + 60, rp(t, b.writes + k * 0.12, 0.3))} y1={y} y2={y} stroke={W(0.55)} strokeWidth={2.4} />)}
        <circle cx={B1 + 50} cy={340 + ((t * 40) % 160)} r={4} fill={GOLD} opacity={0.7} />
      </g>
      <g opacity={rp(t, b.chris, 0.25)}><Lb x={B1} y={570} s="Chris Watkins" size={36} c="#fff" /></g>
      <g opacity={rp(t, b.qlearn, 0.25)}><Lb x={B1} y={620} s="Q-learning" size={32} c={GOLD} /></g>
      <g opacity={rp(t, b.cambridge, 0.25)}><Lb x={B1} y={670} s="Cambridge thesis" size={30} c={W(0.7)} /></g>
      {burst(t, b.thesis, B1, 420, GOLD, 160, 2, 100)}
    </Card>
    <Card t={t} i={1} slot={slot} at={b.y2 - 0.4} year={h[1].y} yFrom={h[0].y} yAt={b.y2 - 0.37} yLand={b.y2}>
      <g opacity={rp(t, b.y2, 0.4)}>
        <line x1={B2 - 180} x2={B2 - 180} y1={340} y2={505} stroke={W(0.5)} strokeWidth={2} /><line x1={B2 - 180} x2={B2 + 180} y1={505} y2={505} stroke={W(0.5)} strokeWidth={2} />
        <line x1={B2 - 180} x2={B2 + 180} y1={358} y2={358} stroke={TEAL} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 16} />
        {dr(cpath, cv, POS, 3.4)}
        {cv > 0 && cv < 1 && <circle cx={pts[Math.min(39, Math.floor(cv * 39))][0]} cy={pts[Math.min(39, Math.floor(cv * 39))][1]} r={8} fill={POS} />}
        {t >= b.proof && <g transform={`translate(${B2 + 150},${270}) scale(${slamK(t, b.proof)})`}><circle r={24} fill={POS} /><path d="M-10,1 L-3,8 L11,-8" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>
      <g opacity={rp(t, b.wat2, 0.25)}><Lb x={B2} y={570} s="Watkins & Dayan" size={36} c="#fff" /></g>
      <g opacity={rp(t, b.conv, 0.25)}><Lb x={B2} y={620} s="convergence proof" size={32} c={POS} /></g>
      <g opacity={rp(t, b.publish, 0.25)}><Lb x={B2} y={670} s="published" size={30} c={W(0.7)} /></g>
      {burst(t, b.proof, B2 + 150, 270, POS, 160, 2)}
    </Card>
    <Card t={t} i={2} slot={slot} at={b.y3 - 0.4} year={h[2].y} yFrom={h[1].y} yAt={b.y3 - 0.3} yLand={b.y3}>
      <g opacity={gr}>
        {Array.from({ length: 9 }, (_, k) => <g key={k}><line x1={B3 - gs / 2} x2={B3 - gs / 2 + gs * gr} y1={gy + k * gs / 8} y2={gy + k * gs / 8} stroke={W(0.55)} strokeWidth={1.6} />
          <line x1={B3 - gs / 2 + k * gs / 8} x2={B3 - gs / 2 + k * gs / 8} y1={gy} y2={gy + gs * gr} stroke={W(0.55)} strokeWidth={1.6} /></g>)}
        {stones.map(([sx, sy, wht], k) => { const e = rp(t, b.beats + k * 0.22, 0.2, EZ); return <circle key={k} cx={B3 - gs / 2 + sx * gs / 8} cy={gy + sy * gs / 8} r={10 * e} fill={wht ? "#fff" : "rgba(4,9,13,0.95)"} stroke="#fff" strokeWidth={2} />; })}
      </g>
      {four && <g transform={`translate(${CX[2] + 140},${gy + 130}) scale(${slamK(t, b.four)})`}><Big x={0} y={0} s={one ? "4–1" : "4"} size={96} c="#fff" /></g>}
      {burst(t, b.four, CX[2] + 140, gy + 95, "#fff", 160, 2, 110)}{burst(t, b.one, CX[2] + 140, gy + 95, TEAL, 200, 3, 110)}
      <g opacity={rp(t, b.alphago, 0.25)}><Lb x={CX[2]} y={570} s="AlphaGo vs Lee Sedol" size={34} c="#fff" /></g>
      <g opacity={rp(t, b.deepmind, 0.25)}><Lb x={CX[2]} y={620} s="DeepMind" size={32} c={TEAL} /></g>
      <g opacity={rp(t, b.games, 0.25)}><Lb x={CX[2]} y={670} s="games" size={30} c={W(0.7)} /></g>
    </Card>
    <g opacity={rp(t, b.rl, 0.25)} transform={`translate(960,805) scale(${slamK(t, b.rl)})`}><Pill x={0} y={0} s="reinforcement learning" size={44} bg={POS} /></g>
    
  </Scene>;
};

// ───────── n-o · AlphaGo: deep neural networks vs this bot: a plain table you can read ─────────
const LAYERS = [4, 6, 6, 3];
export const NetTable02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const nx = 520, ny = 430; const ne = rp(t, b.deep, G(b.networks - b.deep + 0.3), EIO);
  const P = LAYERS.map((n, li) => Array.from({ length: n }, (_, j) => [nx - 240 + li * 160, ny + (j - (n - 1) / 2) * 62] as const));
  const te = rp(t, b.bot, 0.6, EIO); const mag = rp(t, b.read, 0.45, EZ); const mx = 1430 + 60 * Math.sin(t * 1.3), my = 400 + 70 * Math.cos(t * 1.1);
  return <Scene t={t} seed={45}>
    <g opacity={rp(t, 0, 0.3)}><Pill x={nx} y={140} s="AlphaGo" size={44} bg={TEAL} /></g>
    <g opacity={rp(t, b.used, 0.4)}>
      {P.slice(0, -1).flatMap((L, li) => L.flatMap((a, i) => P[li + 1].map((c, j) => { const k = c01(ne * 3 - li); return <line key={`${li}${i}${j}`} x1={a[0]} y1={a[1]} x2={lerp(a[0], c[0], k)} y2={lerp(a[1], c[1], k)} stroke={TEAL} strokeOpacity={0.28 + 0.12 * Math.sin(t * 4 + i + j)} strokeWidth={1.4} />; })))}
      {P.flat().map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={12} fill="rgba(4,9,13,0.85)" stroke={TEAL} strokeWidth={2.6} />)}
      {[0, 1, 2].map((k) => { const u = (t * 0.6 + k / 3) % 1; return <circle key={k} cx={lerp(nx - 240, nx + 240, u)} cy={ny + 80 * Math.sin(u * 6 + k)} r={6} fill="#fff" opacity={0.8 * ne} />; })}
    </g>
    <g opacity={rp(t, b.networks, 0.25)}><Pill x={nx} y={760} s="deep neural networks" size={38} /></g>
    {burst(t, b.networks, nx, ny, TEAL, 300, 3)}
    <line x1={960} x2={960} y1={160} y2={780} stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="4 10" strokeDashoffset={-t * 20} />
    <rect x={1180} y={260} width={440} height={400} rx={14} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 20} opacity={rp(t, 0.2, 0.4) * (1 - te)} />
    <TickRing x={1400} y={460} r={260} t={t} n={100} major={10} c={POS} o={0.3} e={rp(t, 0.3, 1)} spin={8} />
    <g opacity={rp(t, b.ths, 0.3)}><Pill x={1400} y={140} s="this bot" size={44} bg={POS} /></g>
    <g opacity={te} transform={`translate(1400,440) scale(${(0.7 + 0.3 * te) * slamK(t, b.plain)}) translate(-1400,-440)`}>
      <QTable t={t} x={1180} y={260} w={440} h={400} rows={30} e={1.2} headers={false} /></g>
    {burst(t, b.table, 1400, 460, POS, 300, 3)}
    {/* magnifier over the table on "read" */}
    <g opacity={mag}>
      <circle cx={mx} cy={my} r={92} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={5} />
      {[0, 1, 2].map((c) => <rect key={c} x={mx - 72 + c * 50} y={my - 22} width={42} height={44} rx={6} fill="none" stroke={c === 1 ? GOLD : W(0.55)} strokeWidth={c === 1 ? 4 : 2} />)}
      <line x1={mx + 66} y1={my + 66} x2={mx + 120} y2={my + 120} stroke="#fff" strokeWidth={16} strokeLinecap="round" />
    </g>
    <g opacity={rp(t, b.read, 0.25)} transform={`translate(1400,760) scale(${slamK(t, b.read)})`}><Pill x={0} y={0} s="a table you can read" size={38} bg={GOLD} /></g>
  </Scene>;
};

// ───────── p · his experiment, his numbers ─────────
export const His02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const arr = rp(t, b.here, 0.5, EIO);
  return <Scene t={t} seed={46}>
    <Thumb t={t} />
    <IARing t={t} x={960} y={400} r={170} e={rp(t, 0, 0.7, EIO)} />
    {/* "from here" arrow along the timeline */}
    <line x1={200} x2={lerp(200, 1720, arr)} y1={700} y2={700} stroke={W(0.5)} strokeWidth={3} strokeLinecap="round" />
    {arr >= 1 && <path d="M1690,680 L1722,700 L1690,720" fill="none" stroke={W(0.5)} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
    <circle cx={lerp(200, 1720, (t * 0.35) % 1)} cy={700} r={7} fill={GOLD} opacity={arr} />
    <g opacity={rp(t, b.here, 0.3)}><circle cx={200} cy={700} r={14} fill={GOLD} /><Lb x={200} y={760} s="from here" size={30} c={W(0.7)} /></g>
    <path d="M790,400 C680,330 560,300 480,300" fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 24} opacity={rp(t, b.exp, 0.3)} />
    <path d="M1130,400 C1240,330 1360,300 1440,300" fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 24} opacity={rp(t, b.num, 0.3)} />
    <g opacity={rp(t, b.exp, 0.25)} transform={`translate(430,300) scale(${slamK(t, b.exp)})`}><Pill x={0} y={0} s="his experiment" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, b.num, 0.25)} transform={`translate(1490,300) scale(${slamK(t, b.num)})`}><Pill x={0} y={0} s="his numbers" size={46} bg={GOLD} /></g>
    {burst(t, b.exp, 430, 300, GOLD, 200, 2)}{burst(t, b.num, 1490, 300, GOLD, 200, 2)}
  </Scene>;
};

// ───────── q · recreating it (a mirrored duplicate), not rerunning it (a rerun loop, struck) ─────────
export const Mirror02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dup = rp(t, b.recreating, 0.9, EIO); const re = rp(t, b.not, 0.4, EZ); const st = rp(t, b.rerunning, 0.3, EIO);
  return <Scene t={t} seed={47}>
    <QTable t={t} x={330} y={190} w={360} h={400} rows={30} e={1.2} headers={false} />
    <Lb x={510} y={650} s="his" size={32} c={W(0.7)} />
    {/* mirror axis + duplicate drawn as dashed outline copy */}
    <line x1={960} x2={960} y1={160} y2={640} stroke={W(0.35)} strokeWidth={2} strokeDasharray="6 8" strokeDashoffset={-t * 20} />
    <g opacity={dup}>
      {Array.from({ length: 30 }, (_, r) => [0, 1, 2, 3].map((c) => { const k = c01(dup * 34 - r); return k > 0 ? <rect key={`${r}${c}`} x={1230 + c * 90 + 2} y={190 + r * 400 / 30 + 1} width={86} height={400 / 30 - 3} rx={3} fill="none" stroke={GOLD} strokeOpacity={0.5 * k} strokeWidth={1} strokeDasharray="4 3" /> : null; }))}
    </g>
    {[0, 1, 2].map((k) => { const u = (t * 0.7 + k / 3) % 1; return <circle key={k} cx={lerp(700, 1220, u)} cy={390 - 60 * Math.sin(u * Math.PI)} r={7} fill={GOLD} opacity={dup * Math.sin(u * Math.PI)} />; })}
    <g opacity={rp(t, b.recreating, 0.25)} transform={`translate(1410,690) scale(${slamK(t, b.recreating)})`}><Pill x={0} y={0} s="I'm recreating it" size={42} bg={GOLD} /></g>
    {/* rerun loop glyph (circular arrow + play) struck */}
    <g opacity={re * (1 - 0.5 * st)} transform={`translate(960,${770}) rotate(${t * 60})`}>
      <path d="M48,0 A48,48 0 1 1 34,-34" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M34,-56 L36,-32 L58,-36" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    <g opacity={re}><path d="M948,752 L978,770 L948,788 Z" fill="#fff" /></g>
    {st > 0 && <line x1={890} y1={840} x2={lerp(890, 1030, st)} y2={lerp(840, 700, st)} stroke={C.peach} strokeWidth={9} strokeLinecap="round" />}
    <g opacity={rp(t, b.rerunning, 0.25)}><Pill x={600} y={770} s="not rerunning" size={40} bg={C.peach} /></g>
    {burst(t, b.rerunning, 960, 770, C.peach, 200, 2)}
  </Scene>;
};

// ───────── r · why would a trader want this? (trader glyph, table, "?") ─────────
export const Why02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const tr = rp(t, 0, 0.6, EIO); const link = rp(t, b.want, 0.6, EIO);
  return <Scene t={t} seed={48}>
    <g opacity={tr} transform={`translate(400,${420 + 4 * Math.sin(t * 2)}) scale(${slamK(t, b.trader)})`}>
      <Glow d="M0,-130 m-56,0 a56,56 0 1 0 112,0 a56,56 0 1 0 -112,0" c="#fff" sw={3} e={tr} />
      <Glow d="M-120,90 C-120,-20 120,-20 120,90 Z" c="#fff" sw={3} e={tr} />
    </g>
    <g opacity={rp(t, b.trader, 0.25)}><Pill x={400} y={640} s="a trader" size={44} /></g>
    <path d="M540,560 C700,660 1160,660 1320,560" fill="none" stroke={GOLD} strokeWidth={2.6} strokeDasharray="6 10" strokeDashoffset={-t * 30} pathLength={1} opacity={link} />
    <g opacity={rp(t, 0.1, 0.5)}><QTable t={t} x={1340} y={240} w={340} h={380} rows={30} e={1.2} headers={false} hl={Math.floor(t * 4) % 30} hlE={0.4} /></g>
    <CellHit t={t} x={1340 + 85 + 2} y={240 + 12 * 380 / 30} w={81} h={380 / 30} at={b.want + 0.3} />
    <g opacity={rp(t, b.why, 0.3)}><QMark t={t} at={b.why} x={900} y={380} size={300} fs={false} /></g>
    {burst(t, b.why, 900, 380, C.peach, 300, 3)}
    <g opacity={rp(t, 0, 0.25)}><Pill x={960} y={90} s="first" size={36} bg={GOLD} /></g>
    <g opacity={rp(t, b.want, 0.25)} transform={`translate(1510,720) scale(${slamK(t, b.want)})`}><Pill x={0} y={0} s="want this?" size={44} bg={GOLD} /></g>
  </Scene>;
};
export { ACT_COL, LILAC, CellHit };
