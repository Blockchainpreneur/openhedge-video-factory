// TN2 v1 · 02_setup — the stage, the contest, Williams 1987, Nill, the bookbinder, the family, the 12 count, the check, "his claims".
// Numbers: only since 1983 (SRC), +11,376% on $10,000 in 1987 (SRC.williams), 2018 (spoken), 12 (spoken). No trade stats of his; the table is EMPTY (no numbers).
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Lb, Big, Pill, path, count, TickRing, W, rp, lerp, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Scene, slamS } from "../../bots3/figs/03";
import { SRC } from "../data";
import { Ring12 } from "./01";

type B = Record<string, number>;
const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => t >= at && t < at + 0.9 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null;
const sp = (t: number, at: number) => (t >= at ? 0.92 + 0.08 * slam(t, at) : 0);
const fmtK = (v: number) => Math.round(v).toLocaleString("en-US");

// ───────── r / wc · contest rings ─────────
export const Stage: React.FC<{ t: number; b: B; mode: "r" | "wc" }> = ({ t, b, mode }) => {
  const cx = 960, cy = 430; const rs = [90, 150, 210, 270, 330]; const wc = mode === "wc";
  const ap = wc ? [0.05, 0.2, 0.35, 0.5, 0.65] : [0.05, 0.3, 0.55, 0.8, b.stage + 0.3]; const a = t * 1.7;
  const rows = [0, 1, 2].map((i) => rp(t, (wc ? b.results : 1e9) + i * 0.16, 0.35, EZ));
  const pub = wc ? rp(t, b.pub, 0.6, EIO) : 0;
  return <Scene t={t} seed={21}>
    {rs.map((r, i) => { const e = rp(t, ap[i], 0.35, EZ); return <g key={i} opacity={e}><circle cx={cx} cy={cy} r={r * (0.7 + 0.3 * e)} fill="none" stroke={i === 4 ? GOLD : POS} strokeWidth={2.4 + (i === 4 ? 1.4 : 0)} strokeOpacity={0.35 + 0.1 * i} /><circle cx={cx} cy={cy} r={r * (0.7 + 0.3 * e)} fill="none" stroke={i === 4 ? GOLD : POS} strokeWidth={12} strokeOpacity={0.07} /></g>; })}
    <TickRing x={cx} y={cy} r={372} t={t} n={120} major={10} c={GOLD} o={0.55 * rp(t, ap[4], 0.4)} spin={8} />
    <circle cx={cx + Math.cos(a) * 330} cy={cy + Math.sin(a) * 330} r={10} fill={GOLD} opacity={rp(t, ap[4], 0.3)} />
    <circle cx={cx + Math.cos(-a * 1.3) * 210} cy={cy + Math.sin(-a * 1.3) * 210} r={8} fill="#fff" opacity={0.8 * rp(t, ap[2], 0.3)} />
    <circle cx={cx} cy={cy} r={24 + 4 * Math.sin(t * 4)} fill={POS} opacity={rp(t, 0.1, 0.3)} />
    {rs.map((r, i) => <React.Fragment key={i}>{burst(t, ap[i] + 0.05, cx, cy, i === 4 ? GOLD : POS, r + 40, 1)}</React.Fragment>)}
    {!wc && <g opacity={rp(t, b.stage, 0.3)}><Pill x={cx} y={850} s="the stage" size={48} /></g>}
    {wc && <>
      <g opacity={rp(t, b.champ, 0.3)} transform={`translate(0,${(1 - rp(t, b.champ, 0.3)) * 20})`}><Pill x={cx} y={130} s="since 1983" size={48} bg={GOLD} /></g>
      {burst(t, b.champ, cx, 130, GOLD, 150, 2)}{burst(t, b.trading, cx, cy, GOLD, 380, 3)}
      <g transform="translate(1500,300)">{rows.map((e, i) => <g key={i} opacity={e} transform={`translate(${(1 - e) * 120},${i * 84})`}>
        <rect width={300} height={54} rx={12} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2.4} /><circle cx={30} cy={27} r={9} fill={GOLD} /><line x1={60} x2={60 + 200 - i * 50} y1={27} y2={27} stroke={W(0.5)} strokeWidth={4} strokeLinecap="round" /></g>)}</g>
      <path d="M1500,540 C1400,640 1200,760 1060,810" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 10" strokeDashoffset={-t * 30} opacity={pub} />
      {[0, 1, 2, 3].map((i) => { const u = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={lerp(1500, 1060, u)} cy={lerp(540, 810, u * u * 0.8 + u * 0.2)} r={6} fill={GOLD} opacity={pub * Math.sin(u * Math.PI)} />; })}
      <g opacity={rp(t, b.robbins, 0.3)}><Pill x={cx} y={850} s="Robbins Trading Company" size={46} /></g>
      {burst(t, b.robbins, cx, 850, "#fff", 200, 2)}{burst(t, b.company, cx, 850, GOLD, 360, 3)}
      {t >= b.company && <Rays x={cx} y={850} t={t} at={b.company} c={GOLD} n={18} r0={60} r1={120} />}
    </>}
  </Scene>;
};

