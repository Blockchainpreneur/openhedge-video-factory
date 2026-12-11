// TN2 · 04_rule — Rung 2: the rule he never breaks (stop first). Numbers: $12/$13 (spoken), 10x, $12·$10·$8·$5, −$37.63, 20 Apr 2020, 1,000 barrels, $49,630 (ESTIMATE-tagged), 90-day average.
// NEG coral ONLY in `Apr` (the oil settlement). OpenHedge logo alone in `Agent` (no code, no "done for you").
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Scene, PBox, Lb, Big, Pill, W, dr, Glow, path, count, TickRing, QMark, EstimateTag, MINUS, shake } from "../kit";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Badge, Arrow, XMark, Lock, Flow, posAt, chop, PEACH } from "./03";

type B = Record<string, number>;
const num = (n: number) => Math.round(n).toLocaleString("en-US");

// ───────── rule: price over a peach stop; the hand pushes it away, it snaps back ─────────
export const Rule: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const push = rp(t, b.move, 0.8, EIO); const back = rp(t, b.room - 0.15, 0.3, EZ); const off = 110 * push * (1 - back); const lk = rp(t, b.room, 0.4, EZ);
  const SY = 640; const pr = Array.from({ length: 30 }, (_, i) => [230 + i * 46, 330 + i * 4 + 70 * Math.sin(i * 0.8) + 24 * Math.sin(i * 2.1)] as const); const k = Math.max(2, Math.round(30 * rp(t, 0.05, 1.4, EIO)));
  return <Scene t={t} seed={81}>
    <path d={path(pr.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /><circle cx={pr[k - 1][0]} cy={pr[k - 1][1]} r={9} fill="#fff" />
    <g opacity={rp(t, b.never - 0.1, 0.3)}><line x1={200} x2={1560} y1={SY + off} y2={SY + off} stroke={PEACH} strokeOpacity={0.14} strokeWidth={26} /><line x1={200} x2={1560} y1={SY + off} y2={SY + off} stroke={PEACH} strokeWidth={9} strokeLinecap="round" /></g>
    <Flow pts={[[200, SY + off], [1560, SY + off]]} t={t} n={7} c={PEACH} r={4} sp={0.2} />
    {push > 0 && back < 1 && <g opacity={1 - back}><circle cx={860} cy={SY - 120 + off * 0.9} r={36} fill="rgba(4,9,13,0.8)" stroke={PEACH} strokeWidth={3.4} /><line x1={850} x2={850} y1={SY - 150 + off * 0.9} y2={SY - 128 + off * 0.9} stroke={PEACH} strokeWidth={4} strokeLinecap="round" /><line x1={866} x2={866} y1={SY - 150 + off * 0.9} y2={SY - 128 + off * 0.9} stroke={PEACH} strokeWidth={4} strokeLinecap="round" />
      <Arrow x0={860} y0={SY - 70 + off * 0.9} x1={860} y1={SY - 6 + off * 0.9} e={1} c={PEACH} sw={5} /></g>}
    <g opacity={rp(t, b.move - 0.2, 0.3)}><Pill x={860} y={SY + 150} s="the nervous hand" size={34} bg={PEACH} /></g>
    {lk > 0 && <><Lock x={1660} y={SY - 20} s={1.7} c={POS} e={lk} /><Rings x={1660} y={SY} t={t} at={b.room} c={POS} R={220} n={3} /></>}
    <g opacity={rp(t, b.room, 0.3)}><Pill x={1660} y={SY + 120} s="stop stays" size={44} bg={POS} /></g>
    <g opacity={rp(t, b.never, 0.3)}><Lb x={300} y={SY + 74} s="stop" size={32} c={PEACH} /></g>
  </Scene>;
};

// ───────── sick: price drifts toward the stop, the stop trembles ─────────
export const Sick: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const SY = 660; const dr1 = rp(t, b.nears - 0.4, 1.7, EIO); const trem = c01(dr1 * 1.4) * 5; const tx = Math.sin(t * 46) * trem;
  const pr = Array.from({ length: 28 }, (_, i) => { const u = i / 27; return [230 + u * 1000, lerp(300, SY - 50, u * u) + 30 * Math.sin(i * 1.3) * (1 - u * 0.5)] as const; }); const k = Math.max(2, Math.round(28 * rp(t, 0.05, 2.2, EIO)));
  const R = rng(9);
  return <Scene t={t} seed={82}>
    <path d={path(pr.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /><circle cx={pr[k - 1][0]} cy={pr[k - 1][1]} r={10} fill="#fff" />
    <g transform={`translate(${tx},${Math.sin(t * 53) * trem * 0.5})`}><line x1={200} x2={1560} y1={SY} y2={SY} stroke={PEACH} strokeOpacity={0.14} strokeWidth={26} /><line x1={200} x2={1560} y1={SY} y2={SY} stroke={PEACH} strokeWidth={9} strokeLinecap="round" /></g>
    {Array.from({ length: 16 }, (_, i) => { const a = R() * 6.28, rr = 14 + R() * 36; const fl = Math.sin(t * (8 + i) + i) > 0.1 ? 1 : 0.1; return <circle key={i} cx={pr[k - 1][0] + Math.cos(a + t * 3) * rr * 2} cy={SY + Math.sin(a + t * 3) * rr} r={3.4} fill={PEACH} opacity={fl * dr1 * 0.8} />; })}
    <g opacity={rp(t, b.nears, 0.3)}><Pill x={900} y={190} s="price nears stop" size={44} /></g>
    <g opacity={rp(t, b.push, 0.4)}><Arrow x0={1330} y0={SY - 140} x1={1330} y1={SY - 24} e={0.5 + 0.5 * Math.sin(t * 6) ** 2} c={PEACH} sw={5} dash="8 8" /><circle cx={1330} cy={SY - 190} r={34} fill="rgba(4,9,13,0.8)" stroke={PEACH} strokeWidth={3.4} strokeDasharray="6 5" /><Pill x={1330} y={SY + 100} s="push it away?" size={38} bg={PEACH} /></g>
    {t >= b.nears && <Rings x={pr[k - 1][0]} y={pr[k - 1][1]} t={t} at={b.nears} c={PEACH} R={160} n={2} />}
  </Scene>;
};

// ───────── red flag ─────────
export const Red: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.1, 0.8, EZ); const px = 1000, py0 = 300, py1 = 780; const fl = rp(t, b.moment - 0.3, 0.6, EZ);
  const wave = Array.from({ length: 16 }, (_, i) => { const u = i / 15; return [px + u * 330, py0 + 26 + 16 * Math.sin(u * 7 - t * 4) * u] as const; });
  const wave2 = Array.from({ length: 16 }, (_, i) => { const u = i / 15; return [px + (1 - u) * 330, py0 + 170 + 16 * Math.sin((1 - u) * 7 - t * 4) * (1 - u)] as const; });
  const eq = Array.from({ length: 22 }, (_, i) => [230 + i * 30, 760 - i * 20 - 14 * Math.sin(i * 0.9)] as const); const ke = Math.max(2, Math.round(22 * rp(t, 0.05, b.profit - 0.4, EIO)));
  const flat = Array.from({ length: 9 }, (_, i) => [eq[21][0] + i * 30, eq[21][1] + 8 * Math.sin(i * 2 + t * 3)] as const);
  return <Scene t={t} seed={83}>
    <path d={path(eq.slice(0, ke))} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
    <path d={path(flat)} fill="none" stroke={W(0.5)} strokeWidth={3} strokeDasharray="8 8" opacity={rp(t, b.profit, 0.5)} />
    <g opacity={fl}><line x1={px} x2={px} y1={py0 + fl * 0 + 0} y2={py0 + (py1 - py0) * fl} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <path d={`${path(wave)} L${wave2[0][0]},${wave2[0][1]} ${path(wave2).replace("M", "L")} Z`} fill={PEACH} fillOpacity={0.2 + 0.05 * Math.sin(t * 4)} stroke={PEACH} strokeWidth={4} strokeLinejoin="round" /></g>
    {t >= b.moment && <Rings x={px + 160} y={py0 + 100} t={t} at={b.moment} c={PEACH} R={260} n={3} />}
    <g opacity={rp(t, b.moment - 0.1, 0.3)}><Pill x={px + 160} y={py0 - 70} s="red flag" size={52} bg={PEACH} /></g>
    <g opacity={rp(t, b.profit, 0.3)}><Pill x={eq[21][0] + 140} y={eq[21][1] + 90} s="no longer profitable" size={32} /></g>
    <g opacity={e}><Lb x={330} y={290} s="profitable" size={34} c={POS} /></g>
    {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.3 + i / 6) % 1; return <circle key={i} cx={px + 40 + 300 * u} cy={py0 + 100 + 40 * Math.sin(i + t * 2)} r={3} fill={PEACH} opacity={0.4 * Math.sin(u * Math.PI) * fl} />; })}
  </Scene>;
};

