// BOTS v3 · 09_close — native figures for the fork (Lab / .xyz), Part 2, the forward test (EMPTY dashed months, never filled), "10×", "an intention" (dashed, not built),
// the crowd "?". The CTA figures (LabBuild11, XyzPlug, XyzNoCode11, TwoPaths11, Founder11, LikeFollow) are reused in ../acts/W09. No code/referral, no Hyperliquid, no on-chain beats.
import React from "react";
import { Svg, Lb, Big, Pill, Swarm, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { EmptySlots } from "../../bots2/figs/10";

type B = Record<string, number>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

// ═════════ two · the road forks into Lab (build it) and .xyz (plug and play); runs ×1.8 in the act (the cue lives ~1 s)
export const Fork09: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, xc = 900, x1 = 1640, cy = 470, A = 300; const d = rp(t, 0.0, 0.9, EIO); const xe = lerp(x0, x1, d);
  const br = (sg: number) => { const pts: string[] = []; for (let x = xc; x <= Math.min(xe, x1); x += 8) pts.push(`${x === xc ? "M" : "L"}${x},${cy - sg * A * Math.sqrt((x - xc) / (x1 - xc))}`); return pts.join(" "); };
  return <Svg>
    <line x1={x0} x2={Math.min(xe, xc)} y1={cy} y2={cy} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    {xe > xc && <line x1={xc} x2={xe} y1={cy} y2={cy} stroke={W(0.35)} strokeWidth={3} strokeDasharray="8 10" />}
    {xe > xc && <path d={br(1)} fill="none" stroke={LILAC} strokeWidth={6} strokeLinecap="round" />}
    {xe > xc && <path d={br(-1)} fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" />}
    <circle cx={xc} cy={cy} r={12} fill="#fff" opacity={rp(t, 0.4)} />
    <Rings x={xc} y={cy} t={t} at={0.45} c="#fff" R={200} n={2} />
    <Pill x={x1 - 10} y={cy - A - 50} s="Lab" bg={LILAC} size={32} o={rp(t, 0.8)} /><Pill x={x1 - 10} y={cy + A + 50} s=".xyz" bg={TEAL} size={32} o={rp(t, 0.8)} />
    <Pill x={x0 + 160} y={cy + 90} s="two ways" size={36} o={rp(t, 0.3)} />
    {Array.from({ length: 12 }, (_, k) => { const u = ((k / 12) + t * 0.4) % 1; return <circle key={k} cx={lerp(x0, x1, u)} cy={cy} r={3.4} fill={W(0.5)} opacity={u < d ? 0.6 : 0} />; })}
  </Svg>;
};

// ═════════ part2 · "Part 2" lands on the cue; the crowd and blueprint rings turn around it.  b = {part, want}
export const Part2_09: React.FC<{ t: number; b: B }> = ({ t, b }) => <Svg>
  <Swarm x={960} y={470} r={330} n={800} t={t} e={rp(t, 0, 1.0)} o={0.5} />
  {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={960} cy={470} r={130 + k * 52} fill="none" stroke={[POS, GOLD, TEAL, LILAC, C.peach][k]} strokeOpacity={0.55} strokeWidth={1.8} strokeDasharray={k % 2 ? "3 9" : undefined} opacity={rp(t, k * 0.1, 0.6)} transform={`rotate(${t * (k % 2 ? -7 : 7)} 960 470)`} />)}
  <TickRing x={960} y={470} r={420} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0.2, 1.0, EIO)} />
  <Rays x={960} y={470} t={t} at={0.05} c={C.peach} n={20} r0={150} r1={220} />
  <g transform={`translate(960,480) scale(${pop(t, b.part)})`}><Pill x={0} y={0} s="Part 2" bg={C.peach} size={72} o={rp(t, 0, 0.3)} /></g>
  {t >= b.want && <Rings x={960} y={470} t={t} at={b.want} c={C.peach} R={430} n={3} />}
</Svg>;

