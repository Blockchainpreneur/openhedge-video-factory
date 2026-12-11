// NEWS830 v1 · 10_fade — Q6 "Bet against it": the jobs-report fade on the Clock (8:30 GOLD release, wait 5 min = NEG arc, take the opposite side, hold 8:35 → 9:30
// = POS arc, 9:30 POS mark); 1 Nasdaq contract · 2 pts / side + commission; 75 jobs reports (neutral dots: per-event P&L is NOT sourced) → "+$22,795";
// 6 of 7 years (unlabelled chips: which year is not sourced) · both halves ✓; control: the identical trade on no-release days, 10,000 draws as a UNIFORM dot grid
// (never a histogram shape); a dashed $ axis carrying ONLY −$7,375 (median) and +$22,795; "2 in 10,000" (0.02 %, of random baskets); the bug? → CHECKED ×3; hook.
// Printed numbers: 8:30 / 8:35 / 9:30, 5 min, 1, 2 pts, 75, +$22,795, 6 of 7, 10,000, −$7,375, $0, 2 in 10,000, 0.02 %, ×3 (SRC.q6).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, Link, Pulse, TickRing, Slots, count, fmtN, arc, Clock, sm, money } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Check, Stamp } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";
import { PP, Arrow } from "./07";

const Q = SRC.q6;

/** 10,000 dots as a uniform 125 × 80 grid, one path string per column (built once). */
const gridCols = (x0: number, y0: number, sx: number, sy: number) => Array.from({ length: 125 }, (_, i) => { let d = ""; for (let j = 0; j < 80; j++) d += `M${(x0 + i * sx).toFixed(1)},${(y0 + j * sy).toFixed(1)}h0.01`; return d; });
const GRID_A = gridCols(1000, 200, 6, 6);
const GRID_B = gridCols(160, 140, 4.8, 3.3);
const Field: React.FC<{ cols: string[]; e: number; dot: number; c?: string; o?: number }> = ({ cols, e, dot, c = W(0.7), o = 1 }) => {
  const k = Math.round(cols.length * c01(e)); if (k <= 0) return null;
  return <path d={cols.slice(0, k).join("")} stroke={c} strokeWidth={dot * 2} strokeLinecap="round" fill="none" opacity={o} />;
};

// ── rule → setup · the Clock: rule TICKING — the hand steps to 8:30 (GOLD mark "8:30", "jobs report"); wait: the first 5 min NEG arc ("wait 5 min");
// against WHOOSH_REVERSE: a coral first-move arrow, then a mint arrow the opposite way ("opposite side"); hold WHOOSH_TICK: POS arc 8:35 → 9:30, 9:30 mark,
// "hold to 9:30". b = [rule, jobs, thirty, wait, five, against, opposite, hold, nine, thirty2, opens]
export const D10Rule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rule, jobs, thirty, wait, five, against, opposite, hold, , thirty2, opens] = b; const CX = 640, CY = 450, R = 270;
  const hand = t < thirty ? 22 + Math.floor(rp(t, rule, thirty - rule + 0.05, (x) => x) * 8 + 0.0001) : t < hold ? lerp(30, 35, rp(t, five - 0.1, 0.6, EIO)) : lerp(35, 90, rp(t, hold, thirty2 - hold + 0.3, EIO));
  const marks = [{ m: 30, k: "8:30", c: GOLD }, ...(t >= hold ? [{ m: 90, k: "9:30", c: POS }] : [])];
  const AX = 1420;
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={R} e={rp(t, 0, 0.7)} size={100} hand={hand} marks={marks}
      arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, five - 0.2, 0.5), w: 10 }, { a: 35, b: 90, c: POS, e: rp(t, hold, thirty2 - hold + 0.3, EIO) }]} />
    {t >= rule && t < rule + 1 && <Rings x={CX + R + 44} y={CY} t={t} at={rule} c={GOLD} R={200} n={2} />}
    {t >= thirty && <Halo x={CX} y={CY} t={t} at={thirty} c={GOLD} r0={R + 30} R={80} />}
    {t >= hold && <Pulse x={CX - R - 44} y={CY} t={t} at={hold + 0.6} c={POS} R={180} n={2} />}
    {t >= opens && <Rings x={CX - R - 44} y={CY} t={t} at={opens} c={POS} R={260} n={2} />}
    <PP x={AX} y={170} s="jobs report" bg={POS} t={t} at={jobs - 0.1} size={38} />
    <PP x={AX} y={280} s="wait 5 min" bg={NEG} t={t} at={wait - 0.05} size={38} />
    <Arrow x1={AX - 150} y1={540} x2={AX - 50} y2={390} e={rp(t, wait + 0.3, 0.4, EIO)} c={NEG} sw={4} o={1 - 0.5 * rp(t, against, 0.3)} />
    <Lb x={AX - 100} y={590} s="first 5 min" size={30} c={NEG} o={rp(t, wait + 0.4, 0.3)} />
    <Arrow x1={AX + 50} y1={390} x2={AX + 150} y2={540} e={rp(t, against, 0.45, EIO)} c={POS} sw={5} />
    {t >= against && <Rings x={AX + 100} y={465} t={t} at={against} c={POS} R={220} n={2} />}
    <PP x={AX + 70} y={650} s="opposite side" bg={POS} t={t} at={opposite - 0.1} size={36} />
    <PP x={AX} y={780} s="hold to 9:30" bg={POS} t={t} at={hold} size={40} />
    <Link x1={CX + R + 30} y1={CY + 140} x2={AX - 140} y2={780} t={t} at={hold + 0.1} d={0.4} c={POS} bend={-0.1} />
  </Svg>;
};

