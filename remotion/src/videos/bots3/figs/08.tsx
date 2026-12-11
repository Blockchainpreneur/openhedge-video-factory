// BOTS v3 · 08_finale — native figures: the answer "!", the group (not the crown), recap bars (REAL numbers, one scale), the champion's coral −$3,335 (after 04 `live`),
// many dots wrong in different directions vs one dot at a cliff edge (geometry only), Nasdaq +22% gauge + "one trend year", a shrinking arrow (ESTIMATE-tagged, no numbers),
// "1 · 100 · ALL" with ALL lit, the two rule seals, the four promise checks. No logos, no code, no invented values.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, count, Swarm, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike, fmtN } from "../../exits1/figs/01";
import { Promises4v3 } from "../story";
import { REAL } from "../data";
import { Three, Tag7 } from "./07";

type B = Record<string, number>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));
const usd = (v: number) => `${v < 0 ? "−" : ""}$${fmtN(Math.abs(v))}`;
const TW = "#9FC3FF";
const Flow: React.FC<{ t: number; x0: number; x1: number; y: number; n?: number; c?: string; o?: number; sp?: number }> = ({ t, x0, x1, y, n = 12, c = W(0.5), o = 0.4, sp = 0.12 }) =>
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const u = ((i / n) + t * sp) % 1; return <circle key={i} cx={lerp(x0, x1, u)} cy={y + 6 * Math.sin(t * 2 + i)} r={3.2} fill={c} />; })}</g>;

// ═════════ answer · "?" morphs into "!" with a sparkle burst.  b = {ans}
export const Answer08: React.FC<{ t: number; b: B }> = ({ t, b }) => <Svg>
  <Swarm x={960} y={470} r={380} n={900} t={t} e={rp(t, 0, 0.9)} o={0.55} />
  <TickRing x={960} y={470} r={440} t={t} n={120} major={10} c={POS} o={0.45} e={rp(t, 0, 0.9, EIO)} spin={8} />
  <QMark t={t} fs={false} at={0} bang={b.ans} x={960} y={470} size={470} />
  {t >= b.ans && <><Rays x={960} y={470} t={t} at={b.ans} c={POS} n={28} r0={200} r1={260} /><Rings x={960} y={470} t={t} at={b.ans} c={POS} R={460} n={3} /></>}
  {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + 0.3; const e = rp(t, b.ans + 0.05 + k * 0.03, 0.5); const r = 300 + 120 * e; return <circle key={k} cx={960 + Math.cos(a) * r} cy={470 + Math.sin(a) * r} r={7 * (1 - e) + 3} fill={GOLD} opacity={e > 0 ? 1 - e * 0.5 : 0} />; })}
</Svg>;

// ═════════ grp · the Swarm lights as ONE group; the crown dims and is struck.  b = {grp, not, crown}
export const Group08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const lit = rp(t, b.grp, 1.0, EIO); const dim = rp(t, b.crown, 0.4); const st = rp(t, b.crown, 0.4, EIO);
  return <Svg>
    <Swarm x={640} y={480} r={320} n={1000} t={t} elite={lit} />
    <circle cx={640} cy={480} r={350 + 8 * Math.sin(t * 2)} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="10 9" strokeDashoffset={-t * 18} opacity={lit} />
    {t >= b.grp && <Rings x={640} y={480} t={t} at={b.grp} c={POS} R={420} n={3} />}
    <g opacity={rp(t, b.grp - 0.1, 0.3)} transform={`translate(640,900) scale(${pop(t, b.grp)})`}><Pill x={0} y={-60} s="the group" size={44} bg={POS} /></g>
    <Crown x={1400} y={520} t={t} size={80} e={rp(t, 0.1, 0.6)} o={1 - 0.7 * dim} />
    <Strike x0={1290} y0={640} x1={1510} y1={330} e={st} sw={8} />
    <g opacity={rp(t, b.not - 0.1, 0.3)}><Pill x={1400} y={760} s="not the crown" size={40} bg={NEG} /></g>
    <Flow t={t} x0={1200} x1={1600} y={820} n={8} c={GOLD} o={0.3} />
  </Svg>;
};