// ───────── real · real money, highest % wins ─────────
export const Real: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const coins = [0, b.money, b.money + 0.25]; const flip = Math.abs(Math.cos(t * 4.2)); const hs = [200, 300, 420, 560]; const ts = [b.highest, b.pct, b.ret, b.wins];
  return <Scene t={t} seed={22}>
    {coins.map((s, i) => { const e = rp(t, s, 0.3, EZ); return <g key={i} opacity={e} transform={`translate(520,${640 - i * 46 - (1 - e) * 90})`}><ellipse rx={150} ry={44} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={4} /><ellipse cy={-14} rx={150} ry={44} fill="rgba(4,9,13,0.85)" stroke={GOLD} strokeWidth={3} /></g>; })}
    <g transform={`translate(520,360)`} opacity={rp(t, 0.05, 0.3)}><ellipse rx={Math.max(8, 110 * flip)} ry={110} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily={display} fontSize={92} fontWeight={300} fill={GOLD} opacity={flip}>$</text></g>
    {burst(t, b.money, 520, 560, GOLD, 220, 3)}
    <g opacity={rp(t, 0.02, 0.25)}><Pill x={520} y={850} s="real money" size={50} bg={GOLD} /></g>
    <line x1={1060} x2={1760} y1={760} y2={760} stroke={W(0.5)} strokeWidth={2} />
    {hs.map((h, i) => { const e = rp(t, ts[i], 0.45, EZ); const last = i === 3; return <g key={i}><rect x={1100 + i * 170} y={760 - h * e} width={120} height={h * e} rx={6} fill={last ? GOLD : "#fff"} fillOpacity={last ? 0.28 : 0.14} stroke={last ? GOLD : W(0.7)} strokeWidth={last ? 3.4 : 2.2} />
      {e > 0.4 && Array.from({ length: 3 }, (_, j) => { const u = (t * 0.6 + j / 3) % 1; return <circle key={j} cx={1130 + i * 170 + j * 30} cy={760 - u * h * e} r={3.5} fill={last ? GOLD : "#fff"} opacity={0.7 * Math.sin(u * Math.PI)} />; })}</g>; })}
    <g opacity={rp(t, b.pct, 0.3)} transform={`translate(1230,260) scale(${sp(t, b.pct) || 1})`}><Big x={0} y={50} s="%" size={170} c={POS} /></g>
    {t >= b.wins && <g transform={`translate(${1100 + 3 * 170 + 60},${760 - 560 - 90})`}><path d="M-44,30 L-44,-14 L-22,6 L0,-34 L22,6 L44,-14 L44,30 Z" fill="none" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" /></g>}
    {burst(t, b.wins, 1700, 200, GOLD, 240, 3)}
    <g opacity={rp(t, b.highest, 0.3)}><Pill x={1400} y={850} s="highest % wins" size={46} /></g>
  </Scene>;
};

