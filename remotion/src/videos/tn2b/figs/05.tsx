// TN2b · 05_fake — three ways to trade the box; the fake breakout (his favorite). SCHEMATIC: no prices. Numbers only 1 2 3, "3×", "8×".
// Scene adds +50 px in y (layout in Scene coords); PhotoDisc uses absolute coords.
import React from "react";
import { Scene, Big, Lb, Pill, W, path, TickRing, Glow, count, shake, PhotoDisc } from "../kit";
import { rp, lerp, c01, rng, EZ, EIO, GOLD } from "../../gpt2/hooks";
import { C, display, POS } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, Candle, Badge } from "../../tn2/figs/03";
import { burst } from "./03";
import { GBox } from "./04";
import { SRC } from "../data";

type B = Record<string, number>;
const PEACH = C.peach;
const D = (d: number) => Math.max(0.05, d);
const O = (t: number, at: number, d = 0.3) => rp(t, at, d);
const Mark: React.FC<{ x: number; y: number; t: number; at: number; up?: boolean; c?: string; r?: number }> = ({ x, y, t, at, up = true, c = POS, r = 28 }) => { const k = rp(t, at, 0.35, EZ); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${(0.6 + 0.4 * k) * slamS(t, at)})`} opacity={k}><circle r={r} fill="rgba(4,9,13,0.88)" stroke={c} strokeWidth={3.8} />
    <path d={up ? `M0,${-r * 0.5} L${r * 0.5},${r * 0.35} L${-r * 0.5},${r * 0.35} Z` : `M0,${r * 0.5} L${r * 0.5},${-r * 0.35} L${-r * 0.5},${-r * 0.35} Z`} fill={c} />
    <circle r={r + 9 + 3 * Math.sin(t * 4 + x)} fill="none" stroke={c} strokeOpacity={0.35} strokeWidth={1.6} /></g>; };
const Step: React.FC<{ x: number; y: number; t: number; at: number; n: string }> = ({ x, y, t, at, n }) => <Badge x={x} y={y} n={n} t={t} at={at} r={32} />;
const Star: React.FC<{ x: number; y: number; s: number; e: number; t: number }> = ({ x, y, s, e, t }) => {
  const d = "M0,-34 L10,-11 L35,-10 L16,6 L22,31 L0,17 L-22,31 L-16,6 L-35,-10 L-10,-11 Z";
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${4 * Math.sin(t * 1.5)})`} opacity={c01(e * 2)}>
    <path d={d} fill={GOLD} fillOpacity={0.14 * e} stroke={GOLD} strokeWidth={3.4 / s} strokeLinejoin="round" pathLength={1} strokeDasharray={`${e} 1`} />
    <path d={d} fill="none" stroke={GOLD} strokeOpacity={0.18} strokeWidth={12 / s} strokeLinejoin="round" pathLength={1} strokeDasharray={`${e} 1`} /></g>;
};

// ───────── ways · three badges 1 2 3 and the box they share ─────────
export const Ways: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [560, 960, 1360]; const ats = [0.05, b.three, b.ways]; const bx = rp(t, 0.1, 0.6, EZ);
  return <Scene t={t} seed={501}>
    {xs.map((x, i) => <g key={i}><Badge x={x} y={300} n={String(i + 1)} t={t} at={ats[i]} r={96} />{burst(t, ats[i], x, 300, GOLD, 220, 2)}
      <TickRing x={x} y={300} r={132} t={t} n={48} major={6} c={GOLD} o={0.35 * O(t, ats[i], 0.4)} spin={i % 2 ? -8 : 8} />
      <path d={`M${x},${420} C${x},${520} ${960 + (x - 960) * 0.4},${500} ${960 + (x - 960) * 0.4},${580}`} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="6 9" strokeDashoffset={-t * 26} opacity={bx} /></g>)}
    <GBox t={t} x={680} y={580} w={560} h={190} e={bx} zig={rp(t, b.box, 0.8, EIO)} n={11} />
    {burst(t, b.box, 960, 675, GOLD, 300, 2)}
  </Scene>;
};

