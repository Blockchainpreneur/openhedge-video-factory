// DAYTRADE v1 · 08_v2 — Round 4, version two. Three internet filters (small boxes, big gaps, full moon), judged 2020–2023 then checked after;
// the filters FLIP between the periods (neutral slots, NO values) → "COINCIDENCE"; Mondays lose in BOTH halves (Mon slot coral twice, no values);
// Kenneth French 1980 (weekend effect, TEAL card); 46 years later → a coffee mug; version 2 = two toggles (buys only, skip Mondays);
// never-seen profit $34,675 → $39,415 and worst drawdown −$93,465 → −$38,260 (SignedBars to scale, exact counts); hook "?".
// Printed numbers: SRC.v2 (unseenFrom/To, ddFrom/To), years 2020–2026, 1980 / 46 (narration; French card from context.md #6).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, Strike, SplitYears, SignedBars } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { SrcCard } from "../../win90/figs/02";
import { Stamp, Toggle, Cell, Human, sc, slamK, Pop, Halo, back, drift, Rings, Rays, shake } from "./07";

const V = SRC.v2;

/** Filter icons: 0 small box (inside a dashed big one), 1 big gap (two levels with a gap arrow), 2 full moon (thin-line circle + craters). */
export const FilterIcon: React.FC<{ k: number; x: number; y: number; t: number; s?: number; o?: number }> = ({ k, x, y, t, s = 1, o = 1 }) => {
  const br = 0.5 + 0.5 * Math.sin(t * 2.6 + k);
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={140} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.6} />
    <TickRing x={0} y={0} r={152} t={t + k} n={60} major={5} c={W(0.3)} spin={6 - k * 4} />
    {k === 0 && <g><rect x={-80} y={-55} width={160} height={110} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="6 6" />
      <rect x={-28} y={-18} width={56} height={36} fill={POS} fillOpacity={0.15 + 0.15 * br} stroke="#fff" strokeWidth={2.6} /></g>}
    {k === 1 && <g><line x1={-90} x2={-20} y1={40} y2={40} stroke="#fff" strokeWidth={3} /><line x1={20} x2={90} y1={-40} y2={-40} stroke="#fff" strokeWidth={3} />
      <line x1={0} x2={0} y1={34} y2={-34} stroke={C.peach} strokeWidth={2.2} strokeDasharray="5 5" /><path d="M-10,-24 L0,-36 L10,-24 M-10,24 L0,36 L10,24" stroke={C.peach} strokeWidth={2.2} fill="none" /></g>}
    {k === 2 && <g><circle r={70} fill="#fff" fillOpacity={0.06 + 0.04 * br} stroke="#fff" strokeWidth={2.6} />
      {[[-22, -18, 14], [24, 10, 18], [-8, 30, 9], [30, -30, 7]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={W(0.55)} strokeWidth={1.4} />)}
      <circle r={86 + 6 * br} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={1.4} /></g>}
  </g>;
};
const FLAB = ["small boxes", "big gaps", "full moon"];

// ── r4 BIG_REVEAL: Ladder round 4 lit + rings burst; r4b "version 2" LILAC pill. b = [version]
export const G1Ladder: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Ladder t={t} step={4}>
  <Rings x={600} y={500} t={t} at={0.1} c={C.peach} R={460} n={3} />
  <Rays x={600} y={500} t={t} at={0.1} c={C.peach} n={18} r0={120} r1={260} />
  <Pop x={600} y={880} t={t} at={b[0] - 0.1}><Pill x={600} y={880} s="version 2" size={40} bg={LILAC} /></Pop>
</Ladder>;

