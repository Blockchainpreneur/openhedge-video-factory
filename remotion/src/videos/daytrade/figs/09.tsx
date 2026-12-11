// DAYTRADE v1 · 09_human — Round 5, the human test. v2 loses in more than 4 of 10 months; the original once lost 7 months in a row ("7"), 9 days in a row;
// 2026: the deepest hole of its life, −$93,465 since June (a depth gauge, NOT a curve); "scam?" → probably wrong; broken vs resting feel the same;
// SIZE: the micro contract = 1/10 (area to scale); worst drawdown NQ −$93,465 / micro −$9,410 / micro v2 −$3,840 (SignedBars to scale); the rule; hook "?".
// Printed numbers: SRC.human (4 of 10, 7, 9, −93,465), SRC.size (−9,410, −3,840, 1/10), years 2020–2026. Cell indices are counts only (which months lose is unknown → spread, unlabelled).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, Strike, MoneyCount, OrbBox, SignedBars, money } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { Stamp, Cell, Human, sc, slamK, Pop, Halo, back, drift, Rings, Rays, shake } from "./07";

const H = SRC.human, Z = SRC.size;

// ── r5 BIG_REVEAL: Ladder round 5 lit + rings/rays; the human glyph under it. b = [human]
export const H1Ladder: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={5}>
  <Rings x={600} y={500} t={t} at={0.1} c={POS} R={460} n={3} />
  <Rays x={600} y={500} t={t} at={0.1} c={POS} n={18} r0={120} r1={260} />
  <Pop x={600} y={880} t={t} at={b[0] - 0.1}><Pill x={600} y={880} s="you" size={40} bg={POS} /></Pop>
</Ladder>;

// ── v2m → seven · ten month dots (version 2): 4 coral (spread; a count, not a calendar) + a dashed 5th "+" → "4+" / "out of 10 months". b = [version, loses, more, four, ten]
export const H2Months: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bVer, bLose, bMore, bFour, bTen] = b; const lit = [0, 3, 5, 8];
  return <Svg>
    <Pop x={960} y={170} t={t} at={bVer - 0.1}><Pill x={960} y={170} s="version 2" size={40} bg={LILAC} /></Pop>
    <line x1={300} x2={lerp(300, 1620, rp(t, 0.05, 0.8, EIO))} y1={420} y2={420} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 8" />
    {Array.from({ length: 10 }, (_, i) => { const x = 330 + i * 140, y = 420 + drift(t, i, 4); const k = lit.indexOf(i); const at = k >= 0 ? bFour + k * 0.1 : undefined; const g = at === undefined ? 0 : back(t, at, 0.35);
      return <g key={i} opacity={rp(t, 0.1 + i * 0.05, 0.3)}>
        <circle cx={x} cy={y} r={46} fill={g > 0 ? NEG : "rgba(4,9,13,0.5)"} fillOpacity={g > 0 ? 0.25 : 1} stroke={g > 0 ? NEG : LILAC} strokeOpacity={g > 0 ? 1 : 0.6} strokeWidth={2.4} transform={g > 0 ? sc(x, y, lerp(1.3, 1, c01(g))) : undefined} />
        {i === 6 && t >= bFour + 0.5 && <g opacity={rp(t, bFour + 0.5, 0.3)}><circle cx={x} cy={y} r={46} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" /><Lb x={x} y={y + 14} s="+" size={44} c={NEG} /></g>}
      </g>; })}
    <Pop x={330} y={300} t={t} at={bLose - 0.1}><Pill x={330} y={300} s="losing months" size={32} bg={NEG} /></Pop>
    <g transform={sc(960, 660, slamK(t, bFour, 0.12))} opacity={rp(t, bMore, 0.2)}><Big x={960} y={720} s={t >= bFour ? "4+" : "+"} size={190} c={NEG} /></g>
    {t >= bFour && <Halo x={960} y={660} t={t} at={bFour} c={NEG} r0={140} R={160} />}
    <Pop x={960} y={850} t={t} at={bTen - 0.15}><Pill x={960} y={850} s="out of 10 months" size={40} /></Pop>
  </Svg>;
};

