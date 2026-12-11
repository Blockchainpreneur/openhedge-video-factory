// TN2 v1 · 01_cold — the first 29 s: hectic, an event every ~0.8 s, every one on a spoken word. NO failure/loss imagery.
// Numbers: only 12 (top five), 305.1% (board 2026 + SRC bars), "1 hour a day". Rows other than #1 are dim.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Scene, slamS } from "../../bots3/figs/03";
import { SRC } from "../data";
import { Promises4v3, EstimateTag } from "../story";
import { PBox } from "../kit";

type B = Record<string, number>;
const D = (a: number, d: number) => Math.max(0.05, d) + 0 * a;
const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => t >= at && t < at + 0.9 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null;
const sp = (t: number, at: number) => (t >= at ? 0.92 + 0.08 * slam(t, at) : 0);

// ───────── the ring of 12 notches (reused in 02 `twelve`) ─────────
export const Ring12: React.FC<{ t: number; x: number; y: number; r: number; at: number[]; o?: number }> = ({ t, x, y, r, at, o = 1 }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r * 1.12} fill="none" stroke={W(0.3)} strokeWidth={Math.max(1.5, r * 0.012)} strokeDasharray="6 9" strokeDashoffset={-t * 16} />
  <circle cx={x} cy={y} r={r * 0.74} fill="none" stroke={W(0.12)} strokeWidth={1.4} />
  {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; const k = rp(t, at[i] ?? 1e9, 0.3, EZ); const r0 = r * 0.8, r1 = r * (1 + 0.1 * (1 - k) * 0 + 0.06 * Math.sin(k * Math.PI));
    return <g key={i}><line x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={W(0.28)} strokeWidth={r * 0.07} strokeLinecap="round" />
      {k > 0 && <><line x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={GOLD} strokeWidth={r * 0.07} strokeLinecap="round" opacity={k} />
        <line x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={GOLD} strokeWidth={r * 0.2} strokeLinecap="round" opacity={0.16 * k} />
        <circle cx={x + Math.cos(a) * r * 1.2} cy={y + Math.sin(a) * r * 1.2} r={r * 0.045} fill={GOLD} opacity={k * (0.6 + 0.4 * Math.sin(t * 5 + i))} /></>}
    </g>; })}
</g>;
const LIT_ALL = Array.from({ length: 12 }, () => -1);
const Corner: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 230, y = 200 }) => <Ring12 t={t} x={x} y={y} r={62 + 2 * Math.sin(t * 3)} at={LIT_ALL} />;

// ───────── q1 · ring of 12 lights one by one, "12" slam, pill "top five" ─────────
export const Q1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const at = Array.from({ length: 12 }, (_, i) => 0.08 + i * 0.105); const cx = 960, cy = 430;
  return <Scene t={t} seed={11}>
    <TickRing x={cx} y={cy} r={320} t={t} n={96} major={8} c={GOLD} o={0.5 * rp(t, 0, 0.4)} spin={14} />
    <Ring12 t={t} x={cx} y={cy} r={250} at={at} />
    {[0, 1, 2].map((j) => { const a = t * 1.6 + j * 2.09; return <circle key={j} cx={cx + Math.cos(a) * 320} cy={cy + Math.sin(a) * 320} r={7} fill="#fff" opacity={0.8 * rp(t, 0.2, 0.3)} />; })}
    <g transform={`translate(${cx},${cy}) scale(${sp(t, 0.05)})`}><Big x={0} y={72} s="12" size={210} c="#fff" /></g>
    {[3, 7, 11].map((i) => burst(t, at[i], cx + Math.cos((i / 12) * 6.283 - 1.5708) * 250, cy + Math.sin((i / 12) * 6.283 - 1.5708) * 250, GOLD, 160, 2))}
    {t >= 0.05 && <Rays x={cx} y={cy} t={t} at={0.05} c={GOLD} n={20} r0={80} r1={160} />}
    <g opacity={rp(t, b.top, 0.25)}><Pill x={cx} y={810} s="top five" size={50} bg={GOLD} /></g>
    {burst(t, b.top, cx, 810, GOLD, 160, 2)}
    <g opacity={rp(t, b.fin, 0.3)}><Lb x={cx} y={880} s="finishes" size={34} c={W(0.65)} /></g>
  </Scene>;
};