// ── imp → judge · "upgrade for everything": a field of LILAC "+" badges pops; f1/f2/f3 the three filter badges spring in on their words with their pills.
// b = [upgrade, everything, f1, small, f2, big, f3, moon]
export const G2Filters: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bUp, bEv, bF1, bSm, bF2, bBig, bF3, bMoon] = b; const ons = [bF1, bF2, bF3], hits = [bSm, bBig, bMoon];
  return <Svg>
    {Array.from({ length: 11 }, (_, i) => { const x = 230 + i * 146, y = 190 + (i % 2) * 60 + drift(t, i, 6); return <Pop key={i} x={x} y={y} t={t} at={(i < 4 ? bUp : bEv) + (i % 4) * 0.07}>
      <g><circle cx={x} cy={y} r={24} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={2} /><path d={`M${x},${y - 11} V${y + 11} M${x - 11},${y} H${x + 11}`} stroke={LILAC} strokeWidth={3} strokeLinecap="round" /></g></Pop>; })}
    <Pop x={960} y={110} t={t} at={bUp - 0.1}><Pill x={960} y={110} s="upgrades" size={36} bg={LILAC} /></Pop>
    {/* the rectangle waiting for its upgrades (until the filters arrive) */}
    <g opacity={rp(t, 0.05, 0.4) * (1 - rp(t, bF1 - 0.2, 0.4))} transform={sc(960, 510, lerp(1, 0.6, rp(t, bF1 - 0.2, 0.4)))}>
      <TickRing x={960} y={510} r={200} t={t} n={90} major={9} c={W(0.35)} spin={5} />
      <rect x={890} y={460} width={140} height={100} fill={POS} fillOpacity={0.1} stroke="#fff" strokeWidth={2.8} />
      <line x1={780} x2={1140} y1={460} y2={460} stroke={W(0.4)} strokeDasharray="8 8" strokeWidth={1.6} /><line x1={780} x2={1140} y1={560} y2={560} stroke={W(0.4)} strokeDasharray="8 8" strokeWidth={1.6} />
      {Array.from({ length: 11 }, (_, i) => <Link key={i} x1={230 + i * 146} y1={214 + (i % 2) * 60} x2={960} y2={455} t={t} at={(i < 4 ? bUp : bEv) + (i % 4) * 0.07 + 0.2} d={0.35} c={LILAC} o={0.5} packet={false} />)}
    </g>
    {[0, 1, 2].map((k) => { const x = 420 + k * 540; return <g key={k}>
      <Pop x={x} y={510} t={t} at={ons[k]}><FilterIcon k={k} x={x} y={510} t={t} /></Pop>
      {t >= hits[k] && <Rings x={x} y={510} t={t} at={hits[k]} c="#fff" R={200} n={2} />}
      <Pop x={x} y={730} t={t} at={hits[k] - 0.1}><Pill x={x} y={730} s={FLAB[k]} size={40} /></Pop>
      {k > 0 && <Link x1={x - 540 + 160} y1={510} x2={x - 160} y2={510} t={t} at={ons[k]} d={0.3} c={W(0.5)} />}
    </g>; })}
  </Svg>;
};

