// TN1B · 01_cold (17.0 s) — the MOST hectic minute: Dennis's real photo + name inside the first second → giant "22" → GIANT "$1,600" + coin stacks
// → the same node counts to "$350,000,000" (THE LEGEND SAYS) while money geometry multiplies → "Yes." flash/pulses → re-hit bigger → 9-segment ring "9 years".
// No coral. Also exports the money geometry (Coin, Stack, CoinOrbit, MoneyField) and Num (centred number) reused by figs/02 and figs/03.
import React from "react";
import { Rays } from "../../orb2/figs/01";
import { fmtN } from "../../exits1/figs/01";
import { Amb, Hits, Hit, slamS, pk, mv } from "../../tn1/figs/01";
import { Portrait, Tag } from "../story";
import { SRC } from "../data";
import { Svg, Lb, Pill, TickRing, dr, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, display } from "../../bots/motifs";

export type Beats = Record<string, number>;

/** A number whose VISUAL centre is (x,y) (cap-height centred). s = scale on top of `size`. */
export const Num: React.FC<{ x: number; y: number; s?: number; size: number; str: string; c?: string; o?: number; w?: number }> = ({ x, y, s = 1, size, str, c = "#fff", o = 1, w = 300 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <text x={0} y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={w} fontSize={size} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{str}</text>
  </g>;

/** A coin seen edge-on: thin ellipse with a dark body (so stacks occlude) and a faint halo. */
export const Coin: React.FC<{ x: number; y: number; rx?: number; ry?: number; c?: string; o?: number }> = ({ x, y, rx = 54, ry = 13, c = GOLD, o = 1 }) => <g opacity={o}>
  <ellipse cx={x} cy={y} rx={rx + 5} ry={ry + 4} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={4} />
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2} />
</g>;

/** Stack of n coins standing on y (bottom). e 0..1 = how many have dropped in (each falls 30 px and fades in). */
export const Stack: React.FC<{ x: number; y: number; n: number; e: number; c?: string; rx?: number; gap?: number; o?: number }> = ({ x, y, n, e, c = GOLD, rx = 54, gap = 11, o = 1 }) => <g opacity={o}>
  {Array.from({ length: n }, (_, i) => { const a = c01(e * n - i); if (a <= 0) return null; return <Coin key={i} x={x} y={y - i * gap - (1 - a) * 30} rx={rx} ry={rx * 0.24} c={c} o={a} />; })}
</g>;

/** n small coins orbiting on an ellipse (rx, ry) around (cx,cy); `shown` 0..1 = fraction present. Depth = opacity. */
export const CoinOrbit: React.FC<{ cx: number; cy: number; rx: number; ry: number; n: number; shown: number; t: number; c?: string; sp?: number; o?: number; hw?: number; hh?: number }> = ({ cx, cy, rx, ry, n, shown, t, c = GOLD, sp = 0.35, o = 1, hw = 0, hh = 0 }) => {
  const k = Math.round(n * c01(shown));
  return <g opacity={o}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={1.4} strokeDasharray="2 9" />
    {Array.from({ length: k }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * sp; const d = 0.55 + 0.45 * Math.sin(a); if (Math.abs(Math.cos(a) * rx) < hw + 30 && Math.abs(Math.sin(a) * ry) < hh + 12) return null; return <Coin key={i} x={cx + Math.cos(a) * rx} y={cy + Math.sin(a) * ry} rx={22 * (0.8 + 0.3 * d)} ry={6 * (0.8 + 0.3 * d)} c={c} o={0.35 + 0.6 * d} />; })}
  </g>;
};

/** Phyllotaxis of money dots around (cx,cy), radius r; `shown` 0..1. Dots inside the hole box (|dx|<hw && |dy|<hh) or below yMax are skipped (never over a key number). */
export const MoneyField: React.FC<{ cx: number; cy: number; r: number; n: number; shown: number; t: number; hw: number; hh: number; c?: string; yMax?: number; o?: number }> = ({ cx, cy, r, n, shown, t, hw, hh, c = GOLD, yMax = 880, o = 1 }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const k = Math.round(n * c01(shown));
  return <g opacity={o}>{Array.from({ length: k }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * ga + t * 0.08; const dx = Math.cos(a) * rr, dy = Math.sin(a) * rr;
    if (Math.abs(dx) < hw && Math.abs(dy) < hh) return null; if (cy + dy > yMax || cy + dy < 90) return null;
    return <circle key={i} cx={cx + dx} cy={cy + dy} r={1.8 + 1.6 * (1 - rr / r)} fill={c} opacity={0.22 + 0.25 * (0.5 + 0.5 * Math.sin(t * 3 + i))} />; })}</g>;
};