// ── seven → nine · the original: 7 month cells light coral one by one; sev IMPACT_HEAVY: a giant "7" slams (shake, rays); gym a dumbbell + "gym memberships".
// b = [original, seven2, sev, gym, memberships]
export const H3Seven: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOrig, bS2, bSev, bGym, bMem] = b; const jit = shake(t, bSev, 18);
  return <Svg>
    <Pop x={300} y={140} t={t} at={bOrig - 0.1}><Pill x={300} y={140} s="original" size={38} /></Pop>
    <g transform={`translate(${jit},0)`}>{Array.from({ length: H.monthsInRow }, (_, i) => <Cell key={i} x={960 + (i - 3) * 160} y={300} w={130} h={100} t={t} lit={bS2 + i * 0.12} c={NEG} lab={`${i + 1}`} />)}</g>
    <Link x1={480} y1={360} x2={1440} y2={360} t={t} at={bS2} d={0.9} c={NEG} />
    {t >= bSev - 0.05 && <g opacity={rp(t, bSev - 0.05, 0.08)} transform={sc(760, 600, slamK(t, bSev, 0.22))}><Big x={760} y={720} s={`${H.monthsInRow}`} size={330} c={NEG} /></g>}
    {t >= bSev && <><Halo x={760} y={600} t={t} at={bSev} c={NEG} r0={180} R={260} /><Rays x={760} y={600} t={t} at={bSev} c={NEG} n={18} r0={150} r1={220} /></>}
    <Pop x={760} y={850} t={t} at={bSev + 0.3}><Pill x={760} y={850} s="months in a row" size={40} bg={NEG} /></Pop>
    <Pop x={1500} y={610} t={t} at={bGym - 0.1}><g transform={`translate(1500,610) rotate(${-12 + 6 * Math.sin(t * 2)})`}>
      <line x1={-110} x2={110} y1={0} y2={0} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      {[-1, 1].map((s) => <g key={s}><rect x={s * 80 - 14} y={-50} width={28} height={100} rx={6} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} /><rect x={s * 112 - 10} y={-34} width={20} height={68} rx={5} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.2} /></g>)}</g></Pop>
    <Pop x={1500} y={760} t={t} at={bMem - 0.1}><Pill x={1500} y={760} s="gym memberships" size={36} /></Pop>
    <TickRing x={1500} y={610} r={170} t={t} n={60} major={5} c={W(0.25)} spin={-4} e={rp(t, bGym, 0.6)} />
  </Svg>;
};

