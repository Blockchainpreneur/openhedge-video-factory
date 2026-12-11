// TN2b · 04_letters — P and B. SCHEMATIC only: no prices, no invented values. Labels: "P", "B", "70% ranges", "big orders", "next box", "box to box", "3 touches", 1 2 3.
// Scene adds +50 px in y (layout in Scene coords); PhotoDisc uses absolute coords.
import React from "react";
import { Scene, Big, Pill, W, path, TickRing, Glow, shake, PhotoDisc } from "../kit";
import { rp, lerp, c01, rng, EZ, EIO, GOLD } from "../../gpt2/hooks";
import { C, display, POS } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, chop } from "../../tn2/figs/03";
import { burst } from "./03";
import { SRC } from "../data";

type B = Record<string, number>;
const PEACH = C.peach;
const D = (d: number) => Math.max(0.05, d);
const O = (t: number, at: number, d = 0.3) => rp(t, at, d);

/** gold-dashed range box with mint fill and a zigzag (the house BOX) */
export const GBox: React.FC<{ t: number; x: number; y: number; w: number; h: number; e?: number; zig?: number; glow?: number; solid?: number; n?: number; ph?: number }> = ({ t, x, y, w, h, e = 1, zig = 1, glow = 0, solid = 0, n = 11, ph = 0 }) => {
  if (e <= 0) return null; const z = chop(x, y, w, h, t, n, ph); const k = Math.max(2, Math.round(z.length * c01(zig)));
  return <g opacity={c01(e * 2)} transform={`translate(${x + w / 2},${y + h / 2}) scale(${(0.94 + 0.06 * e) * (1 + 0.01 * Math.sin(t * 2.2 + ph))}) translate(${-(x + w / 2)},${-(y + h / 2)})`}>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={POS} fillOpacity={0.07 + 0.12 * glow + 0.08 * solid} stroke={GOLD} strokeWidth={3 + 2 * solid} strokeDasharray={solid > 0.5 ? undefined : "14 9"} strokeDashoffset={-t * 16} />
    {glow > 0 && <><rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={16} fill="none" stroke={GOLD} strokeOpacity={0.22 * glow} strokeWidth={10} /><rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={22} fill="none" stroke={GOLD} strokeOpacity={0.08 * glow} strokeWidth={18} /></>}
    {zig > 0 && <path d={path(z.slice(0, k))} fill="none" stroke={W(0.75)} strokeWidth={2.6} strokeLinejoin="round" />}
  </g>;
};
const TouchMark: React.FC<{ x: number; y: number; t: number; at: number; n: number; ghost?: number }> = ({ x, y, t, at, n, ghost = 0 }) => {
  const k = rp(t, at, 0.35, EZ);
  return <g transform={`translate(${x},${y})`}>
    {ghost > 0 && k < 1 && <circle r={40 + 3 * Math.sin(t * 4 + n)} fill="none" stroke={GOLD} strokeOpacity={0.55 * ghost * (1 - k)} strokeWidth={2.4} strokeDasharray="5 7" strokeDashoffset={t * 20} />}
    {k > 0 && <g transform={`scale(${(0.6 + 0.4 * k) * slamS(t, at)})`} opacity={k}><circle r={40} fill="rgba(4,9,13,0.85)" stroke={GOLD} strokeWidth={4} /><text y={16} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={400} fontSize={46}>{n}</text><circle r={52 + 3 * Math.sin(t * 3 + n)} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.6} /></g>}
  </g>;
};
const Letter: React.FC<{ x: number; y: number; s: string; c: string; size: number; t: number; at: number; from: number; o?: number }> = ({ x, y, s, c, size, t, at, from, o = 1 }) => {
  if (t < at - 0.02) return null; const e = rp(t, at - 0.02, 0.32, EIO);
  return <g transform={`translate(${lerp(from, x, e)},${y}) scale(${slamS(t, at + 0.3)})`} opacity={o * c01(e * 2)}>
    <text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={size} fill={c} opacity={0.18} stroke={c} strokeWidth={14}>{s}</text>
    <text textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={size} fill={c}>{s}</text></g>;
};

