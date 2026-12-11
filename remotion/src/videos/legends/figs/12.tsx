// LEGENDS v1 · 12_close — native figures for the part-2 tease and the closing question (the CTA figures are reused filter-free copies:
// carry2 Fork2/XyzPlug, exits1/figs/11 LabBuild11 · XyzNoCode11 · RealHL11 · OnChain11 · TwoPaths11 · Founder11 · Ten10, orb2 PastCone, gpt2 LikeFollow).
// Printed numbers (narration only): "33,000+" trades, "45" days, "since 2020", "US House". No logos here, no referral code anywhere.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, TickRing, IndexLine, W, rp, lerp, c01, count, rng, EIO, EZ, GOLD, POS, NEG, C } from "../motifs";
import { QMark } from "../story";

/** Back-out spring with overshoot (≈ 1.12 peak): 0 before `at`, settles to 1 within d. */
export const spr = (t: number, at: number, d = 0.55) => { const u = c01((t - at) / d); if (u <= 0) return 0; const s = 2.4; const v = u - 1; return 1 + (s + 1) * v * v * v + s * v * v; };
/** Wrap children: springs in (scale with overshoot + rise) around (x, y) at `at`; idle breathing (phase by x); optional exit at `out`. */
export const Pop: React.FC<{ x: number; y: number; t: number; at: number; out?: number; o?: number; children: React.ReactNode }> = ({ x, y, t, at, out, o = 1, children }) => {
  const s = spr(t, at); if (s <= 0) return null; const ex = out === undefined ? 0 : c01((t - out) / 0.35); if (ex >= 1) return null;
  const br = 1 + 0.018 * Math.sin(t * 2.2 + x * 0.013 + y * 0.007); const k = s * br * (1 - 0.3 * ex);
  return <g opacity={o * c01(s * 2) * (1 - ex)} transform={`translate(${x},${y + (1 - c01(s)) * 24 - ex * 30}) scale(${k}) translate(${-x},${-y})`}>{children}</g>;
};

/** Specs must be strictly increasing and start at 0. */
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };

/** US Capitol dome as thin arcs (geometry only): colonnade + drum + ribbed dome + lantern. Centre-bottom at (x, y), s = scale, e = draw 0..1. */
export const Dome: React.FC<{ x: number; y: number; s?: number; e?: number; t: number; c?: string; o?: number }> = ({ x, y, s = 1, e = 1, t, c = "#fff", o = 1 }) => {
  const k = (a: number, b: number) => c01((e - a) / (b - a));
  const ribs = Array.from({ length: 9 }, (_, i) => { const u = (i + 1) / 10; const xx = -150 + u * 300; const h = 150 * Math.sqrt(1 - ((xx) / 150) ** 2); return `M${xx},-200 Q${xx * 0.9},${-200 - h} 0,${-350}`; });
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {/* base + steps */}
    <Glow d="M-300,0 L300,0 M-280,-18 L280,-18" c={c} sw={2} e={k(0, 0.25)} />
    {/* colonnade */}
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={-240 + i * 40} x2={-240 + i * 40} y1={-18} y2={lerp(-18, -110, k(0.1 + i * 0.01, 0.4))} stroke={c} strokeOpacity={0.7} strokeWidth={1.6} />)}
    <Glow d="M-260,-110 L260,-110 M-200,-110 L-200,-150 L200,-150 L200,-110" c={c} sw={2} e={k(0.3, 0.5)} />
    {/* drum with columns */}
    <Glow d="M-160,-150 L-160,-200 L160,-200 L160,-150" c={c} sw={2} e={k(0.4, 0.6)} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-140 + i * 35} x2={-140 + i * 35} y1={-152} y2={lerp(-152, -198, k(0.5, 0.65))} stroke={c} strokeOpacity={0.55} strokeWidth={1.3} />)}
    {/* dome */}
    <Glow d="M-150,-200 A150,150 0 0 1 150,-200" c={c} sw={2.4} e={k(0.55, 0.8)} />
    {ribs.map((d, i) => <path key={i} d={d} fill="none" stroke={c} strokeOpacity={0.35 * k(0.7, 0.9)} strokeWidth={1.2} />)}
    {/* lantern + statue */}
    <Glow d="M-22,-350 L-22,-395 L22,-395 L22,-350 M-30,-395 A30,22 0 0 1 30,-395 M0,-417 L0,-445" c={c} sw={2} e={k(0.8, 1)} />
    <circle cx={0} cy={-449} r={4 + Math.sin(t * 3)} fill={GOLD} opacity={k(0.9, 1)} />
  </g>;
};