// ── nine → now · 9 day cells × (coral) light one by one; del "day 9" pulses; del2 the strategy card flies into the trash; del3 a shopping cart pops ("new one?").
// b = [nine, del, day9, del2, deleted, del3, shopping]
export const H4Nine: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNine, bDel, bDay9, bDel2, bDeleted, bDel3, bShop] = b; const fly = rp(t, bDeleted, 0.6, EIO); const cx = lerp(620, 1080, fly), cy = lerp(640, 680, fly) - Math.sin(fly * Math.PI) * 140;
  return <Svg>
    {Array.from({ length: H.daysInRow }, (_, i) => <Cell key={i} x={960 + (i - 4) * 150} y={260} w={120} h={96} t={t} lit={bNine + i * 0.13} c={NEG} mark lab={`${i + 1}`} />)}
    <Lb x={960} y={370} s="days in a row" size={32} c={W(0.75)} o={rp(t, bNine + 1.1, 0.4)} />
    {(() => { const n = Array.from({ length: H.daysInRow }, (_, i) => (t >= bNine + i * 0.13 ? 1 : 0) as number).reduce((a, x) => a + x, 0); const o = rp(t, bNine, 0.2) * (1 - 0.75 * rp(t, bDel2 - 0.3, 0.4));
      return n > 0 ? <g opacity={o} transform={sc(960, 560, slamK(t, bNine + (H.daysInRow - 1) * 0.13, 0.12))}><Big x={960} y={640} s={`${n}`} size={230} c={NEG} /></g> : null; })()}
    {t >= bDel && <><Rings x={1560} y={260} t={t} at={bDel} c={NEG} R={160} n={3} /><Pulse x={1560} y={260} t={t} at={bDel} c={NEG} R={120} n={2} /></>}
    <Pop x={1560} y={140} t={t} at={bDay9 - 0.1}><Pill x={1560} y={140} s="day 9" size={40} bg={NEG} /></Pop>
    {/* the strategy card → trash */}
    {fly < 1 && <g opacity={rp(t, bDel2 - 0.2, 0.3) * (1 - fly * 0.9)} transform={sc(cx, cy, lerp(1, 0.2, fly))}>
      <rect x={cx - 130} y={cy - 85} width={260} height={170} rx={18} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
      <rect x={cx - 90} y={cy - 40} width={50} height={36} fill={POS} fillOpacity={0.15} stroke="#fff" strokeWidth={2} /><line x1={cx - 40} y1={cy - 40} x2={cx + 20} y2={cy - 66} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      <Lb x={cx} y={cy + 56} s="strategy" size={30} c="#fff" /></g>}
    <Pop x={1080} y={690} t={t} at={bDel2}><g transform={`translate(1080,690) rotate(${fly > 0.95 ? 6 * Math.sin((t - bDeleted) * 30) * Math.max(0, 1 - (t - bDeleted - 0.6) * 3) : 0})`}>
      <path d="M-70,-60 L-56,80 L56,80 L70,-60 Z" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      <line x1={-90} x2={90} y1={-70} y2={-70} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><rect x={-22} y={-86} width={44} height={14} rx={4} fill="none" stroke="#fff" strokeWidth={2.4} />
      {[-28, 0, 28].map((x) => <line key={x} x1={x} x2={x * 0.85} y1={-36} y2={58} stroke={W(0.5)} strokeWidth={2} />)}</g></Pop>
    <Pop x={1080} y={840} t={t} at={bDeleted}><Pill x={1080} y={840} s="deleted" size={36} bg={NEG} /></Pop>
    <Pop x={1560} y={660} t={t} at={bShop - 0.1}><g transform="translate(1560,660)">
      <path d="M-90,-60 L-66,-60 L-40,40 L60,40 L82,-34 L-56,-34" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={-30} cy={66} r={12} fill="none" stroke="#fff" strokeWidth={2.6} /><circle cx={50} cy={66} r={12} fill="none" stroke="#fff" strokeWidth={2.6} /></g></Pop>
    <Pop x={1560} y={810} t={t} at={bDel3 + 0.6}><Pill x={1560} y={810} s="new one?" size={38} /></Pop>
  </Svg>;
};

