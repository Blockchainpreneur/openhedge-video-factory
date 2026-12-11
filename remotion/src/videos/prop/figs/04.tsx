// PROP v1 · 04_real — the lab: CME 1-minute futures Jan 2020 → Oct 2026, 7 micro markets × 9 textbook strategies = 63 combos + the coin
// (random time 9:30 am – 2 pm, random direction, held 1 hour); $1.22 commission + 1 tick in / out; one-month blocks shuffled into 1,000 lives
// of 14 years; same $900 daily swing; one coin 47% / five coins 63% + $887 / yr median; by market 87 / 45 / … / 0; cost vs movement.
// Printed numbers: SRC.data, SRC.coin, SRC.topstep.lossLimit. Walks, the price ladder, the clock entry and the cost/move pies are schematic.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, DotField, PropPath, Coin, Link, walk, money } from "../motifs";
import { QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const LIN = (x: number) => x;
const D = SRC.data;
const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
const typed = (s: string, t: number, at: number, cps = 40) => s.slice(0, Math.max(0, Math.floor((t - at) * cps)));
const pop = (t: number, at: number) => (t < at ? 0 : Math.min(1, slam(t, at)));
const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${cx + Math.cos(a * Math.PI / 180) * r},${cy + Math.sin(a * Math.PI / 180) * r}`;
  return `M${p(a0)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`; };
const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => a1 - a0 <= 0.01 ? "" : a1 - a0 >= 359.9 ? `M${cx - r},${cy} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z` : `M${cx},${cy} L${arcD(cx, cy, r, a0, a1).slice(1)} Z`;

// month blocks Jan 2020 → Oct 2026 (82), shade by a deterministic hash (pattern only, no values)
const NM = 82; const SH = (() => { const R = rng(31); return Array.from({ length: NM }, () => 0.12 + 0.55 * R()); })();
const BX0 = 200, BX1 = 1720, BW = (BX1 - BX0) / NM;

// ── data · CME logo; "1-minute futures"; Jan 2020 → Oct 2026 axis with a minute-bar stream; regular hours, flat at the close.  b = [january, october, regular, flat]
const STREAM = walk(420, 12);
export const Data04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [jan, oct, reg, flat] = b; const e = rp(t, 0, 4.2, LIN); const k = Math.max(2, Math.round(421 * e)); const ax = rp(t, jan - 0.2, 1.6, EIO);
  const pts = STREAM.map((v, i) => [260 + (i / 420) * 1400, 440 - v * 5] as const); const hr = rp(t, reg - 0.1, 0.5);
  return <>
    <Svg>
      <line x1={260} x2={lerp(260, 1660, ax)} y1={580} y2={580} stroke={W(0.5)} strokeWidth={1.5} />
      {Array.from({ length: 7 }, (_, i) => { const x = 260 + ((i * 12) / (NM - 1)) * 1400; return <g key={i} opacity={rp(t, jan + i * 0.2, 0.3) * (1 - 0.5 * hr)}>
        <line x1={x} x2={x} y1={570} y2={592} stroke={W(0.6)} strokeWidth={1.5} /><Lb x={x} y={630} s={`${2020 + i}`} size={28} c={W(0.6)} /></g>; })}
      <path d={path(pts.slice(0, k))} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={8} />
      <path d={path(pts.slice(0, k))} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.85 * (1 - 0.5 * hr)} />
      {Array.from({ length: 12 }, (_, i) => { const u = ((t * 0.25 + i / 12) % 1) * e; const p = pts[Math.round(u * 420)]; return <line key={i} x1={p[0]} x2={p[0]} y1={p[1] - 12} y2={p[1] + 12} stroke={C.peach} strokeWidth={2} opacity={0.7 * Math.sin(Math.PI * (u / Math.max(e, 0.01)))} />; })}
      <Big x={260} y={720} s={D.from} size={52} a="start" o={rp(t, jan - 0.1, 0.3) * (1 - 0.5 * hr)} />
      <Big x={1660} y={720} s={D.to} size={52} a="end" o={rp(t, oct - 0.1, 0.3) * (1 - 0.5 * hr)} />
      <Link t={t} a={[960, 590]} b={[960, 742]} e={rp(t, reg - 0.2, 0.4)} c={C.peach} dots={3} />
      <g opacity={hr}>
        <rect x={560} y={770} width={800} height={34} rx={6} fill="rgba(255,255,255,0.06)" stroke={W(0.55)} strokeWidth={1.4} />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={560 + i * 66.7} x2={560 + i * 66.7} y1={770} y2={804} stroke={W(0.25)} strokeWidth={1} />)}
        <rect x={560} y={770} width={800 * rp(t, reg, 1.1, LIN)} height={34} rx={6} fill={W(0.16)} />
        <Pill x={760} y={860} s="regular hours" size={32} />
        <g opacity={rp(t, flat - 0.1, 0.3)}><line x1={1360} x2={1360} y1={752} y2={822} stroke={POS} strokeWidth={4} strokeLinecap="round" />
          <Rings x={1360} y={787} t={t} at={flat} c={POS} R={120} n={2} /><Pill x={1360} y={860} s="flat at the close" bg={POS} size={32} /></g>
      </g>
    </Svg>
    <LogoAt slug="cme-group" t={t} at={0} x={960} y={170} h={78} />
    <Svg><Pill x={960} y={275} s="1-minute futures" size={36} o={rp(t, 0.3, 0.4)} /></Svg>
  </>;
};

// ── m7 · seven micro markets orbit a "7" core, each pill popping in as it is named.  b = [micro, nasdaq, s&p, dow, russell, crude, gold, euro]
const MK = D.markets;
export const Markets7: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const rot = t * 2.2;
  return <Svg>
    <ellipse cx={960} cy={460} rx={640} ry={300} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" opacity={rp(t, 0, 1.0)} />
    <TickRing x={960} y={460} r={170} t={t} n={70} major={10} c={W(0.5)} e={rp(t, 0, 0.8)} spin={6} />
    <circle cx={960} cy={460} r={150} fill="rgba(4,9,13,0.6)" />
    <g transform={`translate(960,470) scale(${t > 0 ? 0.9 + 0.1 * slam(t, 0) : 1}) translate(-960,-470)`}><Big x={960} y={520} s="7" size={180} /></g>
    <Lb x={960} y={575} s="micro contracts" size={30} c={W(0.75)} o={rp(t, b[0] - 0.1, 0.4)} />
    {MK.map((m, i) => { const at = b[i + 1]; const a = (-90 + (i / 7) * 360 + rot) * Math.PI / 180; const x = 960 + Math.cos(a) * 640, y = 460 + Math.sin(a) * 300;
      const e = pop(t, at - 0.05); const lit = t >= at - 0.05 && t < at + 1.0;
      return <g key={m} opacity={c01(e * 3)}>
        <Link t={t} a={[960 + Math.cos(a) * 190, 460 + Math.sin(a) * 190]} b={[x - Math.cos(a) * 90, y - Math.sin(a) * 40]} e={rp(t, at - 0.1, 0.35)} c={lit ? C.peach : W(0.45)} dots={2} />
        <g transform={`translate(${x},${y}) scale(${e > 0 ? lerp(0.6, 1, c01(e)) * (1 + 0.1 * (slam(t, at - 0.05) - 1)) : 0})`}><Pill x={0} y={0} s={m} size={34} bg={lit ? C.peach : "#fff"} /></g>
        {t >= at && <Rings x={x} y={y} t={t} at={at - 0.05} c={C.peach} R={110} n={2} />}
      </g>; })}
  </Svg>;
};

// ── s9 · nine textbook strategies type in as rows of a 9 × 7 lattice; each named one lights; "9" → "63" combinations slam.
//    b = [nine, text, not, orb, vwap, rsi, boll, ict, n63]
const ST = D.strategies; const COLS = ["Nasdaq", "S&P", "Dow", "Russell", "Oil", "Gold", "Euro"];
export const Strats9: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nine, text, not, orb, vwap, rsi, boll, ict, n63] = b;
  const hl: Record<number, number> = { 0: orb, 1: vwap, 2: vwap, 4: rsi, 6: boll, 7: ict };
  const fill = rp(t, n63 - 0.55, 0.55, LIN); const is63 = t >= n63;
  return <Svg>
    {COLS.map((cName, j) => <Lb key={cName} x={760 + j * 120} y={196} s={cName} size={28} c={W(0.6)} o={rp(t, 0.1 + j * 0.06, 0.3)} />)}
    {ST.map((s, i) => { const y = 252 + i * 62; const at = nine - 0.4 + i * 0.12; const h = hl[i]; const lit = h !== undefined && t >= h - 0.05; const now = h !== undefined && t >= h - 0.05 && t < h + 1.1;
      return <g key={s}>
        <Lb x={650} y={y + 10} s={typed(s, t, at, 45)} size={30} a="end" c={now ? C.peach : lit ? "#fff" : W(0.7)} w={now ? 500 : 400} />
        {COLS.map((_, j) => { const idx = i * 7 + j; const on = fill * 63 > idx || is63; const x = 760 + j * 120;
          return <g key={j} opacity={rp(t, at + 0.2, 0.3)}>
            <circle cx={x} cy={y} r={on ? 11 : 9} fill={on ? (now ? C.peach : "#fff") : "none"} stroke={now ? C.peach : W(0.7)} strokeWidth={1.6} strokeDasharray={on ? undefined : "3 4"} opacity={on ? 0.9 : 1} />
            {now && <circle cx={x} cy={y} r={18 + 4 * Math.sin(t * 6 + j)} fill="none" stroke={C.peach} strokeOpacity={0.45} strokeWidth={1.4} />}
          </g>; })}
      </g>; })}
    <g opacity={rp(t, nine - 0.1, 0.3) * (1 - rp(t, n63 - 0.1, 0.15))}><Big x={1700} y={500} s="9" size={170} /><Lb x={1700} y={560} s="strategies" size={30} c={W(0.75)} /><Lb x={1700} y={610} s={`× ${MK.length} markets`} size={30} c={W(0.55)} /></g>
    {is63 && <g transform={`translate(1700,460) scale(${slam(t, n63) * 0.85 + 0.15}) translate(-1700,-460)`}><Big x={1700} y={510} s={`${D.combos}`} size={180} c={C.peach} /><Lb x={1700} y={570} s="combinations" size={32} c={W(0.85)} /></g>}
    {is63 && <Rings x={1700} y={460} t={t} at={n63} c={C.peach} R={190} n={3} />}
    <Pill x={860} y={110} s="textbook settings" size={34} o={rp(t, text - 0.1, 0.3)} />
    <g opacity={rp(t, not - 0.1, 0.3)}><Pill x={1180} y={110} s="best-fit" size={34} bg={W(0.8)} /><line x1={1100} x2={lerp(1100, 1262, rp(t, not + 0.3, 0.3))} y1={110} y2={110} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>
  </Svg>;
};

// ── flip · the coin: a random time between 9:30 and 2 (clock window), a random direction, held 1 hour.  b = [coin, random, nine, two, direction, held, hour]
const CX = 1300, CY = 470, CR = 250; const ANG = (h: number) => -90 + h * 30; const ENTRY = ANG(10 + 2 / 3);
export const CoinClock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [coin, rnd, nine, two, dir, held, hour] = b; const win = rp(t, rnd - 0.1, 0.9, EIO); const a0 = ANG(9.5), a1 = ANG(14);
  const settle = held - 0.2; const R0 = rng(Math.floor(t * 8) + 3); const hand = t < settle ? lerp(a0, a1, R0()) : ENTRY; const handOn = rp(t, rnd + 0.3, 0.3);
  const hx = CX + Math.cos(hand * Math.PI / 180) * 200, hy = CY + Math.sin(hand * Math.PI / 180) * 200;
  const dirOn = rp(t, dir - 0.15, 0.3); const flick = t < dir + 0.5 ? Math.floor(t * 9) % 2 === 0 : true;
  const hold = rp(t, held - 0.1, 0.8, EIO); const P = (a: number, r: number) => [CX + Math.cos(a * Math.PI / 180) * r, CY + Math.sin(a * Math.PI / 180) * r] as const;
  return <Svg>
    <Coin x={470} y={470} t={t} r={120} spin={1.8} c={GOLD} e={rp(t, 0, 0.4)} />
    <Rings x={470} y={470} t={t} at={coin - 0.1} c={GOLD} R={260} n={3} />
    <g opacity={dirOn}>
      <path d="M470,250 L470,168 M440,198 L470,168 L500,198" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={flick ? 1 : 0.2} />
      <path d="M470,690 L470,772 M440,742 L470,772 L500,742" fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={flick ? 0.2 : 1} />
      <Pill x={250} y={170} s="random direction" size={30} />
    </g>
    <TickRing x={CX} y={CY} r={CR} t={t} n={60} major={5} c={W(0.5)} spin={0} e={rp(t, 0, 0.8)} />
    {[12, 3, 6, 9].map((h) => { const [x, y] = P(ANG(h), CR - 46); return <Lb key={h} x={x} y={y + 10} s={`${h}`} size={28} c={W(0.45)} />; })}
    {win > 0 && <Glow d={arcD(CX, CY, CR + 34, a0, lerp(a0, a1, win))} c={POS} sw={3} />}
    {(() => { const [x, y] = P(a0, CR + 96); return <Big x={x} y={y + 16} s="9:30" size={48} c={POS} o={rp(t, nine - 0.1, 0.3)} />; })()}
    {(() => { const [x, y] = P(a1, CR + 90); return <Big x={x + 20} y={y + 10} s="2 pm" size={48} c={POS} o={rp(t, two - 0.1, 0.3)} />; })()}
    {hold > 0 && <><path d={arcD(CX, CY, CR - 16, ENTRY, ENTRY + 30 * hold)} fill="none" stroke={GOLD} strokeWidth={14} strokeOpacity={0.85} strokeLinecap="round" />
      {(() => { const [x, y] = P(ENTRY + 15, CR - 100); return <Pill x={x + 20} y={y + 10} s="1 hour" bg={GOLD} size={34} o={rp(t, hour - 0.2, 0.3)} />; })()}</>}
    <g opacity={handOn}><line x1={CX} y1={CY} x2={hx} y2={hy} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /><circle cx={CX} cy={CY} r={12} fill={C.peach} /><circle cx={hx} cy={hy} r={9} fill={C.peach} /></g>
    <Link t={t} a={[600, 470]} b={[CX - 30, CY]} e={rp(t, rnd, 0.5)} c={GOLD} curve={-60} />
    <Pill x={CX} y={110} s="random time" size={34} o={rp(t, rnd - 0.1, 0.3)} />
  </Svg>;
};

// ── cost · Topstep commission: the coin flips into "$1.22" per micro round trip; a price ladder shows 1 tick of slippage in and 1 out; per-trade totals.
//    b = [topstep, c122, round, tick, in, out]
export const Costs04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ts, c122, round, tick, tin, tout] = b; const coinO = 1 - rp(t, c122 - 0.2, 0.3); const num = t >= c122 - 0.05;
  const RY = (k: number) => 250 + k * 42; const slipIn = rp(t, tin - 0.5, 0.4, EIO), slipOut = rp(t, tout - 0.4, 0.4, EIO); const lad = rp(t, tick - 0.2, 0.6);
  return <Svg>
    <g opacity={lad}>
      {Array.from({ length: 13 }, (_, k) => <line key={k} x1={230} x2={790} y1={RY(k)} y2={RY(k)} stroke={W(k === 6 ? 0.55 : 0.3)} strokeWidth={1.2} />)}
      <Lb x={210} y={RY(0) + 8} s="ticks" size={28} c={W(0.5)} a="end" />
      <circle cx={360} cy={lerp(RY(8), RY(7), slipIn)} r={12} fill={NEG} /><circle cx={360} cy={RY(8)} r={12} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="3 4" />
      <path d={`M290,${RY(8)} H340`} stroke={W(0.7)} strokeWidth={2.5} strokeLinecap="round" />
      <Pill x={360} y={RY(10) + 20} s="1 tick in" bg={NEG} size={32} o={rp(t, tin - 0.6, 0.3)} />
      <circle cx={660} cy={lerp(RY(3), RY(4), slipOut)} r={12} fill={NEG} opacity={rp(t, tout - 0.6, 0.2)} /><circle cx={660} cy={RY(3)} r={12} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="3 4" opacity={rp(t, tout - 0.6, 0.2)} />
      <Pill x={660} y={RY(1) - 20} s="1 tick out" bg={NEG} size={32} o={rp(t, tout - 0.5, 0.3)} />
    </g>
    <g opacity={coinO}><Coin x={1260} y={440} t={t} r={110} spin={2} c={GOLD} /><Rings x={1260} y={440} t={t} at={0} c={GOLD} R={240} n={2} /></g>
    {num && <g transform={`translate(1260,${lerp(380, 440, rp(t, c122 - 0.05, 0.4))}) scale(${0.9 + 0.1 * slam(t, c122 - 0.05)}) translate(-1260,-440)`}><Big x={1260} y={490} s={`$${D.commission.toFixed(2)}`} size={160} c={NEG} /></g>}
    <Lb x={1260} y={565} s="per micro round trip" size={32} c={W(0.8)} o={rp(t, round - 0.4, 0.4)} />
    <Pill x={1260} y={210} s="Topstep commission" size={36} o={rp(t, ts - 0.1, 0.3)} />
    <Link t={t} a={[800, RY(6)]} b={[1080, 700]} e={rp(t, tick + 0.6, 0.5)} c={NEG} curve={-40} dots={3} />
    <g opacity={rp(t, tick + 0.9, 0.4) * 0.85}>
      <Lb x={1100} y={712} s={`$${D.perTradeNq.toFixed(2)} / trade`} size={44} c="#fff" a="start" /><Lb x={1430} y={712} s="micro Nasdaq" size={28} c={W(0.6)} a="start" />
      <Lb x={1100} y={782} s={`$${D.perTradeEs.toFixed(2)} / trade`} size={44} c="#fff" a="start" /><Lb x={1430} y={782} s="micro S&P" size={28} c={W(0.6)} a="start" />
    </g>
  </Svg>;
};

// ── hist · seven years is one history (82 month blocks); with prop rules the ORDER decides: blocks swap and the account path changes.  b = [one, order, days]
const SWAPS = [[3, 40], [11, 66], [19, 52], [28, 75], [35, 7], [47, 60]] as const;
export const History04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, order, days] = b; const sw = rp(t, order + 0.2, 1.0, EIO); const ePath = rp(t, 0, 1.8, LIN);
  const pos = (i: number) => { const s = SWAPS.find((p) => p[0] === i || p[1] === i); if (!s) return [BX0 + i * BW, 0] as const; const j = s[0] === i ? s[1] : s[0];
    const x = lerp(BX0 + i * BW, BX0 + j * BW, sw); return [x, -Math.sin(Math.PI * sw) * (s[0] === i ? 90 : -90)] as const; };
  return <Svg>
    <PropPath t={t} e={ePath} x={960} y={400} w={1520} h={320} vol={1.1} seed={14} o={1 - sw} />
    {sw > 0 && <PropPath t={t} e={1} x={960} y={400} w={1520} h={320} vol={1.1} seed={23} o={sw} walls={0} c={C.peach} />}
    {Array.from({ length: NM }, (_, i) => { const [x, dy] = pos(i); const moved = SWAPS.some((p) => p[0] === i || p[1] === i);
      return <rect key={i} x={x + 1} y={650 + dy} width={BW - 2} height={46} rx={2} fill={moved && t >= order ? C.peach : "#fff"} opacity={(moved && t >= order ? 0.9 : SH[i]) * rp(t, i * 0.012, 0.3)} />; })}
    {Array.from({ length: 7 }, (_, i) => <Lb key={i} x={BX0 + (i * 12 + 0.5) * BW} y={740} s={`${2020 + i}`} size={28} c={W(0.55)} />)}
    <Pill x={800} y={150} s={`${D.years} years`} size={40} />
    <Pill x={1100} y={150} s="1 history" size={40} o={rp(t, one - 0.1, 0.3)} />
    <Pill x={960} y={830} s="order decides" bg={C.peach} size={36} o={rp(t, days - 0.3, 0.3)} />
  </Svg>;
};

// ── shuffle · cut into one-month blocks; shuffled into 1,000 different 14-year lives (rows of 168 blocks). ROLL 0 → 1,000 on k1000.
//    b = [cut, onemonth, k1000, fourteen, lives]
const LIFE = Array.from({ length: 9 }, (_, r) => { const R = rng(100 + r * 13); return Array.from({ length: 168 }, () => SH[Math.floor(R() * NM)]); });
export const Shuffle04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cut, om, k1, fourteen, lives] = b; const cutE = rp(t, cut, 0.8, LIN); const v = count(t, k1, 1.4, D.lives); const landed = t >= k1 + 1.4;
  return <Svg>
    {Array.from({ length: NM }, (_, i) => { const gap = cutE * NM > i ? 3 : 0; return <rect key={i} x={BX0 + i * BW + gap / 2} y={170} width={BW - gap} height={40} rx={2} fill="#fff" opacity={SH[i] * (1 - 0.5 * rp(t, k1, 0.6))} />; })}
    {Array.from({ length: NM + 1 }, (_, i) => cutE * NM >= i ? <line key={i} x1={BX0 + i * BW} x2={BX0 + i * BW} y1={158} y2={222} stroke={C.peach} strokeWidth={1.4} opacity={0.8 * (1 - rp(t, cut + 1.2, 0.6))} /> : null)}
    <Pill x={960} y={110} s="1-month blocks" size={36} o={rp(t, om - 0.1, 0.3)} />
    {LIFE.map((_, r) => <rect key={r} x={200} y={290 + r * 56} width={1042} height={38} rx={4} fill="none" stroke={W(0.3)} strokeDasharray="4 6" opacity={rp(t, 0.2 + r * 0.05, 0.4) * (1 - rp(t, k1, 0.5))} />)}
    <Big x={1570} y={540} s="?" size={150} c={W(0.35)} o={rp(t, 0.4, 0.4) * (1 - rp(t, k1 - 0.2, 0.2))} />
    {LIFE.map((row, r) => { const e = rp(t, k1 - 0.3 + r * 0.12, 0.45); const y = 290 + r * 56;
      return <g key={r} opacity={e * (1 - r * 0.06)} transform={`translate(0,${(1 - e) * -110})`}>
        {row.map((s, i) => <rect key={i} x={200 + i * 6.2} y={y} width={5.2} height={38} fill="#fff" opacity={s} />)}
      </g>; })}
    <Lb x={720} y={820} s="…" size={44} c={W(0.6)} o={rp(t, k1 + 1.2, 0.4)} />
    <g opacity={rp(t, fourteen - 0.15, 0.3)}><path d="M200,272 V262 H1241 V272" fill="none" stroke={GOLD} strokeWidth={2} /><Pill x={720} y={256} s={`${D.lifeYears} years`} bg={GOLD} size={30} /></g>
    <g transform={`translate(1570,520) scale(${landed ? 0.9 + 0.1 * slam(t, k1 + 1.4) : 1}) translate(-1570,-520)`}><Big x={1570} y={540} s={fmt(v)} size={150} o={rp(t, k1 - 0.1, 0.2)} /></g>
    <Lb x={1570} y={610} s="lives" size={40} c={W(0.85)} o={rp(t, lives - 0.2, 0.3)} />
    {landed && <Rings x={1570} y={500} t={t} at={k1 + 1.4} c="#fff" R={260} n={2} />}
  </Svg>;
};

// ── fair / s900 / twobad · every setup takes the same risk: one $900 daily swing; two bad days → the −$2,000 limit → out (glass crack).
//    b = [same, s900, nine, twobad, days, out]
const CRACK = (() => { const R = rng(9); return Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * Math.PI * 2 + R() * 0.4; let x = 0, y = 0; const pts: [number, number][] = [[0, 0]];
  for (let j = 0; j < 4; j++) { const L = 22 + R() * 30; x += Math.cos(a + (R() - 0.5) * 0.7) * L; y += Math.sin(a + (R() - 0.5) * 0.7) * L * 0.6; pts.push([x, y]); } return pts; }); })();
export const Risk900: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [same, s9, nine, tb, days, out] = b; const amp = 14 * Math.sin(t * 3); const bad = rp(t, tb, 0.3);
  const st1 = rp(t, tb, 0.35, EIO), st2 = rp(t, days - 0.1, 0.35, EIO); const yS = 600 - 0; const yWall = 800;
  const sx = shake(t, tb, 10) + shake(t, days - 0.1, 14);
  const y1 = lerp(yS, 690, st1), y2 = lerp(690, yWall, st2);
  return <Svg>
    <g opacity={lerp(1, 0.35, bad)}>
      {Array.from({ length: 63 }, (_, i) => { const x = 200 + (i % 9) * 56, y = 240 + Math.floor(i / 9) * 40; return <g key={i} opacity={rp(t, i * 0.008, 0.3)}>
        <line x1={x} x2={x} y1={y - 12 - amp * 0.6} y2={y + 12 + amp * 0.6} stroke={W(0.35)} strokeWidth={1.4} /><circle cx={x} cy={y} r={6} fill="#fff" /></g>; })}
      <Coin x={760} y={360} t={t} r={44} c={GOLD} />
      <Pill x={480} y={170} s="same risk" size={36} o={rp(t, same - 0.1, 0.3)} />
      <Link t={t} a={[820, 360]} b={[1150, 380]} e={rp(t, s9, 0.5)} c={W(0.6)} />
    </g>
    <g opacity={rp(t, s9 - 0.05, 0.25)}>
      {/* the swing band: slams in on the cue */}
      <g transform={`translate(1420,380) scale(1,${t >= s9 ? 0.8 + 0.2 * slam(t, s9) : 1})`}>
        <path d={`M-260,${-70 - amp} H260 M-260,${70 + amp} H260`} stroke={C.peach} strokeWidth={2} strokeDasharray="6 6" />
        <path d={`M-280,${-70 - amp} V${70 + amp}`} stroke={C.peach} strokeWidth={3} />
      </g>
      <Big x={1420} y={430} s={`$${D.swing}`} size={180} o={rp(t, nine - 0.1, 0.25)} />
      <Lb x={1420} y={520} s="daily swing" size={34} c={W(0.8)} o={rp(t, s9 + 0.3, 0.4)} />
    </g>
    <g transform={`translate(${sx},0)`} opacity={rp(t, tb - 0.15, 0.2)}>
      <line x1={250} x2={1100} y1={yS} y2={yS} stroke={W(0.25)} strokeDasharray="2 8" />
      <path d={`M250,${yWall} H1100`} stroke={NEG} strokeWidth={2.6 + 3 * rp(t, days, 0.3) * (1 - rp(t, days + 0.5, 0.6))} strokeDasharray="10 8" fill="none" />
      <Lb x={1120} y={yWall + 10} s={money(-SRC.topstep.lossLimit)} size={36} c={NEG} a="start" />
      <path d={`M250,${yS} H480 V${y1} H${lerp(480, 720, c01((t - tb - 0.35) / 0.4))}${st2 > 0 ? ` V${y2}` : ""}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      {CRACK.map((p, k) => <path key={k} d={path(p.map(([x, y]) => [480 + x * rp(t, tb, 0.25), 690 + y * rp(t, tb, 0.25)] as const))} fill="none" stroke="#fff" strokeOpacity={0.75 * (1 - 0.5 * rp(t, tb + 0.8, 0.6))} strokeWidth={1.4} />)}
      {t >= days - 0.1 && <><circle cx={720} cy={yWall} r={10} fill={NEG} /><Rings x={720} y={yWall} t={t} at={days - 0.1} c={NEG} R={200} n={3} />
        {CRACK.map((p, k) => <path key={k} d={path(p.map(([x, y]) => [720 + x * 1.3, yWall + y] as const))} fill="none" stroke={NEG} strokeOpacity={0.8} strokeWidth={1.6} />)}</>}
      <Pill x={480} y={yS - 50} s="2 bad days" size={32} o={rp(t, tb + 0.1, 0.3)} />
      <g transform={`translate(860,${yWall - 60}) scale(${t >= out - 0.1 ? 0.85 + 0.15 * slam(t, out - 0.1) : 1}) translate(-860,${-(yWall - 60)})`}><Pill x={860} y={yWall - 60} s="out" bg={NEG} size={40} o={rp(t, out - 0.1, 0.2)} /></g>
    </g>
  </Svg>;
};

// ── guess / p47 / p63 / k887 · one coin account → 47% of lives in profit; five coin accounts at once → 63% and a +$887 / yr median.
//    b = [one, p47, five, p63, k887, eight]
const FA = [560, 410] as const, FB = [1360, 410] as const; const FR = 200;
export const Guess04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, p47, five, p63, k887, eight] = b;
  const hb = (t < one ? 1 + 0.05 * Math.pow(Math.max(0, Math.sin(((t % 0.9) / 0.9) * Math.PI * 2)), 8) : 1);
  const drop = (at: number) => (t < at ? -70 : -70 * (1 - rp(t, at, 0.45)));
  const dimA = 1 - 0.5 * rp(t, five, 0.6);
  return <Svg>
    <QMark t={t} x={960} y={400} size={200} at={0} fs={false} />
    <g opacity={dimA}>
      <Coin x={FA[0]} y={130} t={t} r={44} c={GOLD} e={rp(t, one - 0.1, 0.4)} />
      <Link t={t} a={[FA[0], 180]} b={[FA[0], FA[1] - FR - 8]} e={rp(t, one, 0.4)} c={GOLD} dots={3} />
      <g transform={`translate(${FA[0]},${FA[1]}) scale(${hb}) translate(${-FA[0]},${-FA[1]})`}><DotField t={t} n={1000} win={SRC.coin.one / 100} x={FA[0]} y={FA[1]} r={FR} eCol={rp(t, p47, 0.5)} /></g>
      <g transform={`translate(0,${drop(p47)})`} opacity={rp(t, p47, 0.3)}><Big x={FA[0]} y={735} s={`${SRC.coin.one}%`} size={110} /></g>
      <Lb x={FA[0]} y={790} s="1 account" size={30} c={W(0.7)} o={rp(t, one, 0.4)} />
    </g>
    {Array.from({ length: 5 }, (_, i) => { const x = FB[0] - 200 + i * 100; const at = five + i * 0.1; return <g key={i}>
      <Coin x={x} y={130} t={t + i * 0.3} r={40} c={GOLD} e={rp(t, at - 0.1, 0.4)} />
      <Link t={t} a={[x, 175]} b={[FB[0] + (x - FB[0]) * 0.3, FB[1] - FR - 8]} e={rp(t, at, 0.4)} c={GOLD} dots={2} /></g>; })}
    <g transform={`translate(${FB[0]},${FB[1]}) scale(${hb}) translate(${-FB[0]},${-FB[1]})`}><DotField t={t} n={1000} win={SRC.coin.five / 100} x={FB[0]} y={FB[1]} r={FR} eCol={rp(t, p63, 0.8)} seed={8} /></g>
    {t >= p63 && <Rings x={FB[0]} y={FB[1]} t={t} at={p63} c={POS} R={320} n={3} />}
    <g transform={`translate(${FB[0]},700) scale(${t >= p63 ? 0.9 + 0.1 * slam(t, p63) : 1}) translate(${-FB[0]},-700)`}><Big x={FB[0]} y={735} s={`${SRC.coin.five}%`} size={130} c={POS} o={rp(t, p63, 0.2)} /></g>
    <Lb x={FB[0]} y={790} s="5 accounts" size={30} c={W(0.7)} o={rp(t, five, 0.4)} />
    {t >= k887 && <Rings x={FB[0]} y={FB[1]} t={t} at={k887} c={GOLD} R={260} n={2} />}
    <Lb x={1700} y={330} s="median" size={30} c={W(0.75)} o={rp(t, k887, 0.3)} />
    <g transform={`translate(1700,390) scale(${t >= eight - 0.1 ? 0.9 + 0.1 * slam(t, eight - 0.1) : 1}) translate(-1700,-390)`}><Pill x={1700} y={390} s={`${money(SRC.coin.fiveMedian, "+")} / yr`} bg={POS} size={36} o={rp(t, eight - 0.1, 0.2)} /></g>
    <Lb x={960} y={860} s="lives in profit" size={30} c={W(0.6)} o={rp(t, p47 + 0.4, 0.4)} />
  </Svg>;
};

