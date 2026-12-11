// PROP v1 · 02_setup — context montage (Business Insider · Topstep 2025 stats · Chague et al. 2020), the viewer's two claims,
// the guru → you → prop firm triangle, how a prop account works (fee → evaluation → pass → funded; closed → new attempt; loss capped
// at the fee), Topstep's 50K rules row by row linked to a live account path, then the 5-test ladder and "Can a coin get paid?".
// Printed numbers: $12B, ~$10,000 (BI, 13 Dec 2025) · 16.8%, 33.3% (Topstep 2025, self-reported) · 97%, 300+ days, 2020 (Chague,
// De-Losso, Giovannetti) · 14 years (narration) · Topstep 50K: $49 / mo, $3,000, $2,000, max $2,000, 5 (SRC.topstep). Paths = geometry.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, dr, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, display, DotField, Coin, Reset, Link, TickRing, Payoff, walk, money } from "../motifs";
import { QMark, Tests5 } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { PropPath } from "../motifs";
import { SRC } from "../data";

const LIN = (x: number) => x;
const TS = SRC.topstep;

/** thin-line card (the channel's "document" frame): draws on with e. */
const Card: React.FC<{ x: number; y: number; w: number; h: number; e?: number; c?: string; o?: number; children?: React.ReactNode }> = ({ x, y, w, h, e = 1, c = W(0.55), o = 1, children }) => {
  const d = `M${x + 24},${y} H${x + w - 24} Q${x + w},${y} ${x + w},${y + 24} V${y + h - 24} Q${x + w},${y + h} ${x + w - 24},${y + h} H${x + 24} Q${x},${y + h} ${x},${y + h - 24} V${y + 24} Q${x},${y} ${x + 24},${y} Z`;
  return <g opacity={o}><path d={d} fill="rgba(4,9,13,0.55)" opacity={c01(e * 2)} />{dr(d, e, c, 2)}<g opacity={c01(e * 2 - 0.6)}>{children}</g></g>;
};
const Person: React.FC<{ x: number; y: number; s?: number; c?: string; cap?: boolean }> = ({ x, y, s = 1, c = "#fff", cap }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-22} r={22} fill="none" stroke={c} strokeWidth={2.6} />
    <path d="M-40,40 C-40,6 40,6 40,40" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
    {cap && <path d="M-34,-50 L0,-64 L34,-50 L0,-36 Z M24,-46 V-28" fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />}
  </g>;
const Building: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = "#fff" }) => <g transform={`translate(${x},${y})`} fill="none" stroke={c} strokeWidth={2.4} strokeLinejoin="round">
  <path d="M-46,-22 L0,-50 L46,-22 Z" /><path d="M-42,40 H42" />{[-28, -9, 9, 28].map((dx) => <line key={dx} x1={dx} x2={dx} y1={-14} y2={34} />)}</g>;

/** RulePath — PropPath (motifs) copied with SEPARATE target / limit wall opacities, wall labels at the left end, and Rings on events.
 *  Geometry identical to PropPath (same rng loop). payRing / hitRing = local times to flash Rings on visible payouts / the last visible reset. */
