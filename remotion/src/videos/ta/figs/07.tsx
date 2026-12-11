// TA v1 · 07_golden — held from golden cross to cross-back (~5 months) → +2.5%; "Except": 94% from two years (2020, 2025),
// 2021 / 2024 worse; overlapping trades → not significant; it's momentum (Jegadeesh & Titman 1993) wearing a famous name; comes and goes.
// Per-year golden-cross values are approximate in the source: years are labels only, no per-year numbers or shares.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { LILAC } from "../../gpt2/hooks";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, CrossRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { TierStack, QMark } from "../story";
import { SRC } from "../data";
import { pct, shake, PHYL, SlamNum, Paper } from "./04";

// ── sep / five / beat / fin / exc · the hold from golden cross to cross-back; +2.5%; "Finally" check; "Except" scratch ──
const HX = (u: number) => 220 + u * 1480;
const SLOW = (u: number) => 540 - u * 60;
const FAST = (u: number) => SLOW(u) + (u < 0.2 ? 60 * Math.sin((Math.PI * u) / 0.2) : u < 0.8 ? -170 * Math.sin((Math.PI * (u - 0.2)) / 0.6) : 60 * Math.sin((Math.PI * (u - 0.8)) / 0.2));
const US = Array.from({ length: 121 }, (_, i) => i / 120);
export const Held: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bHeld, bGold, bCrossed, bFive, bBeat, bTwo, bFin, bExc] = b; const e = rp(t, 0, bCrossed + 0.4, EIO); const arc = rp(t, bHeld, bCrossed + 0.7 - bHeld, EIO);
  const x1 = HX(0.2), x2 = HX(0.8), y1 = SLOW(0.2), y2 = SLOW(0.8); const dx = shake(t, bExc, 18); const beat = rp(t, bBeat, 0.6); const fin = rp(t, bFin, 0.4); const exc = rp(t, bExc, 0.3);
  const region = `M${x1},${y1} ` + US.filter((u) => u >= 0.2 && u <= 0.8).map((u) => `L${HX(u).toFixed(1)},${FAST(u).toFixed(1)}`).join(" ") + ` L${x2},${y2} ` + US.filter((u) => u >= 0.2 && u <= 0.8).reverse().map((u) => `L${HX(u).toFixed(1)},${SLOW(u).toFixed(1)}`).join(" ") + " Z";
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      {beat > 0 && <path d={region} fill={POS} fillOpacity={0.08 * beat} stroke="none" />}
      <Glow d={path(US.map((u) => [HX(u), SLOW(u)] as const))} c={LILAC} sw={2.2} e={e} />
      <Glow d={path(US.map((u) => [HX(u), FAST(u)] as const))} c={GOLD} sw={2.2} e={e} />
      <Lb x={HX(0) - 10} y={SLOW(0) + 50} s="200-day" size={28} c={LILAC} a="start" o={rp(t, 0.2, 0.4)} />
      <Lb x={HX(0.36)} y={FAST(0.5) - 24} s="50-day" size={28} c={GOLD} a="end" o={rp(t, 0.6, 0.4)} />
      {arc > 0 && dr(`M${x1},${y1} Q${(x1 + x2) / 2},${y1 - 560} ${x2},${y2}`, arc, W(0.7), 2, { strokeDasharray: "5 8" })}
      <g opacity={rp(t, bGold, 0.3)}><circle cx={x1} cy={y1} r={13} fill={POS} /><circle cx={x1} cy={y1} r={30} fill="none" stroke={POS} strokeWidth={2} strokeOpacity={0.5} /></g>
      <g opacity={rp(t, bCrossed, 0.3)}><circle cx={x2} cy={y2} r={13} fill={NEG} /><circle cx={x2} cy={y2} r={30} fill="none" stroke={NEG} strokeWidth={2} strokeOpacity={0.5} /></g>
      <Rings x={x1} y={y1} t={t} at={bGold} c={POS} R={170} n={3} />
      <Rings x={x2} y={y2} t={t} at={bCrossed} c={NEG} R={170} n={3} />
      <Pill x={(x1 + x2) / 2} y={238} s="~5 months" o={rp(t, bFive, 0.4)} size={34} />
      <Rings x={960} y={640} t={t} at={bBeat} c={POS} R={420} n={3} />
      <SlamNum t={t} at={bTwo} x={960} y={790} s={pct(SRC.goldenHeld.v)} c={POS} size={150} />
      {fin > 0 && <g transform={`translate(1240,740) scale(${fin})`}><circle r={36} fill={exc > 0 ? W(0.35) : POS} /><path d="M-15,1 L-4,12 L16,-10" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {exc > 0 && <Big x={1190} y={700} s="*" size={140} c={NEG} o={exc} />}
    </g>
  </Svg>;
};