// ── setup → n75 · one Nasdaq contract (ring "1" + nasdaq logo); "2 pts / side": entry and exit rings each lose a coral 2-pt notch; "+ commission".
// b = [setup, nasdaq, contract, two, slippage, plus]
export const D10Setup: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [setup, nasdaq, contract, two, slip, plus] = b; const CX = 560, CY = 460;
  return <>
    <Svg>
      <Pop x={CX} y={CY} t={t} at={setup}><g>
        <TickRing x={CX} y={CY} r={205} t={t} n={60} major={5} c={W(0.45)} />
        <circle cx={CX} cy={CY} r={185} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} />
        <Big x={CX} y={CY + 78} s="1" size={220} />
      </g></Pop>
      {t >= setup && t < setup + 1 && <Rings x={CX} y={CY} t={t} at={setup} c="#fff" R={400} n={3} />}
      <Lb x={CX} y={CY + 260} s="contract" size={36} c="#fff" o={rp(t, contract - 0.1, 0.3)} />
      {t >= contract && <Halo x={CX} y={CY} t={t} at={contract} c="#fff" r0={220} R={80} />}
      <PP x={1420} y={250} s="2 pts / side" bg={NEG} t={t} at={two - 0.1} size={40} />
      {[0, 1].map((i) => { const x = 1240 + i * 360; const e = rp(t, two + i * 0.15, 0.4, EZ); const nt = rp(t, slip + i * 0.15, 0.4);
        return <g key={i} opacity={e}>
          <circle cx={x} cy={450} r={80} fill="none" stroke={W(0.7)} strokeWidth={2.4} />
          {nt > 0 && <path d={arc(x, 450, 80, 0.1, 0.1 + 0.12 * nt)} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" />}
          <Lb x={x} y={462} s={i ? "exit" : "entry"} size={32} c="#fff" />
          <Lb x={x} y={570} s="2 pts" size={30} c={NEG} o={nt} />
        </g>; })}
      <Link x1={1325} y1={450} x2={1515} y2={450} t={t} at={two + 0.3} d={0.4} c={W(0.7)} />
      <PP x={1420} y={700} s="+ commission" t={t} at={plus - 0.1} size={40} />
      {t >= plus && <Pulse x={1420} y={700} t={t} at={plus} c="#fff" R={200} n={2} />}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={nasdaq - 0.15} x={CX} y={150} h={70} />
  </>;
};

