// BOTS v2 · 02_setup — version one in twenty seconds (v1 numbers from SRC only), what the pros read (3 study cards, EXT only, each on a
// PaperCard), the honesty beat (v2 NOT run: an EMPTY dashed result frame), the blueprint grid, the two sources, the 8-upgrade ladder intro.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { MonthRing, Padlock, Buds } from "../../bots/figs/01";
import { QMark } from "../../bots/story";
import { PaperCard, UP_COL } from "../story";
import { SRC, EXT } from "../data";
import { SenseGlyph, SENSE_COL } from "./01";

const slamS = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 1);
const Fade: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) => <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;
const usd = (v: number) => `$${fmtN(v)}`;

// ── rec · "First, version one, in twenty seconds." v1 swarm; "v1" slams on "version"; a stopwatch ring sweeps; "20 s" on "twenty".
export const RecV1: React.FC<{ t: number; bV: number; bTw: number }> = ({ t, bV, bTw }) => {
  const sw = rp(t, bTw, 1.2, EIO); const a = -Math.PI / 2 + ((t * 0.35) % 1) * Math.PI * 2;
  return <Svg>
    <Swarm x={640} y={460} r={320} t={t} e={rp(t, 0, 0.8, EIO)} />
    <TickRing x={640} y={460} r={360} t={t} n={120} major={10} c={W(0.35)} spin={5} />
    <g transform={`translate(640,80) scale(${slamS(t, bV)})`} opacity={rp(t, bV - 0.05, 0.2)}><Pill x={0} y={0} s="v1" size={44} /></g>
    <g opacity={rp(t, 0.3, 0.4)}>
      <TickRing x={1420} y={430} r={150} t={0} n={60} major={5} c={W(0.6)} spin={0} />
      <circle cx={1420} cy={430} r={150} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${sw} 1`} transform="rotate(-90 1420 430)" />
      <line x1={1420} y1={430} x2={1420 + Math.cos(a) * 130} y2={430 + Math.sin(a) * 130} stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={1404} y={250} width={32} height={18} rx={4} fill="none" stroke={W(0.6)} strokeWidth={2} />
    </g>
    <g transform={`translate(1420,640) scale(${slamS(t, bTw)})`} opacity={rp(t, bTw - 0.05, 0.2)}><Big x={0} y={0} s="20 s" size={96} c={C.peach} /></g>
    {t >= bV && <Rings x={640} y={460} t={t} at={bV} c={POS} R={420} n={3} />}
  </Svg>;
};

// ── ten + cond · 10 futures on an orbit (CME logo at the centre, lit as named); 136-tick ring + counter lands on "thirty-six".
export const TenCond: React.FC<{ t: number; bCond: number; bLand: number; bPt: number }> = ({ t, bCond, bLand, bPt }) => {
  const cx = 960, cy = 460; const v = count(t, bCond, bLand - bCond, SRC.conds); const ring = rp(t, bCond, bLand - bCond, EIO);
  const logoO = 1 - rp(t, bCond - 0.2, 0.35);
  return <>
    <Svg>
      <ellipse cx={cx} cy={cy} rx={640} ry={330} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
      {SRC.markets.map((m, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2 + t * 0.05; const e = rp(t, i * 0.07, 0.3, EZ); const x = cx + Math.cos(a) * 640, y = cy + Math.sin(a) * 330;
        return <g key={m} opacity={e}><line x1={cx + Math.cos(a) * 250} y1={cy + Math.sin(a) * 250} x2={x} y2={y} stroke={W(0.12)} strokeDasharray="2 6" /><Pill x={x} y={y + (1 - e) * 20} s={m} size={28} /></g>; })}
      {t >= 0 && <Rings x={cx} y={cy} t={t} at={0} c="#fff" R={300} n={2} />}
      {ring > 0 && <TickRing x={cx} y={cy} r={210} t={t} n={136} major={17} c={TEAL} e={ring} spin={4} />}
      <g opacity={rp(t, bCond - 0.05, 0.2)} transform={`translate(${cx},${cy + 40}) scale(${t >= bLand ? slamS(t, bLand) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={130} c={t >= bLand ? TEAL : "#fff"} /></g>
      {t >= bLand && <Rings x={cx} y={cy} t={t} at={bLand} c={TEAL} R={300} n={3} />}
      <g opacity={rp(t, bPt - 0.1, 0.3)}><Pill x={cx} y={cy + 110} s="price & time conditions" size={28} /></g>
      <g opacity={rp(t, 0.25, 0.3)}><Lb x={cx} y={80} s="10 futures" size={34} c={W(0.85)} /></g>
    </Svg>
    <Fade o={logoO}><LogoAt slug="cme-group" t={t} at={0} x={cx} y={cy} h={54} /></Fade>
  </>;
};

// ── die + kids · GLITCH: month ring sweeps; worst half → coral ("50%" on "half"); best 10% mint ("10%" on "ten"); children bud on "children".
export const DieKids: React.FC<{ t: number; bMonth: number; bWorst: number; bHalf: number; bDied: number; bKids: number; bTen: number; bChild: number }> = ({ t, bMonth, bWorst, bHalf, bDied, bKids, bTen, bChild }) => {
  const sx = shake(t, 0, 14); const k = 12 * rp(t, 0, bMonth + 0.6, EIO); const die = 0.5 * rp(t, bWorst, bDied - bWorst + 0.3, EIO);
  const el = 0.1 * rp(t, bKids, 0.3); const kidsO = rp(t, bKids - 0.2, 0.3);
  return <Svg>
    <g transform={`translate(${sx},0)`}><Swarm x={760} y={460} r={300} t={t + 4} die={die} elite={el} /></g>
    <Buds t={t + 4} e={rp(t, bChild, 0.7, EZ)} x={760} y={460} r={300} />
    <MonthRing x={760} y={460} r={370} k={k} hand={(t * 0.55) % 1} />
    <g opacity={rp(t, bMonth, 0.3)}><Pill x={760} y={50} s="every month" size={30} /></g>
    <g opacity={rp(t, bWorst, 0.3) * (1 - 0.6 * kidsO)}><Lb x={1500} y={300} s="worst half" size={34} c={NEG} /></g>
    <g opacity={rp(t, bHalf - 0.05, 0.2) * (1 - 0.6 * kidsO)} transform={`translate(1500,400) scale(${slamS(t, bHalf)})`}><Big x={0} y={0} s="50%" size={100} c={NEG} /></g>
    <g opacity={rp(t, bTen - 0.05, 0.2)} transform={`translate(1500,600) scale(${slamS(t, bTen)})`}><Big x={0} y={0} s="10%" size={110} c={POS} /></g>
    <g opacity={rp(t, bTen, 0.3)}><Lb x={1500} y={660} s="best" size={32} c={POS} /></g>
    <g opacity={rp(t, bChild - 0.1, 0.3)}><Pill x={1500} y={740} s="children" size={32} /></g>
    {t >= bDied && <Rings x={760} y={460} t={t} at={bDied} c={NEG} R={300} n={2} />}
    {t >= bChild && <Rings x={760} y={460} t={t} at={bChild} c={POS} R={260} n={2} />}
  </Svg>;
};

// ── vault · METAL: padlock slams shut at 0; survivors flow into a 9-month ring (Jan–Sep) from "nine"; "2026" on "twenty-six"; ice on "frozen".
const MON9 = ["J", "F", "M", "A", "M", "J", "J", "A", "S"];
const HEX = (cx: number, cy: number, r: number) => path(Array.from({ length: 7 }, (_, i) => { const b = (i / 6) * Math.PI * 2 + Math.PI / 6; return [cx + Math.cos(b) * r, cy + Math.sin(b) * r] as const; }));
export const IceLattice: React.FC<{ x: number; y: number; R: number; e: number; t: number; c?: string }> = ({ x, y, R, e, t, c = TEAL }) => {
  if (e <= 0) return null; const cells: [number, number][] = []; const s = 34;
  for (let q = -9; q <= 9; q++) for (let r = -9; r <= 9; r++) { const px = s * Math.sqrt(3) * (q + r / 2), py = s * 1.5 * r; const d = Math.hypot(px, py); if (d < R) cells.push([px, py]); }
  return <g transform={`translate(${x},${y})`}>{cells.map(([px, py], i) => { const d = Math.hypot(px, py) / R; const on = c01(e * 1.6 - d); return on > 0 ? <path key={i} d={HEX(px, py, s * 0.92)} fill="none" stroke={c} strokeWidth={1.2} strokeOpacity={on * (0.35 + 0.15 * Math.sin(t * 2 + i))} /> : null; })}</g>;
};
export const Vault9: React.FC<{ t: number; bSurv: number; bNine: number; bMonths: number; bYear: number; bFrozen: number }> = ({ t, bSurv, bNine, bMonths, bYear, bFrozen }) => {
  const k = 9 * rp(t, bNine, bMonths - bNine + 0.6, EIO); const fl = rp(t, bSurv, 1.0, EIO);
  return <Svg>
    <Swarm x={300} y={460} r={130} t={t + 4} n={360} die={0.5} elite={0.1} o={lerp(1, 0.4, fl)} />
    {Array.from({ length: 14 }, (_, i) => { const u = c01(fl * 1.4 - i * 0.03); const y0 = 400 + (i % 7) * 18; const x = lerp(360, 900, u), y = lerp(y0, 460, u); return u > 0 && u < 1 ? <circle key={i} cx={x} cy={y} r={4} fill={POS} /> : null; })}
    <g opacity={rp(t, bSurv, 0.3)}><Pill x={300} y={660} s="survivors" size={30} /></g>
    <MonthRing x={1120} y={460} r={300} k={k} n={9} c={POS} labels={MON9} o={rp(t, 0, 0.4)} />
    <circle cx={1120} cy={460} r={250} fill="none" stroke={W(0.25)} strokeWidth={1.2} />
    <IceLattice x={1120} y={460} R={250} e={rp(t, bFrozen, 0.8, EIO)} t={t} />
    <g transform={`translate(1120,180) scale(${slamS(t, 0.03)})`}><Padlock x={0} y={0} s={0.8} open={0} c={GOLD} o={rp(t, 0, 0.15)} /></g>
    {t >= 0.03 && <Rings x={1120} y={210} t={t} at={0.03} c={GOLD} R={260} n={3} />}
    <g opacity={rp(t, bYear - 0.05, 0.2)} transform={`translate(1120,510) scale(${slamS(t, bYear)})`}><Big x={0} y={0} s="2026" size={130} /></g>
    <g opacity={rp(t, bNine, 0.3)}><Pill x={1120} y={590} s="Jan–Sep 2026" size={30} /></g>
    <g opacity={rp(t, bFrozen - 0.1, 0.3)}><Pill x={1120} y={850} s="frozen" size={32} bg={TEAL} /></g>
    {t >= bFrozen && <Rings x={1120} y={460} t={t} at={bFrozen} c={TEAL} R={380} n={2} />}
  </Svg>;
};

// ── avg + twin · CASH: the average bot's bar grows and its counter lands "$5,726" on "twenty-six"; PILL DOWN: the random twin "$93". (v1, 2026)
export const AvgTwin: React.FC<{ t: number; bPlus: number; bLand: number; bTwin: number; bTwinLand: number }> = ({ t, bPlus, bLand, bTwin, bTwinLand }) => {
  const ax = 640; const base = 680; const H = 400; const sc = H / SRC.y2026.avg;
  const v1 = count(t, bPlus, bLand - bPlus, SRC.y2026.avg); const v2 = count(t, bTwin + 0.2, bTwinLand - bTwin - 0.2, SRC.y2026.twin);
  const h1 = v1 * sc, h2 = Math.max(2, v2 * sc);
  return <Svg>
    <line x1={ax - 300} x2={ax + 560} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={ax - 320} y={base + 10} s="0" size={28} c={W(0.6)} a="end" />
    <g opacity={rp(t, 0, 0.3)}>
      <rect x={ax - 70} y={base - h1} width={140} height={h1} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={2.4} />
      <Lb x={ax} y={base + 50} s="average bot" size={32} c={W(0.85)} />
      <g transform={`translate(${ax},${base - h1 - 30}) scale(${t >= bLand ? slamS(t, bLand) : 1})`}><Big x={0} y={0} s={usd(v1)} size={92} c={t >= bLand ? POS : "#fff"} /></g>
    </g>
    <g opacity={rp(t, bTwin - 0.05, 0.3)}>
      <rect x={ax + 330} y={base - h2} width={140} height={h2} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={2.4} strokeDasharray="8 6" />
      <Lb x={ax + 400} y={base + 50} s="random twin" size={32} c={W(0.85)} />
      <g transform={`translate(${ax + 400},${base - 40}) scale(${t >= bTwinLand ? slamS(t, bTwinLand) : 1})`}><Big x={0} y={0} s={usd(v2)} size={92} c={t >= bTwinLand ? NEG : "#fff"} /></g>
    </g>
    <g opacity={0.9}><Swarm x={1560} y={330} r={150} t={t + 9} n={420} species={[{ c: POS, share: rp(t, bPlus, 1.5) }]} /></g>
    <g opacity={rp(t, bTwin, 0.3)}><circle cx={1560} cy={330} r={180 + 4 * Math.sin(t * 3)} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="10 9" /></g>
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={1560} y={600} s="v1 · Jan–Sep 2026" size={30} /></g>
    {t >= bLand && <Rings x={ax} y={base - h1} t={t} at={bLand} c={POS} R={300} n={3} />}
    {t >= bTwinLand && <Rings x={ax + 400} y={base} t={t} at={bTwinLand} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── top + months · BIG REVEAL: the top 100 light gold-mint in the swarm; "$13,302" lands on "three … two"; then a 9-segment ring 8 mint
// + 1 coral "8 of 9" (count, not a calendar). v1, 2026.
export const Top100: React.FC<{ t: number; bThirteen: number; bLand: number; bMonths: number; bEight: number; bNine: number }> = ({ t, bThirteen, bLand, bMonths, bEight, bNine }) => {
  const v = count(t, bThirteen - 0.1, bLand - bThirteen + 0.1, SRC.y2026.top100); const k = rp(t, bEight - 0.1, 0.6, EIO);
  const cx = 1340, cy = 640, r = 120;
  return <Svg>
    <Swarm x={520} y={460} r={300} t={t + 10} n={1000} elite={0.1 * rp(t, 0, 0.3)} o={0.85} />
    <circle cx={520} cy={460} r={330} fill="none" stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 6" strokeDashoffset={t * 20} />
    <Rings x={520} y={460} t={t} at={0} c={GOLD} R={480} n={4} /><Rays x={520} y={460} t={t} at={0.05} c={GOLD} n={28} r0={340} r1={160} />
    <g opacity={rp(t, 0.1, 0.3)}><Pill x={520} y={850} s="top 100 · v1 · 2026" size={30} /></g>
    <g opacity={rp(t, bThirteen - 0.2, 0.2)} transform={`translate(${cx},330) scale(${t >= bLand ? slamS(t, bLand) : 1})`}><Big x={0} y={0} s={usd(v)} size={140} c={t >= bLand ? POS : "#fff"} /></g>
    {t >= bLand && <Rings x={cx} y={290} t={t} at={bLand} c={POS} R={360} n={3} />}
    <g opacity={rp(t, bMonths - 0.1, 0.3)}>
      {Array.from({ length: 9 }, (_, i) => { const a0 = -Math.PI / 2 + (i / 9) * Math.PI * 2 + 0.05, a1 = -Math.PI / 2 + ((i + 1) / 9) * Math.PI * 2 - 0.05; const lit = c01(k * 9 - i);
        const d = `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
        const col = i < 8 ? POS : NEG; return <g key={i}><path d={d} fill="none" stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 5" />{lit > 0 && <Glow d={d} c={col} sw={5} e={lit} />}</g>; })}
      <circle cx={cx} cy={cy} r={r + 26} fill="none" stroke={W(0.2)} strokeDasharray="1 7" transform={`rotate(${t * 8} ${cx} ${cy})`} />
    </g>
    <g opacity={rp(t, bEight - 0.05, 0.2)} transform={`translate(${cx},${cy + 22}) scale(${slamS(t, bEight)})`}><Big x={0} y={0} s="8" size={84} c={POS} /></g>
    <g opacity={rp(t, bNine - 0.1, 0.3)}><Lb x={cx} y={cy + r + 64} s="8 of 9 months ahead" size={30} c={W(0.85)} /></g>
  </Svg>;
};

// ── world · "what do the pros read that my bots never saw?" swarm with its only two rings (price, clock); three empty card outlines orbit in on
// "pros"/"read"; on "never" the swarm dims and a coral dashed wall closes between them; "?".
const CardOutline: React.FC<{ x: number; y: number; e: number; c?: string; rot?: number }> = ({ x, y, e, c = W(0.7), rot = 0 }) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${lerp(0.7, 1, e)})`} opacity={e}>
  <rect x={-110} y={-70} width={220} height={140} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={1.6} />
  <line x1={-90} x2={60} y1={-38} y2={-38} stroke={W(0.6)} strokeWidth={2} />{[0, 1, 2].map((j) => <line key={j} x1={-90} x2={j === 2 ? 0 : 90} y1={-4 + j * 24} y2={-4 + j * 24} stroke={W(0.35)} strokeWidth={2} />)}</g>;
export const World: React.FC<{ t: number; bPros: number; bRead: number; bNever: number }> = ({ t, bPros, bRead, bNever }) => {
  const dim = rp(t, bNever, 0.5); const cx = 960, cy = 470;
  return <Svg>
    <Swarm x={cx} y={cy} r={190} t={t + 12} n={560} o={lerp(1, 0.35, dim)} />
    <circle cx={cx} cy={cy} r={215} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} />
    <circle cx={cx} cy={cy} r={230} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.4} />
    <circle cx={cx} cy={cy} r={285} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-t * 30} opacity={dim} />
    {[[-1, 380, 300], [1, 1540, 300], [0, 960, 800]].map(([s, x, y], i) => <g key={i}>
      <CardOutline x={x + Math.sin(t * 1.3 + i) * 6} y={y} e={rp(t, (i < 2 ? bPros : bRead) + i * 0.12, 0.4, EZ)} rot={s * 4} />
      {i < 2 && <line x1={x + (s < 0 ? 110 : -110)} y1={y + 20} x2={cx - s * -1 * 0 + (s < 0 ? -300 : 300)} y2={cy - 40} stroke={W(0.25)} strokeDasharray="2 6" opacity={rp(t, bRead, 0.4)} />}
    </g>)}
    <g opacity={rp(t, bPros - 0.1, 0.3)}><Pill x={960} y={80} s="what the pros read" size={32} /></g>
    {t >= bNever && <Rings x={cx} y={cy} t={t} at={bNever} c={NEG} R={260} n={2} />}
    {t > bNever + 0.2 && <QMark t={t} at={bNever + 0.2} x={cx} y={cy - 10} size={150} fs={false} />}
  </Svg>;
};

/** Progress row of the three study cards (1..3), top centre. */
const CardRow: React.FC<{ t: number; k: number }> = ({ t, k }) => <g>
  {[0, 1, 2].map((i) => <rect key={i} x={890 + i * 50 - 18} y={44} width={36} height={24} rx={4} fill={i === k ? "#fff" : "none"} stroke={W(i <= k ? 0.8 : 0.3)} strokeWidth={1.4} opacity={i === k ? 0.7 + 0.3 * Math.sin(t * 4) : 1} />)}</g>;

// ── aqr + yrs · PAPER: AQR logo + a 67-tick ring lighting with the count; card "Hurst · Ooi · Pedersen (AQR)" 2017, value counts to "67" on
// "sixty-seven" (markets); the card's footer axis 1880 → 2016 with "137 yrs" landing on "thirty-seven".
export const AqrCard: React.FC<{ t: number; b67: number; bLand67: number; bYrs: number; bLand137: number }> = ({ t, b67, bLand67, bYrs, bLand137 }) => {
  const v = count(t, b67, bLand67 - b67, EXT.hop.markets); const y = count(t, bYrs, bLand137 - bYrs, EXT.hop.years);
  const ce = rp(t, 0, 0.7, EZ); const x0 = 960, w = 640, cx = 1290, top = 180; const ft = rp(t, bYrs - 0.3, 0.5, EZ);
  const lit = Math.round(v);
  return <>
    <Svg>
      <g transform="translate(470,540)">
        <g transform={`rotate(${t * 4})`}>{Array.from({ length: 67 }, (_, i) => { const a = (i / 67) * Math.PI * 2; const on = i < lit; return <line key={i} x1={Math.cos(a) * 190} y1={Math.sin(a) * 190} x2={Math.cos(a) * (on ? 228 : 204)} y2={Math.sin(a) * (on ? 228 : 204)} stroke={on ? POS : W(0.3)} strokeWidth={on ? 2.4 : 1.2} />; })}</g>
        <circle r={170} fill="none" stroke={W(0.18)} strokeDasharray="2 7" />
        {Array.from({ length: 5 }, (_, i) => { const ph = ((t * 0.4) + i / 5) % 1; return <path key={i} d={`M${-120 + ph * 240},40 l18,-18`} stroke={POS} strokeOpacity={0.6 * Math.sin(Math.PI * ph)} strokeWidth={2} />; })}
      </g>
      <g opacity={rp(t, b67, 0.3)}><Lb x={470} y={830} s="markets" size={30} c={W(0.75)} /></g>
      <PaperCard x={cx} y={top + 150} t={t} e={ce} w={w} who={`${EXT.hop.who} (${EXT.hop.firm})`} year={EXT.hop.year} value={t >= b67 - 0.1 ? fmtN(v) : undefined} caption={t >= b67 - 0.1 ? "markets" : "trend following"} ctx={EXT.hop.ctx} />
      <g opacity={ft} transform={`translate(${x0 + 10},${top + 300})`}>
        <rect x={0} y={0} width={w} height={210} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.55)} strokeWidth={1.6} />
        <g transform={`translate(${w / 2 - 110},104) scale(${t >= bLand137 ? slamS(t, bLand137) : 1})`}><Big x={0} y={0} s={fmtN(y)} size={96} c={t >= bLand137 ? POS : "#fff"} a="middle" /></g>
        <Lb x={w / 2 + 50} y={100} s="years" size={36} c="#fff" a="start" />
        <line x1={40} x2={w - 40} y1={150} y2={150} stroke={W(0.5)} strokeWidth={1.4} />
        <line x1={40} x2={lerp(40, w - 40, rp(t, bYrs, bLand137 - bYrs + 0.2, EIO))} y1={150} y2={150} stroke={POS} strokeWidth={3} />
        {Array.from({ length: 15 }, (_, i) => <line key={i} x1={40 + i * ((w - 80) / 14)} x2={40 + i * ((w - 80) / 14)} y1={144} y2={156} stroke={W(0.45)} />)}
        <Lb x={40} y={192} s={String(EXT.hop.from)} size={26} c={W(0.75)} a="start" /><Lb x={w - 40} y={192} s={String(EXT.hop.to)} size={26} c={W(0.75)} a="end" />
      </g>
      {t >= bLand67 && <Rings x={470} y={540} t={t} at={bLand67} c={POS} R={300} n={3} />}
      <CardRow t={t} k={0} />
    </Svg>
    <LogoAt slug="aqr-capital" t={t} at={0.1} x={470} y={540} h={110} />
  </>;
};

// ── fed · PAPER: Fed logo inside an 8-tick year ring (meetings); a 24-h window before an "FOMC" tick, a drift arrow on "drift";
// card "Lucca · Moench (NY Fed)" "+49 bp" "24 h pre-FOMC" ctx "S&P 500 · since 1994".
export const FedCard: React.FC<{ t: number; bDrift: number; bAnn: number }> = ({ t, bDrift, bAnn }) => {
  const ce = rp(t, 0, 0.7, EZ); const cx = 480, cy = 360; const wx0 = 240, wx1 = 640, fx = 700, ay = 760;
  const dr = rp(t, bDrift, 0.6, EIO);
  return <>
    <Svg>
      <g transform={`translate(${cx},${cy})`}>
        <circle r={190} fill="none" stroke={GOLD} strokeWidth={1.4} strokeOpacity={0.6} />
        {Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const hot = Math.floor(t * 1.5) % 8 === i; return <g key={i}><line x1={Math.cos(a) * 176} y1={Math.sin(a) * 176} x2={Math.cos(a) * 214} y2={Math.sin(a) * 214} stroke={GOLD} strokeWidth={3} /><circle cx={Math.cos(a) * 190} cy={Math.sin(a) * 190} r={hot ? 9 : 5} fill={GOLD} /></g>; })}
        <line x1={0} y1={0} x2={Math.cos(-Math.PI / 2 + t * 0.9) * 150} y2={Math.sin(-Math.PI / 2 + t * 0.9) * 150} stroke={W(0.5)} strokeWidth={1.6} />
      </g>
      <line x1={140} x2={860} y1={ay} y2={ay} stroke={W(0.5)} strokeWidth={1.4} />
      {Array.from({ length: 25 }, (_, i) => <line key={i} x1={140 + i * 30} x2={140 + i * 30} y1={ay - 5} y2={ay + 5} stroke={W(0.3)} />)}
      <rect x={wx0} y={ay - 110} width={(wx1 - wx0) * rp(t, 0.3, 0.6, EZ)} height={110} fill={POS} fillOpacity={0.1} stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} />
      <g opacity={rp(t, 0.6, 0.3)}><Lb x={(wx0 + wx1) / 2} y={ay - 128} s="24 h" size={30} c={POS} /></g>
      <path d={`M${wx0 + 20},${ay - 20} L${lerp(wx0 + 20, wx1 - 20, dr)},${ay - 20 - 60 * dr}`} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      {dr >= 1 && <path d={`M${wx1 - 36},${ay - 72} L${wx1 - 18},${ay - 80} L${wx1 - 26},${ay - 62}`} fill="none" stroke={POS} strokeWidth={3} strokeLinejoin="round" />}
      <g opacity={rp(t, bAnn - 0.1, 0.2)} transform={`translate(${fx},${ay}) scale(${slamS(t, bAnn)})`}><line x1={0} x2={0} y1={-150} y2={10} stroke={GOLD} strokeWidth={3} /><Lb x={0} y={50} s="FOMC" size={28} c={GOLD} /></g>
      {t >= bAnn && <Rings x={fx} y={ay - 70} t={t} at={bAnn} c={GOLD} R={200} n={2} />}
      <PaperCard x={1340} y={420} t={t} e={ce} w={600} who={`${EXT.lm.who} (NY Fed)`} value={`+${EXT.lm.bp} bp`} caption={`${EXT.lm.hours} h pre-FOMC`} ctx={EXT.lm.ctx} />
      <CardRow t={t} k={1} />
    </Svg>
    <LogoAt slug="federal-reserve" t={t} at={0.1} x={cx} y={cy} h={150} />
  </>;
};