// ═════════ part2 · cong · k33 · late — Part 2: the people who write the rules (the dome) → every House trade since 2020 streams out of it →
//   "33,000+" lands on "thousand" and holds → the same 45-day clock sweeps to 45.
//   b = [part, rules, us, twenty(2020), over, thousand, trades, forty-five-day, delay]  (local s from {part2})
export const Congress12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPart, bRules, bUs, b2020, bOver, bThou, bTrades, b45, bDelay] = b;
  const mv = rp(t, bUs - 0.6, 0.9, EIO); const dx = lerp(960, 520, mv), dy = lerp(780, 760, mv), ds = lerp(1.15, 0.95, mv);
  const v = count(t, bOver - 0.1, bThou - bOver + 0.1, 33000); const cnt = rp(t, bOver - 0.2, 0.4);
  const ck = rp(t, b45 - 0.9, 1.1, EIO); const clk = rp(t, b45 - 1.1, 0.5); const up = rp(t, b45 - 1.1, 0.7, EIO);
  const R = rng(9); const flows = Array.from({ length: 26 }, () => ({ ph: R(), y: R(), c: R() > 0.5 ? POS : NEG }));
  const fl = rp(t, bUs - 0.2, 0.6);
  const cy = lerp(470, 330, up);
  return <Svg>
    <TickRing x={dx} y={dy - 250} r={330 * ds} t={t} n={120} major={10} c={W(0.25)} spin={2} e={rp(t, 0.1, 1.2, EIO)} />
    <Dome x={dx} y={dy} s={ds} e={rp(t, 0.1, 2.0, EIO)} t={t} />
    {/* trades streaming out of the House, into the counter */}
    {fl > 0 && flows.map((f, i) => { const u = (t * 0.45 + f.ph) % 1; const x0 = dx + 150, y0 = dy - 230, x1 = 1080, y1 = cy - 60 + (f.y - 0.5) * 220;
      const x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * -40; return <circle key={i} cx={x} cy={y} r={4} fill={f.c} opacity={fl * 0.8 * Math.sin(u * Math.PI)} />; })}
    <Pill x={960} y={120} s="Part 2" bg={C.peach} size={40} o={rp(t, bPart - 0.1) * (1 - 0.0 * mv)} />
    <Pill x={dx} y={dy + 70} s="rule writers" bg={GOLD} size={32} o={rp(t, bRules - 0.1) * (1 - rp(t, bUs - 0.3, 0.3))} />
    <Pop x={dx} y={dy + 70} t={t} at={bUs - 0.05}><Pill x={dx} y={dy + 70} s="US House" size={36} /></Pop>
    <Pop x={dx} y={dy + 140} t={t} at={b2020 - 0.05}><Pill x={dx} y={dy + 140} s="since 2020" bg={C.peach} size={32} /></Pop>
    {/* 33,000+ */}
    <Pop x={1420} y={cy} t={t} at={bOver - 0.2}><g opacity={cnt}>
      <Big x={1420} y={cy + 40} s={`${Math.round(v).toLocaleString("en-US")}${t >= bThou ? "+" : ""}`} size={150} c="#fff" />
      <Lb x={1420} y={cy + 110} s="trades" size={40} c={W(0.85)} o={rp(t, bTrades - 0.2)} />
    </g></Pop>
    {/* the same 45-day clock */}
    <Pop x={1420} y={700} t={t} at={b45 - 1.1}><g opacity={clk}>
      <TickRing x={1420} y={700} r={120} t={t} n={45} major={15} c={W(0.5)} spin={0} />
      <Glow d={`M1420,580 A120,120 0 ${ck > 0.5 ? 1 : 0} 1 ${1420 + Math.sin(ck * Math.PI * 2 - 1e-4) * 120},${700 - Math.cos(ck * Math.PI * 2 - 1e-4) * 120}`} c={C.peach} sw={3} e={ck > 0 ? 1 : 0} />
      <Big x={1420} y={724} s={`${Math.round(45 * ck)}`} size={76} c={C.peach} />
      <Lb x={1420} y={766} s="days" size={28} c={W(0.8)} />
      <Pop x={1150} y={700} t={t} at={bDelay - 0.2}><Pill x={1150} y={700} s="same delay" size={30} /></Pop>
      <line x1={1420} y1={cy + 130} x2={1420} y2={lerp(cy + 130, 578, ck)} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="3 7" />
    </g></Pop>
  </Svg>;
};

// ═════════ q · do they beat the market, or just the deadline? dome (left) · "?" · market line + deadline clock (right).  b = [beat/market, deadline]
export const Q12: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const dl = rp(t, b[1] - 0.2, 0.6, EIO);
  return <Svg>
    <Dome x={400} y={720} s={0.75} t={t} o={0.6} e={rp(t, 0, 0.9, EIO)} />
    <Pop x={400} y={790} t={t} at={0.3}><Pill x={400} y={790} s="US House" size={30} /></Pop>
    <IndexLine t={t} e={rp(t, b[0] - 0.4, 1.1, EIO)} x0={1220} x1={1700} y={470} rise={230} label="market" o={0.95} />
    <g opacity={dl}>
      <TickRing x={1460} y={720} r={92} t={t} n={45} major={15} c={W(0.5)} spin={0} />
      <circle cx={1460} cy={720} r={92} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${dl} 1`} transform="rotate(-90 1460 720)" />
      <Lb x={1460} y={734} s="45d" size={40} c={C.peach} />
      <Pop x={1460} y={860} t={t} at={b[1] - 0.2}><Pill x={1460} y={860} s="deadline" bg={C.peach} size={30} /></Pop>
    </g>
    <line x1={560} y1={420} x2={800} y2={420} stroke={W(0.3)} strokeDasharray="3 8" />
    <line x1={1120} y1={420} x2={1200} y2={420} stroke={W(0.3)} strokeDasharray="3 8" />
    <QMark t={t} fs={false} at={0.05} x={960} y={420} size={260} />
  </Svg>;
};
void EZ;
