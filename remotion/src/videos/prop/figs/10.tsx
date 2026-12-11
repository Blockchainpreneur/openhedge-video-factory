// PROP v1 · 10_survivor — the one survivor: the Nasdaq opening range breakout; its year-by-year record; the simulator checks; the limits.
// Printed numbers (SRC.orb or spoken): 86% · 100% · 14-year lives · 5 / 10 / 15 / 30 / 45 / 60 min · per year 2020 −$6,115, 2021 +$1,295,
// 2022 +$7,318, 2023 +$3,009, 2024 +$4,931, 2025 +$4,136, 2026 −$6,369 (so far). The intraday line and the box are illustrative geometry.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, money, DotField, PropPath, Reset, Coin, Bells, Link, TickRing } from "../motifs";
import { QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { SRC } from "../data";
import { pop, FIRMS } from "./09";

const O = SRC.orb;
const Sc: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; o?: number }> = ({ x, y, s, children, o = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
const Check: React.FC<{ x: number; y: number; e: number; r?: number; c?: string }> = ({ x, y, e, r = 24, c = POS }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * e})`} opacity={c01(e * 2)}><circle r={r} fill={c} />
    <path d={`M${-r * 0.45},${r * 0.02} L${-r * 0.1},${r * 0.38} L${r * 0.5},${-r * 0.36}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ── the schematic intraday line (deterministic): quiet first minutes, then a break above the range and a drift to the close.
const X0 = 220, X1 = 1700, NP = 160, BOXN = 22;
const DAY = (() => { const R = rng(41); let v = 0; const out: [number, number][] = [];
  for (let i = 0; i <= NP; i++) { const g = (R() + R() + R() - 1.5) * 2; v += g * (i < BOXN ? 9 : 7) + (i >= BOXN ? 2.6 : 0); out.push([X0 + (i / NP) * (X1 - X0), 560 - v]); } return out; })();
const HI = Math.min(...DAY.slice(0, BOXN + 1).map((p) => p[1])), LO = Math.max(...DAY.slice(0, BOXN + 1).map((p) => p[1]));
const BRK = Math.max(BOXN + 1, DAY.findIndex((p, i) => i > BOXN && p[1] < HI));
const BX1 = DAY[BOXN][0];

// ── orb/box/break · nasdaq logo (act) + the intraday line; the first-minutes box with its high and low; the breakout arrow; hold to close.
//    b = [opening, nasdaq, high, low, first, open, trade, breaks]
export const Orb10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const e = rp(t, 0.2, 2.4, EIO); const k = Math.max(1, Math.round(NP * e)); const bx = rp(t, b[4] - 0.2, 0.5);
  const hi = rp(t, b[2] - 0.1, 0.5, EIO), lo = rp(t, b[3] - 0.1, 0.5, EIO); const br = rp(t, b[7] - 0.2, 0.4); const bp = DAY[BRK];
  return <Svg>
    <Pill x={960} y={240} s="opening range breakout" size={36} o={rp(t, b[0], 0.35)} />
    <line x1={X0} x2={X1} y1={800} y2={800} stroke={W(0.35)} strokeWidth={1.3} />
    <g opacity={rp(t, b[5] - 0.1, 0.4)}><line x1={X0} x2={X0} y1={790} y2={812} stroke="#fff" strokeWidth={2} /><Lb x={X0} y={850} s="open" size={30} c="#fff" /></g>
    <g opacity={rp(t, 0.5, 0.4)}><line x1={X1} x2={X1} y1={790} y2={812} stroke={W(0.6)} strokeWidth={2} /><Lb x={X1} y={850} s="close" size={30} c={W(0.75)} /></g>
    <rect x={X0} y={HI} width={(BX1 - X0) * bx} height={LO - HI} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={2} opacity={bx} />
    <Lb x={(X0 + BX1) / 2} y={LO + 50} s="first minutes" size={30} c={C.peach} o={bx} />
    <line x1={X0} x2={lerp(X0, X1, hi)} y1={HI} y2={HI} stroke={POS} strokeWidth={2} strokeDasharray="10 8" />
    <Lb x={X0 - 16} y={HI + 10} s="high" size={30} c={POS} a="end" o={hi} />
    <line x1={X0} x2={lerp(X0, X1, lo)} y1={LO} y2={LO} stroke={NEG} strokeWidth={2} strokeDasharray="10 8" />
    <Lb x={X0 - 16} y={LO + 10} s="low" size={30} c={NEG} a="end" o={lo} />
    <path d={path(DAY.slice(0, k + 1))} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={9} strokeLinejoin="round" />
    <path d={path(DAY.slice(0, k + 1))} fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
    {br > 0 && <Glow d={path(DAY.slice(BRK, k + 1))} c={POS} sw={2.6} e={rp(t, b[7], 1.0, EIO)} />}
    {br > 0 && <g opacity={br} transform={`translate(${bp[0]},${bp[1] - 30 - 20 * br})`}><path d="M0,40 V-40 M-22,-16 L0,-40 L22,-16" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
    <Rings x={bp[0]} y={bp[1]} t={t} at={b[7]} c={POS} R={240} n={2} />
    <Pill x={bp[0] + 40} y={bp[1] - 140} s="trade the break" bg={POS} size={32} o={rp(t, b[6] - 0.1, 0.35)} />
  </Svg>;
};

// ── lives/p86 · REVEAL: two fields of the 14-year lives — 86% and 100% in profit — linked "to"; mini ORB glyph feeding them.
//    b = [prop, p86, 86-land, hundred, percent, fourteen]
export const Lives10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v1 = Math.round(count(t, b[1], Math.max(0.5, b[2] - b[1]), O.livesLo)); const v2 = Math.round(count(t, b[3] - 0.1, 0.6, O.livesHi, O.livesLo));
  return <Svg>
    <Pill x={960} y={140} s="prop simulation" size={34} o={rp(t, b[0] - 0.1, 0.35)} />
    <Lb x={960} y={215} s="14-year lives" size={34} c="#fff" o={rp(t, b[5] - 0.1, 0.35)} />
    <rect x={150} y={150} width={110} height={70} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={1.8} opacity={0.7} />
    <path d="M150,210 L190,170 L230,200 L260,160 L330,110" fill="none" stroke={POS} strokeWidth={2.4} opacity={0.7} />
    <Link t={t} a={[300, 240]} b={[470, 330]} e={rp(t, 0, 0.6)} c={W(0.5)} curve={20} />
    <Rings x={560} y={470} t={t} at={b[1]} c={POS} R={330} n={3} />
    <DotField t={t} n={400} win={O.livesLo / 100} x={560} y={470} r={220} e={rp(t, 0, 1.4, EIO)} eCol={rp(t, b[1] - 0.1, 0.5)} />
    <DotField t={t} n={400} win={O.livesHi / 100} x={1360} y={470} r={220} e={rp(t, b[3] - 0.4, 1.0, EIO)} eCol={rp(t, b[3] - 0.1, 0.5)} />
    <Link t={t} a={[800, 470]} b={[1120, 470]} e={rp(t, b[3] - 0.4, 0.5)} c={POS} curve={-50} dots={5} />
    <Lb x={960} y={410} s="to" size={40} c={W(0.85)} o={rp(t, b[3] - 0.3, 0.3)} />
    <Sc x={560} y={760} s={pop(t, b[2], 0.3)}><Big x={560} y={800} s={t >= b[1] - 0.05 ? `${v1}%` : ""} size={120} c={POS} /></Sc>
    <Sc x={1360} y={760} s={pop(t, b[3] + 0.5, 0.3)}><Big x={1360} y={800} s={t >= b[3] - 0.1 ? `${v2}%` : ""} size={120} c={POS} /></Sc>
    <Lb x={960} y={870} s="of lives in profit" size={30} c={W(0.8)} o={rp(t, b[4], 0.35)} />
  </Svg>;
};