// ── cftc · PAPER: positioning glyph (long vs short half-rings) + a weekly tick strip; card "CFTC · Commitments of Traders", value rolls to
// "1986" on "eighty-six", "positioning data", ctx "weekly".
export const CftcCard: React.FC<{ t: number; bPos: number; bYear: number; bLand: number }> = ({ t, bPos, bYear, bLand }) => {
  const ce = rp(t, 0, 0.7, EZ); const v = count(t, bYear, bLand - bYear, 1986, 1900); const cx = 480, cy = 400; const a = t * 14;
  return <Svg>
    <g transform={`translate(${cx},${cy}) rotate(${a})`} opacity={rp(t, 0.1, 0.4)}>
      <path d="M-200,-14 A200,200 0 0 1 200,-14" fill="none" stroke={POS} strokeWidth={3} />
      <path d="M200,14 A200,200 0 0 1 -200,14" fill="none" stroke={NEG} strokeWidth={3} />
      <circle r={130} fill="none" stroke={LILAC} strokeWidth={1.4} strokeDasharray="4 6" />
    </g>
    <g opacity={rp(t, bPos, 0.3)}><Lb x={cx} y={cy - 230} s="long" size={30} c={POS} /><Lb x={cx} y={cy + 256} s="short" size={30} c={NEG} /></g>
    <g transform={`translate(${cx},${cy}) scale(1.5)`}><SenseGlyph k={1} t={t} c={LILAC} /></g>
    <line x1={140} x2={820} y1={760} y2={760} stroke={W(0.45)} strokeWidth={1.2} />
    {Array.from({ length: 40 }, (_, i) => { const hot = Math.floor(t * 6) % 40 === i; return <line key={i} x1={150 + i * 17} x2={150 + i * 17} y1={hot ? 728 : 744} y2={776} stroke={hot ? LILAC : W(0.4)} strokeWidth={hot ? 2.4 : 1.2} />; })}
    <g opacity={rp(t, 0.4, 0.3)}><Lb x={480} y={820} s="every week" size={28} c={W(0.7)} /></g>
    <PaperCard x={1340} y={420} t={t} e={ce} w={600} who={`${EXT.cot.who} · ${EXT.cot.what}`} value={String(Math.round(v))} caption="positioning data" ctx={EXT.cot.ctx} col={LILAC} />
    {t >= bLand && <Rings x={1340} y={420} t={t} at={bLand} c={LILAC} R={420} n={3} />}
    <CardRow t={t} k={2} />
  </Svg>;
};

