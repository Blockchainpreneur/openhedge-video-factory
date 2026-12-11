// TN1B v2 · 04_secret (33.7 s) — "lose small, win huge". Scenes take ACT-local time T and word times B (resolved in acts/A04).
// Search (magnifier over the 23-turtle lattice, Dennis "genius" halo) → rule slot fills coral (lose) + 10-arc donut (most)
// → ten slots: nine coral stubs drop, "−1%" each, "−9%" hold → slot 10 runs (time arrow, weeks) → "+25%" bar hold
// → balance "9 × 1%" vs "+25%" (mint side wins) → NineOne crystallises ("lose small" / "win huge" chips).
// Also exports small helpers reused by figs/05, 09, 10 (circ, arc, wedge, OPill, Pop, Check, BigAt, Slots geometry).
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, PHYL } from "../../exits1/figs/01";
import { Amb, Hits, slamS, pk } from "../../tn1/figs/01";
import type { Hit } from "../../tn1/figs/01";
import { Portrait, Shell, NineOne } from "../story";

export type B = Record<string, number>;
export const circ = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 ${-2 * r},0`;
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => { const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
export const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => `M${cx},${cy} L${(cx + r * Math.cos(a0)).toFixed(1)},${(cy + r * Math.sin(a0)).toFixed(1)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${(cx + r * Math.cos(a1)).toFixed(1)},${(cy + r * Math.sin(a1)).toFixed(1)} Z`;
const D2R = Math.PI / 180;

/** Outline pill (coloured stroke + text) — labels ≥ 28 px. */
export const OPill: React.FC<{ x: number; y: number; s: string; c?: string; size?: number; o?: number }> = ({ x, y, s, c = "#fff", size = 32, o = 1 }) => {
  const w = s.length * size * 0.56 + size * 1.6, h = size * 1.7;
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="rgba(4,9,13,0.78)" stroke={c} strokeWidth={2.2} />
    <rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} rx={h / 2 + 6} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={2} />
    <text x={0} y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontSize={size} fontWeight={400}>{s}</text>
  </g>;
};
/** Spring pop-in (overshoot) of children at (x,y) from `at`. */
export const Pop: React.FC<{ T: number; at: number; x: number; y: number; o?: number; children: React.ReactNode }> = ({ T, at, x, y, o = 1, children }) =>
  T < at - 0.05 ? null : <g transform={`translate(${x},${y}) scale(${Math.max(0.001, slamS(T, at))})`} opacity={o * rp(T, at - 0.05, 0.2)}>{children}</g>;
/** Mint check ring (lands with a ring burst). */
export const Check: React.FC<{ T: number; at: number; x: number; y: number; r?: number; c?: string }> = ({ T, at, x, y, r = 28, c = POS }) => {
  const e = rp(T, at, 0.45, EZ); if (e <= 0) return null;
  return <g><Rings x={x} y={y} t={T} at={at} c={c} R={r * 3} n={2} />
    <g transform={`translate(${x},${y}) scale(${slamS(T, at)})`}><circle r={r} fill={c} /><path d={`M${-r * 0.45},${r * 0.02} L${-r * 0.1},${r * 0.36} L${r * 0.5},${-r * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${e} 1`} /></g></g>;
};
/** Big number that slams in at `at` (overshoot) and holds. */
export const BigAt: React.FC<{ T: number; at: number; x: number; y: number; s: string; size: number; c?: string; o?: number; dx?: number }> = ({ T, at, x, y, s, size, c = "#fff", o = 1, dx = 0 }) =>
  T < at - 0.02 ? null : <g transform={`translate(${x + dx},${y}) scale(${slamS(T, at)})`} opacity={o * rp(T, at - 0.02, 0.15)}><Big x={0} y={0} s={s} size={size} c={c} /></g>;
/** Thin down / up arrow glyph. */
export const Arrow: React.FC<{ x: number; y: number; len: number; c: string; up?: boolean; e?: number; sw?: number }> = ({ x, y, len, c, up = false, e = 1, sw = 3 }) => {
  const s = up ? -1 : 1; return <g opacity={c01(e * 2)}>{dr(`M${x},${y} L${x},${y + s * len}`, e, c, sw)}{e > 0.7 && <path d={`M${x - 14},${y + s * (len - 16)} L${x},${y + s * len} L${x + 14},${y + s * (len - 16)}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />}</g>;
};

