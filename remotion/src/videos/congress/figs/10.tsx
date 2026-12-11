// CONGRESS v1 · 10_finale — native figures (filter-free). The copy scoreboard after the delay, the answer ("?" → "!"), the rule, the fine print, the promises.
// Printed numbers (SRC): everything −0.5 · small trades 0 · late filers −2.1 · on time +0.7 · big trades +4.1 (180 trades) · Pelosi +7.8 ·
// 31.5 / 35.8 %/yr (SRC.pelosi) · $1,001–$15,000 range (SRC.data) · $250K+ (SRC.size.bigMin). Bars TO SCALE (VsBars). No portrait in the
// same frame as any OpenHedge logo (none here). The `ins` beat carries "not evidence of insider trading".
import React from "react";
import { Svg, Lb, Pill, TickRing, W, rp, lerp, c01, EIO, EZ, POS, NEG, C, display, Pulse, Link, Strike,
  Clock45, VsBars, PhotoRing, Capitol, Filing, SizeLadder } from "../motifs";
import { QMark, Promises4 } from "../story";
import { Pop, PPill } from "../../knew/figs/08";
import { Ck } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Fan, PersonRing, Xk } from "./09";
import { SRC } from "../data";

const V = SRC.verdict; // everything, small, late, big, pelosi
const ITEMS = [
  { k: "everything", v: V[0].v }, { k: "small trades", v: V[1].v }, { k: "late filers", v: V[2].v },
  { k: "on time", v: SRC.onTime }, { k: "big trades", v: V[3].v }, { k: "Pelosi", v: V[4].v },
];
const BX = 1000, GAP = 255, Y0 = 610, SC = 44;
const bx = (i: number) => BX - (GAP * 5) / 2 + i * GAP;