// ───────── oil: barrel + falling price, $12 / $13 ─────────
export const Barrel: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = "#fff", t = 0 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={-92} rx={74} ry={20} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3.4} />
    <path d="M-74,-92 C-96,-40 -96,40 -74,92 M74,-92 C96,-40 96,40 74,92" fill="none" stroke={c} strokeWidth={3.4} /><path d="M-74,92 A74,20 0 0 0 74,92" fill="none" stroke={c} strokeWidth={3.4} />
    {[-48, 0, 48].map((v) => <path key={v} d={`M${-86 + Math.abs(v) * 0.05},${v} Q0,${v + 20} ${86 - Math.abs(v) * 0.05},${v}`} fill="none" stroke={c} strokeWidth={2.4} strokeOpacity={0.7} />)}
    <circle cy={-92} r={5} fill={c} opacity={0.6 + 0.4 * Math.sin(t * 3)} /></g>;
export const Oil: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const Y12 = 640, Y13 = 520; const fall = rp(t, b.crash - 0.5, 1.2, EIO);
  const pts = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const base = u < 0.45 ? lerp(200, Y13 - 40, EIO(u / 0.45)) : lerp(Y13 - 40, Y12 - 20, (u - 0.45) / 0.55) + 22 * Math.sin(i * 1.7); return [lerp(660, 1500, u), base] as const; }); const k = Math.max(2, Math.round(40 * fall));
  const c12 = count(t, b.twelve - 0.5, 0.5, 12), c13 = count(t, b.thirteen - 0.5, 0.5, 13);
  return <Scene t={t} seed={84}>
    <Barrel x={360} y={450} s={1.6} t={t} /><g opacity={rp(t, b.covid - 0.1, 0.3)}><Pill x={360} y={730} s="COVID oil crash" size={36} /></g>
    <path d={path(pts.slice(0, k))} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={16} strokeLinejoin="round" /><path d={path(pts.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /><circle cx={pts[k - 1][0]} cy={pts[k - 1][1]} r={10} fill="#fff" />
    {[[Y13, c13, b.thirteen, "$13"], [Y12, c12, b.twelve, "$12"]].map(([y, v, at], i) => <g key={i} opacity={rp(t, (at as number) - 0.6, 0.3)}><line x1={900} x2={1540} y1={y as number} y2={y as number} stroke={W(0.4)} strokeWidth={2.2} strokeDasharray="6 8" strokeDashoffset={-t * 14} />
      <g transform={`translate(1580,${(y as number) + 30}) scale(${slamS(t, at as number)})`}><Big x={0} y={0} s={`$${Math.round(v as number)}`} size={88} c="#fff" a="start" /></g></g>)}
    {t >= b.twelve && <Rings x={1540} y={Y12} t={t} at={b.twelve} c="#fff" R={150} n={2} />}{t >= b.thirteen && <Rings x={1540} y={Y13} t={t} at={b.thirteen} c="#fff" R={150} n={2} />}
    <g opacity={rp(t, b.crash, 0.3)}><Pill x={1100} y={190} s="a barrel" size={36} bg="rgba(255,255,255,0.88)" /></g>
    {Array.from({ length: 8 }, (_, i) => { const u = (t * 0.35 + i / 8) % 1; return <circle key={i} cx={560 + 60 * u} cy={450 - 60 + 120 * u} r={3} fill="#fff" opacity={0.4 * Math.sin(u * Math.PI)} />; })}
  </Scene>;
};

// ───────── cheap: 10x that ─────────
export const Cheap: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const BY = 780; const sh = 60; const e1 = rp(t, 0.1, 0.6, EZ); const e2 = rp(t, b.cost, b.ten - b.cost + 0.3, EIO); const up = rp(t, b.back, 0.9, EIO);
  return <Scene t={t} seed={85}>
    <line x1={400} x2={1500} y1={BY} y2={BY} stroke={W(0.5)} strokeWidth={1.8} />
    <g opacity={e1}><rect x={620} y={BY - sh * e1} width={150} height={sh * e1} rx={4} fill="#fff" fillOpacity={0.16} stroke="#fff" strokeWidth={3} /><g transform={`translate(695,${BY - sh - 26})`}><Big x={0} y={0} s="$12" size={64} c="#fff" /></g></g>
    <rect x={1000} y={BY - sh * 10 * e2} width={150} height={sh * 10 * e2} rx={4} fill={GOLD} fillOpacity={0.07} stroke={GOLD} strokeWidth={3} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={1150} x2={1176} y1={BY - sh * i - 2} y2={BY - sh * i - 2} stroke={GOLD} strokeWidth={2} opacity={rp(t, b.years + i * 0.06, 0.2) * 0.8} />)}
    <g opacity={rp(t, b.years, 0.3)}><Lb x={1260} y={BY - 280} s="for years" size={34} c={GOLD} a="start" /></g>
    {up > 0 && <g><path d={`M770,${BY - 40} C900,${BY - 120} 900,${BY - 360} 1000,${BY - 540}`} fill="none" stroke={POS} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-t * 24} pathLength={1} strokeLinecap="round" opacity={up} /><Arrow x0={990} y0={BY - 500} x1={1006} y1={BY - 556} e={up} c={POS} sw={4} head={16} /></g>}
    <g transform={`translate(1480,${BY - 330}) scale(${slamS(t, b.times)})`} opacity={rp(t, b.times - 0.1, 0.2)}><Pill x={0} y={0} s="10x that" size={64} bg={GOLD} /></g>
    {t >= b.times && <Rings x={1075} y={BY - 600} t={t} at={b.times} c={GOLD} R={220} n={2} />}
    <g opacity={rp(t, b.back, 0.3)}><Pill x={880} y={200} s="back up?" size={40} bg={POS} /></g>
  </Scene>;
};