// ── honest + nobody · TAPESTOP: a big EMPTY dashed result frame slams in, "v2: not run" white pill; a scan line finds nothing;
// on "nobody" ghost frames ripple out behind + "nobody has".
export const NotRun: React.FC<{ t: number; bRun: number; bNobody: number }> = ({ t, bRun, bNobody }) => {
  const e = rp(t, 0, 0.45, EZ); const x0 = 470, x1 = 1450, y0 = 190, y1 = 690; const scan = ((t * 0.45) % 1);
  return <Svg>
    {[1, 2, 3].map((k) => { const g = rp(t, bNobody + k * 0.12, 0.6, EZ); const s = 1 + k * 0.08; return g > 0 ? <rect key={k} x={960 - (490 * s)} y={440 - 250 * s} width={980 * s} height={500 * s} rx={22} fill="none" stroke={W(0.25 - k * 0.05)} strokeWidth={1.4} strokeDasharray="6 10" opacity={g} /> : null; })}
    <g transform={`translate(960,440) scale(${lerp(1.12, 1, e)}) translate(-960,-440)`} opacity={e}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={22} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2} strokeDasharray="12 10" />
      <line x1={x0 + 60} x2={x0 + 60} y1={y0 + 40} y2={y1 - 50} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 8" />
      <line x1={x0 + 60} x2={x1 - 40} y1={y1 - 50} y2={y1 - 50} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 8" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={x0 + 50} x2={x0 + 70} y1={y0 + 60 + i * 64} y2={y0 + 60 + i * 64} stroke={W(0.3)} />)}
      <line x1={lerp(x0 + 70, x1 - 40, scan)} x2={lerp(x0 + 70, x1 - 40, scan)} y1={y0 + 30} y2={y1 - 55} stroke={TEAL} strokeOpacity={0.5} strokeWidth={1.6} />
    </g>
    <g transform={`translate(960,440) scale(${slamS(t, bRun)})`} opacity={rp(t, bRun - 0.05, 0.2)}><Pill x={0} y={0} s="v2: not run" size={56} /></g>
    <g opacity={rp(t, bNobody, 0.3)}><Lb x={960} y={790} s="nobody has" size={36} c={W(0.85)} /></g>
    {t >= bRun && <Rings x={960} y={440} t={t} at={bRun} c="#fff" R={420} n={2} />}
  </Svg>;
};