// ── works / market / seeds / nq / sp / eu · it depends on the market: 60 fresh coin flips per market; share that made money in a typical life.
//    b = [works, market, seeds, nq, n87, sp, n45, eu, zero]
const BY = SRC.coin.byMarket as Record<string, number>; const BX = (j: number) => 330 + j * 210; const BASE = 760, BH = 460;
export const Markets04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [works, market, seeds, nq, n87, sp, n45, eu, zero] = b; const head = 1 - rp(t, seeds - 0.2, 0.4); const scan = rp(t, seeds, 2.4, LIN);
  const when: Record<string, [number, number, boolean]> = { Nasdaq: [nq, n87, true], "S&P 500": [sp, n45, true], Euro: [eu, zero, true] };
  const dimAt = nq + 1.6;
  return <>
    <Svg>
      <g opacity={head}><Big x={900} y={230} s={`${SRC.coin.five}%`} size={110} c={POS} /><QMark t={t} x={1110} y={190} size={120} at={works - 0.2} fs={false} /></g>
      <Pill x={960} y={140} s={`${SRC.coin.seeds} coin flips / market`} size={36} o={rp(t, seeds + 0.4, 0.3)} />
      <line x1={220} x2={1700} y1={BASE} y2={BASE} stroke={W(0.45)} strokeWidth={1.4} opacity={rp(t, market - 0.1, 0.4)} />
      {MK.map((m, j) => { const x = BX(j); const v = BY[m]; const sp0 = when[m]; const spoken = !!sp0; const at = spoken ? sp0[0] : dimAt + j * 0.12;
        const g = rp(t, at, 0.7, EIO); const h = (v / 100) * BH * g; const err = m === "Euro" && t >= eu && t < eu + 0.6 ? Math.floor((t - eu) * 10) % 2 === 0 : false;
        const hot = spoken && t >= at; const col = m === "Euro" ? NEG : hot ? (m === "Nasdaq" ? POS : "#fff") : W(0.45);
        return <g key={m} opacity={rp(t, market + j * 0.08, 0.3)}>
          <rect x={x - 55} y={BASE - BH} width={110} height={BH} rx={8} fill="none" stroke={err ? NEG : W(0.45)} strokeWidth={err ? 3 : 1.6} strokeDasharray="5 7" />
          {h > 0 && <rect x={x - 55} y={BASE - h} width={110} height={h} rx={8} fill={col} opacity={spoken ? 0.9 : 0.4} />}
          <Lb x={x} y={BASE + 46} s={m} size={30} c={hot ? "#fff" : W(0.6)} />
          {spoken ? <Big x={x} y={BASE - h - 22} s={`${v}%`} size={m === "Euro" ? 72 : 64} c={m === "Euro" ? NEG : m === "Nasdaq" ? POS : "#fff"} o={rp(t, sp0[1] - 0.1, 0.25)} />
            : <Lb x={x} y={BASE - h - 18} s={`${v}%`} size={32} c={W(0.55)} o={rp(t, at + 0.5, 0.3)} />}
          {m === "Euro" && t >= zero && <Rings x={x} y={BASE - 20} t={t} at={zero - 0.1} c={NEG} R={160} n={2} />}
          {m === "Nasdaq" && t >= nq && <Rings x={x} y={BASE - h} t={t} at={nq} c={POS} R={160} n={2} />}
          <Coin x={x} y={300} t={t + j * 0.37} r={26} c={GOLD} o={rp(t, seeds + j * 0.08, 0.3) * (1 - rp(t, nq - 0.3, 0.4))} />
        </g>; })}
      {scan > 0 && scan < 1 && <line x1={lerp(220, 1700, scan)} x2={lerp(220, 1700, scan)} y1={260} y2={BASE} stroke={C.peach} strokeWidth={2} opacity={0.75} />}
      <Lb x={960} y={872} s="coins that made money" size={28} c={W(0.55)} o={rp(t, nq + 0.5, 0.4)} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={nq} x={BX(0) + 30} y={230} h={46} />
  </>;
};