// ── now → scam · a 2020 → 2026 rail, the 2026 marker; hole: a depth gauge (plumb line + weight, NO values) lowers slowly (riser) and SLAMS to the bottom on n93 (crash):
// −$93,465 counts and holds; "deepest hole"; "since June". b = [data, twentysix, hole, deepest, n93, jun]
export const H5Hole: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bData, b26, bHole, bDeep, bN93, bJun] = b; const X = (k: number) => 260 + k * (1400 / 6); const rail = rp(t, 0.05, 0.8, EIO);
  const wy = t < bN93 ? lerp(260, 640, rp(t, bHole, bN93 - bHole, (u) => u * u)) : lerp(640, 790, rp(t, bN93, 0.25, EIO)); const jit = shake(t, bN93, 22);
  return <Svg>
    <g transform={`translate(${jit},0)`}>
      <line x1={X(0)} x2={lerp(X(0), X(6), rail)} y1={170} y2={170} stroke={W(0.55)} strokeWidth={2} />
      {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={c01(rail * 7 - k)}><line x1={X(k)} x2={X(k)} y1={158} y2={182} stroke={W(0.5)} strokeWidth={1.6} />
        <Lb x={X(k)} y={230} s={`${2020 + k}`} size={30} c={k >= 4 ? GOLD : W(0.7)} /></g>)}
      <Pop x={X(6)} y={170} t={t} at={b26 - 0.1}><g><circle cx={X(6)} cy={170} r={14} fill={GOLD} /><Rings x={X(6)} y={170} t={t} at={b26} c={GOLD} R={160} n={2} /></g></Pop>
      <Pop x={X(6) - 230} y={110} t={t} at={bData - 0.1}><Pill x={X(6) - 230} y={110} s="end of the data" size={30} /></Pop>
      {/* depth gauge */}
      {t >= bHole - 0.1 && <g opacity={rp(t, bHole - 0.1, 0.3)}>
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={X(6) - 60} x2={X(6) - (i % 3 ? 70 : 90)} y1={260 + i * 45} y2={260 + i * 45} stroke={W(0.35)} strokeWidth={i % 3 ? 1 : 1.8} />)}
        <line x1={X(6)} x2={X(6)} y1={184} y2={wy - 30} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" />
        <path d={`M${X(6) - 26},${wy - 30} L${X(6) + 26},${wy - 30} L${X(6)},${wy + 24} Z`} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={2.6} strokeLinejoin="round" />
        {t < bN93 && <circle cx={X(6)} cy={wy} r={lerp(220, 40, rp(t, bN93 - 2, 2, (u) => u))} fill="none" stroke={NEG} strokeOpacity={0.5 * rp(t, bN93 - 2, 0.4)} strokeWidth={2} />}
        {t >= bN93 && <><Rays x={X(6)} y={790} t={t} at={bN93 + 0.2} c={NEG} n={16} r0={40} r1={180} /><Halo x={X(6)} y={790} t={t} at={bN93 + 0.2} c={NEG} r0={40} R={220} /></>}
      </g>}
    </g>
    <Pop x={760} y={340} t={t} at={0.3}><Pill x={760} y={340} s="original" size={36} /></Pop>
    <g opacity={rp(t, 0.4, 0.6) * (1 - rp(t, bN93, 0.2))}><TickRing x={760} y={560} r={170 + 8 * Math.sin(t * 2.2)} t={t} n={90} major={9} c={W(0.3)} spin={5} />
      <Big x={760} y={600} s="?" size={140} c={W(0.35)} /></g>
    {t < bHole && (() => { const ph = c01((t - bData) / (b26 - bData)); return t >= bData ? <circle cx={lerp(260, 1660, ph)} cy={170} r={9} fill={GOLD} /> : null; })()}
    <Pop x={1300} y={480} t={t} at={bDeep - 0.1}><Pill x={1300} y={480} s="deepest hole" size={38} bg={NEG} /></Pop>
    {t >= bN93 && <g transform={sc(760, 560, slamK(t, bN93 + 0.8, 0.08))}><MoneyCount t={t} x={760} y={600} v={H.hole} at={bN93} d={0.8} size={160} c={NEG} /></g>}
    {t >= bN93 + 0.8 && <Halo x={760} y={560} t={t} at={bN93 + 0.8} c={NEG} r0={240} R={200} />}
    <Pop x={760} y={760} t={t} at={bJun - 0.1}><Pill x={760} y={760} s="since June" size={44} /></Pop>
  </Svg>;
};

const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + " Z";
// ── scam → feel · "start it this summer" (play button + sun), one star of five, a coral "SCAM?" stamp; wrong: struck white + "probably wrong". The −$93,465 rides top-right.
// b = [start, summer, swear, scam, probably, wrong]
export const H6Scam: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bStart, bSum, bSw, bScam, bProb, bWrong] = b;
  return <Svg>
    <Pop x={380} y={620} t={t} at={bStart - 0.1}><g><circle cx={380} cy={620} r={90} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} /><path d="M350,575 L350,665 L430,620 Z" fill="#fff" />
      <Lb x={380} y={760} s="start" size={34} c="#fff" /></g></Pop>
    <Pop x={380} y={290} t={t} at={bSum - 0.15}><g transform="translate(380,290)"><circle r={60} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={2.6} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.6; return <line key={i} x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={Math.cos(a) * 104} y2={Math.sin(a) * 104} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />; })}</g></Pop>
    <Pop x={600} y={290} t={t} at={bSum}><Pill x={640} y={290} s="this summer" size={34} bg={C.peach} /></Pop>
    {Array.from({ length: 5 }, (_, i) => { const x = 930 + i * 110, y = 300; const g = back(t, bSw + i * 0.06, 0.35); return g > 0 ? <g key={i} transform={sc(x, y, g)}>
      <path d={star(x, y, 42)} fill={i === 0 ? "#fff" : "none"} stroke={i === 0 ? "#fff" : W(0.4)} strokeWidth={2.2} strokeLinejoin="round" /></g> : null; })}
    <Stamp x={1150} y={560} s="SCAM?" t={t} at={bScam} c={NEG} size={110} rot={-8} />
    {t >= bScam && <Halo x={1150} y={560} t={t} at={bScam} c={NEG} r0={200} R={200} />}
    <Strike x={1150} y={556} w={460} t={t} at={bProb} c="#fff" />
    <Pop x={1150} y={800} t={t} at={bWrong - 0.15}><Pill x={1150} y={800} s="probably wrong" size={42} /></Pop>
    <g opacity={0.55}><Pill x={1660} y={110} s={money(H.hole)} size={30} bg={NEG} /></g>
  </Svg>;
};

