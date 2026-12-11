// BOTS v2 · 05_history — Upgrade 3: more history. v1's 6 years (2020–2025) with 4 regime glyphs curl into ONE cycle ring; v2 (schematic): the timeline
// extends left (dashed, "before 2020"), separate forward windows walk along it, each with its own EMPTY report slot (no years, lengths or counts);
// pause: better? / worse? scale; McLean · Pontiff 2016 (97 predictors, −26% out of sample, −58% after publication) on a card-anchored axis;
// Neely · Weller · Ulrich 2009: 1970s–80s genuine → gone by the early 1990s (glitch); worse but more honest; heart ring flat-lines; every study decays ("−").
import React from "react";
import { PersonBadge } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C } from "../../bots/motifs";
import { Ladder8, PaperCard, QMark } from "../story";
import { SRC, EXT } from "../data";
import { Rings, Rays, slam, shake, win, PopAt, PillAt, P, Orbit, MINUS } from "./04";

const CX = 960, CY = 470;

// ── r · Ladder8 step 3; a ring of year ticks wraps ring 3 on "history"
export const Ladder05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bMore, bHist] }) => {
  const r3 = 52 + 2 * 44; const e = rp(t, bHist, 0.9, EIO);
  return <Ladder8 t={t} step={3}>
    <Rings x={520} y={520} t={t} at={bMore} c={TEAL} R={240} n={2} />
    <g transform={`rotate(${t * 20} 520 520)`} opacity={e}>{Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; if (i / 48 > e) return null; const [x0, y0] = P(520, 520, r3 + 8, a), [x1, y1] = P(520, 520, r3 + (i % 8 === 0 ? 30 : 18), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={TEAL} strokeWidth={i % 8 === 0 ? 2 : 1.2} />; })}</g>
  </Ladder8>;
};

// ── six/cyc/one · v1's six years on a timeline with 4 regime glyphs (covid dip, oil spike, Nasdaq run, gold), then the line curls into one cycle ring
export const Six05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bSix, bYears, bCovid, bOil, bNdq, bGold, bOne, bCycle] }) => {
  const m = rp(t, bOne, 1.0, EIO); const x0 = 300, x1 = 1620, ly = 560, rr = 250, cy = 470;
  const pos = (u: number, off = 0) => { const lx = lerp(x0, x1, u), lyy = ly + off; const [cx_, cy_] = P(CX, cy, rr + off, -Math.PI / 2 + u * Math.PI * 2 * 0.985); return [lerp(lx, cx_, m), lerp(lyy, cy_, m)] as const; };
  const draw = rp(t, 0, 0.9, EIO);
  const line = path(Array.from({ length: 121 }, (_, i) => pos((i / 120) * draw)));
  const years = [2020, 2021, 2022, 2023, 2024, 2025];
  const glyph = (u: number, at: number, col: string, d: string, lab: string) => { const e = rp(t, at, 0.5, EZ); if (e <= 0) return null; const [gx, gy] = pos(u, -110 * (1 - m * 0.5));
    return <g key={lab}><g transform={`translate(${gx},${gy}) scale(${0.9 + 0.1 * slam(t, at)})`}><Glow d={d} c={col} sw={2.6} e={e} /></g>
      <g opacity={e * (1 - m)}><Pill x={gx} y={gy - 70} s={lab} size={28} bg={col} /></g>
      {t >= at && <Rings x={gx} y={gy} t={t} at={at} c={col} R={120} n={1} />}</g>; };
  return <Svg>
    <Orbit t={t} x={CX} y={cy} r={420} n={48} c={TEAL} o={0.3} />
    <Glow d={line} c={W(0.9)} sw={2.4} />
    {years.map((y, k) => { const e = rp(t, bYears + k * 0.08, 0.35); const [tx, ty] = pos(k / 6); const [tx2, ty2] = pos(k / 6, 14); const [lx, ly_] = pos((k + 0.5) / 6, 50);
      return <g key={y} opacity={e}><line x1={tx} y1={ty} x2={tx2} y2={ty2} stroke={W(0.7)} strokeWidth={1.6} /><Lb x={lx} y={ly_ + 10} s={String(y)} size={28} c={W(0.75)} /></g>; })}
    {glyph(0.04, bCovid, NEG, "M-40,-20 L-10,30 L40,-30", "covid")}
    {glyph(0.42, bOil, GOLD, "M-40,20 L-5,20 L5,-40 L15,20 L40,20", "oil spike")}
    {glyph(0.66, bNdq, LILAC, "M-40,10 L-20,-10 L-20,10 L0,-10 L0,10 L20,-10 L20,10 L40,-10", "Nasdaq run")}
    {glyph(0.92, bGold, GOLD, "M0,-30 L26,-15 L26,15 L0,30 L-26,15 L-26,-15 Z", "gold")}
    {/* the counter */}
    <g opacity={rp(t, bSix, 0.3) * (1 - m)}><PopAt t={t} at={bSix} x={CX} y={260}><Big x={0} y={0} s={`${SRC.years}`} size={150} c="#fff" /></PopAt></g>
    <g opacity={rp(t, bYears, 0.3) * (1 - m)}><Lb x={CX} y={320} s="years · v1" size={34} c={W(0.8)} /></g>
    {/* one cycle */}
    <g opacity={m}><PopAt t={t} at={bOne + 0.3} x={CX} y={cy + 50}><Big x={0} y={0} s="1" size={150} c={TEAL} /></PopAt></g>
    <PillAt t={t} at={bCycle} x={CX} y={cy + 350} s="one cycle" size={34} bg={TEAL} />
    {t >= bOne && <Rings x={CX} y={cy} t={t} at={bOne + 0.6} c={TEAL} R={320} n={2} />}
  </Svg>;
};

