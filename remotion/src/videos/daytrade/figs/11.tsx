// DAYTRADE v1 · 11_finale — native figures (filter-free). Printed numbers (all SRC or spoken): 52% wrong / 48% (SRC.autopsy), "1 in 3" (SRC.autopsy.trendShare),
// 89% from buys (SRC.side.fromBuys), 10:00 / 9:30 / 4:00 (SRC.orb), +$34,240 · April 9, 2025 (SRC.orb.apr9), $34,675 → $39,415 (SRC.v2 unseen),
// −$93,465 → −$38,260 (SRC.v2 drawdown, bars TO SCALE). The rectangle is the OrbBox glyph (never price data); the arrows / slip / seal are glyphs.
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, EZ, EIO, POS, NEG, GOLD, LILAC, C, display, count, Link, Pulse, Strike, Arena9, OrbBox, MoneyCount, money, pc } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC, PROMISES } from "../data";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, Plug } from "../../exits1/figs/01";
import { PPill } from "../../knew/figs/08";

const NAMES = SRC.grave.names;
const chk = (x: number, y: number, e: number, r = 26) => e <= 0 ? null : <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={POS} />
  <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** q · "How does a rectangle out-earn eight famous strategies?" — the arena: 8 crossed (coral, dim), the ORB ring lights mint on "rectangle", "8" pill on "eight";
 *  the riser (2 s) ends on `ans` (b[3]): the arena tightens and a white ring converges on the centre "?".  b = [rectangle, eight, strategies, ans] */
export const Q11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const tight = rp(t, b[3] - 2, 2, EIO); const k = 1 - 0.12 * tight;
  return <Svg>
    <g transform={`translate(960,470) scale(${k}) translate(-960,-470)`}>
      <Arena9 t={t} names={NAMES} x={960} y={470} R={300} r={52} on={NAMES.map((_, i) => i * 0.05)} dead={NAMES.map((_, i) => (i < 8 ? 0.2 + i * 0.06 : undefined))} win={8} winAt={b[0]} />
    </g>
    <QMark t={t} x={960} y={450} size={190} at={0.1} fs={false} />
    {tight > 0 && <circle cx={960} cy={470} r={lerp(560, 120, tight)} fill="none" stroke="#fff" strokeOpacity={0.15 + 0.5 * tight} strokeWidth={1.5 + 3 * tight} />}
    {tight > 0 && <circle cx={960} cy={470} r={lerp(700, 160, tight)} fill="none" stroke={C.peach} strokeOpacity={0.3 * tight} strokeWidth={1.2} strokeDasharray="4 10" />}
    <PPill x={960} y={880} s="8 famous strategies" t={t} at={b[1] - 0.1} bg={NEG} size={34} />
    {t >= b[1] && <Rings x={960} y={470} t={t} at={b[1]} c={NEG} R={380} n={2} />}
  </Svg>;
};

/** ans / ans2 · "It doesn't outsmart them. It waits." — big reveal on `ans` (ring + rays burst), "outsmart" struck white, "?" → "!" on ans2 with a clock ring sweeping.
 *  b = [outsmart, ans2] */