export const RulePath: React.FC<{ t: number; e?: number; x?: number; y?: number; w?: number; h?: number; vol?: number; seed?: number; drift?: number; trail?: boolean;
  tgt?: string; lim?: string; tW?: number; lW?: number; o?: number; steps?: number; payRing?: number; hitRing?: number; trailE?: number }> =
  ({ t, e = 1, x = 960, y = 470, w = 1300, h = 520, vol = 1, seed = 3, drift = 0, trail = false, tgt, lim, tW = 1, lW = 1, o = 1, steps = 260, payRing, hitRing, trailE = 1 }) => {
  const up = h * 0.42, dn = h * 0.30; const R = rng(seed); const x0 = x - w / 2;
  const pts: [number, number][] = []; const resets: [number, number][] = []; const pays: [number, number][] = []; const lims: [number, number][] = [];
  let v = 0, best = 0;
  for (let i = 0; i <= steps; i++) {
    const px = x0 + (i / steps) * w; const limv = trail ? Math.min(best - dn, 0) : -dn;
    lims.push([px, y - limv]);
    if (i > 0) { v += ((R() + R() + R() - 1.5) * 2) * vol * h * 0.035 + drift * h * 0.004; best = Math.max(best, v); }
    const L = trail ? Math.min(best - dn, 0) : -dn;
    if (v >= up) { pts.push([px, y - up]); pays.push([px, y - up]); v = up * 0.35; best = v; }
    else if (v <= L) { pts.push([px, y - L]); resets.push([px, y - L]); v = 0; best = 0; }
    else pts.push([px, y - v]);
  }
  const k = Math.max(1, Math.round(steps * c01(e))); const xe = x0 + (k / steps) * w;
  const vr = resets.filter((p) => p[0] <= xe), vp = pays.filter((p) => p[0] <= xe); const head = pts[Math.min(k, pts.length - 1)];
  const kl = Math.max(1, Math.round(steps * c01(trailE)));
  return <g opacity={o}>
    <line x1={x0 - 20} x2={x0 + w + 20} y1={y} y2={y} stroke={W(0.22)} strokeDasharray="2 8" strokeWidth={1.2} />
    <g opacity={tW}><Glow d={`M${x0 - 20},${y - up} H${x0 + w + 20}`} c={POS} sw={2} />{tgt && <Lb x={x0} y={y - up - 18} s={tgt} size={36} c={POS} a="start" />}</g>
    <g opacity={lW}>{trail ? <>
        <path d={`M${x0 - 20},${y + dn} H${x0 + w + 20}`} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" opacity={1 - 0.75 * c01(trailE)} />
        <path d={path(lims.slice(0, Math.min(k, kl) + 1))} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="10 8" opacity={c01(trailE * 3)} /></> : <path d={`M${x0 - 20},${y + dn} H${x0 + w + 20}`} fill="none" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" />}
      {lim && <Lb x={x0} y={y + dn + 46} s={lim} size={36} c={NEG} a="start" />}</g>
    <path d={path(pts.slice(0, k + 1))} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={9} strokeLinejoin="round" />
    <path d={path(pts.slice(0, k + 1))} fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
    {vr.map((p, i) => <g key={`r${i}`}><circle cx={p[0]} cy={p[1]} r={7} fill={NEG} /><circle cx={p[0]} cy={p[1]} r={16 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5} /></g>)}
    {vp.map((p, i) => <g key={`p${i}`}><circle cx={p[0]} cy={p[1]} r={8} fill={POS} /><circle cx={p[0]} cy={p[1]} r={18 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.5} /></g>)}
    {payRing !== undefined && vp.map((p, i) => <Rings key={`pr${i}`} x={p[0]} y={p[1]} t={t} at={payRing + i * 0.1} c={POS} R={150} n={2} />)}
    {hitRing !== undefined && vr.length > 0 && <Rings x={vr[vr.length - 1][0]} y={vr[vr.length - 1][1]} t={t} at={hitRing} c={NEG} R={240} n={3} />}
    <circle cx={head[0]} cy={head[1]} r={6} fill="#fff" />
  </g>;
};

/** expanding landing ring that starts OUTSIDE a number (never crosses the digits). */
const Halo: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r0?: number; R?: number }> = ({ x, y, t, at, c = "#fff", r0 = 200, R = 160 }) => <g>
  {[0, 1].map((k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

// ── ctx · three thin source frames fan in (press · firm data · paper).
export const Ctx: React.FC<{ t: number }> = ({ t }) => <Svg>
  <TickRing x={960} y={470} r={420} t={t} n={120} major={10} c={W(0.25)} e={rp(t, 0, 1.2)} spin={6} />
  {[["press", 560, -6], ["firm data", 960, 0], ["paper", 1360, 6]].map(([s, x, r], i) => { const e = rp(t, 0.15 + i * 0.25, 0.6, EIO);
    return <g key={s as string} transform={`rotate(${(r as number) * e} ${x} 470) translate(0,${(1 - e) * 40})`}>
      <Card x={(x as number) - 160} y={270} w={320} h={400} e={e}>
        {[0, 1, 2, 3].map((k) => <line key={k} x1={(x as number) - 110} x2={(x as number) + 110 - k * 30} y1={350 + k * 50} y2={350 + k * 50} stroke={W(0.3)} strokeWidth={3} strokeLinecap="round" />)}
      </Card>
      <Lb x={x as number} y={730} s={s as string} size={34} c={W(0.85)} o={e} />
    </g>; })}
  <Pill x={960} y={170} s="context" size={36} o={rp(t, 0, 0.3)} />
</Svg>;

// ── bi · LAYERS: the Business Insider card; "$12B" counts in on "twelve-billion"; "industry".  b = [twelve, industry]
export const BI: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const e = rp(t, 0, 0.6, EIO); const n = Math.round(lerp(0, 12, rp(t, b[0], 0.7, EIO)));
  return <Svg>
    <g transform={`translate(${(1 - e) * -60},0)`}><Card x={120} y={260} w={1010} h={380} e={e}>
      <Lb x={170} y={330} s="Business Insider · 13 Dec 2025" size={32} c={C.peach} a="start" />
      <line x1={170} x2={1080} y1={360} y2={360} stroke={W(0.3)} strokeWidth={1.2} />
      <Lb x={170} y={460} s="Inside the $12 billion" size={54} c="#fff" a="start" />
      <Lb x={170} y={540} s="prop trading industry" size={54} c="#fff" a="start" />
      <line x1={170} x2={170 + 700 * rp(t, b[0], 0.6)} y1={480} y2={480} stroke={GOLD} strokeWidth={3} opacity={0.8} />
    </Card></g>
    <TickRing x={1520} y={450} r={240} t={t} n={120} major={10} c={W(0.5)} e={rp(t, 0.3, 1.2)} />
    <Link t={t} a={[1140, 450]} b={[1270, 450]} e={rp(t, b[0], 0.4)} c={GOLD} />
    <g opacity={rp(t, b[0] - 0.1, 0.25)}><Big x={1520} y={510} s={`$${n}B`} size={170} c={GOLD} /></g>
    {t > b[0] + 0.7 && <Halo x={1520} y={450} t={t} at={b[0] + 0.7} c={GOLD} r0={260} />}
    <Lb x={1520} y={770} s="industry" size={36} c="#fff" o={rp(t, b[1] - 0.1, 0.3)} />
  </Svg>; };

// ── fees · CASH: one trader; money flows from him into the reset ("fees"); "~$10,000" on "ten"; "in prop firm fees".  b = [ten, fees]
export const Fees: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const v = Math.round(lerp(0, 10000, rp(t, b[0], 0.8, EIO)) / 100) * 100;
  return <Svg>
    <Lb x={140} y={150} s="Business Insider" size={30} c={W(0.55)} a="start" />
    <circle cx={420} cy={480} r={120} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} />
    <Person x={420} y={485} s={1.4} />
    <Rings x={420} y={480} t={t} at={0} c={GOLD} R={260} n={3} />
    <Lb x={420} y={660} s="one trader" size={36} c="#fff" o={rp(t, 0.1, 0.3)} />
    <Link t={t} a={[550, 520]} b={[1260, 640]} e={rp(t, 0, 0.5)} c={GOLD} curve={-60} dots={7} />
    <Reset x={1380} y={650} t={t} s={1.1} e={rp(t, 0.2, 0.6)} />
    <g opacity={rp(t, b[0] - 0.1, 0.25)}><Big x={1380} y={430} s={`~${money(v)}`} size={130} c={NEG} /></g>
    {t > b[0] + 0.8 && <Halo x={1380} y={430} t={t} at={b[0] + 0.8} c={NEG} r0={300} />}
    <Lb x={1380} y={510} s="in prop firm fees" size={36} c="#fff" o={rp(t, b[1] - 0.6, 0.3)} />
  </Svg>; };

// ── game · GLASS CRACK on the cue; accounts blowing up (resets); the quote "just part of the game".  b = [blow, just]
export const Game: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const cr = rp(t, 0, 0.18, LIN);
  const crack = "M560,220 L640,330 L600,380 L720,470 L690,520 L820,600 L790,650 L880,740"; const crack2 = "M720,470 L800,450 L860,500";
  return <Svg><g transform={`translate(${shake(t, 0, 16)},0)`}>
    <Card x={300} y={220} w={1320} h={520} e={1}>
      <Lb x={350} y={300} s="his words" size={34} c={C.peach} a="start" />
      <PropPath t={t} e={rp(t, b[0] - 0.3, 2.4, LIN)} x={1000} y={430} w={1000} h={190} vol={1.8} drift={-1.4} seed={3} steps={140} o={lerp(1, 0.45, rp(t, b[1], 0.4))} />
      <Lb x={960} y={660} s="“just part of the game”" size={62} c="#fff" o={rp(t, b[1] - 0.05, 0.35)} />
    </Card>
    {dr(crack, cr, NEG, 3)}{dr(crack2, cr, NEG, 2.4)}
    <Rings x={720} y={470} t={t} at={0} c={NEG} R={300} n={2} />
    <Lb x={1340} y={300} s="blown accounts" size={30} c={NEG} a="start" o={rp(t, b[0] + 0.4, 0.3)} />
  </g></Svg>; };