// ── ranges · POP_BUBBLE_MULTI: six opening ranges (box width ∝ minutes) pop in with mint checks; "5" on "five", "60" on "sixty".
//    b = [held, five, sixty]
export const Ranges10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [300, 560, 820, 1080, 1340, 1600]; const KW = 200 / 60;
  return <Svg>
    <Pill x={960} y={180} s="every range held" bg={POS} size={36} o={rp(t, b[0] - 0.1, 0.35)} />
    {O.rangesMin.map((m, i) => { const e = rp(t, i * 0.13, 0.35); const w = Math.max(22, m * KW); const hl = (i === 0 && t >= b[1]) || (i === 5 && t >= b[2]);
      return <g key={m} opacity={e}>
        <Sc x={xs[i]} y={450} s={pop(t, i * 0.13, 0.4) * (hl ? pop(t, i === 0 ? b[1] : b[2], 0.3) : 1)}>
          <rect x={xs[i] - w / 2} y={380} width={w} height={140} fill={C.peach} fillOpacity={hl ? 0.22 : 0.1} stroke={hl ? "#fff" : C.peach} strokeWidth={hl ? 3 : 1.8} />
          <path d={`M${xs[i] + w / 2},${400} l40,-50`} fill="none" stroke={POS} strokeWidth={2.4} strokeLinecap="round" />
        </Sc>
        <Big x={xs[i]} y={640} s={`${m}`} size={hl ? 80 : 60} c={hl ? "#fff" : W(0.85)} />
        <Lb x={xs[i]} y={685} s="min" size={30} c={W(0.7)} />
        <Check x={xs[i]} y={770} e={rp(t, 0.15 + i * 0.13, 0.35)} />
      </g>; })}
    <Link t={t} a={[xs[0] + 30, 770]} b={[xs[5] - 30, 770]} e={rp(t, b[1], Math.max(0.3, b[2] - b[1]), EIO)} c={POS} curve={60} dots={6} />
  </Svg>;
};