// ───────────────────────── scene 1 · went / first / lose / most ─────────────────────────
const TURT = PHYL(23, 0.6, 50);
export const Search04: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const LX = 700, LY = 470; const mE = rp(T, 0.1, 0.6, EZ); const toSlot = rp(T, b.first, 0.9, EIO);
  const mx = lerp(LX + 230 * Math.sin(0.9 * T + 0.3), 760, toSlot), my = lerp(LY + 140 * Math.sin(1.35 * T), 470, toSlot); const mR = lerp(110, 250, toSlot);
  const magO = mE * (1 - rp(T, b.first + 0.7, 0.4));
  const latO = lerp(1, 0.22, rp(T, b.first, 0.6));
  const shrink = rp(T, b.first, 0.8, EIO); const px = lerp(1460, 1690, shrink), py = lerp(430, 200, shrink), ps = lerp(1, 0.46, shrink);
  const halo = rp(T, b.genius, 0.5, EZ) * (1 - shrink * 0.6);
  const slotE = rp(T, b.first + 0.2, 0.7, EZ); const lose = rp(T, b.lose, 0.5, EZ); const sh = shake(T, b.loseW, 16);
  const DX = 1340, DY = 520, DR = 150; const dE = rp(T, b.most, 0.6, EZ);
  const hits: Hit[] = [[b.answer, mx, my, W(0.8), 160], [b.first, 760, 470, "#fff", 260], [b.loseW, 760, 470, NEG, 300], [b.mostW, DX, DY, NEG, 220], [b.time, DX, DY, NEG, 260]];
  return <Svg>
    <Amb t={T} o={0.75} />
    {/* the turtle lattice: Shell + 23 dots that light up under the lens */}
    <g opacity={latO}>
      <Shell x={LX} y={LY} t={T} r={66} rings={4} col={POS} o={0.22} />
      {TURT.map(([dx, dy], i) => { const x = LX + dx, y = LY + dy; const near = c01(1 - Math.hypot(x - mx, y - my) / (mR + 20)) * magO; const e = rp(T, 0.05 + i * 0.03, 0.4, EZ);
        return <g key={i} opacity={e}><circle cx={x} cy={y} r={5 + 7 * near} fill={near > 0.05 ? POS : W(0.5)} />{near > 0.2 && <circle cx={x} cy={y} r={16 + 8 * near} fill="none" stroke={POS} strokeOpacity={0.5 * near} strokeWidth={1.5} />}</g>; })}
    </g>
    {/* magnifier */}
    {magO > 0 && <g opacity={magO} transform={`translate(${mx},${my}) scale(${0.7 + 0.3 * mE})`}>
      {[16, 8].map((g, i) => <circle key={i} r={mR + g} fill="none" stroke="#fff" strokeOpacity={0.06 + i * 0.05} strokeWidth={3} />)}
      <circle r={mR} fill="rgba(166,235,197,0.04)" stroke="#fff" strokeWidth={2.6} />
      <TickRing x={0} y={0} r={mR + 14} t={T} n={72} major={6} c={W(0.6)} o={0.7} spin={-20} />
      <line x1={mR * 0.72} y1={mR * 0.72} x2={mR * 0.72 + 90} y2={mR * 0.72 + 90} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    </g>}
    {/* Dennis: genius halo, then shrinks to a corner badge */}
    <g opacity={c01(halo * 1.4)}>
      {[0, 1, 2].map((k) => { const ph = ((T - b.genius) * 0.7 + k / 3) % 1; return <circle key={k} cx={px} cy={py} r={(240 + ph * 160) * ps} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} strokeWidth={2} />; })}
      <TickRing x={px} y={py} r={250 * ps} t={T} n={96} major={8} c={GOLD} o={0.7} spin={8} />
      <Rays x={px} y={py} t={T} at={b.genius} c={GOLD} n={20} r0={200} r1={180} />
    </g>
    <g transform={`translate(${px},${py}) scale(${ps})`}><Portrait who="dennisFace" t={T} at={b.honestly} x={0} y={0} w={320} h={400} name={T < b.first + 0.3 ? "Richard Dennis" : undefined} tint={halo > 0.05 ? GOLD : C.peach} /></g>
    {/* rule slot (first) → fills coral (lose) */}
    {slotE > 0 && <g transform={`translate(${760 + sh},470) scale(${0.85 + 0.15 * slotE})`} opacity={slotE}>
      <rect x={-260} y={-150} width={520} height={300} rx={26} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" opacity={1 - lose} />
      {lose > 0 && <g opacity={lose}>{[18, 9].map((g, i) => <rect key={i} x={-260 - g} y={-150 - g} width={520 + 2 * g} height={300 + 2 * g} rx={26 + g} fill="none" stroke={NEG} strokeOpacity={0.08 + i * 0.08} strokeWidth={2} />)}
        <rect x={-260} y={-150} width={520} height={300} rx={26} fill="none" stroke={NEG} strokeWidth={2.6} /></g>}
      {/* empty rule line (dashed) → a coral falling path */}
      <line x1={-180} x2={180} y1={0} y2={0} stroke={W(0.35)} strokeWidth={3} strokeDasharray="4 10" opacity={1 - lose} />
      <circle cx={-200} cy={-110} r={22} fill="none" stroke={W(0.6)} strokeWidth={2} /><circle cx={-200} cy={-110} r={6} fill={lose > 0 ? NEG : W(0.6)} />
      {lose > 0 && <Glow d="M-190,-60 L-120,-40 L-80,-70 L-10,10 L40,-10 L110,70 L190,90" c={NEG} sw={3} e={rp(T, b.lose, 1.0, EZ)} />}
      {lose > 0 && <Arrow x={200} y={-40} len={110} c={NEG} e={rp(T, b.loseW - 0.3, 0.5)} />}
    </g>}
    {/* "most of the time": 10-arc donut, nine go coral */}
    {dE > 0 && <g opacity={dE}>
      <TickRing x={DX} y={DY} r={DR + 46} t={T} n={100} major={10} c={W(0.35)} o={0.6} spin={6} e={dE} />
      {Array.from({ length: 10 }, (_, k) => { const a0 = (-90 + k * 36 + 2) * D2R, a1 = (-90 + (k + 1) * 36 - 2) * D2R; const on = k < 9 ? rp(T, b.mostW + k * 0.07, 0.25) : 0; const flick = k === 3 ? pk(T, b.sometimes, 0.5) : 0;
        return <g key={k}>{dr(arc(DX, DY, DR, a0, a1), rp(T, b.most + k * 0.05, 0.3), W(0.28), 20, { strokeLinecap: "butt" })}
          {(on > 0 || flick > 0) && <path d={arc(DX, DY, DR, a0, a1)} fill="none" stroke={NEG} strokeWidth={20} opacity={Math.max(on, flick)} />}
          {k === 9 && <path d={arc(DX, DY, DR, a0, a1)} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="5 6" opacity={rp(T, b.time, 0.4)} />}</g>; })}
      <circle cx={DX} cy={DY} r={DR - 40} fill="none" stroke={NEG} strokeOpacity={0.25 + 0.2 * Math.sin(T * 5)} strokeWidth={1.5} opacity={rp(T, b.mostW, 0.5)} />
      <Arrow x={DX} y={DY - 50} len={100} c={NEG} e={rp(T, b.mostW + 0.2, 0.5)} />
    </g>}
    <Hits t={T} list={hits} />
  </Svg>;
};

