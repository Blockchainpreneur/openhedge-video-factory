// OPT v1 · 05_insure — Strategy 4, protective puts (the floor 5% below; 7.9 vs 11.3; 2007 → 2009 −41.5% vs −55.3% [crash]; 37 years of monthly premiums);
// Strategy 5, the iron condor (built leg by leg into "the table"; 5.4% since 1989, 0.9% since 2007, T-bills 1.6%; butterfly −2.2%);
// tier landings [stamp]; Greek letters orbiting the table; 0DTE: the day clock spinning faster + "?".
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Growth, DayDecay, W, rp, lerp, c01, EIO, EZ, GOLD, TEAL, POS, NEG, display, pct } from "../motifs";
import { Board, QMark } from "../story";
import { SRC } from "../data";
import { StratHead, Curve, Cmp, Hit, Seal, SX, slam, shake, Rings, rateLab } from "./03";

const mx = (v: number) => Math.max(0, v);
const PP = (k: number) => (S: number) => S - 0.12 * k + k * mx(-0.3 - S);
export const Head05: React.FC<{ t: number; bProt: number }> = ({ t, bProt }) => <StratHead t={t} k={4} f={PP(1)} id="h05" sc={260} bDraw={bProt} />;

// ins/five · own the market (stock line); every month; buy insurance → the floor appears; the put 5% below the price
export const Floor05: React.FC<{ t: number; bOwn: number; bMonth: number; bIns: number; bPut: number; bFive: number }> = ({ t, bOwn, bMonth, bIns, bPut, bFive }) => {
  const X = 960, Y = 540, Wd = 1100, sc = 260; const k = rp(t, bIns, 0.9, EIO); const f = PP(k); const xK = SX(X, Wd, -0.3), x0 = SX(X, Wd, 0);
  return <Svg>
    <Curve t={t} f={f} id="f05" x={X} y={Y} w={Wd} sc={sc} mono={k > 0.5 ? TEAL : W(0.9)} e={rp(t, bOwn - 0.3, 1, EIO)} />
    <g opacity={rp(t, bOwn, 0.4) * (1 - rp(t, bIns, 0.4))}><Pill x={SX(X, Wd, 0.7)} y={Y - 0.7 * sc - 70} s="the market" size={30} /></g>
    <g opacity={rp(t, bMonth, 0.4)}><TickRing x={300} y={250} r={64} t={t} n={12} major={1} c={W(0.6)} e={rp(t, bMonth, 0.9, EIO)} spin={20} /><Lb x={300} y={360} s="every month" size={28} c={W(0.75)} /></g>
    {k > 0 && <g opacity={k}><line x1={SX(X, Wd, -1)} x2={xK} y1={Y + 0.42 * sc} y2={Y + 0.42 * sc} stroke={TEAL} strokeOpacity={0.4} strokeWidth={8} /><Pill x={SX(X, Wd, -0.68)} y={Y + 0.42 * sc + 70} s="the floor" size={30} bg={TEAL} /></g>}
    <Rings x={xK} y={Y + 0.42 * sc} t={t} at={bIns + 0.6} c={TEAL} R={160} />
    <g opacity={rp(t, bPut, 0.4)}>
      <line x1={xK} x2={xK} y1={Y + 160} y2={Y - 200} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 8" />
      <line x1={x0} x2={x0} y1={Y + 20} y2={Y - 200} stroke={W(0.6)} strokeWidth={1.4} strokeDasharray="4 8" />
      <Lb x={x0} y={Y - 220} s="price" size={28} c={W(0.8)} /><Lb x={xK} y={Y - 220} s="put" size={28} c={TEAL} />
    </g>
    <g opacity={rp(t, bFive, 0.3)}>
      {dr(`M${xK},${Y - 170} L${x0},${Y - 170}`, rp(t, bFive, 0.5), "#fff", 2)}
      {t >= bFive && <g transform={`translate(${(xK + x0) / 2},${Y - 300}) scale(${slam(t, bFive)})`}><Big x={0} y={0} s="5%" size={110} c={TEAL} /></g>}
    </g>
  </Svg>;
};

const MM37 = 56;
// n79/n113 · 7.9% / yr since 1989 vs 11.3
export const Cmp05: React.FC<{ t: number; o1: [number, number]; bYear: number; o2: [number, number] }> = ({ t, o1, bYear, o2 }) =>
  <Cmp t={t} id="c05" years={37} from="1989" bYear={bYear} maxMult={MM37} lines={[
    { rate: SRC.pput.perYear, c: TEAL, bDraw: o1[0], bLand: o1[1], tag: "protective put" },
    { rate: SRC.spx.since1989, c: POS, bDraw: o2[0], bLand: o2[1], tag: "S&P 500" },
  ]} />;