// ───────── w1 · range trade: buy at the bottom, target at the top ─────────
export const W1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 620, y = 260, w = 760, h = 300; const mv = rp(t, b.sell - 0.15, D(b.top - b.sell + 0.6), EIO);
  const bx = x + 150, tx = x + w - 150; const px = lerp(bx, tx, mv), py = lerp(y + h, y, mv);
  return <Scene t={t} seed={502}>
    <Badge x={230} y={170} n="1" t={t} at={0.02} r={70} />{burst(t, 0.02, 230, 170, GOLD, 180, 2)}
    <path d={`M${x - 320},${y + h + 170} L${x - 8},${y + h}`} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${rp(t, 0.05, 0.5, EIO)} 1`} />
    <GBox t={t} x={x} y={y} w={w} h={h} e={rp(t, 0.15, 0.5, EZ)} zig={rp(t, 0.2, 1.0, EIO)} n={13} />
    {[y + h, y].map((yy, i) => { const k = i ? rp(t, b.top - 0.1, 0.3) : rp(t, b.bottom - 0.1, 0.3); return <line key={i} x1={x - 40} x2={x + w + 40} y1={yy} y2={yy} stroke={i ? "#fff" : POS} strokeOpacity={0.85 * k} strokeWidth={4} strokeDasharray="4 8" strokeDashoffset={-t * 18} />; })}
    <Arrow x0={bx} y0={y + h + 130} x1={bx} y1={y + h + 34} e={rp(t, b.buy - 0.1, 0.4, EIO)} c={POS} sw={7} head={24} />
    <Mark x={bx} y={y + h} t={t} at={b.buy} />
    <g opacity={O(t, b.buy)}><Lb x={bx} y={y + h + 190} s="buy" size={40} c={POS} /></g>
    <g opacity={rp(t, b.sell, 0.35, EZ)} transform={`translate(${tx},${y}) scale(${slamS(t, b.sell)})`}><circle r={30} fill="none" stroke="#fff" strokeWidth={3.6} /><circle r={12} fill="#fff" /><circle r={44 + 4 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /></g>
    <g opacity={O(t, b.sell)}><Lb x={tx} y={y - 70} s="target" size={40} c="#fff" /></g>
    {mv > 0 && <><path d={`M${bx},${y + h} L${px},${py}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" /><circle cx={px} cy={py} r={11} fill={POS} /></>}
    {burst(t, b.bottom, bx, y + h, POS, 180, 2)}{burst(t, b.top, tx, y, "#fff", 180, 2)}
    {mv >= 1 && <g transform={`translate(${(bx + tx) / 2 + 60},${(y + y + h) / 2 + 40})`} opacity={rp(t, b.top + 0.3, 0.3)}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </Scene>;
};

