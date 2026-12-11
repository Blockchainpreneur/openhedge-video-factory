// TRUMP v1 · 08_before — "Does the market move before the post?" 30 min before tariff posts: 1.17× (Nasdaq, +17% vs normal) vs random minutes 0.99×.
// Boring explanation: he often posts while markets are already moving → "volatility attracts posts". Futures data can't show who traded → a question, not an answer.
// Neutral: nobody is accused; the post is a dot; the busy market is a schematic dashed wave with NO values; the "who?" column stays an empty dashed white slot.
import React from "react";
import { Svg, Lb, Big, Pill, Link, Pulse, Strike, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, XMeter, MinuteRing } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { SRC } from "../data";

export type B = Record<string, number>;

/** −30 min → post timeline (schematic, no values). e = draw; brk = mint bracket back from the post (0..1). */
const PreLine: React.FC<{ t: number; x0: number; x1: number; y: number; e?: number; brk?: number; s?: number; beat?: number }> = ({ t, x0, x1, y, e = 1, brk = 0, s = 1, beat = -1 }) => {
  const xe = lerp(x0, x1, e); const bx = lerp(x1, x0, brk);
  const hb = beat >= 0 && t >= beat ? Math.max(0, Math.exp(-(t - beat) * 6) * 1) + Math.max(0, t >= beat + 0.32 ? Math.exp(-(t - beat - 0.32) * 6) * 0.7 : 0) : 0;
  return <g>
    <line x1={x0} x2={xe} y1={y} y2={y} stroke={W(0.6)} strokeWidth={2.4 * s} />
    {Array.from({ length: 7 }, (_, i) => { const x = lerp(x0, x1, i / 6); return x <= xe + 1 ? <line key={i} x1={x} x2={x} y1={y - 14 * s} y2={y + 14 * s} stroke={W(0.5)} strokeWidth={2} /> : null; })}
    {brk > 0 && <><rect x={bx} y={y - 46 * s} width={x1 - bx} height={92 * s} rx={10} fill={POS} fillOpacity={0.1} stroke={POS} strokeWidth={2} strokeDasharray="6 6" />
      <Lb x={(bx + x1) / 2} y={y - 62 * s} s="30 min before" size={Math.max(30, 34 * s)} c={POS} o={brk} /></>}
    <Lb x={x0} y={y + 56 * s} s="−30 min" size={Math.max(30, 34 * s)} c={W(0.8)} o={e} />
    <Lb x={x1} y={y + 56 * s} s="post" size={Math.max(30, 34 * s)} c="#fff" o={e} />
    <circle cx={x1} cy={y} r={(15 + 10 * hb) * s} fill="#fff" opacity={e} />
    {hb > 0.02 && <circle cx={x1} cy={y} r={(30 + 120 * (1 - hb)) * s} fill="none" stroke="#fff" strokeOpacity={hb} strokeWidth={3} />}
    <circle cx={x1} cy={y} r={(34 + 5 * Math.sin(t * 3)) * s} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={1.6} opacity={e} />
  </g>;
};

// ── before (heartbeat): the timeline draws, the post dot beats twice on the cue, the bracket sweeps back on "before"; "?" breathes.
export const Q0: React.FC<{ t: number; b: B }> = ({ t, b }) => <Svg>
  <TickRing x={960} y={330} r={170} t={t} n={60} major={5} c={W(0.3)} e={rp(t, 0, 0.6)} />
  <QMark t={t} x={960} y={330} size={190} fs={false} />
  <PreLine t={t} x0={320} x1={1600} y={680} e={rp(t, 0, 0.8, EIO)} brk={rp(t, b.before, 0.7, EIO)} beat={0} />
  {t >= b.post && <Pulse x={1600} y={680} t={t} at={b.post} c="#fff" R={200} n={2} />}
  <Pop x={1450} y={300} t={t} at={b.move - 0.05}><Pill x={1500} y={300 + drift(t, 0, 3)} s="move first?" size={40} /></Pop>
</Svg>;