// ── n75 → ctrl · POP_BUBBLE_MULTI: 75 jobs-report dots pop in (neutral: per-event results not sourced), "75" counts; p22 (riser end) CASH: "+$22,795" slams in;
// y67 CONFIRM: seven unlabelled year chips, six light mint, "6 of 7 years"; halves CONFIRM: the dot grid splits, both halves ✓. b = [n75, reports, p22, dollars, y67, six, halves, both]
export const D10Result: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n75, reports, p22, dollars, y67, six, halves, both] = b; const n = Math.round(count(t, n75, 0.9, Q.n)); const s22 = slam(t, p22);
  const lit = Math.floor(rp(t, y67, six - y67 + 0.1, (x) => x) * 6 + 0.0001); const sp = rp(t, halves, 0.4, EZ) * 26;
  return <Svg>
    {Array.from({ length: n }, (_, i) => { const col = i % 15; const cx = 170 + col * 40 + (col <= 7 ? -sp : sp), cy = 200 + Math.floor(i / 15) * 40; const pop = Math.min(1, (n - i) / 3);
      return <circle key={i} cx={cx} cy={cy} r={14 * (0.6 + 0.4 * pop)} fill={W(0.85)} fillOpacity={0.7 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i * 0.37))} />; })}
    {t >= n75 && t < n75 + 1.2 && <Rings x={470} y={280} t={t} at={n75} c="#fff" R={380} n={3} />}
    <Big x={470} y={470} s={`${n}`} size={96} o={rp(t, n75, 0.2)} />
    <Lb x={470} y={525} s="jobs reports" size={32} c={W(0.8)} o={rp(t, reports - 0.1, 0.3)} />
    {sp > 0 && <line x1={470} x2={470} y1={175} y2={385} stroke={POS} strokeWidth={2} strokeDasharray="4 6" opacity={rp(t, halves, 0.3)} />}
    {[0, 1].map((i) => { const x = 470 + (i ? 1 : -1) * (18 + sp); const on = rp(t, i ? both : halves, 0.3);
      return <g key={i}><path d={`M${x},${610} A90,90 0 0 ${i ? 1 : 0} ${x},${790} Z`} fill={POS} fillOpacity={0.18 * on} stroke={on > 0.5 ? POS : W(0.4)} strokeWidth={2.4} opacity={rp(t, halves - 0.2, 0.3)} />
        <Check x={x + (i ? 50 : -50)} y={700} t={t} at={i ? both : halves + 0.05} r={26} /></g>; })}
    <PP x={470} y={850} s="both halves" bg={POS} t={t} at={both} size={34} />
    {/* the result */}
    {s22 > 0 && <g transform={`translate(1320,300) scale(${s22}) translate(-1320,-300)`}><Big x={1320} y={350} s={sm(Q.pnl)} size={170} c={POS} /></g>}
    {t >= p22 && <><Rings x={1320} y={300} t={t} at={p22} c={POS} R={500} n={3} /><Rays x={1320} y={300} t={t} at={p22} c={POS} n={20} r0={330} r1={160} /></>}
    {t >= dollars && <Halo x={1320} y={300} t={t} at={dollars} c={POS} r0={360} R={70} />}
    <Lb x={1320} y={420} s="after costs" size={32} c={W(0.75)} o={rp(t, p22 + 0.3, 0.3)} />
    {Array.from({ length: 7 }, (_, i) => { const x = 945 + i * 125; const on = i < lit; const e = rp(t, y67 - 0.2 + i * 0.04, 0.3);
      return <g key={i} opacity={e}>
        <rect x={x - 50} y={528} width={100} height={64} rx={14} fill={on ? POS : "none"} fillOpacity={on ? 0.22 : 0} stroke={on ? POS : W(0.45)} strokeWidth={on ? 2.6 : 1.6} strokeDasharray={on ? undefined : "5 6"} />
        <Lb x={x} y={570} s="year" size={28} c={on ? "#fff" : W(0.5)} />
      </g>; })}
    <PP x={1320} y={680} s="6 of 7 years" bg={POS} t={t} at={six - 0.1} size={40} />
    {t >= y67 && <Pulse x={1320} y={560} t={t} at={y67} c={POS} R={260} n={2} />}
  </Svg>;
};