// ───────── bought: four buys down the ladder ─────────
const LV = [[12, 250], [10, 380], [8, 510], [5, 700]] as const;
export const Bought: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ws = [b.twelve, b.ten, b.eight, b.five]; const pl = [[1250, 150], [1190, 250], [1110, 390], [1010, 520], [960, 640], [1040, 700]] as const;
  const lead = rp(t, 0.1, Math.max(0.4, ws[3] + 0.3 - 0.1), EIO); const tip = posAt(pl.map((p) => [p[0], p[1] + 50] as const), lead);
  return <Scene t={t} seed={86}>
    <line x1={1000} x2={1000} y1={170} y2={820} stroke={W(0.28)} strokeWidth={1.6} />
    {LV.map(([p, y], i) => { const k = rp(t, ws[i] - 0.4, 0.4, EZ); const v = count(t, ws[i] - 0.4, 0.4, p);
      return <g key={i}><line x1={640} x2={1500} y1={y + 50} y2={y + 50} stroke={W(0.3)} strokeWidth={1.8} strokeDasharray="4 10" opacity={rp(t, 0.2 + i * 0.1, 0.3)} />
        <g opacity={k}><g transform={`translate(600,${y + 62}) scale(${slamS(t, ws[i])})`}><Big x={0} y={0} s={`$${Math.round(v)}`} size={56} c="#fff" a="end" /></g></g>
      </g>; })}
    {LV.map(([p, y], i) => { const fy = rp(t, ws[i] - 0.35, 0.35, EIO); const done = t >= ws[i]; return <g key={i} opacity={c01(fy * 4)}>
      <circle cx={1000} cy={lerp(y - 280, y + 50, fy)} r={26} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={4} />
      {done && <><circle cx={1000} cy={y + 50} r={26 + 8 * Math.sin(t * 4 + i)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} /><path d={`M${1040},${y + 50} L${1100},${y + 50}`} stroke={POS} strokeWidth={3} strokeDasharray="4 6" /></>}</g>; })}
    {LV.map(([p, y], i) => t >= ws[i] && t < ws[i] + 0.8 ? <Rings key={i} x={1000} y={y + 50} t={t} at={ws[i]} c={POS} R={170} n={2} /> : null)}
    <path d={path(pl.map((p) => [p[0] + 300, p[1] + 50] as const))} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} strokeDasharray="3 9" />
    <circle cx={tip[0] + 300} cy={tip[1]} r={9} fill="#fff" />
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={960} y={150} s="his team buys" size={40} /></g>
    <g opacity={rp(t, b.again, 0.3)}><Pill x={1560} y={470} s="again, again" size={36} bg={POS} /></g>
  </Scene>;
};