export const Ans11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const w = rp(t, b[1], 0.6, EZ); const sweep = c01((t - b[1]) / 1.2);
  return <Svg>
    <Rings x={960} y={430} t={t} at={0} c="#fff" R={520} n={4} /><Rays x={960} y={430} t={t} at={0} c="#fff" n={20} r0={180} r1={300} />
    <TickRing x={960} y={430} r={300} t={t} n={60} major={5} c={w > 0 ? POS : W(0.35)} spin={w > 0 ? 0 : 6} e={rp(t, 0, 0.6)} />
    {w > 0 && <path d={`M960,${430 - 280} A280,280 0 ${sweep > 0.5 ? 1 : 0} 1 ${960 + Math.sin(sweep * Math.PI * 2 - 1e-4) * 280},${430 - Math.cos(sweep * Math.PI * 2 - 1e-4) * 280}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={w} />}
    <QMark t={t} x={960} y={410} size={330} at={0} bang={b[1]} fs={false} />
    <g opacity={1 - rp(t, b[1] - 0.15, 0.3)}><PPill x={960} y={830} s="outsmart them" t={t} at={b[0] - 0.2} size={40} /><Strike x={960} y={830} w={330} t={t} at={b[0] + 0.45} c="#fff" /></g>
    <PPill x={960} y={830} s="it waits" t={t} at={b[1] + 0.1} bg={POS} size={48} />
    {t >= b[1] && <Rings x={960} y={430} t={t} at={b[1]} c={POS} R={420} n={3} />}
  </Svg>;
};

/** wrong / trend / trend2 / up · 100 cells (48 mint / 52 white-dim, exact) + "52% wrong"; three day rings, the third (trend day) lights on "one", "1 in 3" on "three";
 *  on "picks" two arrows leave it (a side), on "up" the up arrow grows mint + "89% from buys".  b = [wrong, trend, one, three, picks, up, upWord] */
export const Odds11: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const gx = 170, gy = 250, cs = 40; const g = rp(t, 0, 0.8); const v = Math.round(count(t, b[0] - 0.2, 0.5, SRC.autopsy.wrong));
  const rx = [900, 1160, 1420], ry = 470, rr = 88; const lit = rp(t, b[2] - 0.1, 0.4, EZ); const pk = rp(t, b[4] - 0.15, 0.5, EZ); const up = rp(t, b[5] - 0.1, 0.6, EZ);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const x = gx + (i % 10) * cs, y = gy + Math.floor(i / 10) * cs; const right = i < SRC.autopsy.right; const e = c01(g * 1.6 - i / 160);
      return <rect key={i} x={x + 3} y={y + 3} width={cs - 6} height={cs - 6} fill={right ? POS : "#fff"} fillOpacity={(right ? 0.55 : 0.12 + 0.04 * Math.sin(t * 2 + i)) * e} stroke={right ? POS : W(0.35)} strokeWidth={1} opacity={e} />; })}
    <Big x={370} y={770} s={pc(v)} size={110} o={rp(t, b[0] - 0.25, 0.25)} />
    <PPill x={370} y={850} s="wrong" t={t} at={b[0] - 0.05} size={36} />
    <Lb x={370} y={225} s={`${SRC.autopsy.right}% right`} size={30} c={POS} o={rp(t, 0.3)} />
    {t >= b[0] && <Rings x={370} y={450} t={t} at={b[0]} c="#fff" R={300} n={2} />}
    {/* three days, one trend day */}
    {rx.map((x, i) => { const e = rp(t, b[1] - 0.2 + i * 0.12, 0.4, EZ); const isT = i === 2; const on = isT ? lit : 0;
      return <g key={i} opacity={e * (isT ? 1 : 1 - 0.45 * lit)} transform={`translate(${x},${ry}) scale(${0.7 + 0.3 * e})`}>
        <circle r={rr} fill="rgba(4,9,13,0.55)" stroke={on > 0.5 ? POS : W(0.55)} strokeWidth={on > 0.5 ? 3.4 : 2} />
        <circle r={rr * 0.66} fill="none" stroke={on > 0.5 ? POS : W(0.35)} strokeDasharray="3 6" transform={`rotate(${t * (18 + i * 7)})`} />
        <text y={12} textAnchor="middle" fill={on > 0.5 ? POS : W(0.7)} fontFamily={display} fontSize={30}>{isT ? "trend" : "day"}</text>
      </g>; })}
    {lit > 0 && <Rings x={rx[2]} y={ry} t={t} at={b[2]} c={POS} R={260} n={2} />}
    <PPill x={1160} y={ry + 160} s={SRC.autopsy.trendShare} t={t} at={b[3] - 0.1} bg={POS} size={40} />
    {/* picks a side: up (mint) and down (white), then mostly up */}
    {pk > 0 && <g>
      <line x1={rx[2]} y1={ry - rr} x2={rx[2]} y2={lerp(ry - rr, 160 - 40 * up, pk)} stroke={POS} strokeWidth={4 + 4 * up} strokeLinecap="round" />
      <path d={`M${rx[2] - 22 - 10 * up},${lerp(ry - rr, 160 - 40 * up, pk) + 26} L${rx[2]},${lerp(ry - rr, 160 - 40 * up, pk)} L${rx[2] + 22 + 10 * up},${lerp(ry - rr, 160 - 40 * up, pk) + 26}`} fill="none" stroke={POS} strokeWidth={4 + 3 * up} strokeLinecap="round" strokeLinejoin="round" />
      <g opacity={1 - 0.65 * up}><line x1={rx[2]} y1={ry + rr} x2={rx[2]} y2={lerp(ry + rr, 640, pk)} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        <path d={`M${rx[2] - 18},${lerp(ry + rr, 640, pk) - 22} L${rx[2]},${lerp(ry + rr, 640, pk)} L${rx[2] + 18},${lerp(ry + rr, 640, pk) - 22}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g>
      <PPill x={rx[2] + 220} y={300} s="picks a side" t={t} at={b[4] - 0.1} size={32} o={1 - rp(t, b[5] - 0.2, 0.3)} /></g>}
    {t >= b[5] && <Rings x={rx[2]} y={140} t={t} at={b[5]} c={POS} R={220} n={2} />}
    <PPill x={1620} y={210} s={`${pc(SRC.side.fromBuys)} from buys`} t={t} at={b[6] - 0.15} bg={POS} size={36} />
  </Svg>;
};