// ───────── lw · ONE tall mint bar +11,376% ─────────
export const LW: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const W0 = SRC.williams; const e = rp(t, b.eleven, b.land - b.eleven, EIO); const v = count(t, b.eleven, b.land - b.eleven, W0.pct); const landed = t >= b.land; const BASE = 800, H = 560, bx = 1240;
  return <Scene t={t} seed={23}>
    <line x1={200} x2={900} y1={440} y2={440} stroke={W(0.5)} strokeWidth={2.4} pathLength={1} strokeDasharray={`${rp(t, b.nineteen, 0.5)} 1`} />
    {Array.from({ length: 8 }, (_, i) => { const on = i === 5; const k = rp(t, b.nineteen + i * 0.05, 0.2); return <line key={i} x1={200 + i * 100} x2={200 + i * 100} y1={440 - (on ? 36 : 16)} y2={440 + (on ? 36 : 16)} stroke={on && t >= b.eighty ? GOLD : W(0.6)} strokeWidth={on && t >= b.eighty ? 8 : 3} opacity={k} strokeLinecap="round" />; })}
    <g opacity={rp(t, b.eighty, 0.25)} transform={`translate(700,330) scale(${sp(t, b.eighty) || 1})`}><Big x={0} y={36} s="1987" size={100} c={GOLD} /></g>
    {burst(t, b.eighty, 700, 440, GOLD, 200, 3)}
    <g opacity={rp(t, b.larry, 0.3)}><circle cx={300} cy={630} r={64} fill="none" stroke="#fff" strokeWidth={3.4} /><circle cx={300} cy={630} r={82} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 9" strokeDashoffset={-t * 14} /><Lb x={300} y={650} s="LW" size={54} c="#fff" /></g>
    <g opacity={rp(t, b.larry, 0.3)}><Pill x={640} y={630} s="Larry Williams · 1987" size={42} /></g>
    <line x1={1040} x2={1700} y1={BASE} y2={BASE} stroke={W(0.55)} strokeWidth={2} />
    <rect x={bx - 110} y={BASE - H} width={220} height={H} rx={8} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 12} opacity={rp(t, b.made, 0.4) * (1 - e)} />
    <rect x={bx - 110} y={BASE - H * e} width={220} height={Math.max(0, H * e)} rx={8} fill={POS} fillOpacity={0.24} stroke={POS} strokeWidth={3.4} />
    {e > 0 && Array.from({ length: 5 }, (_, j) => { const u = (t * 0.7 + j / 5) % 1; return <circle key={j} cx={bx - 80 + j * 40} cy={BASE - u * H * e} r={4} fill="#fff" opacity={0.75 * Math.sin(u * Math.PI)} />; })}
    {e > 0 && <line x1={bx - 110} x2={bx + 110} y1={BASE - H * e} y2={BASE - H * e} stroke="#fff" strokeWidth={5} opacity={0.7 + 0.3 * Math.sin(t * 6)} />}
    <g opacity={rp(t, b.eleven - 0.1, 0.25)} transform={`translate(${bx},${BASE - H * e - 70}) scale(${landed ? 0.92 + 0.08 * slam(t, b.land) : 1})`}><Big x={0} y={0} s={`+${fmtK(v)}%`} size={112} c={landed ? "#fff" : POS} /></g>
    {landed && <><Rings x={bx} y={BASE - H} t={t} at={b.land} c={POS} R={300} n={3} /><Rays x={bx} y={BASE - H} t={t} at={b.land} c={POS} n={18} r0={60} r1={120} /></>}
    <g opacity={rp(t, b.ten, 0.25)}><rect x={bx + 150} y={BASE - 60} width={60} height={60} rx={6} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 10} /><Pill x={bx + 300} y={BASE - 110} s="$10,000" size={44} bg={GOLD} /></g>
    {t >= b.on && <path d={`M${bx + 180},${BASE - 70} C${bx + 260},${BASE - 300} ${bx + 120},${BASE - H + 60} ${bx + 20},${BASE - H + 10}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="7 9" strokeDashoffset={-t * 30} opacity={rp(t, b.on, 0.3)} />}
    {burst(t, b.dollars, bx + 180, BASE - 30, GOLD, 200, 3)}
  </Scene>;
};

// ───────── nill · monogram + forex ─────────
export const Nill: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const forex = rp(t, b.forex, 0.3, EZ); const sw = (t * 1.2) % 1;
  return <Scene t={t} seed={24}>
    <g opacity={rp(t, 0.02, 0.3)}><circle cx={640} cy={420} r={170} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={4} /><circle cx={640} cy={420} r={205} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="8 10" strokeDashoffset={-t * 18} />
      <Lb x={640} y={470} s="PN" size={150} c="#fff" w={300} /></g>
    <TickRing x={640} y={420} r={250} t={t} n={80} major={10} c={GOLD} o={0.5 * rp(t, b.nill, 0.4)} spin={10} />
    {[0, 1, 2].map((j) => { const a = t * 1.5 + j * 2.09; return <circle key={j} cx={640 + Math.cos(a) * 250} cy={420 + Math.sin(a) * 250} r={8} fill={GOLD} opacity={rp(t, b.nill, 0.3)} />; })}
    {burst(t, b.nill, 640, 420, POS, 300, 3)}
    <g opacity={forex} transform={`translate(1300,420) scale(${0.85 + 0.15 * forex})`}>
      <circle cx={-110} r={80} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={4} /><Lb x={-110} y={22} s="€" size={74} c="#fff" /><circle cx={110} r={80} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={4} /><Lb x={110} y={22} s="$" size={74} c={GOLD} />
      <path d="M-30,-34 C0,-70 0,-70 30,-34 M-30,34 C0,70 0,70 30,34" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeDasharray="6 8" strokeDashoffset={-t * 26} />
      <circle cx={lerp(-110, 110, sw)} cy={-100 * Math.sin(sw * Math.PI)} r={7} fill={POS} /></g>
    {burst(t, b.forex, 1300, 420, GOLD, 260, 3)}
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={960} y={800} s={t >= b.forex ? "Patrick Nill · forex" : "Patrick Nill"} size={50} /></g>
    <g opacity={rp(t, b.plays, 0.3)}><path d="M860,420 L1130,420" stroke={W(0.55)} strokeWidth={3} strokeDasharray="6 10" strokeDashoffset={-t * 28} /></g>
  </Scene>;
};

// ───────── bind · bookbinding line art, 2018 ─────────
export const Bind: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const books = [0, 0.25, 0.5, 0.75]; const flow = rp(t, b.sold, 0.5, EIO); const v = count(t, b.in, b.land - b.in, 2018, 2010); const landed = t >= b.land; const u = (t * 0.8) % 1;
  const ln = Array.from({ length: 24 }, (_, i) => [1000 + i * 28, 640 - i * 8 - 40 * Math.sin(i * 0.8)] as const); const ce = rp(t, b.trade, 0.6, EIO);
  return <Scene t={t} seed={25}>
    {books.map((s, i) => { const e = rp(t, s, 0.35, EZ); const y = 640 - i * 78; return <g key={i} opacity={e} transform={`translate(${(1 - e) * -160},0)`}>
      <rect x={340} y={y - 60} width={440} height={68} rx={8} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.2} /><line x1={400} x2={400} y1={y - 60} y2={y + 8} stroke={GOLD} strokeWidth={3} /><line x1={720} x2={720} y1={y - 60} y2={y + 8} stroke={GOLD} strokeWidth={3} />
      <line x1={430} x2={690} y1={y - 26} y2={y - 26} stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="8 8" strokeDashoffset={-t * 16} /></g>; })}
    <path d={`M780,${640 - 3 * 78 - 40} C860,260 900,260 860,360 C830,430 800,330 760,${640 - 100}`} fill="none" stroke={C.peach} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${rp(t, 0.5, 0.6)} 1`} />
    <circle cx={lerp(340, 780, u)} cy={640 - 3 * 78 - 26 + 4 * Math.sin(u * 30)} r={7} fill={GOLD} opacity={rp(t, 0.6, 0.3)} />
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={560} y={780} s="bookbinder" size={46} /></g>
    <g opacity={flow}><path d="M800,500 C920,460 1000,470 1100,470" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="7 9" strokeDashoffset={-t * 30} />
      {[0, 1, 2, 3].map((i) => { const q = (t * 0.6 + i / 4) % 1; return <circle key={i} cx={lerp(800, 1100, q)} cy={lerp(500, 470, q) - 30 * Math.sin(q * Math.PI)} r={6} fill={GOLD} opacity={Math.sin(q * Math.PI)} />; })}</g>
    <g opacity={rp(t, b.sold, 0.3)}><Pill x={620} y={140} s="sold it all" size={48} bg={GOLD} /></g>
    {burst(t, b.sold, 600, 470, GOLD, 260, 3)}
    <g opacity={rp(t, b.in - 0.1, 0.25)} transform={`translate(1350,330) scale(${landed ? 0.92 + 0.08 * slam(t, b.land) : 1})`}><Big x={0} y={0} s={String(Math.round(v))} size={170} c={landed ? "#fff" : POS} /></g>
    {landed && <><Rings x={1350} y={290} t={t} at={b.land} c={POS} R={260} n={3} /></>}
    <g opacity={ce}><path d={path(ln.slice(0, Math.max(2, Math.round(24 * ce))))} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinejoin="round" /><circle cx={ln[Math.max(1, Math.round(23 * ce))][0]} cy={ln[Math.max(1, Math.round(23 * ce))][1]} r={9} fill={POS} /></g>
    <g opacity={rp(t, b.full, 0.3)}><Pill x={1350} y={800} s="full time" size={46} /></g>
    {burst(t, b.full, 1350, 800, "#fff", 160, 2)}
  </Scene>;
};