// ───────── brk: four rules struck out ─────────
export const Brk: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [330, 740, 1150, 1560]; const y = 470; const ts = [b.breaking + 0.1, b.breaking + 0.4, b.breaking + 0.7, b.rules];
  const glyph = (i: number) => {
    switch (i) {
      case 0: return <g><line x1={-70} x2={70} y1={36} y2={36} stroke={PEACH} strokeWidth={7} strokeLinecap="round" /><Arrow x0={0} y0={-48} x1={0} y1={22} e={1} c={W(0.8)} sw={4} head={14} /></g>;
      case 1: return <g>{[[-50, -50], [-16, -10], [18, 30], [52, 70]].map((p, k) => <circle key={k} cx={p[0]} cy={p[1] - 10} r={13} fill="none" stroke={POS} strokeWidth={3.4} />)}</g>;
      case 2: return <g>{[0, 1, 2].map((k) => <rect key={k} x={-56 + k * 40} y={30 - k * 28} width={34} height={20 + k * 28} rx={4} fill="none" stroke="#fff" strokeWidth={3.2} />)}</g>;
      default: return <g><line x1={-62} x2={62} y1={0} y2={0} stroke="#fff" strokeWidth={4} />{Array.from({ length: 9 }, (_, k) => <line key={k} x1={-56 + k * 14} x2={-56 + k * 14} y1={0} y2={k % 2 ? 14 : 28} stroke="#fff" strokeWidth={3} />)}</g>;
    }
  };
  return <Scene t={t} seed={87}>
    {xs.map((x, i) => { const e = rp(t, 0.1 + i * 0.1, 0.4, EZ); const s = rp(t, ts[i], 0.25, EIO);
      return <g key={i} opacity={e}><circle cx={x} cy={y} r={120} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray={s > 0 ? "6 8" : undefined} /><TickRing x={x} y={y} r={142} t={t} n={40} major={5} c={W(0.5)} o={0.3} spin={i % 2 ? 6 : -6} />
        <g transform={`translate(${x},${y})`} opacity={1 - 0.55 * s}>{glyph(i)}</g><Strike x0={x - 90} y0={y + 90} x1={x + 90} y1={y - 90} e={s} c={PEACH} sw={8} />
        {t >= ts[i] && t < ts[i] + 0.7 && <Rings x={x} y={y} t={t} at={ts[i]} c={PEACH} R={150} n={2} />}</g>; })}
    <g opacity={rp(t, b.breaking, 0.3)}><Pill x={960} y={210} s="rules broken" size={54} bg={PEACH} /></g>
  </Scene>;
};