// ───────── q2 · contest rings, 12-ring shrinks to the corner ─────────
export const Q2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 430; const k = rp(t, 0.05, 0.7, EIO); const rs = [90, 150, 210, 270, 330]; const ap = [0.05, b.world, b.cup, b.of, b.trading];
  const a = t * 1.9;
  return <Scene t={t} seed={12}>
    {rs.map((r, i) => { const e = rp(t, ap[i], 0.35, EZ); return <g key={i} opacity={e}><circle cx={cx} cy={cy} r={r * (0.7 + 0.3 * e)} fill="none" stroke={i === 4 ? GOLD : POS} strokeWidth={2.4 + (i === 4 ? 1.5 : 0)} strokeOpacity={0.35 + 0.1 * i} /><circle cx={cx} cy={cy} r={r * (0.7 + 0.3 * e)} fill="none" stroke={i === 4 ? GOLD : POS} strokeWidth={12} strokeOpacity={0.07} /></g>; })}
    <TickRing x={cx} y={cy} r={372} t={t} n={120} major={10} c={GOLD} o={0.55 * rp(t, b.trading, 0.4)} spin={8} />
    <circle cx={cx + Math.cos(a) * 330} cy={cy + Math.sin(a) * 330} r={10} fill={GOLD} opacity={rp(t, b.trading - 0.1, 0.3)} />
    <circle cx={cx + Math.cos(-a * 1.3) * 210} cy={cy + Math.sin(-a * 1.3) * 210} r={8} fill="#fff" opacity={0.8 * rp(t, b.cup, 0.3)} />
    <circle cx={cx} cy={cy} r={22 + 3 * Math.sin(t * 4)} fill={POS} opacity={rp(t, 0.1, 0.3)} />
    <Ring12 t={t} x={lerp(cx, 230, k)} y={lerp(cy, 200, k)} r={lerp(250, 62, k)} at={LIT_ALL} />
    {[b.world, b.cup, b.trading].map((s, i) => <React.Fragment key={i}>{burst(t, s, cx, cy, i === 2 ? GOLD : POS, 300, 3)}</React.Fragment>)}
    <g opacity={rp(t, b.world, 0.3)}><Pill x={cx} y={850} s="World Cup of Trading" size={48} /></g>
  </Scene>;
};