// ═════════ why · recap bars on ONE $ scale: avg vs twin, top 100 vs twin (REAL).  b = {avg, avgL, tw, twL, top, topL, tw2, tw2L, more}
export const Recap08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const Y = 760, S = 0.03; const xs = [420, 640, 1160, 1380];
  const vals = [REAL.y2026.avg, REAL.y2026.avgTwin, REAL.y2026.top100, REAL.y2026.top100Twin];
  const t0 = [b.avg, b.tw, b.top, b.tw2], t1 = [b.avgL, b.twL, b.topL, b.tw2L]; const lab = ["average bot", "twin", "top 100", "twin"]; const col = [POS, TW, POS, TW];
  return <Svg>
    <line x1={300} x2={1500} y1={Y} y2={Y} stroke={W(0.5)} strokeWidth={1.5} />
    {vals.map((v, i) => { const e = rp(t, t0[i], t1[i] - t0[i], EIO); const cv = count(t, t0[i], t1[i] - t0[i], v); const h = v * S * e; const twin = i % 2 === 1;
      return <g key={i} opacity={c01(e * 4)}>
        <rect x={xs[i] - 75} y={Y - h} width={150} height={Math.max(2, h)} fill={col[i]} fillOpacity={twin ? 0.08 : 0.18} stroke={col[i]} strokeWidth={twin ? 2.4 : 3} strokeDasharray={twin ? "8 7" : undefined} strokeDashoffset={-t * 12} />
        <Lb x={xs[i]} y={Y + 46} s={lab[i]} size={30} c={W(0.85)} />
        <Lb x={xs[i]} y={Y - Math.max(2, h) - 20} s={usd(cv)} size={i === 2 ? 56 : 46} c={twin ? TW : "#fff"} w={400} />
        {t >= t1[i] && !twin && <Rings x={xs[i]} y={Y - h / 2} t={t} at={t1[i]} c={POS} R={150} n={2} />}
      </g>; })}
    <g opacity={rp(t, b.avgL, 0.3)}><path d={`M${xs[0] + 105},${Y - 190} q40,-40 80,0`} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 6" /></g>
    <g opacity={rp(t, b.more - 0.1, 0.3)} transform={`translate(1270,${Y - 520}) scale(${pop(t, b.more)})`}><Pill x={0} y={0} s="beat theirs by more" size={36} bg="#fff" /></g>
    <g opacity={rp(t, 0.1)}><Pill x={530} y={Y - 470} s="beat its twin" size={36} /></g>
    <Flow t={t} x0={300} x1={1500} y={Y + 110} n={14} c={POS} o={0.3} />
  </Svg>;
};

// ═════════ lost · the number one bot: coral −$3,335 (the champion's own coral came in 04 `live`).  b = {num, lost}
export const Lost08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.num, b.lost - b.num, REAL.champ.y2026, 0); const sx = shake(t, b.lost, 16); const h = 100 * rp(t, b.num, b.lost - b.num, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Crown x={560} y={470} t={t} size={80} fall={b.lost} e={rp(t, 0, 0.5)} />
      <Pill x={560} y={720} s="the #1 bot" size={40} o={rp(t, 0.15)} bg={t >= b.lost ? NEG : "#fff"} />
      <line x1={900} x2={1620} y1={420} y2={420} stroke={W(0.55)} strokeWidth={1.5} />
      <Lb x={880} y={430} s="$0" size={28} c={W(0.6)} a="end" />
      <rect x={1200} y={420} width={160} height={Math.max(1, h)} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={3} />
      <g opacity={rp(t, b.num - 0.2, 0.3)}><Big x={1280} y={700} s={usd(v)} size={150} c={t >= b.lost ? NEG : W(0.85)} /></g>
    </g>
    {t >= b.lost && <><Rings x={1280} y={470} t={t} at={b.lost} c={NEG} R={300} n={3} /><Rings x={560} y={470} t={t} at={b.lost} c={NEG} R={220} n={2} /></>}
    <Flow t={t} x0={900} x1={1620} y={340} n={10} c={NEG} o={0.3} />
  </Svg>;
};