// ── signup · "before anyone signs up for five accounts": five account paths, a coral pause.  b = [five, tomorrow]
export const Signup10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {[0, 1, 2, 3, 4].map((i) => <PropPath key={i} t={t} x={300 + i * 330} y={470} w={260} h={260} vol={1.4} seed={31 + i} e={rp(t, b[0] - 0.4 + i * 0.1, 2.0)} o={rp(t, b[0] - 0.5 + i * 0.1, 0.4)} walls={0.7} steps={90} />)}
  <Pill x={960} y={220} s="5 accounts" size={38} o={rp(t, b[0] - 0.1, 0.3)} />
  <g opacity={rp(t, b[1] - 0.1, 0.35)} transform="translate(960,760)"><circle r={56} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={3} />
    <line x1={-14} x2={-14} y1={-22} y2={22} stroke={NEG} strokeWidth={8} strokeLinecap="round" /><line x1={14} x2={14} y1={-22} y2={22} stroke={NEG} strokeWidth={8} strokeLinecap="round" /></g>
  <Lb x={960} y={870} s="before you sign up" size={32} c="#fff" o={rp(t, 0.1, 0.35)} />
</Svg>;

// ── years…k6369 · per micro contract, year by year. One spec: 2020 drops (pill_down), 2021–25 pour in (coins), 2026 "so far" crashes.
//    b = [year-by-year, y20, minus20, land20, y21, every, y25(2025 word), y26, sofar, k6369, land26]
const YRS = [2020, 2021, 2022, 2023, 2024, 2025, 2026] as const;
const YV = YRS.map((y) => O.perYear[y]);
const YXS = YRS.map((_, i) => 300 + i * 220);
export const YearBars: React.FC<{ t: number; e: number[]; n?: number[]; x0?: number; dx?: number; zy?: number; k?: number; vals?: boolean; cur?: number; yearSize?: number; o?: number }> =
  ({ t, e, n, x0 = 300, dx = 220, zy = 470, k = 0.044, vals = true, cur = -1, yearSize = 32, o = 1 }) => <g opacity={o}>
  <line x1={x0 - dx * 0.6} x2={x0 + dx * 6.6} y1={zy} y2={zy} stroke={W(0.55)} strokeWidth={1.5} />
  {YRS.map((y, i) => { const v = YV[i]; const ee = e[i]; const h = Math.abs(v) * k * ee; const x = x0 + i * dx; const c = v >= 0 ? POS : NEG; const pos = v >= 0;
    const shown = n ? n[i] : Math.abs(v); const dim = cur >= 0 && i !== cur ? 0.55 : 1;
    return <g key={y} opacity={dim}>
      <Lb x={x} y={pos ? zy + 44 : zy - 22} s={`${y}`} size={yearSize} c={W(0.8)} />
      {i === 6 && <rect x={x - dx * 0.25} y={zy} width={dx * 0.5} height={Math.abs(v) * k} fill="none" stroke={W(0.3)} strokeDasharray="6 8" strokeWidth={1.4} opacity={1 - ee} />}
      {ee > 0 && <rect x={x - dx * 0.25} y={pos ? zy - h : zy} width={dx * 0.5} height={h} fill={c} fillOpacity={0.18} stroke={c} strokeWidth={i === cur ? 3 : 2} />}
      {vals && ee > 0 && <Big x={x} y={pos ? zy - h - 22 : zy + h + 62} s={pos ? money(shown, "+") : money(-shown)} size={i === cur ? 60 : 46} c={c} />}
    </g>; })}