// ───────── now / p / and · two "?" tiles; P slams from the left, B from the right ─────────
export const Letters: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const tile = (x: number, at: number, gone: number, col: string) => { const e = rp(t, at, 0.45, EZ);
    return <g opacity={e} transform={`translate(${x},400) scale(${0.85 + 0.15 * e}) rotate(${2 * Math.sin(t * 1.5 + x)})`}>
      <rect x={-190} y={-220} width={380} height={440} rx={34} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={3.4} strokeDasharray={gone > 0 ? undefined : "16 10"} strokeDashoffset={-t * 18} />
      <rect x={-206} y={-236} width={412} height={472} rx={42} fill="none" stroke={col} strokeOpacity={0.2} strokeWidth={2} />
      <text y={80} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={230} fill={PEACH} opacity={1 - gone}>?</text></g>; };
  const gP = rp(t, b.p - 0.05, 0.2), gB = rp(t, b.b - 0.05, 0.2);
  return <Scene t={t} seed={401}>
    <TickRing x={600} y={400} r={300} t={t} n={96} major={8} c={W(0.6)} o={0.35} spin={8} />
    <TickRing x={1320} y={400} r={300} t={t} n={96} major={8} c={PEACH} o={0.35} spin={-8} />
    {tile(600, 0.02, gP, "#fff")}{tile(1320, 0.25, gB, PEACH)}
    <g transform={`translate(${shake(t, b.p + 0.3, 10) + shake(t, b.b + 0.3, 10)},0)`}>
      <Letter x={600} y={510} s="P" c="#fff" size={330} t={t} at={b.p} from={-300} />
      <Letter x={1320} y={510} s="B" c={PEACH} size={330} t={t} at={b.b} from={2240} />
    </g>
    {burst(t, b.p + 0.3, 600, 400, "#fff", 320, 3)}{burst(t, b.b + 0.3, 1320, 400, PEACH, 320, 3)}
    {t >= b.p + 0.3 && <Rays x={600} y={400} t={t} at={b.p + 0.3} c="#fff" n={18} r0={240} r1={120} />}
    {t >= b.b + 0.3 && <Rays x={1320} y={400} t={t} at={b.b + 0.3} c={PEACH} n={18} r0={240} r1={120} />}
    {[0, 1, 2, 3, 4].map((i) => { const u = (t * 0.45 + i / 5) % 1; return <circle key={i} cx={lerp(820, 1100, u)} cy={400 - 70 * Math.sin(u * Math.PI)} r={6} fill={GOLD} opacity={0.8 * Math.sin(u * Math.PI) * O(t, b.two, 0.4)} />; })}
    <g opacity={O(t, b.two - 0.05)} transform={`translate(960,760) scale(${slamS(t, b.letters)})`}><Pill x={0} y={0} s="two letters" size={50} bg={GOLD} /></g>
  </Scene>;
};

// P / B geometry (Scene coords). P: push (720,780)→(760,470), box 760..1140 × 220..470. B = P mirrored about y = 500.
const SX = 760, TOP = 220, MID = 470, BOT = 780, BX1 = 1140;
const P_D = `M${SX},${BOT} V${TOP} H1010 C${BX1 + 10},${TOP} ${BX1 + 10},${MID} 1010,${MID} H${SX}`;
const B_D = `M${SX},${TOP} V${BOT} H1010 C${BX1 + 10},${BOT} ${BX1 + 10},530 1010,530 H${SX} M${SX},530 H985 C${BX1 - 40},530 ${BX1 - 40},${TOP} 985,${TOP} H${SX}`;
const Speed: React.FC<{ t: number; x: number; y0: number; y1: number; o: number; c: string }> = ({ t, x, y0, y1, o, c }) => <g opacity={o}>{Array.from({ length: 7 }, (_, i) => { const u = (t * 1.4 + i / 7) % 1; const y = lerp(y0, y1, u); return <line key={i} x1={x - 60 - (i % 3) * 22} x2={x - 60 - (i % 3) * 22} y1={y} y2={y + (y1 < y0 ? 46 : -46)} stroke={c} strokeWidth={3} strokeLinecap="round" opacity={0.6 * Math.sin(u * Math.PI)} />; })}</g>;