// ── why / nqmove / eumove · cost versus movement: the 1-hour move as a ring, the cost as a coral wedge — a sliver on micro Nasdaq, almost all of it on the euro.
//    b = [cost, movement, nqmove, costs, eumove, eats, whole]
export const CostMove04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cost, move, nqm, costs, eum, eats, whole] = b; const L = [580, 460] as const, Rr = [1340, 460] as const; const r = 200;
  const mL = rp(t, nqm, 1.3, EIO), cL = rp(t, costs - 0.3, 0.5); const mR = rp(t, eum, 1.0, EIO), cR = rp(t, eats - 0.2, 1.0, EIO);
  const ring = (c: readonly [number, number], m: number, cf: number, frac: number, focus: number) => <g opacity={lerp(0.45, 1, focus)}>
    <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 8" />
    {m > 0 && <path d={wedge(c[0], c[1], r, -90, -90 + 360 * m)} fill={POS} fillOpacity={0.22} stroke={POS} strokeWidth={2} />}
    {cf > 0 && <path d={wedge(c[0], c[1], r + 8, -90, -90 + 360 * frac * cf)} fill={NEG} fillOpacity={0.75} stroke={NEG} strokeWidth={2} />}
    <TickRing x={c[0]} y={c[1]} r={r + 26} t={t} n={60} major={5} c={W(0.35)} spin={3} />
  </g>;
  const fL = t < eum ? 1 : 0.6, fR = t < eum ? 0.5 : 1;
  return <Svg>
    {ring(L, mL, cL, 0.06, t < nqm ? 0.6 : fL)}
    {ring(Rr, mR, cR, 0.9, t < eum ? 0.6 : fR)}
    <Pill x={L[0]} y={760} s="micro Nasdaq" size={36} bg={t >= nqm && t < eum ? POS : "#fff"} />
    <Pill x={Rr[0]} y={760} s="Euro" size={36} bg={t >= eum ? NEG : "#fff"} />
    <g opacity={rp(t, costs - 0.2, 0.3) * fL}><Link t={t} a={[L[0] + 40, L[1] - r + 10]} b={[L[0] + 240, 190]} e={rp(t, costs - 0.2, 0.4)} c={NEG} dots={2} />
      <Big x={L[0] + 250} y={200} s={`$${D.perTradeNq.toFixed(2)}`} size={64} c={NEG} a="start" /><Lb x={L[0] + 254} y={240} s="per trade" size={28} c={W(0.65)} a="start" /></g>
    <Lb x={960} y={450} s="1-hour" size={30} c={W(0.7)} o={rp(t, move - 0.2, 0.4)} /><Lb x={960} y={488} s="move" size={30} c={POS} o={rp(t, move - 0.2, 0.4)} />
    <Pill x={760} y={110} s="cost" bg={NEG} size={36} o={rp(t, cost - 0.1, 0.3)} />
    <Lb x={960} y={122} s="vs" size={32} c={W(0.7)} o={rp(t, cost + 0.3, 0.3)} />
    <Pill x={1160} y={110} s="movement" bg={POS} size={36} o={rp(t, move - 0.1, 0.3)} />
    {t >= whole && <Rings x={Rr[0]} y={Rr[1]} t={t} at={whole - 0.1} c={NEG} R={320} n={2} />}
  </Svg>;
};