// ═════════ why2 · LEFT: many dots, each pushed in a different direction, the group stays centred; RIGHT: one gold dot on a ledge, picked for the past.
//   b = {group, wrong, ways, once, avg, champ, one, thing, picked, past, fall}
const DOTS = (() => { const r = rng(71); return Array.from({ length: 44 }, () => { const a = r() * Math.PI * 2, d = 30 + r() * 150; return { x: Math.cos(a) * d, y: Math.sin(a) * d, va: r() * Math.PI * 2, vl: 40 + r() * 50 }; }); })();
export const Why2_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const CX = 480, CY = 470; const col = rp(t, b.avg, 0.9, EIO); const once = t >= b.once && t < b.once + 0.5 ? 1 + 0.25 * Math.sin((t - b.once) * 12) : 1;
  const GX = 1000, GY = 560, EDGE = 1560; const fl = rp(t, b.fall, 1.1, EIO);
  const dotX = lerp(1470, EDGE + 80, fl), dotY = lerp(GY - 22, GY + 300, fl * fl);
  return <Svg>
    <line x1={960} x2={960} y1={200} y2={880} stroke={W(0.15)} strokeDasharray="3 10" />
    <circle cx={CX} cy={CY} r={215} fill="none" stroke={W(0.2)} strokeDasharray="2 8" opacity={rp(t, b.group, 0.4)} />
    {DOTS.map((d, k) => { const e = rp(t, b.group + 0.1 + k * 0.035, 0.3); const ex = d.x * (1 - 0.0), ey = d.y; const ax = Math.cos(d.va) * d.vl * once * (1 - 0.8 * col), ay = Math.sin(d.va) * d.vl * once * (1 - 0.8 * col);
      return <g key={k} opacity={e}>
        <line x1={CX + ex} y1={CY + ey} x2={CX + ex + ax} y2={CY + ey + ay} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
        <circle cx={CX + ex + ax} cy={CY + ey + ay} r={4.5} fill={NEG} opacity={0.9} />
        <circle cx={CX + ex} cy={CY + ey} r={5.5} fill={lerp(0, 1, col) > 0.5 ? POS : "#fff"} opacity={0.9} /></g>; })}
    <g opacity={col}><circle cx={CX} cy={CY} r={22 + 4 * Math.sin(t * 4)} fill={POS} /><circle cx={CX} cy={CY} r={60} fill="none" stroke={POS} strokeWidth={3} /></g>
    {t >= b.avg && <Rings x={CX} y={CY} t={t} at={b.avg} c={POS} R={260} n={2} />}
    <g opacity={rp(t, b.wrong - 0.1, 0.3)}><Pill x={CX} y={770} s="wrong, many ways" size={36} bg={NEG} /></g>
    <g opacity={rp(t, b.avg, 0.3)}><Pill x={CX} y={850} s="right on average" size={36} bg={POS} /></g>
    {/* the cliff */}
    <g opacity={rp(t, b.champ - 0.2, 0.4)}>
      <path d={`M${GX},${GY} L${EDGE},${GY} L${EDGE},${GY + 280}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${EDGE + 10},${GY + 14} L${EDGE + 10},${GY + 290}`} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="5 9" strokeDashoffset={-t * 22} opacity={rp(t, b.past, 0.4)} />
      {Array.from({ length: 9 }, (_, k) => <line key={k} x1={GX + k * 62} x2={GX + k * 62 - 18} y1={GY} y2={GY + 20} stroke={W(0.25)} strokeWidth={2} />)}
    </g>
    {/* the past: dashed track behind the dot */}
    <path d={`M1470,${GY - 22} L${GX + 30},${GY - 22}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="4 10" strokeDashoffset={t * 24} opacity={rp(t, b.picked, 0.5) * 0.9} />
    {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1400 - k * 95} cy={GY - 22} r={6} fill={GOLD} opacity={rp(t, b.picked + k * 0.1, 0.3) * (0.6 - k * 0.1)} />)}
    <g opacity={rp(t, b.champ, 0.35)}>
      <circle cx={dotX} cy={dotY} r={13} fill={fl > 0.3 ? NEG : GOLD} />
      <circle cx={dotX} cy={dotY} r={26 + 3 * Math.sin(t * 3)} fill="none" stroke={fl > 0.3 ? NEG : GOLD} strokeWidth={2} />
      <g opacity={rp(t, b.thing - 0.4, 0.3) * (1 - fl)}><line x1={dotX + 30} x2={dotX + 90} y1={dotY} y2={dotY} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><path d={`M${dotX + 74},${dotY - 14} L${dotX + 92},${dotY} L${dotX + 74},${dotY + 14}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>
    </g>
    {t >= b.thing && t < b.thing + 1 && <Rings x={1470} y={GY - 22} t={t} at={b.thing} c={GOLD} R={120} n={2} />}
    <g opacity={rp(t, b.one - 0.1, 0.3)}><Pill x={1290} y={380} s="right about one thing" size={34} /></g>
    <g opacity={rp(t, b.picked - 0.1, 0.3)} transform={`translate(1290,${860}) scale(${pop(t, b.picked)})`}><Pill x={0} y={0} s="picked for the past" size={34} bg={GOLD} /></g>
    <g opacity={rp(t, b.champ - 0.1, 0.3)}><Pill x={1290} y={250} s="one champion" size={36} /></g>
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={CX} y={250} s="a group" size={36} /></g>
  </Svg>;
};