// ───────── q3 · book-spine line art, stitch ─────────
export const Q3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sp3 = [{ x: 740, h: 420, e: 0.05 }, { x: 900, h: 360, e: 0.25 }, { x: 1060, h: 460, e: 0.45 }]; const base = 700; const rib = rp(t, b.book - 0.1, 0.6, EIO);
  const th = `M1380,260 C1300,420 1180,300 1120,${base - 470}`; const u = (t * 0.9) % 1;
  return <Scene t={t} seed={13}>
    <line x1={600} x2={1300} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2.4} strokeDasharray={`${700 * rp(t, 0, 0.4)} 700`} />
    {sp3.map((s, i) => { const e = rp(t, s.e, 0.4, EZ); const hh = s.h * e; return <g key={i} opacity={Math.min(1, e * 2)}>
      <rect x={s.x - 56} y={base - hh} width={112} height={hh} rx={6} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.2} />
      {e > 0.7 && [40, 70, s.h - 70, s.h - 40].map((y, j) => <line key={j} x1={s.x - 56} x2={s.x + 56} y1={base - y} y2={base - y} stroke={j % 3 ? W(0.4) : GOLD} strokeWidth={j % 3 ? 2 : 3.2} strokeDasharray={j % 3 ? `6 8` : undefined} strokeDashoffset={-t * 10} />)}
      {e > 0.7 && <rect x={s.x - 26} y={base - s.h / 2 - 48} width={52} height={96} rx={4} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="4 6" />}
    </g>; })}
    <path d={`M1060,${base - 460} C1010,${base - 300} 1130,${base - 160} 1090,${base + 70}`} fill="none" stroke={C.peach} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${rib} 1`} />
    <path d={th} fill="none" stroke={W(0.55)} strokeWidth={2.2} strokeDasharray="5 8" strokeDashoffset={-t * 26} opacity={rp(t, b.book - 0.1, 0.3)} />
    <circle cx={lerp(1380, 1120, u)} cy={lerp(260, base - 470, u * u)} r={9} fill={GOLD} opacity={rp(t, b.book - 0.1, 0.3)} />
    <g opacity={rp(t, b.former, 0.3)}><Pill x={960} y={840} s="former bookbinder" size={50} /></g>
    {burst(t, b.former, 960, 840, "#fff", 140, 2)}{burst(t, b.book, 1060, base - 160, C.peach, 220, 3)}
    <Corner t={t} />
  </Scene>;
};

// ───────── q4 · two giant letters slam from opposite sides ─────────
export const Q4: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 440; const N = 28; const col = rp(t, b.two - 0.15, 0.4, EIO); const sx = shake(t, b.two, 12) + shake(t, b.letters, 12);
  const pts = Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.283 + t * 0.4; return [cx + Math.cos(a) * 300 * (1 - 0.85 * col), cy + Math.sin(a) * 300 * (1 - 0.85 * col)] as const; });
  const ex = (at: number) => rp(t, at, 0.3, EIO);
  return <Scene t={t} seed={14}>
    <g transform={`translate(${sx},0)`}>
      <g opacity={rp(t, b.whole, 0.3) * (1 - col)}>
        <circle cx={cx} cy={cy} r={300} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="8 10" strokeDashoffset={-t * 20} />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={6} fill="#fff" opacity={0.8} />)}
        {rp(t, b.system, 0.5) > 0 && pts.map((p, i) => { const q = pts[(i + 9) % N]; const e = rp(t, b.system, 0.5); return <line key={i} x1={p[0]} y1={p[1]} x2={lerp(p[0], q[0], e)} y2={lerp(p[1], q[1], e)} stroke={POS} strokeOpacity={0.25} strokeWidth={1.4} />; })}
      </g>
      {t >= b.two && <g transform={`translate(${lerp(-320, 600, ex(b.two))},${cy + 130}) scale(${slamS(t, b.two)})`}><text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={400} fill="#fff">P</text></g>}
      {t >= b.letters && <g transform={`translate(${lerp(2240, 1320, ex(b.letters))},${cy + 130}) scale(${slamS(t, b.letters)})`}><text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={400} fill={C.peach}>B</text></g>}
    </g>
    {burst(t, b.two + 0.2, 600, cy, "#fff", 300, 3)}{burst(t, b.letters + 0.2, 1320, cy, C.peach, 300, 3)}
    {t >= b.two + 0.2 && <Rays x={600} y={cy} t={t} at={b.two + 0.2} c="#fff" n={16} r0={120} r1={140} />}
    {t >= b.letters + 0.2 && <Rays x={1320} y={cy} t={t} at={b.letters + 0.2} c={C.peach} n={16} r0={120} r1={140} />}
    <g opacity={rp(t, b.whole, 0.3)}><Pill x={cx} y={130} s="his whole system" size={44} /></g>
    <g opacity={rp(t, b.letters, 0.3)}><Pill x={cx} y={840} s="two letters" size={50} bg={GOLD} /></g>
    <Corner t={t} />
  </Scene>;
};

// ───────── q5 · PBox up and PBox down side by side ─────────
export const Q5: React.FC<{ t: number; b: B }> = ({ t, b }) => <Scene t={t} seed={15}>
  <PBox t={t} x={440} y={290} w={420} h={250} dir="up" at={0.04} letterAt={0.02} />
  <PBox t={t} x={1290} y={290} w={420} h={250} dir="down" at={b.b - 0.2} letterAt={b.b} col={POS} />
  <g opacity={rp(t, b.and, 0.25)} transform={`translate(960,415) scale(${sp(t, b.and)})`}><Big x={0} y={36} s="+" size={110} c={W(0.8)} /></g>
  <g opacity={rp(t, 0.02, 0.2)}><Pill x={620} y={790} s="P" size={72} /></g>
  <g opacity={rp(t, b.b, 0.2)}><Pill x={1500} y={790} s="B" size={72} bg={C.peach} /></g>
  {burst(t, 0.5, 620, 415, POS, 220, 3)}{burst(t, b.b + 0.45, 1500, 415, POS, 220, 3)}
  {[0, 1, 2, 3].map((i) => { const u = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={lerp(700, 1220, u)} cy={415 + 30 * Math.sin(u * 9)} r={5} fill={GOLD} opacity={0.7 * Math.sin(u * Math.PI) * rp(t, b.and, 0.3)} />; })}
  <Corner t={t} />
</Scene>;

// ───────── q6 · the 2026 board: Nill 305.1% (hold) beside four dim rows ─────────
export const Q6: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rows = SRC.board2026; const sc = 2.5; const x0 = 560; const rowY = (i: number) => 330 + i * 112;
  const v = count(t, b.three, b.land - b.three, rows[0].pct); const landed = t >= b.land; const scan = Math.min(4, Math.max(0, Math.floor((t - 1.05) / 0.17)));
  const frame = rp(t, 0.0, 0.6, EIO);
  return <Scene t={t} seed={16}>
    <rect x={80} y={240} width={1760} height={600} rx={22} fill="rgba(4,9,13,0.35)" stroke={W(0.35)} strokeWidth={2} pathLength={1} strokeDasharray={`${frame} 1`} />
    <line x1={x0} x2={x0} y1={270} y2={810} stroke={W(0.25)} strokeWidth={1.6} />
    {rows.map((r, i) => { const e = rp(t, 0.1 + i * 0.2, 0.35, EZ); const hero = i === 0; const bw = hero ? sc * v : sc * r.pct * Math.min(1, e * 1.2); const hl = t > 1.05 && t < 1.05 + 5 * 0.17 && scan === i;
      return <g key={i} opacity={hero ? Math.min(1, e * 2) : e * 0.42 + (hl ? 0.25 : 0)}>
        <circle cx={130} cy={rowY(i)} r={26} fill="none" stroke={hero ? GOLD : W(0.7)} strokeWidth={2.6} /><Lb x={130} y={rowY(i) + 11} s={String(r.rank)} size={32} c={hero ? GOLD : "#fff"} />
        <Lb x={190} y={rowY(i) + 11} s={r.name} size={34} c="#fff" a="start" />
        <rect x={x0} y={rowY(i) - 24} width={Math.max(2, bw)} height={48} rx={6} fill={hero ? POS : "#fff"} fillOpacity={hero ? 0.28 : 0.2} stroke={hero ? POS : "#fff"} strokeWidth={hero ? 3.2 : 2} />
        {hero && Array.from({ length: 5 }, (_, j) => { const u = (t * 0.6 + j / 5) % 1; return bw > 30 ? <circle key={j} cx={x0 + u * bw} cy={rowY(0) + 10 * Math.sin(j * 2 + t * 3)} r={4} fill="#fff" opacity={0.7 * Math.sin(u * Math.PI)} /> : null; })}
        {!hero && <Lb x={x0 + Math.max(2, bw) + 14} y={rowY(i) + 11} s={`${r.pct}%`} size={34} c="#fff" a="start" />}
      </g>; })}
    <g transform={`translate(${x0 + sc * v + 34},${rowY(0) + 38}) scale(${landed ? 0.92 + 0.08 * slam(t, b.land) : 1})`} opacity={rp(t, b.three - 0.1, 0.25)}><Big x={0} y={0} s={`${v.toFixed(1)}%`} size={112} c={landed ? "#fff" : POS} a="start" /></g>
    {landed && <><Rings x={x0 + sc * 305.1} y={rowY(0)} t={t} at={b.land} c={GOLD} R={260} n={3} /><Rays x={x0 + sc * 305.1} y={rowY(0)} t={t} at={b.land} c={GOLD} n={18} r0={40} r1={120} /></>}
    <g opacity={rp(t, b.twenty, 0.25)}><Pill x={1500} y={170} s="2026 · forex" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, b.led, 0.25)}><Pill x={430} y={170} s="the board" size={40} /></g>
  </Scene>;
};

// ───────── q7 · a 24-tick day ring, ONE hour lit ─────────
export const Q7: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 430, r = 240; const a0 = -Math.PI / 2 + (7 / 24) * 6.283; const hit = rp(t, b.hour, 0.3, EZ); const swp = (t * 4.2) % 6.283 - Math.PI / 2;
  return <Scene t={t} seed={17}>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 6.283 - Math.PI / 2; const e = rp(t, 0.02 + i * 0.01, 0.2); const on = i === 7; return <line key={i} x1={cx + Math.cos(a) * (r - (on ? 46 : 20))} y1={cy + Math.sin(a) * (r - (on ? 46 : 20))} x2={cx + Math.cos(a) * (r + 14)} y2={cy + Math.sin(a) * (r + 14)} stroke={on && hit > 0 ? GOLD : W(0.5)} strokeWidth={on && hit > 0 ? 9 : 3} opacity={e} strokeLinecap="round" />; })}
    <path d={`M${cx + Math.cos(a0 - 0.13) * (r - 40)},${cy + Math.sin(a0 - 0.13) * (r - 40)} A${r - 40},${r - 40} 0 0 1 ${cx + Math.cos(a0 + 0.13) * (r - 40)},${cy + Math.sin(a0 + 0.13) * (r - 40)} L${cx + Math.cos(a0 + 0.13) * (r + 14)},${cy + Math.sin(a0 + 0.13) * (r + 14)} A${r + 14},${r + 14} 0 0 0 ${cx + Math.cos(a0 - 0.13) * (r + 14)},${cy + Math.sin(a0 - 0.13) * (r + 14)} Z`} fill={GOLD} fillOpacity={0.5 * hit} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(swp) * (r - 30)} y2={cy + Math.sin(swp) * (r - 30)} stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
    <circle cx={cx} cy={cy} r={10} fill={POS} />
    <g transform={`translate(${cx},${cy + 120}) scale(${sp(t, 0.02)})`}><Big x={0} y={36} s="1" size={150} c="#fff" /></g>
    {burst(t, b.hour, cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, GOLD, 200, 3)}
    <g opacity={rp(t, b.one, 0.2)}><Pill x={cx} y={810} s="1 hour a day" size={52} bg={GOLD} /></g>
    <Corner t={t} />
  </Scene>;
};

// ───────── q8 · P ? B ─────────
export const Q8: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e1 = rp(t, 0, 0.35, EIO), e2 = rp(t, b.how, 0.35, EIO); const link = rp(t, b.can, 0.6, EIO);
  return <Scene t={t} seed={18}>
    <g transform={`translate(${lerp(-200, 420, e1)},${560}) scale(${sp(t, 0.02) || 1})`} opacity={e1}><text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={330} fill="#fff">P</text></g>
    <g transform={`translate(${lerp(2120, 1500, e2)},${560}) scale(${sp(t, b.how) || 1})`} opacity={e2}><text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={330} fill={C.peach}>B</text></g>
    <path d="M560,430 C760,330 1160,330 1360,430" fill="none" stroke={W(0.5)} strokeWidth={3} strokeDasharray="6 12" strokeDashoffset={-t * 30} pathLength={1} opacity={link} />
    {[0, 1, 2, 3, 4].map((i) => { const u = (t * 0.45 + i / 5) % 1; const x = lerp(560, 1360, u); const y = 430 - 100 * Math.sin(u * Math.PI) * 0.85; return <circle key={i} cx={x} cy={y} r={6} fill={GOLD} opacity={link * 0.8 * Math.sin(u * Math.PI)} />; })}
    <g opacity={rp(t, b.two, 0.3)}><QMark t={t} at={b.two} x={960} y={420} size={340} fs={false} /></g>
    {burst(t, b.two, 960, 420, C.peach, 300, 3)}{burst(t, b.edge, 960, 420, GOLD, 340, 3)}
    <g opacity={rp(t, b.edge, 0.25)}><Pill x={960} y={830} s="an edge?" size={56} bg={GOLD} /></g>
    <Corner t={t} />
  </Scene>;
};

// ───────── o1..o4 · the four promises, one in focus + its own visual ─────────
const Cards: React.FC<{ t: number; on: number[]; focus: number }> = ({ t, on, focus }) =>
  <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 470px", transform: "translate(0px,-170px) scale(0.8)" }}><Promises4v3 t={t} on={on} focus={focus} /></div>;
const Hero: React.FC<{ n: number; children: React.ReactNode; t: number }> = ({ n, children, t }) => <><Svg><Ambient2 t={t} seed={20 + n} /></Svg><Svg>{children}</Svg></>;
const Ambient2: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <g opacity={0.9}>{Array.from({ length: 30 }, (_, i) => { const x = ((i * 137 + seed * 71) % 1920), y = ((i * 89 + seed * 37) % 1080); return <circle key={i} cx={(x + t * (6 + (i % 5) * 3)) % 1920} cy={y} r={1.6 + (i % 3)} fill="#fff" opacity={0.07 + 0.07 * Math.sin(t * 1.3 + i)} />; })}</g>;

export const O1: React.FC<{ t: number; on: number[]; b: B }> = ({ t, on, b }) => { const tc = t + on[0];
  const pP = rp(t, 0.05, 0.6, EIO), pB = rp(t, b.letters - 0.1, 0.8, EIO);
  const Pd = "M0,0 V250 M0,0 H95 C175,0 175,125 95,125 H0"; const Bd = "M0,0 V250 M0,0 H90 C160,0 160,125 90,125 H0 M0,125 H105 C190,125 190,250 105,250 H0";
  return <><Hero n={1} t={t}><g /></Hero><Cards t={tc} on={on} focus={0} />
    <Svg>
      <g transform="translate(700,560)"><path d={Pd} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pP} 1`} /><path d={Pd} fill="none" stroke="#fff" strokeWidth={26} strokeOpacity={0.1} pathLength={1} strokeDasharray={`${pP} 1`} /></g>
      <g transform="translate(1100,560)"><path d={Bd} fill="none" stroke={C.peach} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pB} 1`} /><path d={Bd} fill="none" stroke={C.peach} strokeWidth={26} strokeOpacity={0.1} pathLength={1} strokeDasharray={`${pB} 1`} /></g>
      <circle cx={700 + 60 * Math.sin(t * 3)} cy={560 + 250 * pP} r={9} fill={GOLD} opacity={pP < 1 ? 1 : 0} /><circle cx={1100 + 50 * Math.sin(t * 3)} cy={560 + 250 * pB} r={9} fill={GOLD} opacity={pB > 0 && pB < 1 ? 1 : 0} />
      <g opacity={rp(t, b.both, 0.25)}><Pill x={960} y={870} s="both letters" size={44} /></g>
      {burst(t, b.drawn, 900, 690, GOLD, 300, 3)}
    </Svg></>;
};

export const O2: React.FC<{ t: number; on: number[]; b: B }> = ({ t, on, b }) => { const tc = t + on[1];
  const base = 720; const pushes = [b.rule + 0.15, b.never - 0.1, b.breaks - 0.35];
  const dip = pushes.reduce((s, p) => { if (t < p) return s; const a = t - p; return s + (a < 0.14 ? 60 * (a / 0.14) : 60 * Math.exp(-(a - 0.14) * 7) * Math.cos((a - 0.14) * 22)); }, 0);
  const handY = (() => { let y = 560 - 40 * Math.sin(t * 2); for (const p of pushes) { if (t >= p - 0.25 && t < p + 0.5) { const a = t - p; y = a < 0 ? lerp(560, 640, (a + 0.25) / 0.25) : a < 0.14 ? lerp(640, 668, a / 0.14) : lerp(668, 540, Math.min(1, (a - 0.14) / 0.35)); } } return y; })();
  const lock = rp(t, b.breaks, 0.3, EZ); const px = Array.from({ length: 14 }, (_, i) => [500 + i * 65, 600 - 55 * Math.sin(i * 0.9 + t * 1.5) - (i % 2) * 20] as const);
  return <><Cards t={tc} on={on} focus={1} />
    <Svg>
      <Ambient2 t={t} seed={22} />
      <path d={path(px.slice(0, Math.max(2, Math.round(14 * rp(t, 0, 0.5)))))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={0.85} />
      <line x1={500} x2={1420} y1={base + dip} y2={base + dip} stroke={C.peach} strokeWidth={14} strokeLinecap="round" strokeOpacity={0.2} /><line x1={500} x2={1420} y1={base + dip} y2={base + dip} stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(1210,${handY - 30})`} opacity={rp(t, b.rule - 0.1, 0.25)}><path d="M0,0 V-70 M-26,-34 L0,0 L26,-34" fill="none" stroke={C.peach} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" transform="rotate(180) translate(0,-30)" /><circle cx={0} cy={-90} r={34} fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={4} /><path d="M-14,-90 h28 M0,-104 v28" stroke={C.peach} strokeWidth={3} /></g>
      {pushes.map((p, i) => <React.Fragment key={i}>{burst(t, p + 0.14, 1210, base, C.peach, 130, 2)}</React.Fragment>)}
      <g opacity={lock} transform={`translate(960,${base + 100}) scale(${0.7 + 0.3 * lock})`}><rect x={-34} y={-8} width={68} height={52} rx={10} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={4} /><path d="M-18,-8 V-30 a18,18 0 0 1 36,0 V-8" fill="none" stroke="#fff" strokeWidth={4} /><circle cy={18} r={6} fill={C.peach} /></g>
      {burst(t, b.breaks, 960, base + 120, "#fff", 180, 3)}
      <g opacity={rp(t, b.rule, 0.25)}><Pill x={620} y={870} s="the rule" size={44} bg={C.peach} /></g>
      <g opacity={rp(t, b.never, 0.25)}><Pill x={1300} y={870} s="never breaks" size={44} /></g>
    </Svg></>;
};