/** Clip that keeps everything EXCEPT the given boxes [cx, cy, halfW, halfH] (so ring bursts never cross a key number). Put inside <defs>. */
export const HoleClip: React.FC<{ id: string; boxes: [number, number, number, number][] }> = ({ id, boxes }) =>
  <clipPath id={id}><path clipRule="evenodd" d={`M-400,-400 H2320 V1480 H-400 Z ${boxes.map(([x, y, w, h]) => `M${(x - w).toFixed(1)},${(y - h).toFixed(1)} H${(x + w).toFixed(1)} V${(y + h).toFixed(1)} H${(x - w).toFixed(1)} Z`).join(" ")}`} /></clipPath>;

/** Thin flash over the whole frame (the "Yes." beat). */
export const Flash: React.FC<{ t: number; at: number; a?: number }> = ({ t, at, a = 0.2 }) => { const f = pk(t, at, 0.35); return f > 0 ? <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={a * f} /> : null; };

const expCount = (t: number, t0: number, t1: number, from: number, to: number) => { if (t >= t1) return to; if (t <= t0) return from; const p = rp(t, t0, t1 - t0, EIO); return from * Math.pow(to / from, p); };

export const Cold01: React.FC<{ t: number; B: Beats }> = ({ t, B }) => {
  // ── photo track: big on the left → smaller as the numbers take the centre (slow zoom inside Portrait keeps it alive)
  const m1 = rp(t, B.borrow, 0.8, EIO), m2 = rp(t, B.turn, 0.8, EIO), m3 = rp(t, B.m350, 0.8, EIO);
  const P = mv(mv(mv([470, 430, 1], [330, 420, 0.8], m1), [285, 410, 0.62], m2), [248, 300, 0.5], m3);
  const PW = 560, PH = 640; const pr = P[0] + (PW / 2) * P[2], pt = P[1] - (PH / 2) * P[2];
  // ── "22": slams on "twenty-two", then shrinks into a badge on the photo's corner
  const g22 = rp(t, B.borrow, 0.8, EIO);
  const p22 = mv([1320, 470, 1], [pr + 8, pt + 4, 0.2], g22);
  const s22 = (t >= B.tw ? slamS(t, B.tw) : 0.8) * p22[2] * (1 + 0.06 * pk(t, B.yrs, 0.4));
  // ── the money node: "$1,600" → counter → "$350,000,000" (same node)
  const v = t < B.turned ? SRC.stake : expCount(t, B.turned, B.mil, SRC.stake, SRC.legendEnd);
  const nm1 = rp(t, B.turn, 1.0, EIO);
  const NP = mv(mv([1250, 560, 1], [1160, 560, 170 / 230], nm1), [1110, 545, 210 / 230], m3);
  const land = t >= B.mil;
  const pulse = 1 + 0.07 * pk(t, B.yes, 0.45) + 0.04 * pk(t, B.heard, 0.35) + 0.04 * pk(t, B.right, 0.35) + 0.03 * pk(t, B.fifty2, 0.3) + 0.05 * pk(t, B.mil2, 0.35) + 0.03 * pk(t, B.dol2, 0.3);
  const ns = NP[2] * (t >= B.six ? slamS(t, B.six) : 0) * (t >= B.mil ? slamS(t, B.mil) : 1) * (t >= B.m350 ? slamS(t, B.m350) : 1) * pulse;
  const p = t < B.turned ? 0 : c01(Math.log(v / SRC.stake) / Math.log(SRC.legendEnd / SRC.stake)); // money-geometry growth 0..1
  const gc = [NP[0], NP[1]];
  const tagY = lerp(395, 258, m3);
  const stackO = rp(t, B.borrowed, 0.3) * (1 - rp(t, B.nine - 0.4, 0.5));
  const slotO = rp(t, B.borrow, 0.3) * (1 - rp(t, B.six, 0.15));
  // ── "9 years": 9-segment ellipse ring around the number
  const E = { cx: 1120, cy: 545, rx: 690, ry: 232 };
  const seg = (k: number, e: number) => { const a0 = -Math.PI / 2 + (k / 9) * Math.PI * 2 + 0.035, a1 = a0 + ((Math.PI * 2) / 9 - 0.07) * e; const N = 24;
    return Array.from({ length: N + 1 }, (_, i) => { const a = lerp(a0, a1, i / N); return `${i ? "L" : "M"}${(E.cx + Math.cos(a) * E.rx).toFixed(1)},${(E.cy + Math.sin(a) * E.ry).toFixed(1)}`; }).join(" "); };
  const hits: Hit[] = [
    [0.15, 1320, 470, W(0.5), 300], [B.rich, 1320, 470, W(0.7), 360], [B.den, 1320, 470, C1, 420],
    [B.age, 1320, 470, W(0.6), 240], [B.yrs, 1320, 470, POS, 300], [B.old, 1320, 470, W(0.6), 220],
    [B.borrowed, 1250, 560, W(0.6), 260], [B.hund, 1250, 560, GOLD, 320], [B.dol, 1250, 560, GOLD, 360],
    [B.legend, 1160, tagY, GOLD, 200], [B.turned, gc[0], gc[1], W(0.6), 300], [B.three, gc[0], gc[1], GOLD, 300], [B.hund2, gc[0], gc[1], W(0.6), 320], [B.fifty, gc[0], gc[1], GOLD, 380],
    [B.yes, gc[0], gc[1], "#fff", 760], [B.heard, gc[0], gc[1], GOLD, 520], [B.right, gc[0], gc[1], "#fff", 600],
    [B.hund3, gc[0], gc[1], W(0.6), 420], [B.fifty2, gc[0], gc[1], GOLD, 480], [B.mil2, gc[0], gc[1], "#fff", 640], [B.dol2, gc[0], gc[1], GOLD, 560],
    [B.nineW, E.cx, E.cy, POS, 420], [B.years, 1120, 850, POS, 220],
  ];
  return <Svg>
    <Amb t={t} o={0.55} sx={1110} sy={560} />
    <defs><HoleClip id="h01" boxes={[
      ...(t >= B.six ? [[NP[0], NP[1], NP[2] * 230 * 0.28 * `$${fmtN(v)}`.length + 30, NP[2] * 230 * 0.5] as [number, number, number, number]] : []),
      ...(t >= B.tw - 0.05 && g22 < 0.5 ? [[p22[0], p22[1], 420 * 0.62 * s22, 420 * 0.48 * s22] as [number, number, number, number]] : []),
    ]} /></defs>
    <g clipPath="url(#h01)"><Hits t={t} list={hits} /></g>
    {/* money field + orbits (behind everything, never inside the number box) */}
    <MoneyField cx={gc[0]} cy={gc[1]} r={560} n={520} shown={p} t={t} hw={lerp(640, 720, m3)} hh={lerp(110, 130, m3)} />
    <CoinOrbit cx={gc[0]} cy={gc[1]} rx={640} ry={290} n={26} shown={p * 1.4} t={t} o={1 - 0.5 * rp(t, B.nine - 0.3, 0.6)} hw={lerp(600, 700, m3)} hh={lerp(110, 130, m3)} />
    <CoinOrbit cx={gc[0]} cy={gc[1]} rx={680} ry={330} n={34} shown={(p - 0.4) * 1.8} t={t} sp={-0.22} o={0.7 * (1 - 0.6 * rp(t, B.nine - 0.3, 0.6))} hw={lerp(600, 700, m3)} hh={lerp(110, 130, m3)} />
    {/* "22" ring + number */}
    <g opacity={(1 - rp(t, B.borrow + 0.2, 0.5)) * (1 - rp(t, B.age, 0.4)) * rp(t, 0.1, 0.3)}>
      <TickRing x={1320} y={470} r={340} t={t} n={120} major={10} c={W(0.45)} o={0.6} e={rp(t, 0.1, 1.4, EIO)} spin={10} />
      <TickRing x={1320} y={470} r={200} t={t} n={60} major={5} c={C1} o={0.45} e={rp(t, B.den, 0.8, EIO)} spin={-14} />
    </g>
    <g opacity={rp(t, B.age, 0.3) * (1 - rp(t, B.borrow + 0.2, 0.5))}>
      <TickRing x={1320} y={470} r={250} t={t} n={88} major={11} c={POS} o={0.55} e={rp(t, B.age, 0.7, EIO)} spin={14} />
      <TickRing x={1320} y={470} r={300} t={t} n={44} major={4} c={W(0.4)} o={0.5} e={rp(t, B.age + 0.15, 0.7, EIO)} spin={-8} />
      <g opacity={rp(t, B.yrs, 0.25)}><Lb x={1320} y={800} s="years old" size={42} c={W(0.85)} /></g>
    </g>
    {t >= B.tw - 0.05 && g22 <= 0.5 && <Num x={p22[0]} y={p22[1]} s={s22} size={420} str={String(SRC.age)} c={POS} o={rp(t, B.tw - 0.05, 0.12)} />}
    {t >= B.tw && <g clipPath="url(#h01)"><Rays x={1320} y={470} t={t} at={B.tw} c={POS} n={18} r0={240} r1={260} /></g>}
    {/* "$1,600" empty slot (on "borrowed") + coin stacks */}
    <rect x={1250 - 380} y={560 - 120} width={760} height={240} rx={28} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="12 10" strokeDashoffset={-t * 18} opacity={slotO} />
    <g opacity={stackO}>
      {[[760, 0, 7], [905, 0.12, 10], [1595, 0.06, 9], [1740, 0.18, 6]].map(([x, d, n], i) => <Stack key={i} x={x} y={860} n={n + Math.round(p * 4)} e={rp(t, B.borrowed + d, 1.6, EZ)} rx={50} gap={10} />)}
    </g>
    {/* the photo (Ken Burns zoom inside the frame) */}
    <Portrait who="dennisYoung" t={t} at={-0.3} x={P[0]} y={P[1]} w={PW * P[2]} h={PH * P[2]} name="Richard Dennis" zoom={0.1} />
    <TickRing x={P[0]} y={P[1]} r={420 * P[2]} t={t} n={96} major={8} c={W(0.35)} o={0.5 * (1 - m2)} e={rp(t, 0.1, 1.0, EIO)} spin={6} />
    {t >= B.tw && <g opacity={g22}><circle cx={pr + 8} cy={pt + 4} r={58} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={2.4} opacity={g22} /></g>}
    {t >= B.tw - 0.05 && g22 > 0.5 && <Num x={p22[0]} y={p22[1]} s={s22} size={420} str={String(SRC.age)} c={POS} />}
    {/* the money node */}
    {t >= B.six && <Num x={NP[0]} y={NP[1]} s={ns} size={230} str={`$${fmtN(v)}`} c={land ? GOLD : "#fff"} w={land ? 400 : 300} />}
    {t >= B.six && <g clipPath="url(#h01)"><Rays x={1250} y={560} t={t} at={B.six} c={GOLD} n={20} r0={300} r1={260} /></g>}
    {t >= B.m350 && <g clipPath="url(#h01)"><Rays x={gc[0]} y={gc[1]} t={t} at={B.m350} c={GOLD} n={24} r0={420} r1={320} /></g>}
    {t >= B.mil && <g clipPath="url(#h01)"><Rays x={gc[0]} y={gc[1]} t={t} at={B.mil} c={GOLD} n={22} r0={380} r1={300} /></g>}
    <Tag x={lerp(1160, 1110, m3)} y={tagY} t={t} kind="legend" at={B.legend} size={28} />
    {/* "9 years": nine luminous arcs + ticks around the number */}
    {t >= B.nine && <g>
      {Array.from({ length: 9 }, (_, k) => { const e = rp(t, B.nine + 0.12 + k * 0.075, 0.3, EZ); const a = -Math.PI / 2 + (k / 9) * Math.PI * 2;
        return <g key={k}>{e > 0 && <><path d={seg(k, e)} fill="none" stroke={POS} strokeOpacity={0.14} strokeWidth={12} /><path d={seg(k, e)} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" /></>}
          <line x1={E.cx + Math.cos(a) * (E.rx - 14)} y1={E.cy + Math.sin(a) * (E.ry - 14)} x2={E.cx + Math.cos(a) * (E.rx + 22)} y2={E.cy + Math.sin(a) * (E.ry + 22)} stroke="#fff" strokeWidth={2.4} opacity={rp(t, B.nine + k * 0.075, 0.2)} /></g>; })}
      <g transform={`translate(1120,850) scale(${t >= B.nineW ? slamS(t, B.nineW) : 0.9})`} opacity={rp(t, B.nineW - 0.05, 0.2)}><Pill x={0} y={0} s="9 years" size={44} /></g>
    </g>}
    <Flash t={t} at={B.yes} a={0.22} />
  </Svg>;
};
const C1 = "#F2D3BE";
void dr; void rng;