// ───────────────────────── scene 2 · ten slots → −9% → slot 10 runs → +25% ─────────────────────────
const BY = 600; export const slotX = (i: number) => 384 + 128 * i;
export const Slots04: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const run = rp(T, b.run, 0.9, EIO); const X = (i: number) => i < 9 ? lerp(slotX(i), 170 + 46 * i, run) : lerp(slotX(9), 640, run); const SW = lerp(64, 30, run);
  const land = (k: number) => b.nineW + k * 0.17; const labO = 1 - run;
  const callE = rp(T, b.oneW, 0.4, EZ) * (1 - rp(T, b.down, 0.4));
  const tenE = rp(T, b.ten, 0.5, EZ); const badge = rp(T, b.ten, 0.7, EIO);
  const nx = lerp(960, 250, badge), ny = lerp(330, 175, badge), ns = lerp(1, 0.42, badge);
  const lineE = rp(T, b.run + 0.3, 2.3, EZ); const pts: [number, number][] = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [640 + u * 1010, BY - 70 * u - 14 * Math.sin(u * 14) * u]; });
  const runD = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const head = pts[Math.min(60, Math.floor(lineE * 60))];
  const bar = rp(T, b.win, 0.45, EZ); const BX = 1690, BH = 360;
  const hits: Hit[] = [...Array.from({ length: 9 }, (_, k) => [land(k), slotX(k), BY + 22, NEG, 70] as Hit), [b.ten2, slotX(9), BY - 100, POS, 200], [b.weeks, 1650, 690, W(0.7), 140], [b.w25, BX, BY - 90, POS, 280]];
  return <Svg>
    <Amb t={T} o={0.7} />
    {dr(`M200,${BY} L1720,${BY}`, rp(T, b.nine, 0.7, EZ), W(0.4), 1.6)}
    {/* slot outlines */}
    {Array.from({ length: 10 }, (_, i) => { const e = rp(T, b.ten1 + i * 0.05, 0.35, EZ); const hl = i === 9 ? tenE : 0; const x = X(i);
      return <g key={i} opacity={e * (i < 9 ? lerp(1, 0.5, run) : 1)}>
        <rect x={x - SW / 2 - 6} y={BY - 170 * e} width={SW + 12} height={170 * e + 70} rx={10} fill="none" stroke={hl > 0 ? POS : W(0.34)} strokeWidth={hl > 0 ? 2.6 : 1.4} strokeDasharray={hl > 0 ? undefined : "4 6"} />
        {hl > 0 && [14, 7].map((g, j) => <rect key={j} x={x - SW / 2 - 6 - g} y={BY - 170 - g} width={SW + 12 + 2 * g} height={240 + 2 * g} rx={10 + g} fill="none" stroke={POS} strokeOpacity={(0.07 + j * 0.07) * (0.7 + 0.3 * Math.sin(T * 5))} strokeWidth={2} />)}
      </g>; })}
    {tenE > 0 && <g transform={`translate(${X(9)},${BY - 200 - 10 * Math.sin(T * 4)})`} opacity={tenE * (1 - rp(T, b.run, 0.4))}><Arrow x={0} y={-90} len={70} c={POS} e={tenE} /></g>}
    {/* nine coral stubs drop in on rhythm */}
    {Array.from({ length: 9 }, (_, k) => { const L = land(k); if (T < L - 0.25) return null; const f = rp(T, L - 0.25, 0.25, EIO); const x = X(k);
      return <g key={k}>
        <rect x={x - SW / 2} y={BY + (1 - f) * -280} width={SW} height={44} rx={4} fill={NEG} opacity={0.92} />
        {/* −1% labels (one1), then they fly into the −9% counter (down) */}
        {(() => { const le = rp(T, b.one1 + 0.08 * k, 0.3, EZ); const fl = rp(T, b.down + 0.05 * k, 0.5, EIO); if (le <= 0 || fl >= 1) return null;
          return <g opacity={le * (1 - fl) * labO} transform={`translate(${lerp(x, 960, fl)},${lerp(BY + 100, 300, fl)}) scale(${lerp(1, 0.6, fl)})`}><Lb x={0} y={0} s="−1%" size={30} c={W(0.85)} /></g>; })()}
      </g>; })}
    {/* one shown big: callout on stub 1 */}
    {callE > 0 && <g opacity={callE}>
      <circle cx={slotX(0)} cy={BY + 22} r={52} fill="none" stroke={NEG} strokeWidth={2.4} />
      {dr(`M${slotX(0) + 36},${BY - 16} L${560},${370}`, callE, NEG, 2)}
      <BigAt T={T} at={b.oneW} x={640} y={340} s="−1%" size={120} c={NEG} />
    </g>}
    {/* nine-stub brace (down) */}
    {(() => { const e = rp(T, b.down, 0.6, EZ) * (1 - rp(T, b.ten, 0.4)); return e > 0 ? dr(`M352,740 Q352,758 372,758 L876,758 Q896,758 896,778 Q896,758 916,758 L1420,758 Q1440,758 1440,740`, e, NEG, 2.2) : null; })()}
    {/* −9% hero → corner badge at "ten" */}
    {T >= b.nine2 - 0.05 && <g transform={`translate(${nx + shake(T, b.idiot, 18)},${ny}) scale(${ns})`}>
      <BigAt T={T} at={b.nine2} x={0} y={0} s="−9%" size={210} c={NEG} />
      <circle cx={0} cy={-70} r={175 + 8 * Math.sin(T * 3)} fill="none" stroke={NEG} strokeOpacity={0.22 * (1 - badge)} strokeWidth={2} />
    </g>}
    {/* slot 10 runs: time arrow with week ticks + mint run line */}
    {run > 0 && <g>
      {dr(`M640,690 L1720,690`, rp(T, b.run + 0.2, 1.4, EZ), W(0.55), 2)}
      {rp(T, b.run + 1.3, 0.3) > 0 && <path d="M1704,680 L1722,690 L1704,700" fill="none" stroke={W(0.55)} strokeWidth={2} opacity={rp(T, b.run + 1.3, 0.3)} />}
      {Array.from({ length: 8 }, (_, k) => { const e = rp(T, b.weeks + k * 0.07, 0.25, EZ); const x = 700 + k * 130; return <line key={k} x1={x} x2={x} y1={690 - 14 * e} y2={690 + 14 * e} stroke={W(0.65)} strokeWidth={2} />; })}
      <Glow d={runD} c={POS} sw={3} e={lineE} />
      {lineE > 0 && lineE < 1 && <g><circle cx={head[0]} cy={head[1]} r={9} fill={POS} /><circle cx={head[0]} cy={head[1]} r={20 + 6 * Math.sin(T * 10)} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} /></g>}
    </g>}
    {/* +25% bar */}
    {bar > 0 && <g>
      {[16, 8].map((g, j) => <rect key={j} x={BX - 32 - g} y={BY - BH * bar - g} width={64 + 2 * g} height={BH * bar + 2 * g} rx={6 + g} fill="none" stroke={POS} strokeOpacity={0.08 + j * 0.08} strokeWidth={2} />)}
      <rect x={BX - 32} y={BY - BH * bar} width={64} height={BH * bar} rx={6} fill={POS} />
      <BigAt T={T} at={b.w25} x={BX - 40} y={BY - BH - 40} s="+25%" size={130} c={POS} />
      <Rays x={BX} y={BY - 90} t={T} at={b.w25} c={POS} n={16} r0={60} r1={160} />
    </g>}
    <Hits t={T} list={hits} />
  </Svg>;
};