export const O3: React.FC<{ t: number; on: number[]; b: B }> = ({ t, on, b }) => { const tc = t + on[2];
  const s = sp(t, b.math + 0.05); const dash = (x: number, w: number, y: number, e: number) => <g opacity={e}><rect x={x} y={y} width={w} height={70} rx={35} fill={C.peach} fillOpacity={0.08 + 0.04 * Math.sin(t * 2)} stroke={C.peach} strokeWidth={2.6} strokeDasharray="12 8" strokeDashoffset={-t * 14} /></g>;
  return <><Cards t={tc} on={on} focus={2} />
    <Svg>
      <Ambient2 t={t} seed={23} />
      <g transform={`translate(960,650) rotate(${-6 + 1.5 * Math.sin(t * 2)}) scale(${s})`} opacity={s > 0 ? 1 : 0}><EstimateTag x={0} y={0} t={t} size={92} /></g>
      {dash(240, 520, 770, rp(t, b.labelled - 0.1, 0.3))}{dash(1160, 520, 770, rp(t, b.estimates - 0.2, 0.3))}
      {dash(240, 360, 560, rp(t, b.math + 0.3, 0.3))}{dash(1320, 360, 560, rp(t, b.labelled + 0.3, 0.3))}
      {burst(t, b.math + 0.05, 960, 650, C.peach, 360, 3)}{burst(t, b.estimates, 960, 650, C.peach, 300, 2)}
      <g opacity={rp(t, b.math, 0.25)}><Pill x={960} y={860} s="my math" size={44} /></g>
    </Svg></>;
};