// ── n94 / y20 / y25 / worse · 100-dot ring: 94 light up, collapse into ONE cluster (2020 + 2025 point into it); 2021 / 2024 coral ──
const RING = Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return [Math.cos(a) * 300, Math.sin(a) * 300] as const; });
const CL = PHYL(94, 46, 13.5);
const REST = [12, 31, 47, 63, 79, 95]; // 6 that stay on the ring (illustrative positions)
const ORDER = (() => { const o: number[] = []; for (let i = 0; i < 100; i++) if (!REST.includes(i)) o.push(i); return o; })();
export const Ring94: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bPct, bTwoY, b20, b25, bWorse, b24, bW] = b; const cx = 960, cy = 420; const n = Math.round(count(t, 0, bPct, SRC.goldenHeld.fromTwoYearsPct)); const m = rp(t, bTwoY, 1.0, EIO);
  const y20 = rp(t, b20, 0.4), y25 = rp(t, b25, 0.4), wr = rp(t, bWorse, 0.4), ww = rp(t, bW, 0.3);
  const yr = (x: number, y: number, s: string, c: string, k: number, bg?: string) => k > 0 ? <g opacity={k}>{dr(`M${x + (x < cx ? 90 : -90)},${y} L${x < cx ? cx - 190 : cx + 190},${y < 500 ? cy : cy + 240}`, k, c, 1.8, { strokeDasharray: "4 7" })}<Pill x={x} y={y} s={s} bg={bg} size={38} /></g> : null;
  return <Svg>
    <g transform={`translate(${cx},${cy})`}>
      <circle r={300} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
      {ORDER.map((ri, k) => { const lit = k < n; const [rx, ry] = RING[ri]; const [qx, qy] = CL[k]; return <circle key={ri} cx={lerp(rx, qx, m)} cy={lerp(ry, qy, m)} r={6} fill={lit ? GOLD : W(0.35)} opacity={0.9} />; })}
      {REST.map((ri) => <circle key={ri} cx={RING[ri][0]} cy={RING[ri][1]} r={6} fill={wr > 0 ? NEG : W(0.35)} opacity={0.9} />)}
      <Big x={0} y={28} s={`${n}%`} size={80} c="#fff" />
    </g>
    {yr(470, 420, "2020", POS, y20, POS)}
    {yr(1450, 420, "2025", POS, y25, POS)}
    {yr(470, 720, "2021", NEG, wr, NEG)}
    {yr(1450, 720, "2024", NEG, rp(t, b24, 0.4), NEG)}
    <Rings x={cx} y={cy} t={t} at={bTwoY + 0.8} c={GOLD} R={260} n={2} />
    {ww > 0 && <g opacity={ww}><Big x={470} y={810} s="↓" size={70} c={NEG} /><Big x={1450} y={810} s="↓" size={70} c={NEG} /></g>}
  </Svg>;
};

// ── overlap · 5-month trades as overlapping arcs; overlaps glow; they collapse into a few independent arcs ─────────
const ARCS = (() => { const R = rng(19); return Array.from({ length: 34 }, (_, i) => ({ s: 200 + i * 36 + R() * 20, h: 110 + R() * 170 })); })();
export const Overlap: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bTrades, bOver, bMonths] = b; const ov = rp(t, bOver, 0.5); const mo = rp(t, bMonths, 0.5, EIO); const Y = 680, Wd = 300;
  return <Svg>
    <line x1={180} x2={1740} y1={Y} y2={Y} stroke={W(0.5)} strokeWidth={1.5} />
    {ARCS.map((a, i) => { const e = rp(t, bTrades - 0.8 + i * 0.04, 0.5); return <g key={i} opacity={1 - 0.75 * mo}>{dr(`M${a.s},${Y} Q${a.s + Wd / 2},${Y - a.h * 2} ${a.s + Wd},${Y}`, e, ov > 0 ? GOLD : W(0.7), 1.6, { strokeOpacity: 0.55 + 0.3 * ov })}</g>; })}
    {mo > 0 && [0, 1, 2, 3, 4].map((k) => { const s = 200 + k * 310; return <g key={k}>{dr(`M${s},${Y} Q${s + 150},${Y - 520} ${s + Wd},${Y}`, mo, POS, 3)}</g>; })}
    <Lb x={1740} y={Y + 50} s="trades" size={30} a="end" o={rp(t, bTrades, 0.4)} />
  </Svg>;
};