// ───────── push → side → drawp · a hard push up, it stalls sideways, the shape becomes a P ─────────
export const PShape: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const pe = rp(t, 0.05, D(b.hard - 0.05 + 0.15), EIO); const ze = rp(t, b.side - 0.1, D(b.sideways - b.side + 0.5), EIO); const be = rp(t, b.side - 0.1, 0.5, EZ);
  const mo = rp(t, b.drawp + 0.05, 0.6, EIO); const pd = rp(t, b.shape, D(b.thats - b.shape + 0.1), EIO); const land = b.p;
  const x0 = lerp(720, SX, mo), y1 = lerp(MID, TOP, mo); const ty = lerp(BOT, MID, pe);
  return <Scene t={t} seed={402}>
    <g opacity={1 - 0.75 * mo}><GBox t={t} x={SX} y={TOP} w={BX1 - SX} h={MID - TOP} e={be} zig={ze} n={11} /></g>
    {/* the push (straightens into the stem) */}
    <path d={`M${x0},${BOT} L${lerp(x0, SX, pe)},${lerp(BOT, y1, pe)}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <path d={`M${x0},${BOT} L${lerp(x0, SX, pe)},${lerp(BOT, y1, pe)}`} fill="none" stroke={POS} strokeWidth={18} strokeOpacity={0.14} strokeLinecap="round" />
    {pe > 0 && pe < 1 && <circle cx={lerp(720, SX, pe)} cy={ty} r={11} fill="#fff" />}
    <Speed t={t} x={SX} y0={BOT} y1={TOP} o={O(t, b.shoots, 0.3) * (1 - rp(t, b.side, 0.5))} c={POS} />
    {burst(t, b.hard, SX, MID, POS, 220, 2)}{burst(t, b.stops, SX + 40, MID - 20, "#fff", 160, 2)}
    {/* P outline */}
    {pd > 0 && <Glow d={P_D} c="#fff" sw={7} e={pd} />}
    {t >= land && <><Rings x={950} y={500} t={t} at={land} c="#fff" R={420} n={3} /><Rays x={950} y={500} t={t} at={land} c="#fff" n={22} r0={330} r1={140} /></>}
    <Letter x={1520} y={600} s="P" c="#fff" size={300} t={t} at={land} from={1900} />
    {/* eye ring: look at the shape */}
    <g opacity={O(t, b.drawp, 0.4) * (1 - rp(t, land, 0.4))} transform="translate(1520,420)">
      <path d="M-110,0 Q0,-80 110,0 Q0,80 -110,0 Z" fill="none" stroke={GOLD} strokeWidth={3.4} /><circle r={30 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={3.4} /><circle r={11} fill={GOLD} />
      <circle r={150} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.6} strokeDasharray="4 9" strokeDashoffset={t * 20} /></g>
    <TickRing x={950} y={500} r={400} t={t} n={120} major={10} c={W(0.5)} o={0.22} spin={4} />
  </Scene>;
};

// ───────── down → drawb · flip it: crash down, then sideways = B ─────────
export const BShape: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const fl = rp(t, b.flip, 0.7, EIO); const ghost = 1 - 0.75 * rp(t, b.crashes - 0.4, 0.5);
  const ce = rp(t, b.crashes - 0.1, D(b.down - b.crashes + 0.4), EIO); const ze = rp(t, b.sideways - 0.3, 0.9, EIO); const be = rp(t, b.sideways - 0.4, 0.5, EZ);
  const mo = rp(t, b.drawb + 0.05, 0.5, EIO); const bd = rp(t, b.drawb + 0.1, D(b.b - b.drawb + 0.2), EIO);
  const x0 = lerp(720, SX, mo), yEnd = lerp(530, BOT, mo);
  const sy = Math.cos(Math.PI * fl);
  return <Scene t={t} seed={403}>
    {/* the P from before, flipping */}
    <g opacity={ghost} transform={`translate(0,500) scale(1,${sy}) translate(0,-500)`}><Glow d={P_D} c={fl > 0.5 ? PEACH : "#fff"} sw={6} e={1} /></g>
    {t >= b.flip && t < b.flip + 0.9 && <Rings x={950} y={500} t={t} at={b.flip + 0.35} c="#fff" R={360} n={2} />}
    <g opacity={0.45}><Letter x={1700} y={200} s="P" c="#fff" size={120} t={t} at={0.02} from={1700} /></g>
    <g opacity={1 - 0.75 * mo}><GBox t={t} x={SX} y={530} w={BX1 - SX} h={BOT - 530} e={be} zig={ze} n={11} ph={2} /></g>
    {ce > 0 && <><path d={`M${x0},${TOP} L${lerp(x0, SX, ce)},${lerp(TOP, yEnd, ce)}`} fill="none" stroke={PEACH} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${x0},${TOP} L${lerp(x0, SX, ce)},${lerp(TOP, yEnd, ce)}`} fill="none" stroke={PEACH} strokeWidth={18} strokeOpacity={0.14} strokeLinecap="round" /></>}
    <Speed t={t} x={SX} y0={TOP} y1={BOT} o={O(t, b.crashes, 0.3) * (1 - rp(t, b.sideways, 0.5))} c={PEACH} />
    {burst(t, b.down, SX, 530, PEACH, 220, 2)}
    {bd > 0 && <Glow d={B_D} c={PEACH} sw={7} e={bd} />}
    {t >= b.b && <><Rings x={950} y={500} t={t} at={b.b} c={PEACH} R={420} n={3} /><Rays x={950} y={500} t={t} at={b.b} c={PEACH} n={22} r0={330} r1={140} /></>}
    <Letter x={1520} y={600} s="B" c={PEACH} size={300} t={t} at={b.b} from={1900} />
    <TickRing x={950} y={500} r={400} t={t} n={120} major={10} c={PEACH} o={0.2} spin={-4} />
  </Scene>;
};

