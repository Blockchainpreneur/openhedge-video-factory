// WH v1 · 11_close — native figures for the close (the CTA figures themselves are the filter-free copies in ../../exits1/figs/11).
// Thin line art, no CSS/SVG filters. Numbers printed: +1,600% (narration), 40× (SRC.maxLev), 10× (narration), 0% / 50% / 100% axis ticks.
// No referral/invite code anywhere. Polymarket = white pill only (no logo). Hyperliquid logo only on the own-account line.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, TickRing, W, Cliff, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { XStrike, Check, MaskLogo } from "../../exits1/figs/10";
import { SRC } from "../data";

// ═════════ sus · "that number should make you suspicious" → a lens circles the +1,600% and stops on it, "?"; "Good." → mint check.  b = [number, suspicious, good]
export const Sus11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const stop = rp(t, b[0], 0.9, EIO); const q = rp(t, b[1] - 0.2, 0.4); const ok = rp(t, b[2], 0.4, EZ);
  const a = t * 2.1; const lx = lerp(cx + Math.cos(a) * 330, cx + 40, stop), ly = lerp(cy - 30 + Math.sin(a) * 170, cy - 30, stop);
  return <><Svg>
    {[0, 1, 2, 3].map((k) => <circle key={k} cx={cx} cy={cy - 30} r={210 + k * 60} fill="none" stroke={W(0.12 + 0.03 * k)} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 8 : -8)} ${cx} ${cy - 30})`} />)}
    <Big x={cx} y={cy} s="+1,600%" size={96} c={POS} o={rp(t, 0, 0.4)} />
    <Pill x={cx} y={cy + 230} s="public account" size={28} o={rp(t, 0.2)} />
    <g opacity={rp(t, 0.1, 0.4)}>
      <circle cx={lx} cy={ly} r={130} fill="rgba(4,9,13,0.12)" stroke={ok > 0.5 ? POS : "#fff"} strokeWidth={3} />
      <circle cx={lx} cy={ly} r={140} fill="none" stroke={ok > 0.5 ? POS : "#fff"} strokeOpacity={0.18} strokeWidth={10} />
      <line x1={lx + 92} y1={ly + 92} x2={lx + 190} y2={ly + 190} stroke={ok > 0.5 ? POS : "#fff"} strokeWidth={9} strokeLinecap="round" />
    </g>
    <Big x={1330} y={330} s="?" size={150} c={C.peach} o={q * (1 - ok)} />
    <Check e={ok} x={1330} y={290} r={48} />
    <Pill x={1330} y={400} s="good" bg={POS} size={32} o={ok} />
  </Svg><MaskLogo file="hyperliquid.png" x={cx} y={220} h={44} ar={1114 / 225} o={rp(t, 0.1, 0.5) * 0.9} /></>;
};

// ═════════ part2 · "the part that still bugs me… the villain was leverage": a 40× tick ring, a "?" orbiting it; the cliff inside falls.  b = [bugs, villain, leverage]
export const Lev40: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 860, cy = 470; const v = rp(t, b[1], 0.5); const a = t * 1.3 - 1;
  return <Svg>
    <TickRing x={cx} y={cy} r={300} t={t} n={40} major={10} c={v > 0.5 ? NEG : W(0.55)} e={rp(t, 0, 1.0, EIO)} spin={6} />
    <circle cx={cx} cy={cy} r={260} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    <g opacity={1 - v}><QMark t={t} fs={false} at={b[0] - 0.3} x={cx + Math.cos(a) * 300} y={cy + Math.sin(a) * 300} size={90} /></g>
    <Cliff x={cx} y={cy - 20} w={420} h={300} t={t} e={rp(t, b[1] - 0.3, 1.0, EIO)} fall={b[2] - 0.2} o={v} />
    <Pill x={1520} y={380} s="villain" bg={NEG} size={34} o={v} />
    <Big x={1520} y={560} s={`${SRC.maxLev}×`} size={130} c={NEG} o={rp(t, b[2] - 0.1, 0.3)} />
    <Lb x={1520} y={620} s="leverage" size={32} c="#fff" o={rp(t, b[2], 0.4)} />
  </Svg>;
};

// ═════════ hunt · part two, no leverage at all: the 40× ring dissolves (ticks fly outward and fade), 40× struck.  b = [two, no, leverage]
export const NoLev: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const d = rp(t, 0.2, 2.6, EIO);
  return <Svg>
    {Array.from({ length: 40 }, (_, k) => { const ang = (k / 40) * Math.PI * 2 + t * 0.1; const r = 300 + d * (220 + (k % 5) * 50); const L = k % 10 === 0 ? 16 : 8;
      return <line key={k} x1={cx + Math.cos(ang) * r} y1={cy + Math.sin(ang) * r} x2={cx + Math.cos(ang) * (r + L)} y2={cy + Math.sin(ang) * (r + L)} stroke={NEG} strokeWidth={k % 10 === 0 ? 2 : 1.2} opacity={1 - d} />; })}
    <circle cx={cx} cy={cy} r={300 + d * 120} fill="none" stroke={NEG} strokeWidth={1.4} strokeOpacity={0.6 * (1 - d)} strokeDasharray={`${1 - d * 0.9} 1`} pathLength={1} />
    <Big x={cx} y={cy + 45} s={`${SRC.maxLev}×`} size={150} c={NEG} o={1 - 0.6 * rp(t, b[1] + 0.3, 0.5)} />
    <XStrike t={t} at={b[1]} x={cx} y={cy} s={110} sw={6} />
    <Pill x={cx} y={130} s="Part 2" bg={C.peach} size={38} o={rp(t, b[0] - 0.1)} />
    <Pill x={cx} y={790} s="no leverage" size={36} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ pm · Polymarket: a lattice of prediction markets, each a probability dot on a 0–100% axis; "predictions" → they resolve to 0 or 100.  b = [leaderboard, predictions]
const MK = (() => { const q = rng(44); return Array.from({ length: 13 }, () => ({ p: 0.15 + q() * 0.7, ph: q() * 6, sp: 0.6 + q() * 0.9, yes: q() > 0.45 })); })();
export const PM11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 360, x1 = 1580, y0 = 760, y1 = 230; const Y = (p: number) => lerp(y0, y1, p); const res = rp(t, b[1] - 0.1, 0.7, EIO); const lb = rp(t, b[0], 0.5);
  return <><Svg>
    {Array.from({ length: 11 }, (_, r) => Array.from({ length: 30 }, (_, k) => <circle key={`${r}-${k}`} cx={x0 + 40 + k * ((x1 - x0 - 40) / 29)} cy={Y(r / 10)} r={1.6} fill={W(0.25)} opacity={rp(t, r * 0.04, 0.4)} />))}
    <line x1={x0} x2={x0} y1={y0} y2={y1} stroke={W(0.6)} strokeWidth={1.5} />
    {[0, 0.5, 1].map((p) => <g key={p}><line x1={x0 - 12} x2={x0} y1={Y(p)} y2={Y(p)} stroke={W(0.6)} /><Lb x={x0 - 22} y={Y(p) + 10} s={`${p * 100}%`} a="end" size={28} c={W(0.7)} /></g>)}
    {MK.map((m, i) => { const x = x0 + 120 + i * ((x1 - x0 - 160) / 12); const e = rp(t, 0.1 + i * 0.05, 0.4); const live = c01(m.p + Math.sin(t * m.sp + m.ph) * 0.08);
      const p = lerp(live, m.yes ? 1 : 0, res); const col = res > 0.5 ? (m.yes ? POS : NEG) : "#fff"; const top = i === 2 || i === 7 || i === 10;
      return <g key={i} opacity={e}>
        <line x1={x} x2={x} y1={y0} y2={y1} stroke={top && lb > 0 ? GOLD : W(0.18)} strokeDasharray="2 7" strokeWidth={top && lb > 0 ? 2 : 1.2} />
        <circle cx={x} cy={Y(p)} r={11} fill={col} opacity={0.9} />
        <circle cx={x} cy={Y(p)} r={22} fill="none" stroke={col} strokeOpacity={0.3} />
        {top && <circle cx={x} cy={y1 - 40} r={9} fill={GOLD} opacity={lb} />}
      </g>; })}
    <Pill x={960} y={140} s="Polymarket" size={40} o={rp(t, 0.05, 0.4)} />
    <Pill x={960} y={840} s="predictions" size={32} o={rp(t, b[1] - 0.1)} />
  </Svg></>;
};

// ═════════ q · "does copying work when nobody can blow up at forty times?": the "?" with a ring of wallets; a coral 40× ring appears and is struck.  b = [nobody, blow, forty]
export const QBlow: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 430; const n = rp(t, b[0] - 0.1, 0.6); const bl = rp(t, b[1] - 0.1, 0.5);
  return <Svg>
    <QMark t={t} fs={false} at={0.05} x={cx} y={cy} size={300} />
    {Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2 + t * 0.4; return <circle key={k} cx={cx + Math.cos(a) * 300} cy={cy + Math.sin(a) * 300} r={7} fill="#fff" opacity={n * 0.85} />; })}
    <TickRing x={cx} y={cy} r={370} t={t} n={40} major={10} c={NEG} e={bl} o={bl * 0.8} spin={5} />
    <Big x={1600} y={470} s={`${SRC.maxLev}×`} size={110} c={NEG} o={bl} />
    <XStrike t={t} at={b[2]} x={1600} y={432} s={80} sw={6} />
  </Svg>;
};