// ── v2/win/each · v2 (design): the timeline extends left as dashed ("before 2020"); separate forward windows walk along it, each with its own empty report slot
export const Windows05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bTwo, bBack, bFur, bWalks, bFwd, bSev, bSep, bWin, bEach, bRep] }) => {
  const xa = 160, xv = 1000, xb = 1740, ly = 600; const ext = rp(t, bBack, 0.9, EIO); const xl = lerp(xv, xa, ext);
  const NW = 4, ww = 260; const sep = rp(t, bSep, 0.9, EZ);
  const home = (k: number) => lerp(xa + 30, xb - 30 - ww, k / (NW - 1));
  return <Svg>
    <TickRing x={CX} y={ly} r={720} t={t} n={240} major={20} c={W(0.12)} spin={1} />
    {/* v1 solid segment */}
    <Glow d={`M${xv},${ly} H${xb}`} c={W(0.9)} sw={2.4} e={rp(t, 0, 0.6)} />
    <g opacity={rp(t, 0, 0.5)}><Lb x={(xv + xb) / 2} y={ly + 56} s="v1 · 2020–2025" size={28} c={W(0.75)} /></g>
    {/* dashed extension into the past */}
    {ext > 0 && <line x1={xl} x2={xv} y1={ly} y2={ly} stroke={TEAL} strokeWidth={2.4} strokeDasharray="10 9" />}
    {Array.from({ length: 24 }, (_, i) => { const x = lerp(xa, xv, i / 24); return x >= xl && <line key={i} x1={x} x2={x} y1={ly} y2={ly + 10} stroke={TEAL} strokeOpacity={0.6} />; })}
    <PillAt t={t} at={bFur} x={(xa + xv) / 2} y={ly + 56} s="before 2020" size={30} bg={TEAL} />
    {/* callback: v1's one-cycle ring sits on the v1 segment until the windows arrive */}
    {(() => { const e = rp(t, 0, 0.6) * (1 - rp(t, bWalks, 0.5)); if (e <= 0) return null; const x = (xv + xb) / 2, y = ly - 190;
      return <g opacity={e}><circle cx={x} cy={y} r={90} fill="none" stroke={TEAL} strokeWidth={2.4} /><TickRing x={x} y={y} r={104} t={t} n={6} major={1} c={TEAL} spin={20} />
        <Lb x={x} y={y + 18} s="1" size={60} c={TEAL} /><line x1={x} x2={x} y1={y + 104} y2={ly - 10} stroke={TEAL} strokeDasharray="2 6" /></g>; })()}
    {t >= bBack && t < bWalks && <Rings x={xv} y={ly} t={t} at={bBack} c={TEAL} R={240} n={2} />}
    {/* walking windows */}
    {Array.from({ length: NW }, (_, k) => { const e = rp(t, bWalks + k * 0.15, 0.5); if (e <= 0) return null;
      const walk = rp(t, bFwd, 1.2, EIO); const start = lerp(xa + 30, xa + 30 + k * 60, 1); const x = lerp(lerp(start, start + 180, walk), home(k), sep) + (sep < 1 ? 0 : 6 * Math.sin(t * 2 + k));
      const yb = ly - 40; const rep = rp(t, bEach + k * 0.12, 0.5, EZ); const rl = rp(t, bRep + k * 0.1, 0.5);
      return <g key={k} opacity={e}>
        <path d={`M${x},${yb + 16} V${yb} H${x + ww} V${yb + 16}`} fill="none" stroke={POS} strokeWidth={2.6} />
        <rect x={x} y={yb - 6} width={ww} height={12} fill={POS} fillOpacity={0.12} />
        {/* forward arrow */}
        <path d={`M${x + ww - 22},${yb - 22} L${x + ww - 6},${yb - 12} L${x + ww - 22},${yb - 2}`} fill="none" stroke={POS} strokeWidth={2} opacity={1 - sep * 0.5} />
        {rep > 0 && <g opacity={rep} transform={`translate(${x + ww / 2},${lerp(yb - 40, yb - 190, rep)})`}>
          <rect x={-80} y={-90} width={160} height={180} rx={12} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={1.6} strokeDasharray="7 7" />
          {[0, 1, 2, 3].map((q) => <line key={q} x1={-56} x2={q === 3 ? 0 : 56} y1={-50 + q * 30} y2={-50 + q * 30} stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 6" opacity={rl} />)}
          <line x1={0} y1={90} x2={0} y2={150} stroke={W(0.3)} strokeDasharray="2 5" />
        </g>}
      </g>; })}
    <PillAt t={t} at={bTwo} x={CX} y={110} s="v2 · design" size={30} bg={TEAL} />
    <PillAt t={t} at={bWin} out={bEach} x={CX} y={190} s="separate windows" size={32} />
    <PillAt t={t} at={bRep} x={CX} y={190} s="each reported" size={32} />
    {t >= bSep && <Rings x={CX} y={ly} t={t} at={bSep} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── guess · "Pause." (pause glyph); "more history"; a balance scale: "better?" (mint) vs "worse?" (coral) tip on their words, then wobble
export const Guess05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bMore, bWill, bBetter, bWorse] }) => {
  const tilt = t < bBetter ? 0 : t < bWorse ? -12 * rp(t, bBetter, 0.5, EZ) : lerp(-12, 12, rp(t, bWorse, 0.5, EZ)) + (t > bWorse + 0.5 ? 5 * Math.sin((t - bWorse) * 3) : 0);
  const sx = CX, sy = 430, arm = 360; const rad = (tilt * Math.PI) / 180; const lx = sx - Math.cos(rad) * arm, ly = sy - Math.sin(rad) * arm, rx = sx + Math.cos(rad) * arm, ry = sy + Math.sin(rad) * arm;
  const pan = (x: number, y: number, col: string, lab: string, at: number) => <g>
    <line x1={x} y1={y} x2={x - 70} y2={y + 120} stroke={W(0.6)} strokeWidth={1.4} /><line x1={x} y1={y} x2={x + 70} y2={y + 120} stroke={W(0.6)} strokeWidth={1.4} />
    <path d={`M${x - 100},${y + 120} Q${x},${y + 180} ${x + 100},${y + 120}`} fill="none" stroke={t >= at ? col : W(0.6)} strokeWidth={2.6} />
    <g opacity={rp(t, at, 0.4)} transform={`translate(0,${(1 - rp(t, at, 0.4)) * 20})`}><Pill x={x} y={y + 230} s={lab} size={36} bg={col} /></g>
    {t >= at && <Rings x={x} y={y + 140} t={t} at={at} c={col} R={180} n={2} />}
  </g>;
  return <Svg>
    <TickRing x={sx} y={sy} r={120} t={t} n={60} major={5} c={W(0.35)} spin={6} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c={W(0.9)} sw={2.4} e={rp(t, 0.2, 0.6)} />
    <Glow d={`M${sx},${sy} L${sx - 60},${sy + 330} M${sx},${sy} L${sx + 60},${sy + 330} M${sx - 120},${sy + 330} H${sx + 120}`} c={W(0.7)} sw={1.8} e={rp(t, 0.1, 0.7)} />
    {pan(lx, ly, POS, "better?", bBetter)}
    {pan(rx, ry, NEG, "worse?", bWorse)}
    {/* pause glyph */}
    <PopAt t={t} at={0} x={sx} y={190}><rect x={-34} y={-50} width={22} height={100} rx={6} fill="none" stroke={C.peach} strokeWidth={3} /><rect x={12} y={-50} width={22} height={100} rx={6} fill="none" stroke={C.peach} strokeWidth={3} /></PopAt>
    <PillAt t={t} at={bMore} x={sx} y={90} s="more history" size={32} bg={TEAL} />
    <g opacity={rp(t, bWill, 0.4)}><Lb x={sx} y={sy + 20} s="?" size={70} c={C.peach} /></g>
  </Svg>;
};

const pct = (v: number) => { const r = Math.round(v); return `${r < 0 ? MINUS : ""}${Math.abs(r)}%`; };
// ── mp/oos/pub · McLean + Pontiff badges; their 2016 card ("97" counts, published predictors, US stocks); bars on the card-anchored axis:
//    −26% out of sample (lands on "twenty-six", PILL_DOWN), −58% after publication (lands on "fifty-eight", CRASH + shake)
export const MP05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bPont, bTracked, b97, bPred, bOos, b26, bLow1, bPub, b58, bLow2] }) => {
  const ax = 260, k = 7.2, xa = 1080, xb = 1500; const sk = shake(t, b58, 16);
  const v97 = count(t, 0.5, b97 - 0.5, EXT.mp.predictors);
  const bar = (x: number, v: number, b0: number, b1: number, lab: string, at: number) => { if (t < at - 0.2) return null; const val = count(t, b0, Math.max(0.1, b1 - b0), v); const h = -val * k; const landed = t >= b1;
    return <g opacity={rp(t, at - 0.2, 0.3)}>
      <Pill x={x} y={ax - 54} s={lab} size={30} bg={landed ? NEG : "#fff"} />
      <rect x={x - 70} y={ax} width={140} height={Math.max(1, h)} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2} />
      <Glow d={`M${x - 70},${ax + h} H${x + 70}`} c={NEG} sw={3} />
      <g transform={`translate(${x},${ax + h + 108}) scale(${landed ? 0.88 + 0.12 * slam(t, b1) : 1})`}><Big x={0} y={0} s={pct(val)} size={110} c={landed ? NEG : "#fff"} /></g>
      {landed && <><Rings x={x} y={ax + h} t={t} at={b1} c={NEG} R={260} n={2} /><Rays x={x} y={ax + h} t={t} at={b1} c={NEG} n={18} r0={60} r1={180} /></>}
    </g>; };
  return <>
    <Svg>
      <PaperCard x={430} y={620} t={t} e={rp(t, 0.2, 0.9)} who={EXT.mp.who} year={EXT.mp.year} value={t >= 0.5 ? String(Math.round(v97)) : undefined} caption={t >= bPred ? "published predictors" : "predictors"} ctx={EXT.mp.ctx} col={NEG} w={560} />
      {t >= b97 && <Rings x={400} y={590} t={t} at={b97} c={NEG} R={200} n={2} />}
      <g transform={`translate(${sk},0)`}>
        {/* the axis grows out of the card's corner */}
        <Glow d={`M710,470 L760,${ax} H1720`} c={W(0.7)} sw={1.6} e={rp(t, bOos - 0.6, 0.7, EIO)} />
        <g opacity={rp(t, bOos - 0.3, 0.4)}><Lb x={790} y={ax - 18} s="0" size={28} c={W(0.6)} /></g>
        {bar(xa, EXT.mp.oosPct, bOos + 0.4, b26, "out of sample", bOos)}
        {bar(xb, EXT.mp.pubPct, bPub + 0.6, b58, "after publication", bPub)}
        {t >= bLow1 && t < bPub && <Rings x={xa} y={ax + 200} t={t} at={bLow1} c={NEG} R={160} n={1} />}
        {t >= bLow2 && <Rings x={xb} y={ax + 420} t={t} at={bLow2} c={NEG} R={180} n={1} />}
      </g>
      <g opacity={rp(t, bTracked, 0.4) * (1 - rp(t, bOos, 0.4))}><Lb x={1300} y={520} s="tracked" size={40} c={W(0.75)} /></g>
    </Svg>
    <PersonBadge slug="david-mclean" name="David McLean" t={t} at={0} x={270} y={200} r={92} />
    <PersonBadge slug="jeffrey-pontiff" name="Jeffrey Pontiff" t={t} at={bPont} x={590} y={200} r={92} />
  </>;
};