// ── ts · LAYERS: Topstep's own card (white pill, self-reported); 1,000 dim dots wait to be coloured.
export const TSCard: React.FC<{ t: number }> = ({ t }) => { const e = rp(t, 0, 0.6, EIO);
  return <Svg>
    <g transform={`translate(${(1 - e) * -60},0)`}><Card x={120} y={290} w={880} h={340} e={e}>
      <Pill x={250} y={360} s="Topstep" size={36} />
      <Lb x={170} y={480} s="2025 trader statistics" size={50} c="#fff" a="start" />
      <Lb x={170} y={555} s="self-reported" size={34} c={W(0.65)} a="start" />
    </Card></g>
    <TickRing x={1420} y={460} r={330} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0.3, 1.2)} />
    <DotField t={t} n={1000} win={0.5} x={1420} y={460} r={280} e={rp(t, 0.5, 1.5)} eCol={0} />
    <Link t={t} a={[1010, 460]} b={[1120, 460]} e={rp(t, 1, 0.4)} c={W(0.7)} />
  </Svg>; };

const TopHdr: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><Pill x={230} y={140} s="Topstep" size={30} /><Lb x={340} y={151} s="2025" size={32} c={W(0.7)} a="start" /></g>;

// ── ts168 · ROLL 1.40: the field colours as "16.8%" rolls; "of evaluations" · "completed".  b = [evaluations, completed]
export const TS168: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const v = t >= 1.4 ? 16.8 : lerp(0, 16.8, rp(t, 0, 1.4, EIO));
  return <Svg>
    <TopHdr />
    <TickRing x={1380} y={470} r={340} t={t} n={120} major={10} c={W(0.3)} />
    <DotField t={t} n={1000} win={0.168} x={1380} y={470} r={290} eCol={rp(t, 0, 1.4)} />
    <Link t={t} a={[1060, 470]} b={[870, 470]} e={rp(t, 0.2, 0.5)} c={POS} />
    <Big x={520} y={540} s={`${v.toFixed(1)}%`} size={170} c={POS} />
    {t >= 1.4 && <Halo x={520} y={500} t={t} at={1.4} c={POS} r0={250} />}
    <Lb x={520} y={625} s="of evaluations" size={38} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={520} y={710} s="completed" bg={POS} size={36} o={rp(t, b[1] - 0.05, 0.3)} />
  </Svg>; };