// ── ctrl → med · TRANSITION: "control" — the same clock trade (dim 8:30 mark, no release), the arcs redraw on "identical"; draws DATA_STREAM: 10,000 dots
// fill a UNIFORM grid column by column, "10,000 draws" counts in. b = [ctrl, identical, eight30, no, draws, ten, times]
export const D10Ctrl: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ctrl, ident, e830, no, draws, , times] = b; const CX = 520, CY = 460; const fe = rp(t, draws, times - draws + 0.2, (x) => x);
  const n = Math.round(count(t, draws, times - draws + 0.2, Q.draws));
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={230} e={rp(t, 0, 0.7)} size={84} hand={lerp(10, 30, rp(t, ctrl, e830 - ctrl + 0.3, EIO))} marks={[{ m: 30, k: "8:30", c: W(0.75) }]}
      arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, ident, 0.4), w: 9 }, { a: 35, b: 90, c: POS, e: rp(t, ident + 0.2, 0.9, EIO) }]} />
    {t >= ctrl && t < ctrl + 1 && <Rings x={CX} y={CY} t={t} at={ctrl} c="#fff" R={420} n={3} />}
    <PP x={CX} y={120} s="control" t={t} at={ctrl} size={42} />
    <PP x={CX} y={800} s="no release" t={t} at={no - 0.1} size={38} />
    {t >= no && <Pulse x={CX + 230 + 44} y={CY} t={t} at={no} c="#fff" R={160} n={2} />}
    <rect x={985} y={185} width={780} height={500} rx={16} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="6 8" opacity={rp(t, ident, 0.4)} />
    <Lb x={1375} y={160} s="same trade, no-release days" size={30} c={W(0.7)} o={rp(t, ident, 0.4)} />
    <Link x1={CX + 330} y1={CY - 40} x2={980} y2={CY - 40} t={t} at={ident + 0.3} d={0.4} c={W(0.6)} />
    <Field cols={GRID_A} e={fe} dot={1.5} c={W(0.75)} />
    {fe > 0 && fe < 1 && <line x1={1000 + 750 * fe} x2={1000 + 750 * fe} y1={190} y2={680} stroke={C.peach} strokeWidth={3} />}
    {t >= draws && <Big x={1375} y={790} s={`${fmtN(n)} draws`} size={72} o={rp(t, draws, 0.2)} />}
    {t >= times + 0.2 && <Halo x={1375} y={770} t={t} at={times + 0.2} c="#fff" r0={230} R={60} />}
  </Svg>;
};

