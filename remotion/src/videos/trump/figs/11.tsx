// TRUMP v1 · 11_taco — Q6 "The TACO trade". The FT's acronym (neutral white letters + card), the idea as a dashed schematic (no values), the rule
// (drop > 2× a normal hour → XMeter at 2.0), 48 events as neutral Slots, buy at the close, 5-day pair TO SCALE (+1.14% vs +0.45%), 77% ring, luck 4%;
// 20-day pair on ONE common scale (+2.70% vs +1.73%), luck 11% (dim); "survived the spreadsheet · barely"; fading bars TO SCALE 35 / 18 / 23 / 13;
// the fire alarm that stops emptying the building; "?".  Numbers only from SRC.taco / EXT.taco / narration.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, count, pct, Slots, XMeter } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC, EXT } from "../data";

const T = SRC.taco;
const PEACH = C.peach;

/** solid white letter that stamps in (slam) at `at`. */
const Stamp: React.FC<{ x: number; y: number; s: string; size: number; t: number; at: number; c?: string }> = ({ x, y, s, size, t, at, c = "#fff" }) => {
  const sl = slam(t, at); if (sl <= 0) return null; const k = lerp(1, 1.6, (sl - 1) / 1.2);
  return <g opacity={rp(t, at, 0.1)} transform={`translate(${x},${y - size * 0.35}) scale(${k}) translate(${-x},${-(y - size * 0.35)})`}>
    <text x={x} y={y} textAnchor="middle" fontFamily={display} fontSize={size} fontWeight={600} fill={c}>{s}</text></g>;
};
const TACO = ["T", "A", "C", "O"];

// ── s6 · BIG REVEAL: ladder rung 6 lights (peach rings + rays).
export const Q11: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={6}>
  <Rings x={560} y={500} t={t} at={0.05} c={PEACH} R={520} n={4} />
  <Rays x={560} y={500} t={t} at={0.05} c={PEACH} n={22} r0={360} r1={110} />
  <Pulse x={560} y={500} t={t} at={1.2} c={PEACH} R={380} n={2} />
</Ladder>;

// ── name → ft · four letters stamp in, one per spoken word; small spell-out pill; ft · CARD: a thin-line "Financial Times · Unhedged" card slides in
// with a shutter flash; "acronym": a link from the card to the letters.  b = [always, chickens, out, ft, acronym]
export const Name11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bAl, bCh, bOu, bFt, bAc] = b; const XS = [380, 590, 800, 1010], Y = 560; const at = [0, bAl, bCh, bOu];
  const cs = rp(t, bFt - 0.1, 0.45, EZ); const CX = lerp(2100, 1480, cs), CY = 470;
  return <Svg>
    <TickRing x={695} y={470} r={360} t={t} n={120} major={10} o={0.3} e={rp(t, 0, 1)} />
    {TACO.map((L, i) => <g key={L}><Stamp x={XS[i]} y={Y} s={L} size={260} t={t} at={at[i]} />{t >= at[i] && <Rings x={XS[i]} y={Y - 90} t={t} at={at[i] + 0.05} c="#fff" R={200} n={2} />}</g>)}
    <Pop x={695} y={700} t={t} at={bOu + 0.25}><Pill x={695} y={700} s={EXT.taco.long} size={34} /></Pop>
    {/* the FT card */}
    <g opacity={cs}>
      <rect x={CX - 300} y={CY - 140} width={600} height={280} rx={22} fill="rgba(4,9,13,0.72)" stroke={W(0.6)} strokeWidth={2} />
      <line x1={CX - 260} x2={CX + 260} y1={CY - 60} y2={CY - 60} stroke={W(0.2)} />
      <Lb x={CX} y={CY - 80} s={EXT.taco.outlet} size={34} c="#fff" />
      <Lb x={CX} y={CY + 10} s={EXT.taco.who} size={36} c={W(0.85)} />
      <Lb x={CX} y={CY + 80} s={EXT.taco.date} size={36} c={PEACH} />
    </g>
    {t >= bFt && t < bFt + 0.3 && <rect x={CX - 300} y={CY - 140} width={600} height={280} rx={22} fill="#fff" opacity={0.35 * (1 - rp(t, bFt, 0.3))} />}
    {t >= bFt && <Rings x={1480} y={CY} t={t} at={bFt + 0.1} c="#fff" R={360} n={2} />}
    <Link x1={1180} y1={CY} x2={1110} y2={CY} t={t} at={bAc - 0.1} d={0.3} c={PEACH} />
    {t >= bAc && <path d={`M${XS[0] - 90},${Y + 40} V${Y + 60} H${XS[3] + 90} V${Y + 40}`} fill="none" stroke={PEACH} strokeWidth={2} opacity={rp(t, bAc, 0.3)} />}
  </Svg>;
};

/** endpoint of a segment drawn to fraction e. */
const segTo = (a: readonly [number, number], b: readonly [number, number], e: number) => [lerp(a[0], b[0], e), lerp(a[1], b[1], e)] as const;