// ── nwu/gone · Neely · Weller · Ulrich 2009 card; decade axis: 1970s–80s segment glows mint ("genuine"), coins pop on "money"; early 1990s marker;
//    GLITCH on "gone": the segment shakes, breaks and turns coral
export const NWU05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bWel, bUl, bCur, bRules, bReally, bMoney, b70, b80, bGoneC, bEarly, b90, bGone] }) => {
  const ax = 690, xa = 260, xb = 1660; const X = (yr: number) => lerp(xa, xb, (yr - 1965) / 35);
  const s7 = rp(t, b70, 0.6, EIO), s8 = rp(t, b80, 0.6, EIO); const segEnd = lerp(X(1970), lerp(X(1980), X(1990), s8), c01(s7 * 2)); const g = rp(t, bGone, 0.5);
  const sk = shake(t, bGone, 24); const R = rng(70);
  const coins = Array.from({ length: 14 }, (_, i) => [lerp(X(1970) + 30, X(1990) - 30, i / 13), R()] as const);
  return <Svg>
    <PaperCard x={450} y={300} t={t} e={rp(t, 0, 0.9)} who={EXT.nwu.who} year={EXT.nwu.year} caption={t >= bCur ? "currency trading rules" : ""} ctx={EXT.nwu.ctx} col={g > 0 ? NEG : POS} w={600} />
    {/* currency ring */}
    <g opacity={lerp(0.35 * rp(t, 0.2, 0.6), 1, rp(t, bCur, 0.4))} transform={`translate(1300,300) rotate(${t * 25})`}>
      <circle r={110} fill="none" stroke={W(0.5)} strokeDasharray="3 7" /><circle r={80} fill="none" stroke={TEAL} strokeWidth={1.6} />
      {Array.from({ length: 12 }, (_, i) => { const [x, y] = P(0, 0, 110, (i / 12) * Math.PI * 2); return <circle key={i} cx={x} cy={y} r={4} fill={i % 2 ? TEAL : GOLD} />; })}
    </g>
    <g opacity={rp(t, bCur, 0.4)}><Lb x={1300} y={312} s="FX" size={50} c={TEAL} /></g>
    <PillAt t={t} at={bRules} x={1300} y={470} s="trading rules" size={30} />
    {/* axis */}
    <g transform={`translate(${sk},0)`}>
      <Glow d={`M${xa},${ax} H${xb}`} c={W(0.6)} sw={1.6} e={rp(t, bWel, 0.8, EIO)} />
      {[1970, 1980, 1990, 2000].map((yr, i) => <g key={yr} opacity={rp(t, bUl + i * 0.1, 0.4)}><line x1={X(yr)} x2={X(yr)} y1={ax} y2={ax + 14} stroke={W(0.6)} /><Lb x={X(yr) + (X(1980) - X(1970)) / 2} y={ax + 50} s={i < 3 ? `${yr}s` : ""} size={28} c={W(0.6)} /></g>)}
      {s7 > 0 && <g opacity={1 - g * 0.6}>
        <rect x={X(1970)} y={ax - 70} width={Math.max(0, segEnd - X(1970))} height={70} fill={g > 0 ? NEG : POS} fillOpacity={0.12} />
        <Glow d={`M${X(1970)},${ax - 70} H${segEnd}`} c={g > 0 ? NEG : POS} sw={3} />
      </g>}
      {coins.map(([x, r], i) => { const e = rp(t, bMoney + i * 0.05, 0.3); if (e <= 0 || x > segEnd) return null; const fall = g * (60 + r * 120);
        return <circle key={i} cx={x + g * (r - 0.5) * 80} cy={ax - 110 - r * 40 + fall} r={9} fill="none" stroke={g > 0 ? NEG : GOLD} strokeWidth={2} opacity={e * (1 - g * 0.7)} />; })}
      <PillAt t={t} at={bReally} x={(X(1970) + X(1990)) / 2} y={ax - 210} s={EXT.nwu.real} size={34} bg={g > 0 ? NEG : POS} />
      {/* early 1990s marker */}
      {t >= bEarly && <g opacity={rp(t, bEarly, 0.4)}><line x1={X(1992)} x2={X(1992)} y1={ax - 160} y2={ax + 20} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" /></g>}
      <PillAt t={t} at={b90} x={X(1992) + 60} y={ax + 110} s={EXT.nwu.gone} size={32} bg={NEG} />
      {t >= bGone && <PopAt t={t} at={bGone} x={X(1992) + 150} y={ax - 100}><Big x={0} y={0} s="gone" size={90} c={NEG} /></PopAt>}
      {t >= bGone && <Rings x={X(1980)} y={ax - 35} t={t} at={bGone} c={NEG} R={380} n={3} />}
      {/* glitch slices */}
      {t >= bGone && t < bGone + 0.5 && [0, 1, 2].map((q) => <rect key={q} x={X(1970) + q * 120 + 40 * Math.sin(t * 90 + q)} y={ax - 70 + q * 20} width={260} height={6} fill={NEG} opacity={0.7} />)}
    </g>
  </Svg>;
};

// ── worse/honest/joke · the scale tips to "worse"; "more honest" pan lights mint (DING_LOW); a heart ring whose ECG line flat-lines on "doesn't care"
export const Honest05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bWorse, bHon, bHonW, bJoke, bBt, bDoesnt, bCare, bFeel] }) => {
  const tilt = 14 * rp(t, bWorse - 0.2, 0.6, EZ) + 2 * Math.sin(t * 2); const sx = 560, sy = 400, arm = 260; const rad = (tilt * Math.PI) / 180;
  const lx = sx - Math.cos(rad) * arm, ly = sy - Math.sin(rad) * arm, rx = sx + Math.cos(rad) * arm, ry = sy + Math.sin(rad) * arm;
  const dim = lerp(1, 0.4, rp(t, bJoke, 0.6));
  const hx = 1390, hy = 430; const heart = `M${hx},${hy + 130} C${hx - 260},${hy - 20} ${hx - 150},${hy - 220} ${hx},${hy - 90} C${hx + 150},${hy - 220} ${hx + 260},${hy - 20} ${hx},${hy + 130} Z`;
  const flat = rp(t, bCare, 0.5, EIO); const he = rp(t, bJoke, 0.8, EIO);
  const ecg = path(Array.from({ length: 121 }, (_, i) => { const u = i / 120; const x = lerp(hx - 190, hx + 190, u); const ph = ((u * 3 - t * 1.2) % 1 + 1) % 1; const beat = ph > 0.45 && ph < 0.55 ? Math.sin((ph - 0.45) * 10 * Math.PI) * 70 : 0; return [x, hy - 10 - beat * (1 - flat)] as const; }));
  return <Svg>
    <g opacity={dim}>
      <Glow d={`M${lx},${ly} L${rx},${ry}`} c={W(0.9)} sw={2.4} />
      <Glow d={`M${sx},${sy} L${sx},${sy + 300} M${sx - 90},${sy + 300} H${sx + 90}`} c={W(0.7)} sw={1.8} />
      <TickRing x={sx} y={sy} r={40} t={t} n={24} major={6} c={W(0.5)} spin={10} />
      {[[lx, ly, NEG, "worse", bWorse], [rx, ry, POS, "more honest", bHonW]].map(([x, y, col, lab, at], i) => <g key={i}>
        <path d={`M${(x as number) - 90},${(y as number) + 90} Q${x},${(y as number) + 140} ${(x as number) + 90},${(y as number) + 90}`} fill="none" stroke={t >= (at as number) ? (col as string) : W(0.6)} strokeWidth={2.6} />
        <line x1={x as number} y1={y as number} x2={(x as number) - 60} y2={(y as number) + 90} stroke={W(0.5)} /><line x1={x as number} y1={y as number} x2={(x as number) + 60} y2={(y as number) + 90} stroke={W(0.5)} />
        <g opacity={rp(t, at as number, 0.4)}><Pill x={x as number} y={(y as number) + 180} s={lab as string} size={34} bg={col as string} /></g>
        {t >= (at as number) && <Rings x={x as number} y={(y as number) + 110} t={t} at={at as number} c={col as string} R={170} n={2} />}
      </g>)}
      {t >= bHonW && <g transform={`translate(${rx + 110},${ry + 20}) scale(${rp(t, bHonW, 0.4)})`}><circle r={24} fill={POS} /><path d="M-10,1 L-3,8 L11,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
    </g>
    {he > 0 && <g>
      <Glow d={heart} c={NEG} sw={2.4} e={he} />
      <Glow d={ecg} c={flat > 0.5 ? W(0.7) : POS} sw={2.2} e={he} />
      <PillAt t={t} at={bJoke} x={hx} y={180} s="history" size={34} />
      <PillAt t={t} at={bBt} x={hx} y={650} s="the only backtest" size={30} />
      <PillAt t={t} at={bFeel} x={hx} y={730} s="no feelings" size={30} bg={NEG} />
      {t >= bCare && <Rings x={hx} y={hy} t={t} at={bCare} c={W(0.8)} R={260} n={1} />}
    </g>}
    <PillAt t={t} at={bHon - 0.1} out={bJoke} x={560} y={110} s="more history" size={30} bg={TEAL} />
  </Svg>;
};

const STUDIES = ["Bailey et al.", "Harvey · Liu · Zhu", "White", "Mouret · Clune", "McLean · Pontiff", "Neely · Weller", "Novy-Marx · Velikov", "Moskowitz et al.", "Hurst et al.", "Koijen et al.", "Lucca · Moench", "Bollerslev · Zhou"];
const LIKED = [3, 7, 10];
// ── twist/all/hook · a wall of the video's study cards (authors only); SLAM on "applies": every card gets a coral "−" decay tick at once;
//    ripple on "every study"; gold hearts on a few ("the ones I like") — they decay too; "?"
export const All05: React.FC<{ t: number; b: number[] }> = ({ t, b: [bUnc, bAll, bDecay, bEvery, bStudy, bVideo, bHook, bOnes, bLike] }) => {
  const sk = shake(t, bAll + 0.15, 18); const sh = rp(t, bHook, 0.8, EZ); const sc = 1, ox = 0;
  const dec = rp(t, bAll, 0.3, EZ);
  return <Svg>
    <g transform={`translate(${960 + ox + sk},450) scale(${sc}) translate(-960,-450)`} opacity={lerp(1, 0.4, sh)}>
      {STUDIES.map((s, i) => { const col = i % 4, row = Math.floor(i / 4); const x = 300 + col * 440, y = 240 + row * 190; const e = rp(t, (i % 4) * 0.08 + row * 0.12, 0.5, EZ);
        const rip = t >= bEvery ? c01(1 - Math.abs((t - bEvery) * 3 - (col + row) * 0.5)) : 0; const liked = LIKED.includes(i) ? rp(t, bOnes, 0.4) : 0;
        return <g key={s} opacity={e} transform={`translate(${x},${y + (1 - e) * 30 - 10 * rip})`}>
          <rect x={-190} y={-60} width={380} height={120} rx={14} fill="rgba(4,9,13,0.55)" stroke={dec > 0 ? NEG : W(0.5)} strokeOpacity={dec > 0 ? 0.8 : 1} strokeWidth={1.6} />
          <path d="M-172,-60 H172" stroke={dec > 0 ? NEG : POS} strokeWidth={2.5} />
          <Lb x={-166} y={-12} s={s} size={28} c={W(0.88)} a="start" />
          {[0, 1].map((q) => <line key={q} x1={-166} x2={q ? 20 : 80} y1={18 + q * 20} y2={18 + q * 20} stroke={W(0.3)} strokeWidth={2} />)}
          {dec > 0 && <g transform={`translate(140,22) scale(${0.88 + 0.12 * slam(t, bAll)})`}><circle r={24} fill="none" stroke={NEG} strokeWidth={2} /><line x1={-11} x2={11} y1={0} y2={0} stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>}
          {liked > 0 && <path transform={`translate(150,-28) scale(${liked * 1.6})`} d="M0,12 C-24,-4 -14,-22 0,-10 C14,-22 24,-4 0,12 Z" fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={2} />}
        </g>; })}
    </g>
    {t >= bAll && <Rings x={960} y={450} t={t} at={bAll} c={NEG} R={700} n={3} />}
    <PillAt t={t} at={bUnc} out={bAll} x={960} y={80} s="the uncomfortable part" size={30} />
    <PillAt t={t} at={bDecay} x={960} y={80} s="decay" size={34} bg={NEG} />
    <PillAt t={t} at={bVideo} out={bHook} x={960} y={880} s="every study here" size={30} />
    <PillAt t={t} at={bLike} x={960} y={820} s="the ones I like" size={30} bg={GOLD} />
    {t >= bHook && <QMark t={t} x={960} y={420} size={340} at={bHook} fs={false} />}
  </Svg>;
};