// ── ans swell: the copy scoreboard after the delay (bars TO SCALE vs the gold S&P line). Bars land on their spoken values;
//   z error (0 shakes), late: the 45-day clock (callback) winds into extra coral laps on "back", notgood glass_crack over the late bar,
//   ontime confirm (check), n180 pill, but "Nvidia" pill.
//   b = [delay, all, m05, sm, z, late, m21, ontime, plus07, back, notgood, big, p41, n180, pel, p78, but]
export const Board10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const land = [b[2], b[4], b[6], b[8], b[12], b[15]];
  const landed = land.filter((x) => t >= x).length; const hl = landed ? landed - 1 : undefined;
  const zx = shake(t, b[4], 14); const crack = rp(t, b[10], 0.35, EIO); const lx = bx(2), lb = Y0 + Math.abs(V[2].v) * SC;
  const back = t >= b[9] - 0.05;
  return <Svg>
    <Capitol t={t} x={960} y={720} s={0.8} o={0.13} />
    <PPill x={960} y={120} s="after the delay" t={t} at={b[0] - 0.3} size={36} />
    <g opacity={rp(t, b[0] - 0.2, 0.5)}>
      <Clock45 t={t} x={250} y={330} r={110} day={back ? 112 : 45} at={back ? b[9] : b[0] - 0.1} d={back ? 1.3 : 1.0} size={28} />
    </g>
    {back && <Link x1={350} y1={380} x2={lx - 70} y2={Y0 - 50} t={t} at={b[9] + 1.0} d={0.5} c={NEG} bend={0.15} />}
    {back && <PPill x={250} y={520} s="late" t={t} at={b[9] + 1.2} bg={NEG} size={30} />}
    {/* empty slot outlines appear on "all" (so the scale is visible before the values) */}
    {ITEMS.map((it, i) => <g key={i} opacity={rp(t, b[1] + i * 0.06, 0.3) * (t >= land[i] ? 0 : 0.6)}>
      <rect x={bx(i) - 60} y={Y0 - 40} width={120} height={80} rx={6} fill="none" stroke={W(0.35)} strokeDasharray="4 6" /></g>)}
    <g transform={`translate(${zx},0)`}>
      <VsBars t={t} items={ITEMS} land={land} x={BX} y0={Y0} gap={GAP} bw={130} scale={SC} size={66} hl={hl} />
    </g>
    {land.map((at, i) => t >= at + 0.5 && t < at + 1.6 ? <Pulse key={i} x={bx(i)} y={Y0 - ITEMS[i].v * SC} t={t} at={at + 0.5} c={ITEMS[i].v > 0 ? POS : ITEMS[i].v < 0 ? NEG : "#fff"} R={160} n={2} /> : null)}
    <PPill x={bx(1)} y={790} s="roughly nothing" t={t} at={b[4] + 0.1} size={30} />
    {/* ontime confirm: check on the cue, the bar grows on "plus" */}
    <Ck x={bx(3)} y={Y0 + 110} r={26} e={rp(t, b[7], 0.35, EZ)} />
    {/* notgood: a coral crack across the late filers bar */}
    {crack > 0 && <g opacity={1 - 0.4 * rp(t, b[10] + 1.5, 1)}>
      <path d={`M${lx - 80},${Y0 + 20} L${lx - 30},${Y0 + 46} L${lx - 50},${Y0 + 64} L${lx + 10},${lb - 6} L${lx + 70},${lb + 40}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={`${crack} 1`} />
      <path d={`M${lx - 30},${Y0 + 46} L${lx + 40},${Y0 + 30}`} fill="none" stroke={NEG} strokeWidth={2} opacity={crack} />
    </g>}
    <PPill x={lx} y={850} s="not the good ones" t={t} at={b[10] + 0.6} bg={NEG} size={30} />
    <PPill x={bx(4)} y={790} s={`${SRC.size.bigN} trades`} t={t} at={b[13] - 0.1} bg={POS} size={32} />
    <PPill x={bx(5)} y={790} s="mostly Nvidia" t={t} at={b[16] + 0.15} bg={C.peach} size={30} />
  </Svg>;
};

// ── answer big_reveal + sparkle: the "?" rises with rays; her portrait "her?" / a filing "copy it?".  b = [her, copy]
export const Answer10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Rays x={960} y={420} t={t} at={0.05} c={C.peach} n={20} r0={170} r1={300} />
  <Rings x={960} y={420} t={t} at={0} c={C.peach} R={420} n={3} />
  <QMark t={t} x={960} y={420} size={320} at={0} fs={false} />
  <PhotoRing t={t} slug="nancy-pelosi" name="Nancy Pelosi" x={330} y={400} r={120} at={0.15} pill={false} />
  <PPill x={330} y={600} s="her?" t={t} at={b[0] - 0.1} bg={C.peach} size={40} />
  <Link x1={460} y1={400} x2={800} y2={420} t={t} at={b[0]} d={0.5} c={C.peach} />
  <Filing t={t} x={1560} y={420} s={0.6} e={rp(t, 0.3, 0.6)} hi={0} only={[1, 4]} />
  <PPill x={1560} y={600} s="copy it?" t={t} at={b[1] - 0.1} bg={C.peach} size={40} />
  <Link x1={1325} y1={420} x2={1120} y2={420} t={t} at={b[1]} d={0.5} c={C.peach} />
</Svg>;

// ── size impact_heavy: "?" → "!" (mint) on the cue, the SizeLadder lights "$250K+", the filing's AMOUNT cell lights mint;
//   conv: "party" struck, "name" struck, "amount" mint.  b = [size, party, name, amount]
export const Size10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const k = t < 0.5 ? 1 + 0.1 * slam(t, 0.02) / 2.2 : 1;
  return <Svg>
    <g transform={`translate(960,300) scale(${k}) translate(-960,-300)`}><QMark t={t + 3} x={960} y={300} size={240} at={0} bang={3} fs={false} /></g>
    <Rings x={960} y={300} t={t} at={0} c={POS} R={420} n={3} />
    <SizeLadder t={t} x={390} y={430} e={rp(t, 0.1, 0.9, EIO)} lit={t >= b[0] ? 1 : -1} />
    <Filing t={t + 1} x={1480} y={330} s={0.8} hi={rp(t, b[0], 0.4)} only={[0, 4]} />
    <Link x1={650} y1={192} x2={1176} y2={250} t={t} at={b[0] + 0.1} d={0.5} c={POS} bend={-0.3} />
    {[{ s: "party", x: 760, at: b[1] }, { s: "name", x: 1060, at: b[2] }].map((p) => <g key={p.s}>
      <PPill x={p.x} y={790} s={p.s} t={t} at={p.at - 0.15} size={36} />
      <Strike x={p.x} y={790} w={150} t={t} at={p.at + 0.25} /></g>)}
    <PPill x={1390} y={790} s="the amount" t={t} at={b[3] - 0.1} bg={POS} size={40} />
    {t >= b[3] && <Pulse x={1390} y={790} t={t} at={b[3]} c={POS} R={220} n={2} />}
  </Svg>;
};

// ── callback whoosh_reverse: the 31.5 %/yr ray returns from the cold open ("was real" ✓), tech: the 35.8 big-tech ray climbs above it ("more").
//   b = [real, tech, more]
export const Callback10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const rays = [{ k: "copying her", v: SRC.pelosi.copy, c: POS, at: 0.05, d: 0.7 }, { k: "7 biggest tech", v: SRC.pelosi.mag7, c: "#fff", at: b[1] - 0.05, d: 0.6 }];
  return <Svg>
    <Capitol t={t} x={1560} y={800} s={0.42} o={0.3} e={rp(t, 0, 1)} />
    <Fan t={t} rays={rays} x0={240} y0={820} len={980} px={17} dim={t >= b[1] ? [0] : []} />
    <Pop x={560} y={150} t={t} at={b[0] - 0.15}><Pill x={560} y={150} s="was real" bg={POS} size={36} /><Ck x={680} y={150} r={22} /></Pop>
    <PPill x={1000} y={150} s="big tech did more" t={t} at={b[2] - 0.1} size={34} />
  </Svg>;
};

/** Circular seal: two rings + ticks + a two-line word, pressed (1.6× → 1×) at `at`, with a riser build-up from `from`. */
const Seal: React.FC<{ t: number; x: number; y: number; r: number; from: number; at: number; l1: string; l2: string; c?: string }> = ({ t, x, y, r, from, at, l1, l2, c = POS }) => {
  const build = rp(t, from, Math.max(0.3, at - from), EIO); const pr = t >= at ? rp(t, at, 0.3, EIO) : 0; const sc = t >= at ? lerp(1.6, 1, pr) : 1;
  return <g>
    <TickRing x={x} y={y} r={r + 30} t={t * (1 + 6 * build * (1 - pr))} n={120} major={10} c={W(0.35 + 0.3 * build)} spin={8} e={build} />
    {t < at && <circle cx={x} cy={y} r={r * (1.4 - 0.4 * build)} fill="none" stroke={c} strokeOpacity={0.5 * build} strokeWidth={2} strokeDasharray="3 9" />}
    {t >= at && <g opacity={c01(pr * 3)} transform={`translate(${x},${y}) scale(${sc}) rotate(-8)`}>
      <circle r={r} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={5} /><circle r={r - 16} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={2} />
      <text y={-8} textAnchor="middle" fill={c} fontFamily={display} fontWeight={500} fontSize={48} letterSpacing="0.06em">{l1}</text>
      <text y={52} textAnchor="middle" fill={c} fontFamily={display} fontWeight={500} fontSize={48} letterSpacing="0.06em">{l2}</text>
    </g>}
    {t >= at && <Rings x={x} y={y} t={t} at={at} c={c} R={300} n={3} />}
  </g>;
};

// ── rule → stamp riser→seal_press: "one rule"; the person ring is struck on "person"; the seal "COPY THE / CONVICTION" presses on "Copy".
//   b = [stamp, person, copy, conviction]
export const Rule10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <PPill x={960} y={120} s="one rule" t={t} at={0.05} size={38} />
  <PersonRing t={t} x={520} y={450} r={130} e={rp(t, 0.1, 0.5)} />
  <Lb x={520} y={660} s="the person" size={32} c={W(0.8)} o={rp(t, 0.3)} />
  {t >= b[1] && <g>{[-1, 1].map((s) => <line key={s} x1={520 - 120} y1={450 - 120 * s} x2={lerp(400, 640, rp(t, b[1] + (s > 0 ? 0 : 0.12), 0.3))} y2={lerp(450 - 120 * s, 450 + 120 * s, rp(t, b[1] + (s > 0 ? 0 : 0.12), 0.3))} stroke={NEG} strokeWidth={7} strokeLinecap="round" />)}</g>}
  <Xk x={520} y={760} r={28} e={rp(t, b[1] + 0.2, 0.3, EZ)} />
  <Seal t={t} x={1300} y={450} r={240} from={b[0]} at={b[2]} l1="COPY THE" l2="CONVICTION" />
  <Link x1={660} y1={450} x2={1030} y2={450} t={t} at={b[2] + 0.1} d={0.4} c={POS} />
  {t >= b[3] && <Pulse x={1300} y={450} t={t} at={b[3]} c={POS} R={380} n={2} />}
</Svg>;

/** Mini filing card (thin line): 4 row lines + an amount cell. */
const Mini: React.FC<{ x: number; y: number; s?: number; big?: boolean; o?: number; amt?: string }> = ({ x, y, s = 1, big, o = 1, amt }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-90,-120 H60 L90,-90 V120 H-90 Z" fill="rgba(4,9,13,0.7)" stroke={big ? POS : W(0.5)} strokeWidth={big ? 3 : 1.6} strokeDasharray={big ? undefined : "5 6"} />
    {[0, 1, 2, 3].map((j) => <line key={j} x1={-64} x2={j % 2 ? 30 : 60} y1={-74 + j * 30} y2={-74 + j * 30} stroke={W(0.3)} strokeWidth={1.4} />)}
    <rect x={-70} y={48} width={140} height={44} rx={8} fill={big ? POS : "none"} fillOpacity={big ? 0.18 : 0} stroke={big ? POS : W(0.35)} strokeWidth={big ? 2.4 : 1.2} />
    {amt && <text x={0} y={80} textAnchor="middle" fill={POS} fontFamily={display} fontSize={30}>{amt}</text>}
  </g>;

// ── skip: a row of filings; the big one ("$250K+") rises mint on "big filings", the rest are struck and sink on "skip".  b = [big, skip, rest]
export const Skip10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [360, 660, 960, 1260, 1560]; const up = rp(t, b[0] - 0.1, 0.5, EZ); const sink = rp(t, b[1], 0.7, EIO);
  return <Svg>
    {xs.map((x, i) => { const big = i === 2; const e = rp(t, 0.05 + i * 0.08, 0.4, EZ);
      const y = 430 + (big ? -40 * up : 60 * sink) + Math.sin(t * 1.6 + i) * 4;
      return <g key={i} opacity={e * (big ? 1 : 1 - 0.55 * sink)}>
        <Mini x={x} y={y} s={big ? 1 + 0.25 * up : 0.9} big={big && up > 0.2} amt={big && up > 0.5 ? "$250K+" : undefined} />
        {!big && <Strike x={x} y={y} w={150} t={t} at={b[1] + i * 0.06} />}
      </g>; })}
    {t >= b[0] && <Rings x={960} y={390} t={t} at={b[0]} c={POS} R={260} n={2} />}
    <PPill x={960} y={170} s="read the big filings" t={t} at={b[0] - 0.15} bg={POS} size={38} />
    <PPill x={960} y={780} s="skip the rest" t={t} at={b[2] - 0.15} size={34} />
  </Svg>;
};

// ── limit · ranges · why · ins: the fine print as 4 small vignettes + pills, then the big white "not evidence of insider trading" pill (impact_soft).
//   b = [house, no, ranges, dividends, why, when, never-why, ins, evidence]
export const Fine10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const dimAll = 1 - 0.55 * rp(t, b[7], 0.5); const cy = 380; const X = [300, 730, 1170, 1600];
  const rl = SRC.data.rangeLo, rh = SRC.data.rangeHi; const re = rp(t, b[2] - 0.1, 0.6, EIO);
  return <Svg>
    <PPill x={960} y={110} s="the fine print" t={t} at={0.05} size={34} />
    <g opacity={dimAll}>
      {/* 1 · House only, no scanned filings */}
      <Capitol t={t} x={X[0]} y={cy + 80} s={0.42} e={rp(t, b[0] - 0.4, 0.8)} o={0.9} />
      <PPill x={X[0]} y={600} s="House only" t={t} at={b[0] - 0.1} size={32} />
      <PPill x={X[0]} y={670} s="no scans" t={t} at={b[1] - 0.1} bg={NEG} size={30} />
      {/* 2 · amounts are ranges, no dividends */}
      <g opacity={re}>
        <line x1={X[1] - 150} x2={X[1] + 150} y1={cy} y2={cy} stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 7" />
        <rect x={X[1] - 150} y={cy - 22} width={300 * re} height={44} rx={8} fill={W(0.08)} stroke={W(0.6)} strokeWidth={1.6} />
        {[-150, 150].map((dx) => <line key={dx} x1={X[1] + dx} x2={X[1] + dx} y1={cy - 40} y2={cy + 40} stroke="#fff" strokeWidth={3} />)}
        <Lb x={X[1] - 150} y={cy - 60} s={`$${rl.toLocaleString("en-US")}`} size={30} c="#fff" />
        <Lb x={X[1] + 150} y={cy - 60} s={`$${rh.toLocaleString("en-US")}`} size={30} c="#fff" />
        <circle cx={X[1] - 150 + 300 * ((Math.sin(t * 1.8) + 1) / 2)} cy={cy} r={8} fill={W(0.7)} />
      </g>
      <PPill x={X[1]} y={600} s="ranges" t={t} at={b[2] - 0.1} size={32} />
      <PPill x={X[1]} y={670} s="no dividends" t={t} at={b[3] - 0.1} bg={NEG} size={30} />
      {/* 3 · when they traded */}
      <g opacity={rp(t, b[4] - 0.2, 0.4)}><Clock45 t={t} x={X[2]} y={cy} r={110} day={45} at={b[4]} d={1.2} size={28} /></g>
      <PPill x={X[2]} y={600} s="when" t={t} at={b[5] - 0.1} size={32} />
      {/* 4 · never why */}
      <g opacity={rp(t, b[4] + 0.3, 0.4)}><QMark t={t} x={X[3]} y={cy} size={170} at={b[4] + 0.3} fs={false} color={W(0.7)} /></g>
      <PPill x={X[3]} y={600} s="not why" t={t} at={b[6] - 0.1} bg={NEG} size={32} />
    </g>
    {/* ins */}
    {t >= b[7] && <Rings x={960} y={800} t={t} at={b[7]} c="#fff" R={360} n={2} />}
    <PPill x={960} y={800} s="not evidence of insider trading" t={t} at={b[7]} size={46} />
    {t >= b[8] && <Pulse x={960} y={800} t={t} at={b[8]} c="#fff" R={520} n={2} />}
  </Svg>;
};

// ── prom: the four promises, each gets its check on p1…p4 (confirm ×3, click), with its one-line answer; next swell: promise 4 pulses.
//   b = [p1, reliably, p2, two(hundred fifty), p3, nvidia, p4, next]
export const Prom10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const on = [0.05, 0.15, 0.25, 0.35]; const ck = [b[0], b[2], b[4], b[6]]; const xs = [330, 750, 1170, 1590];
  const focus = t < b[0] ? undefined : t < b[2] ? 0 : t < b[4] ? 1 : t < b[6] ? 2 : 3;
  return <>
    <Promises4 t={t} on={on} check={ck} focus={focus} />
    <Svg>
      {ck.map((c, i) => t >= c ? <Rings key={i} x={xs[i]} y={470} t={t} at={c} c={POS} R={220} n={2} /> : null)}
      <PPill x={xs[0]} y={760} s="not reliably" t={t} at={b[1] - 0.1} bg={NEG} size={32} />
      <PPill x={xs[1]} y={760} s="$250K+" t={t} at={b[3] - 0.1} bg={POS} size={36} />
      <PPill x={xs[2]} y={760} s="mostly Nvidia" t={t} at={b[5] - 0.1} bg={C.peach} size={32} />
      <PPill x={xs[3]} y={760} s="next" t={t} at={b[7] - 0.1} bg={C.peach} size={36} />
      {t >= b[7] && <Pulse x={xs[3]} y={470} t={t} at={b[7]} c={C.peach} R={300} n={3} />}
    </Svg>
  </>;
};