</g>;
export const Years10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const st = [b[4] + 0.2, b[4] + 1.0, b[4] + 1.8, b[4] + 2.6, b[6] - 0.3];
  const e = [rp(t, b[1], 0.6, EIO), ...st.map((s) => rp(t, s, 0.7, EIO)), rp(t, b[9], 1.0, EIO)];
  const n = YV.map((v) => Math.abs(v)); n[0] = Math.round(count(t, b[2], b[3] - b[2], Math.abs(YV[0]))); n[6] = Math.round(count(t, b[9], b[10] - b[9], Math.abs(YV[6])));
  const cur = t >= b[7] ? 6 : t >= b[4] ? -1 : t >= b[1] ? 0 : -1; const sx = shake(t, b[9], 20);
  return <Svg>
    <Pill x={420} y={160} s="per micro contract" size={32} o={rp(t, 0.1, 0.35)} />
    <g opacity={rp(t, b[0] - 0.4, 0.5)} transform={`translate(${sx},0)`}>
      <YearBars t={t} e={e} n={n} cur={cur} />
      {/* coins pouring into each growing 2021–25 bar */}
      {st.map((s, i) => { const x = YXS[i + 1]; return [0, 1, 2].map((k) => { const u = (t - s - k * 0.18) / 0.6; if (u <= 0 || u >= 1) return null;
        const top = 470 - YV[i + 1] * 0.044; return <circle key={`${i}${k}`} cx={x + (k - 1) * 18} cy={lerp(60, top, u)} r={8} fill={GOLD} opacity={1 - u * 0.5} />; }); })}
      <g opacity={rp(t, b[5] - 0.1, 0.4) * (t >= b[7] ? 0.5 : 1)}>
        <path d={`M${YXS[1] - 50},560 V585 H${YXS[5] + 50} V560`} fill="none" stroke={POS} strokeWidth={2} />
        <Lb x={(YXS[1] + YXS[5]) / 2} y={630} s="made money every year" size={30} c={POS} />
      </g>
      <Pill x={YXS[6]} y={300} s="so far" size={32} o={rp(t, b[8] - 0.1, 0.35)} />
      <Rings x={YXS[6]} y={470 + 280} t={t} at={b[9]} c={NEG} R={360} n={3} />
      <Rings x={YXS[0]} y={470 + 269} t={t} at={b[1]} c={NEG} R={220} n={2} />
    </g>
  </Svg>;
};