// ── judge → sm · the exam: SplitYears; the three filter icons drop into the white half on "twenty twenty", then are checked on the GOLD half ("years after").
// b = [judged, twenty, chk, years]
export const G3Judge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bJ, bTw, bChk, bYrs] = b;
  return <Svg>
    <SplitYears t={t} y={640} at={0.05} l={bTw} r={bYrs} labL="judged here" labR="checked after" />
    {[0, 1, 2].map((k) => { const x = 600 + k * 360; return <g key={k}>
      <g transform={sc(x, 300, lerp(0.55, 0.45, rp(t, bChk, 0.5)))}><FilterIcon k={k} x={x} y={300} t={t} /></g>
      <Link x1={x} y1={380} x2={660} y2={590} t={t} at={bTw + k * 0.1} d={0.4} c="#fff" bend={0.05} />
      <Link x1={x} y1={380} x2={1360} y2={590} t={t} at={bYrs + k * 0.1} d={0.4} c={GOLD} bend={-0.05} />
    </g>; })}
    <Pop x={330} y={300} t={t} at={bJ - 0.1}><Pill x={330} y={300} s="judged" size={40} /></Pop>
    {t >= bTw && <Pulse x={660} y={640} t={t} at={bTw} c="#fff" R={260} n={2} />}
    {t >= bYrs && <Pulse x={1360} y={640} t={t} at={bYrs} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── sm → one · the flip: two rows (small boxes, big gaps) × two periods. Lit in the white half, dim in the GOLD half (NO values), "flips" arrows;
// coin "edges?" struck; coin2 STAMP "COINCIDENCE" slams; coin3 a bow tie snaps on ("dress well"). b = [brilliant, useless, bg, flip, coin, coin2, dress]
const FX = 520, FW = 1300; const FXk = (k: number) => FX + (k / 7) * FW;
export const G4Flip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBr, bUse, bBg, bFlip, bCoin, bCoin2, bDress] = b; const L = (FXk(0) + FXk(4)) / 2, R = (FXk(4) + FXk(7)) / 2;
  const row = (y: number, lab: string, on: number, lit: number, dim: number) => { const g = rp(t, on, 0.4, EZ); const gl = rp(t, lit, 0.3), gd = rp(t, dim, 0.3); const jit = shake(t, bCoin2, 8);
    return <g opacity={g * (1 - 0.45 * rp(t, bCoin2, 0.4))} transform={`translate(${jit},0)`}>
      <Lb x={FX - 30} y={y + 12} s={lab} size={36} a="end" c="#fff" />
      <rect x={L - 260} y={y - 56} width={520} height={112} rx={16} fill={POS} fillOpacity={0.16 * gl} stroke={gl > 0 ? POS : W(0.35)} strokeWidth={gl > 0 ? 2.6 : 1.4} strokeDasharray={gl > 0 ? undefined : "6 6"} />
      {gl > 0 && <g transform={`translate(${L},${y}) scale(${back(t, lit, 0.35)})`}><circle r={32} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" /></g>}
      <rect x={R - 210} y={y - 56} width={420} height={112} rx={16} fill="none" stroke={gd > 0 ? W(0.5) : W(0.35)} strokeWidth={1.4} strokeDasharray="6 6" />
      {gd > 0 && <g opacity={gd}><line x1={R - 30} x2={R + 30} y1={y} y2={y} stroke={W(0.6)} strokeWidth={4} strokeLinecap="round" /></g>}
      {gd > 0 && <path d={`M${L + 270},${y - 30} Q${(L + R) / 2 + 20},${y - 110} ${R - 220},${y - 30}`} fill="none" stroke={C.peach} strokeWidth={2.4} pathLength={1} strokeDasharray={`${gd} 1`} />}
      {gd > 0 && <Pill x={(L + R) / 2 + 20} y={y - 100} s="flips" size={30} bg={C.peach} o={gd} />}
    </g>; };
  return <Svg>
    <SplitYears t={t} x={FX} w={FW} y={210} at={0} l={0.05} r={0.15} labL="2020–2023" labR="2024–2026" o={0.75} />
    {row(470, "small boxes", 0, bBr, bUse)}
    {row(680, "big gaps", bBg - 0.2, bFlip - 0.1, bFlip + 0.1)}
    <Pop x={960} y={850} t={t} at={bCoin - 0.1} out={bCoin2}><Pill x={960} y={850} s="edges?" size={44} /></Pop>
    <Strike x={960} y={846} w={190} t={t} at={bCoin + 0.4} c="#fff" />
    <Stamp x={1000} y={580} s="COINCIDENCE" t={t} at={bCoin2} c={NEG} size={92} rot={-6} />
    {t >= bCoin2 && <Halo x={1000} y={580} t={t} at={bCoin2} c={NEG} r0={300} R={260} />}
    {/* the bow tie: coincidences that learned to dress well */}
    <Pop x={1000} y={470} t={t} at={bDress - 0.1}><g transform={`translate(1000,470) rotate(${-6 + 4 * Math.sin(t * 3)})`}>
      <path d="M0,0 L-56,-30 L-56,30 Z M0,0 L56,-30 L56,30 Z" fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" /><circle r={10} fill="#fff" /></g></Pop>
  </Svg>;
};