// ═════════ fwd · a forward test logged month by month: EMPTY dashed future months appear one by one (never filled), bad months included.
//   b = {fwd, forward, test, logged, month, by, bad, included}
export const Fwd09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const Y = 600, NOW = 300; const run = ((t * 0.6) % 1);
  return <Svg>
    <Swarm x={NOW} y={290} r={120} n={300} t={t} e={rp(t, 0, 0.8)} elite={rp(t, b.forward, 1.0)} />
    <line x1={110} x2={NOW} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={3} />
    <g opacity={rp(t, 0.1, 0.4)}><line x1={NOW} x2={NOW} y1={Y - 90} y2={Y + 90} stroke={C.peach} strokeWidth={3} /><Lb x={NOW} y={Y + 150} s="now" size={32} c={C.peach} /></g>
    <line x1={NOW} x2={1800} y1={Y} y2={Y} stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 10" />
    <EmptySlots t={t} x0={NOW + 100} y={Y} n={15} dx={100} b={0.15} step={0.22} w={66} h={96} col={TEAL} />
    <circle cx={lerp(NOW, 1780, run)} cy={Y} r={6} fill={C.peach} opacity={0.8} />
    <g opacity={rp(t, b.forward - 0.1, 0.3)} transform={`translate(1000,380) scale(${pop(t, b.forward)})`}><Pill x={0} y={0} s="forward test" bg={TEAL} size={42} /></g>
    <g opacity={rp(t, b.logged - 0.1, 0.3)} transform={`translate(1500,${300}) scale(${pop(t, b.logged)})`}><Pill x={0} y={0} s="logged" size={38} /></g>
    <g opacity={rp(t, b.month - 0.1, 0.3)}><Pill x={1000} y={820} s="month by month" size={38} /></g>
    <g opacity={rp(t, b.bad - 0.1, 0.3)} transform={`translate(1500,${820}) scale(${pop(t, b.bad)})`}><Pill x={0} y={0} s="bad months included" size={38} bg={NEG} /></g>
    {t >= b.bad && <Rings x={1500} y={820} t={t} at={b.bad} c={NEG} R={200} n={2} />}
    {t >= b.logged && <Rings x={1500} y={300} t={t} at={b.logged} c="#fff" R={150} n={2} />}
  </Svg>;
};

// ═════════ ten · ten times bigger: ten rings around the "10×".  b = {bigger}
export const Ten09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, 0.05, 1.0, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={36} fill="none" stroke={POS} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, k) => { const r = 36 + (k + 1) * 36 * e; return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.18 + k * 0.03)} strokeWidth={k === 9 ? 3 : 1.4} strokeDasharray={k % 2 ? "2 8" : undefined} opacity={rp(t, k * 0.06, 0.3)} />; })}
    <TickRing x={cx} y={cy} r={36 + 360 * e + 20} t={t} n={100} major={10} c={W(0.35)} e={e} />
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.7)" />
    <Big x={cx} y={cy + 55} s="10×" size={160} c="#fff" o={rp(t, 0.1, 0.3)} />
    <Pill x={cx} y={cy + 240} s="bigger" bg={GOLD} size={34} o={rp(t, b.bigger)} />
    {t >= b.bigger && <Rings x={cx} y={cy} t={t} at={b.bigger} c={GOLD} R={420} n={3} />}
  </Svg>;
};

// ═════════ int · "an intention": a half-drawn blueprint, dashed, not built.  b = {built, intention}
export const Int09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 440;
  return <Svg>
    {Array.from({ length: 6 }, (_, k) => { const r = 90 + k * 55; const a0 = k * 1.1 + t * 0.2 * (k % 2 ? -1 : 1); const a1 = a0 + Math.PI * (0.8 + 0.12 * k) * rp(t, k * 0.1, 0.8);
      return <path key={k} d={`M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`} fill="none" stroke={W(0.5)} strokeWidth={2.2} strokeDasharray="8 9" strokeDashoffset={-t * 12} />; })}
    {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <line key={k} x1={cx + Math.cos(a) * 60} y1={cy + Math.sin(a) * 60} x2={cx + Math.cos(a) * 400} y2={cy + Math.sin(a) * 400} stroke={W(0.1)} strokeWidth={1.2} strokeDasharray="3 10" />; })}
    <g opacity={rp(t, 0.2, 0.4)}><circle cx={cx} cy={cy} r={34 + 4 * Math.sin(t * 4)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 14} /></g>
    <g opacity={rp(t, b.built - 0.1, 0.3)} transform={`translate(${cx},${cy + 330}) scale(${pop(t, b.built)})`}><Pill x={0} y={0} s="not built yet" size={42} bg={NEG} /></g>
    <g opacity={rp(t, b.intention - 0.1, 0.3)} transform={`translate(${cx},${cy + 430}) scale(${pop(t, b.intention)})`}>
      <rect x={-210} y={-34} width={420} height={68} rx={34} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 18} />
      <text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40} fontWeight={500}>an intention</text></g>
    {t >= b.intention && <Rings x={cx} y={cy + 430} t={t} at={b.intention} c="#fff" R={200} n={2} />}
  </Svg>;
};

// ═════════ q · would the crowd still win?  the swarm lights, the "?" rises.  b = {crowd, win}
export const Q09: React.FC<{ t: number; b: B }> = ({ t, b }) => <Svg>
  <Swarm x={960} y={500} r={300} n={900} t={t} elite={rp(t, b.crowd, 0.9, EIO)} />
  <circle cx={960} cy={500} r={340} fill="none" stroke={POS} strokeWidth={2.6} strokeDasharray="10 9" strokeDashoffset={-t * 16} opacity={rp(t, b.crowd, 0.4)} />
  <g opacity={rp(t, b.crowd - 0.1, 0.3)}><Pill x={960} y={900} s="the crowd" size={44} bg={POS} /></g>
  <QMark t={t} fs={false} at={Math.max(0.05, b.win - 0.3)} x={960} y={500} size={330} />
  {t >= b.win && <Rings x={960} y={500} t={t} at={b.win} c={C.peach} R={380} n={3} />}
</Svg>;