// ───────── plug: a switch toggles off, the four dots vanish ─────────
export const Closed: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const off = rp(t, b.closed, 0.4, EIO); const kx = lerp(110, -110, off);
  return <Scene t={t} seed={88}>
    <g transform="translate(960,560)">
      <rect x={-180} y={-80} width={360} height={160} rx={80} fill={off > 0.5 ? "rgba(255,255,255,0.05)" : POS} fillOpacity={off > 0.5 ? 1 : 0.25} stroke={off > 0.5 ? W(0.7) : POS} strokeWidth={4} />
      <circle cx={kx} cy={0} r={58} fill={off > 0.5 ? "#fff" : POS} />
      <TickRing x={0} y={0} r={250} t={t} n={48} major={4} c={W(0.5)} o={0.4} spin={5} />
    </g>
    {t >= b.closed && <Rings x={960} y={560} t={t} at={b.closed} c="#fff" R={300} n={3} />}
    {[0, 1, 2, 3].map((i) => { const gone = rp(t, b.closed + 0.1 + i * 0.12, 0.35, EIO); return <g key={i} opacity={rp(t, 0.1 + i * 0.1, 0.3) * (1 - gone)} transform={`translate(${760 + i * 133},${340 - gone * 40}) scale(${1 - 0.5 * gone})`}><circle r={30} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={4} /></g>; })}
    <g opacity={rp(t, b.real - 0.1, 0.3) * (1 - off)}><Pill x={960} y={200} s="the real risk" size={44} /></g>
    <g opacity={rp(t, b.asked, 0.3) * (1 - off)}><Lb x={560} y={560} s="?" size={150} c={PEACH} w={300} /></g>
    <g opacity={rp(t, b.closed, 0.3)}><Pill x={960} y={800} s="closed the same day" size={48} bg={POS} /></g>
    <g opacity={rp(t, b.same, 0.4)} transform="translate(1600,560)">{Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1={Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={Math.cos(a) * 78} y2={Math.sin(a) * 78} stroke={i === 0 || t > b.day ? POS : W(0.4)} strokeWidth={i === 0 ? 5 : 2.4} />; })}<circle r={44} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={2} /><Lb x={0} y={10} s="1 day" size={30} c="#fff" /></g>
  </Scene>;
};

// ───────── apr: the plunge through $0 to −$37.63 ─────────
export const Apr: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ZY = 390, X0 = 260, SCY = 8; const yv = (v: number) => ZY - v * SCY; const flatE = rp(t, 0.1, 2.3, EIO); const plunge = rp(t, b.settled, b.cents - b.settled, EIO);
  const flat = Array.from({ length: 22 }, (_, i) => [X0 + i * 28, yv(12) + 10 * Math.sin(i * 1.6)] as const); const kf = Math.max(2, Math.round(22 * flatE));
  const pl = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [flat[21][0] + u * 380, lerp(yv(12), yv(-37.63), u ** 1.3)] as const; }); const kp = Math.max(1, Math.round(29 * plunge));
  const v = count(t, b.minus, b.cents - b.minus, 37.63); const tip = pl[kp];
  const sx = shake(t, b.cents, 10);
  return <Scene t={t} seed={89}>
    <g transform={`translate(${sx},0)`}>
      <line x1={X0 - 40} x2={1300} y1={ZY} y2={ZY} stroke={W(0.6)} strokeWidth={2} /><Lb x={X0 - 60} y={ZY + 10} s="$0" size={34} c={W(0.8)} a="end" />
      <rect x={X0 - 40} y={ZY} width={1040} height={Math.max(0, tip[1] - ZY) * plunge} fill={NEG} fillOpacity={0.05} />
      <path d={path(flat.slice(0, kf))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      {plunge > 0 && <Glow d={path(pl.slice(0, kp + 1))} c={NEG} sw={4} e={1} />}
      {plunge > 0 && <><circle cx={tip[0]} cy={tip[1]} r={11} fill={NEG} /><line x1={tip[0] + 40} x2={tip[0] + 40} y1={ZY} y2={tip[1]} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" opacity={0.7} /></>}
    </g>
    <g opacity={rp(t, b.april, 0.3)}><Pill x={430} y={130} s="20 Apr 2020" size={46} /></g>
    <g opacity={rp(t, b.may, 0.3)}><Pill x={1000} y={130} s="May oil settlement" size={38} bg={NEG} /></g>
    <g opacity={rp(t, b.minus - 0.1, 0.3)} transform={`translate(1600,640) scale(${slamS(t, b.cents)})`}><Big x={0} y={0} s={`${MINUS}$${v.toFixed(2)}`} size={108} c={NEG} /></g>
    {t >= b.cents && <Rings x={tip[0]} y={tip[1]} t={t} at={b.cents} c={NEG} R={260} n={3} />}
    {Array.from({ length: 8 }, (_, i) => { const u = (t * 0.25 + i / 8) % 1; return <circle key={i} cx={X0 + u * 520} cy={yv(12) + 10} r={3} fill="#fff" opacity={0.4 * Math.sin(u * Math.PI) * (1 - plunge)} />; })}
  </Scene>;
};

// ───────── calc: 1 contract = 1,000 barrels → $49,630 (ESTIMATE) ─────────
const BAR_X = 1500, BAR_Y = 830, BAR_H = 560;
export const Calc: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cnt = count(t, b.fifty, b.dollars - b.fifty, 49630); const p = cnt / 49630; const bar = BAR_H * p;
  const bb = count(t, b.thousand - 0.45, 0.45, 1000);
  return <Scene t={t} seed={90}>
    <g opacity={rp(t, 0.05, 0.4)}><Pill x={330} y={200} s="1 contract" size={42} /></g>
    <g opacity={rp(t, b.thousand - 0.5, 0.3)} transform={`translate(560,200) scale(${slamS(t, b.thousand)})`}><Big x={0} y={34} s={num(bb)} size={92} c="#fff" a="start" /></g>
    <g opacity={rp(t, b.thousand - 0.5, 0.3)}><Lb x={820} y={228} s="barrels" size={40} c={W(0.8)} a="start" /></g>
    {Array.from({ length: 10 }, (_, i) => <g key={i} opacity={rp(t, 0.2 + i * 0.06, 0.3)}><path d={`M${220 + i * 66},${280} l8,60 h44 l8,-60 Z`} fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeLinejoin="round" /></g>)}
    <g opacity={rp(t, b.est, 0.3)}><EstimateTag x={1500} y={170} t={t} e={rp(t, b.est, 0.4)} /></g>
    <g opacity={rp(t, b.bought - 0.1, 0.3)}><Pill x={760} y={470} s="bought at $12 (what-if)" size={36} bg={PEACH} /></g>
    {p > 0 && <g transform={`translate(760,650) scale(${slamS(t, b.dollars)})`}><Big x={0} y={0} s={`$${num(cnt)}`} size={158} c={t >= b.dollars ? "#fff" : W(0.85)} /></g>}
    {p > 0 && <g><rect x={BAR_X - 80} y={BAR_Y - bar} width={160} height={bar} rx={6} fill={PEACH} fillOpacity={0.14} stroke={PEACH} strokeWidth={3.4} strokeDasharray="12 9" strokeDashoffset={-t * 16} /><line x1={BAR_X - 120} x2={BAR_X + 120} y1={BAR_Y} y2={BAR_Y} stroke={W(0.5)} strokeWidth={1.8} /></g>}
    {t >= b.fifty - 1 && <Flow pts={[[1000, 330], [1200, 560], [BAR_X - 80, 640]]} t={t} n={6} c={PEACH} r={4.5} sp={0.5} o={rp(t, b.fifty - 1, 0.5)} />}
    {t >= b.dollars && <Rings x={760} y={610} t={t} at={b.dollars} c={PEACH} R={280} n={3} />}
    <g opacity={rp(t, b.per, 0.3)}><Pill x={760} y={800} s="per contract" size={40} /></g>
  </Scene>;
};