// ── one → fr · Mondays: SplitYears + Mon–Fri slots above each half (neutral, NO values). mon RECORD_SCRATCH: "MON" slams (shake + rings);
// m1 the Mon slot of 2020–2023 lights coral; m2 the Mon slot of 2024–2026 lights coral. b = [one, both, mon, lost, m2, again]
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
export const G5Mondays: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOne, bBoth, bMon, bLost, bM2, bAgain] = b; const jit = shake(t, bMon, 16); const kM = slamK(t, bMon, 0.18);
  return <Svg>
    <SplitYears t={t} y={780} at={0.05} l={bBoth} r={bBoth + 0.25} />
    <Pop x={400} y={150} t={t} at={bOne - 0.1}><Pill x={400} y={150} s="1 pattern" size={40} /></Pop>
    <Pop x={1520} y={150} t={t} at={bBoth - 0.1}><Pill x={1520} y={150} s="both periods" size={40} /></Pop>
    <g transform={`translate(${jit},0)`}>
      {[660, 1360].map((cx, h) => DAYS.map((d, i) => { const x = cx + (i - 2) * 120; return <g key={`${h}${i}`} opacity={rp(t, 0.2 + i * 0.06 + h * 0.2, 0.3)}>
        <Cell x={x} y={570} w={104} h={96} t={t} lab={d} lit={i === 0 ? (h ? bAgain : bLost) : undefined} c={NEG} />
        {i === 0 && t >= bMon && t < bMon + 0.6 && <rect x={x - 60} y={516} width={120} height={108} rx={12} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - rp(t, bMon, 0.6)} />}
      </g>; }))}
    </g>
    {t >= bMon - 0.05 && <g opacity={rp(t, bMon - 0.05, 0.1)} transform={sc(960, 300, kM)}>
      <Big x={960} y={360} s="MON" size={190} c={t >= bLost ? NEG : "#fff"} /></g>}
    {t >= bMon && <><Rings x={960} y={300} t={t} at={bMon} c="#fff" R={380} n={3} /><Rays x={960} y={300} t={t} at={bMon} c="#fff" n={16} r0={160} r1={180} /></>}
    <Link x1={860} y1={380} x2={420} y2={512} t={t} at={bLost} d={0.4} c={NEG} />
    <Link x1={1060} y1={380} x2={1120} y2={512} t={t} at={bAgain} d={0.4} c={NEG} />
    {t >= bLost && <Pulse x={420} y={570} t={t} at={bLost} c={NEG} R={160} n={2} />}
    {t >= bAgain && <Pulse x={1120} y={570} t={t} at={bAgain} c={NEG} R={160} n={2} />}
    {t >= bM2 && <Pop x={1360} y={680} t={t} at={bM2}><Pill x={1360} y={680} s="again" size={34} bg={NEG} /></Pop>}
  </Svg>;
};