// ───────── box · the sideways box is where he makes his money; 70% ranges ─────────
export const MoneyBox: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 420, y = 250, w = 920, h = 330; const glow = rp(t, b.boxw, 0.5, EZ) * (0.75 + 0.25 * Math.sin(t * 3)); const money = rp(t, b.money, 0.6, EZ);
  const R = rng(44); const drops = Array.from({ length: 12 }, () => [x + 60 + R() * (w - 120), R()] as const);
  const gauge = rp(t, b.sideways, 1.0, EIO);
  return <>
    <Scene t={t} seed={404}>
      <GBox t={t} x={x} y={y} w={w} h={h} e={rp(t, 0.02, 0.5, EZ)} zig={rp(t, 0.05, 1.0, EIO)} glow={glow} n={15} />
      {burst(t, b.boxw, x + w / 2, y + h / 2, GOLD, 520, 2)}
      {money > 0 && drops.map((d, i) => { const u = (t * 0.5 + d[1]) % 1; return <circle key={i} cx={d[0]} cy={lerp(y - 140, y + h / 2, u)} r={6} fill={POS} opacity={money * 0.85 * Math.sin(u * Math.PI)} />; })}
      {money > 0 && <g opacity={money}>{[0, 1, 2].map((k) => <circle key={k} cx={x + w / 2} cy={y + h / 2} r={60 + k * 30 + 8 * Math.sin(t * 3 + k)} fill="none" stroke={POS} strokeOpacity={0.35 - 0.1 * k} strokeWidth={2} />)}</g>}
      <g transform="translate(1600,700)" opacity={O(t, b.sideways - 0.1, 0.4)}>
        <circle r={80} fill="none" stroke={W(0.18)} strokeWidth={14} />
        <circle r={80} fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" pathLength={100} strokeDasharray={`${70 * gauge} 100`} transform="rotate(-90)" />
        <TickRing x={0} y={0} r={104} t={t} n={50} major={5} c={W(0.5)} o={0.4} spin={6} />
      </g>
      <g opacity={O(t, b.sideways - 0.1)} transform={`translate(1060,700) scale(${slamS(t, b.sideways)})`}><Pill x={0} y={0} s="70% ranges" size={50} bg={POS} /></g>
    </Scene>
    <PhotoDisc src={SRC.photos.face} t={t} at={b.patrick} x={250} y={420} r={115} ring={GOLD} />
  </>;
};

