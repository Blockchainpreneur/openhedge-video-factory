// ORB v2 · 02_paper — "yes. Bold.", Carlo (no photo → monogram + Concretum), one trade a day, "I tried to kill it" (crosshair on +9,350 %),
// and the bet chip on attack 2 (overlay on the shared Roadmap).
import React from "react";
import { Svg, L, Hero, P, lerp, c01, rp, fmt, Tag, EIO, POS, NEG, C, display, W30, W55 } from "../../gpt2/figs/A01";
import { GOLD } from "../../gpt2/hooks";
import { PersonHero, LogoAt } from "../../gpt2/media";
import { Glow, BACK, noise } from "../../orb/figs/01";
import { Rings, Rays } from "./01";
import { SRC } from "../data";

// ── "These two said yes. Bold.": the "no" is pushed aside, "yes" flips in; on "Bold" it slams to heavy weight with a stamp ring.
export const YesBold: React.FC<{ t: number; bYes: number; bBold: number }> = ({ t, bYes, bBold }) => {
  const f = rp(t, bYes - 0.2, 0.5, BACK); const sh = rp(t, bYes - 0.3, 0.5, EIO); const bd = rp(t, bBold, 0.3, BACK); const w = Math.round(lerp(300, 800, c01(bd)));
  return <Svg>
    <defs><Glow id="yb-g" s={12} /></defs>
    <g transform={`translate(${lerp(960, 400, sh)},640) scale(${lerp(1, 0.5, sh)})`} opacity={1 - 0.55 * sh}><Hero x={0} y={0} s="no" size={300} a="middle" c={NEG} w={400} />
      <line x1={-200} x2={200} y1={-90} y2={-90} stroke={NEG} strokeWidth={10} strokeDasharray={`${sh * 400} 999`} /></g>
    {f > 0 && <g filter={bd > 0 ? "url(#yb-g)" : undefined}><g transform={`translate(1200,640) scale(${f * (1 + 0.18 * bd)})`}><Hero x={0} y={0} s="yes" size={300} a="middle" c={POS} w={w} />
      <g transform="translate(300,-220)"><circle r={50} fill={POS} /><path d="M-22,2 L-6,18 L24,-14" fill="none" stroke="#0A0A0A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g></g></g>}
    {bd > 0 && <g transform={`translate(1200,540) rotate(-8) scale(${lerp(1.6, 1, c01(bd))})`} opacity={c01(bd) * 0.9}>
      <rect x={-380} y={-230} width={760} height={420} rx={40} fill="none" stroke={POS} strokeWidth={8} /><rect x={-360} y={-210} width={720} height={380} rx={30} fill="none" stroke={POS} strokeWidth={2} /></g>}
    <Rings x={1200} y={540} t={t} at={bYes} c={POS} R={420} /><Rings x={1200} y={540} t={t} at={bBold} c={POS} R={560} n={4} /><Rays x={1200} y={540} t={t} at={bBold} c={POS} n={20} r0={330} r1={200} />
    <g opacity={rp(t, 0.1)}><Tag x={960} y={190} s="Zarattini · Aziz" size={34} /></g>
  </Svg>;
};

// ── "Carlo Zarattini, from Concretum Research": PersonHero; no photo yet → a monogram fills the ring (and the logo sits under it).
export const CarloHero: React.FC<{ t: number }> = ({ t }) => { const e = rp(t, 0.1, 0.7, BACK);
  return <>
    <PersonHero slug="carlo-zarattini" name="Carlo Zarattini" role="Concretum Research" t={t} side="left" year="2023" />
    <Svg><g transform={`translate(600,560) scale(${c01(e) * 0.2 + 0.8 * e})`} opacity={c01(e)}>
      <circle r={210} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
      <text y={70} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={200} fontSize={210} letterSpacing="-0.04em">CZ</text></g></Svg>
    <LogoAt slug="concretum-research" t={t} at={0.5} x={600} y={820} h={56} />
  </>;
};

// ── "One trade a day on QQQ": one candle slams in, then it repeats into a lattice of trading days (no count printed).
export const OneDay: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const s = rp(t, 0, 0.4, BACK); const lat = rp(t, b, 0.8, EIO); const cols = 120, rows = 13; const n = Math.floor(cols * rows * lat);
  return <Svg>
    <g transform={`translate(960,380) scale(${s * (1 - 0.35 * lat)}) translate(-960,-380)`}>
      <line x1={960} x2={960} y1={150} y2={610} stroke={POS} strokeWidth={6} />
      <rect x={890} y={220} width={140} height={320} rx={10} fill={POS} fillOpacity={0.85} />
      <Hero x={1110} y={430} s="1" size={200} c="#fff" />
    </g>
    {Array.from({ length: n }, (_, i) => { const cI = Math.floor(i / rows), rI = i % rows; const g = (i * 7919) % 4 === 0; return <rect key={i} x={360 + cI * 10} y={650 + rI * 12} width={7} height={9} fill={g ? POS : "#fff"} opacity={g ? 0.9 : 0.42} />; })}
    <g opacity={rp(t, 0.15)}><Tag x={1500} y={260} s="1 trade / day" size={32} /></g>
  </Svg>;
};