// ── fr → mug · Kenneth French · 1980 (TEAL card, "Stock returns and the weekend effect", Journal of Financial Economics); Fri → Sat/Sun → Mon with a downward drift glyph;
// "stocks" pill; fr2 "different market" → "still Mondays" (Mon slot coral pulses). b = [nineteen, kenneth, stocks, drifting, weekends, fr2, still]
export const G6French: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b1980, bKen, bSt, bDr, bWk, bFr2, bStill] = b; const days = ["Fri", "Sat", "Sun", "Mon"]; const xs = [560, 820, 1080, 1340]; const dd = rp(t, bDr, 1.0, EIO);
  return <Svg>
    <Pop x={1600} y={250} t={t} at={b1980 - 0.1}><g><circle cx={1600} cy={250} r={110} fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeWidth={2.4} />
      <TickRing x={1600} y={250} r={124} t={t} n={60} major={5} c={TEAL} spin={5} o={0.6} /><Big x={1600} y={278} s="1980" size={74} c="#fff" /></g></Pop>
    <SrcCard t={t} x={140} y={160} w={1180} l1="Kenneth French · 1980" l2="Stock returns and the weekend effect" at={bKen} at2={bKen + 0.4} c={TEAL} />
    <Lb x={180} y={390} s="Journal of Financial Economics" size={30} a="start" c={TEAL} o={rp(t, bKen + 0.6, 0.4)} />
    {days.map((d, i) => <g key={d} opacity={rp(t, bSt - 0.3 + i * 0.08, 0.3)}>
      <Cell x={xs[i]} y={600} w={170} h={100} t={t} lab={d} lit={i === 3 ? bWk : undefined} c={NEG} o={i === 1 || i === 2 ? 0.6 : 1} />
    </g>)}
    {dd > 0 && <g><path d={`M${xs[0]},540 C${xs[1]},470 ${xs[2]},560 ${xs[3]},680`} fill="none" stroke={NEG} strokeWidth={2.6} pathLength={1} strokeDasharray={`${dd} 1`} transform="translate(0,-10)" />
      {dd >= 1 && <path d={`M${xs[3] - 24},${656} L${xs[3]},${670} L${xs[3] + 8},${644}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />}</g>}
    <Pop x={560} y={800} t={t} at={bSt - 0.1} out={bFr2}><Pill x={560} y={800} s="stocks" size={40} /></Pop>
    <Pop x={820} y={800} t={t} at={bWk - 0.1}><Pill x={820} y={800} s="weekend effect" size={34} bg={TEAL} /></Pop>
    <Pop x={560} y={800} t={t} at={bFr2}><Pill x={560} y={800} s="different market" size={36} /></Pop>
    <Pop x={1340} y={800} t={t} at={bStill - 0.1}><Pill x={1340} y={800} s="still Mondays" size={40} bg={NEG} /></Pop>
    {t >= bStill && <Rings x={xs[3]} y={600} t={t} at={bStill} c={NEG} R={200} n={3} />}
  </Svg>;
};

// ── mug → v2 · a rail 1980 → 2026, "46" years counts; mug2 the coffee mug draws (steam, "MONDAYS" on it), "most robust finding". b = [fortysix, later, mug2, robust, coffee]
export const G7Mug: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b46, bLater, bMug2, bRob, bCof] = b; const rail = rp(t, 0.05, 0.8, EIO); const n = Math.round(rp(t, b46, 0.6, EIO) * 46); const mg = rp(t, bMug2 - 0.1, 0.8, EIO);
  const mx = 900, my = 600; const fill = rp(t, bCof, 0.6, EZ);
  return <Svg>
    <line x1={300} x2={lerp(300, 1620, rail)} y1={200} y2={200} stroke={W(0.55)} strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={300 + k * 264} x2={300 + k * 264} y1={190} y2={210} stroke={W(0.4)} strokeWidth={1.4} opacity={rail} />)}
    <g opacity={rail}><circle cx={300} cy={200} r={12} fill={TEAL} /><Lb x={300} y={260} s="1980" size={32} c={TEAL} /></g>
    {t >= bLater && <Pop x={1620} y={200} t={t} at={bLater}><g><circle cx={1620} cy={200} r={12} fill={GOLD} /><Lb x={1620} y={260} s="2026" size={32} c={GOLD} /></g></Pop>}
    {[0, 1].map((k) => { const ph = ((t * 0.3) + k / 2) % 1; return <circle key={k} cx={lerp(300, 1620, ph)} cy={200} r={4} fill="#fff" opacity={0.7 * rail} />; })}
    <g transform={sc(960, 130, slamK(t, b46 + 0.6, 0.12))} opacity={rp(t, b46 - 0.1, 0.2)}><Big x={960} y={150} s={`${n} years`} size={96} c="#fff" /></g>
    {/* the mug */}
    <g opacity={mg} transform={sc(mx, my, lerp(0.8, 1, mg))}>
      <path d={`M${mx - 150},${my - 170} L${mx - 130},${my + 150} Q${mx - 126},${my + 180} ${mx - 96},${my + 180} L${mx + 96},${my + 180} Q${mx + 126},${my + 180} ${mx + 130},${my + 150} L${mx + 150},${my - 170} Z`}
        fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.8} strokeLinejoin="round" />
      <clipPath id="mug8"><path d={`M${mx - 150},${my - 170} L${mx - 130},${my + 150} Q${mx - 126},${my + 180} ${mx - 96},${my + 180} L${mx + 96},${my + 180} Q${mx + 126},${my + 180} ${mx + 130},${my + 150} L${mx + 150},${my - 170} Z`} /></clipPath>
      <rect clipPath="url(#mug8)" x={mx - 160} y={lerp(my + 190, my - 120, fill) + 6 * Math.sin(t * 3)} width={320} height={360} fill={C.peach} fillOpacity={0.22} />
      <path d={`M${mx + 146},${my - 100} C${mx + 260},${my - 100} ${mx + 260},${my + 90} ${mx + 136},${my + 90}`} fill="none" stroke="#fff" strokeWidth={2.8} />
      <text x={mx} y={my + 20} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={600} fontSize={46} letterSpacing="0.04em" opacity={rp(t, bMug2 + 0.5, 0.4)}>MONDAYS</text>
      {[0, 1, 2].map((k) => { const ph = ((t * 0.5) + k / 3) % 1; const x0 = mx - 60 + k * 60; return <path key={k} d={`M${x0},${my - 200 - ph * 40} q20,-30 0,-60 q-20,-30 0,-60`} fill="none" stroke="#fff" strokeOpacity={0.6 * (1 - ph)} strokeWidth={2.2} strokeLinecap="round" />; })}
    </g>
    <Pop x={1460} y={520} t={t} at={bRob - 0.1}><Pill x={1460} y={520} s="most robust finding" size={36} /></Pop>
    <Link x1={1300} y1={540} x2={mx + 170} y2={my - 40} t={t} at={bRob + 0.1} d={0.4} c={W(0.6)} />
    {t >= bCof && <Rings x={mx} y={my} t={t} at={bCof} c={C.peach} R={300} n={2} />}
  </Svg>;
};

// ── v2 → un · the LILAC "v2" ring; v2b SplitYears with the FROZEN lock at 2024 ("known by 2023"); ru1 SWITCH "buys only" flips on (up-arrow); ru2 SWITCH "skip Mondays" flips on (Mon struck).
// b = [version, v2b, known, ru1, buys, ru2, skip]
export const G8Rules: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bVer, bV2b, bKnown, bR1, bBuys, bR2, bSkip] = b; const cx = 440, cy = 470;
  return <Svg>
    <Pop x={cx} y={cy} t={t} at={bVer - 0.15}><g>
      <circle cx={cx} cy={cy} r={180} fill="rgba(4,9,13,0.55)" stroke={LILAC} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={180} fill="none" stroke={LILAC} strokeOpacity={0.15} strokeWidth={16} />
      <TickRing x={cx} y={cy} r={200} t={t} n={80} major={8} c={LILAC} spin={6} o={0.7} />
      <Big x={cx} y={cy + 55} s="v2" size={170} c={LILAC} /></g></Pop>
    <Pop x={cx} y={740} t={t} at={bVer + 0.2}><Pill x={cx} y={740} s="version 2" size={40} bg={LILAC} /></Pop>
    <SplitYears t={t} x={860} w={980} y={250} at={bV2b} l={bV2b + 0.3} frz={bKnown} labL="known" labR="" />
    <Pop x={1080} y={110} t={t} at={bKnown + 0.6}><Pill x={1080} y={110} s="known by 2023" size={32} /></Pop>
    <Toggle x={960} y={560} t={t} on={bR1} c={LILAC} label="buys only" />
    <Toggle x={960} y={740} t={t} on={bR2} c={LILAC} label="skip Mondays" />
    <Link x1={cx + 200} y1={cy} x2={890} y2={560} t={t} at={bR1 - 0.3} d={0.3} c={LILAC} />
    <Link x1={cx + 200} y1={cy + 40} x2={890} y2={740} t={t} at={bR2 - 0.3} d={0.3} c={LILAC} />
    <Pop x={1560} y={560} t={t} at={bBuys - 0.1}><g><circle cx={1560} cy={560} r={44} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.4} />
      <path d="M1560,584 L1560,536 M1542,552 L1560,534 L1578,552" stroke={POS} strokeWidth={4} fill="none" strokeLinecap="round" /></g></Pop>
    <Pop x={1560} y={740} t={t} at={bSkip - 0.1}><g><Cell x={1560} y={740} w={110} h={90} t={t} lab="Mon" lit={bSkip - 0.1} c={NEG} />
      <line x1={1500} y1={790} x2={1620} y2={690} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g></Pop>
  </Svg>;
};

// ── un → dd · GOLD "never seen" tag; to-scale bars: original +$34,675 (white) then version 2 +$39,415 (LILAC). un3 RISER→CASH: a LILAC ghost pulses (build-up),
// the v2 bar shoots out on the cue (rays) and its value counts and lands; "fewer trades". b = [unseen, thirtyfour, un3, few]
const KP = 0.018;
export const G9Unseen: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bUn, b34, bUn3, bFew] = b; const x0 = 330; const pre = rp(t, bUn3 - 1.0, 1.0, (u) => u) * (1 - rp(t, bUn3, 0.15));
  return <Svg>
    <Pop x={960} y={150} t={t} at={bUn - 0.1}><Pill x={960} y={150} s="never seen · 2024–2026" size={38} bg={GOLD} /></Pop>
    <TickRing x={1640} y={180} r={70} t={t} n={40} major={4} c={GOLD} spin={8} o={0.6} />
    {pre > 0 && <rect x={x0} y={660 - 26} width={V.unseenTo * KP * (0.2 + 0.8 * pre)} height={52} fill="none" stroke={LILAC} strokeOpacity={0.3 + 0.5 * pre * (0.5 + 0.5 * Math.sin(t * 18))} strokeWidth={2} strokeDasharray="8 8" />}
    <SignedBars t={t} x0={x0} y={430} gap={230} k={KP} size={72} bars={[{ v: V.unseenFrom, s: "original", at: b34 - 0.2, col: "#fff" }, { v: V.unseenTo, s: "version 2", at: bUn3, col: LILAC }]} />
    {t >= bUn3 && <><Rays x={x0} y={660} t={t} at={bUn3} c={LILAC} n={14} r0={30} r1={160} /><Halo x={x0 + V.unseenTo * KP} y={660} t={t} at={bUn3 + 0.8} c={LILAC} r0={60} R={200} /></>}
    <Link x1={x0 + V.unseenFrom * KP + 300} y1={460} x2={x0 + V.unseenTo * KP + 300} y2={610} t={t} at={bUn3 + 0.9} d={0.4} c={LILAC} bend={-0.3} />
    <Pop x={1500} y={850} t={t} at={bFew - 0.1}><Pill x={1500} y={850} s="fewer trades" size={38} /></Pop>
  </Svg>;
};

// ── dd → hook · "worst drawdown": original −$93,465 (coral) then dd2 REVEAL version 2 −$38,260 (LILAC) to scale; half "less than half" marker at 50% of the original.
// b = [worst, ninetythree, dd2, half]
const KD = 0.0095;
export const G10DD: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bW, b93, bDd2, bHalf] = b; const x0 = 1450; const hx = x0 + (V.ddFrom / 2) * KD; const hg = rp(t, bHalf, 0.5, EZ);
  return <Svg>
    <Pop x={960} y={150} t={t} at={bW - 0.1}><Pill x={960} y={150} s="worst drawdown" size={40} /></Pop>
    <SignedBars t={t} x0={x0} y={430} gap={230} k={KD} size={64} bars={[{ v: V.ddFrom, s: "original", at: b93 - 0.2 }, { v: V.ddTo, s: "version 2", at: bDd2, col: LILAC }]} />
    {t >= bDd2 && <><Rings x={x0 + V.ddTo * KD} y={660} t={t} at={bDd2 + 0.6} c={LILAC} R={220} n={3} /><Rays x={x0} y={660} t={t} at={bDd2} c={LILAC} n={12} r0={30} r1={120} /></>}
    {hg > 0 && <g opacity={hg}><line x1={hx} x2={hx} y1={lerp(430, 370, hg)} y2={lerp(430, 615, hg)} stroke="#fff" strokeWidth={2.4} strokeDasharray="8 6" />
      <circle cx={hx} cy={430} r={8} fill="#fff" /></g>}
    <Pop x={hx} y={300} t={t} at={bHalf}><Pill x={hx} y={300} s="less than half" size={40} bg={LILAC} /></Pop>
    <TickRing x={x0} y={545} r={40} t={t} n={24} major={4} c={W(0.4)} spin={10} />
  </Svg>;
};

// ── hook → end · the v2 ring smiles ("happy ending?"), hook2 the smile flattens + "?" ; hook3 the human glyph lights ("hardest test"), "</>" struck on "code".
// b = [happy, not, hardest, code]
export const G11Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHap, bNot, bHard, bCode] = b; const sm = rp(t, bHap, 0.5, EZ) * (1 - rp(t, bNot, 0.4, EIO)); const cx = 960, cy = 430;
  return <Svg>
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.5)" stroke={LILAC} strokeWidth={3} />
    <TickRing x={cx} y={cy} r={190} t={t} n={80} major={8} c={LILAC} spin={-5} o={0.6} />
    <circle cx={cx - 55} cy={cy - 40} r={12} fill={LILAC} /><circle cx={cx + 55} cy={cy - 40} r={12} fill={LILAC} />
    <path d={`M${cx - 80},${cy + 50} Q${cx},${cy + 50 + 80 * sm} ${cx + 80},${cy + 50}`} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" />
    <Pop x={cx} y={700} t={t} at={bHap - 0.1}><Pill x={cx} y={700} s="happy ending?" size={42} /></Pop>
    {t >= bNot && <QMark t={t} at={bNot} x={1500} y={430} size={280} fs={false} />}
    <Pop x={420} y={470} t={t} at={bHard - 0.1}><g><Human x={420} y={470} k={1.6} c={C.peach} /><Rings x={420} y={430} t={t} at={bHard} c={C.peach} R={220} n={2} /></g></Pop>
    <Pop x={420} y={700} t={t} at={bHard + 0.2}><Pill x={420} y={700} s="hardest test" size={36} bg={C.peach} /></Pop>
    <g opacity={rp(t, bHard + 0.6, 0.4) * 0.8}><Big x={cx} y={860} s="</>" size={90} c={W(0.7)} /></g>
    <Strike x={cx} y={830} w={200} t={t} at={bCode} c="#fff" />
  </Svg>;
};
export { Human };