// ── tip / hook · tipping more than the bill (coral tip stack taller than the receipt); the cost grows into the next victim: "?".  b = [more, bill, hook, victim]
export const Tip04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [more, bill, hook, victim] = b; const dim = rp(t, hook, 0.6); const land = 0.45; const cy = t < land ? lerp(80, 300, Math.pow(c01(t / land), 2)) : 300;
  return <Svg>
    <g opacity={lerp(1, 0.3, dim)} transform={`translate(${-dim * 160},0)`}>
      <path d="M430,330 H690 V700 L664,684 L638,700 L612,684 L586,700 L560,684 L534,700 L508,684 L482,700 L456,684 L430,700 Z" fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2} />
      {[390, 440, 490, 540, 590].map((y, i) => <line key={y} x1={460} x2={i === 4 ? 600 : 660} y1={y} y2={y} stroke={W(0.35)} strokeWidth={2} />)}
      <Pill x={560} y={780} s="bill" size={36} o={rp(t, bill - 0.1, 0.3)} />
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={1000} cy={700 - i * 46} rx={110} ry={26} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={2.2} opacity={rp(t, i * 0.05, 0.3)} />)}
      <g opacity={1}><Coin x={1000} y={cy} t={t < land ? t * 3 : land * 3} r={56} c={NEG} /></g>
      {t >= land && <Rings x={1000} y={300} t={t} at={land} c={NEG} R={200} n={2} />}
      <Pill x={1000} y={780} s="tip" bg={NEG} size={36} />
      <Big x={800} y={560} s=">" size={120} c={NEG} o={rp(t, more - 0.1, 0.3)} />
    </g>
    <g opacity={dim}>
      <circle cx={1380} cy={460} r={lerp(80, 220, rp(t, hook, 1.2, EIO))} fill={NEG} fillOpacity={0.12} stroke={NEG} strokeWidth={2.4} />
      <TickRing x={1380} y={460} r={lerp(100, 250, rp(t, hook, 1.2, EIO))} t={t} n={60} major={5} c={NEG} spin={10} />
      <Pill x={1380} y={760} s="cost" bg={NEG} size={36} />
    </g>
    <QMark t={t} x={1380} y={430} size={240} at={victim - 0.1} fs={false} color="#fff" />
  </Svg>;
};