// ── b117 (pill_up) → b099 (pill_down) → boring: two XMeters. Left: "before tariff posts", needle to 1.17 on "seventeen" (+17% vs normal pill);
// right drops in on b099: "before random minutes", needle to 0.99 on the last "nine".
export const Q1: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const up = rp(t, 0, 0.45, EZ); const dn = back(t, b.b099, 0.55); const L = 560, R = 1360, MY = 520;
  return <Svg>
    <g opacity={0.8}><PreLine t={t} x0={640} x1={1280} y={130} s={0.6} brk={1} /></g>
    <Pill x={960} y={lerp(330, 250, up)} s="30 min before" size={40} o={up * (1 - rp(t, b.b099, 0.3) * 0.5)} />
    {t < b.b099 + 0.2 && <circle cx={R} cy={MY} r={190} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 9" opacity={rp(t, 0.4, 0.4) * (1 - rp(t, b.b099, 0.2))} />}
    {t < b.b099 + 0.2 && <Lb x={R} y={MY + 20} s="random?" size={40} c={W(0.35)} o={rp(t, 0.4, 0.4) * (1 - rp(t, b.b099, 0.2))} />}
    <Pop x={L} y={MY} t={t} at={0.25}>
      <XMeter t={t} x={L} y={MY} r={190} v={SRC.before.tariff} from={1} at={b.s17 - 0.1} d={0.6} c={POS} big={92} showVal={t >= b.s17 - 0.1} />
    </Pop>
    <Lb x={L} y={MY + 210} s="before tariff posts" size={34} c={POS} o={rp(t, b.tariff, 0.3)} />
    <Pop x={L - 230} y={250} t={t} at={b.nasdaq - 0.05}><Pill x={L - 230} y={250} s="Nasdaq" size={36} /></Pop>
    {t >= b.s17 + 0.5 && <Halo x={L} y={MY} t={t} at={b.s17 + 0.5} c={POS} r0={230} R={160} />}
    <Pop x={L} y={830} t={t} at={b.pct - 0.05}><Pill x={L} y={830 + drift(t, 1, 3)} s="+17% vs normal" bg={POS} size={44} /></Pop>
    {/* right: random minutes, drops in (pill_down) */}
    {t >= b.b099 && <g transform={`translate(0,${(1 - Math.min(1, dn)) * -260})`} opacity={c01(dn * 2)}>
      <XMeter t={t} x={R} y={MY} r={190} v={SRC.before.random} from={1} at={b.n99 - 0.25} d={0.5} c="#fff" big={92} showVal={t >= b.n99 + 0.2} />
      <Lb x={R} y={MY + 210} s="before random minutes" size={34} c={W(0.85)} />
    </g>}
    {t >= b.b099 && <Link x1={L + 260} y1={MY - 40} x2={R - 260} y2={MY - 40} t={t} at={b.b099 + 0.3} d={0.5} c={W(0.6)} />}
    {t >= b.n99 + 0.3 && <Halo x={R} y={MY} t={t} at={b.n99 + 0.3} c="#fff" r0={230} R={140} />}
  </Svg>;
};

/** schematic market wave: calm → busy → calm (dashed, no values). busy = 0..1 emphasis. */
const wavePath = (t: number, x0: number, x1: number, y: number, amp: (u: number) => number) =>
  Array.from({ length: 160 }, (_, i) => { const u = i / 159; const x = lerp(x0, x1, u); const a = amp(u); return `${i ? "L" : "M"}${x.toFixed(1)},${(y + a * Math.sin(u * 70 + t * 3) * Math.cos(u * 23 - t * 1.3)).toFixed(1)}`; }).join(" ");
const env = (u: number) => 10 + 120 * Math.exp(-Math.pow((u - 0.55) / 0.13, 2));

