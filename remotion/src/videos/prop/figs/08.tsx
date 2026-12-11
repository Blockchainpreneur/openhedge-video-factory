// PROP v1 · 08_accounts — Test 4: separate accounts. Five chances at a lucky run; payouts in 8% → 32% of months, longest dry spell 45 → 13 months,
// but −$4,257 / yr median and 16% of lives in profit; five copies of the same strategy: one bad month hits all five at once.
// Printed numbers (SRC.sep / narration): 8% · 45 months · ~4 years · 32% · 13 months · −$4,257 / yr · 16% · 8% (same strategy, SRC.sep.sameStrat).
// Month cells are a schematic 48-month window (SRC: first 4 years of one typical life): only the dry-spell length is drawn; no specific paid months are claimed.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, EIO, POS, NEG, C, money, DotField, PropPath, Reset, Link } from "../motifs";
import { Tests5, QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";
import { walkPts, findSeed, Shutter } from "./06";

type B = { t: number; b: number[] };
const ROWS = [210, 330, 450, 570, 690];
const RW = { x: 1000, w: 1100, h: 120, vol: 1.3 } as const;
const RSEEDS = ROWS.map((y, i) => findSeed({ ...RW, y }, (w) => w.pays.length >= 1 && w.pays[0][2] < 200, 80 + i * 37));
const RWALK = ROWS.map((y, i) => walkPts({ ...RW, y, seed: RSEEDS[i] }));
const Accounts: React.FC<{ t: number; e: number; seeds?: number[]; o?: number; walls?: number }> = ({ t, e, seeds = RSEEDS, o = 1, walls = 1 }) =>
  <g opacity={o}>{ROWS.map((y, i) => <g key={i}>
    <Lb x={420} y={y + 10} s={`${i + 1}`} size={30} c={W(0.6)} />
    <PropPath t={t} x={RW.x} y={y} w={RW.w} h={RW.h} vol={RW.vol} seed={seeds[i]} e={e} walls={walls} /></g>)}</g>;

// ── s4 · TEST 4 OF 5 lit; five tiny separate accounts appear on "separate".  b = [separate]
export const Ladder08: React.FC<B> = ({ t, b }) => <><Tests5 t={t} step={4} y={520} /><Svg>
  {Array.from({ length: 5 }, (_, i) => { const x = 420 + i * 270; const e = rp(t, b[0] + i * 0.08, 0.4);
    return <g key={i} opacity={e}><rect x={x - 115} y={775} width={230} height={90} rx={16} fill="rgba(4,9,13,0.45)" stroke={W(0.4)} strokeWidth={1.4} />
      <PropPath t={t} x={x} y={822} w={190} h={70} vol={1.5} seed={90 + i * 3} e={rp(t, b[0] + i * 0.08, 1.4, EIO)} walls={0.5} /></g>; })}
</Svg></>;

// ── live / stay / chances · five accounts live or die alone; "swings stay"; POP: five chance bubbles; "5 chances" vs "instead of 1"; payouts flash on "lucky".
// b = [die, stay, swings, chances, five, lucky, one]
export const Five08: React.FC<B> = ({ t, b }) => {
  const [di, , sw, ch, fv, lk, on] = b; const e = rp(t, 0, 6.2, (x) => x);
  return <Svg>
    <Accounts t={t} e={e} />
    <Pill x={1000} y={110} s="live or die alone" size={32} o={rp(t, di - 0.3, 0.35)} />
    <Pill x={230} y={250} s="swings stay" size={30} o={rp(t, sw - 0.15, 0.35)} />
    {ROWS.map((y, i) => { const p = rp(t, ch + i * 0.09, 0.3); const pop = c01((t - ch - i * 0.09) / 0.5);
      return p > 0 && <g key={i}><circle cx={1640} cy={y} r={26 * p} fill="none" stroke={C.peach} strokeWidth={2.4} />
        {pop < 1 && <circle cx={1640} cy={y} r={26 + 40 * pop} fill="none" stroke={C.peach} strokeWidth={2} opacity={1 - pop} />}</g>; })}
    <g opacity={rp(t, fv - 0.1, 0.3)} transform={`translate(230,0) scale(${t >= fv ? 0.9 + 0.1 * slam(t, fv) : 1}) translate(-230,0)`}><Big x={230} y={500} s="5" size={150} c={POS} /></g>
    <Lb x={230} y={555} s="chances" size={32} c="#fff" o={rp(t, fv, 0.4)} />
    <Lb x={230} y={615} s="instead of 1" size={30} c={W(0.75)} o={rp(t, on - 0.2, 0.4)} />
    {t >= lk && RWALK.map((w, i) => w.pays.filter((p) => p[2] / w.steps <= e).slice(0, 1).map((p, k) => <Rings key={`${i}-${k}`} x={p[0]} y={p[1]} t={t} at={lk + i * 0.1} c={POS} R={90} n={2} />))}
    <Pill x={1640} y={110} s="lucky run" bg={POS} size={30} o={rp(t, lk - 0.1, 0.35)} />
  </Svg>;
};

// ── timing · the 4-year (48-month) clock: a hand sweeps the months; the viewer links in; "what he wanted".  b = [exactly, wanted]
export const Timing08: React.FC<B> = ({ t, b }) => {
  const [ex, wa] = b; const e = rp(t, 0, 0.8, EIO); const hand = ((t * 0.5) % 1) * 360;
  return <Svg>
    <TickRing x={960} y={450} r={260} t={t} n={48} major={12} c={W(0.6)} e={e} spin={0} />
    {Array.from({ length: 4 }, (_, k) => { const a = -Math.PI / 2 + (k / 4) * Math.PI * 2 + Math.PI / 4; return <Lb key={k} x={960 + Math.cos(a) * 330} y={450 + Math.sin(a) * 330 + 10} s={`year ${k + 1}`} size={28} c={W(0.7)} o={e} />; })}
    <g transform={`rotate(${hand - 90} 960 450)`}><line x1={960} y1={450} x2={1190} y2={450} stroke={C.peach} strokeWidth={3} strokeLinecap="round" opacity={e} /></g>
    <circle cx={960} cy={450} r={110} fill="rgba(4,9,13,0.7)" />
    <Lb x={960} y={440} s="first" size={30} c={W(0.8)} o={e} /><Lb x={960} y={485} s="4 years" size={40} c="#fff" o={e} />
    <g opacity={rp(t, 0.2, 0.5)} transform="translate(260,450)"><circle cy={-50} r={34} fill="none" stroke="#fff" strokeWidth={2.2} /><path d="M-66,60 C-66,-6 66,-6 66,60" fill="none" stroke="#fff" strokeWidth={2.2} /></g>
    <Link t={t} a={[340, 450]} b={[680, 450]} e={rp(t, ex - 0.3, 0.6)} c={C.peach} />
    <Pill x={1590} y={450} s="what he wanted" bg={POS} size={32} o={rp(t, wa - 0.2, 0.35)} />
    <Pill x={1590} y={530} s="regular payouts" size={28} o={rp(t, wa, 0.35) * 0.9} />
  </Svg>;
};

// ── acc1 → acc5 · gauge "% of months with a payout" (8% → 32%, pill up) + a schematic 48-month row with the longest dry spell bracketed
// (TICKING 0 → 45 on dry45, WHOOSH-TICK shrink 45 → 13 on dry13) + the runway joke (runway shorter than the dry spell; the plane rolls off on "know").
// b = [p8, eight, dry45, fortyfive, years4, four, runway, startup, runwayW, know, acc5, five, p32, thirtytwo, dry13, thirteen, regular, regularW]
const GX = 380, GY = 400, GR = 130, MX0 = 660, MDX = 21.25, MY = 390;
export const Grid08: React.FC<B> = ({ t, b }) => {
  const [p8, f8, d45, f45, y4, f4, rw, su, , kn, a5, fv, p32, f32, d13, f13, rg, rgW] = b;
  const five = t >= a5; const pc = t < p32 ? SRC.sep.one.paidMonths : count(t, p32, Math.max(0.4, f32 - p32), SRC.sep.five.paidMonths, SRC.sep.one.paidMonths);
  const L = t < d13 ? Math.round(count(t, d45, Math.max(0.5, f45 - d45), SRC.sep.one.drySpell)) : Math.round(count(t, d13, Math.max(0.5, f13 - d13), SRC.sep.five.drySpell, SRC.sep.one.drySpell));
  const showL = t >= d45; const a0 = 1; const bx0 = MX0 + a0 * MDX, bx1 = MX0 + (a0 + Math.max(1, L)) * MDX - 3; const gE = rp(t, p8 - 0.1, 0.5);
  const run = rp(t, rw - 0.1, 0.5) * (1 - rp(t, a5 - 0.3, 0.5)); const RWX1 = MX0 + 26 * MDX; const pl = rp(t, su, Math.max(0.5, kn - su), EIO); const fall = rp(t, kn, 0.6, (x) => x * x);
  const sweep = rp(t, rgW - 0.4, 1.2, EIO);
  return <Svg>
    <Pill x={240} y={170} s={five ? "5 accounts" : "1 account"} size={34} o={rp(t, 0, 0.3)} />
    {five && <Rings x={240} y={170} t={t} at={a5} c={C.peach} R={160} n={2} />}
    <Lb x={240} y={225} s="5 strategies" size={28} c={W(0.7)} o={rp(t, fv, 0.4)} />
    {/* gauge */}
    <g opacity={gE}>
      <TickRing x={GX} y={GY} r={GR} t={t} n={100} major={10} c={W(0.35)} spin={2} />
      <path d={`M${GX},${GY - GR + 22} A${GR - 22},${GR - 22} 0 ${pc > 50 ? 1 : 0} 1 ${GX + Math.sin((pc / 100) * Math.PI * 2) * (GR - 22)},${GY - Math.cos((pc / 100) * Math.PI * 2) * (GR - 22)}`} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="round" />
      <Big x={GX} y={GY + 28} s={`${Math.round(pc)}%`} size={80} c={POS} />
      <Lb x={GX} y={GY + GR + 60} s="months with a payout" size={28} c={W(0.8)} />
    </g>
    {t >= p32 && <Rings x={GX} y={GY} t={t} at={p32} c={POS} R={200} n={2} />}
    {/* 48-month row */}
    <g opacity={rp(t, 0.1, 0.5)}>
      {Array.from({ length: 48 }, (_, i) => { const inB = showL && i >= a0 && i < a0 + L; const sw = t >= rgW - 0.4 && sweep < 1 && Math.abs(i / 47 - sweep) < 0.06;
        return <rect key={i} x={MX0 + i * MDX} y={MY} width={MDX - 4} height={52} rx={3} fill={sw ? POS : inB ? NEG : "none"} fillOpacity={sw ? 0.7 : inB ? 0.3 : 0} stroke={sw ? POS : inB ? NEG : W(0.4)} strokeWidth={1.2} strokeDasharray={inB || sw ? undefined : "3 3"} />; })}
      {[0, 1, 2, 3].map((k) => <g key={k}><line x1={MX0 + k * 12 * MDX - 2} x2={MX0 + k * 12 * MDX - 2} y1={MY + 60} y2={MY + 74} stroke={W(0.5)} strokeWidth={1.4} />
        <Lb x={MX0 + (k * 12 + 6) * MDX} y={MY + 92} s={`year ${k + 1}`} size={28} c={W(t >= y4 && t < a5 ? 0.95 : 0.6)} /></g>)}
    </g>
    {showL && <g>
      <path d={`M${bx0},${MY - 12} V${MY - 26} H${bx1} V${MY - 12}`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <Lb x={(bx0 + bx1) / 2} y={MY - 136} s="longest dry spell" size={28} c={W(0.8)} />
      <Big x={(bx0 + bx1) / 2} y={MY - 46} s={`${L} months`} size={76} c={NEG} />
    </g>}
    <Pill x={1560} y={MY - 160} s="≈ 4 years" size={32} o={rp(t, f4 - 0.1, 0.35) * (1 - rp(t, a5 - 0.3, 0.4))} />
    {/* runway joke */}
    <g opacity={run}>
      <rect x={MX0} y={600} width={RWX1 - MX0} height={64} rx={6} fill="rgba(255,255,255,0.04)" stroke={W(0.55)} strokeWidth={1.6} />
      <line x1={MX0 + 20} x2={RWX1 - 20} y1={632} y2={632} stroke={W(0.6)} strokeWidth={2} strokeDasharray="22 16" />
      <Pill x={(MX0 + RWX1) / 2} y={720} s="startup runway" size={30} o={rp(t, su - 0.1, 0.35)} />
      {(() => { const px = lerp(MX0 + 30, RWX1 + 40, pl); const py = 632 + fall * 160; return <g transform={`translate(${px},${py}) rotate(${fall * 60})`}>
        <path d="M-22,0 L18,0 M4,-16 L4,16 M-18,-8 L-18,8" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>; })()}
    </g>
    {/* five accounts feeding the row (acc5) */}
    <g opacity={rp(t, a5 - 0.1, 0.6)}>
      {[640, 690, 740, 790, 840].map((y, i) => <PropPath key={i} t={t} x={1170} y={y} w={1000} h={48} vol={1.4} seed={RSEEDS[i]} e={rp(t, a5 + i * 0.1, 3, EIO)} walls={0.35} o={0.85} />)}
      <Link t={t} a={[660, 740]} b={[GX + 60, GY + GR + 10]} e={rp(t, a5 + 0.4, 0.6)} curve={40} />
    </g>
    <Pill x={1560} y={MY + 160} s="more regular" bg={POS} size={32} o={rp(t, rgW - 0.3, 0.35)} />
  </Svg>;
};

// ── less · SCRATCH: "more regular" glitches; a balance tilts on "less": what you're paid (mint dots) vs what you spend (coral resets).  b = [regularly, less, spend]
export const Less08: React.FC<B> = ({ t, b }) => {
  const [, ls, sp] = b; const jit = t < 0.45 ? Math.sin(t * 95) * 10 * (1 - t / 0.45) : 0; const tilt = 12 * rp(t, ls - 0.1, 0.8, EIO) + 0.8 * Math.sin(t * 2);
  const a = (tilt * Math.PI) / 180; const L = [960 - Math.cos(a) * 340, 380 - Math.sin(a) * 340] as const, Rr = [960 + Math.cos(a) * 340, 380 + Math.sin(a) * 340] as const;
  return <Svg>
    <g transform={`translate(${jit},0)`}><Pill x={960} y={150} s="more regular" bg={POS} size={32} o={1 - 0.5 * rp(t, ls, 0.4)} /></g>
    <path d="M960,380 L900,760 H1020 Z" fill="none" stroke={W(0.45)} strokeWidth={1.8} />
    <line x1={L[0]} y1={L[1]} x2={Rr[0]} y2={Rr[1]} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><circle cx={960} cy={380} r={9} fill="#fff" />
    {[L, Rr].map((p, i) => <g key={i}><line x1={p[0]} x2={p[0]} y1={p[1]} y2={p[1] + 110} stroke={W(0.5)} strokeWidth={1.4} />
      <path d={`M${p[0] - 120},${p[1] + 110} Q${p[0]},${p[1] + 190} ${p[0] + 120},${p[1] + 110}`} fill="none" stroke={i ? NEG : POS} strokeWidth={2.6} /></g>)}
    {[0, 1].map((k) => <circle key={k} cx={L[0] - 30 + k * 60} cy={L[1] + 125} r={12} fill={POS} />)}
    {[0, 1, 2].map((k) => <Reset key={k} x={Rr[0] - 70 + k * 70} y={Rr[1] + 110 - 6} t={t} s={0.42} e={rp(t, 0.3 + k * 0.15, 0.4)} />)}
    <Lb x={L[0]} y={L[1] + 240} s="paid out" size={32} c={POS} /><Lb x={Rr[0]} y={Rr[1] + 240} s="you spend" size={32} c={NEG} o={rp(t, sp - 0.3, 0.4) * 0.6 + 0.4} />
    <Pill x={960} y={860} s="regularly less" bg={NEG} size={32} o={rp(t, ls - 0.05, 0.35)} />
  </Svg>;
};

// ── k4257 / p16 · CRASH: the five accounts link into one counter; "−$4,257 / yr" lands on "fifty-seven"; 1,000-life field 16% in profit.
// b = [four, fiftyseven, p16, sixteen]
export const Loss08: React.FC<B> = ({ t, b }) => {
  const [fo, f57, p16, f16] = b; const v = count(t, fo - 0.2, Math.max(0.5, f57 - fo + 0.2), SRC.sep.five.perYr); const sh = shake(t, 0, 16); const ys = [250, 350, 450, 550, 650];
  return <Svg>
    <g transform={`translate(${sh},0)`} opacity={1 - 0.45 * rp(t, p16, 0.6)}>
      {ys.map((y, i) => <g key={i}><PropPath t={t} x={420} y={y} w={460} h={70} vol={1.3} seed={RSEEDS[i]} e={1} walls={0.4} />
        <Link t={t} a={[670, y]} b={[760, 470]} e={rp(t, 0.1 + i * 0.06, 0.4)} c={NEG} dots={2} /></g>)}
    </g>
    <Rings x={1000} y={470} t={t} at={0} c={NEG} R={380} n={3} /><Rays x={1000} y={470} t={t} at={0.02} c={NEG} n={20} r0={140} r1={220} />
    <g opacity={rp(t, fo - 0.25, 0.25)}><Big x={1000} y={500} s={money(Math.round(v))} size={120} c={NEG} /></g>
    <Lb x={1000} y={560} s="/ yr · median" size={30} c={W(0.8)} o={rp(t, 0.3, 0.4)} />
    <Lb x={1000} y={380} s="the five together" size={30} c="#fff" o={rp(t, 0.2, 0.4)} />
    <g opacity={rp(t, p16 - 0.2, 0.6)}>
      <Lb x={1560} y={160} s="1,000 lives" size={30} c={W(0.8)} />
      <DotField t={t} n={1000} win={SRC.sep.five.inProfit / 100} x={1560} y={430} r={230} e={rp(t, p16 - 0.2, 0.9, EIO)} eCol={rp(t, f16 - 0.2, 0.5)} seed={8} />
      <Link t={t} a={[1250, 470]} b={[1320, 450]} e={rp(t, p16, 0.4)} c={W(0.6)} dots={2} />
    </g>
    <g opacity={rp(t, f16 - 0.05, 0.3)}><Big x={1560} y={760} s={`${SRC.sep.five.inProfit}%`} size={90} c={POS} /><Lb x={1560} y={810} s="ended in profit" size={30} c={W(0.85)} /></g>
  </Svg>;
};

// ── copy / worse / badmonth · five accounts copying the SAME strategy = five identical walks; "even less regular" (8% of months, SRC.sep.sameStrat);
// GLITCH on badmonth: a coral band hits all five at the same reset at once; "all five at once".  b = [same, worse, regular, badmonth, all, five, once]
const CSEED = findSeed({ ...RW, y: 450 }, (w) => w.resets.length >= 1 && w.resets.some((r) => r[2] > 150 && r[2] < 220) && w.pays.length >= 1 && w.pays[0][2] < 150, 300);
const CW = walkPts({ ...RW, y: 450, seed: CSEED }); const CR = CW.resets.find((r) => r[2] > 150 && r[2] < 220) ?? CW.resets[0] ?? [1300, 486, 200];
export const Copy08: React.FC<B> = ({ t, b }) => {
  const [sa, wo, , bm, al, , onc] = b; const er = CR[2] / CW.steps; const e = t < bm ? lerp(0, er, rp(t, 0, bm, (x) => x)) : lerp(er, 1, rp(t, bm, onc - bm + 0.8)); const sh = shake(t, bm, 14);
  const band = t >= bm ? c01(1 - (t - bm) / 0.9) : 0;
  return <Svg>
    <g transform={`translate(${sh},0)`}><Accounts t={t} e={e} seeds={ROWS.map(() => CSEED)} /></g>
    {band > 0 && <rect x={CR[0] - 26} y={140} width={52} height={630} fill={NEG} fillOpacity={0.28 * band} stroke={NEG} strokeOpacity={band} strokeWidth={2} />}
    {t >= bm && ROWS.map((y, i) => <Rings key={i} x={CR[0]} y={y + RW.h * 0.3} t={t} at={bm + i * 0.05} c={NEG} R={90} n={2} />)}
    <Pill x={230} y={300} s="same strategy" size={30} o={rp(t, sa - 0.2, 0.35)} />
    <Pill x={230} y={520} s="8% of months" size={30} o={rp(t, wo, 0.35)} />
    <Lb x={230} y={580} s="even less regular" size={28} c={W(0.8)} o={rp(t, wo + 0.2, 0.4)} />
    <Pill x={1000} y={820} s="all five at once" bg={NEG} size={34} o={rp(t, al - 0.2, 0.35)} />
  </Svg>;
};

// ── hook / other · "Topstep" alone (one firm); RISER: three empty dashed firm slots appear + "?" on "Topstep".  b = [one, firm, other, topstep]
export const Hook08: React.FC<B> = ({ t, b }) => {
  const [on, , ot, ts] = b; const sl = rp(t, ot - 0.1, 0.6, EIO); const pu = t >= ts ? 1 + 0.05 * Math.sin((t - ts) * 8) : 1; const slots = [[520, 680], [960, 740], [1400, 680]] as const;
  return <Svg>
    <Shutter t={t} at={0} />
    <g opacity={0.35}><PropPath t={t} x={960} y={420} w={1200} h={260} vol={1.3} seed={RSEEDS[2]} e={rp(t, 0, 2.2, EIO)} walls={0.5} /></g>
    <g transform={`translate(960,470) scale(${pu}) translate(-960,-470)`}><Pill x={960} y={470} s="Topstep" size={44} o={rp(t, 0.1, 0.35)} /></g>
    <Lb x={960} y={545} s="one firm" size={32} c={W(0.85)} o={rp(t, on - 0.1, 0.4)} />
    {slots.map(([x, y], i) => { const e = rp(t, ot + i * 0.12, 0.4); return <g key={i} opacity={e}>
      <rect x={x - 130} y={y - 32} width={260} height={64} rx={32} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 7" />
      <Lb x={x} y={y + 11} s="?" size={34} c={C.peach} />
      <Link t={t} a={[x, y - 34]} b={[960 + (x - 960) * 0.3, 500]} e={rp(t, ot + i * 0.12 + 0.2, 0.4)} c={W(0.4)} dots={2} /></g>; })}
    <Rings x={960} y={470} t={t} at={ot + 0.6} c={C.peach} R={500} n={2} />
    <QMark t={t} fs={false} x={960} y={210} size={160} at={ts - 0.3} />
  </Svg>;
};