// ───────── fam · casino / gambling (quotes, dim white) ─────────
const Heads: React.FC<{ x: number; n: number; e: number; t: number }> = ({ x, n, e, t }) => <g opacity={e}>{Array.from({ length: n }, (_, i) => { const dx = (i - (n - 1) / 2) * 130; const bob = 6 * Math.sin(t * 2.4 + i * 1.7); return <g key={i} transform={`translate(${x + dx},${520 + bob})`}><circle r={46} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.4} /><path d="M-70,110 C-70,40 70,40 70,110" fill="none" stroke="#fff" strokeWidth={3.4} /></g>; })}</g>;
const Bubble: React.FC<{ x: number; y: number; s: string; e: number; t: number; at: number }> = ({ x, y, s, e, t, at }) => <g opacity={e} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e})`}>
  <rect x={-210} y={-60} width={420} height={120} rx={36} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={2.8} /><path d="M-30,60 L0,110 L30,60" fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={2.8} strokeLinejoin="round" />
  <Lb x={0} y={22} s={`“${s}”`} size={64} c={W(0.7)} /></g>;
export const Fam: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  return <Scene t={t} seed={26}>
    <Heads x={520} n={2} e={rp(t, b.parents, 0.35, EZ)} t={t} /><Heads x={1400} n={3} e={rp(t, b.friends, 0.35, EZ)} t={t} />
    <g opacity={rp(t, b.parents, 0.3)}><Pill x={520} y={760} s="his parents" size={44} /></g><g opacity={rp(t, b.friends, 0.3)}><Pill x={1400} y={760} s="his friends" size={44} /></g>
    <path d="M520,330 C520,300 520,290 520,260" stroke={W(0.5)} strokeWidth={3} strokeDasharray="5 8" strokeDashoffset={-t * 20} opacity={rp(t, b.said1, 0.3)} />
    <Bubble x={520} y={210} s="casino" e={rp(t, b.casino, 0.3, EZ)} t={t} at={b.casino} /><Bubble x={1400} y={210} s="gambling" e={rp(t, b.gambling, 0.3, EZ)} t={t} at={b.gambling} />
    {burst(t, b.parents, 520, 520, "#fff", 200, 2)}{burst(t, b.casino, 520, 210, W(0.8), 200, 2)}{burst(t, b.friends, 1400, 520, "#fff", 200, 2)}{burst(t, b.gambling, 1400, 210, W(0.8), 200, 2)}
    {Array.from({ length: 6 }, (_, i) => { const q = (t * 0.45 + i / 6) % 1; return <circle key={i} cx={lerp(640, 1280, q)} cy={560 + 20 * Math.sin(q * 12 + i)} r={4} fill="#fff" opacity={0.4 * Math.sin(q * Math.PI)} />; })}
  </Scene>;
};

// ───────── twelve · the 12-ring again ─────────
export const Twelve: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const at = Array.from({ length: 12 }, (_, i) => b.top - 0.1 + i * ((b.twelve - b.top + 0.1) / 11)); const cx = 1120, cy = 430; const rec = Math.sin(t * 6) > 0 ? 1 : 0.2; const lp = rp(t, b.recreating, 0.8, EIO);
  return <Scene t={t} seed={27}>
    <g opacity={rp(t, b.video, 0.3)} transform={`translate(${lerp(-100, 400, rp(t, b.video, 0.4, EIO))},430)`}>
      <rect x={-170} y={-110} width={340} height={220} rx={22} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={4} /><path d="M-30,-50 L50,0 L-30,50 Z" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
      <circle cx={130} cy={-70} r={9} fill={C.peach} opacity={rec} /></g>
    <path d="M400,590 C500,740 700,740 800,640" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${lp} 1`} opacity={0.8} />
    <path d="M800,640 l-34,-8 m34,8 l-8,-34" stroke={POS} strokeWidth={4} fill="none" strokeLinecap="round" opacity={lp} />
    {burst(t, b.video, 400, 430, "#fff", 220, 2)}{burst(t, b.recreating, 600, 700, POS, 160, 2)}
    <g opacity={rp(t, b.twelveStart, 0.4)}><Ring12 t={t} x={cx} y={cy} r={230} at={at} /></g>
    <g opacity={rp(t, b.twelve - 0.1, 0.25)} transform={`translate(${cx},${cy}) scale(${sp(t, b.twelve)})`}><Big x={0} y={60} s="12" size={170} c="#fff" /></g>
    {t >= b.twelve && <Rays x={cx} y={cy} t={t} at={b.twelve} c={GOLD} n={20} r0={80} r1={150} />}{burst(t, b.twelve, cx, cy, GOLD, 320, 3)}
    <g opacity={rp(t, b.says, 0.3)}><Pill x={400} y={760} s="the video's count" size={44} /></g>
    <path d="M580,420 C700,360 800,360 880,400" fill="none" stroke={W(0.5)} strokeWidth={3} strokeDasharray="6 10" strokeDashoffset={-t * 26} opacity={rp(t, b.says, 0.3)} />
    <g opacity={rp(t, b.five, 0.3)}><Pill x={cx} y={800} s="top five" size={46} bg={GOLD} /></g>
  </Scene>;
};