// ───────── planned: the dashed small bar next to the big one ─────────
export const Planned: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, b.planned - 0.1, 0.5, EZ);
  return <Scene t={t} seed={91}>
    <rect x={BAR_X - 80} y={BAR_Y - BAR_H} width={160} height={BAR_H} rx={6} fill={PEACH} fillOpacity={0.14} stroke={PEACH} strokeWidth={3.4} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
    <line x1={400} x2={1620} y1={BAR_Y} y2={BAR_Y} stroke={W(0.5)} strokeWidth={1.8} />
    <rect x={1150} y={BAR_Y - 70 * e} width={150} height={70 * e} rx={4} fill="none" stroke="#fff" strokeWidth={3.4} strokeDasharray="10 8" strokeDashoffset={-t * 14} />
    <g opacity={rp(t, b.planned, 0.3)}><Pill x={1225} y={BAR_Y - 130} s="planned" size={52} /></g>
    <g opacity={rp(t, b.few, 0.4)}><text x={1225} y={BAR_Y - 200} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={110} fontWeight={300}>?</text></g>
    <Arrow x0={1300} y0={BAR_Y - 60} x1={BAR_X - 90} y1={BAR_Y - 300} e={rp(t, b.few, 0.6, EIO)} c={PEACH} sw={3} dash="8 8" o={0.7} />
    <EstimateTag x={960} y={170} t={t} e={1} />
    {t >= b.planned && <Rings x={1225} y={BAR_Y - 35} t={t} at={b.planned} c="#fff" R={160} n={2} />}
    <g opacity={0.8}><Pill x={BAR_X} y={BAR_Y + 60} s="what-if" size={32} bg={PEACH} /></g>
  </Scene>;
};

// ───────── order: 1 stop, 2 size ─────────
export const Order: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const EY = 440; const wide = rp(t, b.fit - 0.3, 0.7, EIO); const SY = lerp(600, 740, wide); const D = SY - EY; const n = Math.max(2, Math.min(7, Math.round(1000 / D)));
  const sw = rp(t, b.stop - 0.1, 0.7, EIO); const sm = rp(t, b.sizes, 0.4, EZ);
  const sw1 = Array.from({ length: 12 }, (_, i) => [200 + i * 62, EY + 70 + 40 * Math.sin(i * 1.1) - (i % 3) * 20] as const);
  return <Scene t={t} seed={92}>
    <path d={path(sw1)} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinejoin="round" opacity={rp(t, 0.1, 0.5)} />
    {[1, 4, 7, 10].map((i) => <circle key={i} cx={sw1[i][0]} cy={sw1[i][1]} r={9} fill={GOLD} opacity={rp(t, b.structure + i * 0.04 - 0.2, 0.3) * 0.9} />)}
    <line x1={160} x2={980} y1={EY} y2={EY} stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="6 8" opacity={rp(t, 0.1, 0.4)} /><Lb x={140} y={EY + 8} s="entry" size={30} c={W(0.7)} a="end" />
    <g opacity={sw}><line x1={160} x2={160 + 820 * sw} y1={SY} y2={SY} stroke={PEACH} strokeOpacity={0.14} strokeWidth={22} /><line x1={160} x2={160 + 820 * sw} y1={SY} y2={SY} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>
    {sw > 0.9 && <Lb x={140} y={SY + 8} s="stop" size={30} c={PEACH} a="end" />}
    <g opacity={sw}><line x1={1000} x2={1000} y1={EY} y2={SY} stroke={PEACH} strokeWidth={3} /><line x1={986} x2={1014} y1={EY} y2={EY} stroke={PEACH} strokeWidth={3} /><line x1={986} x2={1014} y1={SY} y2={SY} stroke={PEACH} strokeWidth={3} /></g>
    <Badge x={620} y={170} n="1" t={t} at={b.stop - 0.1} col={PEACH} r={40} /><g opacity={rp(t, b.stop, 0.3)}><Pill x={800} y={172} s="1 stop" size={40} bg={PEACH} /></g>
    <Badge x={1200} y={170} n="2" t={t} at={b.sizes - 0.1} col={POS} r={40} /><g opacity={sm}><Pill x={1380} y={172} s="2 size" size={40} bg={POS} /></g>
    <g opacity={sm}>{Array.from({ length: 7 }, (_, i) => { const on = i < n; const col = Math.floor(i / 4), row = i % 4; const ww = 64; return <g key={i} opacity={on ? rp(t, b.sizes + 0.1 + i * 0.07, 0.25) : 0}><rect x={1150 + i * 78} y={EY + 40 + (SY - EY - 120) / 2 - ww / 2 + 0 * (col + row)} width={ww} height={ww} rx={8} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3.2} /></g>; })}</g>
    <g opacity={sm}><Lb x={1450} y={SY + 60} s="contracts fit the stop" size={34} c={W(0.8)} /></g>
    {sw > 0.95 && t < b.sizes && <Rings x={580} y={SY} t={t} at={b.stop + 0.5} c={PEACH} R={160} n={2} />}
    {wide > 0.02 && wide < 1 && <Arrow x0={1100} y0={SY - 40} x1={1100} y1={SY + 20} e={1} c={PEACH} sw={3} head={12} />}
  </Scene>;
};