// gfc/n415/n55/works · 2007 peak → 2009 low: protective put −41.5%, the market −55.3% [CRASH at n55]; the floor glows: it works
export const Gfc05: React.FC<{ t: number; b07: number; b09: number; p1: [number, number]; bCrash: number; p2: [number, number]; bWorks: number }> = ({ t, b07, b09, p1, bCrash, p2, bWorks }) => {
  const y0 = 260, k = 9; const xs = [760, 1160]; const sh = shake(t, bCrash, 16);
  const bars = [{ v: SRC.pput.gfc, c: TEAL, lab: "protective put", b: p1 }, { v: SRC.pput.gfcSpx, c: NEG, lab: "S&P 500", b: p2 }];
  const wk = rp(t, bWorks, 0.5);
  return <Svg><g transform={`translate(${sh},0)`}>
    <line x1={420} x2={1500} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={1.5} />
    <g opacity={rp(t, b07, 0.4)}><Lb x={430} y={y0 - 40} s="2007 peak" size={32} c="#fff" a="start" /></g>
    <g opacity={rp(t, b09, 0.4)}><Lb x={1490} y={y0 - 40} s="2009 low" size={32} c="#fff" a="end" /></g>
    {b09 > 0 && dr(`M${560},${y0 - 52} L${1340},${y0 - 52}`, rp(t, b07 + 0.3, b09 - b07, EIO), W(0.4), 1.6, { strokeDasharray: "3 8" })}
    {bars.map((B, i) => { const e = rp(t, B.b[0], Math.max(0.4, B.b[1] - B.b[0]), EIO); const h = -B.v * k * e; const v = count(t, B.b[0], Math.max(0.4, B.b[1] - B.b[0]), B.v);
      return e > 0 && <g key={i}>
        <rect x={xs[i] - 50} y={y0} width={100} height={h} fill={B.c} fillOpacity={0.15} stroke={B.c} strokeWidth={2.2} />
        <Lb x={xs[i]} y={Math.max(y0 + h + 66, y0 + 120)} s={pct(v, 1)} size={58} c={B.c} w={400} />
        <Lb x={xs[i]} y={y0 + 44} s={B.lab} size={27} c={W(0.8)} />
      </g>; })}
    {t >= bCrash && <Hit x={xs[1]} y={y0} t={t} at={bCrash} c={NEG} R={300} />}
    {wk > 0 && <g opacity={wk}>
      <Glow d={`M${xs[0] - 160},${y0 - SRC.pput.gfc * k} L${xs[1] + 160},${y0 - SRC.pput.gfc * k}`} c={TEAL} sw={2.4} e={wk} />
      <Lb x={xs[1] + 180} y={y0 - SRC.pput.gfc * k + 10} s="the floor" size={30} c={TEAL} a="start" />
      <g transform={`translate(${xs[0]},${y0 - 90}) scale(${wk})`}><circle r={30} fill="none" stroke={POS} strokeWidth={2.4} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>}
  </g></Svg>;
};

// cost/n37 · 37 years × 12 monthly premiums as a ring of tiny coral ticks (crash or no crash); "37 years"; premiums > crashes saved
export const Cost05: React.FC<{ t: number; bCosts: number; bCrash: number; b37: [number, number]; bPrem: number; bMore: number }> = ({ t, bCosts, bCrash, b37, bPrem, bMore }) => {
  const cx = 960, cy = 500, r = 300; const n = SRC.pput.years * 12; const k = Math.round(n * rp(t, bCosts, b37[1] - bCosts + 2.5, EIO));
  const yrs = Math.round(count(t, b37[0], Math.max(0.3, b37[1] - b37[0]), SRC.pput.years)); const pg = rp(t, bPrem, 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={r - 40} t={t} n={SRC.pput.years} major={1} c={W(0.5)} spin={0} e={rp(t, 0, 1, EIO)} />
    {Array.from({ length: k }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; const L = 14 + 8 * pg;
      return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + L)} y2={cy + Math.sin(a) * (r + L)} stroke={NEG} strokeWidth={1.2} strokeOpacity={0.55 + 0.4 * pg} />; })}
    <g opacity={rp(t, bCosts, 0.4) * (1 - rp(t, bMore, 0.3))}><Pill x={cx} y={120} s="premium every month" size={30} bg={NEG} /></g>
    <g opacity={rp(t, bCrash, 0.4)}>{[0.5, 0.86].map((f, i) => { const a = f * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={cx + Math.cos(a) * (r - 40)} cy={cy + Math.sin(a) * (r - 40)} r={8} fill={i === 0 ? TEAL : "none"} stroke={TEAL} strokeWidth={2} />; })}
      <Lb x={cx + 420} y={cy + 10} s="crash or no crash" size={28} c={W(0.75)} a="start" /></g>
    <g opacity={rp(t, b37[0], 0.3)}><Big x={cx} y={cy + 30} s={`${yrs}`} size={150} c="#fff" /><Lb x={cx} y={cy + 84} s="years" size={30} c={W(0.75)} /></g>
    <Rings x={cx} y={cy} t={t} at={b37[1]} c="#fff" R={260} />
    <g opacity={rp(t, bMore, 0.4)}><Pill x={cx} y={120} s="premiums > crashes saved" size={34} bg={NEG} /></g>
  </Svg>;
};

