// QM v1 · 03_rules — his published rules, step by step: precise rules (ruled lines + a fine ruler), fortune cookie vs spreadsheet,
// step 1 strongest stocks (ranked sunflower, outer 1–2 % lit; 1/3/6-month arcs; +30/+50/+100 % legs), step 2 the Coil study
// (sideways bracket, higher lows, tightening guides, rising 10/20-day), step 3 the breakout + opening-range buy, step 4 stop at the low
// of the day (≤ avg daily range), step 5 sell 1/3–1/2 after 3–5 days, stop → break-even, trail to the first close below the 10-day,
// risk 0.25–1 %, win rate 25–30 %, winners 10–20 R, and the momentum market (TrendHero). Illustrative shapes carry no invented values.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { PHYL } from "../../exits1/figs/01";
import { QMark } from "../story";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, Coil, TrendHero, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { RuledLines } from "./01";

// ── the step tracker: 5 small rings stacked on the left; the current step lit (peach) with a pulse.
export const Steps: React.FC<{ t: number; k: number }> = ({ t, k }) => <g>
  <Lb x={140} y={250} s="step" size={26} c={C.text2} />
  {[1, 2, 3, 4, 5].map((i) => { const y = 310 + (i - 1) * 96; const cur = i === k; const done = i < k; const e = cur ? rp(t, 0, 0.5) : 0;
    return <g key={i}>
      {i < 5 && <line x1={140} x2={140} y1={y + 30} y2={y + 66} stroke={W(done ? 0.5 : 0.2)} strokeWidth={1.4} />}
      <circle cx={140} cy={y} r={cur ? 30 : 24} fill={cur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={cur ? C.peach : done ? W(0.6) : W(0.28)} strokeWidth={cur ? 2.6 : 1.4} />
      {cur && <circle cx={140} cy={y} r={42 + 5 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeOpacity={0.35 * e} strokeWidth={1.6} />}
      <text x={140} y={y + 10} textAnchor="middle" fontFamily={display} fontSize={cur ? 30 : 26} fill={cur ? "#fff" : done ? W(0.7) : W(0.4)}>{i}</text>
    </g>; })}
</g>;

// ── rules · five ruled lines on "rules"; on "precise" a fine ruler (micro ticks) with a gold crosshair locking on one tick.
export const Precise: React.FC<{ t: number; bRules: number; bPrec: number }> = ({ t, bRules, bPrec }) => {
  const p = rp(t, bPrec, 0.8, EIO); const x0 = 560, x1 = 1360, y = 700; const tx = lerp(x1, 1012, p);
  return <Svg>
    <TickRing x={960} y={430} r={330} t={t} n={180} major={15} e={rp(t, 0, 1.0, EIO)} o={0.4} />
    <RuledLines x={770} y={300} w={380} t={t} at={bRules} n={5} gap={0.12} dy={52} sw={3} />
    {p > 0 && <g opacity={c01(p * 2)}>
      {dr(`M${x0},${y} H${x1}`, p, W(0.6), 1.4)}
      {Array.from({ length: 81 }, (_, i) => { const x = lerp(x0, x1, i / 80); const L = i % 10 === 0 ? 28 : i % 5 === 0 ? 18 : 10; return <line key={i} x1={x} x2={x} y1={y} y2={y - L} stroke={W(0.7)} strokeWidth={i % 10 ? 1 : 1.6} opacity={c01(p * 3 - i / 80)} />; })}
      <g transform={`translate(${tx},${y - 14})`}>
        <circle r={34} fill="none" stroke={GOLD} strokeWidth={2} /><circle r={52} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.4} />
        <line x1={-60} x2={60} y1={0} y2={0} stroke={GOLD} strokeWidth={1.2} /><line x1={0} x2={0} y1={-60} y2={60} stroke={GOLD} strokeWidth={1.2} />
      </g>
      {p >= 1 && <Rings x={tx} y={y - 14} t={t} at={bPrec + 0.8} c={GOLD} R={160} n={2} />}
    </g>}
  </Svg>;
};

// ── cookie + sheet · a fortune cookie (folded crescent) with a one-line slip on "fit"; on "sheet" a spreadsheet lattice fills on "spreadsheet".
export const CookieSheet: React.FC<{ t: number; bFit: number; bCookie: number; bSheet: number; bFill: number }> = ({ t, bFit, bCookie, bSheet, bFill }) => {
  const e = rp(t, 0, 0.8, EIO); const slip = rp(t, bFit, 0.6, EIO); const sh = rp(t, bSheet, 0.7, EIO); const fill = rp(t, bFill, 1.0, EIO);
  const kx = lerp(960, 520, sh), ky = 450, ks = lerp(1, 0.8, sh);
  const gx = 980, gy = 230, cols = 10, rows = 9, cw = 76, rh = 52;
  return <Svg>
    <g transform={`translate(${kx},${ky}) scale(${ks})`}>
      <Glow d="M-200,40 C-190,-150 190,-150 200,40 C120,-20 40,-30 0,40 C-40,-30 -120,-20 -200,40 Z" c={GOLD} sw={2.4} e={e} />
      {dr("M-110,8 C-70,-40 -30,-30 0,40", e, GOLD, 1.4, { strokeOpacity: 0.5 })}{dr("M110,8 C70,-40 30,-30 0,40", e, GOLD, 1.4, { strokeOpacity: 0.5 })}
      {slip > 0 && <g transform={`translate(${lerp(0, 150, slip)},${lerp(40, 90, slip)}) rotate(-8)`} opacity={slip}>
        <rect x={-110} y={-22} width={220} height={44} rx={4} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2} />
        <line x1={-80} x2={80} y1={0} y2={0} stroke={W(0.7)} strokeWidth={2.2} strokeLinecap="round" />
      </g>}
      {t > bCookie && <Rings x={0} y={0} t={t} at={bCookie} c={GOLD} R={300} n={2} />}
    </g>
    <Lb x={kx} y={ky + 220 * ks} s="1 line" size={30} c={GOLD} o={rp(t, bCookie, 0.4)} />
    {sh > 0 && <g opacity={sh}>
      {Array.from({ length: rows + 1 }, (_, r) => <React.Fragment key={`r${r}`}>{dr(`M${gx},${gy + r * rh} H${gx + cols * cw}`, c01(sh * 1.4 - r * 0.03), W(r === 1 ? 0.55 : 0.25), r === 1 ? 1.6 : 1)}</React.Fragment>)}
      {Array.from({ length: cols + 1 }, (_, k) => <React.Fragment key={`c${k}`}>{dr(`M${gx + k * cw},${gy} V${gy + rows * rh}`, c01(sh * 1.4 - k * 0.03), W(k === 1 ? 0.55 : 0.25), k === 1 ? 1.6 : 1)}</React.Fragment>)}
      {Array.from({ length: rows * cols }, (_, i) => { const r = Math.floor(i / cols), k = i % cols; const on = c01(fill * 1.6 - (k + r * 0.6) / 14); if (on <= 0) return null;
        const col = k === 0 ? C.peach : r === 0 ? W(0.7) : (i * 7) % 5 === 0 ? POS : (i * 3) % 7 === 0 ? GOLD : W(0.55);
        return <line key={i} x1={gx + k * cw + 12} x2={gx + k * cw + 12 + (cw - 24) * (0.5 + ((i * 37) % 10) / 20)} y1={gy + r * rh + rh / 2} y2={gy + r * rh + rh / 2} stroke={col} strokeWidth={2.2} strokeLinecap="round" opacity={on} />; })}
    </g>}
    <Lb x={gx + cols * cw / 2} y={gy + rows * rh + 60} s="spreadsheet" size={30} c={C.peach} o={rp(t, bFill, 0.4)} />
  </Svg>;
};