// ── idea → walk · the idea as a DASHED schematic (no values): a tariff post (white dot) knocks a flat line down; DIP · DROP BASS: coral shock at the
// bottom + shake; "buy the dip" (mint marker); walk: the line climbs back, "walked back".  b = [tariff, post, knocks, down, dip, buy, walk, walked]
export const Idea11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTa, bPo, bKn, bDn, bDi, bBu, bWa, bWd] = b;
  const A = [260, 420] as const, B = [820, 420] as const, Cc = [1060, 700] as const, D = [1560, 430] as const, E = [1720, 420] as const;
  const e1 = rp(t, 0, 0.7, EIO), e2 = rp(t, bKn, bDn - bKn + 0.2, EIO), e3 = rp(t, bWa, bWd - bWa + 0.3, EIO), e4 = rp(t, bWd + 0.2, 0.4);
  const pts: (readonly [number, number])[] = [A, segTo(A, B, e1)]; if (e2 > 0) pts.push(segTo(B, Cc, e2)); if (e3 > 0) pts.push(segTo(Cc, D, e3)); if (e4 > 0) pts.push(segTo(D, E, e4));
  const fall = c01((t - bPo + 0.25) / (bKn - bPo + 0.25)); const sx = shake(t, bDi, 18);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Pop x={300} y={170} t={t} at={0.1}><Pill x={300} y={170} s="the idea" size={44} /></Pop>
      <path d={path(pts)} fill="none" stroke={W(0.85)} strokeWidth={3.4} strokeDasharray="12 10" strokeLinecap="round" />
      <path d={path(pts)} fill="none" stroke={W(0.12)} strokeWidth={14} strokeLinecap="round" />
      <g opacity={rp(t, bTa - 0.1, 0.3)}><Lb x={B[0]} y={90} s="tariff post" size={40} c="#fff" /></g>
      {t >= bPo - 0.25 && t < bKn + 0.6 && <circle cx={B[0]} cy={lerp(140, B[1], fall * fall)} r={18} fill="#fff" opacity={1 - rp(t, bKn + 0.3, 0.3)} />}
      {t >= bKn && <Rings x={B[0]} y={B[1]} t={t} at={bKn} c="#fff" R={220} n={3} />}
      {t >= bDi && <><Rings x={Cc[0]} y={Cc[1]} t={t} at={bDi} c={NEG} R={460} n={4} /><Rays x={Cc[0]} y={Cc[1]} t={t} at={bDi} c={NEG} n={18} r0={60} r1={150} /></>}
      {t >= bDi && <circle cx={Cc[0]} cy={Cc[1]} r={16} fill={NEG} />}
      <Pop x={Cc[0]} y={Cc[1]} t={t} at={bBu - 0.05}><path d={`M${Cc[0]},${Cc[1] + 24} l-26,46 h52 Z`} fill={POS} /></Pop>
      <Pop x={Cc[0]} y={830} t={t} at={bBu}><Pill x={Cc[0]} y={830} s="buy the dip" size={44} bg={POS} /></Pop>
      {t >= bBu && <Pulse x={Cc[0]} y={Cc[1]} t={t} at={bBu + 0.2} c={POS} R={160} n={2} />}
      {e3 > 0 && <Glow d={path([Cc, segTo(Cc, D, e3)])} c={POS} sw={2} o={0.6} />}
      <Pop x={D[0]} y={320} t={t} at={bWd - 0.15}><Pill x={D[0]} y={320 + drift(t, 0, 4)} s="walked back" size={44} /></Pop>
    </g>
  </Svg>;
};