// ───────────────────────── scene 3 · net: balance "9 × 1%" vs "+25%" ─────────────────────────
export const Balance04: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const P = [960, 300] as const; const L = 460; const e0 = rp(T, b.net, 0.6, EZ);
  const th = lerp(0, -5, rp(T, b.net + 0.4, 0.7, EZ)) + 15 * rp(T, b.oneWin, 1.0, (x: number) => 1 - Math.pow(1 - x, 3) * Math.cos(x * 7));
  const s = Math.sin(th * D2R), c = Math.cos(th * D2R);
  const end = (k: number) => [P[0] + k * L * c, P[1] + k * L * s] as const; const [lx, ly] = end(-1), [rx, ry] = end(1); const H = 150;
  const pan = (x: number, y: number, col: string) => <g><line x1={x} y1={y} x2={x - 110} y2={y + H} stroke={W(0.5)} strokeWidth={1.4} /><line x1={x} y1={y} x2={x + 110} y2={y + H} stroke={W(0.5)} strokeWidth={1.4} />
    <path d={`M${x - 130},${y + H} Q${x},${y + H + 60} ${x + 130},${y + H}`} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={2.6} /><circle cx={x} cy={y} r={7} fill="#fff" /></g>;
  const ahead = rp(T, b.ahead, 0.5, EZ);
  return <Svg>
    <Amb t={T} o={0.7} />
    <g opacity={e0}>
      <TickRing x={P[0]} y={P[1]} r={70} t={T} n={48} major={6} c={W(0.5)} o={0.8} spin={12} />
      <path d={`M${P[0]},${P[1]} L${P[0] - 90},${720} L${P[0] + 90},${720} Z`} fill="none" stroke={W(0.45)} strokeWidth={2} />
      <line x1={P[0] - 220} x2={P[0] + 220} y1={720} y2={720} stroke={W(0.45)} strokeWidth={2} />
      <Glow d={`M${lx.toFixed(1)},${ly.toFixed(1)} L${rx.toFixed(1)},${ry.toFixed(1)}`} c="#fff" sw={3} e={rp(T, b.net, 0.6, EZ)} />
      <circle cx={P[0]} cy={P[1]} r={12} fill="#fff" />
      {pan(lx, ly, NEG)}{pan(rx, ry, POS)}
      {/* nine coral stubs on the left pan */}
      {Array.from({ length: 9 }, (_, k) => { const f = rp(T, b.net + 0.06 * k, 0.3, EIO); return <rect key={k} x={lx - 100 + k * 23} y={ly + H - 34 - (1 - f) * 200} width={14} height={30} rx={3} fill={NEG} opacity={f} />; })}
      {/* mint winner on the right pan */}
      {(() => { const f = rp(T, b.oneWin - 0.3, 0.3, EIO); return <rect x={rx - 22} y={ry + H - 170 - (1 - f) * 300} width={44} height={166} rx={5} fill={POS} opacity={f} />; })()}
    </g>
    <BigAt T={T} at={b.net + 0.35} x={lx} y={ly + H + 130} s="9 × 1%" size={72} c={NEG} />
    <BigAt T={T} at={b.oneWin} x={rx} y={ry + H + 130} s="+25%" size={72} c={POS} />
    {ahead > 0 && <g><Check T={T} at={b.ahead} x={rx + 170} y={ry + 40} r={30} /><Arrow x={rx + 170} y={ry - 20} len={120} c={POS} up e={ahead} />
      {[0, 1].map((k) => { const ph = ((T - b.ahead) * 0.8 + k / 2) % 1; return <circle key={k} cx={rx} cy={ry + H - 80} r={80 + ph * 120} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph) * ahead} strokeWidth={2} />; })}</g>}
    <Hits t={T} list={[[b.oneWin, rx, ry + H - 80, POS, 220], [b.ahead, rx, ry + H - 80, POS, 300]]} />
  </Svg>;
};