// joke · the hero pulling away: 7.9 vs 11.3 fully drawn, the gap shaded; "most responsible loss"
export const Joke05: React.FC<{ t: number; bResp: number }> = ({ t, bResp }) =>
  <Cmp t={t} id="j05" years={37} from="1989" maxMult={MM37} lines={[
    { rate: SRC.pput.perYear, c: TEAL, bDraw: -1, bLand: -1, tag: "protective put" },
    { rate: SRC.spx.since1989, c: POS, bDraw: -1, bLand: -1, tag: "doing nothing" },
  ]}>
    <g opacity={rp(t, bResp, 0.4)}><Pill x={620} y={330} s="most responsible loss" size={32} bg={TEAL} /></g>
  </Cmp>;

// s5 · header + condor ("the table")
const COND = (a: number, b: number, w: number) => (S: number) => 0.12 - a * mx(-0.3 - S) - b * mx(S - 0.3) + w * (mx(-0.6 - S) + mx(S - 0.6));
export const Head05b: React.FC<{ t: number; bCondor: number }> = ({ t, bCondor }) => <StratHead t={t} k={5} f={COND(1, 1, 1)} id="h05b" sc={420} bDraw={bCondor} />;

// side/shape/wings · price drifting sideways inside the range; the condor built leg by leg: premium line → short put kink → short call kink → long wings cap the loss
export const Build05: React.FC<{ t: number; bSide: number; bPut: number; bCall: number; bBuy: number; bCap: number }> = ({ t, bSide, bPut, bCall, bBuy, bCap }) => {
  const X = 960, Y = 520, Wd = 1200, sc = 420; const a = rp(t, bPut, 0.7, EIO), b = rp(t, bCall, 0.7, EIO), w = rp(t, bBuy, 0.8, EIO); const f = COND(a, b, w);
  const Sd = 0.22 * Math.sin((t - bSide) * 1.6) * rp(t, bSide, 0.5); const xd = SX(X, Wd, Sd), yd = Y - f(Sd) * sc; const cap = rp(t, bCap, 0.5);
  const kink = (S: number, s: string, c: string, at: number) => <g opacity={rp(t, at, 0.4)}><line x1={SX(X, Wd, S)} x2={SX(X, Wd, S)} y1={Y + 220} y2={Y - 170} stroke={c} strokeDasharray="4 8" strokeWidth={1.4} /><Lb x={SX(X, Wd, S)} y={Y + 254} s={s} size={27} c={c} /></g>;
  return <Svg>
    <Curve t={t} f={f} id="b05" x={X} y={Y} w={Wd} sc={sc} e={rp(t, 0, 0.8, EIO)} />
    <g opacity={rp(t, bSide, 0.4)}><circle cx={xd} cy={yd} r={10} fill="#fff" /><Pill x={X} y={180} s="sideways market" size={32} />
      {dr(`M${SX(X, Wd, -0.3)},${Y - 0.12 * sc - 40} L${SX(X, Wd, 0.3)},${Y - 0.12 * sc - 40}`, rp(t, bSide, 0.6), W(0.5), 1.4, { strokeDasharray: "3 6" })}</g>
    {kink(-0.3, "sell put", GOLD, bPut)}{kink(0.3, "sell call", GOLD, bCall)}
    {kink(-0.6, "buy put", TEAL, bBuy)}{kink(0.6, "buy call", TEAL, bBuy + 0.3)}
    <Rings x={SX(X, Wd, -0.3)} y={Y - 0.12 * sc} t={t} at={bPut + 0.3} c={GOLD} R={120} />
    <Rings x={SX(X, Wd, 0.3)} y={Y - 0.12 * sc} t={t} at={bCall + 0.3} c={GOLD} R={120} />
    {cap > 0 && <g opacity={cap}><line x1={SX(X, Wd, -1) - 20} x2={SX(X, Wd, 1) + 20} y1={Y + 0.18 * sc} y2={Y + 0.18 * sc} stroke={NEG} strokeWidth={1.6} strokeDasharray="8 8" />
      <Pill x={SX(X, Wd, 0)} y={Y + 0.18 * sc + 60} s="loss capped" size={30} bg={NEG} /></g>}
  </Svg>;
};