// ── feel → surv · two IDENTICAL rings (same shape, same rectangle inside): "broken" vs "resting"; feel2 they pulse in sync, "=" lands, "same from inside".
// b = [broken, resting, feel2, exactly, same]
export const H7Feel: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBr, bRe, bF2, bEx, bSame] = b; const br = 1 + 0.03 * Math.sin(t * 2.4);
  const ring = (x: number, at: number) => <Pop x={x} y={470} t={t} at={at}><g transform={sc(x, 470, br)}>
    <circle cx={x} cy={470} r={170} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} />
    <TickRing x={x} y={470} r={186} t={t} n={72} major={6} c={W(0.4)} spin={6} />
    <rect x={x - 60} y={430} width={120} height={80} fill="#fff" fillOpacity={0.06} stroke="#fff" strokeWidth={2.4} />
    <line x1={x - 110} x2={x + 110} y1={430} y2={430} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="5 6" /><line x1={x - 110} x2={x + 110} y1={510} y2={510} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="5 6" />
  </g></Pop>;
  return <Svg>
    {ring(560, bBr - 0.15)}{ring(1360, bRe - 0.15)}
    <Pop x={560} y={730} t={t} at={bBr}><Pill x={560} y={730} s="broken" size={42} bg={NEG} /></Pop>
    <Pop x={1360} y={730} t={t} at={bRe}><Pill x={1360} y={730} s="resting" size={42} /></Pop>
    {t >= bF2 && [560, 1360].map((x) => <Pulse key={x} x={x} y={470} t={t} at={bF2} c="#fff" R={260} n={3} />)}
    <Pop x={960} y={470} t={t} at={bEx - 0.1}><Big x={960} y={510} s="=" size={150} c="#fff" /></Pop>
    <Link x1={740} y1={470} x2={1180} y2={470} t={t} at={bF2} d={0.5} c={W(0.6)} bend={0.2} />
    <Pop x={960} y={860} t={t} at={bSame - 0.1}><Pill x={960} y={860} s="same from inside" size={40} /></Pop>
  </Svg>;
};

// ── surv → mic · a normal person + "?" (survive that?), size SLAM: the giant "SIZE" lands (rays, halo, shake). b = [normal, survive, size]
export const H8Size: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNorm, bSurv, bSize] = b; const k = slamK(t, bSize, 0.25); const jit = shake(t, bSize, 20); const fade = 1 - 0.7 * rp(t, bSize, 0.3);
  return <Svg>
    <g opacity={fade} transform={`translate(${jit},0)`}>
      <Pop x={960} y={500} t={t} at={0.05}><Human x={960} y={520} k={2} c="#fff" /></Pop>
      <TickRing x={960} y={470} r={240} t={t} n={90} major={9} c={W(0.3)} spin={5} />
      <Pop x={960} y={800} t={t} at={bNorm - 0.1}><Pill x={960} y={800} s="normal person" size={40} /></Pop>
      <Pop x={1220} y={300} t={t} at={bSurv - 0.1}><Big x={1220} y={360} s="?" size={200} c={C.peach} /></Pop>
    </g>
    {t >= bSize - 0.05 && <g opacity={rp(t, bSize - 0.05, 0.08)} transform={sc(960, 470, k)}><Big x={960} y={560} s="SIZE" size={300} c="#fff" /></g>}
    {t >= bSize && <><Halo x={960} y={470} t={t} at={bSize} c="#fff" r0={300} R={300} /><Rays x={960} y={470} t={t} at={bSize} c="#fff" n={22} r0={330} r1={200} /></>}
  </Svg>;
};