// ── boring → who: the boring explanation. A busy-market wave (dashed, no values); the post dot lands INSIDE the busy part on "posts";
// "already moving" brackets; a news glyph links to both on "news"; LASER ZAP on `attract`: beam from the busy part to the post, "volatility attracts posts".
export const Q2: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const X0 = 200, X1 = 1720, Y = 540; const BX = lerp(X0, X1, 0.55);
  const fall = rp(t, b.posts - 0.3, 0.6, EZ); const dotY = lerp(120, Y - 10 * Math.sin(t * 4), fall);
  const br = rp(t, b.already, 0.5, EIO); const z = t >= b.attract ? Math.exp(-(t - b.attract) * 3) : 0;
  return <Svg>
    <path d={wavePath(t, X0, X1, Y, env)} fill="none" stroke={W(0.75)} strokeWidth={2.2} strokeDasharray="7 6" opacity={rp(t, 0, 0.5)} />
    <path d={wavePath(t + 0.5, X0, X1, Y, (u) => env(u) * 0.6)} fill="none" stroke={W(0.25)} strokeWidth={1.4} opacity={rp(t, 0.2, 0.5)} />
    <Pop x={960} y={190} t={t} at={b.boring - 0.05} out={b.attract}><Pill x={960} y={190 + drift(t, 0, 3)} s="the boring one" size={44} /></Pop>
    {/* already moving: brackets around the busy part */}
    {br > 0 && <g opacity={br}>
      <path d={`M${BX - 260},${Y - 170} h-20 v340 h20`} fill="none" stroke={GOLD} strokeWidth={3} transform={`translate(${(1 - br) * -40},0)`} />
      <path d={`M${BX + 260},${Y - 170} h20 v340 h-20`} fill="none" stroke={GOLD} strokeWidth={3} transform={`translate(${(1 - br) * 40},0)`} />
    </g>}
    <Pop x={BX} y={800} t={t} at={b.already - 0.05} out={b.attract}><Pill x={BX} y={800} s="already moving" bg={GOLD} size={42} /></Pop>
    {/* the post dot falls into the busy part */}
    {<g opacity={rp(t, 0.3, 0.4)}><circle cx={BX} cy={dotY} r={18} fill="#fff" /><circle cx={BX} cy={dotY} r={36 + 5 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /></g>}
    {t >= b.posts + 0.3 && <Pulse x={BX} y={Y} t={t} at={b.posts + 0.3} c="#fff" R={220} n={2} />}
    <Lb x={BX + 70} y={130} s="post" size={32} c="#fff" o={rp(t, 0.3, 0.3) * (1 - fall)} a="start" />
    {/* news glyph: same news for everyone */}
    <Pop x={260} y={220} t={t} at={b.news - 0.4}>
      <rect x={180} y={160} width={160} height={120} rx={10} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
      <line x1={200} x2={320} y1={190} y2={190} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      {[0, 1, 2].map((k) => <line key={k} x1={200} x2={k === 2 ? 270 : 320} y1={215 + k * 18} y2={215 + k * 18} stroke={W(0.45)} strokeWidth={2} />)}
      <Lb x={260} y={320} s="same news" size={32} c={W(0.85)} />
    </Pop>
    {t >= b.news && <><Link x1={345} y1={230} x2={BX - 120} y2={Y - 90} t={t} at={b.news} d={0.5} c={W(0.7)} bend={-0.15} /><Link x1={345} y1={200} x2={BX - 30} y2={Y - 40} t={t} at={b.news + 0.2} d={0.5} c={W(0.7)} bend={-0.3} /></>}
    {/* laser zap: volatility → post */}
    {z > 0.02 && <><line x1={BX - 240} y1={Y + 120} x2={BX} y2={Y} stroke={POS} strokeWidth={10 * z} strokeOpacity={0.35 * z} /><line x1={BX - 240} y1={Y + 120} x2={BX} y2={Y} stroke="#fff" strokeWidth={3} opacity={z} />
      <line x1={BX + 240} y1={Y + 120} x2={BX} y2={Y} stroke="#fff" strokeWidth={3} opacity={z} /></>}
    {t >= b.attract && <><Rings x={BX} y={Y} t={t} at={b.attract} c={POS} R={420} n={3} /><Link x1={BX - 240} y1={Y + 120} x2={BX} y2={Y + 10} t={t} at={b.attract} d={0.15} c={POS} /></>}
    <Pop x={BX} y={830} t={t} at={b.attract - 0.02}><Pill x={BX} y={830 + drift(t, 2, 3)} s="volatility attracts posts" bg={POS} size={44} /></Pop>
  </Svg>;
};