// ───────── bridge: leverage dial clamped by a rule ring ─────────
export const Bridge: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 780, cy = 600, R = 270; const up = rp(t, 0.1, 0.9, EZ); const jit = rp(t, b.without - 0.3, 0.4) * (1 - rp(t, b.rule, 0.3)); const clamp = rp(t, b.rule, 0.5, EZ);
  const u = lerp(0.95 * up, 0.55, clamp) + 0.04 * jit * Math.sin(t * 30); const ang = Math.PI * (1 + u);
  const arc = (a0: number, a1: number, r: number) => `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
  return <Scene t={t} seed={93}>
    {dr(arc(Math.PI, Math.PI * 2, R), 1, W(0.22), 26)}
    {dr(arc(Math.PI, ang, R), 1, jit > 0.1 ? PEACH : "#fff", 26, { strokeOpacity: 0.9 })}
    <TickRing x={cx} y={cy} r={R + 40} t={t} n={60} major={6} c={W(0.5)} o={0.35} spin={4} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * (R - 40)} y2={cy + Math.sin(ang) * (R - 40)} stroke="#fff" strokeWidth={8} strokeLinecap="round" /><circle cx={cx} cy={cy} r={16} fill="#fff" />
    <g opacity={clamp}>{dr(arc(Math.PI * 1.55, Math.PI * 2, R + 20), 1, "none", 2)}<circle cx={cx} cy={cy} r={R + 76} fill="none" stroke={POS} strokeWidth={6} strokeDasharray="22 10" strokeDashoffset={-t * 20} opacity={0.9} />
      <line x1={cx + Math.cos(Math.PI * 1.55) * (R - 30)} y1={cy + Math.sin(Math.PI * 1.55) * (R - 30)} x2={cx + Math.cos(Math.PI * 1.55) * (R + 40)} y2={cy + Math.sin(Math.PI * 1.55) * (R + 40)} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>
    {clamp > 0 && <><Lock x={cx} y={cy - R - 130} s={1.5} c={POS} e={clamp} /><Rings x={cx} y={cy} t={t} at={b.rule} c={POS} R={380} n={3} /></>}
    <g opacity={rp(t, 0.05, 0.3)}><Pill x={cx} y={cy + 130} s="leverage" size={46} /></g>
    <g opacity={rp(t, b.without, 0.3) * (1 - clamp)}><Pill x={1400} y={420} s="without a rule" size={44} bg={PEACH} /></g>
    <g opacity={clamp}><Pill x={1400} y={420} s="with a rule" size={44} bg={POS} /></g>
    {Array.from({ length: 6 }, (_, i) => { const a = Math.PI + (i / 5) * Math.PI * 0.95 * up; return <circle key={i} cx={cx + Math.cos(a) * (R + 80 + 6 * Math.sin(t * 2 + i))} cy={cy + Math.sin(a) * (R + 80)} r={4} fill="#fff" opacity={0.4} />; })}
  </Scene>;
};

// ───────── agent: OpenHedge logo ALONE; 90-day average rule on a leveraged S&P 500 ─────────
const SP = (() => { const R = rng(500); let p = 0; return Array.from({ length: 110 }, (_, i) => { p += (R() - 0.5) * 36 + (i < 55 ? 5 : -3.4) + Math.sin(i / 7) * 6; return p; }); })();
const MA = SP.map((_, i) => { const w = SP.slice(Math.max(0, i - 25), i + 1); return w.reduce((a, c) => a + c, 0) / w.length; });
const sy = (v: number) => 730 - (v - Math.min(...SP)) * 1.55;
export const Agent: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X = (i: number) => 220 + i * 13.6; const pr = SP.map((v, i) => [X(i), sy(v)] as const); const ma = MA.map((v, i) => [X(i), sy(v)] as const);
  const kp = Math.max(2, Math.round(110 * rp(t, 0.9, 5.2, EIO))); const km = Math.max(2, Math.round(110 * rp(t, b.ninety - 0.4, 2.6, EIO)));
  const dn: number[] = [], upc: number[] = []; for (let i = 30; i < 110; i++) { const a = SP[i - 1] - MA[i - 1], c = SP[i] - MA[i]; if (a <= 0 && c > 0) upc.push(i); else if (a >= 0 && c < 0) dn.push(i); }
  const d1 = dn[0] ?? 50; const u1 = upc.find((v) => v > d1) ?? d1 + 12; const d2 = dn.find((v) => v > u1) ?? u1 + 10; const u2 = upc.find((v) => v > d2) ?? d2 + 10;
  const sel = [{ i: d1, up: false, at: b.out }, { i: u1, up: true, at: b.in_ }, { i: d2, up: false, at: b.volume }, { i: u2, up: true, at: b.vola }];
  return <><Scene t={t} seed={94}>
    <TickRing x={870} y={130} r={110} t={t} n={48} major={6} c={C.peach} o={0.5 * rp(t, b.logo, 0.5)} spin={8} />
    {t >= b.logo && <Rings x={870} y={130} t={t} at={b.logo} c={C.peach} R={300} n={3} />}
    <path d={path(pr.slice(0, kp))} fill="none" stroke="#fff" strokeWidth={3.6} strokeLinejoin="round" /><circle cx={pr[kp - 1][0]} cy={pr[kp - 1][1]} r={8} fill="#fff" />
    <path d={path(ma.slice(0, km))} fill="none" stroke={GOLD} strokeWidth={3.6} strokeDasharray="12 8" strokeDashoffset={-t * 18} />
    {sel.map((c, j) => { const e = rp(t, c.at, 0.3, EZ); const x = X(c.i), y = sy(SP[c.i]);
      return e > 0 ? <g key={j} opacity={e} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * e})`}><circle r={20} fill="rgba(4,9,13,0.8)" stroke={c.up ? POS : PEACH} strokeWidth={3.4} /><path d={c.up ? "M0,10 V-10 M-8,-2 L0,-10 L8,-2" : "M0,-10 V10 M-8,2 L0,10 L8,2"} fill="none" stroke={c.up ? POS : PEACH} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></g> : null; })}
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x={X(i * 4.6)} y={830 - 40 * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7 + t * 2))) * rp(t, b.volume, 0.5)} width={26} height={40 * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7 + t * 2))) * rp(t, b.volume, 0.5)} fill={TEAL} fillOpacity={0.35} />)}
    <g opacity={rp(t, b.lev - 0.1, 0.3)}><Pill x={620} y={300} s="leveraged S&P 500" size={38} /></g>
    <g opacity={rp(t, b.ninety - 0.1, 0.3)}><Pill x={1380} y={300} s="90-day average rule" size={38} bg={GOLD} /></g>
    <g opacity={rp(t, b.volume, 0.3)}><Lb x={1560} y={868} s="volume" size={30} c={TEAL} /></g>
    <g opacity={rp(t, b.vola, 0.3)}><Lb x={1560} y={790} s="volatility" size={30} c={W(0.8)} /></g>
    {b.in_ > 0 && t >= b.in_ && <g opacity={rp(t, b.in_, 0.3)}><Pill x={960} y={228} s="out and back in" size={34} bg={POS} /></g>}
  </Scene><LogoAt slug="openhedge" t={t} at={b.logo} x={870} y={134} h={92} /></>;
};