// ── blue · LASER: a thin cyan blueprint lattice draws across left → right; 8 empty schematic nodes on a line; "blueprint" pill.
export const BlueGrid: React.FC<{ t: number; e: number; o?: number }> = ({ t, e, o = 1 }) => <g opacity={o}>
  {Array.from({ length: 25 }, (_, i) => { const x = 80 + i * 73.3; const on = c01(e * 1.4 - i / 25); return on > 0 ? <line key={`v${i}`} x1={x} x2={x} y1={80} y2={lerp(80, 860, on)} stroke={TEAL} strokeOpacity={i % 4 === 0 ? 0.4 : 0.16} strokeWidth={1} /> : null; })}
  {Array.from({ length: 12 }, (_, j) => { const y = 80 + j * 70.9; return <line key={`h${j}`} x1={80} x2={lerp(80, 1840, c01(e * 1.2))} y1={y} y2={y} stroke={TEAL} strokeOpacity={j % 4 === 0 ? 0.4 : 0.16} strokeWidth={1} />; })}
  {e > 0 && e < 1 && <line x1={lerp(80, 1840, e)} x2={lerp(80, 1840, e)} y1={60} y2={880} stroke={TEAL} strokeWidth={3} strokeOpacity={0.9} />}
  <circle cx={80 + ((t * 0.3) % 1) * 1760} cy={80 + 70.9 * 4} r={3} fill={TEAL} opacity={0.6} />