// ── who (glitch) → spread → q: a futures data card (columns time · price · volume · who?) with dashed empty rows; GLITCH on the cue;
// "who?" column lights (neutral dashed) on "who"; "spreadsheet" pill; a sealed envelope (dim) with "not a subpoena".
export const Q3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const CX = 640, CY = 470, CWd = 860, CH = 440; const gl = t < 0.35; const gx = shake(t, 0, 18);
  const cols = ["time", "price", "volume", "who?"]; const colX = (i: number) => CX - CWd / 2 + 120 + i * 205;
  const who = rp(t, b.whoW - 0.05, 0.3); const sp = rp(t, b.sheet - 0.1, 0.4); const env = back(t, b.not - 0.15, 0.5);
  return <Svg>
    <g transform={`translate(${gx},0)`}>
      {gl && <rect x={CX - CWd / 2 + 16} y={CY - CH / 2 - 8} width={CWd} height={CH} rx={20} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={2} />}
      {gl && <rect x={CX - CWd / 2 - 14} y={CY - CH / 2 + 10} width={CWd} height={CH} rx={20} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={2} />}
      <Pop x={CX} y={CY} t={t} at={0} d={0.35}>
        <rect x={CX - CWd / 2} y={CY - CH / 2} width={CWd} height={CH} rx={20} fill="rgba(4,9,13,0.65)" stroke={W(0.6)} strokeWidth={2} />
        <Lb x={CX - CWd / 2 + 30} y={CY - CH / 2 + 52} s={sp > 0.5 ? "spreadsheet" : "futures data"} size={34} a="start" c="#fff" />
        <line x1={CX - CWd / 2 + 20} x2={CX + CWd / 2 - 20} y1={CY - CH / 2 + 80} y2={CY - CH / 2 + 80} stroke={W(0.25)} />
        {cols.map((c, i) => <Lb key={c} x={colX(i)} y={CY - CH / 2 + 125} s={c} size={30} c={i === 3 ? (who > 0 ? "#fff" : W(0.6)) : W(0.7)} />)}
        {Array.from({ length: 5 }, (_, r) => <g key={r}>
          {cols.map((_, i) => { const y = CY - CH / 2 + 160 + r * 50; const isWho = i === 3; const rowE = rp(t, 0.15 + r * 0.08, 0.2);
            return <rect key={i} x={colX(i) - 80} y={y} width={160} height={34} rx={6} fill={sp > 0 && !isWho ? POS : "none"} fillOpacity={sp > 0 && !isWho ? 0.06 * sp : 0}
              stroke={isWho ? W(0.35 + 0.5 * who) : W(0.25)} strokeWidth={isWho ? 1.4 + who : 1.2} strokeDasharray="4 5" opacity={rowE} />; })}
          {who > 0 && <Lb x={colX(3)} y={CY - CH / 2 + 188 + r * 50} s="?" size={30} c={W(0.8 * who)} />}
        </g>)}
        {sp > 0 && Array.from({ length: 6 }, (_, k) => <line key={k} x1={CX - CWd / 2 + 20} x2={CX + CWd / 2 - 20} y1={CY - CH / 2 + 152 + k * 50} y2={CY - CH / 2 + 152 + k * 50} stroke={W(0.12 * sp)} />)}
      </Pop>
    </g>
    {who > 0 && <Halo x={colX(3)} y={CY + 30} t={t} at={b.whoW} c="#fff" r0={140} R={120} />}
    <Pop x={colX(3)} y={170} t={t} at={b.whoW - 0.05}><Pill x={colX(3)} y={170 + drift(t, 0, 3)} s="who traded?" size={42} /></Pop>
    {t >= b.whoW && <Link x1={colX(3)} y1={200} x2={colX(3)} y2={CY - CH / 2 + 100} t={t} at={b.whoW} d={0.3} c={W(0.7)} />}
    <Pop x={CX} y={800} t={t} at={b.sheet - 0.05}><Pill x={CX} y={800} s="a spreadsheet" bg={POS} size={42} /></Pop>
    <g opacity={rp(t, 0.3, 0.4) * (1 - rp(t, b.not - 0.2, 0.3)) * 0.7}>
      <path d={wavePath(t, 1260, 1700, 450, (u) => 8 + 60 * Math.exp(-Math.pow((u - 0.5) / 0.2, 2)))} fill="none" stroke={W(0.7)} strokeWidth={2} strokeDasharray="6 6" />
      <Lb x={1480} y={580} s="Nasdaq futures" size={30} c={W(0.7)} />
    </g>
    {/* sealed envelope (not available) */}
    {env > 0 && <g transform={`translate(1480,450) scale(${env})`} opacity={0.85}>
      <rect x={-170} y={-115} width={340} height={230} rx={14} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
      <path d="M-170,-115 L0,20 L170,-115" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      <circle cx={0} cy={20} r={30 + 2 * Math.sin(t * 3)} fill={C.peach} fillOpacity={0.25} stroke={C.peach} strokeWidth={2.4} />
    </g>}
    <Pop x={1480} y={690} t={t} at={b.subp - 0.05}><Pill x={1480} y={690 + drift(t, 2, 3)} s="not a subpoena" size={42} /></Pop>
    {t >= b.subp && <Strike x={1480} y={450} w={380} t={t} at={b.subp} c={W(0.8)} />}
  </Svg>;
};