// ── mic → m94 · one NQ contract = a square of 10 strips; micro = one strip (area 1/10). tenth: one strip lifts out and FLIES into the micro slot, morphing into a square of the same area.
// b = [micro, contract, mic2, tenth, size]
export const H9Micro: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMic, bCon, bM2, bTenth, bSize] = b; const S = 400, bx = 560, by = 470, mx = 1360, my = 470; const s10 = S * Math.sqrt(0.1); const f = rp(t, bTenth, 0.8, EIO);
  const sw = lerp(S / 10, s10, f), sh = lerp(S, s10, f); const sx = lerp(bx + S / 2 - S / 20, mx, f), sy = lerp(by, my, f) - Math.sin(f * Math.PI) * 160;
  return <Svg>
    <g opacity={rp(t, 0.05, 0.4)}>
      <rect x={bx - S / 2} y={by - S / 2} width={S} height={S} fill="#fff" fillOpacity={0.05} stroke="#fff" strokeWidth={2.6} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={bx - S / 2 + (i + 1) * S / 10} x2={bx - S / 2 + (i + 1) * S / 10} y1={by - S / 2} y2={by + S / 2} stroke={W(0.3)} strokeWidth={1.2} opacity={rp(t, bM2 + i * 0.04, 0.3)} />)}
      <TickRing x={bx} y={by} r={300} t={t} n={90} major={9} c={W(0.22)} spin={4} />
    </g>
    <Pop x={bx} y={by + S / 2 + 70} t={t} at={0.2}><Pill x={bx} y={by + S / 2 + 70} s="NQ · 1 contract" size={36} /></Pop>
    {t >= bMic - 0.1 && <g opacity={rp(t, bMic - 0.1, 0.3)}><rect x={mx - s10 / 2} y={my - s10 / 2} width={s10} height={s10} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 6" />
      <TickRing x={mx} y={my} r={130} t={t} n={48} major={4} c={POS} spin={-8} o={0.6} /></g>}
    <Pop x={mx} y={my + S / 2 + 70} t={t} at={bMic}><Pill x={mx} y={my + S / 2 + 70} s="micro" size={40} bg={POS} /></Pop>
    {t >= bM2 && <rect x={sx - sw / 2} y={sy - sh / 2} width={sw} height={sh} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={2.6} opacity={rp(t, bM2, 0.3)} />}
    {t >= bTenth + 0.8 && <Rings x={mx} y={my} t={t} at={bTenth + 0.8} c={POS} R={220} n={3} />}
    <g opacity={rp(t, bTenth + 0.6, 0.2)} transform={sc(mx, 230, slamK(t, bTenth + 0.8, 0.15))}><Big x={mx} y={260} s="1/10" size={120} c={POS} /></g>
    <Link x1={bx + 220} y1={by - 120} x2={mx - 90} y2={my - 120} t={t} at={bTenth} d={0.6} c={POS} bend={-0.15} />
    <Pop x={960} y={850} t={t} at={bSize - 0.1}><Pill x={960} y={850} s="1/10 the size" size={40} /></Pop>
  </Svg>;
};

// ── m94 → rule · worst drawdown to scale: NQ −$93,465 (coral), micro −$9,410 on "nine thousand", micro v2 −$3,840 (LILAC) with PILL_UP on m38b; "same edge", "1/10 the heartburn".
// b = [worst, nine, m38, m38b, edge, heartburn]
const KS = 0.0105;
export const H10Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bW, bNine, bM38, bM38b, bEdge, bHb] = b; const x0 = 1500;
  return <Svg>
    <Pop x={960} y={150} t={t} at={bW - 0.1} out={bEdge - 0.3}><Pill x={960} y={150} s="worst drawdown" size={40} /></Pop>
    <SignedBars t={t} x0={x0} y={380} gap={190} k={KS} size={56} bars={[{ v: Z.nqDD, s: "NQ", at: 0.1 }, { v: Z.microDD, s: "micro", at: bNine - 0.2 }, { v: Z.microV2DD, s: "micro v2", at: bM38b, col: LILAC }]} />
    {t >= bNine && <Rings x={x0 + Z.microDD * KS} y={570} t={t} at={bNine + 0.6} c={NEG} R={140} n={2} />}
    <g transform={`translate(0,${lerp(70, 0, rp(t, bM38b, 0.4, EZ))})`} opacity={rp(t, bM38b, 0.25)}><Pill x={1680} y={840} s="version 2" size={34} bg={LILAC} /></g>
    {t >= bM38 && <Pulse x={x0} y={760} t={t} at={bM38} c={LILAC} R={160} n={2} />}
    {t >= bM38b && <Halo x={x0 + Z.microV2DD * KS} y={760} t={t} at={bM38b + 0.7} c={LILAC} r0={40} R={160} />}
    <Pop x={560} y={150} t={t} at={bEdge - 0.1}><Pill x={560} y={150} s="same edge" size={40} bg={POS} /></Pop>
    <Pop x={1180} y={150} t={t} at={bHb - 0.15}><Pill x={1180} y={150} s="1/10 the heartburn" size={40} /></Pop>
    <Link x1={x0 + 20} y1={400} x2={x0 + 20} y2={740} t={t} at={bNine} d={0.8} c={W(0.4)} bend={-0.4} />
  </Svg>;
};