// ───────── w2 · breakout with confirmation: close outside (1), retest (2), go (3) ─────────
export const W2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const x = 360, y = 380, w = 640, h = 240; const E = y; // top edge
  const brk = rp(t, b.breakout - 0.2, 0.6, EIO); const c1 = rp(t, b.close - 0.1, 0.45, EZ); const rt = rp(t, b.retest - 0.4, 0.5, EIO); const go = rp(t, b.go - 0.2, 0.8, EIO);
  return <Scene t={t} seed={503}>
    <Badge x={230} y={170} n="2" t={t} at={0.02} r={70} />{burst(t, 0.02, 230, 170, GOLD, 180, 2)}
    <GBox t={t} x={x} y={y} w={w} h={h} e={rp(t, 0.05, 0.5, EZ)} zig={rp(t, 0.1, 0.9, EIO)} n={11} />
    <line x1={x + w} x2={1720} y1={E} y2={E} stroke={GOLD} strokeWidth={2.6} strokeDasharray="6 8" strokeDashoffset={-t * 14} opacity={O(t, b.real - 0.2, 0.4)} />
    <path d={`M${x + w - 40},${E + 40} L${lerp(x + w - 40, 1080, brk)},${lerp(E + 40, E - 40, brk)}`} fill="none" stroke="#fff" strokeWidth={4.4} strokeLinecap="round" opacity={brk > 0 ? 1 : 0} />
    <Candle x={1100} open={E + 40} close={E - 120} hi={E - 150} lo={E + 60} col="#fff" e={c1} w={44} />
    <Step x={1100} y={E - 230} t={t} at={b.outside} n="1" />
    <path d={`M1100,${E - 120} C1150,${E - 120} 1190,${E - 40} 1230,${E - 6}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 20} opacity={rt} />
    <Candle x={1240} open={E - 90} close={E - 8} hi={E - 110} lo={E + 4} col="#fff" e={rt} w={44} />
    <Step x={1240} y={E + 110} t={t} at={b.retest} n="2" />
    {t >= b.retest && t < b.retest + 0.9 && <Rings x={1240} y={E} t={t} at={b.retest} c={GOLD} R={160} n={2} />}
    <Candle x={1380} open={E - 10} close={E - 170} hi={E - 200} lo={E + 6} col={POS} e={rp(t, b.go - 0.3, 0.4, EZ)} w={44} />
    <Arrow x0={1420} y0={E - 140} x1={1700} y1={E - 330} e={go} c={POS} sw={6} head={24} />
    <Step x={1380} y={E - 290} t={t} at={b.go} n="3" />
    {burst(t, b.close, 1100, E - 60, "#fff", 180, 2)}{burst(t, b.go, 1380, E - 120, POS, 220, 3)}
  </Scene>;
};

// ───────── w3 · his favorite ─────────
export const W3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const st = rp(t, b.favorite - 0.15, 0.6, EIO); const gl = rp(t, b.world - 0.1, 0.6, EZ);
  return <Scene t={t} seed={504}>
    <Badge x={620} y={420} n="3" t={t} at={b.three} r={150} />{burst(t, b.three, 620, 420, GOLD, 320, 3)}
    <TickRing x={620} y={420} r={200} t={t} n={96} major={8} c={GOLD} o={0.4 * O(t, b.three, 0.4)} spin={8} />
    <g opacity={gl}><circle cx={1240} cy={400} r={220} fill="none" stroke={W(0.4)} strokeWidth={2} />
      {[0, 1, 2, 3].map((k) => { const rx = Math.abs(Math.cos(t * 0.6 + k * 0.785)) * 220; return <ellipse key={k} cx={1240} cy={400} rx={rx} ry={220} fill="none" stroke={W(0.22)} strokeWidth={1.6} />; })}
      {[-110, 0, 110].map((dy) => <ellipse key={dy} cx={1240} cy={400 + dy} rx={Math.sqrt(220 * 220 - dy * dy)} ry={22} fill="none" stroke={W(0.18)} strokeWidth={1.4} />)}
      {[0, 1, 2].map((k) => { const a = t * 1.3 + k * 2.09; return <circle key={k} cx={1240 + Math.cos(a) * 260} cy={400 + Math.sin(a) * 90} r={7} fill={GOLD} />; })}</g>
    <Star x={1240} y={400} s={3.4} e={st} t={t} />
    {t >= b.favorite && <Rays x={1240} y={400} t={t} at={b.favorite} c={GOLD} n={20} r0={140} r1={140} />}
    {burst(t, b.world, 1240, 400, "#fff", 320, 2)}
    <g opacity={O(t, b.favorite - 0.05)} transform={`translate(1240,720) scale(${slamS(t, b.favorite)})`}><Pill x={0} y={0} s="favorite" size={54} bg={GOLD} /></g>
  </Scene>;
};

// ───────── watch → up · the fake breakout: pierce below, beginners sell, he waits, back inside, trapped, buy, tiny stop, big move ─────────
const FX = 360, FY = 210, FW = 940, FH = 230; const FB = FY + FH; // box bottom edge
const LOWP = [1040, 640] as const; const SY = 690;
const IN = Array.from({ length: 10 }, (_, i) => [FX + 40 + i * 58, (i % 2 ? FY + 30 : FB - 30)] as const);
const DOWN = [[IN[9][0], IN[9][1]], [940, 520], [990, 600], [LOWP[0], LOWP[1]]] as const;
const BACK = [[LOWP[0], LOWP[1]], [1080, 560], [1120, 500], [1160, 418]] as const;
const SELLERS = (() => { const R = rng(77); return Array.from({ length: 11 }, () => ({ x: 760 + R() * 260, y: 470 + R() * 140, d: R() })); })();
const poly = (a: readonly (readonly [number, number])[], e: number) => { const n = (a.length - 1) * 8; const m = Math.max(1, Math.round(n * c01(e))); return Array.from({ length: m + 1 }, (_, i) => { const u = (i / n) * (a.length - 1); const k = Math.min(a.length - 2, Math.floor(u)); return [lerp(a[k][0], a[k + 1][0], u - k), lerp(a[k][1], a[k + 1][1], u - k)] as const; }); };
export const Fake: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const zin = rp(t, 0.05, 0.9, EIO); const dn = rp(t, b.breaks - 0.1, D(b.below - b.breaks + 0.5), EIO);
  const sellE = (i: number) => rp(t, lerp(b.panics - 0.3, b.sells + 0.1, SELLERS[i].d), 0.3, EZ);
  const weak = rp(t, b.sellers, D(b.power - b.sellers + 0.4), EIO); const bk = rp(t, b.climbs - 0.4, D(b.inside - b.climbs + 0.5), EIO);
  const jaw = rp(t, b.trap + 0.05, D(b.trapped - b.trap + 0.1), EIO); const afterBuy = rp(t, b.buys, 0.6);
  const slE = rp(t, b.stopw - 0.1, 0.6, EIO); const br = rp(t, b.tiny - 0.1, 0.4, EZ); const upE = rp(t, b.up - 0.1, D(b.huge - b.up + 0.3), EIO);
  const wait = rp(t, b.wait, 0.4) * (1 - rp(t, b.trap, 0.6));
  const dPts = poly(DOWN, dn); const bPts = poly(BACK, bk); const tip = bk > 0 ? bPts[bPts.length - 1] : dPts[dPts.length - 1];
  const JX = 890, JY = 545;
  return <>
    <Scene t={t} seed={505}>
      <Badge x={180} y={140} n="3" t={t} at={0.02} r={56} />
      <g opacity={O(t, 0.1, 0.4)}><Star x={290} y={140} s={1.1} e={1} t={t} /></g>
      <GBox t={t} x={FX} y={FY} w={FW} h={FH} e={rp(t, 0.02, 0.5, EZ)} zig={0} glow={rp(t, b.buys, 0.3) * (1 - rp(t, b.buys + 0.6, 0.6))} />
      <path d={path(IN.slice(0, Math.max(2, Math.round(10 * zin))))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      {dn > 0 && <path d={path(dPts)} fill="none" stroke="#fff" strokeWidth={4.4} strokeLinejoin="round" strokeLinecap="round" />}
      {bk > 0 && <path d={path(bPts)} fill="none" stroke={POS} strokeWidth={4.8} strokeLinejoin="round" strokeLinecap="round" />}
      {upE <= 0 && <><circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" /><circle cx={tip[0]} cy={tip[1]} r={22 + 5 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /></>}
      {burst(t, b.below, LOWP[0], LOWP[1], PEACH, 200, 2)}
      {/* beginners panic and sell */}
      {SELLERS.map((s, i) => { const e = sellE(i); if (e <= 0) return null; const o = e * (1 - 0.8 * weak) * (1 - 0.6 * afterBuy); const dy = 10 * Math.sin(t * 6 + i) * (1 - weak) + 20 * weak;
        return <g key={i} opacity={o} transform={`translate(${s.x},${s.y + dy}) scale(${(1 - 0.4 * weak) * slamS(t, lerp(b.panics - 0.3, b.sells + 0.1, s.d))})`}><path d="M0,-18 V12 M-10,2 L0,14 L10,2" fill="none" stroke={PEACH} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      {burst(t, b.sells, 890, 540, PEACH, 220, 2)}
      {/* the trap closes on the sellers */}
      {jaw > 0 && <g opacity={c01(jaw * 3) * (1 - 0.55 * afterBuy)}>
        {[1, -1].map((sgn) => { const yy = JY - sgn * lerp(120, 14, jaw); const teeth = Array.from({ length: 9 }, (_, k) => [JX - 170 + k * 42.5, yy + (k % 2 ? sgn * 26 : 0)] as const);
          return <g key={sgn}><path d={`M${JX - 190},${yy - sgn * 30} Q${JX},${yy - sgn * 90} ${JX + 190},${yy - sgn * 30}`} fill="none" stroke={PEACH} strokeWidth={4} /><path d={path(teeth)} fill="none" stroke={PEACH} strokeWidth={3.4} strokeLinejoin="round" /></g>; })}</g>}
      {burst(t, b.trapped, JX, JY, PEACH, 260, 3)}
      <g opacity={O(t, b.trapped - 0.05) * (1 - 0.6 * afterBuy)} transform={`translate(${JX},${JY + 210}) scale(${slamS(t, b.trapped)})`}><Pill x={0} y={0} s="trapped" size={52} bg={PEACH} /></g>
      {/* buy at the edge */}
      <Mark x={1160} y={FB} t={t} at={b.buys} r={32} />
      {burst(t, b.buys, 1160, FB, POS, 240, 3)}
      <g opacity={O(t, b.buys)}><Lb x={1100} y={FB - 34} s="buy" size={40} c={POS} a="end" /></g>
      {/* tiny stop under the fake low */}
      {slE > 0 && <g><line x1={LOWP[0] - 80} x2={LOWP[0] - 80 + 260 * slE} y1={SY} y2={SY} stroke={PEACH} strokeOpacity={0.16} strokeWidth={22} /><line x1={LOWP[0] - 80} x2={LOWP[0] - 80 + 260 * slE} y1={SY} y2={SY} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>}
      <g opacity={O(t, b.fake - 0.05, 0.35)}><circle cx={LOWP[0]} cy={LOWP[1]} r={9} fill={GOLD} /><Lb x={LOWP[0] - 50} y={LOWP[1] + 14} s="fake low" size={34} c={GOLD} a="end" /></g>
      {br > 0 && <g opacity={br}><line x1={1260} x2={1260} y1={FB} y2={SY} stroke={PEACH} strokeWidth={3.4} /><line x1={1244} x2={1276} y1={FB} y2={FB} stroke={PEACH} strokeWidth={3.4} /><line x1={1244} x2={1276} y1={SY} y2={SY} stroke={PEACH} strokeWidth={3.4} />
        <Lb x={1290} y={(FB + SY) / 2 + 12} s="stop" size={38} c={PEACH} a="start" /></g>}
      {burst(t, b.tiny, 1260, (FB + SY) / 2, PEACH, 160, 2)}
      {/* the move up */}
      {upE > 0 && <><Glow d={`M1160,${FB - 20} C1260,${FB - 120} 1380,${FB - 260} 1560,60`} c={POS} sw={6} e={upE} />
        {upE >= 0.98 && <Arrow x0={1540} y0={88} x1={1562} y1={56} e={1} c={POS} sw={6} head={26} />}
        <line x1={1440} x2={1760} y1={60} y2={60} stroke={GOLD} strokeWidth={2.6} strokeDasharray="8 8" strokeDashoffset={-t * 16} opacity={upE} /></>}
      <g opacity={O(t, b.huge - 0.1)}><Lb x={1600} y={120} s="target" size={36} c={GOLD} a="start" /></g>
      {burst(t, b.huge, 1560, 60, POS, 260, 3)}
      {/* Patrick waits */}
      <g opacity={wait} transform="translate(1660,640)">{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={Math.cos(a) * 46} cy={Math.sin(a) * 46} r={6} fill={i <= Math.floor((t * 4) % 12) ? GOLD : W(0.25)} />; })}
        <rect x={-13} y={-18} width={9} height={36} rx={3} fill="#fff" /><rect x={4} y={-18} width={9} height={36} rx={3} fill="#fff" /></g>
    </Scene>
    <PhotoDisc src={SRC.photos.face} t={t} at={b.wait - 0.1} x={1660} y={430} r={120} ring={GOLD} o={1 - rp(t, b.trap, 0.6)} />
  </>;
};

// ───────── risk · 1 risk block vs 3 reward blocks "3×", then 8 "8×" ─────────
export const Risk: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const BY = 760; const c3 = (i: number) => lerp(b.little, b.three, (i + 1) / 3) - 0.15; const c8 = (i: number) => lerp(b.sometimes, b.eight, (i - 2) / 5) - 0.12;
  const v = t < b.sometimes ? count(t, b.little, D(b.three - b.little), 3, 1) : count(t, b.sometimes, D(b.eight - b.sometimes), 8, 3); const land = t >= b.eight ? b.eight : t >= b.three ? b.three : undefined;
  const blk = (x: number, y: number, c: string, e: number) => e <= 0 ? null : <g opacity={c01(e * 3)} transform={`translate(${x},${y - (1 - c01(e)) * 50})`}><rect x={-60} y={-30} width={120} height={60} rx={9} fill={c} fillOpacity={0.24} stroke={c} strokeWidth={3.2} /></g>;
  return <Scene t={t} seed={506}>
    {/* mini replay of the trade */}
    <g transform="translate(120,180) scale(0.5)" opacity={0.8}>
      <rect x={FX} y={FY} width={FW} height={FH} rx={12} fill={POS} fillOpacity={0.08} stroke={GOLD} strokeWidth={4} strokeDasharray="14 9" strokeDashoffset={-t * 16} />
      <path d={path([...IN, ...DOWN.slice(1), ...BACK.slice(1)])} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
      <line x1={LOWP[0] - 80} x2={LOWP[0] + 180} y1={SY} y2={SY} stroke={PEACH} strokeWidth={12} strokeLinecap="round" />
      <path d={`M1160,${FB - 20} C1260,${FB - 120} 1380,${FB - 260} 1560,60`} fill="none" stroke={POS} strokeWidth={8} />
    </g>
    <line x1={860} x2={1780} y1={BY + 30} y2={BY + 30} stroke={W(0.5)} strokeWidth={1.8} />
    {blk(960, BY, PEACH, rp(t, b.risk + 0.05, 0.35, EZ))}
    <g opacity={O(t, b.risk + 0.1)}><Lb x={960} y={BY + 80} s="risk" size={34} c={PEACH} /></g>
    {Array.from({ length: 8 }, (_, i) => blk(1180, BY - i * 70, POS, rp(t, i < 3 ? c3(i) : c8(i), 0.3, EZ)))}
    <Rays x={1180} y={BY - 140} t={t} at={b.three} c={POS} n={14} r0={120} r1={100} />
    <g opacity={O(t, b.little - 0.1, 0.25)} transform={`translate(1560,470) scale(${land !== undefined ? slamS(t, land) : 1})`}><Big x={0} y={0} s={`${Math.round(v)}×`} size={210} c={land !== undefined ? "#fff" : W(0.85)} /></g>
    {land !== undefined && t < land + 0.95 && <Rings x={1180} y={BY - (land === b.eight ? 245 : 70)} t={t} at={land} c={POS} R={200} n={3} />}
    {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.4 + i / 6) % 1; return <circle key={i} cx={lerp(990, 1150, u)} cy={BY - 40 - 260 * u} r={5} fill={POS} opacity={0.7 * Math.sin(u * Math.PI) * O(t, b.little, 0.4)} />; })}
  </Scene>;
};
void shake; void EZ;