// ───────────────────────── scene 4 · rule: NineOne crystallises (lose small / win huge) ─────────────────────────
export const Rule04: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const bloom = rp(T, b.secret, 0.6, EZ); const WX = 510 + 9 * 90 + 22;
  return <Svg>
    <Amb t={T} o={0.6} />
    <Shell x={960} y={470} t={T} r={74} rings={5} col={POS} o={0.08 + 0.2 * bloom + 0.05 * rp(T, b.rule, 0.6)} />
    <TickRing x={960} y={470} r={lerp(380, 440, bloom)} t={T} n={140} major={14} c={W(0.35)} o={0.6} spin={-5} e={rp(T, b.rule, 1.0, EZ)} />
    <NineOne x={510} y={640} t={T} t0={b.rule} step={0.08} win={b.winW} coral w={900} labels />
    <Pop T={T} at={b.loseR} x={870} y={800}><OPill x={0} y={0} s="lose small" c={NEG} size={34} /></Pop>
    <Pop T={T} at={b.huge} x={WX} y={196}><OPill x={0} y={0} s="win huge" c={POS} size={34} /></Pop>
    {bloom > 0 && <g opacity={bloom}>{[0, 1, 2].map((k) => { const ph = ((T - b.secret) * 0.7 + k / 3) % 1; return <circle key={k} cx={960} cy={470} r={300 + ph * 260} fill="none" stroke={POS} strokeOpacity={0.3 * (1 - ph)} strokeWidth={2} />; })}</g>}
    <Hits t={T} list={[[b.loseR, 870, 680, NEG, 260], [b.winW, WX, 600, POS, 260], [b.huge, WX, 520, POS, 300], [b.secret, 960, 470, "#fff", 420]]} rays />
  </Svg>;
};