// ── "So I did what I always do with a number like that. I tried to kill it.": +9,350 % floats; the crosshair hunts it, locks on "number",
// turns coral on "tried", fires on "kill" (cracks + shake).
export const KillIt: React.FC<{ t: number; bNum: number; bTried: number; bKill: number }> = ({ t, bNum, bTried, bKill }) => {
  const cx = 960, cy = 470; const e = rp(t, 0, 0.5, BACK); const hunt = rp(t, 0.2, Math.max(0.6, bNum - 0.2), EIO); const lock = rp(t, bNum, 0.3, BACK); const red = rp(t, bTried, 0.3); const fire = t >= bKill; const cr = rp(t, bKill, 0.35, EIO);
  const rx = lerp(1500, cx, hunt) + (1 - lock) * 60 * Math.sin(t * 3.1), ry = lerp(250, cy, hunt) + (1 - lock) * 40 * Math.cos(t * 2.3); const R = lerp(300, 230, lock);
  const shake = fire ? 22 * Math.exp(-(t - bKill) * 6) : 0; const col = red > 0.5 ? NEG : "#fff";
  return <Svg>
    <defs><Glow id="ki-g" s={9} /></defs>
    <g transform={`translate(${shake * noise(t, 3)},${shake * noise(t, 5)})`}>
      <g transform={`translate(${cx},${cy}) scale(${c01(e)})`}><Hero x={0} y={60} s={`+${fmt(SRC.paperTightPct)}%`} size={190} a="middle" c={C.peach} /></g>
      {fire && Array.from({ length: 12 }, (_, j) => { const a = (j / 12) * Math.PI * 2 + 0.2; const [x1, y1] = P(cx, cy, 80 + 300 * cr * (0.6 + 0.4 * ((j * 7) % 5) / 4), a); const [xm, ym] = P(cx, cy, 60 + 150 * cr, a + 0.12);
        return <path key={j} d={`M${cx},${cy} L${xm},${ym} L${x1},${y1}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.85} />; })}
    </g>
    {/* the scope */}
    <g opacity={1 - rp(t, bKill + 0.3, 0.4)}>
      <circle cx={rx} cy={ry} r={R} fill="none" stroke={col} strokeWidth={4} />
      <circle cx={rx} cy={ry} r={R + 40} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 10" transform={`rotate(${t * 40} ${rx} ${ry})`} />
      {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dy], i) => <line key={i} x1={rx + dx * (R + 70)} y1={ry + dy * (R + 70)} x2={rx + dx * 40} y2={ry + dy * 40} stroke={col} strokeWidth={4} strokeLinecap="round" />)}
      {Array.from({ length: 9 }, (_, k) => <line key={`m${k}`} x1={rx - 80 + k * 20} x2={rx - 80 + k * 20} y1={ry - (k === 4 ? 0 : 10)} y2={ry + 10} stroke={col} strokeWidth={2} opacity={k === 4 ? 0 : 0.7} />)}
      <circle cx={rx} cy={ry} r={6} fill={col} />
    </g>
    {fire && <><Rings x={cx} y={cy} t={t} at={bKill} c={NEG} R={560} n={4} /><Rays x={cx} y={cy} t={t} at={bKill} c={NEG} n={22} r0={120} r1={300} /></>}
  </Svg>;
};

// ── "My money was on it dying at attack two": a casino chip slides across the roadmap and lands on node 2; a small "?" rises from it.
export const BetChip: React.FC<{ t: number; bMoney: number; bLand: number }> = ({ t, bMoney, bLand }) => {
  const nx = 630, ny = 440; const mv = rp(t, bMoney, Math.max(0.5, bLand - bMoney), EIO); const land = t >= bLand; const x = lerp(1700, nx, mv), y = lerp(880, ny, mv) - Math.sin(mv * Math.PI) * 180;
  const spin = land ? 1 : Math.cos(t * 14); const q = rp(t, bLand + 0.1, 0.4, BACK);
  if (t < bMoney - 0.05) return null;
  return <Svg>
    <defs><Glow id="bc-g" s={8} /></defs>
    <g filter="url(#bc-g)"><g transform={`translate(${x},${y}) scale(${Math.max(0.08, Math.abs(spin))},1)`}>
      <circle r={62} fill={GOLD} fillOpacity={0.22} stroke={GOLD} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; const [x0, y0] = P(0, 0, 46, a), [x1, y1] = P(0, 0, 62, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={GOLD} strokeWidth={12} />; })}
      <circle r={38} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="3 6" />
      <text y={17} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={400}>$</text>
    </g></g>
    {land && <><Rings x={nx} y={ny} t={t} at={bLand} c={GOLD} R={260} n={3} /><Rays x={nx} y={ny} t={t} at={bLand} c={GOLD} n={14} r0={70} r1={120} /></>}
    {q > 0 && <g transform={`translate(${nx + 130},${ny - 120}) scale(${q})`}><text y={60} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={170}>?</text></g>}
    <g opacity={rp(t, bMoney + 0.2)}><Tag x={nx} y={ny + 240} s="my bet" bg={GOLD} size={28} /></g>
  </Svg>;
};
export { W30, W55, L };