// cndr · CBOE monthly iron condor index: 5.4% / yr since 1989 vs 11.3
export const Cndr05: React.FC<{ t: number; o1: [number, number]; bYear: number }> = ({ t, o1, bYear }) =>
  <Cmp t={t} id="n05" years={37} from="1989" bYear={bYear} maxMult={MM37} lines={[
    { rate: SRC.spx.since1989, c: POS, bDraw: -1, bLand: -1, tag: "S&P 500" },
    { rate: SRC.condor.since1989, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "iron condor" },
  ]}><g opacity={rp(t, 0.1, 0.4)}><Pill x={620} y={300} s="CBOE condor index" size={32} /></g></Cmp>;

// since/bills · since 2007: 0.9% vs the S&P 11.0; the y-axis zooms in and T-bills 1.6% (dashed) sit ABOVE the condor
export const Since05: React.FC<{ t: number; bYear: number; o1: [number, number]; bBills: number; o2: [number, number] }> = ({ t, bYear, o1, bBills, o2 }) => {
  const z = rp(t, bBills - 0.2, 1.0, EIO); const mm = Math.exp(lerp(Math.log(7.6), Math.log(1.42), z));
  return <Cmp t={t} id="s05" years={19} from="2007" bYear={bYear} maxMult={mm} lines={[
    { rate: SRC.spx.since2007, c: POS, bDraw: 0, bLand: 0.8, tag: "S&P 500" },
    { rate: SRC.condor.since2007, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "iron condor" },
    { rate: SRC.condor.tbills, c: W(0.9), bDraw: o2[0], bLand: o2[1], tag: "T-bills", dash: true },
  ]}>{z > 0.5 && <g opacity={rp(t, bBills + 0.4, 0.4)}><Lb x={700} y={250} s="S&P 500 ↑ off the chart" size={28} c={POS} /></g>}</Cmp>;
};

// fly/neg · the iron butterfly payoff + "−2.2% / yr"
export const Fly05: React.FC<{ t: number; bFly: number; p: [number, number] }> = ({ t, bFly, p }) => {
  const f = (S: number) => 0.26 - mx(S) - mx(-S) + mx(S - 0.42) + mx(-0.42 - S); const v = count(t, p[0], Math.max(0.3, p[1] - p[0]), SRC.condor.fly);
  return <Svg>
    <Curve t={t} f={f} id="y05" x={640} y={500} w={800} sc={420} e={rp(t, bFly - 0.3, 1.0, EIO)} />
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={640} y={260} s="iron butterfly" size={32} /></g>
    {p[0] >= 0 && <g opacity={rp(t, p[0], 0.3)}>
      <Big x={1420} y={520} s={rateLab(v)} size={110} c={NEG} />
      <Growth rate={SRC.condor.fly} years={19} x0={1180} x1={1660} yBase={640} hPx={400} maxMult={2} e={rp(t, p[0], p[1] - p[0] + 0.6, EIO)} c={NEG} sw={2.4} />
    </g>}
    <Rings x={1420} y={480} t={t} at={p[1]} c={NEG} R={240} />
  </Svg>;
};

// tier2 · [STAMP] "NEW TIER" seal on rail 2 at the cue; chip 5 (protective put 7.9%) to tier 1; chips 6, 7 (condor 0.9%, butterfly −2.2%) to tier 2
export const Tier05: React.FC<{ t: number; bWorse: number; bSav: number }> = ({ t, bWorse, bSav }) =>
  <Board t={t} show={[0, 1, 2, 3, 4]} land={[[5, 0.15], [6, bWorse], [7, bSav]]} hl={t >= bWorse - 0.3 ? 2 : 1}>
    <Seal x={1640} y={530} t={t} at={0} s="NEW TIER" c={GOLD} r={96} />
  </Board>;