// ── st1 + top · the ranked sunflower: rank grows outward (outermost = strongest). On "strongest" the rim glows; outer 1 % (gold) on "one",
// outer 2 % (mint) on "two"; "1–2%" in the centre on "percent"; 1 / 3 / 6-month arcs (1/6, 1/2, full turn) on their words.
const RN = 1500, RS = PHYL(RN, 300, 7.07);
export const Rank: React.FC<{ t: number; bStrong: number; b1: number; b2: number; bPct: number; m1: number; m3: number; m6: number }> = ({ t, bStrong, b1, b2, bPct, m1, m3, m6 }) => {
  const cx = 960, cy = 480; const e = rp(t, 0, 0.9, EIO); const st = rp(t, bStrong, 0.6); const p1 = rp(t, b1, 0.35), p2 = rp(t, b2, 0.35);
  const n1 = Math.round(RN * 0.01), n2 = Math.round(RN * 0.02); const shown = Math.round(RN * e);
  const arc = (r: number, frac: number, e: number) => { const a0 = Math.PI, a1 = Math.PI + Math.PI * 2 * frac * c01(e); const big = (a1 - a0) > Math.PI ? 1 : 0;
    if (frac * e >= 0.999) return `M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} A${r},${r} 0 1 1 ${cx - r},${cy}`;
    return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
  const ms = [{ r: 325, f: 1 / 6, b: m1, s: "1 mo" }, { r: 350, f: 0.5, b: m3, s: "3 mo" }, { r: 375, f: 1, b: m6, s: "6 mo" }];
  return <Svg>
    <g transform={`translate(${cx},${cy})`}>
      {RS.slice(0, shown).map(([x, y], i) => { const top1 = i >= RN - n1, top2 = i >= RN - n2; const rimGlow = st * c01((i / RN - 0.8) * 5);
        const c = top1 && p1 > 0 ? GOLD : top2 && p2 > 0 ? POS : W(0.3 + 0.5 * rimGlow); const r = top2 && (p1 > 0 || p2 > 0) ? 5 : 2.6 + (i / RN) * 1.4;
        return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={top2 && p2 > 0 ? 1 : 0.35 + 0.5 * (i / RN)} />; })}
    </g>
    {ms.map((m, k) => { const ee = rp(t, m.b, 0.7, EIO); const aEnd = Math.PI + Math.PI * 2 * m.f; const lx = cx + Math.cos(aEnd) * (m.r + (k === 0 ? 70 : 34)), ly = cy + Math.sin(aEnd) * (m.r + (k === 0 ? 70 : 34));
      return ee > 0 ? <g key={k}><Glow d={arc(m.r, m.f, ee)} c={[C.peach, GOLD, POS][k]} sw={2} />
        <Lb x={k === 0 ? lx - 10 : k === 1 ? lx + 6 : cx - m.r - 18} y={k === 0 ? ly : k === 1 ? ly + 10 : cy + 10} s={m.s} size={28} c={[C.peach, GOLD, POS][k]} a={k === 0 ? "end" : k === 1 ? "start" : "end"} o={ee} /></g> : null; })}
    <circle cx={cx} cy={cy} r={110} fill="rgba(4,9,13,0.75)" stroke={W(0.25)} strokeWidth={1.2} opacity={rp(t, bPct, 0.4)} />
    <Big x={cx} y={cy + 28} s="1–2%" size={78} c="#fff" o={rp(t, bPct, 0.35)} />
    {t > b2 && <Rings x={cx} y={cy} t={t} at={b2} c={POS} R={420} n={2} />}
    <Lb x={1560} y={270} s="strongest" size={30} c={POS} a="middle" o={st} />
    {st > 0 && dr(`M1560,290 Q1500,330 ${cx + 300},${cy - 120}`, st, POS, 1.4, { strokeDasharray: "3 6" })}
  </Svg>;
};

// ── prior · three rising legs from one origin, heights to scale 30 : 50 : 100; each label on its word.
export const Legs: React.FC<{ t: number; b30: number; b50: number; b100: number }> = ({ t, b30, b50, b100 }) => {
  const ox = 520, oy = 760, x1 = 1440, H = 5.2; const legs = [{ v: 30, b: b30, c: W(0.8) }, { v: 50, b: b50, c: GOLD }, { v: 100, b: b100, c: POS }];
  return <Svg>
    {dr(`M${ox - 60},${oy} H${x1 + 80}`, rp(t, 0, 0.6, EIO), W(0.4), 1.4)}
    {[30, 50, 100].map((v) => <line key={v} x1={ox} x2={x1 + 60} y1={oy - v * H} y2={oy - v * H} stroke={W(0.08)} strokeDasharray="2 10" />)}
    <circle cx={ox} cy={oy} r={8} fill="#fff" opacity={rp(t, 0, 0.3)} />
    {legs.map((l, k) => { const e = rp(t, l.b - 0.15, 0.6, EIO); const R = rng(40 + k); const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(ox, x1, u), oy - l.v * H * Math.pow(u, 1.25) + (i > 0 && i < 40 ? (R() - 0.5) * 16 : 0)] as const; });
      return e > 0 ? <g key={k}><Glow d={path(pts)} c={l.c} sw={2.4} e={e} />
        <g opacity={rp(t, l.b, 0.3)}><circle cx={x1} cy={oy - l.v * H} r={8} fill={l.c} /><Lb x={x1 + 26} y={oy - l.v * H + 14} s={`+${l.v}%`} size={44} c={l.c} a="start" w={300} /></g>
        {t > l.b && <Rings x={x1} y={oy - l.v * H} t={t} at={l.b} c={l.c} R={140} n={2} />}</g> : null; })}
    <Lb x={ox} y={oy + 50} s="prior move" size={28} c={C.text2} a="start" o={rp(t, 0.2, 0.4)} />
  </Svg>;
};