// ═════════ temper · 2026 was one trend year: a rising trend line + Nasdaq +22% ring gauge (counter lands on the spoken number).  b = {y26, one, trend, nas, pct, land}
export const Temper08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.pct, b.land - b.pct, REAL.nasdaqPct); const CX = 1360, CY = 480, R = 200; const frac = (v / 100);
  const arc = (f: number) => { const a1 = -Math.PI / 2 + f * Math.PI * 2; const x1 = CX + Math.cos(a1) * R, y1 = CY + Math.sin(a1) * R; return `M${CX},${CY - R} A${R},${R} 0 ${f > 0.5 ? 1 : 0} 1 ${x1},${y1}`; };
  const tr = rp(t, b.trend - 0.2, 1.0, EIO);
  return <Svg>
    <g transform={`translate(480,170) scale(${pop(t, b.y26)})`}><Pill x={0} y={0} s="2026" size={44} o={rp(t, b.y26 - 0.1, 0.25)} /></g>
    {/* trend: straight rising line with drifting ticks */}
    <line x1={170} x2={820} y1={760} y2={760} stroke={W(0.35)} strokeWidth={1.5} />
    {dr("M200,740 L780,330", tr, C.peach, 5)}
    {dr("M200,740 L780,330", tr, C.peach, 18, { strokeOpacity: 0.1 })}
    {Array.from({ length: 10 }, (_, k) => { const u = k / 9; return <circle key={k} cx={lerp(200, 780, u)} cy={lerp(740, 330, u)} r={6} fill={C.peach} opacity={c01(tr * 10 - k) * (0.5 + 0.5 * Math.sin(t * 3 + k))} />; })}
    <g opacity={rp(t, b.one - 0.1, 0.3)} transform={`translate(490,860) scale(${pop(t, b.one)})`}><Pill x={0} y={0} s="one trend year" size={44} bg={C.peach} /></g>
    {/* Nasdaq ring gauge */}
    <g opacity={rp(t, b.nas - 0.3, 0.5)}>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={W(0.2)} strokeWidth={14} />
      <path d={arc(Math.max(0.001, frac))} fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" />
      <path d={arc(Math.max(0.001, frac))} fill="none" stroke={POS} strokeWidth={34} strokeOpacity={0.1} strokeLinecap="round" />
      <TickRing x={CX} y={CY} r={R + 40} t={t} n={100} major={10} c={W(0.4)} o={0.6} spin={6} />
      <Big x={CX} y={CY + 50} s={`+${Math.round(v)}%`} size={140} c={t >= b.land ? "#fff" : W(0.85)} />
    </g>
    <g opacity={rp(t, b.nas - 0.1, 0.3)} transform={`translate(${CX},${CY + 330}) scale(${pop(t, b.nas)})`}><Pill x={0} y={0} s="Nasdaq" size={44} /></g>
    {t >= b.land && <Rings x={CX} y={CY} t={t} at={b.land} c={POS} R={300} n={2} />}
    <Flow t={t} x0={170} x1={820} y={800} n={9} c={C.peach} o={0.35} />
  </Svg>;
};