</g>;
export const Blueprint: React.FC<{ t: number; bBlue: number }> = ({ t, bBlue }) => {
  const e = rp(t, 0, 1.0, EIO);
  return <Svg>
    <BlueGrid t={t} e={e} />
    <line x1={300} x2={lerp(300, 1620, rp(t, 0.5, 0.8, EIO))} y1={470} y2={470} stroke={W(0.6)} strokeWidth={1.6} strokeDasharray="6 6" />
    {UP_COL.map((col, i) => { const ne = rp(t, 0.55 + i * 0.09, 0.3, EZ); const x = 300 + i * (1320 / 7); return <g key={i} opacity={ne} transform={`translate(${x},470) scale(${lerp(0.5, 1, ne)})`}>
      <circle r={42} fill="rgba(4,9,13,0.7)" stroke={col} strokeWidth={2} strokeDasharray="5 5" strokeDashoffset={t * 12} /><Lb x={0} y={11} s={String(i + 1)} size={32} c={col} /></g>; })}
    <g transform={`translate(960,250) scale(${slamS(t, bBlue)})`} opacity={rp(t, bBlue - 0.05, 0.2)}><Pill x={0} y={0} s="blueprint" size={52} bg={TEAL} /></g>
    <g opacity={rp(t, bBlue + 0.2, 0.3)}><Lb x={960} y={640} s="design · not results" size={32} c={W(0.75)} /></g>
  </Svg>;
};