// ── q (stamp) → hook: the stamp "A QUESTION" slams on the cue; "not an answer" on "not"; riser: gold arcs charge 2 s round the stamp and flash on `hook`.
export const Q4: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sl = slam(t, 0); const k = sl > 0 ? lerp(1, 1.25, (sl - 1) / 1.2) : 0; const sx = shake(t, 0, 16); const ch = rp(t, b.hook - 2, 2, (x) => x * x);
  return <Svg>
    <g opacity={0.3}>
      <rect x={140} y={300} width={380} height={300} rx={16} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 6" />
      {[0, 1, 2, 3].map((r) => <line key={r} x1={160} x2={500} y1={350 + r * 60} y2={350 + r * 60} stroke={W(0.4)} strokeDasharray="4 6" />)}
      <rect x={1440} y={340} width={340} height={230} rx={14} fill="none" stroke="#fff" strokeWidth={2} />
      <path d="M1440,340 L1610,475 L1780,340" fill="none" stroke="#fff" strokeWidth={2} />
    </g>
    <g transform={`translate(${sx},0)`}>
      {k > 0 && <g transform={`translate(960,440) scale(${k}) rotate(-7)`}>
        <circle r={250} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={6} />
        <circle r={226} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="3 7" />
        <text y={-20} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={60} fontWeight={500} letterSpacing="0.06em">A QUESTION</text>
        <text y={90} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300}>?</text>
      </g>}
    </g>
    {t >= 0 && <Rings x={960} y={440} t={t} at={0} c={C.peach} R={600} n={3} />}
    <Pop x={960} y={800} t={t} at={b.not - 0.05}><Pill x={960} y={800 + drift(t, 0, 3)} s="not an answer" size={48} /></Pop>
    {/* riser charge: gold arcs */}
    {ch > 0 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${960 + Math.cos(i * Math.PI / 2 + t * 3) * 330},${440 + Math.sin(i * Math.PI / 2 + t * 3) * 330} A330,330 0 0 1 ${960 + Math.cos(i * Math.PI / 2 + t * 3 + ch * 1.4) * 330},${440 + Math.sin(i * Math.PI / 2 + t * 3 + ch * 1.4) * 330}`}
      fill="none" stroke={GOLD} strokeWidth={2 + 4 * ch} strokeLinecap="round" opacity={ch} />)}
  </Svg>;
};

// ── hook: the riser lands — gold flash, the MinuteRing runs (the first minute: the next question, "your account").
export const Q5: React.FC<{ t: number; b: B }> = ({ t, b }) => <Svg>
  <Rings x={960} y={450} t={t} at={0} c={GOLD} R={640} n={4} />
  <MinuteRing t={t} x={960} y={450} r={220} run={(t * 0.09) % 1} e={rp(t, 0, 0.5, EZ)} />
  <Pop x={960} y={820} t={t} at={b.acct - 0.1}><Pill x={960} y={820} s="your account" size={48} /></Pop>
  <Pop x={1540} y={300} t={t} at={b.matters - 0.05}><Lb x={1540} y={300} s="the question" size={36} c={W(0.8)} /></Pop>
  <QMark t={t} x={1540} y={440} size={150} fs={false} at={b.matters} />
  {t >= b.acct && <Pulse x={960} y={820} t={t} at={b.acct} c={GOLD} R={200} n={2} />}
</Svg>;