/** call / call2 / call3 · the rectangle returns (drawn at 10:00); "prediction" (crystal ball) struck on "never"; on call3 the breakout fires and a
 *  permission slip (ticket glyph) pops with sparkles.  b = [ten, never, prediction, call3, permission] */
export const Call11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const ck = rp(t, b[0] - 0.2, 0.5, EZ); const hand = (h: number, m: number) => [(h % 12) / 12 * 360 + m / 2, m * 6];
  const [ha, ma] = hand(10, 0); const sl = rp(t, b[3] - 0.05, 0.5, EZ); const sx = 1080, sy = 200;
  return <Svg>
    <OrbBox t={t} x={260} y={330} w={1400} h={300} at={0} ext={0.9} brk={b[3]} dir="up" />
    {/* 10:00 clock */}
    <g opacity={ck} transform={`translate(314,170) scale(${0.7 + 0.3 * ck})`}>
      <TickRing x={0} y={0} r={66} t={0} n={12} major={3} c={W(0.7)} spin={0} />
      <line x1={0} y1={0} x2={Math.sin(ha * Math.PI / 180) * 34} y2={-Math.cos(ha * Math.PI / 180) * 34} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(ma * Math.PI / 180) * 52} y2={-Math.cos(ma * Math.PI / 180) * 52} stroke={POS} strokeWidth={3} strokeLinecap="round" />
    </g>
    <PPill x={520} y={170} s="10:00 a.m." t={t} at={b[0] - 0.1} size={36} />
    {t >= b[0] && <Rings x={314} y={170} t={t} at={b[0]} c="#fff" R={160} n={2} />}
    {/* prediction: crystal ball, struck */}
    <g opacity={rp(t, b[1] - 0.3, 0.4) * (1 - rp(t, b[3] - 0.3, 0.3))}>
      <circle cx={1560} cy={170} r={62} fill="rgba(4,9,13,0.5)" stroke={W(0.8)} strokeWidth={2.4} />
      <path d="M1515,240 h90 l-14,-22 h-62 z" fill="none" stroke={W(0.8)} strokeWidth={2.4} />
      {[0, 1, 2].map((k) => { const a = t * 1.6 + k * 2.1; return <circle key={k} cx={1560 + Math.cos(a) * 30} cy={170 + Math.sin(a) * 22} r={5} fill={W(0.6)} />; })}
      <Pill x={1560} y={300} s="prediction" size={32} />
      <Strike x={1560} y={300} w={240} t={t} at={b[2] - 0.2} c="#fff" />
      <Strike x={1560} y={170} w={150} t={t} at={b[2] - 0.1} c="#fff" />
    </g>
    {/* the permission slip */}
    {sl > 0 && <g transform={`translate(${sx},${sy}) rotate(${-6 + 6 * sl}) scale(${0.6 + 0.4 * sl + 0.08 * Math.sin(Math.PI * sl)})`} opacity={sl}>
      <rect x={-170} y={-70} width={340} height={140} rx={14} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={3} />
      <line x1={70} x2={70} y1={-62} y2={62} stroke={POS} strokeWidth={2} strokeDasharray="6 6" />
      <circle cx={70} cy={-70} r={12} fill="#04090D" /><circle cx={70} cy={70} r={12} fill="#04090D" />
      {chk(120, 0, sl, 26)}
      <line x1={-140} x2={30} y1={-24} y2={-24} stroke={W(0.6)} strokeWidth={6} strokeLinecap="round" /><line x1={-140} x2={0} y1={10} y2={10} stroke={W(0.4)} strokeWidth={6} strokeLinecap="round" /><line x1={-140} x2={-30} y1={40} y2={40} stroke={W(0.4)} strokeWidth={6} strokeLinecap="round" />
    </g>}
    {sl > 0 && Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + t * 0.8; const ph = c01((t - b[3]) / 1.1); const r = 190 + 90 * ph;
      return <path key={k} d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3 Z" fill={k % 2 ? POS : "#fff"} opacity={(1 - ph) * 0.9 + 0.1 * Math.sin(t * 6 + k)} transform={`translate(${sx + Math.cos(a) * r},${sy + Math.sin(a) * r * 0.55}) scale(${1.4 - ph * 0.6})`} />; })}
    {t >= b[3] && <Rings x={sx} y={sy} t={t} at={b[3]} c={POS} R={300} n={3} />}
    <Link x1={560} y1={300} x2={sx - 180} y2={sy + 20} t={t} at={b[3] + 0.1} d={0.4} c={POS} bend={0.1} />
    <PPill x={sx} y={sy + 120} s="permission slip" t={t} at={b[4] - 0.1} bg={POS} size={40} />
  </Svg>;
};