// ── st2 → ma (+ st3 breakout) · the Coil, annotated: sideways bracket (2 weeks … 2 months), higher lows (mint dots), tightening guides,
// rising 10-day (mint) and 20-day (gold) averages; breakout leg on `brk`. Geometry replicates Coil (x 960, y 520, w 1300, h 440).
const CW = 1300, CH = 440, CX = 960, CY = 520;
const COIL = (() => { const x0 = -CW / 2, xr = -CW * 0.18, xc = CW * 0.26;
  const run = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(x0, xr, u), CH / 2 - Math.pow(u, 1.4) * CH * 0.72] as const; });
  const top = run[40][1]; const yC = (u: number) => { const amp = CH * 0.16 * (1 - u * 0.85); const mid = top + CH * 0.12 - u * CH * 0.04; return mid + Math.sin(u * Math.PI * 7) * amp; };
  const coil = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(xr, xc, u), yC(u)] as const; });
  const lows = [0.5, 2.5, 4.5, 6.5].map((k) => { const u = k / 7; return [lerp(xr, xc, u) + CX, yC(u) + CY] as const; });
  const all = [...run, ...coil.slice(1)]; // price samples (x ascending)
  const ma = (win: number, lag: number) => all.map(([x], i) => { const pts = all.filter(([xx]) => xx <= x && xx >= x - win); const m = pts.reduce((s, p) => s + p[1], 0) / pts.length; return [x + CX, m + CY + lag] as const; }).filter((_, i) => i % 3 === 0);
  return { xr: xr + CX, xc: xc + CX, lows, m10: ma(150, 10), m20: ma(300, 18), end: [xc + CX, coil[120][1] + CY] as const };
})();
export const CoilStudy: React.FC<{ t: number; e0?: number; bCalm: number; bW: number; bM: number; bHL: number; bT1: number; bT2: number; bMA: number; b10: number; b20: number; brk?: number }> =
  ({ t, e0 = 0, bCalm, bW, bM, bHL, bT1, bT2, bMA, b10, b20, brk }) => {
  const e = e0 >= 1 ? 1 : t < bCalm ? lerp(0, 0.5, rp(t, 0, 0.9, EIO)) : lerp(0.5, 1, rp(t, bCalm, 1.1, EIO));
  const br = rp(t, bW, 0.5, EIO); const guides = rp(t, bT1, 0.6, EIO); const ma = rp(t, bMA, 0.9, EIO); const by = 700;
  const fade = brk === undefined ? 1 : 1 - 0.55 * rp(t, brk, 0.6);
  return <Svg>
    {ma > 0 && <g opacity={fade}><Glow d={path(COIL.m20)} c={GOLD} sw={1.8} e={ma} /><Glow d={path(COIL.m10)} c={POS} sw={2} e={ma} />
      <Lb x={COIL.m10[COIL.m10.length - 1][0] + 20} y={COIL.m10[COIL.m10.length - 1][1] + 8} s="10-day" size={28} c={POS} a="start" o={rp(t, b10, 0.35)} />
      <Lb x={COIL.m20[COIL.m20.length - 1][0] + 20} y={COIL.m20[COIL.m20.length - 1][1] + 40} s="20-day" size={28} c={GOLD} a="start" o={rp(t, b20, 0.35)} /></g>}
    <Coil t={t} e={e} guides={guides} brk={brk} />
    {/* sideways bracket */}
    {br > 0 && <g opacity={fade}>{dr(`M${COIL.xr},${by - 16} V${by} H${COIL.xc} V${by - 16}`, br, W(0.6), 1.6)}
      <Lb x={COIL.xr} y={by + 44} s="2 weeks" size={30} c="#fff" a="start" o={br} />
      <Lb x={COIL.xc} y={by + 44} s="2 months" size={30} c="#fff" a="end" o={rp(t, bM, 0.35)} />
      <Lb x={(COIL.xr + COIL.xc) / 2} y={by + 44} s="sideways" size={26} c={C.text2} o={br * 0.9} /></g>}
    {/* higher lows */}
    {t > bHL && <g opacity={fade}>{dr(path(COIL.lows), rp(t, bHL + 0.2, 0.7, EIO), POS, 1.6, { strokeDasharray: "3 7" })}
      {COIL.lows.map(([x, y], k) => <g key={k} opacity={rp(t, bHL + k * 0.12, 0.3)}><circle cx={x} cy={y} r={8} fill={POS} /><circle cx={x} cy={y} r={18} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.4} /></g>)}
      <Lb x={COIL.lows[1][0] - 20} y={COIL.lows[1][1] + 64} s="higher lows" size={28} c={POS} o={rp(t, bHL, 0.35)} /></g>}
    {t > bT2 && <Rings x={COIL.end[0]} y={COIL.end[1]} t={t} at={bT2} c={GOLD} R={160} n={3} />}
    {guides > 0 && <Lb x={COIL.xc + 30} y={COIL.end[1] - 70} s="tighter" size={28} c={GOLD} a="start" o={guides * fade} />}
    {brk !== undefined && <Pill x={1450} y={170} s="breakout" bg="#A6EBC5" o={rp(t, brk, 0.35)} />}
  </Svg>;
};