// ───────── chk · magnifier over an EMPTY table (no numbers) ─────────
export const Chk: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const f = rp(t, b.found, 0.5, EIO); const sx = lerp(960 + 340 * Math.sin(t * 1.5 + 0.8), 1250, f), sy = lerp(450 + 190 * Math.sin(t * 2.1), 520, f); const m = rp(t, b.checked, 0.4, EZ);
  const row = (i: number) => 330 + i * 70; const sh = (t * 0.9) % 1;
  return <Scene t={t} seed={28}>
    <g opacity={rp(t, b.tables, 0.4)} transform="translate(46,-34)"><rect x={560} y={260} width={800} height={470} rx={18} fill="none" stroke={W(0.2)} strokeWidth={2} /></g>
    <g opacity={rp(t, b.that, 0.35)}><rect x={560} y={260} width={800} height={470} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={2.8} />
      <line x1={560} x2={1360} y1={316} y2={316} stroke={W(0.5)} strokeWidth={2.4} />{[880, 1100].map((x) => <line key={x} x1={x} x2={x} y1={260} y2={730} stroke={W(0.3)} strokeWidth={1.6} />)}
      {Array.from({ length: 6 }, (_, i) => { const lit = Math.abs(sh * 6 - i - 0.5) < 0.8; const hot = f > 0.5 && i === 3; return <g key={i}><rect x={575} y={row(i) - 18} width={770} height={46} rx={8} fill={hot ? GOLD : "#fff"} fillOpacity={hot ? 0.16 : lit ? 0.12 : 0.03} stroke={hot ? GOLD : "none"} strokeWidth={3} />
        {[0, 1, 2].map((c) => <line key={c} x1={600 + c * 266} x2={600 + c * 266 + 90 + ((i * 37 + c * 53) % 90)} y1={row(i) + 5} y2={row(i) + 5} stroke={W(0.35)} strokeWidth={5} strokeLinecap="round" />)}</g>; })}</g>
    <g opacity={m} transform={`translate(${sx},${sy})`}><circle r={86} fill="rgba(143,180,255,0.07)" stroke={f > 0.5 ? GOLD : "#fff"} strokeWidth={6} /><circle r={104} fill="none" stroke={W(0.2)} strokeWidth={2} strokeDasharray="6 9" strokeDashoffset={-t * 14} /><line x1={62} y1={62} x2={150} y2={150} stroke={f > 0.5 ? GOLD : "#fff"} strokeWidth={14} strokeLinecap="round" /></g>
    {burst(t, b.checked, 600, 400, "#fff", 160, 2)}{burst(t, b.tables, 960, 500, W(0.8), 260, 3)}{burst(t, b.found, 1250, 520, GOLD, 280, 3)}
    <g opacity={rp(t, b.organisers, 0.3)}><Pill x={960} y={850} s="organiser's tables" size={48} /></g>
  </Scene>;
};