/** rule / stamp / stamp2 · the seal: rings draw on "rule", the riser (1 s) gathers the rays into the centre, the first line slams on `stamp` (seal_press),
 *  the second (mint) on `stamp2`.  b = [ruleWord, stamp, stamp2] */
export const Rule11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const g = rp(t, 0, 0.9, EIO); const ris = rp(t, b[1] - 1, 1, EIO); const s1 = rp(t, b[1], 0.35, EIO), s2 = rp(t, b[2], 0.35, EIO);
  const sk1 = t >= b[1] ? lerp(1.5, 1, s1) : 0, sk2 = t >= b[2] ? lerp(1.5, 1, s2) : 0; const R = 400;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth={3} pathLength={1} strokeDasharray={`${g} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={R - 26} fill="none" stroke={W(0.4)} strokeWidth={1.2} strokeDasharray="3 7" transform={`rotate(${t * (8 + 40 * ris)} ${cx} ${cy})`} />
    <TickRing x={cx} y={cy} r={R + 30} t={t} n={120} major={10} c={W(0.3)} spin={-4 - 30 * ris} e={g} />
    {ris > 0 && t < b[1] && Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const r0 = lerp(R + 260, R + 40, ris); return <line key={k} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + 60)} y2={cy + Math.sin(a) * (r0 + 60)} stroke="#fff" strokeOpacity={0.5 * ris} strokeWidth={2} />; })}
    <PPill x={cx} y={cy - 250} s="the rule" t={t} at={b[0] - 0.15} size={34} />
    {sk1 > 0 && <g transform={`translate(${cx},${cy - 20}) scale(${sk1})`} opacity={c01(s1 * 3)}><Big x={0} y={20} s="SMART IS OPTIONAL." size={84} c="#fff" /></g>}
    {sk2 > 0 && <g transform={`translate(${cx},${cy + 110}) scale(${sk2})`} opacity={c01(s2 * 3)}><Big x={0} y={20} s="SURVIVABLE ISN'T." size={84} c={POS} /></g>}
    {t >= b[1] && <Rings x={cx} y={cy} t={t} at={b[1]} c="#fff" R={560} n={3} />}
    {t >= b[2] && <Rings x={cx} y={cy + 110} t={t} at={b[2]} c={POS} R={520} n={3} />}
    {t >= b[2] && <Pulse x={cx} y={cy} t={t} at={b[2] + 0.4} c={POS} R={480} n={2} />}
  </Svg>;
};

/** prom · "You came for four things." — the four promises enter on "four". */
export const Prom11: React.FC<{ t: number; b: number }> = ({ t, b }) => <>
  <Promises4 t={t} on={[b - 0.3, b - 0.15, b, b + 0.15]} />
  <Svg><Pulse x={960} y={470} t={t} at={b} c={C.peach} R={700} n={2} /><PPill x={960} y={930 - 60} s="4 things" t={t} at={b} size={34} /></Svg></>;

/** Compact promise strip (top, y≈110): done chips checked, the current one lit, its check pops at t = 0 (blip_confirm). */
const Strip11: React.FC<{ t: number; cur: number }> = ({ t, cur }) => {
  const xs = [250, 700, 1150, 1600]; const labs = ["exact rules", money(SRC.orb.apr9, "") + " day", "two tweaks", "plug and play"];
  return <g>
    {PROMISES.map((_, i) => { const on = i === cur, done = i < cur; const x = xs[i], y = 110; const e = rp(t, i * 0.05, 0.3);
      return <g key={i} opacity={e * (on ? 1 : done ? 0.75 : 0.4)}>
        <circle cx={x - 120} cy={y} r={30} fill="rgba(4,9,13,0.6)" stroke={on ? C.peach : W(0.4)} strokeWidth={on ? 2.6 : 1.4} />
        <text x={x - 120} y={y + 11} textAnchor="middle" fill={on ? C.peach : W(0.75)} fontFamily={display} fontSize={30}>{i + 1}</text>
        <text x={x - 76} y={y + 11} fill={on ? "#fff" : W(0.75)} fontFamily={display} fontSize={30}>{labs[i]}</text>
        {done && chk(x - 120, y, 1, 22)}
        {on && chk(x - 120, y, rp(t, 0, 0.35, EZ), 24)}
        {on && <Rings x={x - 120} y={y} t={t} at={0} c={POS} R={160} n={2} />}
      </g>; })}
    <line x1={130} x2={lerp(130, 1790, rp(t, 0, 0.6))} y1={168} y2={168} stroke={W(0.18)} strokeWidth={1.2} />
  </g>;
};

/** p1 · the exact rules on the rectangle: box at ten, buy above (mint), sell below (white mirror arrow), stop on the other side, hold until four.
 *  b = [box, buy, sell, stop, hold] */
export const P1R11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const x = 260, y = 360, w = 1400, h = 300; const X = (k: number) => x + (k / 13) * w; const top = y + h * 0.32, bot = y + h * 0.68;
  const sd = rp(t, b[2] - 0.1, 0.6, EZ); const x0 = X(1.4), x1 = X(2.6), y1 = bot + h * 0.17;
  const pills = ["box at 10:00", "buy above", "sell below", "stop: other side", "hold until 4:00"]; const cur = b.reduce((a, v, i) => (t >= v - 0.1 ? i : a), -1);
  return <Svg>
    <Strip11 t={t} cur={0} />
    <OrbBox t={t} x={x} y={y} w={w} h={h} at={b[0] - 0.8} ext={b[1] - 0.4} brk={b[1]} stp={b[3]} hold={b[4]} dir="up" lab={true} />
    {sd > 0 && <g opacity={sd}><line x1={x0} y1={bot} x2={lerp(x0, x1, sd)} y2={lerp(bot, y1, sd)} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeDasharray="10 7" />
      <circle cx={lerp(x0, x1, sd)} cy={lerp(bot, y1, sd)} r={8} fill="#fff" /><Pill x={x1 + 80} y={y1 - 6} s="sell" size={30} /></g>}
    {t >= b[2] && <Rings x={x0} y={bot} t={t} at={b[2]} c="#fff" R={160} n={2} />}
    {t >= b[1] && <Rings x={x0} y={top} t={t} at={b[1]} c={POS} R={160} n={2} />}
    {t >= b[0] && <Rings x={(X(0) + X(1)) / 2} y={(top + bot) / 2} t={t} at={b[0]} c="#fff" R={200} n={2} />}
    {pills.map((s, i) => cur === i ? <PPill key={i} x={1250} y={860} s={s} t={t} at={b[i] - 0.1} bg={i === 1 ? POS : i === 3 ? NEG : undefined} size={40} /> : null)}
  </Svg>;
};

/** p2 · the $34,240 day: a thin-line calendar card "April 9, 2025" + MoneyCount rolling from the cue to +$34,240, "1 day · 1 contract".  b = [roll, april] */
export const P2D11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const d = 1.5; const land = t >= b[0] + d; const k = land ? 0.92 + 0.08 * slam(t, b[0] + d) : 1; const cal = rp(t, b[1] - 0.15, 0.5, EZ);
  return <Svg>
    <Strip11 t={t} cur={1} />
    <g opacity={cal} transform={`translate(430,500) scale(${0.8 + 0.2 * cal}) rotate(${-4 + 4 * cal})`}>
      <rect x={-170} y={-180} width={340} height={360} rx={22} fill="rgba(4,9,13,0.6)" stroke={W(0.75)} strokeWidth={2.4} />
      <rect x={-170} y={-180} width={340} height={80} rx={22} fill={W(0.1)} />
      {[-90, 90].map((xx) => <line key={xx} x1={xx} x2={xx} y1={-205} y2={-160} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
      <text y={-125} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={36}>April 2025</text>
      <text y={70} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={170} fontWeight={300}>9</text>
      <circle cy={10} r={118} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 8" transform={`rotate(${t * 20})`} />
    </g>
    <TickRing x={1180} y={470} r={300} t={t} n={100} major={10} c={W(0.2)} spin={-4} />
    <g transform={`translate(1180,500) scale(${k}) translate(-1180,-500)`}><MoneyCount t={t} x={1180} y={530} v={SRC.orb.apr9} at={b[0]} d={d} size={150} c={land ? POS : "#fff"} /></g>
    {land && <Rings x={1180} y={480} t={t} at={b[0] + d} c={POS} R={380} n={3} />}
    <Link x1={610} y1={500} x2={860} y2={490} t={t} at={b[1]} d={0.4} c={W(0.6)} />
    <PPill x={1180} y={690} s="1 day · 1 contract" t={t} at={b[0] + d + 0.1} size={36} />
  </Svg>;
};

/** p3 · the two tweaks: two LILAC toggles switch on ("buys only", "skip Mondays"); unseen-years profit $34,675 → $39,415 (GOLD tag); "fewer trades";
 *  drawdown bars TO SCALE −$93,465 (original) / −$38,260 (version 2) + "less than half".  b = [buys, skip, profit, fewer, less, half] */
export const P3T11: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const tog = (y: number, s: string, at: number) => { const on = rp(t, at, 0.35, EIO); return <g opacity={rp(t, at - 0.4, 0.3)}>
    <rect x={150} y={y - 36} width={130} height={72} rx={36} fill={on > 0.5 ? LILAC : "rgba(4,9,13,0.5)"} fillOpacity={on > 0.5 ? 0.35 : 1} stroke={on > 0.5 ? LILAC : W(0.6)} strokeWidth={3} />
    <circle cx={lerp(186, 244, on)} cy={y} r={26} fill="#fff" />
    <Lb x={310} y={y + 11} s={s} size={36} c={on > 0.5 ? "#fff" : W(0.6)} a="start" />
    {t >= at && <Rings x={215} y={y} t={t} at={at} c={LILAC} R={150} n={2} />}</g>; };
  const pv = Math.round(count(t, b[2], 1.0, SRC.v2.unseenTo, SRC.v2.unseenFrom)); const pl = t >= b[2] + 1.0;
  const X0 = 1780, K = 880 / Math.abs(SRC.v2.ddFrom); const g1 = rp(t, b[4] - 0.1, 0.7, EZ), g2 = rp(t, b[4] + 0.3, 0.7, EZ);
  const bar = (y: number, v: number, g: number, c: string, lab: string) => { const len = Math.abs(v) * K * g; return <g opacity={c01(g * 4)}>
    <rect x={X0 - len} y={y - 28} width={len} height={56} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.4} />
    <text x={X0 - len - 18} y={y + 18} textAnchor="end" fill={c} fontFamily={display} fontSize={52} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{money(Math.round(v * g))}</text>
    <Lb x={X0} y={y - 42} s={lab} size={28} c={W(0.7)} a="end" /></g>; };
  return <Svg>
    <Strip11 t={t} cur={2} />
    {tog(330, "buys only", b[0])}
    {tog(470, "skip Mondays", b[1])}
    <line x1={X0} x2={X0} y1={560} y2={860} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, b[4] - 0.3)} />
    <g opacity={rp(t, b[2] - 0.2, 0.3)}>
      <PPill x={1260} y={230} s="unseen years" t={t} at={b[2] - 0.2} bg={GOLD} size={32} />
      <Big x={1000} y={360} s={money(SRC.v2.unseenFrom, "")} size={64} c={W(0.6)} />
      <Link x1={1140} y1={340} x2={1290} y2={340} t={t} at={b[2]} d={0.4} c={GOLD} />
      <Big x={1530} y={370} s={money(pv, "")} size={92} c={pl ? POS : "#fff"} />
      {pl && <Rings x={1530} y={340} t={t} at={b[2] + 1.0} c={POS} R={260} n={2} />}
    </g>
    <PPill x={1260} y={450} s="fewer trades" t={t} at={b[3] - 0.1} size={32} />
    {bar(640, SRC.v2.ddFrom, g1, NEG, "drawdown · original")}
    {bar(790, SRC.v2.ddTo, g2, LILAC, "version 2")}
    <PPill x={1000} y={870} s="less than half" t={t} at={b[5] - 0.1} bg={POS} size={34} />
  </Svg>;
};

/** p4 · plug and play: the strip's 4th check + the Plug clicks in; "here it is" on p4b.  b = [click, p4b] */
export const P4P11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <>
  <Plug t={t} click={b[0]} bRun={999} bCode={999} />
  <Svg><Strip11 t={t} cur={3} />
    <PPill x={1060} y={790} s="here it is" t={t} at={b[1] - 0.1} bg={C.peach} size={40} />
    {t >= b[1] && <Rings x={1060} y={440} t={t} at={b[1]} c={C.peach} R={420} n={3} />}</Svg></>;
