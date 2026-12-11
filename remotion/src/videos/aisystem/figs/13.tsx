// AISYSTEM v1 · 13_habits — Q6 "What did it really learn?": v2's 264 trades were ALL buys (0 sells) → "never bet against America" (Buffett, no OpenHedge here);
// it skipped the 10:01 open (under 4% of its trades vs 20% of the chances, TO SCALE), picked calm moments (avg stop 67 vs 87 pts, TO SCALE);
// the one-line copy "buy 11–2 if calm" = 1,655 trades, −$60,135; it learned something a one-liner can't fake (the grid relights, the Door glimmers).
// Printed numbers: 264, 0, 10:01…2:01, under 4%, 20%, 67 pts, 87 pts, 11–2, 1,655, −$60,135 (SRC.q6). No input count is printed (765 vs 773 frame). Waves are schematic (labels only).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, count, sm, Glow, dr, Door, Toll, DayRing, InputGrid, Strike, SLOT_MIN } from "../motifs";
import { QMark } from "../story";
import { PersonBadge } from "../../gpt2/media";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { V2Tag } from "./12";
import { SRC } from "../data";

const Q = SRC.q6;
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const CODE = "buy 11–2 if calm";

/** one thin up-arrow (a buy). */
const Up: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; sw?: number }> = ({ x, y, s = 10, c = POS, o = 1, sw = 2 }) =>
  <path d={`M${x},${y + s} L${x},${y - s} M${x - s * 0.6},${y - s * 0.35} L${x},${y - s} L${x + s * 0.6},${y - s * 0.35}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/** schematic wave (no values): amplitude a, centre y, from x0 to x1. */
const wave = (x0: number, x1: number, y: number, a: number, t: number, f = 0.025, sp = 2) =>
  Array.from({ length: 121 }, (_, i) => { const x = lerp(x0, x1, i / 120); const yy = y + a * (Math.sin(x * f + t * sp) * 0.7 + Math.sin(x * f * 2.3 - t * sp * 1.4) * 0.3); return `${i ? "L" : "M"}${x.toFixed(1)},${yy.toFixed(1)}`; }).join(" ");

/** Ladder children (s6 lit): reveal rings + pulses on "really" / "learn". b = [really, learn] */
export const Open13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0} c={C.peach} R={620} n={4} />
  <Halo x={560} y={500} t={t} at={0.05} c={C.peach} r0={360} R={160} />
  <TickRing x={560} y={500} r={440} t={t} n={120} major={10} c={W(0.22)} spin={3} e={rp(t, 0.1, 1)} />
  {t >= b[0] && <Pulse x={560} y={500} t={t} at={b[0]} c={C.peach} R={300} n={3} />}
  {t >= b[1] && <Halo x={560} y={500} t={t} at={b[1]} c="#fff" r0={70} R={140} />}
</g>;

// ── insult → open · the grid dims; 264 mint up-arrows vs an empty coral "0 sells" slot; conc: the arrows merge into ONE arrow; usa pill slams; buff = Buffett (shutter).
// b = [insulting, buys, two, s64, buysW, zero, sells, conc, usa, america, buff, free]
export const Buys13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [insulting, buys, two, s64, buysW, zero, sells, conc, usa, america, buff, free] = b;
  const N = Q.buys; const AX = 1300, AY = 380, cols = 24, st = 26; const mg = rp(t, conc, 0.9, EIO);
  const n264 = Math.round(count(t, two, Math.max(0.6, s64 - two + 0.45), N));
  const flash = t >= buff && t < buff + 0.18 ? 1 - (t - buff) / 0.18 : 0;
  return <>
    <Svg>
      <TickRing x={960} y={470} r={560} t={t} n={180} major={15} c={W(0.1)} spin={1.2} />
      {/* the machine, dimming */}
      <InputGrid t={t} x={430} y={420} cols={30} cell={10} gap={4} o={rp(t, 0, 0.4) * lerp(1, 0.28, rp(t, insulting, 1.2, EIO))} />
      <Pop x={430} y={700} t={t} at={insulting - 0.1} out={conc}><Pill x={430} y={700 + drift(t, 0, 3)} s="almost insulting" size={36} /></Pop>
      {/* 264 buys */}
      {t >= buys - 0.05 && Array.from({ length: N }, (_, i) => { const cx = AX - ((cols - 1) * st) / 2 + (i % cols) * st, cy = AY - ((Math.ceil(N / cols) - 1) * st) / 2 + Math.floor(i / cols) * st;
        const pop = c01((t - buys - (i / N) * 1.3) / 0.18); if (pop <= 0) return null; const x = lerp(cx, AX, mg), y = lerp(cy, AY, mg);
        return <Up key={i} x={x} y={y + drift(t, i * 0.3, 1.5)} s={9 * pop} o={(0.55 + 0.45 * Math.sin(t * 3 + i * 0.4)) * (1 - 0.85 * mg)} />; })}
      {t >= buys && t < buys + 1.2 && <Pulse x={AX} y={AY} t={t} at={buys} c={POS} R={420} n={2} />}
      {/* the merged arrow */}
      {mg > 0 && <g transform={`translate(${AX},${AY}) scale(${0.3 + 0.7 * mg})`} opacity={mg}>
        <Glow d="M0,130 L0,-130 M-80,-48 L0,-130 L80,-48" c={POS} sw={4} e={mg} />
      </g>}
      {mg > 0 && <Link x1={650} y1={420} x2={AX - 120} y2={AY + 20} t={t} at={conc + 0.2} d={0.6} c={POS} bend={-0.12} />}
      {/* counters */}
      <g opacity={1 - rp(t, conc, 0.4)}>
        {t >= two - 0.1 && <Big x={1130} y={720} s={String(n264)} size={120} c={POS} />}
        {t >= s64 + 0.45 && t < s64 + 1.4 && <WHalo x={1130} y={680} w={260} h={110} t={t} at={s64 + 0.45} c={POS} R={70} />}
        <Pop x={1130} y={800} t={t} at={buysW - 0.1}><Pill x={1130} y={800} s="buys" bg={POS} size={38} /></Pop>
        {t >= zero - 0.05 && <g transform={`translate(1560,680) scale(${slam(t, zero)}) translate(-1560,-680)`}>
          <rect x={1480} y={610} width={160} height={140} rx={12} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="7 7" />
          <Big x={1560} y={722} s="0" size={120} c={NEG} /></g>}
        {t >= zero && t < zero + 0.7 && <Rings x={1560} y={680} t={t} at={zero} c={NEG} R={220} n={2} />}
        <Pop x={1560} y={800} t={t} at={sells - 0.15}><Pill x={1560} y={800} s="sells" bg={NEG} size={38} /></Pop>
      </g>
      {/* usa */}
      {t >= usa && <g transform={`translate(${AX - 160},710) scale(${slam(t, usa)}) translate(${-AX + 160},-710)`}><Pill x={AX - 160} y={710} s="never bet against America" size={42} /></g>}
      {t >= usa && <Rings x={AX - 160} y={710} t={t} at={usa} c="#fff" R={380} n={3} />}
      {t >= america && <Pulse x={AX} y={AY} t={t} at={america} c={POS} R={300} n={2} />}
      {/* Buffett: shutter flash ring */}
      {t >= buff && <Rings x={1640} y={330} t={t} at={buff} c="#fff" R={260} n={3} />}
      {flash > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.22 * flash} />}
      <Pop x={1640} y={600} t={t} at={free - 0.2}><Chip x={1640} y={600 + drift(t, 1, 3)} s="for free" t={t} size={34} on={1} c={C.peach} /></Pop>
      <V2Tag t={t} />
    </Svg>
    <PersonBadge slug="warren-buffett" name="Warren Buffett" t={t} at={buff - 0.15} x={1640} y={330} r={120} />
  </>;
};

// ── open → calm · the trading day: the hand ticks to 10:01, the open is skipped (struck, chaos ring); bars TO SCALE: under 4% of its trades vs 20% of the chances.
// b = [skipped, ten, opening, chaos, p4, four, trades, p20, twenty, chances]
export const Open10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [skipped, ten, opening, chaos, p4, four, trades, p20, twenty, chances] = b;
  const RX = 520, RY = 460, R = 230; const A = (m: number) => -Math.PI / 2 + (m / 390) * Math.PI * 2;
  const tick = Math.floor(c01(t / Math.max(0.6, ten)) * 31); const hand = t < ten ? tick : 31;
  const sx = RX + Math.cos(A(SLOT_MIN[0])) * (R + 22), sy = RY + Math.sin(A(SLOT_MIN[0])) * (R + 22);
  const X0 = 1030, PX = 30; const g4 = rp(t, p4, 0.6, EIO), g20 = rp(t, p20, 0.7, EIO);
  return <Svg>
    <DayRing t={t} x={RX} y={RY} r={R} e={rp(t, 0, 0.5)} slots={rp(t, 0.05, 0.6)} skip={rp(t, opening, 0.3)} hand={hand} />
    {t < ten + 0.3 && <Pulse x={RX} y={RY} t={t} at={0} c={GOLD} R={260} n={2} />}
    {/* chaos at the open */}
    {t >= chaos - 0.1 && <g opacity={rp(t, chaos - 0.1, 0.3) * (1 - 0.6 * rp(t, p4, 0.5))}>
      <path d={Array.from({ length: 37 }, (_, i) => { const a = (i / 36) * Math.PI * 2; const rr = 30 + (i % 2 ? 9 : -4) + 3 * Math.sin(t * 13 + i); return `${i ? "L" : "M"}${(sx + Math.cos(a) * rr).toFixed(1)},${(sy + Math.sin(a) * rr).toFixed(1)}`; }).join(" ")} fill="none" stroke={NEG} strokeWidth={2} />
    </g>}
    {t >= opening && t < opening + 0.8 && <Rings x={sx} y={sy} t={t} at={opening} c={W(0.8)} R={90} n={2} />}
    <Pop x={RX} y={850} t={t} at={skipped - 0.1}><Pill x={RX} y={850} s="skips the open" size={34} /></Pop>
    {/* bars to scale */}
    <line x1={X0} x2={X0} y1={250} y2={600} stroke={W(0.6)} strokeWidth={2} opacity={rp(t, p4 - 0.3, 0.4)} />
    <Lb x={X0} y={640} s="0%" size={28} c={W(0.6)} o={rp(t, p4 - 0.3, 0.4)} />
    <line x1={X0 + 20 * PX} x2={X0 + 20 * PX} y1={250} y2={600} stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="4 7" opacity={rp(t, p20, 0.4)} />
    {t >= p4 - 0.05 && <g>
      <Lb x={X0} y={292} s="of its trades" size={32} c={W(0.8)} a="start" o={rp(t, trades - 0.1, 0.3)} />
      <rect x={X0} y={310} width={Q.openShare * PX * g4} height={56} rx={4} fill={POS} fillOpacity={0.22} stroke={POS} strokeWidth={2.4} />
      <path d={`M${X0 + Q.openShare * PX * g4 + 6},318 l-10,20 l10,20`} fill="none" stroke={POS} strokeWidth={2} opacity={g4} />
      {t >= four - 0.1 && <g transform={`translate(${X0 + 150},350) scale(${slam(t, four - 0.1)}) translate(${-X0 - 150},-350)`}><Big x={X0 + 150} y={366} s={`under ${Q.openShare}%`} size={64} c={POS} a="start" /></g>}
    </g>}
    {t >= p20 - 0.05 && <g>
      <Lb x={X0} y={492} s="of the chances" size={32} c={W(0.8)} a="start" o={rp(t, chances - 0.2, 0.3)} />
      <rect x={X0} y={510} width={Q.openChance * PX * g20} height={56} rx={4} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={2.4} />
      {[1, 2, 3, 4].map((k) => <line key={k} x1={X0 + k * 4 * PX} x2={X0 + k * 4 * PX} y1={510} y2={566} stroke={W(0.3)} strokeWidth={1} opacity={g20} />)}
      {t >= twenty - 0.1 && <g transform={`translate(${X0 + 640},540) scale(${slam(t, twenty - 0.1)}) translate(${-X0 - 640},-540)`}><Big x={X0 + 624} y={566} s={`${Q.openChance}%`} size={64} c="#fff" a="start" /></g>}
      <Lb x={X0 + 300} y={620} s="1 slot of 5" size={28} c={W(0.6)} o={rp(t, chances, 0.4)} />
    </g>}
    <Link x1={sx + 40} y1={sy} x2={X0 - 10} y2={338} t={t} at={p4 + 0.1} d={0.5} c={POS} bend={-0.1} />
    {t >= p20 && t < p20 + 1 && <Pulse x={X0 + 300} y={538} t={t} at={p20} c="#fff" R={260} n={2} />}
    <V2Tag t={t} />
  </Svg>;
};

// ── calm → three · calm (mint, small) vs wild (peach, big) schematic waves; avg stop TO SCALE: 67 pts taken (mint) vs 87 pts skipped (white).
// b = [calmW, moments, s67, stop, s67w, points, s87, e87, skippedW]
export const Calm13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [calmW, moments, s67, stop, s67w, points, s87, e87, skippedW] = b;
  const sw = rp(t, 0, 0.9, EZ); const BY = 780, PP = 5; const xs = [1250, 1560];
  const v67 = count(t, s67, Math.max(0.6, points - s67), Q.stopTaken), v87 = count(t, s87, Math.max(0.6, e87 - s87 + 0.5), Q.stopSkipped);
  const h67 = v67 * PP, h87 = v87 * PP;
  return <Svg>
    <TickRing x={520} y={450} r={430} t={t} n={150} major={15} c={W(0.12)} spin={2} />
    {/* calm wave swells in on the cue */}
    <Glow d={wave(140, 900, 330, 16 * sw, t, 0.02, 1.4)} c={POS} sw={2.4} e={rp(t, 0, 0.8, EIO)} />
    {t < 1 && <Rings x={520} y={330} t={t} at={0} c={POS} R={520} n={3} />}
    <Pop x={520} y={250} t={t} at={calmW - 0.2}><Pill x={520} y={250 + drift(t, 0, 3)} s="calm · picked" bg={POS} size={36} /></Pop>
    <g opacity={0.75 * rp(t, moments - 0.3, 0.5)}><Glow d={wave(140, 900, 600, 70, t, 0.03, 3.2)} c={C.peach} sw={2} e={rp(t, moments - 0.3, 0.8, EIO)} /></g>
    <Pop x={520} y={480} t={t} at={moments}><Pill x={520} y={480 + drift(t, 1, 3)} s="wild · skipped" bg={C.peach} size={36} /></Pop>
    {/* stop bars to scale */}
    <line x1={1080} x2={lerp(1080, 1740, rp(t, s67 - 0.4, 0.5, EZ))} y1={BY} y2={BY} stroke={W(0.6)} strokeWidth={2} />
    <Pop x={1405} y={170} t={t} at={stop - 0.15}><Pill x={1405} y={170} s="average stop" size={38} /></Pop>
    {t >= s67 && <g>
      <rect x={xs[0] - 70} y={BY - h67} width={140} height={h67} rx={5} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2.4} />
      <line x1={xs[0] - 70} x2={xs[0] + 70} y1={BY - h67} y2={BY - h67} stroke="#fff" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
      <Big x={xs[0]} y={BY - h67 - 28} s={`${Math.round(v67)} pts`} size={68} c={POS} />
      <Lb x={xs[0]} y={BY + 46} s="taken" size={32} c={POS} />
    </g>}
    {t >= points && t < points + 0.9 && <WHalo x={xs[0]} y={BY - h67 - 50} w={240} h={80} t={t} at={points} c={POS} R={60} />}
    {t >= s87 && <g>
      <rect x={xs[1] - 70} y={BY - h87} width={140} height={h87} rx={5} fill="#fff" fillOpacity={0.08} stroke="#fff" strokeWidth={2.4} />
      <line x1={xs[1] - 70} x2={xs[1] + 70} y1={BY - h87} y2={BY - h87} stroke="#fff" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4 + 1)} />
      <Big x={xs[1]} y={BY - h87 - 28} s={`${Math.round(v87)} pts`} size={68} c="#fff" />
      <Lb x={xs[1]} y={BY + 46} s="skipped" size={32} c={W(0.85)} />
    </g>}
    {t >= e87 + 0.5 && t < e87 + 1.4 && <WHalo x={xs[1]} y={BY - h87 - 50} w={240} h={80} t={t} at={e87 + 0.5} c="#fff" R={60} />}
    <Link x1={905} y1={330} x2={xs[0] - 80} y2={BY - Q.stopTaken * PP + 40} t={t} at={s67 + 0.1} d={0.5} c={POS} bend={-0.1} />
    {t >= s87 && t < s87 + 1.2 && <Pulse x={520} y={600} t={t} at={s87} c={C.peach} R={380} n={2} />}
    {t >= skippedW && <Pulse x={xs[1]} y={BY - 200} t={t} at={skippedW} c={C.peach} R={200} n={2} />}
    <V2Tag t={t} />
  </Svg>;
};

// ── three → rule · three habit pills stack (buy · skip the open · only when calm); line: an empty one-line code frame + "?"; tried: "buy 11–2 if calm" types in.
// b = [three2, open, three3, calmW, line, copy, that, tried]
export const Three13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [three2, open, three3, calmW, line, copy, that, tried] = b;
  const rows = [{ s: "BUY", at: 0, y: 220 }, { s: "SKIP THE OPEN", at: three2, y: 350 }, { s: "ONLY WHEN CALM", at: three3, y: 480 }];
  const typed = t >= tried ? CODE.slice(0, Math.round(CODE.length * rp(t, tried + 0.05, 0.75, (x) => x))) : ""; const caret = Math.floor(t * 2.4) % 2 === 0;
  const fr = rp(t, line - 0.1, 0.45, EZ);
  return <Svg>
    <TickRing x={960} y={420} r={520} t={t} n={160} major={16} c={W(0.12)} spin={-1.5} />
    {rows.map((R, i) => <g key={i}>
      <Pop x={960} y={R.y} t={t} at={R.at}><g transform={`translate(0,${drift(t, i, 3)})`}>
        <Pill x={1020} y={R.y} s={R.s} size={46} bg={i === 0 ? POS : "#fff"} />
        {i === 0 && <Up x={640} y={R.y} s={34} c={POS} sw={4} />}
        {i === 1 && <g><circle cx={640} cy={R.y} r={36} fill="none" stroke={W(0.6)} strokeWidth={2} /><text x={640} y={R.y + 10} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={28} textDecoration="line-through">10:01</text>
          <Strike x={640} y={R.y} w={80} t={t} at={open} /></g>}
        {i === 2 && <path d={wave(590, 690, R.y, 8, t, 0.08, 2)} fill="none" stroke={POS} strokeWidth={2.4} />}
      </g></Pop>
      {t >= R.at && t < R.at + 0.8 && <Rings x={1020} y={R.y} t={t} at={R.at} c={i === 0 ? POS : "#fff"} R={300} n={2} />}
    </g>)}
    {t >= calmW && t < calmW + 1 && <Pulse x={1020} y={480} t={t} at={calmW} c={POS} R={260} n={2} />}
    {/* can one line copy that? */}
    {fr > 0 && <g opacity={fr} transform={`translate(0,${(1 - fr) * 40})`}>
      {t >= copy - 0.2 && dr("M1270,200 Q1300,200 1300,230 L1300,470 Q1300,500 1270,500 M1300,350 L1380,350 Q1440,350 1440,410 L1440,632", rp(t, copy - 0.2, 0.6, EIO), W(0.6), 2)}
      <rect x={470} y={640} width={980} height={120} rx={16} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.4} />
      <rect x={462} y={632} width={996} height={136} rx={20} fill="none" stroke={GOLD} strokeOpacity={0.15} strokeWidth={8} />
      <text x={510} y={720} fill={GOLD} fontFamily={mono} fontSize={56}>{typed}{caret ? "▍" : " "}</text>
      <Lb x={470} y={810} s="one line of code" size={30} c={GOLD} a="start" />
    </g>}
    {t >= line && t < tried + 0.2 && <g opacity={1 - rp(t, tried, 0.2)}><Big x={1580} y={760} s="?" size={150} c={C.peach} o={0.7 + 0.3 * Math.sin(t * 6)} /></g>}
    {t >= that && t < tried && <Pulse x={1580} y={710} t={t} at={that} c={C.peach} R={180} n={2} />}
    {t >= tried && t < tried + 1 && <WHalo x={960} y={700} w={980} h={120} t={t} at={tried} c={GOLD} R={70} />}
    <V2Tag t={t} />
  </Svg>;
};

// ── rule → some · the one-liner: DayRing slots 11/12/1/2 light on their words (10:01 stays skipped); rule2: a calm filter; n1655 ROLL 1,655 squares + counter;
// m60 pill_down: squares turn coral + "−$60,135" drops; humb: the code line is struck.
// b = [eleven, twelve, one, two, rule2, calmer, usual, n1655, f55, tradesW, m60, t35, humb]
export const OneLiner13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [eleven, twelve, one, two, rule2, calmer, usual, n1655, f55, tradesW, m60, t35, humb] = b;
  const lit = [0, rp(t, eleven, 0.3), rp(t, twelve, 0.3), rp(t, one, 0.3), rp(t, two, 0.3)];
  const D = Math.max(0.8, f55 - n1655 + 0.5); const n = Math.round(count(t, n1655, D, Q.oneLiner.trades)); const TX = 1350, TY = 560;
  const fo = 1 - rp(t, m60 - 0.3, 0.4); const sh = shake(t, humb, 12);
  return <Svg>
    <TickRing x={480} y={500} r={420} t={t} n={150} major={15} c={W(0.1)} spin={2} />
    {/* the code line (persistent, top) */}
    <g transform={`translate(${sh},0)`}>
      <rect x={470} y={44} width={760} height={96} rx={14} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.2} />
      <text x={505} y={110} fill={GOLD} fontFamily={mono} fontSize={46}>{CODE}</text>
      <Strike x={850} y={92} w={720} t={t} at={humb} />
    </g>
    <DayRing t={t} x={480} y={500} r={210} e={1} slots={1} skip={1} lit={lit} />
    {[eleven, twelve, one, two].map((a, i) => t >= a && t < a + 0.7 ? <Rings key={i} x={480 + Math.cos(-Math.PI / 2 + (SLOT_MIN[i + 1] / 390) * Math.PI * 2) * 250} y={500 + Math.sin(-Math.PI / 2 + (SLOT_MIN[i + 1] / 390) * Math.PI * 2) * 250} t={t} at={a} c={POS} R={120} n={2} /> : null)}
    {/* calm filter */}
    <g opacity={rp(t, rule2, 0.4) * fo}>
      <path d={wave(1000, 1700, 270, 30, t, 0.03, 2.4)} fill="none" stroke={W(0.35)} strokeWidth={1.8} />
      <line x1={1000} x2={1700} y1={248} y2={248} stroke={POS} strokeWidth={1.6} strokeDasharray="6 6" />
      <line x1={1000} x2={1700} y1={292} y2={292} stroke={POS} strokeWidth={1.6} strokeDasharray="6 6" />
      <rect x={1000} y={248} width={700} height={44} fill={POS} fillOpacity={0.06 + 0.03 * Math.sin(t * 3)} />
    </g>
    <Pop x={1350} y={190} t={t} at={calmer - 0.15} out={m60 - 0.3}><Pill x={1350} y={190} s="calmer than usual" bg={POS} size={32} /></Pop>
    {t >= usual && t < usual + 0.8 && <Pulse x={1350} y={270} t={t} at={usual} c={POS} R={200} n={2} />}
    {/* the four hours, spoken */}
    <g opacity={1 - rp(t, n1655 - 0.4, 0.4)}>{["11", "12", "1", "2"].map((h, i) => { const at = [eleven, twelve, one, two][i]; const e = rp(t, at - 0.05, 0.3); const x = 1110 + i * 160;
      return <g key={h}><circle cx={x} cy={520} r={62} fill="none" stroke={e > 0 ? POS : W(0.25)} strokeWidth={2.2} strokeDasharray={e > 0 ? undefined : "4 7"} />
        {e > 0 && <g transform={`translate(${x},520) scale(${slam(t, at)}) translate(${-x},-520)`}><Big x={x} y={552} s={h} size={88} c={POS} /></g>}</g>; })}
      <Lb x={1350} y={650} s="buy at · 4 of 5 slots" size={32} c={W(0.7)} o={rp(t, eleven, 0.4)} /></g>
    {/* 1,655 trades */}
    {t >= n1655 - 0.05 && <g>
      <Toll t={t} n={Q.oneLiner.trades} x={TX} y={TY} cols={55} cell={8} gap={3} lit={n / Q.oneLiner.trades} c="#fff" />
      {t >= m60 && <Toll t={t} n={Q.oneLiner.trades} x={TX} y={TY} cols={55} cell={8} gap={3} lit={rp(t, m60, 0.6, EIO)} c={NEG} />}
      <Big x={TX} y={830} s={`${n.toLocaleString("en-US")} trades`} size={72} c={t >= m60 ? NEG : "#fff"} />
      {t >= f55 + 0.5 && t < f55 + 1.4 && <WHalo x={TX} y={805} w={460} h={90} t={t} at={f55 + 0.5} c="#fff" R={60} />}
    </g>}
    {t >= m60 && <g transform={`translate(${TX},300) scale(${slam(t, m60)}) translate(${-TX},-300)`}>
      <Big x={TX} y={lerp(220, 336, rp(t, m60, 0.3, EZ))} s={sm(Q.oneLiner.v)} size={120} c={NEG} /></g>}
    {t >= m60 && <Rings x={TX} y={300} t={t} at={m60} c={NEG} R={420} n={3} />}
    <Pop x={960} y={190} t={t} at={humb - 0.05}><Pill x={960} y={190 + drift(t, 2, 2)} s="humbling" size={40} /></Pop>
    <V2Tag t={t} />
  </Svg>;
};

// ── some → end · the grid relights a little (something real), the one-liner ghost is struck ("can't fake"); hook: the Door glimmers + "?".
// b = [learned, oneliner, fake, hook, found, was]
export const Real13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [learned, oneliner, fake, hook, found, was] = b;
  const relight = rp(t, learned - 0.1, 1.2, EIO); const glim = t >= hook ? 0.18 + 0.12 * Math.sin((t - hook) * 7) : 0;
  return <Svg>
    <TickRing x={960} y={420} r={560} t={t} n={180} major={15} c={W(0.12)} spin={1.5} />
    <InputGrid t={t} x={860} y={410} cols={40} cell={12} gap={4} o={lerp(0.25, 0.75, relight)} />
    {relight > 0 && <Glow d="M520,240 L1200,240 L1200,580 L520,580 Z" c={POS} sw={2} e={relight} o={0.7} />}
    {t >= learned && t < learned + 1.2 && <Rings x={860} y={410} t={t} at={learned} c={POS} R={520} n={3} />}
    <Pop x={860} y={660} t={t} at={learned + 0.3}><Pill x={860} y={660 + drift(t, 0, 3)} s="something real" bg={POS} size={40} /></Pop>
    {/* the one-liner ghost */}
    <Pop x={700} y={790} t={t} at={oneliner - 0.15}><g>
      <rect x={420} y={750} width={560} height={76} rx={12} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} />
      <text x={450} y={802} fill={GOLD} fillOpacity={0.7} fontFamily={mono} fontSize={38}>{CODE}</text>
      <Strike x={700} y={788} w={520} t={t} at={fake} />
    </g></Pop>
    <Pop x={1180} y={790} t={t} at={fake}><Chip x={1180} y={790} s="can't fake it" t={t} size={32} on={1} c={NEG} /></Pop>
    {/* the bouncer, glimmering */}
    <Door t={t} x={1620} y={470} h={300} open={glim} e={rp(t, oneliner, 0.6)} o={0.85} />
    {t >= hook && <Pulse x={1620} y={470} t={t} at={hook} c={POS} R={260} n={3} />}
    {t >= hook - 0.1 && <QMark t={t} x={1620} y={210} size={150} at={hook - 0.1} fs={false} />}
    {t >= found && <Link x1={1210} y1={410} x2={1530} y2={470} t={t} at={found} d={0.4} c={POS} />}
    {t >= was && <Halo x={1620} y={470} t={t} at={was} c={POS} r0={120} R={160} />}
  </Svg>;
};