// ── real · two sources: "v1 data" (mini swarm) lights on "bots", "published papers" (card) on "paper"; dots stream into the blueprint node;
// the card's flap opens on "open".
export const Sources: React.FC<{ t: number; bNum: number; bBots: number; bPaper: number; bOpen: number }> = ({ t, bNum, bBots, bPaper, bOpen }) => {
  const L = rp(t, bBots - 0.1, 0.3), Rr = rp(t, bPaper - 0.1, 0.3); const op = rp(t, bOpen, 0.5, EZ); const nx = 960, ny = 460;
  const stream = (x0: number, y0: number, c: string, on: number) => Array.from({ length: 8 }, (_, i) => { const u = ((t * 0.7) + i / 8) % 1; return on > 0 ? <circle key={i} cx={lerp(x0, nx, u)} cy={lerp(y0, ny, u) - Math.sin(Math.PI * u) * 60} r={4} fill={c} opacity={on * Math.sin(Math.PI * u)} /> : null; });
  return <Svg>
    <BlueGrid t={t} e={1} o={0.5} />
    <g transform={`translate(${nx},${ny})`}>
      <circle r={120} fill="rgba(4,9,13,0.75)" stroke={TEAL} strokeWidth={2.4} />
      <TickRing x={0} y={0} r={140} t={t} n={60} major={5} c={TEAL} spin={8} />
      <Lb x={0} y={14} s="#" size={64} c={TEAL} />
    </g>
    <g opacity={rp(t, bNum - 0.1, 0.3)}><Lb x={nx} y={ny + 200} s="every number" size={32} c={W(0.85)} /></g>
    <g opacity={lerp(0.35, 1, L)}><Swarm x={380} y={420} r={140} t={t + 3} n={380} species={[{ c: POS, share: L }]} /><Pill x={380} y={640} s="v1 data" size={34} /></g>
    {stream(520, 420, POS, L)}
    <g opacity={lerp(0.35, 1, Rr)} transform="translate(1540,420)">
      <rect x={-110} y={-140} width={220} height={280} rx={14} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-80} x2={j === 4 ? 10 : 80} y1={-60 + j * 34} y2={-60 + j * 34} stroke={W(0.5)} strokeWidth={2} />)}
      <g transform={`translate(-110,-140) skewY(${-op * 10}) scale(${1 - op * 0.5},1)`}><rect x={0} y={0} width={220} height={60} rx={10} fill="rgba(4,9,13,0.9)" stroke={GOLD} strokeWidth={2} /></g>
    </g>
    <g opacity={lerp(0.35, 1, Rr)}><Pill x={1540} y={640} s="published papers" size={34} /></g>
    {stream(1420, 420, GOLD, Rr)}
    {t >= bBots && <Rings x={380} y={420} t={t} at={bBots} c={POS} R={240} n={2} />}
    {t >= bPaper && <Rings x={1540} y={420} t={t} at={bPaper} c={GOLD} R={240} n={2} />}
    {t >= bOpen && <Rings x={1540} y={300} t={t} at={bOpen} c={GOLD} R={180} n={2} />}
  </Svg>;
};