// ── or → adr · one trading day (9:30 → 16:00): the opening-range box (first minutes), its high (gold), BUY above it (mint),
// the stop at the low of the day (coral dashed), and the stop distance vs the stock's normal daily move (≤ avg daily range).
const DX0 = 360, DX1 = 1500, DV = (v: number) => 760 - v * 560;
const DAY = (() => { const R = rng(930); let w = 0; return Array.from({ length: 241 }, (_, i) => { const u = i / 240; let v: number;
  if (u <= 0.08) v = 0.4 + 0.1 * Math.sin(u / 0.08 * Math.PI * 2.5);
  else { w = w * 0.9 + (R() - 0.5) * 0.05; v = 0.5 + 0.36 * Math.pow((u - 0.08) / 0.92, 0.6) + w + 0.05 * Math.sin(u * 19); }
  return [lerp(DX0, DX1, u), DV(Math.max(0.31, v))] as const; }); })();
export const DayChart: React.FC<{ t: number; bHigh: number; bBox: number; bBuy: number; bOR: number; bSt4: number; bStop: number; bLow: number; bAdr: number; bWide: number; bMove: number }> =
  ({ t, bHigh, bBox, bBuy, bOR, bSt4, bStop, bLow, bAdr, bWide, bMove }) => {
  const e = rp(t, 0, 1.0, EIO); const shownU = t < bBuy ? lerp(0, 0.085, e) : lerp(0.085, 1, rp(t, bBuy, 1.6, EIO));
  const k = Math.max(1, Math.round(240 * shownU)); const hi = DV(0.5), lo = DV(0.3); const bx1 = lerp(DX0, DX1, 0.08);
  const g = rp(t, bHigh, 0.5, EIO); const box = rp(t, bBox, 0.5, EIO); const buy = rp(t, bBuy, 0.3); const st = rp(t, bStop, 0.5, EIO); const lw = rp(t, bLow, 0.3);
  const adr = rp(t, bAdr, 0.5, EIO); const wide = rp(t, bWide, 0.5, EIO); const mv = rp(t, bMove, 0.4);
  const buyX = DAY.find(([, y]) => y < hi - 1)?.[0] ?? bx1 + 20; const lowPt = DAY.slice(0, 20).reduce((a, p) => (p[1] > a[1] ? p : a), DAY[0]);
  const bxR = 1640, adrTop = hi - 60, adrBot = lo + 60;
  return <Svg>
    {/* time axis */}
    {dr(`M${DX0},800 H${DX1}`, e, W(0.35), 1.2)}
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={lerp(DX0, DX1, i / 13)} x2={lerp(DX0, DX1, i / 13)} y1={800} y2={i % 2 ? 808 : 816} stroke={W(0.4)} strokeWidth={1.2} opacity={e} />)}
    <Lb x={DX0} y={850} s="9:30" size={26} c={W(0.6)} o={e} /><Lb x={DX1} y={850} s="16:00" size={26} c={W(0.6)} o={e} />
    {/* opening range box */}
    {box > 0 && <g opacity={box}><rect x={DX0} y={hi} width={(bx1 - DX0) * box} height={lo - hi} fill="rgba(233,199,123,0.06)" stroke={GOLD} strokeWidth={1.8} strokeDasharray="4 5" />
      <Lb x={DX0 + 6} y={lo + 40} s="first minutes" size={26} c={GOLD} a="start" /></g>}
    {/* OR high line */}
    {g > 0 && dr(`M${DX0},${hi} H${DX1}`, g, GOLD, 1.8, { strokeDasharray: "6 8" })}
    {g > 0 && <Lb x={DX1 + 16} y={hi + 9} s="high" size={28} c={GOLD} a="start" o={g} />}
    {/* stop at the low of the day */}
    {st > 0 && dr(`M${DX0},${lo} H${DX1}`, st, NEG, 2, { strokeDasharray: "6 8" })}
    {st > 0 && <Lb x={DX1 + 16} y={lo + 9} s="stop" size={28} c={NEG} a="start" o={st} />}
    {/* price */}
    <Glow d={path(DAY.slice(0, k + 1))} c="#fff" sw={2.2} />
    {lw > 0 && <g transform={`translate(${lowPt[0]},${lowPt[1]})`} opacity={lw}><circle r={8} fill={NEG} />{[0, 1].map((q) => { const ph = ((t - bLow) * 0.7 + q / 2) % 1; return <circle key={q} r={12 + ph * 50} fill="none" stroke={NEG} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}</g>}
    {buy > 0 && <g opacity={buy}><circle cx={buyX} cy={hi} r={10} fill={POS} /><Rings x={buyX} y={hi} t={t} at={bBuy} c={POS} R={150} n={2} />
      <Pill x={buyX + 10} y={hi - 70} s="BUY" bg="#A6EBC5" size={30} /></g>}
    <Pill x={DX0 + 200} y={180} s="opening range" o={rp(t, bOR, 0.35) * (1 - rp(t, bSt4, 0.4))} />
    {/* stop distance vs avg daily range */}
    {adr > 0 && <g>
      {dr(`M${bxR - 12},${hi} H${bxR} V${lo} H${bxR - 12}`, adr, NEG, 2)}
    </g>}
    {wide > 0 && <g>{dr(`M${bxR + 90},${adrTop} H${bxR + 102} V${adrBot} H${bxR + 90}`, wide, W(0.7), 1.6, { strokeDasharray: "4 5" })}
      <Lb x={bxR + 116} y={adrTop - 14} s="daily" size={26} c={W(0.75)} a="middle" o={wide} /><Lb x={bxR + 116} y={adrBot + 34} s="move" size={26} c={W(0.75)} a="middle" o={wide} /></g>}
    {wide > 0 && <Big x={bxR + 46} y={(hi + lo) / 2 + 18} s="≤" size={52} c="#fff" o={wide} />}
    <Pill x={1480} y={180} s="≤ avg daily range" o={mv} />
  </Svg>;
};

// ── st5 · after 3–5 days (day ticks 3..5 lit gold), sell a third (1/3 sector springs out) or half (grows to 1/2) of the position ring.
export const Sell5: React.FC<{ t: number; b3: number; b5: number; bSell: number; bThird: number; bHalf: number }> = ({ t, b3, b5, bSell, bThird, bHalf }) => {
  const rx = 1260, ry = 450, Rr = 190; const th = rp(t, bThird, 0.5, EIO); const hf = rp(t, bHalf, 0.6, EIO); const frac = lerp(1 / 3, 1 / 2, hf);
  const sell = rp(t, bSell, 0.4);
  const arcD = (r: number, a0: number, a1: number) => { const big = a1 - a0 > Math.PI ? 1 : 0; return `M${Math.cos(a0) * r},${Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${Math.cos(a1) * r},${Math.sin(a1) * r}`; };
  const a0 = -Math.PI / 2, aS = a0 + Math.PI * 2 * frac; const mid = (a0 + aS) / 2; const off = 34 * th;
  return <Svg>
    {/* days 1..5 */}
    {[1, 2, 3, 4, 5].map((d) => { const x = 380 + (d - 1) * 110, y = 450; const lit = d >= 3 ? rp(t, d === 5 ? b5 : d === 4 ? (b3 + b5) / 2 : b3, 0.3) : 0;
      return <g key={d} opacity={rp(t, (d - 1) * 0.08, 0.4)}>
        <circle cx={x} cy={y} r={30} fill={lit > 0 ? "rgba(233,199,123,0.14)" : "rgba(4,9,13,0.5)"} stroke={lit > 0 ? GOLD : W(0.4)} strokeWidth={lit > 0 ? 2.4 : 1.4} />
        <text x={x} y={y + 10} textAnchor="middle" fontFamily={display} fontSize={28} fill={lit > 0 ? "#fff" : W(0.6)}>{d}</text>
        {d < 5 && <line x1={x + 32} x2={x + 78} y1={y} y2={y} stroke={W(0.25)} strokeWidth={1.4} />}
      </g>; })}
    <Lb x={600} y={540} s="days" size={28} c={C.text2} />
    {t > b3 && dr(`M${380 + 220 - 44},${400} H${380 + 440 + 44}`, rp(t, b3, 0.8, EIO), GOLD, 2)}
    {/* the position ring */}
    <g transform={`translate(${rx},${ry})`}>
      <TickRing x={0} y={0} r={Rr + 60} t={t} n={72} major={6} o={0.35} />
      <Glow d={arcD(Rr, aS + 0.03, a0 + Math.PI * 2 - 0.03)} c={POS} sw={3} e={rp(t, 0, 0.8, EIO)} />
      <g transform={`translate(${Math.cos(mid) * off},${Math.sin(mid) * off})`}><Glow d={arcD(Rr, a0 + 0.03, aS - 0.03)} c={th > 0 ? GOLD : POS} sw={th > 0 ? 3.4 : 3} e={rp(t, 0, 0.8, EIO)} />
        <g opacity={th}><line x1={Math.cos(a0) * (Rr - 30)} y1={Math.sin(a0) * (Rr - 30)} x2={Math.cos(a0) * (Rr + 30)} y2={Math.sin(a0) * (Rr + 30)} stroke={GOLD} strokeWidth={2} />
        <line x1={Math.cos(aS) * (Rr - 30)} y1={Math.sin(aS) * (Rr - 30)} x2={Math.cos(aS) * (Rr + 30)} y2={Math.sin(aS) * (Rr + 30)} stroke={GOLD} strokeWidth={2} /></g></g>
      <Big x={0} y={30} s={hf > 0.5 ? "1/2" : "1/3"} size={90} c={GOLD} o={th} />
    </g>
    {t > bThird && <Rings x={rx + Math.cos(mid) * Rr} y={ry + Math.sin(mid) * Rr} t={t} at={bThird} c={GOLD} R={160} n={2} />}
    {t > bHalf && <Rings x={rx + Math.cos(mid) * Rr} y={ry + Math.sin(mid) * Rr} t={t} at={bHalf} c={GOLD} R={160} n={2} />}
    <Pill x={rx} y={780} s="sell" o={sell} />
  </Svg>;
};

// ── be + ten · stop → break-even (the coral stop slides up to the entry line); the rest rides with the 10-day (mint);
// the first close below the 10-day = exit (coral dot).
const MX0 = 300, MX1 = 1560; const MP = (() => { const R = rng(55); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.85 + (R() - 0.5) * 0.06;
  const up = 0.15 + 0.75 * Math.pow(Math.min(1, u / 0.8), 0.9) + 0.07 * Math.sin(u * 22) + w; const v = u > 0.84 ? up - Math.pow((u - 0.84) / 0.16, 1.2) * 0.32 : up;
  return [lerp(MX0, MX1, u), 760 - 560 * Math.max(0.05, v)] as const; }); })();