export const O4: React.FC<{ t: number; on: number[]; b: B; Plug: React.FC<{ t: number; click: number; bRun: number; bCode: number }> }> = ({ t, on, b, Plug }) =>
  <><Cards t={t + on[3]} on={on} focus={3} />
    <div style={{ position: "absolute", inset: 0, transformOrigin: "1060px 440px", transform: "translate(0px,250px) scale(0.7)" }}><Plug t={t} click={b.click} bRun={b.run} bCode={b.code} /></div>
    <Svg><g opacity={rp(t, b.click + 0.3, 0.3)}><Pill x={400} y={860} s="no code" size={40} bg={C.peach} /></g></Svg></>;

// ───────── loop · four pills + the "?" ─────────
export const Loop: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const pills = [{ s: "two letters", x: 420, y: 330, at: b.can, c: "#fff" }, { s: "one rule", x: 420, y: 530, at: b.two, c: C.peach }, { s: "my math", x: 1500, y: 330, at: b.letters, c: GOLD }, { s: "plug and play", x: 1500, y: 530, at: b.really, c: POS }];
  return <Scene t={t} seed={19}>
    <g opacity={rp(t, b.can, 0.3)}><QMark t={t} at={b.can} x={960} y={420} size={420} fs={false} /></g>
    {pills.map((p, i) => <g key={i}>
      <path d={`M${p.x + (p.x < 960 ? 190 : -190)},${p.y} C${p.x < 960 ? 700 : 1220},${p.y} ${p.x < 960 ? 760 : 1160},420 ${p.x < 960 ? 800 : 1120},420`} fill="none" stroke={p.c} strokeWidth={2.4} strokeDasharray="5 9" strokeDashoffset={-t * 28} opacity={rp(t, p.at, 0.3) * 0.8} />
      <g opacity={rp(t, p.at, 0.25)}><Pill x={p.x} y={p.y} s={p.s} size={46} bg={p.c === "#fff" ? undefined : p.c} /></g>{burst(t, p.at, p.x, p.y, p.c, 150, 2)}</g>)}
    {burst(t, b.enough, 960, 420, C.peach, 380, 3)}
    <g opacity={rp(t, b.really, 0.3)}><Pill x={960} y={830} s="really enough?" size={52} /></g>
  </Scene>;
};
export { c01, D };