// ── map (before l1) · "Eight upgrades, in the order I'd build them": 8 dashed rings appear on "eight"; order numbers 1 → 8 along a ray on "order".
export const MapPre: React.FC<{ t: number; bOrder: number; bL1: number; beats: number[] }> = ({ t, bOrder, bL1, beats }) => {
  const cx = 520, cy = 520; const fade = 1 - rp(t, bL1 - 0.2, 0.4);
  return <Svg>
    <g>{UP_COL.map((col, i) => { const r = 52 + i * 44; const e = rp(t, i * 0.06, 0.3, EZ); const n = rp(t, bOrder + i * 0.09, 0.25) * fade;
      return <g key={i} opacity={e}><circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={lerp(0.3, 0.55, fade)} strokeWidth={1.4} strokeDasharray="3 6" strokeDashoffset={t * (i % 2 ? 10 : -10)} />
        <circle cx={cx + Math.cos(t * (0.4 + i * 0.07) + i * 1.3) * r} cy={cy + Math.sin(t * (0.4 + i * 0.07) + i * 1.3) * r} r={3.5} fill={col} opacity={0.7} />
        <g opacity={n}><circle cx={cx + r * 0.7071} cy={cy - r * 0.7071} r={16} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={1.6} /><Lb x={cx + r * 0.7071} y={cy - r * 0.7071 + 9} s={String(i + 1)} size={26} c={col} /></g></g>; })}
    </g>
    <g opacity={fade}>
      <g transform={`translate(1360,470) scale(${slamS(t, 0.02)})`}><Big x={0} y={0} s="8" size={180} c={GOLD} /></g>
      <g opacity={rp(t, 0.3, 0.3)}><Pill x={1360} y={560} s="upgrades" size={36} /></g>
      <g opacity={rp(t, bOrder, 0.3)}><Lb x={1360} y={650} s="1 → 8 · in order" size={32} c={W(0.8)} /></g>
    </g>
    {beats.map((b, i) => t >= b ? <Rings key={i} x={cx} y={cy} t={t} at={b} c={UP_COL[i]} R={60 + i * 44 + 120} n={2} /> : null)}
  </Svg>;
};