// joke2 · Greek letters orbiting; two monitors; the payoff "table"; and the product the bank sells: T-bills 1.6% > condor 0.9%
export const Greek05: React.FC<{ t: number; bMon: number; bPay: number; bTable: number; bBank: number }> = ({ t, bMon, bPay, bTable, bBank }) => {
  const G = ["θ", "Δ", "Γ", "ν"]; const mon = rp(t, bMon, 0.6, EIO); const ep = rp(t, bPay, 0.9, EIO); const tb = rp(t, bTable, 0.4); const bk = rp(t, bBank, 0.5);
  const f = COND(1, 1, 1); const fade = 1 - 0.75 * bk;
  return <Svg>
    <g opacity={fade}>
      {G.map((g, i) => { const a = t * 0.7 + (i / 4) * Math.PI * 2; const rx = 640, ry = 300; const o = rp(t, 0.1 + i * 0.15, 0.4);
        return <text key={g} x={960 + Math.cos(a) * rx} y={480 + Math.sin(a) * ry} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={64} fontWeight={300} opacity={o}>{g}</text>; })}
      <ellipse cx={960} cy={480} rx={640} ry={300} fill="none" stroke={W(0.14)} strokeDasharray="2 8" />
      {[0, 1].map((i) => { const x = 700 + i * 520; return <g key={i} opacity={mon}>
        <rect x={x - 230} y={330} width={460} height={290} rx={10} fill="rgba(4,9,13,0.6)" stroke={W(0.7)} strokeWidth={2} />
        <line x1={x} x2={x} y1={620} y2={670} stroke={W(0.6)} strokeWidth={2} /><line x1={x - 60} x2={x + 60} y1={670} y2={670} stroke={W(0.6)} strokeWidth={2} />
        {ep > 0 && <Curve t={t} f={f} id={`g05${i}`} x={x} y={500} w={380} sc={180} e={ep} axis={false} sw={2.4} />}
        {tb > 0 && <line x1={SX(x, 380, -0.3)} x2={SX(x, 380, 0.3)} y1={500 - 0.12 * 180} y2={500 - 0.12 * 180} stroke={POS} strokeWidth={6} strokeOpacity={0.5 * tb} strokeLinecap="round" />}
      </g>; })}
      <g opacity={tb}><Pill x={960} y={250} s="a table" size={32} /></g>
    </g>
    {bk > 0 && <g opacity={bk}>
      <Pill x={700} y={790} s={`T-bills ${pct(SRC.condor.tbills)}`} size={40} bg={POS} />
      <Lb x={960} y={804} s=">" size={52} c="#fff" />
      <Pill x={1220} y={790} s={`condor ${pct(SRC.condor.since2007)}`} size={40} bg={NEG} />
    </g>}
  </Svg>;
};

// fast/hook · options got faster: the 0DTE day clock spins; time value decays to 4 pm; options that die the same afternoon + "?"
export const Fast05: React.FC<{ t: number; bFaster: number; bDie: number; bQ: number }> = ({ t, bFaster, bDie, bQ }) => {
  const sp = rp(t, bFaster, 0.8); const ang = t * 60 + Math.pow(Math.max(0, t - bFaster), 2) * 260;
  return <Svg>
    <g transform="translate(260,230)">
      <TickRing x={0} y={0} r={90} t={t} n={60} major={5} c={W(0.6)} spin={0} />
      <line x1={0} y1={0} x2={Math.cos((ang * Math.PI) / 180) * 78} y2={Math.sin((ang * Math.PI) / 180) * 78} stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" />
      <circle r={6} fill={GOLD} />
      {sp > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${Math.cos(((ang - 30 - k * 18) * Math.PI) / 180) * 104},${Math.sin(((ang - 30 - k * 18) * Math.PI) / 180) * 104} A104,104 0 0 1 ${Math.cos(((ang - 12 - k * 18) * Math.PI) / 180) * 104},${Math.sin(((ang - 12 - k * 18) * Math.PI) / 180) * 104}`} fill="none" stroke={GOLD} strokeOpacity={sp * (0.6 - k * 0.18)} strokeWidth={2} />)}
    </g>
    <g opacity={rp(t, bFaster, 0.4)}><Pill x={260} y={380} s="faster" size={30} bg={GOLD} /></g>
    <DayDecay t={t} x0={480} x1={1480} y0={780} h={420} e={rp(t, 0.2, 1.4, EIO)} now={t < bDie ? -1 : rp(t, bDie, 1.0, EIO)} c={POS} />
    <g opacity={rp(t, bDie + 0.8, 0.4)}><Lb x={1480} y={720} s="dies at 4 pm" size={30} c={NEG} a="end" /></g>
    <QMark t={t} x={1620} y={330} size={240} at={bQ} fs={false} />
  </Svg>;
};
export { Hit };