const MA10 = MP.map(([x], i) => { const s = MP.slice(Math.max(0, i - 12), i + 1); return [x, s.reduce((a, p) => a + p[1], 0) / s.length + 8] as const; });
const EXIT = (() => { for (let i = 120; i < 161; i++) if (MP[i][1] > MA10[i][1]) return i; return 150; })();
export const Manage: React.FC<{ t: number; bBE: number; bRides: number; bClose: number; bTen: number }> = ({ t, bBE, bRides, bClose, bTen }) => {
  const ey = MP[0][1], sy0 = ey + 130; const be = rp(t, bBE, 0.7, EIO); const sy = lerp(sy0, ey, be);
  const u = t < bRides ? lerp(0.08, 0.3, rp(t, 0, 1.0, EIO)) : lerp(0.3, 1, rp(t, bRides, bClose - bRides + 0.6, EIO)); const k = Math.round(160 * u);
  const ex = rp(t, bClose + 0.6, 0.3); const ma = rp(t, bRides, 1.0, EIO);
  return <Svg>
    {dr(`M${MX0},${ey} H${MX1}`, rp(t, 0, 0.6, EIO), GOLD, 1.6, { strokeDasharray: "6 8" })}
    <Lb x={MX0 - 16} y={ey - 6} s="entry" size={26} c={GOLD} a="end" o={1 - rp(t, bBE + 0.5, 0.3)} />
    <line x1={MX0} x2={MX1} y1={sy} y2={sy} stroke={be >= 1 ? "#fff" : NEG} strokeWidth={2.2} strokeDasharray="10 8" />
    <Lb x={be >= 1 ? MX0 + 10 : MX0 - 16} y={sy + (be >= 1 ? 40 : 9)} s={be >= 1 ? "break-even" : "stop"} size={26} c={be >= 1 ? "#fff" : NEG} a={be >= 1 ? "start" : "end"} />
    {be > 0 && be < 1 && <path d={`M${MX0 + 60},${sy0 - 10} V${sy + 14}`} stroke={NEG} strokeWidth={1.6} strokeDasharray="3 5" />}
    {t > bBE + 0.7 && <Rings x={MX0 + 60} y={ey} t={t} at={bBE + 0.7} c="#fff" R={130} n={2} />}
    {ma > 0 && <Glow d={path(MA10.slice(0, Math.max(2, k) + 1))} c={POS} sw={2} o={0.85 * ma} />}
    <Glow d={path(MP.slice(0, k + 1))} c="#fff" sw={2.2} />
    {k > 2 && <circle cx={MP[k][0]} cy={MP[k][1]} r={7} fill="#fff" />}
    <Lb x={MA10[Math.max(2, k)][0] + 18} y={MA10[Math.max(2, k)][1] + 34} s="10-day" size={28} c={POS} a="start" o={rp(t, bTen, 0.35)} />
    {ex > 0 && k >= EXIT && <g transform={`translate(${MP[EXIT][0]},${MP[EXIT][1]})`} opacity={ex}><circle r={10} fill={NEG} /><Rings x={0} y={0} t={t} at={bClose + 0.6} c={NEG} R={150} n={2} />
      <Pill x={0} y={-70} s="close below" bg="#FFB4A8" size={28} /></g>}
  </Svg>;
};