// ── lq · RISER: 8 faint rings, ring 1 (the referee) glows gold; a small crown lands inside on "champion"; "?".
export const FirstOne: React.FC<{ t: number; bFirst: number; bChamp: number }> = ({ t, bFirst, bChamp }) => {
  const cx = 760, cy = 470; const g = rp(t, bFirst - 0.1, 0.4);
  return <Svg>
    {UP_COL.map((col, i) => <circle key={i} cx={cx} cy={cy} r={120 + i * 36} fill="none" stroke={i === 0 ? GOLD : W(0.22)} strokeWidth={i === 0 ? 1.4 + 2 * g : 1.2} strokeDasharray={i === 0 ? undefined : "2 7"} strokeDashoffset={t * 6 * (i % 2 ? 1 : -1)} />)}
    {g > 0 && [0, 1, 2].map((j) => { const ph = (t * 0.7 + j / 3) % 1; return <circle key={j} cx={cx} cy={cy} r={120 + ph * 90} fill="none" stroke={GOLD} strokeOpacity={0.45 * (1 - ph) * g} strokeWidth={2} />; })}
    <circle cx={cx} cy={cy} r={120} fill="none" stroke={GOLD} strokeOpacity={0.15 * g} strokeWidth={18} />
    <g opacity={g}><Pill x={cx} y={70} s="upgrade 1 · a referee" size={32} /></g>
    {t >= bChamp - 0.1 && <g transform={`translate(${cx},${cy + 40}) scale(${slamS(t, bChamp)})`}><Crown x={0} y={0} t={t} size={44} e={rp(t, bChamp - 0.1, 0.4)} /></g>}
    {t >= bChamp && <Rings x={cx} y={cy} t={t} at={bChamp} c={GOLD} R={360} n={3} />}
    {t > bChamp - 0.5 && <QMark t={t} at={bChamp - 0.5} x={1480} y={420} size={280} fs={false} />}
  </Svg>;
};