// ───────── mine · his claims / the contest's numbers ─────────
const Tagg: React.FC<{ x: number; y: number; e: number; c: string }> = ({ x, y, e, c }) => <g opacity={e} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e})`}><path d="M-70,-40 L30,-40 L80,0 L30,40 L-70,40 Z" fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={4} strokeLinejoin="round" /><circle cx={40} cy={0} r={9} fill={c} /><line x1={-44} x2={0} y1={-10} y2={-10} stroke={W(0.6)} strokeWidth={4} strokeLinecap="round" /><line x1={-44} x2={-10} y1={12} y2={12} stroke={W(0.4)} strokeWidth={4} strokeLinecap="round" /></g>;
export const Mine: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e1 = rp(t, b.his, 0.3, EZ), e2 = rp(t, b.contest, 0.3, EZ), e3 = rp(t, b.not, 0.3, EZ); const sl = rp(t, b.my, 0.3, EIO);
  return <Scene t={t} seed={29}>
    <Tagg x={560} y={280} e={e1} c={GOLD} /><Tagg x={1360} y={280} e={e2} c={POS} />
    <g opacity={e1}><Pill x={560} y={430} s="his claims" size={52} bg={GOLD} /></g><g opacity={e2}><Pill x={1360} y={430} s="the contest's numbers" size={46} /></g>
    {[[560, e1, GOLD], [1360, e2, POS]].map(([x, e, c], i) => <g key={i}>{[0, 1, 2].map((j) => { const q = (t * 0.5 + j / 3 + i * 0.2) % 1; return <circle key={j} cx={(x as number) + 20 * Math.sin(q * 8 + j)} cy={lerp(470, 640, q)} r={5} fill={c as string} opacity={(e as number) * 0.75 * Math.sin(q * Math.PI)} />; })}</g>)}
    <path d="M560,640 L960,700 M1360,640 L960,700" stroke={W(0.35)} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 22} fill="none" opacity={e2} />
    <g opacity={e3}><rect x={750} y={680} width={420} height={110} rx={28} fill="none" stroke={W(0.4)} strokeWidth={3} strokeDasharray="12 9" strokeDashoffset={-t * 14} /><Lb x={960} y={752} s="my trades" size={46} c={W(0.35)} />
      <line x1={760} y1={800} x2={lerp(760, 1160, sl)} y2={lerp(800, 670, sl)} stroke={W(0.6)} strokeWidth={5} strokeLinecap="round" /></g>
    {burst(t, b.his, 560, 430, GOLD, 200, 2)}{burst(t, b.contest, 1360, 430, POS, 220, 2)}{burst(t, b.my, 960, 740, W(0.8), 200, 2)}
  </Scene>;
};

// ───────── ask / hook · P and B pills + "?" ─────────
export const Ask: React.FC<{ t: number; b: B }> = ({ t, b }) => <Scene t={t} seed={30}>
  <g opacity={rp(t, 0.02, 0.25)}><Pill x={600} y={800} s="P" size={72} /></g><g opacity={rp(t, 0.3, 0.25)}><Pill x={1320} y={800} s="B" size={72} bg={C.peach} /></g>
  <g opacity={rp(t, b.question - 0.1, 0.3)}><QMark t={t} at={b.question - 0.1} x={960} y={420} size={400} fs={false} /></g>
  {burst(t, 0.02, 600, 800, "#fff", 160, 2)}{burst(t, 0.3, 1320, 800, C.peach, 160, 2)}{burst(t, b.question, 960, 420, C.peach, 360, 3)}
  {Array.from({ length: 6 }, (_, i) => { const q = (t * 0.5 + i / 6) % 1; return <circle key={i} cx={lerp(600, 960, q)} cy={lerp(800, 560, q)} r={5} fill="#fff" opacity={0.6 * Math.sin(q * Math.PI)} />; })}
</Scene>;
export const Hook: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = rp(t, 0, 0.5, EZ); const zg = rp(t, b.hide, 0.6, EIO); const pts = Array.from({ length: 9 }, (_, i) => [680 + i * 70, (i % 2 ? 330 : 580) + 6 * Math.sin(t * 2 + i)] as const);
  return <Scene t={t} seed={31}>
    <rect x={640} y={290} width={640} height={310} rx={10} fill={POS} fillOpacity={0.06} stroke={POS} strokeWidth={2.8} strokeDasharray="12 9" strokeDashoffset={-t * 16} opacity={bx} />
    <path d={path(pts.slice(0, Math.max(2, Math.round(9 * zg))))} fill="none" stroke={W(0.7)} strokeWidth={2.6} strokeLinejoin="round" opacity={0.75} />
    <g opacity={rp(t, b.do, 0.3)}><QMark t={t} at={b.do} x={960} y={440} size={320} fs={false} /></g>
    <g opacity={rp(t, b.two, 0.25)}><Pill x={420} y={440} s="P" size={80} /></g><g opacity={rp(t, b.letters, 0.25)}><Pill x={1500} y={440} s="B" size={80} bg={C.peach} /></g>
    {burst(t, b.two, 420, 440, "#fff", 160, 2)}{burst(t, b.letters, 1500, 440, C.peach, 160, 2)}{burst(t, b.hide, 960, 440, POS, 300, 3)}{burst(t, b.edge, 960, 440, GOLD, 360, 3)}
    <g opacity={rp(t, b.edge, 0.25)}><Pill x={960} y={800} s="an edge?" size={56} bg={GOLD} /></g>
    <g opacity={rp(t, b.where, 0.25)}><Pill x={960} y={170} s="where?" size={46} /></g>
  </Scene>;
};
export { slamS };