// ── risk · the account as a ring of 100 ticks (1 % each): a quarter of one tick lights on "quarter", the whole tick on "one"; a lens magnifies it.
export const Risk: React.FC<{ t: number; bQ: number; b1: number }> = ({ t, bQ, b1 }) => {
  const cx = 860, cy = 450, r = 250; const q = rp(t, bQ, 0.4, EIO); const one = rp(t, b1, 0.4, EIO); const L = 46; const frac = lerp(0.25, 1, one);
  const a = -Math.PI / 2; const lx = 1440, ly = 380, LR = 150;
  return <Svg>
    <g transform={`translate(${cx},${cy})`}>
      {Array.from({ length: 100 }, (_, i) => { const an = -Math.PI / 2 + (i / 100) * Math.PI * 2; return <line key={i} x1={Math.cos(an) * r} y1={Math.sin(an) * r} x2={Math.cos(an) * (r + L)} y2={Math.sin(an) * (r + L)} stroke={W(i % 10 ? 0.3 : 0.6)} strokeWidth={i % 10 ? 1.4 : 2} opacity={c01(rp(t, 0, 0.9) * 1.4 - i / 140)} />; })}
      <circle r={r - 16} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
      {q > 0 && <line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L * frac)} y2={Math.sin(a) * (r + L * frac)} stroke={NEG} strokeWidth={4} opacity={q} />}
    </g>
    <Big x={cx} y={cy + 30} s={one > 0 ? "0.25–1%" : "0.25%"} size={90} c="#fff" o={q} />
    <Lb x={cx} y={cy + 90} s="risk per trade" size={30} c={C.text2} o={q} />
    {/* magnifier lens on the lit tick */}
    {q > 0 && <g opacity={q}>
      <line x1={cx + 14} y1={cy - r - L - 10} x2={lx - LR * 0.9} y2={ly - 40} stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 6" />
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.7)" stroke={W(0.6)} strokeWidth={2} />
      <rect x={lx - 30} y={ly - 110} width={60} height={220} fill="none" stroke={W(0.5)} strokeWidth={1.6} />
      <rect x={lx - 30} y={ly + 110 - 220 * frac} width={60} height={220 * frac} fill="rgba(255,155,143,0.25)" stroke={NEG} strokeWidth={2} />
      <Lb x={lx} y={ly + LR + 44} s="1 tick = 1%" size={28} c={W(0.75)} />
    </g>}
    {t > b1 && <Rings x={lx} y={ly} t={t} at={b1} c={NEG} R={220} n={2} />}
  </Svg>;
};