// ───────── hook: stop fixed, how does he pick the entry? ─────────
export const RuleHook: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bob = 10 * Math.sin(t * 3);
  return <Scene t={t} seed={95}>
    <PBox t={t} x={820} y={300} w={640} h={240} dir="up" at={0} pushLen={400} />
    <g opacity={rp(t, 0.3, 0.4)}><line x1={380} x2={1560} y1={650} y2={650} stroke={PEACH} strokeOpacity={0.14} strokeWidth={22} /><line x1={380} x2={1560} y1={650} y2={650} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>
    <Lock x={1640} y={634} s={1.5} c={POS} e={rp(t, 0.4, 0.4)} />
    <g opacity={rp(t, b.fixed, 0.3)}><Pill x={1640} y={740} s="stop fixed" size={38} bg={POS} /></g>
    <g opacity={rp(t, b.entry - 0.6, 0.4)}><Arrow x0={1100} y0={610 + bob} x1={1100} y1={548 + bob} e={1} c={POS} sw={6} head={22} /><Pill x={1100} y={700} s="the entry" size={40} bg={POS} /></g>
    <g transform="translate(1660,360)" opacity={rp(t, b.how, 0.3)}><QMark t={t} at={b.how} x={0} y={0} size={250} fs={false} /></g>
    {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.3 + i / 6) % 1; return <circle key={i} cx={380 + u * 1180} cy={650} r={3.4} fill={PEACH} opacity={0.6 * Math.sin(u * Math.PI)} />; })}
  </Scene>;
};
void XMark; void chop; void Glow; void C;