// ── assume/memo · the bars shrink to the left; a 14-year ring at the right that keeps re-using the good years (mint arcs);
//    SCRATCH: 2026 flashes coral, the loop link is crossed, "not signed off".  b = [fourteen, assumes, good, memo(0-based), signed]
export const Assume10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const m = rp(t, b[3], 0.3); const sx = shake(t, b[3], 16); const ring = rp(t, b[0] - 0.2, 0.8, EIO); const good = rp(t, b[2] - 0.1, 1.4, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <YearBars t={t} e={[1, 1, 1, 1, 1, 1, 1]} x0={170} dx={110} zy={480} k={0.03} vals={false} yearSize={28} cur={t >= b[3] ? 6 : -1} />
      {m > 0 && <rect x={170 + 6 * 110 - 34} y={472} width={68} height={6369 * 0.03 + 16} fill="none" stroke={NEG} strokeWidth={4 * (1 - rp(t, b[3] + 0.3, 0.8)) + 1} rx={6} />}
      <Pill x={500} y={170} s="good years" bg={POS} size={30} o={rp(t, b[2] - 0.1, 0.35)} />
    </g>
    <TickRing x={1380} y={480} r={230} t={t} n={14} major={1} c={W(0.6)} e={ring} spin={3} />
    {Array.from({ length: 14 }, (_, i) => { const a0 = -Math.PI / 2 + (i / 14) * Math.PI * 2 + 0.06, a1 = a0 + (Math.PI * 2) / 14 - 0.12; const ei = c01(good * 14 - i);
      const P = (a: number) => `${1380 + Math.cos(a) * 270},${480 + Math.sin(a) * 270}`;
      return ei > 0 ? <path key={i} d={`M${P(a0)} A270,270 0 0 1 ${P(a0 + (a1 - a0) * ei)}`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" opacity={0.85} /> : null; })}
    <Big x={1380} y={500} s="14" size={110} o={ring} />
    <Lb x={1380} y={560} s="years · simulated" size={30} c={W(0.75)} o={ring} />
    <Link t={t} a={[620, 190]} b={[1150, 330]} e={rp(t, b[2] - 0.2, 0.6)} c={POS} curve={-60} dots={5} />
    <Pill x={1380} y={840} s="assumes they come back" size={32} o={rp(t, b[1] - 0.1, 0.35)} />
    {m > 0 && <g opacity={m}><path d="M890,320 L950,380 M950,320 L890,380" stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      <Sc x={830} y={740} s={pop(t, b[4], 0.35)}><Pill x={830} y={740} s="2026: not signed off" bg={NEG} size={34} o={rp(t, b[4] - 0.3, 0.3)} /></Sc></g>}
    <Rings x={170 + 660} y={560} t={t} at={b[3]} c={NEG} R={300} n={2} />
  </Svg>;
};

// ── checks · the simulator (ring) linked to a checklist; each check pops on its blip_confirm cue.
//    b = [twice, separately, cent(cue), centWord, hand(cue), handWord, realorder(cue), sameway]
export const Checks10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const rows = [{ s: "Topstep rules × 2", at: b[0] - 0.1, ck: b[2] }, { s: "every firm · by hand", at: b[4], ck: b[4] }, { s: "real history · real order", at: b[6], ck: b[6] }];
  const RY = [330, 520, 710]; const sep = rp(t, b[1] - 0.1, 0.6, EIO);
  return <Svg>
    <TickRing x={340} y={520} r={120} t={t} n={60} major={5} c={W(0.6)} spin={10} e={rp(t, 0, 0.8)} />
    <circle cx={340} cy={520} r={80} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={1.6} />
    <Lb x={340} y={530} s="sim" size={34} c="#fff" />
    <Lb x={340} y={700} s="the simulator" size={30} c={W(0.8)} o={rp(t, 0.4, 0.3)} />
    {rows.map((r, i) => { const e = rp(t, r.at, 0.4); return <g key={i} opacity={e}>
      <Link t={t} a={[460, 520]} b={[720, RY[i]]} e={e} c={W(0.5)} curve={(i - 1) * -40} dots={3} />
      <circle cx={760} cy={RY[i]} r={26} fill="none" stroke={W(0.6)} strokeWidth={2} />
      <Check x={760} y={RY[i]} e={rp(t, r.ck, 0.3)} r={28} />
      {t >= r.ck && <Rings x={760} y={RY[i]} t={t} at={r.ck} c={POS} R={140} n={2} />}
      <Lb x={820} y={RY[i] + 12} s={r.s} size={40} a="start" c="#fff" />
    </g>; })}
    {/* row 1: two separate code columns that agree */}
    <g opacity={rp(t, b[0], 0.4)}>{[0, 1].map((k) => { const x = 1500 + (k ? 1 : -1) * lerp(40, 110, sep);
      return <g key={k}><rect x={x - 45} y={RY[0] - 90} width={90} height={110} rx={10} fill="none" stroke={W(0.6)} strokeWidth={1.6} />
        {[0, 1, 2, 3].map((j) => <line key={j} x1={x - 30} x2={x - 30 + 60 * rp(t, b[0] + 0.2 + j * 0.12 + k * 0.1, 0.4)} y1={RY[0] - 66 + j * 22} y2={RY[0] - 66 + j * 22} stroke={W(0.45)} strokeWidth={2} />)}</g>; })}
      <Big x={1500} y={RY[0] - 14} s="=" size={70} c={POS} o={rp(t, b[2], 0.3)} />
      <Pill x={1500} y={RY[0] + 70} s="to the cent" bg={POS} size={30} o={rp(t, b[3] - 0.1, 0.3)} />
    </g>
    {/* row 2: worked examples, dots ticked */}
    <g opacity={rp(t, b[5] - 0.6, 0.4)}>{[0, 1, 2, 3, 4].map((k) => <Check key={k} x={1380 + k * 70} y={RY[1] + 60} e={rp(t, b[5] - 0.6 + k * 0.12, 0.3)} r={16} />)}</g>
    {/* row 3: real order → same direction arrows */}
    <g opacity={rp(t, b[7] - 0.2, 0.4)}>{[0, 1, 2].map((k) => <path key={k} d={`M${1380 + k * 120},${RY[2] + 70} l70,-30 m-18,-6 l18,6 l-8,17`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />)}</g>
  </Svg>;
};

// ── limits · two honest limits: the step to a live account (dashed, not modelled); one commission for every firm.
//    b = [live, modelled, costs, commission]
export const Limits10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const NX = [520, 960, 1400]; const NL = ["evaluation", "funded", "live"]; const ce = rp(t, b[2] - 0.1, 0.5);
  return <Svg>
    <Pill x={960} y={130} s="limits" size={36} o={rp(t, 0, 0.3)} />
    {NX.map((x, i) => { const e = rp(t, b[0] - 0.3 + i * 0.2, 0.4); const live = i === 2;
      return <g key={i} opacity={e}>
        <circle cx={x} cy={300} r={58} fill="rgba(4,9,13,0.6)" stroke={live ? W(0.5) : "#fff"} strokeWidth={live ? 1.8 : 2.2} strokeDasharray={live ? "8 8" : undefined} />
        <Lb x={x} y={400} s={NL[i]} size={32} c={live ? W(0.7) : "#fff"} />
        {i < 2 && <Link t={t} a={[x + 66, 300]} b={[NX[i + 1] - 66, 300]} e={e} c={i === 1 ? W(0.35) : W(0.7)} dots={i === 1 ? 0 : 3} />}
      </g>; })}
    <Sc x={1400} y={470} s={pop(t, b[1], 0.3)}><Pill x={1400} y={470} s="not modelled" size={30} o={rp(t, b[1] - 0.1, 0.3)} /></Sc>
    {FIRMS.map((f, i) => { const x = [330, 750, 1170, 1590][i]; return <g key={f} opacity={ce}>
      <Pill x={x} y={600} s={f} size={f.length > 16 ? 28 : 30} />
      <Link t={t} a={[x, 630]} b={[960, 760]} e={ce} c={W(0.55)} curve={(i - 1.5) * 15} dots={3} />
    </g>; })}
    <g opacity={rp(t, b[3] - 0.2, 0.35)}><circle cx={960} cy={790} r={34} fill="none" stroke={GOLD} strokeWidth={2.4} /><Lb x={960} y={803} s="$" size={36} c={GOLD} /></g>
    <Pill x={1240} y={790} s="same commission" size={30} o={rp(t, b[3] - 0.1, 0.3)} />
  </Svg>;
};

// ── hook/how · back to the coin; then coin vs the mix bell with the "?" between.  b = [coin, how, diversification]
export const Hook10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const m = rp(t, b[1] - 0.2, 0.8, EIO); const cx = lerp(960, 520, m);
  return <Svg>
    <Coin x={cx} y={450} t={t} r={lerp(130, 100, m)} e={rp(t, 0, 0.5)} />
    <Rings x={cx} y={450} t={t} at={b[0]} c={GOLD} R={300} n={2} />
    <Pill x={cx} y={640} s="a coin" bg={GOLD} size={34} o={rp(t, b[0] - 0.1, 0.3)} />
    <g opacity={m}><Bells t={t} x={1400} y={560} w={560} h={260} mu={-0.4} narrow={1} col={NEG} labels={false} /></g>
    <Pill x={1400} y={640} s="diversification" size={34} o={rp(t, b[2] - 0.1, 0.3)} />
    <QMark t={t} x={960} y={420} size={240} at={b[1]} fs={false} />
    <Reset x={960} y={780} t={t} s={0.55} e={m} />
  </Svg>;
};