// ── ns · error-bar whisker around +2.5% widens to cross the random line → "not significant" ───────────────────────
export const NotSig: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const [bNot, bSig] = b; const x = 760, y0 = 480, K = 64; const y = y0 - SRC.goldenHeld.v * K; const wd = lerp(50, 230, rp(t, bSig - 0.3, 0.8, EIO)); const cross = rp(t, bSig + 0.4, 0.3);
  return <Svg>
    <line x1={260} x2={1660} y1={y0} y2={y0} stroke={POS} strokeWidth={2} strokeDasharray="7 8" /><Lb x={260} y={y0 + 40} s="random" c={POS} size={30} a="start" />
    <Glow d={`M${x},${y - wd} L${x},${y + wd}`} c={GOLD} sw={2.4} />
    <line x1={x - 30} x2={x + 30} y1={y - wd} y2={y - wd} stroke={GOLD} strokeWidth={2.4} /><line x1={x - 30} x2={x + 30} y1={y + wd} y2={y + wd} stroke={GOLD} strokeWidth={2.4} />
    <circle cx={x} cy={y} r={14} fill={POS} />
    <Big x={x - 60} y={y + 30} s={pct(SRC.goldenHeld.v)} size={90} c={POS} a="end" />
    {cross > 0 && <Rings x={x} y={y0} t={t} at={bSig + 0.4} c={NEG} R={160} n={3} />}
    <Pill x={1290} y={y0 - 120} s="not significant" o={rp(t, bNot, 0.4)} size={36} />
  </Svg>;
};

// ── mom · momentum fan (winners keep winning, losers keep losing) + the 1993 paper (Jegadeesh & Titman) ────────────
const FAN = Array.from({ length: 13 }, (_, i) => (i - 6) / 6);
export const MomFan = (p: { t: number; x: number; y: number; s?: number; e: number; o?: number }) => { const s = p.s ?? 1;
  return <g transform={`translate(${p.x},${p.y}) scale(${s})`} opacity={p.o ?? 1}>
    {FAN.map((k, i) => { const c = k > 0 ? POS : k < 0 ? NEG : W(0.5); const ax = 300, ay = -k * 150, bx = 560, by = -k * 260;
      return <g key={i}>{dr(`M0,0 L${ax},${ay}`, c01(p.e * 2 - i * 0.03), W(0.55), 1.6)}{dr(`M${ax},${ay} L${bx},${by}`, c01(p.e * 2 - 1 - i * 0.03), c, 2.4)}</g>; })}
    <line x1={300} x2={300} y1={-200} y2={200} stroke={W(0.25)} strokeDasharray="3 7" />
  </g>; };
export const Momentum: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bMom, bJ, bT, b93] = b; const e = rp(t, 0, 1.6, EIO);
  return <Svg>
    <MomFan t={t} x={240} y={470} e={e} />
    <Pill x={520} y={170} s="momentum" o={rp(t, bMom, 0.4)} size={38} />
    <Paper t={t} x={1390} y={390} w={300} h={360} at={bJ - 0.3} c={GOLD} />
    <Lb x={1390} y={640} s="Jegadeesh" size={38} c="#fff" o={rp(t, bJ, 0.4)} />
    <Lb x={1390} y={692} s="& Titman" size={38} c="#fff" o={rp(t, bT, 0.4)} />
    <SlamNum t={t} at={b93} x={1390} y={830} s="1993" c={GOLD} size={110} />
  </Svg>;
};

// ── name · the costume: the momentum fan inside a golden-cross ring, "golden cross" pill on "famous" ───────────────
export const Costume: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Svg>
  <CrossRing x={960} y={450} r={300} t={t} golden hit={b[0]} />
  <MomFan t={t} x={960 - 170} y={450} s={0.6} e={1} o={0.55} />
  <Pill x={960} y={830} s="momentum" o={0.9} size={34} />
  <Pill x={960} y={95} s="golden cross" bg={GOLD} o={rp(t, b[0], 0.4)} size={36} />
</Svg>;

// ── comes · comes and goes: a sine, mint above / coral below the random line, a dot riding it ──────────────────────
export const Sine: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const Y = 470, A = 180; const pts = Array.from({ length: 181 }, (_, i) => { const u = i / 180; return [200 + u * 1520, Y - Math.sin(u * Math.PI * 6) * A] as const; });
  const e = rp(t, 0, b[0] + 0.9, EIO); const k = Math.min(180, Math.round(180 * e));
  return <Svg>
    <defs><clipPath id="sn-up"><rect x={0} y={0} width={1920} height={Y} /></clipPath><clipPath id="sn-dn"><rect x={0} y={Y} width={1920} height={600} /></clipPath></defs>
    <line x1={200} x2={1720} y1={Y} y2={Y} stroke={W(0.35)} strokeDasharray="4 8" />
    <g clipPath="url(#sn-up)"><Glow d={path(pts)} c={POS} sw={2.6} e={e} /></g>
    <g clipPath="url(#sn-dn)"><Glow d={path(pts)} c={NEG} sw={2.6} e={e} /></g>
    <circle cx={pts[k][0]} cy={pts[k][1]} r={12} fill={GOLD} />
  </Svg>;
};

// ── btier / look · TierStack step 3 (B lit), dims on "look" → big "?" ──────────────────────────────────────────
export const BTease: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <>
  <TierStack t={t} step={3} o={1 - 0.75 * rp(t, b[0], 0.5)} />
  <QMark t={t} at={b[0]} x={960} y={470} size={340} color={C.peach} />
</>;