// ── win · a win-rate ring: mint arc to 25 % on "twenty-five", to 30 % on "thirty"; "enough" pill.
export const WinRate: React.FC<{ t: number; b25: number; b30: number; bEnough: number }> = ({ t, b25, b30, bEnough }) => {
  const cx = 960, cy = 450, r = 250; const p = lerp(0, 0.25, rp(t, b25 - 0.2, 0.5, EIO)) + 0.05 * rp(t, b30, 0.4, EIO);
  const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * Math.max(0.0001, p); const big = p > 0.5 ? 1 : 0;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 30} t={t} n={100} major={10} e={rp(t, 0, 0.8, EIO)} o={0.5} spin={0} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.18)} strokeWidth={2} />
    {p > 0 && <Glow d={`M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`} c={POS} sw={5} />}
    <Big x={cx} y={cy + 30} s={t >= b30 ? "25–30%" : "25%"} size={100} c="#fff" o={rp(t, b25, 0.3)} />
    <Lb x={cx} y={cy + 92} s="win rate" size={30} c={C.text2} o={rp(t, 0.2, 0.4)} />
    <Pill x={cx} y={830} s="enough" bg="#A6EBC5" o={rp(t, bEnough, 0.35)} />
    {t > b30 && <Rings x={cx + Math.cos(a1) * r} y={cy + Math.sin(a1) * r} t={t} at={b30} c={POS} R={150} n={2} />}
  </Svg>;
};