// ═════════ expect · a shrinking arrow (tapers to almost nothing). Schematic, no numbers.  b = {expect, much}
export const Expect08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.05, 1.3, EIO); const x1 = lerp(300, 1560, e); const H = (x: number) => lerp(150, 8, (x - 300) / 1260);
  const pts = Array.from({ length: 22 }, (_, k) => 300 + (k / 21) * (x1 - 300)); const poly = [...pts.map((x) => `${x},${470 - H(x)}`), ...pts.slice().reverse().map((x) => `${x},${470 + H(x)}`)].join(" ");
  return <Svg>
    <Tag7 t={t} />
    <polygon points={poly} fill={C.peach} fillOpacity={0.22} stroke={C.peach} strokeWidth={3} strokeDasharray="12 8" strokeDashoffset={-t * 16} />
    <path d={`M${Math.min(x1, 1560) - 10},${470 - 40} L${Math.min(x1, 1560) + 40},470 L${Math.min(x1, 1560) - 10},${470 + 40}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={e} />
    <Flow t={t} x0={300} x1={1500} y={470} n={9} c="#fff" o={0.8} sp={0.35} />
    <g transform={`translate(560,300) scale(${pop(t, b.expect)})`}><Pill x={0} y={0} s="expect" size={44} o={rp(t, b.expect - 0.05, 0.2)} /></g>
    <g transform={`translate(1200,${690}) scale(${pop(t, b.much)})`}><Pill x={0} y={0} s="much less" size={60} bg="#fff" o={rp(t, b.much - 0.05, 0.2)} /></g>
    {t >= b.much && <Rings x={1200} y={690} t={t} at={b.much} c={C.peach} R={200} n={2} />}
  </Svg>;
};

// ═════════ call · "Remember the question?" 1 · 100 · ALL with ALL lit.  b = {q, one, hundred, all}
export const Call08: React.FC<{ t: number; b: B }> = ({ t, b }) => <>
  <Three t={t} b={[b.one, b.hundred, b.all]} y={560} lit={2} litAt={b.all} />
  <Svg><QMark t={t} fs={false} at={0.05} x={960} y={200} size={190} /></Svg>
</>;

// ═════════ rule1 / rule2 · seals.  Seal ring + tick ring; stamp slams on the key word.
const Seal: React.FC<{ t: number; at: number; n: string; c: string; y?: number }> = ({ t, at, n, c, y = 410 }) => <g>
  <TickRing x={960} y={y} r={250} t={t} n={96} major={8} c={c} o={0.7} e={rp(t, 0, 0.9, EIO)} spin={8} />
  <circle cx={960} cy={y} r={300} fill="none" stroke={c} strokeOpacity={0.25} strokeDasharray="2 9" transform={`rotate(${-t * 6} 960 ${y})`} />
  <circle cx={960} cy={y} r={228} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={3} />
  <Pill x={960} y={y - 300} s={n} size={40} bg={c} o={rp(t, 0.1, 0.3)} />
  {t >= at && <><Rings x={960} y={y} t={t} at={at} c={c} R={360} n={3} /><Rays x={960} y={y} t={t} at={at} c={c} n={24} r0={250} r1={150} /></>}
</g>;
export const Rule1_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const dr1 = rp(t, b.crown, 1.0, EIO);
  return <Svg>
    <Seal t={t} at={b.backtest} n="RULE 1" c={GOLD} />
    {/* mini backtest line inside the seal, the crown on its end */}
    {dr("M800,480 C850,470 880,430 920,440 S990,380 1040,360 S1090,330 1120,320", dr1, GOLD, 4)}
    {dr("M800,480 C850,470 880,430 920,440 S990,380 1040,360 S1090,330 1120,320", dr1, GOLD, 14, { strokeOpacity: 0.1 })}
    <Crown x={1120} y={370} t={t} size={34} e={rp(t, b.crown, 0.5)} />
    <line x1={780} x2={1140} y1={500} y2={500} stroke={W(0.3)} strokeWidth={1.4} />
    <g opacity={rp(t, b.backtest - 0.2, 0.3)} transform={`translate(960,760) scale(${pop(t, b.backtest)})`}><Pill x={0} y={0} s="crown = backtest" size={62} bg="#fff" /></g>
    <g opacity={rp(t, b.name - 0.1, 0.3)} transform={`translate(960,860) scale(${pop(t, b.name)})`}><Pill x={0} y={0} s="with a name" size={34} bg={GOLD} /></g>
    <Flow t={t} x0={300} x1={1620} y={980} n={14} c={GOLD} o={0.3} />
  </Svg>;
};
export const Rule2_08: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sl = rp(t, b.not, 0.3, EIO); const fc = rp(t, b.forecast, 0.6, EIO);
  return <Svg>
    <Seal t={t} at={b.not} n="RULE 2" c={C.peach} />
    {/* good year (solid rising segment) · not equal · forecast (dashed, fading) */}
    <g opacity={rp(t, b.good - 0.1, 0.4)}>{dr("M700,470 L780,420 L850,445 L920,360", rp(t, b.good, 0.7, EIO), POS, 5)}<circle cx={920} cy={360} r={9} fill={POS} /></g>
    <g opacity={fc}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1010 + k * 48} cy={360 - k * 18 + 12 * Math.sin(t * 2 + k)} r={7} fill="none" stroke={W(0.7)} strokeWidth={2.4} opacity={1 - k * 0.17} />)}</g>
    <g transform="translate(960,640)" opacity={rp(t, b.is - 0.1, 0.3)}>
      <line x1={-60} x2={60} y1={-16} y2={-16} stroke="#fff" strokeWidth={9} strokeLinecap="round" /><line x1={-60} x2={60} y1={16} y2={16} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      <line x1={-40 + 80 * (1 - sl)} x2={40} y1={50 - 100 * sl} y2={-50} stroke={NEG} strokeWidth={9} strokeLinecap="round" opacity={sl > 0 ? 1 : 0} />
    </g>
    <g opacity={rp(t, b.good - 0.1, 0.3)} transform={`translate(620,640) scale(${pop(t, b.good)})`}><Pill x={0} y={0} s="good year" size={56} bg={POS} /></g>
    <g opacity={rp(t, b.forecast - 0.1, 0.3)} transform={`translate(1310,640) scale(${pop(t, b.forecast)})`}><Pill x={0} y={0} s="forecast" size={56} bg="#fff" /></g>
    <Flow t={t} x0={300} x1={1620} y={980} n={14} c={C.peach} o={0.3} />
  </Svg>;
};

// ═════════ prom · the four promises appear, then get their checks on p1..p4.  on/check = local s.  The ESTIMATE tag rides with promise 3.
export const Prom08: React.FC<{ t: number; on: number[]; check: number[] }> = ({ t, on, check }) => {
  const xs = [330, 750, 1170, 1590];
  return <>
    <Svg><Swarm x={960} y={470} r={520} n={600} t={t} o={0.22} /></Svg>
    <Promises4v3 t={t} on={on} check={check} />
    <Svg>
      {check.map((c, i) => t >= c && <Rings key={i} x={xs[i]} y={470} t={t} at={c} c={POS} R={220} n={2} />)}
      <Tag7 t={t} x={1170} y={770} at={on[2]} size={28} />
      <TickRing x={960} y={470} r={760} t={t} n={160} major={16} c={W(0.3)} o={0.5} e={rp(t, 0, 1.0, EIO)} spin={3} />
    </Svg>
  </>;
};