// ───────── why → leave → job · big orders absorb the small ones; price takes off to the next box; box to box ─────────
const BX = { x: 200, y: 320, w: 700, h: 300 }; const NX = { x: 1180, y: 110, w: 560, h: 230 };
const DOTS = (() => { const R = rng(55); return Array.from({ length: 54 }, () => ({ x: BX.x + 30 + R() * (BX.w - 60), y: BX.y + 25 + R() * (BX.h - 50), k: Math.floor(R() * 3), f: R(), ph: R() * 6 })); })();
const BIG = [BX.x + 140, BX.x + 350, BX.x + 560];
const ROUTE = [[BX.x + BX.w, BX.y + 40], [1000, 300], [1090, 300], [NX.x, NX.y + NX.h - 20]] as const;
const routePts = Array.from({ length: 30 }, (_, i) => { const u = i / 29; const [a, c1, c2, d] = ROUTE; const m = 1 - u; return [m * m * m * a[0] + 3 * m * m * u * c1[0] + 3 * m * u * u * c2[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * c1[1] + 3 * m * u * u * c2[1] + u * u * u * d[1]] as const; });
export const Orders: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const absorbAt = (f: number) => lerp(b.fill - 0.3, b.done - 0.15, f);
  const absorbed = [0, 0, 0]; DOTS.forEach((d) => { if (t >= absorbAt(d.f)) absorbed[d.k]++; });
  const bigE = (k: number) => rp(t, b.big + k * 0.12, 0.45, EZ) * (1 - rp(t, b.done + 0.1, 0.6, EIO));
  const need = rp(t, b.need, 0.3) * (1 - rp(t, b.need + 0.6, 0.6));
  const go = rp(t, b.price - 0.1, D(b.off - b.price + 0.6), EIO); const k = Math.max(2, Math.round(30 * go)); const nb = rp(t, b.next - 0.1, 0.5, EZ);
  const pred = rp(t, b.job + 0.25, 0.4, EZ); const strike = rp(t, b.predict, 0.35, EIO); const predOut = rp(t, b.ride - 0.4, 0.5);
  const ride = rp(t, b.ride, 0.5); const lit1 = rp(t, b.one, 0.3) * (1 - rp(t, b.one + 0.7, 0.5)); const lit2 = rp(t, b.next2, 0.3);
  const q = rp(t, 0.02, 0.3, EZ) * (1 - rp(t, b.fill, 0.4));
  return <Scene t={t} seed={405}>
    <GBox t={t} x={BX.x} y={BX.y} w={BX.w} h={BX.h} e={1} zig={0} glow={need + lit1} />
    {/* small dots = orders, absorbed by big circles */}
    {DOTS.map((d, i) => { const ta = absorbAt(d.f); if (t >= ta) return null; const m = rp(t, ta - 0.8, 0.8, EIO); const bx = BIG[d.k];
      return <circle key={i} cx={lerp(d.x, bx, m) + 6 * Math.sin(t * 2 + d.ph)} cy={lerp(d.y, BX.y + BX.h / 2, m) + 4 * Math.cos(t * 2.4 + d.ph)} r={4.4} fill="#fff" opacity={0.8} />; })}
    {BIG.map((x, kk) => { const e = bigE(kk); if (e <= 0) return null; const r = 34 + 5.2 * Math.sqrt(absorbed[kk]) * 2; return <g key={kk} opacity={e} transform={`translate(${x},${BX.y + BX.h / 2}) scale(${slamS(t, b.big + kk * 0.12)})`}>
      <circle r={r * (1 + 0.03 * Math.sin(t * 3 + kk))} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={3.4} />
      <circle r={r + 16} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.6} strokeDasharray="3 8" strokeDashoffset={t * 16} /></g>; })}
    {[0, 1, 2].map((kk) => <React.Fragment key={kk}>{burst(t, b.big + kk * 0.12, BIG[kk], BX.y + BX.h / 2, GOLD, 120, 1)}</React.Fragment>)}
    <g opacity={q} transform={`translate(1450,560) scale(${slamS(t, 0.02)})`}><text textAnchor="middle" y={60} fontFamily={display} fontWeight={300} fontSize={220} fill={PEACH}>?</text></g>
    <g opacity={O(t, b.players - 0.05) * (1 - rp(t, b.done + 0.3, 0.4))} transform={`translate(${BX.x + BX.w / 2},${BX.y + BX.h + 90}) scale(${slamS(t, b.players) * slamS(t, b.huge)})`}><Pill x={0} y={0} s="big orders" size={48} bg={GOLD} /></g>
    {burst(t, b.orders, BX.x + BX.w / 2, BX.y + BX.h / 2, GOLD, 380, 2)}
    {/* price takes off toward the next box */}
    {go > 0 && <><path d={path(routePts.slice(0, k))} fill="none" stroke={POS} strokeOpacity={0.18} strokeWidth={16} strokeLinecap="round" /><path d={path(routePts.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" />
      {go < 1 && <circle cx={routePts[k - 1][0]} cy={routePts[k - 1][1]} r={11} fill="#fff" />}
      {go >= 1 && <Arrow x0={routePts[27][0]} y0={routePts[27][1]} x1={routePts[29][0]} y1={routePts[29][1]} e={1} c="#fff" sw={4.4} head={22} />}</>}
    <GBox t={t} x={NX.x} y={NX.y} w={NX.w} h={NX.h} e={nb} zig={rp(t, b.next, 0.8, EIO)} glow={lit2} n={9} ph={1} />
    {burst(t, b.next, NX.x + NX.w / 2, NX.y + NX.h / 2, GOLD, 300, 2)}
    <g opacity={O(t, b.box2 - 0.05)} transform={`translate(${NX.x + NX.w / 2},${NX.y + NX.h + 70}) scale(${slamS(t, b.box2)})`}><Pill x={0} y={0} s="next box" size={46} bg={GOLD} /></g>
    {/* not predicting */}
    <g opacity={pred * (1 - predOut)} transform="translate(1470,640)"><circle r={90} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={t * 16} /><text y={52} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={150} fill={PEACH}>?</text>
      <Strike x0={-100} y0={100} x1={100} y1={-100} e={strike} c={PEACH} sw={9} /></g>
    {/* box to box */}
    {ride > 0 && Array.from({ length: 8 }, (_, i) => { const u = (t * 0.42 + i / 8) % 1; const p = routePts[Math.min(29, Math.floor(u * 29))]; return <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={POS} opacity={ride * 0.9 * Math.sin(u * Math.PI)} />; })}
    <g opacity={O(t, b.ride - 0.05)} transform={`translate(960,790) scale(${slamS(t, b.ride)})`}><Pill x={0} y={0} s="box to box" size={50} bg={POS} /></g>
    {burst(t, b.one, BX.x + BX.w / 2, BX.y + BX.h / 2, POS, 300, 2)}{burst(t, b.next2, NX.x + NX.w / 2, NX.y + NX.h / 2, POS, 280, 2)}
  </Scene>;
};

// ───────── touch → valid · he waits; three touches on alternating edges; the box turns solid ─────────
export const Touches: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 680, y = 250, w = 820, h = 300; const tx = [0.14, 0.5, 0.86]; const ts = [b.t1, b.t2, b.t3]; const ys = [y + h, y, y + h];
  const ghost = rp(t, b.touched, 0.4); const v = rp(t, b.valid, 0.4, EZ); const pe = rp(t, 0.05, 0.6, EIO);
  const spin = rp(t, b.waits, 0.4) * (1 - rp(t, b.t1, 0.4));
  return <>
    <Scene t={t} seed={406}>
      <path d={`M${x - 330},${y + h + 200} L${x - 8},${y + h}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${pe} 1`} />
      <GBox t={t} x={x} y={y} w={w} h={h} e={rp(t, 0.3, 0.5, EZ)} zig={rp(t, 0.3, 1.2, EIO)} glow={v * (0.7 + 0.3 * Math.sin(t * 3))} solid={v} n={13} />
      {burst(t, b.box, x + w / 2, y + h / 2, GOLD, 460, 2)}
      {ts.map((s, i) => { const k = rp(t, s, 0.25) * (1 - rp(t, s + 0.4, 0.5)); return k > 0 ? <line key={i} x1={x + tx[i] * w - 110} x2={x + tx[i] * w + 110} y1={ys[i]} y2={ys[i]} stroke={GOLD} strokeWidth={8} strokeLinecap="round" opacity={k} /> : null; })}
      {tx.map((u, i) => <TouchMark key={i} x={x + u * w} y={ys[i]} t={t} at={ts[i]} n={i + 1} ghost={ghost} />)}
      {ts.map((s, i) => <React.Fragment key={i}>{burst(t, s, x + tx[i] * w, ys[i], GOLD, 200, 2)}</React.Fragment>)}
      <g opacity={spin} transform="translate(250,600)">{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={6} fill={i <= Math.floor((t * 4) % 12) ? GOLD : W(0.25)} />; })}</g>
      <g opacity={O(t, b.three - 0.05) * (1 - rp(t, b.t3 + 0.15, 0.3))} transform={`translate(${x + w / 2},${y + h + 150})`}><Big x={0} y={30} s="1 2 3" size={88} c={W(0.55)} /></g>
      <g opacity={v} transform={`translate(${x + w / 2 - 40},${y + h + 150}) scale(${slamS(t, b.valid)})`}><Pill x={0} y={0} s="3 touches" size={56} bg={GOLD} /></g>
      {v > 0 && <g transform={`translate(${x + w / 2 + 210},${y + h + 150}) scale(${0.6 + 0.4 * v})`} opacity={v}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={6.4} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {t >= b.valid && <Rings x={x + w / 2} y={y + h / 2} t={t} at={b.valid} c={POS} R={520} n={3} />}
    </Scene>
    <PhotoDisc src={SRC.photos.face} t={t} at={b.waits - 0.2} x={250} y={420} r={110} o={1 - 0.5 * rp(t, b.t1, 0.5)} />
  </>;
};
void C;