// ── run · winners run 10–20× the risk: 1 R (coral tick) vs a ladder of R ticks (mint) climbing to 10 then 20.
export const RLadder: React.FC<{ t: number; b10: number; b20: number; bRisk: number }> = ({ t, b10, b20, bRisk }) => {
  const by = 790, gap = 30, lx = 1060; const n = t < b10 ? 10 * rp(t, 0.2, b10 - 0.2, EIO) : 10 + 10 * rp(t, b10 + 0.1, b20 - b10 - 0.1, EIO); const k = Math.round(n);
  return <Svg>
    {dr(`M${560},${by} H${1400}`, rp(t, 0, 0.5, EIO), W(0.4), 1.4)}
    <g opacity={rp(t, 0, 0.4)}><line x1={700} x2={800} y1={by - gap} y2={by - gap} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <Lb x={750} y={by - gap - 24} s="1R" size={32} c={NEG} /><Lb x={750} y={by + 44} s="risk" size={28} c={NEG} o={0.7 + 0.3 * rp(t, bRisk, 0.3)} /></g>
    {Array.from({ length: k }, (_, i) => <line key={i} x1={lx} x2={lx + 100} y1={by - gap * (i + 1)} y2={by - gap * (i + 1)} stroke={i >= 10 ? GOLD : POS} strokeWidth={3} strokeLinecap="round" />)}
    <Lb x={lx + 50} y={by + 44} s="winner" size={28} c={POS} />
    {t >= b10 && <g><Lb x={lx + 130} y={by - gap * 10 + 10} s="10R" size={34} c={POS} a="start" /><Rings x={lx + 50} y={by - gap * 10} t={t} at={b10} c={POS} R={140} n={2} /></g>}
    {t >= b20 && <g><Lb x={lx + 130} y={by - gap * 20 + 10} s="20R" size={34} c={GOLD} a="start" /><Rings x={lx + 50} y={by - gap * 20} t={t} at={b20} c={GOLD} R={140} n={2} /></g>}
    <Big x={1520} y={480} s={t >= b20 ? "10–20×" : "10×"} size={110} c="#fff" o={rp(t, b10, 0.3)} />
  </Svg>;
};

// ── mm → above · "+1" rule ring; the momentum market (TrendHero) draws on "rule", shaded on "momentum"; QQQ on "Nasdaq's";
// 10-day ↑ ring on its "rising", 20-day ↑ on its "rising"; "10 > 20" on "above"; the "?" lands last.
const TH = { x: 900, y: 470, w: 1200, h: 400, seed: 11 };
const THEND = (() => { const N = 160, Rn = rng(TH.seed); let v = 0; const px: number[] = [];
  for (let i = 0; i <= N; i++) { v += (Rn() - 0.46) * 0.9 + Math.sin(i / 17) * 0.25; px.push(v); }
  const ma = (k: number) => px.map((_, i) => { const a = px.slice(Math.max(0, i - k + 1), i + 1); return a.reduce((s, z) => s + z, 0) / a.length; });
  const m10 = ma(10), m20 = ma(20); const lo = Math.min(...px), hi = Math.max(...px); const Y = (z: number) => TH.y + TH.h / 2 - ((z - lo) / (hi - lo)) * TH.h;
  return { x: TH.x + TH.w / 2, y10: Y(m10[N]), y20: Y(m20[N]) }; })();
export const Momentum: React.FC<{ t: number; bRule: number; bMom: number; bNdx: number; bUp10: number; bUp20: number; bAbove: number; bQ: number }> = ({ t, bRule, bMom, bNdx, bUp10, bUp20, bAbove, bQ }) => {
  const plus = 1 - rp(t, bRule, 0.6); const e = rp(t, bRule, 1.6, EIO); const sh = rp(t, bMom, 1.0); const u10 = rp(t, bUp10, 0.4), u20 = rp(t, bUp20, 0.4), ab = rp(t, bAbove, 0.4);
  const arrow = (x: number, y: number, c: string, o: number) => <g transform={`translate(${x},${y})`} opacity={o}><circle r={22} fill="none" stroke={c} strokeWidth={2.4} />
    <path d="M0,10 V-10 M-8,-2 L0,-10 L8,-2" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></g>;
  return <Svg>
    {plus > 0 && <g opacity={plus}><TickRing x={960} y={450} r={180} t={t} n={72} major={6} e={rp(t, 0, 0.6)} c={C.peach} o={0.7} />
      <Big x={960} y={490} s="+1" size={130} c={C.peach} /></g>}
    {e > 0 && <TrendHero x={TH.x} y={TH.y} w={TH.w} h={TH.h} t={t} e={e} shade={sh} seed={TH.seed} />}
    <Pill x={TH.x} y={800} s="momentum market" bg="#A6EBC5" o={rp(t, bMom, 0.35) * (1 - ab)} />
    <Pill x={420} y={190} s="Nasdaq · QQQ" o={rp(t, bNdx, 0.35)} />
    {arrow(THEND.x + 170, THEND.y10 - 6, POS, u10)}{t > bUp10 && <Rings x={THEND.x} y={THEND.y10} t={t} at={bUp10} c={POS} R={150} n={2} />}
    {arrow(THEND.x + 170, THEND.y20 + 26, GOLD, u20)}{t > bUp20 && <Rings x={THEND.x} y={THEND.y20} t={t} at={bUp20} c={GOLD} R={150} n={2} />}
    <g opacity={ab}><text x={TH.x} y={830} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={76}><tspan fill={POS}>10</tspan><tspan fill="#fff">{" > "}</tspan><tspan fill={GOLD}>20</tspan></text></g>
    {t > bQ && <QMark t={t} at={bQ} x={960} y={140} size={120} fs={false} />}
  </Svg>;
};
