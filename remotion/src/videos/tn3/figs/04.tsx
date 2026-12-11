// TN3 v1 · 04_table — Block two: the table. Numbers: 100 rows, 4 columns, state 42 row (HOLD 0.12 · BUY 0.82 · SELL 0.05 → −0.18 · CLOSE 0.08).
// Every other cell is neutral (outline / shimmer). No formulas, no equity curves. The state-42 values are drawn here (big, >= 44 px, SELL −0.18 in peach), not via QTable `vals`.
// Also exports small shared glyphs (ActIcon, Slider, Tracker, Bot, Shield, Coin) reused by figs/05 and figs/06.
import React from "react";
import { C, display, POS } from "../../../style/tokens";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Scene, Lb, Big, Pill, W, dr, path, count, TickRing, QMark, QTable, ACT, ACT_COL, num2, shake } from "../kit";
import { Blocks4 } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, Flow } from "../../tn2/figs/03";

type B = Record<string, number>;
export const PEACH = C.peach;

// ───────── shared glyphs ─────────
const ICON = ["M-8,-18 V18 M8,-18 V18", "M0,20 V-20 M-15,-5 L0,-20 L15,-5", "M0,-20 V20 M-15,5 L0,20 L15,5", "M-15,-15 L15,15 M15,-15 L-15,15"];
export const ActIcon: React.FC<{ i: number; x: number; y: number; s?: number; c?: string; sw?: number; o?: number }> = ({ i, x, y, s = 1, c, sw = 4.5, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d={ICON[i]} fill="none" stroke={c ?? ACT_COL[i]} strokeWidth={sw / s} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** a labelled slider (context glyph); knob position is idle motion only (no value). */
export const Slider: React.FC<{ x: number; y: number; w: number; t: number; lab: string; e: number; ph?: number; c?: string; size?: number }> = ({ x, y, w, t, lab, e, ph = 0, c = GOLD, size = 32 }) => {
  if (e <= 0) return null; const u = 0.5 + 0.28 * Math.sin(t * 1.1 + ph) + 0.08 * Math.sin(t * 2.7 + ph * 2);
  return <g opacity={c01(e * 2)}><Lb x={x} y={y + 11} s={lab} size={size} c="#fff" a="start" />
    {dr(`M${x + 210},${y} L${x + 210 + w},${y}`, e, W(0.4), 3)}
    <circle cx={x + 210 + w * u * e} cy={y} r={14} fill="rgba(4,9,13,0.9)" stroke={c} strokeWidth={3.4} /><circle cx={x + 210 + w * u * e} cy={y} r={22 + 3 * Math.sin(t * 3 + ph)} fill="none" stroke={c} strokeOpacity={0.3} strokeWidth={1.6} /></g>;
};
/** technique tracker: 3 rings (block 3's techniques), `step` lit, earlier ones checked. */
export const Tracker: React.FC<{ t: number; step: number; x?: number; y?: number; s?: number; o?: number }> = ({ t, step, x = 1700, y = 70, s = 1, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <line x1={-70} x2={70} y1={0} y2={0} stroke={W(0.3)} strokeWidth={2} />
    {[0, 1, 2].map((i) => { const cur = i + 1 === step, done = i + 1 < step; const cx = -70 + i * 70; const col = cur ? GOLD : done ? POS : W(0.4);
      return <g key={i}><circle cx={cx} cy={0} r={cur ? 20 : 15} fill="rgba(4,9,13,0.9)" stroke={col} strokeWidth={cur ? 3.6 : 2.4} />
        {cur && <circle cx={cx} cy={0} r={26 + 6 * ((t * 0.8) % 1)} fill="none" stroke={GOLD} strokeOpacity={0.5 * (1 - ((t * 0.8) % 1))} strokeWidth={2} />}
        {done && <path d={`M${cx - 7},0 L${cx - 2},6 L${cx + 8},-6`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
        {cur && <circle cx={cx} cy={0} r={6} fill={GOLD} />}</g>; })}
  </g>;
/** bot glyph (line art head). */
export const Bot: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; e?: number }> = ({ x, y, s = 1, t, c = "#fff", e = 1 }) =>
  <g transform={`translate(${x},${y + 4 * Math.sin(t * 2)}) scale(${s})`} opacity={c01(e * 2)}>
    {dr("M-70,-50 L70,-50 Q86,-50 86,-34 L86,44 Q86,60 70,60 L-70,60 Q-86,60 -86,44 L-86,-34 Q-86,-50 -70,-50 Z", e, c, 3.4)}
    {dr("M0,-50 L0,-82", e, c, 3)}<circle cx={0} cy={-90} r={8} fill="none" stroke={c} strokeWidth={3} opacity={e} />
    <circle cx={-34} cy={0} r={12} fill={c} opacity={e * (Math.sin(t * 2.3) > 0.93 ? 0.2 : 1)} /><circle cx={34} cy={0} r={12} fill={c} opacity={e * (Math.sin(t * 2.3) > 0.93 ? 0.2 : 1)} />
    {dr("M-26,34 L26,34", e, c, 3)}</g>;
export const Shield: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number; sw?: number }> = ({ x, y, s = 1, c = "#fff", e = 1, sw = 3.4 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>{dr("M0,-90 L74,-62 L70,10 Q60,70 0,100 Q-60,70 -70,10 L-74,-62 Z", e, c, sw / s)}</g>;
export const Coin: React.FC<{ x: number; y: number; r?: number; c?: string; e?: number; t: number; dash?: boolean }> = ({ x, y, r = 80, c = GOLD, e = 1, t, dash }) =>
  <g transform={`translate(${x},${y})`} opacity={c01(e * 2)}>
    <ellipse rx={r * (0.86 + 0.14 * Math.cos(t * 1.4))} ry={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3.4} strokeDasharray={dash ? "10 8" : undefined} />
    <ellipse rx={r * 0.72 * (0.86 + 0.14 * Math.cos(t * 1.4))} ry={r * 0.72} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={2} />
    <text y={r * 0.26} textAnchor="middle" fill={c} fontFamily={display} fontSize={r * 0.8} fontWeight={300}>$</text></g>;
/** neutral thumbnail of the table (motion only). */
export const Thumb: React.FC<{ t: number; x: number; y: number; w?: number; h?: number; hl?: number; o?: number; e?: number; rows?: number; hlCol?: string }> = ({ t, x, y, w = 200, h = 320, hl = -1, o = 0.7, e = 1, rows = 100, hlCol }) =>
  <QTable t={t} x={x} y={y} w={w} h={h} rows={rows} e={e} hl={hl} hlE={0.6 + 0.4 * Math.sin(t * 3)} headers={false} o={o} hlCol={hlCol} />;

/** landing burst that starts OUTSIDE the number (r0) so it never crosses the digits. */
export const Burst: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r0?: number; R?: number; n?: number }> = ({ x, y, t, at, c = "#fff", r0 = 120, R = 160, n = 2 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

/** landing pulse for a boxed value: rounded rects expanding OUTWARD from the box edge (never crosses the digits). */
export const BoxPulse: React.FC<{ x: number; y: number; w: number; h: number; t: number; at: number; c?: string; n?: number }> = ({ x, y, w, h, t, at, c = "#fff", n = 2 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.14) / 0.7); return e > 0 && e < 1 ? <rect key={k} x={x - 6 - 22 * e} y={y - 6 - 22 * e} width={w + 12 + 44 * e} height={h + 12 + 44 * e} rx={10} fill="none" stroke={c} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

// ───────── r · chip ─────────
export const Chip04: React.FC<{ t: number }> = ({ t }) => <><Scene t={t} seed={401}>{[0, 1, 2].map((k) => <circle key={k} cx={960} cy={490} r={560 + 30 * k + 8 * Math.sin(t * 1.5 + k)} fill="none" stroke={W(0.06)} strokeWidth={1.4} />)}</Scene><Blocks4 t={t} step={2} /></>;

// ───────── a-b · 100 rows x 4 columns; row 42 = a market state (context: trend, volatility, momentum) ─────────
export const Grid04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const n100 = count(t, 0.1, Math.max(0.3, b.hundred - 0.1), 100); const n4 = count(t, b.four - 0.4, 0.4, 4);
  const mv = rp(t, b.b, 0.8, EIO); // counters hand off to a compact header
  const st = rp(t, b.market - 0.2, 0.5, EZ); const RY = 150 + 41 * 6.4 + 3.2;
  const colPulse = t >= b.four && t < b.four + 1.2 ? Math.floor((t - b.four) / 0.3) % 4 : -1;
  const cdl = rp(t, b.not - 0.2, 0.5, EZ); const cx0 = rp(t, b.context, 0.6, EIO);
  return <Scene t={t} seed={402}>
    <QTable t={t} x={200} y={150} w={480} h={640} e={n100 / 100} headers={t >= b.four - 0.15} colHl={colPulse} hl={st > 0 ? 41 : -1} hlE={st * (0.75 + 0.25 * Math.sin(t * 3))} />
    <TickRing x={440} y={470} r={400} t={t} n={100} major={10} c={W(0.5)} o={0.18} e={n100 / 100} spin={2} />
    {/* counters: big, then hand off up-right */}
    <g transform={`translate(${lerp(1040, 1060, mv)},${lerp(430, 150, mv)}) scale(${lerp(1, 0.55, mv) * slamS(t, b.hundred)})`}>
      <Big x={0} y={0} s={`${Math.round(n100)}`} size={170} c="#fff" /><g opacity={1 - mv}><Lb x={0} y={70} s="rows" size={44} c={W(0.8)} /></g></g>
    <g opacity={rp(t, b.four - 0.5, 0.3)} transform={`translate(${lerp(1480, 1300, mv)},${lerp(430, 150, mv)}) scale(${lerp(1, 0.55, mv) * slamS(t, b.four)})`}>
      <Big x={0} y={0} s={`${Math.round(n4)}`} size={170} c={POS} /><g opacity={1 - mv}><Lb x={0} y={70} s="columns" size={44} c={W(0.8)} /></g></g>
    <g opacity={mv}><Lb x={1180} y={130} s="×" size={60} c={W(0.6)} /></g>
    {t >= b.hundred && t < b.hundred + 1 && <Burst x={1040} y={370} t={t} at={b.hundred} c="#fff" r0={180} R={140} />}
    {t >= b.four && t < b.four + 1 && <Burst x={1480} y={370} t={t} at={b.four} c={POS} r0={170} R={140} />}
    {/* market state */}
    <g opacity={st}><path d={`M692,${RY} C800,${RY} 860,260 960,260`} fill="none" stroke={GOLD} strokeWidth={2.6} strokeDasharray="8 8" strokeDashoffset={-t * 20} />
      <Flow pts={[[692, RY], [820, RY - 40], [960, 262]]} t={t} n={5} c={GOLD} r={4} sp={0.5} /></g>
    <g opacity={st} transform={`translate(1120,262) scale(${slamS(t, b.market)})`}><Pill x={0} y={0} s="market state" size={42} bg={GOLD} /></g>
    {/* not a candle */}
    <g opacity={cdl * (1 - 0.6 * rp(t, b.context, 0.5))} transform={`translate(930,520)`}>
      <line x1={0} x2={0} y1={-120} y2={120} stroke="#fff" strokeWidth={4} /><rect x={-34} y={-70} width={68} height={140} rx={6} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={4} />
      <Strike x0={-90} y0={110} x1={90} y1={-110} e={rp(t, b.candle, 0.3, EIO)} c={PEACH} sw={8} /></g>
    <g opacity={rp(t, b.candle, 0.3)}><Pill x={930} y={720} s="not a candle" size={32} /></g>
    {/* context panel: 3 sliders */}
    <g opacity={c01(cx0 * 2)}>
      {dr("M1120,360 L1730,360 L1730,690 L1120,690 Z", cx0, W(0.45), 2.4)}
      <g transform="translate(1425,345)"><Pill x={0} y={0} s="a context" size={34} bg={GOLD} /></g>
      <Slider x={1150} y={440} w={320} t={t} lab="trend" e={rp(t, b.trend - 0.2, 0.5, EZ)} ph={0} />
      <Slider x={1150} y={530} w={320} t={t} lab="volatility" e={rp(t, b.vol - 0.2, 0.5, EZ)} ph={2} c={PEACH} />
      <Slider x={1150} y={620} w={320} t={t} lab="momentum" e={rp(t, b.mom - 0.2, 0.5, EZ)} ph={4} c={TEAL} />
    </g>
    {t >= b.context && t < b.context + 1 && <Rings x={1425} y={525} t={t} at={b.context} c={GOLD} R={260} n={2} />}
  </Scene>;
};

// ───────── c-g · each column is an action: HOLD BUY SELL CLOSE ─────────
export const Cols04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ws = [b.hold, b.buy, b.sell, b.close]; const X0 = 560, CW = 200; let act = -1; ws.forEach((w, i) => { if (t >= w - 0.1) act = i; });
  const all = t >= b.close + 0.5;
  return <Scene t={t} seed={403}>
    <QTable t={t} x={X0} y={330} w={800} h={460} e={rp(t, 0, 0.6, EIO)} headers={false} colHl={all ? Math.floor(t * 3) % 4 : act} />
    {ws.map((w, i) => { const k = rp(t, w - 0.2, 0.35, EZ); const cx = X0 + CW * i + CW / 2; const on = act === i || all;
      return <g key={i}>
        <rect x={X0 + CW * i + 4} y={330} width={CW - 8} height={460} rx={6} fill={ACT_COL[i]} fillOpacity={on ? 0.07 + 0.03 * Math.sin(t * 4 + i) : 0} />
        {k > 0 && <Flow pts={[[cx, 340], [cx, 780]]} t={t} n={4} c={ACT_COL[i]} r={4} sp={0.4 + i * 0.05} o={on ? 0.9 : 0.35} />}
        <g opacity={c01(k * 2) * (on ? 1 : 0.5)} transform={`translate(${cx},${lerp(120, 180, k)}) scale(${slamS(t, w)})`}>
          <circle r={50} fill="rgba(4,9,13,0.8)" stroke={ACT_COL[i]} strokeWidth={3.4} /><ActIcon i={i} x={0} y={0} s={1.2} />
          <text y={100} textAnchor="middle" fill={ACT_COL[i]} fontFamily={display} fontSize={42} letterSpacing="0.06em">{ACT[i]}</text></g>
        {t >= w && t < w + 0.9 && <Rings x={cx} y={180} t={t} at={w} c={ACT_COL[i]} R={150} n={2} />}
      </g>; })}
    <g opacity={rp(t, b.action - 0.1, 0.3)}><Pill x={960} y={840} s="each column · an action" size={34} /></g>
    <TickRing x={1600} y={560} r={110} t={t} n={40} major={10} c={W(0.5)} o={0.4} spin={8} e={rp(t, 0.2, 1)} />
    <g opacity={rp(t, b.hold - 0.3, 0.3)}><Big x={1600} y={600} s={`${Math.max(0, act + 1)}`} size={110} c={act >= 0 ? ACT_COL[act] : "#fff"} /></g>
    <g opacity={rp(t, b.hold - 0.3, 0.3)}><Lb x={1600} y={720} s="of 4" size={34} c={W(0.7)} /></g>
  </Scene>;
};

// ───────── h-m · zoom into row 42: the Q values of state 42 (his example) ─────────
const SX = 620, SW = 280, SG = 20, SY = 430, SH = 170;
export const Row42: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const S = [0.12, 0.82, 0.05, 0.08] as const; const land = [b.number, b.two, b.value, b.worked];
  const strip = rp(t, 0.05, 0.8, EIO); const ry = 160 + 41 * 6.2 + 3;
  const flip = rp(t, b.eight - 0.35, 0.35, EIO); const fs = Math.abs(Math.cos(flip * Math.PI)); const flipped = flip >= 0.5;
  const st = rp(t, b.state - 0.2, 0.4, EZ); const tr = rp(t, b.trade - 0.1, Math.max(0.3, b.updates - b.trade + 0.1), EIO);
  return <Scene t={t} seed={404}>
    <Thumb t={t} x={100} y={160} w={180} h={620} hl={41} o={0.85} />
    <circle cx={190} cy={ry} r={56} fill="none" stroke={GOLD} strokeWidth={3.4} /><TickRing x={190} y={ry} r={72} t={t} n={36} major={6} c={GOLD} o={0.5} spin={14} />
    <line x1={228} y1={ry + 40} x2={262} y2={ry + 84} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
    {dr(`M270,${ry - 34} L392,${SY}`, strip, W(0.35), 2, { strokeDasharray: "6 8" })}{dr(`M270,${ry + 34} L392,${SY + SH}`, strip, W(0.35), 2, { strokeDasharray: "6 8" })}
    {/* state label */}
    {dr(`M400,${SY} L580,${SY} L580,${SY + SH} L400,${SY + SH} Z`, strip, st > 0 ? GOLD : W(0.45), st > 0 ? 3.4 : 2)}
    {st <= 0 && <text x={490} y={SY + SH / 2 + 22} textAnchor="middle" fill={W(0.3)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>}
    <g opacity={st}><Lb x={490} y={SY - 22} s="state" size={38} c={GOLD} /></g>
    <g opacity={st} transform={`translate(490,${SY + SH / 2 + 38}) scale(${slamS(t, b.fortytwo)})`}><Big x={0} y={0} s="42" size={110} c={GOLD} /></g>
    {t >= b.fortytwo && <BoxPulse x={400} y={SY} w={180} h={SH} t={t} at={b.fortytwo} c={GOLD} />}
    <g opacity={rp(t, b.example - 0.1, 0.3)}><Pill x={490} y={SY + SH + 70} s="his example" size={32} bg={GOLD} /></g>
    {/* the four big cells */}
    {S.map((v, i) => { const x = SX + i * (SW + SG); const cx = x + SW / 2; const k = rp(t, land[i] - 0.15, 0.3, EZ); const isSell = i === 2; const isBuy = i === 1;
      const glow = isBuy ? rp(t, b.two, 0.4) : 0; const sx = isSell ? shake(t, b.disaster, 12) : 0; const col = isSell && flipped ? PEACH : ACT_COL[i];
      return <g key={i} transform={`translate(${sx},0)`}>
        <text x={cx} y={SY - 22} textAnchor="middle" fill={ACT_COL[i]} fontFamily={display} fontSize={38} letterSpacing="0.06em" opacity={strip}>{ACT[i]}</text>
        {dr(`M${x},${SY} L${x + SW},${SY} L${x + SW},${SY + SH} L${x},${SY + SH} Z`, strip, k > 0 ? col : W(0.45), k > 0 ? 3.4 : 2)}
        {glow > 0 && [16, 8].map((sw, j) => <rect key={j} x={x} y={SY} width={SW} height={SH} rx={4} fill="none" stroke={POS} strokeOpacity={(j ? 0.22 : 0.1) * glow * (0.8 + 0.2 * Math.sin(t * 4))} strokeWidth={sw} />)}
        {k <= 0 && <text x={cx} y={SY + SH / 2 + 22} textAnchor="middle" fill={W(0.3)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>}
        {k > 0 && <g opacity={k} transform={`translate(${cx},${SY + SH / 2}) scale(${slamS(t, land[i])}, ${isSell ? Math.max(0.05, fs) * slamS(t, land[i]) : slamS(t, land[i])})`}>
          <text y={30} textAnchor="middle" fill={isSell && flipped ? PEACH : isBuy ? POS : "#fff"} fontFamily={display} fontSize={isBuy ? 96 : 84} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{num2(isSell && flipped ? -0.18 : v)}</text></g>}
        {t >= land[i] && <BoxPulse x={x} y={SY} w={SW} h={SH} t={t} at={land[i]} c={ACT_COL[i]} />}
      </g>; })}
    {t >= b.eight && <BoxPulse x={SX + 2 * (SW + SG)} y={SY} w={SW} h={SH} t={t} at={b.eight} c={PEACH} n={3} />}
    <g opacity={rp(t, b.q - 0.1, 0.3)} transform={`translate(1210,${SY - 120}) scale(${slamS(t, b.q)})`}><Pill x={0} y={0} s="Q value" size={46} /></g>
    {/* score bracket */}
    <g opacity={rp(t, b.scores - 0.1, 0.4) * (1 - rp(t, b.buyk - 0.2, 0.4))}>{dr(`M${SX},${SY + SH + 40} L${SX},${SY + SH + 60} L${SX + 4 * SW + 3 * SG},${SY + SH + 60} L${SX + 4 * SW + 3 * SG},${SY + SH + 40}`, rp(t, b.scores, 0.6, EIO), W(0.5), 2.4)}
      <Pill x={1210} y={SY + SH + 110} s="how well it worked" size={34} /></g>
    {/* buy worked again and again: mint up-ticks under BUY */}
    {[b.workedk, b.again1, b.again2].map((a, j) => { const k = rp(t, a - 0.1, 0.35, EZ); const fade = 1 - rp(t, b.disaster - 0.5, 0.5); return k > 0 ? <g key={j} opacity={k * fade} transform={`translate(${SX + SW + SG + 70 + j * 70},${SY + SH + 80 - 20 * k})`}><circle r={26} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={3} /><ActIcon i={1} x={0} y={0} s={0.7} /></g> : null; })}
    <g opacity={rp(t, b.reads - 0.1, 0.3) * (1 - rp(t, b.disaster - 0.5, 0.5))}><Pill x={SX + SW + SG + SW / 2} y={SY + SH + 175} s="worked again" size={32} bg={POS} /></g>
    {/* disaster on SELL */}
    {(() => { const x = SX + 2 * (SW + SG); const k = rp(t, b.disaster - 0.1, 0.35, EIO); const d = rp(t, b.drops, 0.4, EZ);
      return <g>{k > 0 && dr(`M${x + 24},${SY} L${x + 52},${SY + 24} L${x + 80},${SY + 10} L${x + 112},${SY + 34} L${x + 140},${SY + 14} L${x + 170},${SY + 30}`, k, PEACH, 3.4)}
        <g opacity={rp(t, b.disaster - 0.1, 0.3)}><Pill x={x + SW / 2} y={SY + SH + 110} s="a disaster" size={34} bg={PEACH} /></g>
        {d > 0 && <g opacity={d}><Arrow x0={x + SW / 2 + 130} y0={SY + SH + 50} x1={x + SW / 2 + 130} y1={SY + SH + 50 + 110 * d} e={1} c={PEACH} sw={5} head={18} /></g>}</g>; })()}
    {/* after every trade: a trade token flies into the row */}
    {t >= b.trade - 0.2 && <g>
      <g opacity={rp(t, b.trade - 0.2, 0.3) * (1 - rp(t, b.updates + 0.6, 0.4))}><Pill x={1210} y={840} s="after every trade" size={36} /></g>
      {(() => { const p0 = [300, 830] as const, p1 = [SX + 2 * (SW + SG) + SW / 2, SY + SH + 20] as const; const x = lerp(p0[0], p1[0], tr), y = lerp(p0[1], p1[1], tr) - 120 * Math.sin(tr * Math.PI);
        return <g><circle cx={x} cy={y} r={20} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3} /><circle cx={x} cy={y} r={30 + 4 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.6} /></g>; })()}
      {t >= b.updates && t < b.updates + 1 && [0, 1].map((j) => { const e = c01((t - b.updates - j * 0.15) / 0.8); return e > 0 && e < 1 ? <rect key={j} x={SX - 10 - 60 * e} y={SY - 10 - 40 * e} width={4 * SW + 3 * SG + 20 + 120 * e} height={SH + 20 + 80 * e} rx={14} fill="none" stroke={GOLD} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}
    </g>}
  </Scene>;
};

// ───────── n-o · worked → up, failed → down; it also counts what it could win later ─────────
const NUDGES = (() => { const R = rng(77); return Array.from({ length: 26 }, (_, i) => ({ r: Math.floor(R() * 30), c: Math.floor(R() * 4), up: R() > 0.45, dt: i * 0.12 + R() * 0.1 })); })();
export const Update04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X = 300, Y = 180, Wt = 560, H = 600, RH = H / 30, CWd = Wt / 4; const cell = (r: number, c: number) => [X + c * CWd + CWd / 2, Y + r * RH + RH / 2] as const;
  const upK = rp(t, b.up - 0.2, 0.4, EZ), dnK = rp(t, b.down - 0.2, 0.4, EZ); const later = rp(t, b.also, Math.max(0.4, b.later - b.also), EIO);
  const orb = t * 0.5; const LX = 1420, LY = 400, LR = 160;
  return <Scene t={t} seed={405}>
    <QTable t={t} x={X} y={Y} w={Wt} h={H} rows={30} e={rp(t, 0, 0.5)} headers />
    {/* the two spoken nudges */}
    {[[8, 1, upK, true, b.up], [17, 2, dnK, false, b.down]].map(([r, c, k, up, at], j) => { const [cx, cy] = cell(r as number, c as number); const kk = k as number; const col = up ? POS : PEACH;
      return kk > 0 ? <g key={j}><rect x={cx - CWd / 2 + 2} y={cy - RH / 2 + (up ? -8 : 8) * kk} width={CWd - 4} height={RH - 2} rx={3} fill={col} fillOpacity={0.15} stroke={col} strokeWidth={3} />
        <g transform={`translate(${cx + CWd / 2 + 40},${cy}) scale(${slamS(t, at as number)})`} opacity={kk}><circle r={30} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={3.4} /><ActIcon i={up ? 1 : 2} x={0} y={0} s={0.8} /></g>
        {t >= (at as number) && t < (at as number) + 0.9 && <Rings x={cx} y={cy} t={t} at={at as number} c={col} R={140} n={2} />}</g> : null; })}
    {/* shimmer of many small nudges (direction only, no values) */}
    {NUDGES.map((n, i) => { const t0 = b.down + 0.4 + n.dt; const ph = (t - t0) % 1.6; if (t < t0 || ph > 0.8) return null; const [cx, cy] = cell(n.r, n.c); const a = Math.sin((ph / 0.8) * Math.PI);
      return <rect key={i} x={cx - CWd / 2 + 4} y={cy - RH / 2 + 1 + (n.up ? -3 : 3) * a} width={CWd - 8} height={RH - 4} rx={3} fill={n.up ? POS : PEACH} fillOpacity={0.12 * a} stroke={n.up ? POS : PEACH} strokeOpacity={0.6 * a} strokeWidth={1.6} />; })}
    {/* what it could still win later: dashed arrow from the next state's row back into the cell */}
    {later > 0 && (() => { const [cx, cy] = cell(8, 1); const [nx, ny] = cell(22, 1); const d = `M${X + Wt + 6},${ny} C${X + Wt + 150},${ny} ${X + Wt + 150},${cy} ${X + Wt + 6},${cy}`;
      return <g><rect x={X - 4} y={ny - RH / 2 - 2} width={Wt + 8} height={RH + 4} rx={4} fill={TEAL} fillOpacity={0.12} stroke={TEAL} strokeWidth={2.4} opacity={later} />
        {dr(d, later, GOLD, 3.4, { strokeDasharray: "10 8" })}{later >= 1 && <Arrow x0={X + Wt + 30} y0={cy} x1={X + Wt + 8} y1={cy} e={1} c={GOLD} sw={3.4} head={16} />}
        <Flow pts={[[X + Wt + 6, ny], [X + Wt + 120, (ny + cy) / 2], [X + Wt + 6, cy]]} t={t} n={4} c={GOLD} r={4} sp={0.6} o={later} />
        <g opacity={later}><Lb x={X - 20} y={ny + 10} s="next state" size={30} c={TEAL} a="end" /></g>
        <circle cx={cx} cy={cy} r={8} fill={GOLD} opacity={later} /></g>; })()}
    <g opacity={rp(t, b.later - 0.15, 0.3)} transform={`translate(1060,560) scale(${slamS(t, b.later)})`}><Pill x={0} y={0} s="win later" size={40} bg={GOLD} /></g>
    {/* the loop: trade → cell → trade */}
    <TickRing x={LX} y={LY} r={LR} t={t} n={48} major={6} c={W(0.5)} o={0.5} spin={10} e={rp(t, 0.1, 0.8)} />
    <circle cx={LX + Math.cos(orb * Math.PI * 2) * LR} cy={LY + Math.sin(orb * Math.PI * 2) * LR} r={12} fill={GOLD} />
    <g opacity={rp(t, 0.2, 0.3)}><Lb x={LX} y={LY - LR - 26} s="trade" size={34} c="#fff" /><Lb x={LX} y={LY + LR + 50} s="update" size={34} c="#fff" /></g>
    {dr(`M${LX - 50},${LY - 20} A56,56 0 1 1 ${LX - 30},${LY + 40}`, 1, W(0.6), 5)}<Arrow x0={LX - 60} y0={LY + 10} x1={LX - 50} y1={LY - 22} e={1} c={W(0.6)} sw={5} head={16} />
    <g opacity={rp(t, 0.05, 0.3)} transform={`translate(1310,730) scale(${slamS(t, 0.05)})`}><Pill x={0} y={0} s="worked" size={38} bg={POS} /></g>
    <g opacity={rp(t, b.failed - 0.1, 0.3)} transform={`translate(1560,730) scale(${slamS(t, b.failed)})`}><Pill x={0} y={0} s="failed" size={38} bg={PEACH} /></g>
  </Scene>;
};

// ───────── p · noise becomes a map of experience ─────────
const DOTS = (() => { const R = rng(1234); return Array.from({ length: 120 }, (_, i) => ({ x: 220 + R() * 1480, y: 140 + R() * 660, ph: R() * 6.28, r: i % 30, c: Math.floor(i / 30) })); })();
export const Map04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const LX = 760, LY = 160, DX = 130, DY = 19.5;
  return <Scene t={t} seed={406}>
    {DOTS.map((d, i) => { const k = rp(t, b.becomes - 0.3 + (i % 30) * 0.02 + d.c * 0.05, 1.0, EIO); const jx = 18 * Math.sin(t * 3 + d.ph) * (1 - k), jy = 18 * Math.cos(t * 2.6 + d.ph) * (1 - k);
      const x = lerp(d.x, LX + d.c * DX + 65, k) + jx, y = lerp(d.y, LY + d.r * DY, k) + jy; const col = k > 0.95 ? ACT_COL[d.c] : W(0.7);
      return <g key={i}>{k > 0.95 && <rect x={x - 58} y={y - 8} width={116} height={16} rx={3} fill="rgba(255,255,255,0.04)" stroke={col} strokeOpacity={0.3 + 0.15 * Math.sin(t * 1.6 + d.r * 0.7)} strokeWidth={1} />}<circle cx={x} cy={y} r={k > 0.95 ? 3.4 : 5} fill={col} opacity={0.5 + 0.4 * k} /></g>; })}
    <TickRing x={1020} y={480} r={420} t={t} n={120} major={10} c={W(0.5)} o={0.25 * rp(t, b.map, 0.6)} spin={3} />
    <g opacity={rp(t, b.noise - 0.1, 0.3) * (1 - rp(t, b.map, 0.4))}><Pill x={960} y={830} s="noise" size={44} /></g>
    <g opacity={rp(t, b.map - 0.1, 0.3)} transform={`translate(960,830) scale(${slamS(t, b.map)})`}><Pill x={0} y={0} s="a map of experience" size={44} bg={POS} /></g>
    <g opacity={rp(t, 0.1, 0.3)}><Lb x={380} y={140} s="slowly" size={34} c={W(0.6)} /></g>
    {dr("M300,160 A60,60 0 1 1 299.9,160", rp(t, 0.1, 3, (x) => x), W(0.5), 2.4)}
  </Scene>;
};

// ───────── q-r2 · learns on a demo account; demo ≠ real money ─────────
export const Demo04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const mon = rp(t, b.demo - 0.4, 0.6, EIO); const neq = rp(t, b.nothing - 0.2, 0.4, EIO); const sh = rp(t, b.proves - 0.2, 0.6, EIO);
  return <Scene t={t} seed={407}>
    <Thumb t={t} x={120} y={200} w={280} h={520} rows={40} o={0.85} />
    <g opacity={rp(t, b.learn - 0.1, 0.3)}><Flow pts={[[410, 440], [630, 440]]} t={t} n={5} c={GOLD} r={4.5} sp={0.6} /><Lb x={520} y={410} s="learns" size={30} c={GOLD} /></g>
    {/* demo screen */}
    {dr("M640,300 L1000,300 L1000,540 L640,540 Z", mon, "#fff", 3.4)}{dr("M780,540 L760,600 L880,600 L860,540", mon, "#fff", 3)}
    <g opacity={mon}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={720 + k * 50} cy={450} r={9 + 4 * Math.max(0, Math.sin(t * 4 - k * 0.9))} fill={POS} opacity={0.45 + 0.5 * Math.max(0, Math.sin(t * 4 - k * 0.9))} />)}<Lb x={820} y={355} s="DEMO" size={34} c={W(0.85)} /></g>
    <g opacity={rp(t, b.demo - 0.1, 0.3)} transform={`translate(820,670) scale(${slamS(t, b.demo)})`}><Pill x={0} y={0} s="demo account" size={40} /></g>
    {/* real money coin */}
    <Coin x={1600} y={420} r={100} t={t} e={rp(t, b.money - 0.2, 0.5)} c={GOLD} />
    <g opacity={rp(t, b.money - 0.1, 0.3)}><Lb x={1600} y={590} s="real money" size={34} c={GOLD} /></g>
    {/* the table doesn't care: a dim "=" between, then shield with "≠" */}
    <g opacity={rp(t, b.care - 0.2, 0.4) * (1 - neq)} transform="translate(1250,420)"><line x1={-44} x2={44} y1={-16} y2={-16} stroke={W(0.5)} strokeWidth={7} strokeLinecap="round" /><line x1={-44} x2={44} y1={16} y2={16} stroke={W(0.5)} strokeWidth={7} strokeLinecap="round" /></g>
    <Shield x={1250} y={410} s={1.05} c={PEACH} e={sh} />
    <g opacity={neq} transform={`translate(1250,420) scale(${slamS(t, b.nothing)})`}><line x1={-44} x2={44} y1={-16} y2={-16} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /><line x1={-44} x2={44} y1={16} y2={16} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /><line x1={-22} x2={22} y1={44} y2={-44} stroke={PEACH} strokeWidth={8} strokeLinecap="round" /></g>
    {t >= b.nothing && t < b.nothing + 1 && <Rings x={1250} y={410} t={t} at={b.nothing} c={PEACH} R={220} n={3} />}
    <g opacity={neq}><Pill x={1250} y={590} s="not real" size={36} bg={PEACH} /></g>
    <g opacity={rp(t, b.first - 0.1, 0.3)} transform={`translate(820,200) scale(${slamS(t, b.first)})`}><Pill x={0} y={0} s="demo first" size={40} bg={POS} /></g>
    <g opacity={rp(t, b.says - 0.1, 0.3)}><Lb x={1010} y={212} s="he says" size={30} c={W(0.7)} a="start" /></g>
    <g opacity={rp(t, b.proves - 0.1, 0.3)}><Pill x={1250} y={780} s="proves nothing" size={36} /></g>
  </Scene>;
};

// ───────── s · a trap inside this table ─────────
export const Trap04: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const pit = rp(t, b.trap - 0.4, 0.6, EIO); const sink = rp(t, b.trap, 1.2, EIO);
  return <Scene t={t} seed={408}>
    <g transform={`translate(0,${70 * sink}) rotate(${-2.5 * sink},960,460)`}><QTable t={t} x={700} y={160} w={520} h={500} rows={40} headers e={1} /></g>
    {dr("M260,730 L700,730 L760,820 L1160,820 L1220,730 L1660,730", pit, PEACH, 4)}
    {pit > 0.6 && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${790 + i * 42},820 L${810 + i * 42},780 L${830 + i * 42},820`} fill="none" stroke={PEACH} strokeWidth={2.4} opacity={0.6 * c01((pit - 0.6) * 3)} />)}
    <QMark t={t} fs={false} at={Math.max(0.05, b.trap - 0.3)} x={1550} y={380} size={260} />
    <g opacity={rp(t, b.trap - 0.1, 0.3)}><Pill x={380} y={420} s="a trap" size={44} bg={PEACH} /></g>
  </Scene>;
};
void EZ;