// ── med → hook · the 10,000 draws shrink top-left (uniform grid, schematic); a DASHED $ axis with $0; med PILL_DOWN: the "median" pin drops onto −$7,375;
// two (riser end) VERDICT: the +$22,795 pin slams far right + dial "0.02%" / "2 in 10,000" ("of random baskets"); joke GLITCH: a magnifier over the
// pin jitters, "the bug?"; three STAMP: "CHECKED ×3". b = [med, minus, w75, two, baskets, well, joke, bug, three, times]
export const D10Dist: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [med, minus, w75, two, baskets, well, joke, bug, three, times] = b; const AY = 700; const X = (v: number) => 820 + v * 0.036;
  const mx = X(Q.randMedian), px = X(Q.pnl); const dn = rp(t, med, 0.45, EZ); const s2 = slam(t, two);
  const gl = t >= joke && t < joke + 0.45; const jx = gl ? Math.sin(t * 90) * 14 : 0; const mg = rp(t, joke - 0.05, 0.4, EZ);
  const DX = 1450, DY = 240, DR = 140;
  return <Svg>
    <Field cols={GRID_B} e={1} dot={1.15} c={W(0.6)} />
    <Lb x={460} y={440} s="10,000 random baskets" size={30} c={W(0.7)} />
    <line x1={200} x2={1740} y1={AY} y2={AY} stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" />
    <line x1={820} x2={820} y1={AY - 16} y2={AY + 16} stroke={W(0.8)} strokeWidth={2.4} />
    <Lb x={820} y={AY + 50} s="$0" size={30} c={W(0.75)} />
    {/* median */}
    {dn > 0 && <g opacity={c01(dn * 3)}>
      <line x1={mx} x2={mx} y1={lerp(480, 620, dn)} y2={AY} stroke={NEG} strokeWidth={3} />
      <circle cx={mx} cy={AY} r={10} fill={NEG} />
      <Pill x={mx} y={lerp(380, 505, dn)} s="median" size={30} />
      <Big x={mx} y={lerp(470, 600, dn)} s={money(Q.randMedian)} size={64} c={NEG} />
    </g>}
    {t >= med + 0.45 && <Rings x={mx} y={AY} t={t} at={med + 0.45} c={NEG} R={220} n={2} />}
    {t >= minus && <Pulse x={mx} y={AY} t={t} at={minus} c={NEG} R={160} n={2} />}
    {t >= w75 && <Halo x={mx} y={580} t={t} at={w75} c={NEG} r0={150} R={60} />}
    {/* the result */}
    <g transform={`translate(${jx},0)`}>
      {s2 > 0 && <g transform={`translate(${px},${AY}) scale(${s2}) translate(${-px},${-AY})`}>
        <line x1={px} x2={px} y1={620} y2={AY} stroke={POS} strokeWidth={3.5} /><circle cx={px} cy={AY} r={12} fill={POS} />
        <Big x={px} y={605} s={sm(Q.pnl)} size={64} c={POS} />
      </g>}
      {gl && [0, 1, 2].map((k) => <rect key={k} x={px - 180} y={540 + k * 50 + Math.sin(t * 70 + k) * 14} width={360} height={5} fill={NEG} opacity={0.6} />)}
    </g>
    {t >= two && <Rings x={px} y={AY} t={t} at={two} c={POS} R={320} n={3} />}
    {/* luck: 2 in 10,000 */}
    <g opacity={rp(t, two - 0.1, 0.4)}>
      <TickRing x={DX} y={DY} r={DR} t={t} n={100} major={10} c={W(0.4)} spin={0} />
      <circle cx={DX + Math.cos(-Math.PI / 2) * (DR - 14)} cy={DY - DR + 14} r={6 + 2 * Math.sin(t * 6)} fill={LILAC} />
      <Big x={DX} y={DY + 24} s={`${((Q.asGood / Q.draws) * 100).toFixed(2)}%`} size={72} c={LILAC} />
      <Lb x={DX} y={DY + 70} s="luck test" size={28} c={LILAC} />
    </g>
    <PP x={DX} y={DY + DR + 52} s={`${Q.asGood} in ${fmtN(Q.draws)}`} bg={LILAC} t={t} at={baskets - 0.2} size={36} />
    <Lb x={DX} y={DY + DR + 108} s="of random baskets" size={28} c={W(0.65)} o={rp(t, baskets, 0.4)} />
    {t >= well && <Pulse x={DX} y={DY} t={t} at={well} c={LILAC} R={220} n={2} />}
    {/* the bug? */}
    {mg > 0 && <g opacity={mg} transform={`translate(${jx * 1.5},0)`}>
      <circle cx={px} cy={AY} r={lerp(40, 66, mg)} fill="none" stroke="#fff" strokeWidth={3} />
      <line x1={px + 47 * mg} y1={AY + 47 * mg} x2={px + 100 * mg} y2={AY + 100 * mg} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    </g>}
    <PP x={1360} y={820} s="the bug?" bg={NEG} t={t} at={bug - 0.1} size={38} />
    <Stamp x={1010} y={470} t={t} at={three} s="CHECKED ×3" c={POS} size={52} />
    {t >= times && <Pulse x={1010} y={470} t={t} at={times} c={POS} R={260} n={2} />}
  </Svg>;
};

// ── hook → end · TENSION_PULSE: the Clock with the trade arcs (dim), the hand hovers between 8:45 and 9:30; "?" + "when?". b = [hook, when, money]
export const D10Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hook, when, mon] = b; const CX = 700, CY = 450; const hand = 67.5 + 22.5 * Math.sin((t - hook) * 2.2 - Math.PI / 2);
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={260} e={rp(t, 0, 0.6)} size={100} hand={hand} marks={[{ m: 30, k: "8:30", c: GOLD }, { m: 90, k: "9:30", c: POS }]}
      arcs={[{ a: 30, b: 35, c: NEG, e: 1, w: 8 }, { a: 35, b: 90, c: POS, e: rp(t, 0.1, 0.8), w: 5 }]} />
    {t >= hook && <Rings x={CX} y={CY} t={t} at={hook} c={C.peach} R={460} n={3} />}
    {t >= mon && <Pulse x={CX} y={CY} t={t} at={mon} c={POS} R={360} n={2} />}
    <QMark t={t} x={1500} y={420} size={280} at={hook} fs={false} />
    <PP x={1500} y={760} s="when is it made?" t={t} at={when - 0.1} size={40} />
  </Svg>;
};