// ── rule → hook · two rule rows: EDGE → "if it works"; rule2 GAVEL: SIZE slams + the gavel strikes → "if you're still there". b = [edge, works, rule2, still, does]
export const H11Rule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEdge, bWorks, bR2, bStill, bDoes] = b; const gv = rp(t, bR2 - 0.25, 0.25, (u) => u * u); const jit = shake(t, bR2, 14);
  const row = (y: number, lab: string, c: string, at: number) => <Pop x={420} y={y} t={t} at={at}><g>
    <circle cx={420} cy={y} r={100} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.8} /><TickRing x={420} y={y} r={114} t={t} n={60} major={5} c={c} spin={6} o={0.6} />
    <Lb x={420} y={y + 16} s={lab} size={46} c={c} w={500} /></g></Pop>;
  return <Svg>
    {row(360, "EDGE", POS, bEdge - 0.15)}
    <Link x1={530} y1={360} x2={880} y2={360} t={t} at={bEdge + 0.2} d={0.4} c={POS} />
    <Pop x={1080} y={360} t={t} at={bWorks - 0.1}><Pill x={1080} y={360} s="if it works" size={44} bg={POS} /></Pop>
    <g transform={`translate(${jit},0)`}>
      {row(620, "SIZE", "#fff", bR2 - 0.1)}
      <Link x1={530} y1={620} x2={880} y2={620} t={t} at={bR2 + 0.2} d={0.4} c="#fff" />
      <Pop x={1120} y={620} t={t} at={bStill - 0.1}><Pill x={1120} y={620} s="if you're still there" size={44} /></Pop>
    </g>
    {t >= bR2 && <Halo x={420} y={620} t={t} at={bR2} c="#fff" r0={120} R={220} />}
    {/* gavel */}
    <g transform={`translate(1580,700) rotate(${lerp(-45, 0, gv)})`} opacity={rp(t, bR2 - 0.6, 0.3)}>
      <line x1={0} y1={0} x2={-150} y2={-150} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <rect x={-210} y={-210} width={110} height={56} rx={10} transform="rotate(45 -155 -182)" fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    </g>
    <line x1={1440} x2={1720} y1={720} y2={720} stroke={W(0.6)} strokeWidth={3} opacity={rp(t, bR2 - 0.6, 0.3)} />
    {t >= bR2 && <Rays x={1460} y={700} t={t} at={bR2} c="#fff" n={12} r0={20} r1={120} />}
    {t >= bDoes && <Pulse x={1120} y={620} t={t} at={bDoes} c="#fff" R={260} n={2} />}
  </Svg>;
};

// ── hook → end · the rectangle with coral cracks drawing ("ruin my own result") and the "?". b = [ruin, result]
export const H12Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRuin, bRes] = b; const cr = rp(t, bRuin, 0.6, EIO);
  return <Svg>
    <OrbBox t={t} x={240} y={330} w={900} h={260} at={0} ext={0.3} brk={0.5} lab={false} />
    {cr > 0 && <g>{[[300, 330, 360, 420, 330, 500], [330, 600, 380, 520, 420, 470], [300, 440, 260, 520, 280, 590]].map((p, i) =>
      <path key={i} d={`M${p[0]},${p[1]} L${p[2]},${p[3]} L${p[4]},${p[5]}`} fill="none" stroke={NEG} strokeWidth={3} pathLength={1} strokeDasharray={`${c01(cr * 1.4 - i * 0.2)} 1`} strokeLinecap="round" />)}</g>}
    <QMark t={t} at={0.2} x={1480} y={460} size={300} fs={false} />
    <Pop x={700} y={800} t={t} at={bRuin - 0.1}><Pill x={700} y={800} s="try to ruin it" size={42} bg={NEG} /></Pop>
    {t >= bRes && <Pulse x={1480} y={420} t={t} at={bRes} c={C.peach} R={300} n={2} />}
  </Svg>;
};