// ── ts333 · ROLL 1.40: a third of FUNDED traders got a payout (its own denominator), ring fills to 33.3%.  b = [funded, payout]
export const TS333: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => { const v = t >= 1.4 ? 33.3 : lerp(0, 33.3, rp(t, 0, 1.4, EIO));
  const a1 = -Math.PI / 2 + (v / 100) * Math.PI * 2; const cx = 1300, cy = 450, r = 220;
  const arc = `M${cx},${cy - r} A${r},${r} 0 ${v > 50 ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
  return <Svg>
    <TopHdr />
    <g opacity={0.5}><Big x={400} y={480} s="16.8%" size={96} c={POS} /><Lb x={400} y={540} s="of evaluations" size={30} c="#fff" /></g>
    <Link t={t} a={[600, 450]} b={[1040, 450]} e={rp(t, 0, 0.5)} c={W(0.6)} />
    <TickRing x={cx} y={cy} r={265} t={t} n={90} major={15} c={W(0.35)} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.15)} strokeWidth={10} />
    {v > 0.2 && <Glow d={arc} c={POS} sw={8} />}
    <Big x={cx} y={cy + 40} s={`${v.toFixed(1)}%`} size={112} c={POS} />
    {t >= 1.4 && <Halo x={cx} y={cy} t={t} at={1.4} c={POS} r0={280} />}
    <Lb x={cx} y={760} s="of funded traders" size={36} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={cx} y={840} s="got a payout" bg={POS} size={34} o={rp(t, b[1] - 0.05, 0.3)} />
  </Svg>; };

// ── paper · LAYERS: the paper card; a 300-tick day ring fills (every Brazilian day-trader of futures, 300+ days).  b = [brazilian, futures, three, days]
export const Paper: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => { const e = rp(t, 0, 0.6, EIO);
  return <Svg>
    <g transform={`translate(0,${(1 - e) * 50})`}><Card x={170} y={170} w={720} h={620} e={e}>
      <path d="M830,170 V230 H890" fill="none" stroke={W(0.55)} strokeWidth={2} />
      <Lb x={220} y={250} s="Chague · De-Losso · Giovannetti" size={30} c={W(0.75)} a="start" />
      <Lb x={220} y={370} s="Day trading" size={64} c="#fff" a="start" />
      <Lb x={220} y={450} s="for a living?" size={64} c="#fff" a="start" />
      <Lb x={220} y={520} s="2020" size={36} c={C.peach} a="start" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={220} x2={820 - k * 70} y1={590 + k * 48} y2={590 + k * 48} stroke={W(0.22)} strokeWidth={3} strokeLinecap="round" />)}
    </Card></g>
    <Link t={t} a={[900, 440]} b={[1110, 440]} e={rp(t, b[0] - 0.1, 0.4)} c={W(0.7)} />
    <TickRing x={1390} y={440} r={260} t={t} n={300} major={50} c={W(0.7)} e={rp(t, b[0], b[3] - b[0], LIN)} spin={0} />
    <g opacity={rp(t, b[2] - 0.05, 0.3)}><Big x={1390} y={480} s="300+" size={120} /><Lb x={1390} y={540} s="days" size={36} c={W(0.8)} /></g>
    <Pill x={1150} y={810} s="Brazil" size={32} o={rp(t, b[0] - 0.05, 0.3)} />
    <Pill x={1385} y={810} s="futures" size={32} o={rp(t, b[1] - 0.05, 0.3)} />
    <Pill x={1630} y={810} s="300+ days" size={32} o={rp(t, b[3] - 0.05, 0.3)} />
  </Svg>; };

// ── p97 · SLAM: 97% lost money (field: 3% mint).  b = [lost]
export const P97: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const s = 1 + 0.3 * Math.pow(1 - rp(t, 0, 0.35, EIO), 2);
  return <Svg>
    <Lb x={140} y={150} s="Chague et al. · 2020" size={30} c={W(0.55)} a="start" />
    <Rings x={1320} y={460} t={t} at={0} c={NEG} R={420} n={3} /><Rays x={520} y={470} t={t} at={0} c={NEG} n={20} r0={180} r1={200} />
    <DotField t={t} n={1000} win={0.03} x={1320} y={460} r={300} e={rp(t, 0, 0.4)} />
    <Link t={t} a={[1000, 460]} b={[830, 460]} e={rp(t, 0.3, 0.4)} c={NEG} />
    <g transform={`translate(520,540) scale(${s})`}><Big x={0} y={0} s="97%" size={220} c={NEG} /></g>
    <Lb x={520} y={640} s="lost money" size={44} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>; };

// ── course · RECORD SCRATCH: the 97% jolts aside; the quote pill "contrary to what course providers claim".  b = [claim]
export const Course: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const sx = shake(t, 0, 26);
  return <Svg>
    <g opacity={0.4} transform={`translate(${sx},0)`}><Big x={330} y={330} s="97%" size={120} c={NEG} /><Lb x={330} y={385} s="lost money" size={30} c="#fff" />
      <DotField t={t + 3} n={1000} win={0.03} x={1580} y={290} r={170} /></g>
    <g transform="translate(960,330)" opacity={rp(t, 0, 0.3)}>
      <path d="M-90,0 L0,-40 L90,0 L0,40 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M-55,18 V64 C-30,86 30,86 55,64 V18" fill="none" stroke="#fff" strokeWidth={2.6} /><path d="M70,8 V70" stroke={GOLD} strokeWidth={2.6} />
    </g>
    <g transform={`translate(${-sx * 0.6},0)`}><Pill x={960} y={560} s="“contrary to what course providers claim”" size={40} o={rp(t, 0, 0.2)} /></g>
    <line x1={500} x2={lerp(500, 1420, rp(t, b[0] - 0.2, 0.5))} y1={612} y2={612} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={rp(t, b[0] - 0.2, 0.1)} />
    <Lb x={960} y={700} s="the authors" size={32} c={W(0.7)} o={rp(t, 0.6, 0.3)} />
  </Svg>; };

// ── who · TRANSITION: a viewer's question flies in; "too good?"; I tested it (scan ring).  b = [viewer, question, toogood, tested]
export const Who: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => { const fx = lerp(-500, 0, rp(t, 0, 0.7, EIO)); const g = rp(t, b[2] - 0.1, 0.3);
  const bub = "M410,320 H830 Q860,320 860,350 V540 Q860,570 830,570 H520 L460,630 L470,570 H410 Q380,570 380,540 V350 Q380,320 410,320 Z";
  const sw = (t - b[3]) * 3;
  return <Svg>
    <g transform={`translate(${fx},0)`}>
      {g > 0 && <Glow d={bub} c={GOLD} sw={2} o={g} />}
      <path d={bub} fill="rgba(4,9,13,0.55)" stroke={g > 0 ? GOLD : "#fff"} strokeWidth={2.4} />
      <text x={620} y={505} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={170} fontWeight={300} opacity={rp(t, b[1] - 0.1, 0.3)}>?</text>
      <Lb x={620} y={700} s="a viewer" size={36} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
      <Pill x={620} y={240} s="too good?" bg={GOLD} size={36} o={g} />
    </g>
    <Link t={t} a={[880, 445]} b={[1180, 445]} e={rp(t, b[3] - 0.2, 0.4)} c={W(0.8)} />
    <g opacity={rp(t, b[3] - 0.3, 0.4)}>
      <TickRing x={1400} y={445} r={200} t={t} n={72} major={6} c={W(0.6)} spin={10} />
      <line x1={1400} x2={1400} y1={280} y2={610} stroke={W(0.3)} strokeWidth={1.2} /><line x1={1235} x2={1565} y1={445} y2={445} stroke={W(0.3)} strokeWidth={1.2} />
      {t > b[3] && <line x1={1400} y1={445} x2={1400 + Math.cos(sw) * 190} y2={445 + Math.sin(sw) * 190} stroke={POS} strokeWidth={3} strokeLinecap="round" />}
      <Pill x={1400} y={720} s="tested" bg={POS} size={36} o={rp(t, b[3], 0.3)} />
    </g>
  </Svg>; };

// ── plan · several strategies → inside prop firm accounts → payouts, for years.  b = [strategies, accounts, payouts, years]
const PLAN_S = [0, 1, 2].map((i) => walk(40, 300 + i * 7));
export const Plan: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => { const ys = [300, 470, 640];
  return <Svg>
    {PLAN_S.map((w, i) => <g key={i} opacity={lerp(0.45, 1, rp(t, b[0] - 0.2, 0.3)) * rp(t, 0.05 + i * 0.15, 0.4)}>
      <path d={path(w.map((v, j) => [170 + j * 10, ys[i] - v * 5] as const))} fill="none" stroke={[POS, "#fff", C.peach][i]} strokeWidth={2.4} />
    </g>)}
    <Lb x={370} y={760} s="several strategies" size={32} c={W(0.85)} o={rp(t, b[0], 0.3)} />
    {ys.map((ya, i) => ys.map((yb, j) => <Link key={`${i}${j}`} t={t} a={[580, ya - PLAN_S[i][40] * 5]} b={[770, yb]} e={rp(t, b[1] - 0.2 + (i + j) * 0.05, 0.4)} c={W(0.45)} dots={2} />))}
    {ys.map((y, i) => <g key={i} opacity={rp(t, b[1] - 0.2 + i * 0.12, 0.3)}>
      <rect x={780} y={y - 60} width={280} height={120} rx={18} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />
      <PropPath t={t} x={920} y={y + 6} w={230} h={86} vol={1.6} seed={[22, 7, 9][i]} steps={80} walls={0.7} />
    </g>)}
    <Lb x={920} y={760} s="prop firm accounts" size={32} c={W(0.85)} o={rp(t, b[1], 0.3)} />
    {ys.map((y, i) => <Link key={i} t={t} a={[1070, y]} b={[1400, 470]} e={rp(t, b[2] - 0.2 + i * 0.08, 0.4)} c={POS} dots={4} />)}
    <g opacity={rp(t, b[2] - 0.2, 0.3)}>
      <circle cx={1490} cy={470} r={88} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
      <text x={1490} y={498} textAnchor="middle" fill={POS} fontFamily={display} fontSize={80} fontWeight={300}>$</text>
      <Rings x={1490} y={470} t={t} at={b[2]} c={POS} R={200} n={2} />
      <Pill x={1490} y={620} s="payouts" bg={POS} size={34} />
    </g>
    <g opacity={rp(t, b[3] - 0.1, 0.3)}>
      <line x1={1290} x2={1760} y1={720} y2={720} stroke={W(0.5)} strokeWidth={1.5} />
      {Array.from({ length: 12 }, (_, i) => { const x = 1290 + ((i * 40 + (t - b[3]) * 40) % 470); return <line key={i} x1={x} x2={x} y1={710} y2={730} stroke={W(0.6)} strokeWidth={1.5} />; })}
      <Lb x={1525} y={785} s="for years" size={34} c="#fff" />
    </g>
  </Svg>; };

// ── sim · his simulation: coin-flip traders, "almost every" in profit (his claim, no number → neutral dots), after 14 years.
// b = [almost, coinflip, profit, fourteen]
export const Sim: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => { const yrs = Math.floor(14 * rp(t, b[2] - 0.6, b[3] - b[2] + 0.6, LIN) + 1e-6);
  return <Svg>
    <Pill x={960} y={120} s="his simulation" size={36} o={rp(t, 0, 0.3)} />
    <Coin x={400} y={400} t={t} r={110} spin={2} e={rp(t, b[1] - 0.2, 0.4)} />
    <Rings x={400} y={400} t={t} at={b[1]} c={GOLD} R={220} n={2} />
    <Lb x={400} y={575} s="coin-flip traders" size={34} c={GOLD} o={rp(t, b[1], 0.3)} />
    <Link t={t} a={[530, 400]} b={[1050, 430]} e={rp(t, b[1], 0.5)} c={GOLD} />
    <DotField t={t} n={1000} win={0.5} x={1360} y={430} r={280} e={rp(t, 0.1, 1.2)} eCol={0} />
    <Pill x={1360} y={790} s="“almost every” in profit" size={34} o={rp(t, b[2] - 0.05, 0.3)} />
    <g opacity={rp(t, b[2] - 0.6, 0.3)}>
      <line x1={170} x2={630} y1={680} y2={680} stroke={W(0.4)} strokeWidth={1.4} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={170 + (i + 0.5) * (460 / 14)} cy={680} r={i < yrs ? 7 : 4} fill={i < yrs ? "#fff" : W(0.3)} />)}
    </g>
    <Lb x={400} y={790} s={`${yrs || ""}${yrs ? " years" : ""}`} size={50} c="#fff" />
    {t > b[3] && <Halo x={400} y={775} t={t} at={b[3]} c="#fff" r0={170} />}
  </Svg>; };

// ── two · c1 COIN · c2 ZAP: two claims. 1) a coin flip makes money at a prop firm; 2) mixing makes it arrive more regularly.
// b = [c1, money, c2, regularly, twoW]
export const Claims: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => { const fall = rp(t, b[0] - 0.3, 0.3, (x) => x * x);
  const zap = t >= b[2] ? c01(1 - (t - b[2]) / 0.3) : 0;
  return <Svg>
    <Pill x={960} y={130} s="2 claims" size={38} o={rp(t, b[4] - 0.05, 0.3)} />
    {[620, 1300].map((x, i) => <g key={x} opacity={rp(t, i * 0.15, 0.4)}>
      <circle cx={x} cy={430} r={160} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2} strokeDasharray={(i ? t < b[2] : t < b[0]) ? "6 8" : undefined} />
      <text x={x} y={240} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={48} fontWeight={300}>{i + 1}</text>
    </g>)}
    {t > b[0] - 0.3 && <Coin x={620} y={lerp(-120, 430, fall)} t={t} r={90} spin={2.2} />}
    <Rings x={620} y={430} t={t} at={b[0]} c={GOLD} R={260} n={3} />
    <Lb x={620} y={660} s="a coin flip makes money" size={34} c={GOLD} o={rp(t, b[0], 0.3)} />
    <g opacity={rp(t, b[1] - 0.1, 0.3)}><path d="M760,350 L800,300 L840,350 M800,300 V400" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /><Rings x={800} y={340} t={t} at={b[1]} c={POS} R={120} n={2} /></g>
    {[0, 1, 2].map((i) => { const y0 = 360 + i * 70; return <g key={i}>
      <Link t={t} a={[1180, y0]} b={[1300, 430]} e={rp(t, b[2] - 0.05 + i * 0.05, 0.25)} c={[POS, "#fff", C.peach][i]} dots={2} />
      {zap > 0 && <line x1={1170} x2={1310} y1={y0} y2={430} stroke="#fff" strokeWidth={2 + 6 * zap} opacity={zap} />}</g>; })}
    <g opacity={rp(t, b[2] + 0.15, 0.4)}><Glow d={`M1300,430 C1340,420 1360,440 1400,430`} c="#fff" sw={2.6} /></g>
    <Rings x={1300} y={430} t={t} at={b[2]} c="#fff" R={260} n={2} />
    <Lb x={1300} y={660} s="mixing → more regular" size={34} c="#fff" o={rp(t, b[2] + 0.1, 0.3)} />
    <line x1={1080} x2={1520} y1={760} y2={760} stroke={W(0.35)} strokeWidth={1.4} opacity={rp(t, b[3] - 0.3, 0.3)} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={1100 + i * 57} cy={760} r={8} fill={POS} opacity={rp(t, b[3] - 0.2 + i * 0.07, 0.2)} />)}
  </Svg>; };

// ── guru · WHOOSH: the triangle guru → you → prop firm; course, sponsor; pays (ZAP); "run by idiots?" vs "course doesn't work?"; GAVEL strikes the first.
export type GuruB = { course1: number; guru: number; you: number; course: number; sponsors: number; pays: number; teach: number; take: number; money: number; idiots: number; course2: number; notidiots: number; hold: number };
export const Guru: React.FC<{ t: number; b: GuruB }> = ({ t, b }) => {
  const G = [960, 260] as const, Y = [520, 640] as const, F = [1400, 640] as const; const inn = rp(t, 0, 1.5, EIO);
  const dim = lerp(1, 0.4, rp(t, b.hold, 0.5)); const zap = t >= b.pays ? c01(1 - (t - b.pays) / 0.35) : 0;
  const node = (p: readonly [number, number], from: readonly [number, number], k: number, c: string, child: React.ReactNode) =>
    <g opacity={k} transform={`translate(${lerp(from[0], p[0], inn) - p[0]},${lerp(from[1], p[1], inn) - p[1]})`}>
      <circle cx={p[0]} cy={p[1]} r={88} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />{child}</g>;
  const pS = rp(t, b.notidiots, 0.25, EIO);
  return <Svg>
    <Pill x={960} y={90} s="thought experiment" size={32} o={rp(t, 0.3, 0.4) * (1 - rp(t, b.course1, 0.4))} />
    <g opacity={dim}>
      {/* edges */}
      <Link t={t} a={[G[0] - 70, G[1] + 60]} b={[Y[0] + 60, Y[1] - 70]} e={rp(t, b.course - 0.1, 0.5)} c={t > b.teach ? "#fff" : W(0.6)} curve={30} />
      <Link t={t} a={[Y[0] + 90, Y[1] - 40]} b={[G[0] - 30, G[1] + 85]} e={rp(t, b.course + 0.3, 0.5)} c={GOLD} curve={30} dots={3} />
      <Link t={t} a={[F[0] - 60, F[1] - 70]} b={[G[0] + 70, G[1] + 60]} e={rp(t, b.sponsors - 0.15, 0.5)} c={t > b.pays ? GOLD : W(0.6)} curve={-30} dots={t > b.pays ? 6 : 3} />
      {zap > 0 && <line x1={F[0] - 60} y1={F[1] - 70} x2={G[0] + 70} y2={G[1] + 60} stroke="#fff" strokeWidth={2 + 7 * zap} opacity={zap} />}
      <Link t={t} a={[F[0] - 100, F[1]]} b={[Y[0] + 100, Y[1]]} e={rp(t, b.take - 0.1, 0.5)} c={GOLD} dots={5} />
      <Pill x={640} y={430} s="course" size={30} o={rp(t, b.course - 0.05, 0.3)} />
      <Pill x={1285} y={430} s="sponsor" size={30} o={rp(t, b.sponsors - 0.05, 0.3)} />
      <Lb x={960} y={610} s="the firm's money" size={32} c={GOLD} o={rp(t, b.money - 0.3, 0.3)} />
      {t > b.pays && <Rings x={G[0]} y={G[1]} t={t} at={b.pays} c={GOLD} R={240} n={3} />}
      {t > b.teach && <Rings x={Y[0]} y={Y[1]} t={t} at={b.teach} c="#fff" R={200} n={2} />}
      {/* nodes */}
      {node(G, [960, -120], rp(t, 0.1, 0.5), C.peach, <><Person x={G[0]} y={G[1] + 12} s={1.05} cap /><Lb x={G[0]} y={G[1] + 135} s="guru" size={34} c={C.peach} o={rp(t, b.guru - 0.1, 0.3)} /></>)}
      {node(Y, [-200, 800], rp(t, 0.3, 0.5), "#fff", <><Person x={Y[0]} y={Y[1] + 10} s={1.05} /><Lb x={Y[0]} y={Y[1] + 130} s="you" size={34} c="#fff" o={rp(t, b.you - 0.1, 0.3)} /></>)}
      {node(F, [2120, 800], rp(t, 0.5, 0.5), "#fff", <><Building x={F[0]} y={F[1]} /><Pill x={F[0]} y={F[1] + 124} s="prop firm" size={30} o={rp(t, b.sponsors - 0.8, 0.3)} /></>)}
    </g>
    {/* the two options */}
    <g transform={`translate(${shake(t, b.notidiots, 18)},0)`} opacity={rp(t, b.idiots - 0.05, 0.3) * lerp(1, 0.45, pS)}><Pill x={600} y={850} s="run by idiots?" size={36} /></g>
    <Strike x0={440} y0={850} x1={760} y1={850} e={pS} sw={7} />
    {t > b.notidiots && <Rings x={600} y={850} t={t} at={b.notidiots} c={NEG} R={220} n={3} />}
    <g opacity={rp(t, b.course2 - 0.05, 0.3)} transform={`translate(1300,850) scale(${t > b.notidiots ? 1 + 0.05 * Math.sin((t - b.notidiots) * 4) : 1}) translate(-1300,-850)`}><Pill x={1300} y={850} s="course doesn't work?" size={36} /></g>
    <Lb x={960} y={862} s="or" size={32} c={W(0.6)} o={rp(t, b.course2 - 0.1, 0.3)} />
    {t > b.notidiots + 0.3 && <circle cx={1300} cy={850} r={60 + 200 * (((t - b.notidiots) * 0.5) % 1)} fill="none" stroke={C.peach} strokeOpacity={0.4 * (1 - (((t - b.notidiots) * 0.5) % 1))} strokeWidth={2} />}
  </Svg>;
};

// ── how … capped: fee → evaluation → pass → funded; the account path; closed → new attempt (coral loop); loss capped at the fee.
// Eval path: RulePath seed 23 · vol 1 · trail · 200 steps → first event PAYOUT (= pass) at step 92. Funded path: seed 26 → payout 83, reset 112.
export type FlowB = { fee: number; sim: number; pass: number; profit: number; lose: number; passW: number; funded: number; pays: number; interview: number; monthly: number; fail: number; closed: number; retry: number; attempt: number; cap: number; capped: number; feeW: number };
export const Flow: React.FC<{ t: number; b: FlowB }> = ({ t, b }) => {
  const NX = [300, 760, 1220, 1640], NY = 280, NL = ["fee", "evaluation", "pass", "funded"];
  const lit = [t >= b.fee, t >= b.sim, t >= b.passW, t >= b.funded]; const failed = t >= b.fail;
  const col = (i: number) => (i === 3 && failed ? NEG : !lit[i] ? W(0.6) : i === 0 ? GOLD : i === 1 ? "#fff" : POS);
  const eEval = (92 / 200) * rp(t, b.pass, b.passW - b.pass, LIN);
  const eFund = t < b.pays ? (83 / 200) * rp(t, b.funded, b.pays - b.funded, LIN) : lerp(83 / 200, 112 / 200, rp(t, b.pays, b.fail - b.pays, LIN));
  const capK = rp(t, b.capped - 0.05, 0.3); const pathO = lerp(1, 0.35, rp(t, b.cap, 0.5)) * (1 - capK);
  const fall = rp(t, b.fee - 0.3, 0.3, (x) => x * x); const fsh = shake(t, b.fail, 20);
  const loop = `M${NX[3] - 30},${NY - 55} C${NX[3] - 200},110 ${NX[0] + 200},110 ${NX[0] + 30},${NY - 55}`;
  const dimAll = lerp(1, 0.5, capK);
  return <Svg>
    <g opacity={dimAll}>
      {NX.slice(0, 3).map((x, i) => <Link key={i} t={t} a={[x + 60, NY]} b={[NX[i + 1] - 60, NY]} e={rp(t, 0.2 + i * 0.3, 0.4)} c={lit[i + 1] ? col(i + 1) : W(0.5)} dots={3} />)}
      {NX.map((x, i) => <g key={i} opacity={rp(t, i * 0.25, 0.35)}>
        <circle cx={x} cy={NY} r={52} fill="rgba(4,9,13,0.6)" stroke={col(i)} strokeWidth={lit[i] ? 3 : 1.8} />
        <Lb x={x} y={NY + 92} s={NL[i]} size={32} c={col(i)} />
      </g>)}
      {/* fee: the coin drops in; then a $ and the monthly tick ring */}
      {t > b.fee - 0.3 && t < b.fee && <Coin x={NX[0]} y={lerp(60, NY, fall)} t={t} r={40} />}
      {t >= b.fee && <text x={NX[0]} y={NY + 18} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={52} fontWeight={300}>$</text>}
      <Rings x={NX[0]} y={NY} t={t} at={b.fee} c={GOLD} R={160} n={2} />
      <g opacity={rp(t, b.monthly - 0.1, 0.3)}><TickRing x={NX[0]} y={NY} r={70} t={t} n={12} major={1} c={GOLD} e={rp(t, b.monthly, 1.2, LIN)} spin={0} />
        <Lb x={NX[0]} y={NY + 132} s="monthly" size={30} c={GOLD} /></g>
      <Lb x={NX[1]} y={NY + 132} s="simulated" size={30} c={W(0.7)} o={rp(t, b.sim, 0.3)} />
      {t > b.passW && <Rings x={NX[2]} y={NY} t={t} at={b.passW} c={POS} R={200} n={3} />}
      {t > b.funded && <Rings x={NX[3]} y={NY} t={t} at={b.funded} c={POS} R={180} n={2} />}
      <Pill x={NX[3]} y={470} s="part of the profit" bg={POS} size={30} o={rp(t, b.pays, 0.3) * (1 - rp(t, b.fail, 0.2))} />
      <Pill x={NX[3]} y={470} s="account closed" bg={NEG} size={30} o={rp(t, b.closed - 0.1, 0.3)} />
      <Pill x={760} y={490} s="a paid job interview" size={32} o={rp(t, b.interview + 0.3, 0.3) * (1 - rp(t, b.fail, 0.3))} />
      {/* closed → new attempt: the coral loop back to the fee */}
      {dr(loop, rp(t, b.retry - 0.05, 0.8, EIO), NEG, 3)}
      <g opacity={rp(t, b.retry, 0.4)}><Reset x={970} y={150} t={t} s={0.62} spin={-120} /></g>
      <Pill x={970} y={232} s="new attempt" bg={NEG} size={28} o={rp(t, b.attempt - 0.4, 0.3)} />
    </g>
    {/* the account path */}
    <g transform={`translate(${fsh},0)`} opacity={pathO}>
      <g opacity={1 - rp(t, b.funded, 0.4)}><RulePath t={t} e={eEval} x={960} y={690} w={1280} h={340} vol={1} seed={23} trail steps={200} tgt="profit target" lim="loss limit"
        tW={Math.max(0.3 * rp(t, b.sim - 0.2, 0.5), rp(t, b.pass - 0.05, 0.3))} lW={Math.max(0.3 * rp(t, b.sim - 0.2, 0.5), rp(t, b.lose - 0.1, 0.3))} payRing={b.passW} /></g>
      <g opacity={rp(t, b.funded, 0.4)}><RulePath t={t} e={eFund} x={960} y={690} w={1280} h={340} vol={1} seed={26} trail steps={200} payRing={b.pays} hitRing={b.fail} /></g>
    </g>
    {t > b.pass && t < b.pass + 1 && <Rings x={330} y={547} t={t} at={b.pass} c={POS} R={200} n={2} />}
    {t > b.pays && <Link t={t} a={[320 + (83 / 200) * 1280, 690 - 340 * 0.42]} b={[NX[3] - 40, 445]} e={rp(t, b.pays, 0.4) * (1 - rp(t, b.fail, 0.3))} c={POS} />}
    {/* capped: the loss floor (= the fee); the option shape planted underneath */}
    <g opacity={capK}>
      <Payoff t={t} kind="longCall" id="p02cap" x={1000} y={640} w={900} h={400} axis={false} o={0.9} />
      <line x1={550} x2={1000} y1={640 + 0.2 * (400 * 0.44 / 0.8)} y2={640 + 0.2 * (400 * 0.44 / 0.8)} stroke={NEG} strokeWidth={lerp(14, 4, rp(t, b.capped, 0.4))} strokeLinecap="round" />
      <Pill x={760} y={790} s="max loss = the fee" size={38} />
      <Rings x={760} y={684} t={t} at={b.capped} c={NEG} R={300} n={3} />
      <Link t={t} a={[NX[0], NY + 60]} b={[600, 670]} e={rp(t, b.feeW - 0.3, 0.4)} c={GOLD} curve={-40} />
    </g>
    {t > b.cap && t < b.capped && <line x1={550} x2={1000} y1={684} y2={684} stroke={NEG} strokeWidth={2} strokeDasharray="6 8" opacity={rp(t, b.cap, 0.4)} />}
  </Svg>;
};

// ── topstep … r5: Topstep 50K rules as a ruled card, row by row (IMPACT on each), each linked to the live account path that shows it.
// RulePath seed 4 · vol 1.2 · trail · 220 steps (reset 27, payouts 68 & 99, reset 138).
export type RulesB = { account: number; october: number; r49: number; r3k: number; r2k: number; trails: number; rhalf: number; r5: number; once: number };
export const Rules: React.FC<{ t: number; b: RulesB }> = ({ t, b }) => {
  const rows: [string, string, number][] = [
    [`${money(TS.monthly)} / mo`, "monthly fee", b.r49],
    [money(TS.target), "profit target", b.r3k],
    [money(TS.lossLimit), "trailing loss limit", b.r2k],
    [`max ${money(TS.payoutMax)}`, "payout = half balance", b.rhalf],
    [`up to ${TS.maxAccounts}`, "funded accounts", b.r5],
  ];
  const ry = (i: number) => 360 + i * 110; const ce = rp(t, 0, 0.6, EIO);
  const ePath = rp(t, 0.5, b.once + 0.8 - 0.5, LIN);
  const PX = 1370, PY = 470, PW = 760, PH = 420; const tgtY = PY - PH * 0.42;
  const anchor: [number, number][] = [[1000, 690], [1000, tgtY], [1000, PY + PH * 0.3], [1260, tgtY + 10], [1050, 820]];
  return <Svg>
    <g transform={`translate(${(1 - ce) * -60},0)`}><Card x={100} y={130} w={830} h={760} e={ce}>
      <Pill x={225} y={200} s="Topstep" size={34} />
      <Lb x={350} y={213} s={`${TS.account / 1000}K account`} size={42} c="#fff" a="start" o={rp(t, b.account - 0.1, 0.3)} />
      <Lb x={140} y={270} s={`as published · ${TS.readOn.replace(/^\d+ /, "")}`} size={30} c={W(0.6)} a="start" o={rp(t, b.october - 0.1, 0.3)} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={130} x2={900} y1={305 + i * 110} y2={305 + i * 110} stroke={W(0.18)} strokeWidth={1.2} />)}
      {rows.map(([v, l, at], i) => { const k = rp(t, at - 0.05, 0.3, EIO); const fl = t >= at ? c01(1 - (t - at) / 0.3) : 0;
        return <g key={i} opacity={k} transform={`translate(${(1 - k) * -40},0)`}>
          {fl > 0 && <rect x={120} y={ry(i) - 52} width={790} height={104} rx={14} fill="#fff" opacity={0.12 * fl} />}
          <Big x={140} y={ry(i) + 22} s={v} size={62} a="start" c={i === 2 ? NEG : i === 1 || i === 3 ? POS : "#fff"} />
          <Lb x={500} y={ry(i) + 12} s={l} size={30} c={W(0.85)} a="start" />
        </g>; })}
    </Card></g>
    {/* links from each row into the live path */}
    {rows.map(([, , at], i) => <Link key={i} t={t} a={[920, ry(i)]} b={anchor[i]} e={rp(t, at, 0.4)} c={W(0.5)} o={lerp(1, 0.4, rp(t, (rows[i + 1]?.[2] ?? 1e9), 0.4))} dots={3} />)}
    <RulePath t={t} e={ePath} x={PX} y={PY} w={PW} h={PH} vol={1.2} seed={4} trail steps={220} tgt={`+${money(TS.target)}`} lim={`−${money(TS.lossLimit)}`}
      tW={rp(t, b.r3k - 0.05, 0.4)} lW={rp(t, b.r2k - 0.05, 0.4)} trailE={rp(t, b.trails - 0.1, 0.6, EIO)} payRing={b.rhalf} hitRing={b.r2k} o={rp(t, 0.4, 0.5)} />
    {t > b.r3k && <Rings x={1000} y={tgtY} t={t} at={b.r3k} c={POS} R={200} n={2} />}
    {/* $49 every month: monthly coral ticks under the path */}
    {Array.from({ length: 12 }, (_, i) => <g key={i} opacity={rp(t, b.r49 + i * 0.12, 0.2)}><circle cx={1010 + i * 64} cy={720} r={14} fill="none" stroke={NEG} strokeWidth={2} />
      <text x={1010 + i * 64} y={729} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={22}>$</text></g>)}
    {t > b.r49 && <Rings x={1010} y={720} t={t} at={b.r49} c={NEG} R={120} n={2} />}
    {/* up to 5 funded accounts */}
    {Array.from({ length: TS.maxAccounts }, (_, i) => { const x = 1050 + i * 150; const k = rp(t, b.r5 + i * 0.1, 0.3);
      return <g key={i} opacity={k} transform={`translate(0,${(1 - k) * 30})`}>
        <rect x={x - 60} y={790} width={120} height={70} rx={12} fill="rgba(4,9,13,0.6)" stroke={t > b.once ? POS : "#fff"} strokeWidth={2} />
        <PropPath t={t} x={x} y={828} w={96} h={50} vol={1.6} seed={[22, 7, 9, 1, 25][i]} steps={50} walls={0.5} />
      </g>; })}
    {t > b.r5 && <Rings x={1350} y={825} t={t} at={b.r5} c="#fff" R={260} n={2} />}
  </Svg>;
};

// ── road … hook: the 5-test ladder appears node by node (pop on t1…t5), then TEST 1 OF 5 lights, the coin steps onto it; riser into "coin".
export const Road: React.FC<{ t: number; beats: number[]; hook: number; insult: number; end: number }> = ({ t, beats, hook, insult, end }) => {
  const step = t >= hook ? 1 : 0; const rs = rp(t, end - 1, 1, LIN);
  return <>
    <Tests5 t={t} step={step} beats={beats} />
    <Svg>
      <text x={960} y={250} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44} fontWeight={300} letterSpacing="0.18em" opacity={rp(t, 0, 0.4) * (1 - rp(t, hook - 0.2, 0.2))}>5 TESTS</text>
      {beats.map((bt, i) => <Rings key={i} x={[360, 660, 960, 1260, 1560][i]} y={560 - i * 40} t={t} at={bt} c={C.peach} R={140} n={2} />)}
      <g opacity={rp(t, hook - 0.1, 0.4)}>
        <g transform={`translate(360,380) scale(${1 + 0.5 * rs}) translate(-360,-380)`}><Coin x={360} y={380} t={t} r={60} spin={1.4 + 3 * rs} /></g>
        <Link t={t} a={[360, 445]} b={[360, 510]} e={rp(t, hook, 0.3)} c={GOLD} dots={2} />
        <Rings x={360} y={380} t={t} at={insult} c={C.peach} R={180} n={2} />
        {rs > 0 && <circle cx={360} cy={380} r={lerp(320, 70, rs)} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.6 * rs} />}
      </g>
    </Svg>
  </>;
};

// ── coin · COIN SINGLE: the coin slams in; the same coin account (seed 22) climbs to the target on "paid"; "?".  b = [paid]
export const CoinQ: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const s = 1 + 0.25 * Math.pow(1 - rp(t, 0, 0.35, EIO), 2);
  const e = c01((t / b[0]) * (69 / 160)); const PX = 1490 - 290 + (69 / 160) * 580, PY = 470 - 300 * 0.42;
  return <Svg>
    <Rings x={480} y={460} t={t} at={0} c={GOLD} R={420} n={4} /><Rays x={480} y={460} t={t} at={0} c={GOLD} n={20} r0={190} r1={200} />
    <g transform={`translate(480,460) scale(${s}) translate(-480,-460)`}><Coin x={480} y={460} t={t} r={170} spin={2.2} /></g>
    <Link t={t} a={[660, 460]} b={[790, 460]} e={rp(t, 0.1, 0.3)} c={GOLD} />
    <QMark t={t} x={960} y={430} size={260} fs={false} at={0.1} />
    <Link t={t} a={[1080, 460]} b={[1190, 470]} e={rp(t, 0.2, 0.3)} c={GOLD} />
    <PropPath t={t} e={e} x={1490} y={470} w={580} h={300} vol={1.6} seed={22} steps={160} />
    {t > b[0] && <Rings x={PX} y={PY} t={t} at={b[0]} c={POS} R={200} n={3} />}
    <Pill x={PX} y={PY - 60} s="paid?" bg={POS} size={34} o={rp(t, b[0] - 0.05, 0.3)} />
  </Svg>; };

void slam; void TS;