// ── test → hour · the rule: "tariff" / "China" pills, a coral dashed drop arrow, XMeter needle 1.0 → 2.0 on "twice"; pill "drop > 2× a normal hour".
// b = [tested, tariff, china, drop, twice, hour]
export const Rule11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTe, bTa, bCh, bDr, bTw, bHo] = b; const dr = rp(t, bDr - 0.1, 0.5, EIO);
  return <Svg>
    <XMeter t={t} x={1220} y={470} r={230} v={2} from={1} at={bTw} d={0.7} c={NEG} e={rp(t, 0.05, 0.9, EIO)} label="× a normal hour" big={90} />
    {t >= bTe && <Pulse x={1220} y={470} t={t} at={bTe} c="#fff" R={330} n={2} />}
    {t >= bTw + 0.7 && <Rings x={1220} y={470} t={t} at={bTw + 0.7} c={NEG} R={360} n={3} />}
    <Pop x={360} y={250} t={t} at={bTa - 0.1}><Pill x={360} y={250 + drift(t, 0, 3)} s="tariff" size={44} /></Pop>
    <g opacity={rp(t, bCh - 0.3, 0.3)}><Lb x={360} y={322} s="or" size={32} c={W(0.6)} /></g>
    <Pop x={360} y={390} t={t} at={bCh - 0.1}><Pill x={360} y={390 + drift(t, 1, 3)} s="China" size={44} /></Pop>
    <Link x1={360} y1={430} x2={360} y2={500} t={t} at={bDr - 0.3} d={0.25} c={W(0.6)} />
    <g opacity={dr}>
      <line x1={360} y1={520} x2={360} y2={lerp(520, 700, dr)} stroke={NEG} strokeWidth={4} strokeDasharray="10 8" strokeLinecap="round" />
      <path d={`M334,${lerp(520, 700, dr) - 28} L360,${lerp(520, 700, dr)} L386,${lerp(520, 700, dr) - 28}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <Lb x={420} y={640} s="drop" size={40} c={PEACH} a="start" />
    </g>
    <Link x1={480} y1={600} x2={960} y2={520} t={t} at={bTw - 0.2} d={0.4} c={NEG} bend={-0.1} />
    <Pop x={1220} y={820} t={t} at={bHo - 0.15}><Pill x={1220} y={820} s="drop > 2× a normal hour" size={40} /></Pop>
  </Svg>;
};

/** a clock face with hands at h:m. */
const Clock: React.FC<{ x: number; y: number; r: number; t: number; h: number; m: number; o?: number }> = ({ x, y, r, t, h, m, o = 1 }) => {
  const ha = ((h % 12) / 12 + m / 720) * Math.PI * 2 - Math.PI / 2, ma = (m / 60) * Math.PI * 2 - Math.PI / 2;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} spin={0} o={0.7} />
    <circle cx={x} cy={y} r={r - 12} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={1.4} />
    <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.5} y2={y + Math.sin(ha) * r * 0.5} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(ma) * r * 0.78} y2={y + Math.sin(ma) * r * 0.78} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill="#fff" />
  </g>;
};

// ── n48 · POP BUBBLE MULTI: 48 neutral Slots spring in + "48" counts; close: Nasdaq logo, "buy at the close", the clock sweeps to 4:00 pm;
// pred: 5 dashed day cells + "?"; RISER (1 s, ends on p114): the 5 cells charge one by one.  b = [them, buy, closeW, pred, five, p114]
export const N4811: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTh, bBu, bCl, bPr, bFi, bP] = b; const n = Math.round(count(t, 0, 0.7, T.events)); const sweep = rp(t, bBu, bCl - bBu + 0.2, EIO);
  const ch = rp(t, bP - 1, 1, EIO) * (t < bP ? 1 : 0);
  return <>
    <Svg>
      <Slots t={t} n={T.events} cols={12} x={250} y={230} cell={40} gap={16} e={rp(t, 0, 0.7, EZ)} />
      {t < 1 && Array.from({ length: 12 }, (_, i) => <Rings key={i} x={250 + i * 56} y={230 + (i % 4) * 56} t={t} at={i * 0.05} c="#fff" R={60} n={1} />)}
      <Big x={558} y={590} s={`${n}`} size={150} />
      <g opacity={rp(t, bTh - 0.2, 0.3)}><Lb x={558} y={650} s="events" size={40} c={W(0.8)} /></g>
      {t >= 0.75 && <Pulse x={558} y={540} t={t} at={0.75} c="#fff" R={200} n={2} />}
      <Pop x={1400} y={340} t={t} at={bBu - 0.05}><Pill x={1400} y={340} s="buy at the close" size={44} bg={POS} /></Pop>
      <g opacity={rp(t, bBu - 0.1, 0.4)}><Clock x={1400} y={530} r={110} t={t} h={lerp(1, 4, sweep)} m={lerp(0, 0, sweep) + 0} /></g>
      <g opacity={rp(t, bCl - 0.1, 0.3)}><Lb x={1400} y={690} s="4:00 pm" size={36} c={W(0.85)} /></g>
      {t >= bCl && <Pulse x={1400} y={530} t={t} at={bCl} c={POS} R={200} n={2} />}
      {/* the guess: 5 day cells */}
      <g opacity={rp(t, bPr - 0.1, 0.3)}><Lb x={1090} y={815} s="5 days" size={38} c={PEACH} a="end" /></g>
      {Array.from({ length: 5 }, (_, i) => { const e = rp(t, bFi - 0.1 + i * 0.06, 0.3); const fill = rp(t, bP - 1 + i * 0.18, 0.15);
        return <g key={i} opacity={e}><rect x={1130 + i * 110} y={760} width={90} height={90} rx={12} fill={W(0.85)} fillOpacity={fill * 0.5} stroke={fill > 0 ? "#fff" : W(0.5)} strokeWidth={2} strokeDasharray={fill > 0 ? undefined : "5 6"} /></g>; })}
      {ch > 0 && [0, 1].map((k) => <circle key={k} cx={1615} cy={805} r={lerp(260 - k * 80, 50, ch)} fill="none" stroke={POS} strokeOpacity={0.6 * ch} strokeWidth={2 + 3 * ch} />)}
      {t >= bPr && <QMark t={t} at={bPr} x={1720} y={520} size={140} fs={false} />}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bBu - 0.3} x={1400} y={240} h={56} />
  </>;
};

/** vertical value bar on baseline y0. */
const VBar: React.FC<{ x: number; y0: number; w: number; h: number; c: string; o?: number; fill?: number }> = ({ x, y0, w, h, c, o = 1, fill = 0.22 }) => h <= 0.5 ? null :
  <g opacity={o}><rect x={x - w / 2} y={y0 - h} width={w} height={h} fill={c} fillOpacity={fill} stroke={c} strokeWidth={2.4} />
    <rect x={x - w / 2 - 6} y={y0 - h - 6} width={w + 12} height={h + 6} fill="none" stroke={c} strokeOpacity={0.1} strokeWidth={8} /></g>;

const S5 = 420 / T.d5.taco; // px per % in the 5-day frame
// ── p114 → luck4 · CASH: the TACO 5-day bar grows TO SCALE (count lands on "four"); random day +0.45% (lands on "five"); p77 · PILL UP "positive"
// + the ring fills to 77%; luck4 · VERDICT: white "luck 4%" pill slams, 4 of 100 random samples light.  b = [four, average, p045, plus(random), five, p77, seventy, luck4, four2, well]
export const Bars11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFo, bAv, bP0, bPl, bFi, bP7, bSe, bL4, bF2, bWe] = b; const Y0 = 760;
  const v1 = count(t, 0, bFo + 0.1, T.d5.taco); const v2 = count(t, bPl, bFi + 0.1 - bPl, T.d5.rnd);
  const ring = rp(t, bSe - 0.1, 0.8, EIO); const pu = rp(t, bP7, 0.45, EZ); const vs = slam(t, bL4); const vk = vs > 0 ? lerp(1, 1.3, (vs - 1) / 1.2) : 1;
  const lit = Math.round(count(t, bF2, 0.3, T.d5.luck));
  return <Svg>
    <line x1={420} x2={960} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.6} />
    <Pop x={690} y={170} t={t} at={0.1}><Pill x={690} y={170} s="5 days later" size={40} /></Pop>
    <Rings x={560} y={Y0} t={t} at={0} c={POS} R={420} n={4} />
    <Rays x={560} y={Y0 - 220} t={t} at={0.05} c={GOLD} n={18} r0={120} r1={130} />
    <VBar x={560} y0={Y0} w={150} h={v1 * S5} c={POS} />
    {v1 > 0.25 && <Big x={560} y={Y0 - v1 * S5 - 26} s={pct(Math.round(v1 * 100) / 100, "+", 2)} size={72} c={POS} />}
    <Lb x={560} y={Y0 + 50} s="TACO" size={36} c={POS} />
    {t >= bAv && <Pulse x={560} y={Y0 - T.d5.taco * S5} t={t} at={bAv} c={POS} R={140} n={2} />}
    <g opacity={rp(t, bP0 - 0.1, 0.3)}>
      <rect x={745} y={Y0 - 200} width={150} height={200} fill="none" stroke={W(0.3)} strokeDasharray="5 7" opacity={1 - rp(t, bPl, 0.3)} />
      <VBar x={820} y0={Y0} w={150} h={v2 * S5} c="#fff" fill={0.12} />
      {v2 > 0.12 && <Big x={820} y={Y0 - v2 * S5 - 26} s={pct(Math.round(v2 * 100) / 100, "+", 2)} size={72} c="#fff" />}
      <Lb x={820} y={Y0 + 50} s="random day" size={36} c={W(0.85)} />
    </g>
    {/* 77 % positive */}
    <g opacity={rp(t, bP7 - 0.1, 0.4)}>
      <circle cx={1350} cy={330} r={120} fill="none" stroke={W(0.2)} strokeWidth={10} />
      {ring > 0 && <path d={arcPath(1350, 330, 120, ring * T.d5.pos / 100)} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />}
      <TickRing x={1350} y={330} r={146} t={t} n={100} major={10} o={0.35} spin={0} />
      {t >= bSe - 0.1 && <Big x={1350} y={362} s={`${Math.round(count(t, bSe - 0.1, 0.8, T.d5.pos))}%`} size={84} c={POS} />}
    </g>
    <Pill x={1350} y={lerp(640, 520, pu)} s="positive" size={42} bg={POS} o={pu} />
    {/* luck 4 % */}
    <g opacity={rp(t, bL4 - 0.02, 0.1)} transform={`translate(1350,640) scale(${vk}) translate(-1350,-640)`}><Pill x={1350} y={640} s={`luck ${T.d5.luck}%`} size={52} /></g>
    {t >= bL4 && <Rings x={1350} y={640} t={t} at={bL4} c="#fff" R={300} n={3} />}
    <g opacity={rp(t, bL4, 0.4)}><Slots t={t} n={100} cols={20} x={1141} y={740} cell={14} gap={8} lit={lit} c="#fff" /></g>
    <g opacity={rp(t, bL4 + 0.2, 0.3)}><Lb x={1350} y={870} s="random samples" size={30} c={W(0.7)} /></g>
    {t >= bWe && <Pulse x={1350} y={640} t={t} at={bWe} c="#fff" R={200} n={2} />}
  </Svg>;
};
const arcPath = (cx: number, cy: number, r: number, f: number) => { const a0 = -Math.PI / 2, a1 = a0 + Math.max(0.001, Math.min(0.9999, f)) * Math.PI * 2; const big = f > 0.5 ? 1 : 0;
  return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };

const S20 = 420 / T.d20.taco; // ONE common scale for 5- and 20-day bars
// ── d20 → luck11 · the 5-day pair RESCALES (hand-off) onto one common scale beside the 20-day pair (+2.70% vs +1.73%); the edge's luck goes 4% → 11%:
// luck11 · PILL DOWN "luck 11%" (dim) drops; 4 → 11 of 100 random samples light.  b = [later, edge, shrinks, luck11, match]
export const D2011: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLa, bEd, bSh, bL1, bMa] = b; const Y0 = 760; const m = rp(t, 0, 0.8, EIO);
  const sc = lerp(S5, S20, m); const x1 = lerp(560, 420, m), x2 = lerp(820, 600, m), w = lerp(150, 120, m);
  const g = rp(t, 0.1, bLa + 0.3, EIO); const pd = rp(t, bL1, 0.45, EZ); const lit = Math.round(t < bL1 ? T.d5.luck : count(t, bL1, 0.5, T.d20.luck, T.d5.luck));
  return <Svg>
    <line x1={320} x2={1290} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.6} />
    <VBar x={x1} y0={Y0} w={w} h={T.d5.taco * sc} c={POS} o={lerp(1, 0.6, m)} />
    <VBar x={x2} y0={Y0} w={w} h={T.d5.rnd * sc} c="#fff" fill={0.12} o={lerp(1, 0.6, m)} />
    <Lb x={x1} y={Y0 - T.d5.taco * sc - 18} s={pct(T.d5.taco, "+", 2)} size={lerp(72, 44, m)} c={POS} />
    <Lb x={x2} y={Y0 - T.d5.rnd * sc - 18} s={pct(T.d5.rnd, "+", 2)} size={lerp(72, 44, m)} c="#fff" />
    <Lb x={x1} y={Y0 + 44} s="TACO" size={30} c={POS} /><Lb x={x2} y={Y0 + 44} s="random" size={30} c={W(0.8)} />
    <g opacity={m}><Pill x={510} y={860} s="5 days" size={34} /></g>
    {/* 20 days */}
    <g opacity={rp(t, 0, 0.3)}>
      <VBar x={1000} y0={Y0} w={120} h={T.d20.taco * S20 * g} c={POS} />
      <VBar x={1180} y0={Y0} w={120} h={T.d20.rnd * S20 * g} c="#fff" fill={0.12} />
      <Lb x={1000} y={Y0 + 44} s="TACO" size={30} c={POS} /><Lb x={1180} y={Y0 + 44} s="random" size={30} c={W(0.8)} />
      <Pill x={1090} y={860} s="20 days" size={34} />
    </g>
    {t >= bLa && <><Big x={1000} y={Y0 - T.d20.taco * S20 - 22} s={pct(T.d20.taco, "+", 2)} size={60} c={POS} /><Big x={1180} y={Y0 - T.d20.rnd * S20 - 22} s={pct(T.d20.rnd, "+", 2)} size={60} c="#fff" /></>}
    {t >= bLa && <Rings x={1090} y={Y0 - 200} t={t} at={bLa} c={POS} R={260} n={2} />}
    {/* luck: 4 % → 11 % */}
    <Pop x={510} y={200} t={t} at={0.2}><Pill x={510} y={200} s={`luck ${T.d5.luck}%`} size={42} /></Pop>
    <g opacity={rp(t, bEd - 0.1, 0.3)}><Lb x={800} y={150} s="edge shrinks" size={38} c={PEACH} /></g>
    <Link x1={640} y1={200} x2={950} y2={200} t={t} at={bSh - 0.1} d={0.4} c={PEACH} />
    <Pill x={1090} y={lerp(70, 200, pd)} s={`luck ${T.d20.luck}%`} size={42} bg="rgba(255,255,255,0.6)" o={pd} />
    {t >= bL1 + 0.4 && <Pulse x={1090} y={200} t={t} at={bL1 + 0.4} c="#fff" R={180} n={2} />}
    <Slots t={t} n={100} cols={10} x={1500} y={300} cell={14} gap={8} lit={lit} c="#fff" e={rp(t, 0.2, 0.6)} />
    <g opacity={rp(t, 0.4, 0.3)}><Lb x={1599} y={560} s="random samples" size={30} c={W(0.7)} /></g>
    {t >= bMa && <Pulse x={1599} y={399} t={t} at={bMa} c="#fff" R={200} n={2} />}
  </Svg>;
};

// ── some → market · TACO letters return + "something" (mint); a mint ring shrinks ("small", "short-lived"); 48 neutral Slots + "48 events";
// a dashed neutral rising line (no values) + "bull market".  b = [taco, something, small, short, fortyeight, strong, bull]
export const Some11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTa, bSo, bSm, bSh, b48, bSt, bBu] = b; const XS = [400, 540, 680, 820]; const shr = rp(t, bSm, bSh - bSm + 0.8, EIO);
  const up = rp(t, bSt - 0.1, 0.9, EIO); const L = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [lerp(1230, 1690, u), lerp(760, 540, u) + 14 * Math.sin(u * 13)] as const; });
  const shown = L.slice(0, Math.max(2, Math.ceil(up * 30)));
  return <Svg>
    {TACO.map((Lt, i) => <Pop key={Lt} x={XS[i]} y={340} t={t} at={bTa - 0.2 + i * 0.07}><text x={XS[i]} y={400} textAnchor="middle" fontFamily={display} fontSize={170} fontWeight={600} fill="#fff">{Lt}</text></Pop>)}
    {<circle cx={610} cy={340} r={lerp(300, 40, shr)} fill="none" stroke={POS} strokeWidth={lerp(4, 1.5, shr)} opacity={lerp(0.9, 0.15, shr)} />}
    <Pop x={610} y={520} t={t} at={bSo - 0.1}><Pill x={610} y={520} s="something" size={46} bg={POS} /></Pop>
    {t >= bSo && <Pulse x={610} y={340} t={t} at={bSo} c={POS} R={320} n={2} />}
    <Pop x={460} y={650} t={t} at={bSm - 0.05}><Pill x={460} y={650} s="small" size={42} /></Pop>
    <Pop x={760} y={650} t={t} at={bSh - 0.05}><Pill x={760} y={650} s="short-lived" size={42} /></Pop>
    <g opacity={lerp(0.75, 1, rp(t, b48 - 0.1, 0.4))}><Slots t={t} n={T.events} cols={12} x={1250} y={250} cell={22} gap={12} e={rp(t, 0.1, 0.8, EZ)} /></g>
    {t >= b48 && <Rings x={1437} y={300} t={t} at={b48} c="#fff" R={260} n={2} />}
    <Pop x={1437} y={420} t={t} at={b48}><Pill x={1437} y={420} s={`${T.events} events`} size={42} /></Pop>
    {up > 0 && <path d={path(shown)} fill="none" stroke={W(0.7)} strokeWidth={3} strokeDasharray="10 9" />}
    <Pop x={1460} y={830} t={t} at={bBu - 0.1}><Pill x={1460} y={830} s="bull market" size={42} /></Pop>
  </Svg>;
};

// ── meme → barely · TACO letters ("named") → a spreadsheet glyph draws ("tested"); surv · STAMP: an empty seal slams on the cue (shake + rings),
// "SURVIVED" types in on "survived"; "barely" (peach, tilted) on "Barely".  b = [named, tested, surv, survived, barely]
export const Meme11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNa, bTe, bSu, bSv, bBa] = b; const XS = [340, 470, 600, 730]; const sx = shake(t, bSu, 20); const ss = slam(t, bSu); const sk = ss > 0 ? lerp(1, 1.8, (ss - 1) / 1.2) : 1;
  const SX = 1400, SY = 380; const word = "SURVIVED"; const ty = Math.floor(c01((t - bSv) / 0.5) * word.length);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {TACO.map((Lt, i) => <Pop key={Lt} x={XS[i]} y={370} t={t} at={bNa - 0.3 + i * 0.06}><text x={XS[i]} y={420} textAnchor="middle" fontFamily={display} fontSize={150} fontWeight={600} fill="#fff" opacity={lerp(1, 0.5, rp(t, bSu, 0.4))}>{Lt}</text></Pop>)}
      <g opacity={rp(t, bNa - 0.1, 0.3)}><Lb x={535} y={510} s="named" size={42} c={W(0.85)} /></g>
      {/* spreadsheet */}
      <g opacity={rp(t, bTe - 0.4, 0.3) * lerp(1, 0.5, rp(t, bSu, 0.4))}>
        {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={SX - 150} x2={lerp(SX - 150, SX + 150, rp(t, bTe - 0.4 + i * 0.04, 0.3))} y1={SY - 120 + i * 40} y2={SY - 120 + i * 40} stroke={W(0.7)} strokeWidth={1.6} />)}
        {Array.from({ length: 6 }, (_, i) => <line key={`v${i}`} x1={SX - 150 + i * 60} x2={SX - 150 + i * 60} y1={SY - 120} y2={lerp(SY - 120, SY + 120, rp(t, bTe - 0.2 + i * 0.04, 0.3))} stroke={W(0.7)} strokeWidth={1.6} />)}
        <Lb x={SX} y={SY + 190} s="tested" size={42} c={W(0.85)} />
      </g>
      <Link x1={820} y1={360} x2={1230} y2={360} t={t} at={bTe - 0.1} d={0.4} c={W(0.6)} />
      {/* the stamp */}
      {t >= bSu && <g transform={`translate(960,420) scale(${sk}) rotate(-8)`} opacity={rp(t, bSu, 0.08)}>
        <circle r={175} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={5} />
        <circle r={150} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="4 6" />
        <text y={18} textAnchor="middle" fontFamily={display} fontSize={50} fontWeight={600} fill={POS} letterSpacing="0.06em">{word.slice(0, ty)}</text>
      </g>}
      {t >= bSu && <Rings x={960} y={420} t={t} at={bSu} c={POS} R={460} n={4} />}
      {t >= bSu && <TickRing x={960} y={420} r={205} t={t} n={72} major={6} c={POS} o={0.5} />}
      <g transform={`translate(960,690) rotate(-6) translate(-960,-690)`}><Pop x={960} y={690} t={t} at={bBa - 0.05}><Pill x={960} y={690} s="barely" size={50} bg={PEACH} /></Pop></g>
      {t >= bBa && <Pulse x={960} y={690} t={t} at={bBa} c={PEACH} R={200} n={2} />}
    </g>
  </Svg>;
};

const SF = 440 / T.fading[0].v; const FX = [520, 800, 1080, 1360];
// ── wear → thirteen · fading bars TO SCALE (% more than normal, tariff+China posts, Nasdaq): h1 · PILL UP "2025 H1" rises; 35 lands on "thirty-five";
// 18 / 23 on their words; h4 · DROP TAPESTOP: the bars sink and wobble + a coral down arrow, then 13 lands on "thirteen"; a trend line joins the 4 tops.
// b = [h1, tariff, china, nasdaq, v35, normal, h2, v18, h3, v23, h4, v13, twentyfive]
export const Wear11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bH1, bTa, bCh, bNa, b35, bNo, bH2, b18, bH3, b23, bH4, b13, bY] = b; const Y0 = 760;
  const lab = [bH1, bH2, bH3, bH4]; const land = [b35, b18, b23, b13];
  const dy = t >= bH4 ? 26 * Math.exp(-(t - bH4) * 3) * Math.cos((t - bH4) * 9) + 10 * rp(t, bH4, 0.2) * (1 - rp(t, bH4 + 0.5, 0.6)) : 0;
  const trend = rp(t, b13 + 0.4, 0.8, EIO);
  const tops = FX.map((x, i) => [x, Y0 - T.fading[i].v * SF] as const);
  return <>
    <Svg>
      <Pop x={300} y={170} t={t} at={0.25}><Pill x={300} y={170} s="wearing off" size={42} bg={PEACH} /></Pop>
      <g transform={`translate(0,${dy})`}>
        <line x1={400} x2={1480} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={1.6} opacity={rp(t, 0, 0.4)} />
        {FX.map((x, i) => { const g = rp(t, land[i] - 0.55, 0.65, EIO); const v = count(t, land[i] - 0.55, 0.65, T.fading[i].v); const pu = rp(t, lab[i], 0.45, EZ);
          return <g key={i}>
            <rect x={x - 80} y={Y0 - 470} width={160} height={470} fill="none" stroke={i === 0 && t >= bY ? W(0.3 + 0.5 * (1 - rp(t, bY, 1.2))) : W(0.3)} strokeWidth={i === 0 && t >= bY ? 2 : 1} strokeDasharray="4 8" opacity={rp(t, 0.1 + i * 0.1, 0.3)} />
            <text x={x} y={Y0 - 220} textAnchor="middle" fill={W(0.35 + 0.15 * Math.sin(t * 3 + i))} fontFamily={display} fontSize={64} fontWeight={300} opacity={rp(t, 0.2 + i * 0.12, 0.3) * (1 - rp(t, land[i] - 0.6, 0.3))}>?</text>
            {i === 0 && t >= bY && <Pulse x={x} y={Y0 - 235} t={t} at={bY} c="#fff" R={200} n={1} />}
            <VBar x={x} y0={Y0} w={160} h={T.fading[i].v * SF * g} c={i === 0 ? POS : i === 3 ? PEACH : "#fff"} fill={0.18} />
            {g > 0 && <Big x={x} y={Y0 - v * SF - 22} s={`${Math.round(v)}%`} size={64} c={i === 0 ? POS : i === 3 ? PEACH : "#fff"} />}
            {t >= land[i] + 0.1 && <Pulse x={x} y={Y0 - T.fading[i].v * SF} t={t} at={land[i] + 0.1} c="#fff" R={120} n={1} />}
            <Pill x={x} y={lerp(900, 810, pu)} s={T.fading[i].k} size={34} o={pu} />
          </g>; })}
        {trend > 0 && <Glow d={path(tops.slice(0, 1).concat(tops.slice(1).map((p, i) => segTo(tops[i], p, c01(trend * 3 - i)))))} c={PEACH} sw={2} o={0.8} />}
      </g>
      <g opacity={rp(t, bNo - 0.1, 0.3)}><Lb x={940} y={170} s="% more than normal" size={36} c={W(0.8)} /></g>
      <Pop x={1680} y={300} t={t} at={bTa - 0.1}><Pill x={1680} y={300} s="tariff" size={40} /></Pop>
      <Pop x={1680} y={390} t={t} at={bCh - 0.1}><Pill x={1680} y={390} s="China" size={40} /></Pop>
      {t >= bH4 && <g opacity={1 - rp(t, bH4 + 1.6, 0.5)}><path d={`M1680,${lerp(520, 640, rp(t, bH4, 0.35, EIO))} V${lerp(520, 760, rp(t, bH4, 0.35, EIO))}`} stroke={NEG} strokeWidth={5} strokeLinecap="round" />
        <path d={`M1650,${lerp(520, 760, rp(t, bH4, 0.35, EIO)) - 30} L1680,${lerp(520, 760, rp(t, bH4, 0.35, EIO))} L1710,${lerp(520, 760, rp(t, bH4, 0.35, EIO)) - 30}`} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" />
        <Rings x={1680} y={760} t={t} at={bH4 + 0.35} c={NEG} R={260} n={3} /></g>}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bNa - 0.2} x={1680} y={480} h={44} />
  </>;
};

/** thin-line alarm bell. */
const Bell: React.FC<{ x: number; y: number; t: number; amp: number }> = ({ x, y, t, amp }) => {
  const sw = amp * 14 * Math.sin(t * 22);
  return <g transform={`rotate(${sw},${x},${y - 140})`}>
    <path d={`M${x - 120},${y + 60} Q${x - 110},${y - 130} ${x},${y - 130} Q${x + 110},${y - 130} ${x + 120},${y + 60} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <line x1={x - 150} x2={x + 150} y1={y + 60} y2={y + 60} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <circle cx={x + sw * 2} cy={y + 85} r={16} fill={NEG} />
    <circle cx={x} cy={y - 145} r={12} fill="none" stroke="#fff" strokeWidth={3} />
  </g>;
};
// ── used → coffee · the fading bars shrink to a corner ("used to it"); joke: the alarm bell — first alarm: loud rings, the building empties (dots fly out);
// "20th": the rings almost vanish, the dots stay, a coffee cup; RISER (2 s, ends on hook): peach rings converge.  b = [usedW, first, empties, twentieth, finish, coffee, hook]
export const Used11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bUs, bFi, bEm, bTw, bFn, bCo, bHk] = b; const BX = 900, BY = 400, HX = 1480, HY = 450;
  const amp = t < bFi - 0.1 ? 0.15 : t < bTw ? 1 : lerp(1, 0.08, rp(t, bTw, 0.6)); const out = rp(t, bEm, 0.9, EIO) * (1 - rp(t, bTw - 0.2, 0.6, EIO));
  const ch = rp(t, bHk - 2, 2, EIO) * (t < bHk ? 1 : 0);
  return <Svg>
    {/* mini fading bars, TO SCALE, dim */}
    <g opacity={0.55 * rp(t, 0, 0.4)}>
      <line x1={150} x2={430} y1={660} y2={660} stroke={W(0.5)} />
      {T.fading.map((f, i) => <rect key={f.k} x={170 + i * 66} y={660 - f.v * 6} width={44} height={f.v * 6} fill={W(0.15)} stroke={i === 3 ? PEACH : "#fff"} strokeWidth={1.6} />)}
    </g>
    <Pop x={290} y={740} t={t} at={bUs - 0.1}><Pill x={290} y={740} s="used to it" size={40} /></Pop>
    {/* the alarm */}
    <Bell x={BX} y={BY} t={t} amp={amp} />
    {[0, 1, 2].map((k) => { const ph = ((t * 1.2) + k / 3) % 1; return <g key={k} opacity={(1 - ph) * amp}>
      <path d={`M${BX - 190 - ph * 120},${BY - 100} Q${BX - 250 - ph * 150},${BY - 20} ${BX - 190 - ph * 120},${BY + 60}`} fill="none" stroke={NEG} strokeWidth={3} />
      <path d={`M${BX + 190 + ph * 120},${BY - 100} Q${BX + 250 + ph * 150},${BY - 20} ${BX + 190 + ph * 120},${BY + 60}`} fill="none" stroke={NEG} strokeWidth={3} /></g>; })}
    <g opacity={rp(t, bFi - 0.1, 0.3) * (1 - rp(t, bTw - 0.15, 0.2))}><Big x={BX} y={650} s="1st" size={100} c={NEG} /></g>
    <g opacity={rp(t, bTw - 0.05, 0.2)}><Big x={BX} y={650} s="20th" size={100} /></g>
    {t >= bFi && t < bTw && <Rings x={BX} y={BY} t={t} at={bFi} c={NEG} R={380} n={3} />}
    {/* the building */}
    <g opacity={rp(t, bFi - 0.3, 0.4)}>
      <rect x={HX - 130} y={HY - 170} width={260} height={340} fill="rgba(4,9,13,0.5)" stroke={W(0.75)} strokeWidth={2.4} />
      <rect x={HX - 30} y={HY + 90} width={60} height={80} fill="none" stroke={W(0.75)} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => { const cx = HX - 75 + (i % 4) * 50, cy = HY - 110 + Math.floor(i / 4) * 70; const dx = out * (240 + (i % 5) * 40), dyy = out * (120 + (i % 3) * 50);
        return <circle key={i} cx={cx + dx} cy={cy + dyy} r={9} fill="#fff" opacity={0.85 + 0.15 * Math.sin(t * 3 + i)} />; })}
    </g>
    {/* the coffee */}
    <Pop x={HX} y={HY + 280} t={t} at={bCo - 0.1}><g>
      <path d={`M${HX - 50},${HY + 240} L${HX - 40},${HY + 320} H${HX + 40} L${HX + 50},${HY + 240} Z`} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <path d={`M${HX + 48},${HY + 255} C${HX + 90},${HY + 255} ${HX + 90},${HY + 300} ${HX + 42},${HY + 300}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      {[-18, 10].map((d, k) => <path key={k} d={`M${HX + d},${HY + 225} q12,-20 0,-40 q-12,-20 0,-40`} fill="none" stroke={W(0.55)} strokeWidth={2} opacity={0.5 + 0.4 * Math.sin(t * 3 + k)} />)}
    </g></Pop>
    {t >= bFn && <Pulse x={HX} y={HY} t={t} at={bFn} c="#fff" R={200} n={1} />}
    {ch > 0 && [0, 1, 2].map((k) => <circle key={k} cx={960} cy={450} r={lerp(700 - k * 120, 80, ch)} fill="none" stroke={PEACH} strokeOpacity={0.55 * ch} strokeWidth={1.5 + 3 * ch} />)}
  </Svg>;
};

// ── hook · "?" bursts (riser end) over an idle XMeter at 1.0 (dim); "does it listen?" on "listen".  b = [listen]
export const Hook11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <g opacity={0.35}><XMeter t={t} x={960} y={520} r={330} v={1} showVal={false} c="#fff" /></g>
  <Rings x={960} y={430} t={t} at={0} c={PEACH} R={600} n={4} />
  <Rays x={960} y={430} t={t} at={0} c={PEACH} n={22} r0={220} r1={200} />
  <QMark t={t} x={960} y={430} size={300} fs={false} />
  <Pop x={960} y={820} t={t} at={b[0] - 0.1}><Pill x={960} y={820} s="does it listen?" size={48} /></Pop>
</Svg>;
void back; void GOLD; void Link;
