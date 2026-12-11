// OPT v1 · 08_fed — native figures (thin luminous line art; no CSS/SVG filters). Payoffs, clock rings, the vol wave and the SVXY line are ILLUSTRATIVE shapes.
// Printed numbers (all SRC.fed / SRC.svxy or spoken): 2 pm · 51 · Jan 2020 · Jul 2026 · noon · 37% · −$11,729 · 35.8 pts · 33.7 pts · 6 Feb 2018 · −83% · Aug 2012.
// The 8 Fed dots on the calendar ring are schematic (no dates, no count printed). SVXY: shape only, no dollar levels.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, money, pct, Payoff, TollGate, TwoSides, DotField, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { LogoAt, PersonBadge } from "../../gpt2/media";

type P = readonly [number, number];
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
export const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
/** expanding shock rings (stacked thin circles) on a hit at local t0. */
export const shock = (t: number, t0: number, x: number, y: number, r0: number, col: string, span = 260) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}-${k}`} cx={x} cy={y} r={r0 + ph * span} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });
/** arrow head at tip (x,y) pointing along angle a (radians). */
export const head = (x: number, y: number, a: number, s: number, c: string, sw = 2.6) =>
  <path d={`M${x - s * Math.cos(a - 0.5)},${y - s * Math.sin(a - 0.5)} L${x},${y} L${x - s * Math.cos(a + 0.5)},${y - s * Math.sin(a + 0.5)}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />;
/** The same Λ / V geometry as TwoSides (for coral overlays on the motif). */
export const sidePath = (side: 0 | 1, y = 470) => { const X = side ? 1400 : 520; return path(Array.from({ length: 61 }, (_, i) => { const S = -1 + i / 30; return [X + S * 300, side ? y - (Math.abs(S) - 0.3) * 330 : y - (0.3 - Math.abs(S)) * 330] as P; })); };
const pulse = (t: number, t0: number, x: number, y: number, r: number, c: string) => t > t0 && [0, 1, 2].map((k) => { const ph = ((t - t0) * 0.7 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={r + ph * 150} fill="none" stroke={c} strokeOpacity={0.5 * (1 - ph) * rp(t, t0, 0.4)} strokeWidth={2} />; });

/** Clock ring: 60 minute ticks, 12 hour ticks, an hour hand at `hour` (0..12, fractional) and a minute hand. */
const Clock: React.FC<{ x: number; y: number; r: number; t: number; hour: number; e?: number; c?: string }> = ({ x, y, r, t, hour, e = 1, c = "#fff" }) => {
  const ah = (hour / 12) * Math.PI * 2 - Math.PI / 2; const am = ((hour % 1) * Math.PI * 2) - Math.PI / 2;
  return <g opacity={c01(e * 1.5)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.55)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} transform={`rotate(-90 ${x} ${y})`} />
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 - Math.PI / 2; const L = i % 5 === 0 ? 20 : 8; return <line key={i} x1={x + Math.cos(a) * (r - 6)} y1={y + Math.sin(a) * (r - 6)} x2={x + Math.cos(a) * (r - 6 - L)} y2={y + Math.sin(a) * (r - 6 - L)} stroke={W(i % 5 === 0 ? 0.7 : 0.3)} strokeWidth={i % 5 === 0 ? 2 : 1} opacity={rp(t, i * 0.006, 0.3)} />; })}
    <TickRing x={x} y={y} r={r + 18} t={t} n={120} major={10} c={W(0.25)} spin={-3} />
    <line x1={x} y1={y} x2={x + Math.cos(ah) * r * 0.52} y2={y + Math.sin(ah) * r * 0.52} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(am) * r * 0.78} y2={y + Math.sin(am) * r * 0.78} stroke={W(0.8)} strokeWidth={2} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill={c} />
  </g>;
};

// ═════════ s7 · long straddle: the V draws on; "big event" pulse at the strike; on "move" two arrows fly outwards (either way pays).  b = [event, move]
export const Straddle08: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const mv = rp(t, b[1] - 0.2, 0.8, EIO);
  return <Svg>
    <Payoff t={t} kind="longStraddle" id="ls08" x={960} y={470} w={1000} h={500} e={rp(t, 0, 1.1, EIO)} label="long straddle" />
    {pulse(t, b[0] - 0.1, 960, 470, 14, C.peach)}
    <g opacity={rp(t, b[0] - 0.1, 0.4)}><circle cx={960} cy={470} r={9} fill={C.peach} /><Pill x={960} y={180} s="big event" bg={C.peach} size={32} /></g>
    {mv > 0 && [-1, 1].map((s) => { const x1 = 960 + s * 70, x2 = 960 + s * (70 + 400 * mv); return <g key={s}><Glow d={`M${x1},640 L${x2},640`} c={POS} sw={3} />{head(x2, 640, s > 0 ? 0 : Math.PI, 20, POS, 3)}</g>; })}
    <Lb x={960} y={652} s="moves" size={30} c={POS} o={mv} />
  </Svg>;
};

// ═════════ fed · the biggest event on the calendar: a 12-month ring turns, the Federal Reserve logo lands inside, "2 pm" with a small clock.  b = [calendar, fed, two]
export const Fed08: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 420; const cal = rp(t, 0, 1.0, EIO); const two = rp(t, b[2] - 0.15, 0.6, EZ);
  return <><Svg>
    {Array.from({ length: 12 }, (_, i) => { const a0 = (i / 12) * Math.PI * 2 - Math.PI / 2 + 0.04, a1 = ((i + 1) / 12) * Math.PI * 2 - Math.PI / 2 - 0.04; const r = 250;
      const d = `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
      return <g key={i}>{dr(d, c01(cal * 12 - i), W(0.55), 2)}</g>; })}
    <TickRing x={cx} y={cy} r={280} t={t} n={365} major={30} c={W(0.22)} e={rp(t, b[0] - 0.3, 1.2, EIO)} spin={2} />
    {pulse(t, b[1], cx, cy, 250, C.peach)}
    <g opacity={two}><Clock x={1460} y={420} r={110} t={t} hour={lerp(12, 14, rp(t, b[2] - 0.15, 0.8, EIO))} c={C.peach} /></g>
    <Pill x={1460} y={600} s="2 pm" bg={C.peach} size={40} o={two} />
    <Lb x={cx} y={760} s="Fed decision" size={34} c={W(0.85)} o={rp(t, b[1] + 0.3)} />
  </Svg><LogoAt slug="federal-reserve" t={t} at={b[1] - 0.2} x={cx} y={cy} h={210} /></>;
};

// ═════════ n51 · 51 Fed decisions, Jan 2020 → Jul 2026: 51 radial ticks appear with the counter, then a peach cursor sweeps them on the dates.
//   b = [fifty-one, decisions, january, july, end]
export const Ring51: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, r = 270, n = SRC.fed.n; const a0 = Math.PI / 2 + 0.2, span = Math.PI * 2 - 0.4;
  const shown = Math.round(n * rp(t, 0, Math.max(0.3, b[0]), (x) => x)); const sw = rp(t, b[2] - 0.1, Math.max(0.8, b[4] - b[2] + 0.2), (x) => x) * n; const v = Math.round(count(t, 0, Math.max(0.3, b[0]), n));
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 46} t={t} n={120} major={10} c={W(0.2)} spin={2} />
    {Array.from({ length: shown }, (_, i) => { const a = a0 + (i / (n - 1)) * span; const lit = sw > i; const cur = lit && sw - i < 1.5;
      return <line key={i} x1={cx + Math.cos(a) * (r - 18)} y1={cy + Math.sin(a) * (r - 18)} x2={cx + Math.cos(a) * (r + 22)} y2={cy + Math.sin(a) * (r + 22)} stroke={cur ? C.peach : lit ? "#fff" : W(0.45)} strokeWidth={cur ? 4 : lit ? 2.6 : 1.8} strokeLinecap="round" />; })}
    {sw > 0 && sw < n && (() => { const a = a0 + (Math.min(sw, n - 1) / (n - 1)) * span; return <circle cx={cx + Math.cos(a) * (r + 40)} cy={cy + Math.sin(a) * (r + 40)} r={7} fill={C.peach} />; })()}
    <Big x={cx} y={cy + 60} s={`${v}`} size={200} c="#fff" />
    <Lb x={cx} y={cy + 125} s="Fed decisions" size={34} c={W(0.8)} o={rp(t, b[1] - 0.1)} />
    <Lb x={cx - 80} y={cy + r + 108} s="Jan 2020" size={32} c="#fff" a="end" o={rp(t, b[2] - 0.1)} />
    <Lb x={cx + 80} y={cy + r + 108} s="Jul 2026" size={32} c="#fff" a="start" o={rp(t, b[3] - 0.1)} />
  </Svg>;
};

// ═════════ noon · bought at noon (clock hand lands on 12, TEAL "buy" dot; the 2 pm decision marked) → "higher or lower?" two arrows + "?".  b = [noon, higher, lower]
export const Noon08: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const hr = lerp(10.5, 12, rp(t, 0, Math.max(0.5, b[0]), EIO)); const buy = rp(t, b[0] - 0.1, 0.4, EZ); const up = rp(t, b[1] - 0.15, 0.5, EIO); const dn = rp(t, b[2] - 0.15, 0.5, EIO);
  const cx = 640, cy = 450, r = 230; const a2 = (2 / 12) * Math.PI * 2 - Math.PI / 2;
  return <Svg>
    <Clock x={cx} y={cy} r={r} t={t} hour={hr} e={rp(t, 0, 0.7)} c={TEAL} />
    <g opacity={buy}><circle cx={cx} cy={cy - r} r={12} fill={TEAL} />{pulse(t, b[0], cx, cy - r, 12, TEAL)}<Pill x={cx} y={cy - r - 60} s="noon · buy" bg={TEAL} size={30} /></g>
    <g opacity={rp(t, 0.3, 0.5)}><circle cx={cx + Math.cos(a2) * r} cy={cy + Math.sin(a2) * r} r={9} fill="none" stroke={C.peach} strokeWidth={2.4} /><Lb x={cx + Math.cos(a2) * (r + 30)} y={cy + Math.sin(a2) * (r + 30)} s="2 pm" size={30} c={C.peach} a="start" /></g>
    <line x1={1160} x2={1640} y1={450} y2={450} stroke={W(0.3)} strokeDasharray="2 8" />
    <circle cx={1400} cy={450} r={8} fill="#fff" opacity={rp(t, 0.2)} />
    {up > 0 && <g><Glow d={`M1400,420 L1400,${420 - 200 * up}`} c={POS} sw={3} />{head(1400, 420 - 200 * up, -Math.PI / 2, 22, POS, 3)}<Lb x={1440} y={260} s="higher" size={32} c={POS} a="start" o={up} /></g>}
    {dn > 0 && <g><Glow d={`M1400,480 L1400,${480 + 200 * dn}`} c={NEG} sw={3} />{head(1400, 480 + 200 * dn, Math.PI / 2, 22, NEG, 3)}<Lb x={1440} y={666} s="lower" size={32} c={NEG} a="start" o={dn} /></g>}
    {t > b[2] + 0.2 && <QMark t={t} at={b[2] + 0.2} x={1260} y={450} size={150} fs={false} />}
  </Svg>;
};

// ═════════ n37 / n11k · the 51 decisions as a golden-angle field: 37% mint (wins), the rest coral; "37%" then "−$11,729" counting in.  b = [won, thirty-seven, minus, twenty-nine]
export const Fed37: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const v = count(t, b[2], Math.max(0.4, b[3] - b[2]), SRC.fed.total);
  return <Svg>
    <TickRing x={640} y={460} r={300} t={t} n={SRC.fed.n} major={SRC.fed.n} c={W(0.4)} spin={3} e={rp(t, 0, 0.8, EIO)} />
    <DotField t={t} n={SRC.fed.n} win={SRC.fed.win / 100} x={640} y={460} r={250} e={rp(t, 0, 0.8, EIO)} eCol={rp(t, b[0] - 0.1, 0.6)} seed={51} dot={11} />
    <g opacity={rp(t, b[1] - 0.15, 0.35)}><Big x={1360} y={440} s={`${SRC.fed.win}%`} size={190} c={POS} /><Lb x={1360} y={500} s="won" size={34} c={W(0.8)} /></g>
    <g opacity={rp(t, b[2] - 0.1, 0.3)}><Big x={1360} y={700} s={money(Math.round(v))} size={120} c={NEG} /></g>
  </Svg>;
};

// ═════════ knew / cal / joke · a 12-month calendar ring with the Fed days pre-marked (schematic dots), the year sweeping ahead; "least surprising" pill.
//   b = [knew, calendar, published, advance, surprising]
const FEDDAYS = [0.9, 2.6, 4.1, 5.5, 7.0, 8.6, 10.1, 11.5];
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const Calendar08: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 440, r = 270; const ring = rp(t, 0, 0.9, EIO); const yr = rp(t, b[3] - 0.2, 1.1, EIO); const joke = rp(t, b[4] - 0.4, 0.5);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.5)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    {MONTHS.map((m, i) => { const a = ((i + 0.5) / 12) * Math.PI * 2 - Math.PI / 2; const a1 = (i / 12) * Math.PI * 2 - Math.PI / 2;
      return <g key={i} opacity={rp(t, 0.15 + i * 0.05, 0.3)}>
        <line x1={cx + Math.cos(a1) * (r - 12)} y1={cy + Math.sin(a1) * (r - 12)} x2={cx + Math.cos(a1) * (r + 12)} y2={cy + Math.sin(a1) * (r + 12)} stroke={W(0.6)} strokeWidth={1.6} />
        <Lb x={cx + Math.cos(a) * (r + 50)} y={cy + Math.sin(a) * (r + 50) + 10} s={m} size={28} c={W(0.75)} /></g>; })}
    <TickRing x={cx} y={cy} r={r - 40} t={t} n={365} major={30} c={W(0.3)} e={rp(t, b[1] - 0.2, 1.0, EIO)} spin={-2} />
    {yr > 0 && (() => { const R = r + 100; const a0 = -Math.PI / 2, a1 = a0 + yr * Math.PI * 2 * 0.985; const d = `M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 ${yr > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`;
      return <g><Glow d={d} c={C.peach} sw={2} />{head(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R, a1 + Math.PI / 2, 16, C.peach, 2.4)}</g>; })()}
    {FEDDAYS.map((m, i) => { const a = (m / 12) * Math.PI * 2 - Math.PI / 2; const e = rp(t, b[2] - 0.1 + i * 0.12, 0.35, EZ); const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      const ph = joke > 0 ? ((t * 0.8 + i / 8) % 1) : 0;
      return <g key={i} opacity={e}><circle cx={px} cy={py} r={11 * e} fill={C.peach} /><circle cx={px} cy={py} r={20} fill="none" stroke={C.peach} strokeWidth={1.4} strokeOpacity={0.6} />
        {joke > 0 && <circle cx={px} cy={py} r={20 + ph * 26} fill="none" stroke={C.peach} strokeOpacity={0.4 * (1 - ph) * joke} strokeWidth={1.4} />}</g>; })}
    <g opacity={rp(t, 0.1, 0.5) * (1 - joke)}><Pill x={cx} y={cy - 10} s="the market knew" size={32} /></g>
    <Lb x={cx} y={cy + 50} s="published" size={30} c={W(0.75)} o={rp(t, b[2]) * (1 - joke)} />
    <g opacity={joke}><Pill x={cx} y={cy - 10} s="least surprising" bg={C.peach} size={32} /><Lb x={cx} y={cy + 50} s="surprise" size={30} c={W(0.75)} /></g>
    <Lb x={cx} y={cy + r + 146} s="a year in advance" size={30} c={C.peach} o={yr} />
  </Svg>;
};

// ═════════ n358 / n337 / seller · priced 35.8 pts at noon vs moved 33.7 pts: two bars; the top slice of "priced" (too expensive) turns coral and
//   flows through a small toll gate to a GOLD seller Λ, which glows "paid".  b = [thirty-five, eight, thirty-three, seven, expensive, seller, paid]
export const Priced08: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const base = 800, k = 13.2, x1 = 640, x2 = 960, bw = 120;
  const v1 = count(t, b[0] - 0.3, Math.max(0.3, b[1] - b[0] + 0.3), SRC.fed.priced), v2 = count(t, b[2] - 0.3, Math.max(0.3, b[3] - b[2] + 0.3), SRC.fed.moved);
  const h1 = v1 * k, h2 = v2 * k; const exp = rp(t, b[4] - 0.2, 0.5); const fl = rp(t, b[5] - 0.2, 1.0, EIO); const paid = rp(t, b[6] - 0.15, 0.5, EZ);
  const top2 = base - SRC.fed.moved * k, top1 = base - SRC.fed.priced * k; const gx = 1600, gy = 380;
  const bar = (x: number, h: number, c: string) => <rect x={x - bw / 2} y={base - h} width={bw} height={h} fill={c} fillOpacity={0.1} stroke={c} strokeWidth={2} />;
  const lam = path(Array.from({ length: 31 }, (_, i) => { const S = -1 + i / 15; return [gx + S * 130, gy - (0.3 - Math.abs(S)) * 160] as P; }));
  return <Svg>
    <line x1={420} x2={1200} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.5} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={430} x2={444} y1={base - i * 5 * k} y2={base - i * 5 * k} stroke={W(0.3)} strokeWidth={1} />)}
    {[x1, x2].map((x, i) => <rect key={i} x={x - bw / 2} y={base - (i ? SRC.fed.moved : SRC.fed.priced) * k} width={bw} height={(i ? SRC.fed.moved : SRC.fed.priced) * k} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 7" opacity={rp(t, 0.1 + i * 0.2, 0.5)} />)}
    {t > b[0] - 0.3 && bar(x1, h1, "#fff")}
    {t > b[2] - 0.3 && bar(x2, h2, POS)}
    <g opacity={rp(t, b[0] - 0.3, 0.3)}><Lb x={x1} y={base - h1 - 26} s={`${v1.toFixed(1)} pts`} size={44} c="#fff" w={400} /></g><Lb x={x1} y={base + 46} s="priced at noon" size={30} c={W(0.8)} o={rp(t, 0.2)} />
    <g opacity={rp(t, b[2] - 0.3, 0.3)}><Lb x={x2} y={base - h2 - 26} s={`${v2.toFixed(1)} pts`} size={44} c={POS} w={400} /></g><Lb x={x2} y={base + 46} s="moved" size={30} c={W(0.8)} o={rp(t, 0.4)} />
    <g opacity={exp}>
      {dr(`M${x1 - bw / 2 - 20},${top2} L${x2 + bw / 2 + 20},${top2}`, exp, W(0.5), 1.4, { strokeDasharray: "4 6" })}
      <rect x={x1 - bw / 2} y={top1} width={bw} height={top2 - top1} fill={NEG} fillOpacity={0.45 * (1 - fl * 0.7)} stroke={NEG} strokeWidth={2} />
      <Pill x={x1 - bw / 2 - 150} y={(top1 + top2) / 2} s="too expensive" bg={NEG} size={28} />
    </g>
    {fl > 0 && (() => { const d = `M${x1 + bw / 2},${(top1 + top2) / 2} C${x1 + 400},${top1 - 160} ${gx - 400},${gy - 160} ${gx - 30},${gy - 60}`;
      return <g>{dr(d, fl, NEG, 1.6, { strokeDasharray: "3 7", strokeOpacity: 0.7 })}
        {range(0, 9).map((i) => { const u = c01(fl * 1.4 - i * 0.05); if (u <= 0 || u >= 1) return null; const bz = (p: number[], s: number) => (1 - s) ** 3 * p[0] + 3 * (1 - s) ** 2 * s * p[1] + 3 * (1 - s) * s * s * p[2] + s ** 3 * p[3];
          return <circle key={i} cx={bz([x1 + bw / 2, x1 + 400, gx - 400, gx - 30], u)} cy={bz([(top1 + top2) / 2, top1 - 160, gy - 160, gy - 60], u)} r={6} fill={GOLD} opacity={0.9} />; })}
        <TollGate x={1290} y={250} s={0.42} t={t} e={fl} lift={rp(t, b[5] + 0.3, 0.5)} /></g>; })()}
    <g opacity={rp(t, b[5] - 0.2, 0.5)}><Glow d={lam} c={GOLD} sw={paid > 0 ? 3.4 : 2.6} /><Lb x={gx} y={gy + 140} s="seller" size={32} c={GOLD} /></g>
    {pulse(t, b[6] - 0.1, gx, gy - 30, 40, GOLD)}
    <Pill x={gx} y={gy + 200} s="got paid" bg={GOLD} size={30} o={paid} />
  </Svg>;
};

// ═════════ s8 · short volatility: a coral "fear" wave (sum of sines); on "cowards" it swells; "short volatility" = GOLD arrows press the envelope;
//   on "fear goes down" it decays to a calm mint line.  b = [cowards, short, fear, down]
export const VolWave08: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const sw = rp(t, b[0] - 0.2, 0.6, EIO); const calm = rp(t, b[2] - 0.1, Math.max(0.8, b[3] - b[2] + 0.6), EIO); const A = lerp(lerp(70, 150, sw), 8, calm);
  const pts = Array.from({ length: 220 }, (_, i) => { const u = i / 219; const x = lerp(240, 1680, u); const env = Math.sin(Math.PI * u) ** 0.6; return [x, 480 - A * env * (0.62 * Math.sin(x / 41 + t * 2.6) + 0.38 * Math.sin(x / 15.5 - t * 4.1))] as P; });
  const col = calm > 0.6 ? POS : NEG; const press = rp(t, b[1] - 0.2, 0.6, EZ);
  return <Svg>
    <line x1={220} x2={1700} y1={480} y2={480} stroke={W(0.25)} strokeDasharray="2 8" />
    {[-1, 1].map((s) => <path key={s} d={path(Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(240, 1680, u), 480 + s * A * Math.sin(Math.PI * u) ** 0.6] as P; }))} fill="none" stroke={W(0.22)} strokeWidth={1.2} strokeDasharray="3 7" />)}
    <Glow d={path(pts)} c={col} sw={2.4} e={rp(t, 0, 0.9, EIO)} />
    <Lb x={240} y={300} s="fear" size={40} c={NEG} a="start" o={rp(t, 0.2) * (1 - calm)} />
    <Lb x={240} y={300} s="fear ↓" size={40} c={POS} a="start" o={calm} />
    {press > 0 && [700, 960, 1220].map((x) => { const y1 = lerp(200, 480 - A - 30, press); return <g key={x} opacity={press}><Glow d={`M${x},${y1 - 90} L${x},${y1}`} c={GOLD} sw={2.4} />{head(x, y1, Math.PI / 2, 16, GOLD, 2.6)}</g>; })}
    <Pill x={960} y={150} s="short volatility" bg={GOLD} size={36} o={press} />
  </Svg>;
};

// ═════════ svxy · "SVXY" pill + a smooth rising line (shape only, no levels) → 6 Feb 2018: the line falls off a cliff "−83%" in one tick (crash) →
//   dashed back to the Aug 2012 level; the old high (dashed) never reached.  b = [svxy, worked, years, feb, crash(cue), eighty-three, day, august, never, high]
const svV = (u: number) => 0.08 + 0.92 * Math.pow(u, 1.6);
const svU = (() => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (svV(m) < 1 + SRC.svxy.drop / 100) lo = m; else hi = m; } return (lo + hi) / 2; })();
export const Svxy08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 260, xc = 1260, base = 800, H = 560; const X = (u: number) => lerp(x0, xc, u), Y = (v: number) => base - H * v;
  const pts = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return [X(u), Y(svV(u))] as P; });
  const draw = 0.35 * rp(t, 0.1, Math.max(0.6, b[1] - 0.3), EIO) + 0.65 * rp(t, b[1] - 0.2, Math.max(1, b[2] - b[1] + 0.8), EIO); const cliff = rp(t, b[4], 0.28, (x) => x * x); const yTop = Y(1), yLow = Y(1 + SRC.svxy.drop / 100);
  const aug = rp(t, b[7] - 0.2, 0.8, EIO); const nev = rp(t, b[8] - 0.15, 0.8, EIO); const xa = X(svU);
  return <Svg>
    <line x1={x0 - 30} x2={1700} y1={base} y2={base} stroke={W(0.45)} strokeWidth={1.4} />
    <Pill x={420} y={170} s="SVXY" size={40} o={rp(t, b[0] - 0.2)} />
    <Glow d={path(pts)} c={POS} sw={2.8} e={draw} />
    {draw >= 1 && cliff <= 0 && <circle cx={xc} cy={yTop} r={7} fill={POS} />}
    <g opacity={rp(t, b[3] - 0.15)}>
      <line x1={xc} x2={xc} y1={base} y2={yTop - 40} stroke={W(0.35)} strokeDasharray="3 7" />
      <Lb x={xc} y={base + 48} s="6 Feb 2018" size={32} c="#fff" />
    </g>
    {cliff > 0 && <g><Glow d={`M${xc},${yTop} L${xc + 6},${lerp(yTop, yLow, cliff)}`} c={NEG} sw={3.4} /><circle cx={xc + 6} cy={lerp(yTop, yLow, cliff)} r={8} fill={NEG} /></g>}
    {shock(t, b[4] + 0.2, xc + 6, yLow, 10, NEG, 220)}
    <g opacity={rp(t, b[5] - 0.15, 0.3)}><Big x={1500} y={560} s={pct(SRC.svxy.drop, 0)} size={170} c={NEG} /></g>
    <Pill x={1500} y={650} s="in 1 day" bg={NEG} size={32} o={rp(t, b[6] - 0.15)} />
    {aug > 0 && <g>
      {dr(`M${xc},${yLow} L${xa},${yLow}`, aug, W(0.75), 2, { strokeDasharray: "6 7" })}
      <g opacity={c01(aug * 2 - 1)}><circle cx={xa} cy={yLow} r={8} fill="none" stroke="#fff" strokeWidth={2.4} />
        <line x1={xa} x2={xa} y1={yLow + 12} y2={base} stroke={W(0.35)} strokeDasharray="3 7" /><Lb x={xa} y={base + 48} s="Aug 2012" size={32} c="#fff" /></g>
    </g>}
    {nev > 0 && <g>{dr(`M${xc},${yTop} L1700,${yTop}`, nev, W(0.6), 2, { strokeDasharray: "8 8" })}
      <Lb x={1700} y={yTop - 22} s="old high" size={30} c={W(0.8)} a="end" o={nev} /></g>}
    <Pill x={1520} y={yTop + 60} s="never back" bg={NEG} size={30} o={rp(t, b[9] - 0.2)} />
  </Svg>;
};

// ═════════ nobel · Scholes + Merton (small badges, no logo) → the hedge fund they were partners in (a ring tied to both) → "rescue": the ring cracks.
//   b = [scholes, merton, nobel, fund, rescue]
export const Nobel08: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const fx = 960, fy = 640, r = 120; const fund = rp(t, b[3] - 0.2, 0.7, EIO); const crack = rp(t, b[4] - 0.1, 0.7, EZ);
  return <><Svg>
    <g opacity={rp(t, b[2] - 0.2, 0.5)}>
      <circle cx={960} cy={280} r={42} fill="none" stroke={GOLD} strokeWidth={2.4} /><TickRing x={960} y={280} r={52} t={t} n={36} major={9} c={GOLD} o={0.7} spin={10} />
      <circle cx={960} cy={280} r={9} fill={GOLD} />
      <Lb x={960} y={372} s="Nobel" size={32} c={GOLD} />
    </g>
    {fund > 0 && <g>
      {dr(`M640,470 Q760,${fy - 40} ${fx - r - 10},${fy}`, fund, W(0.45), 1.6, { strokeDasharray: "3 7" })}
      {dr(`M1280,470 Q1160,${fy - 40} ${fx + r + 10},${fy}`, fund, W(0.45), 1.6, { strokeDasharray: "3 7" })}
      {[0, 1].map((s) => { const dx = (s ? 1 : -1) * 60 * crack, dy = 20 * crack, rot = (s ? 1 : -1) * 14 * crack; const c = crack > 0.3 ? NEG : "#fff";
        const d = s ? `M${fx + 10},${fy - r} A${r},${r} 0 0 1 ${fx - 6},${fy + r}` : `M${fx - 6},${fy + r} A${r},${r} 0 0 1 ${fx + 10},${fy - r}`;
        return <g key={s} transform={`translate(${dx},${dy}) rotate(${rot} ${fx} ${fy})`}><Glow d={d} c={c} sw={2.4} e={fund} /></g>; })}
      {crack > 0 && <path d={`M${fx + 10},${fy - r - 10} L${fx - 14},${fy - 40} L${fx + 12},${fy + 10} L${fx - 8},${fy + 60} L${fx - 6},${fy + r + 10}`} fill="none" stroke={NEG} strokeWidth={2.4} strokeLinejoin="round" opacity={crack} />}
      <Lb x={fx} y={fy + 12} s="hedge fund" size={30} c={W(0.85)} o={fund * (1 - crack)} />
      <Pill x={fx} y={fy + 12} s="rescue" bg={NEG} size={32} o={crack} />
    </g>}
  </Svg>
    <PersonBadge slug="myron-scholes" name="Myron Scholes" t={t} at={b[0] - 0.3} x={560} y={300} r={115} />
    <PersonBadge slug="robert-merton" name="Robert Merton" t={t} at={b[1] - 0.3} x={1360} y={300} r={115} /></>;
};

// ═════════ rule · pricing risk ≠ surviving it: a fine bell curve (pricing) and an intact ring that splits (surviving), "≠" between.  b = [surviving, different]
export const Rule08: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const bell = Array.from({ length: 90 }, (_, i) => { const u = -1 + (2 * i) / 89; return [520 + u * 260, 560 - 300 * Math.exp(-((u / 0.38) ** 2) / 2)] as P; });
  const sv = rp(t, b[0] - 0.2, 0.7, EIO); const ne = rp(t, b[1] - 0.15, 0.4, EZ);
  return <Svg>
    <line x1={240} x2={800} y1={560} y2={560} stroke={W(0.45)} strokeWidth={1.4} />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={260 + i * 43.3} x2={260 + i * 43.3} y1={555} y2={565} stroke={W(0.4)} />)}
    <Glow d={path(bell)} c="#fff" sw={2.4} e={rp(t, 0, 1.0, EIO)} />
    {[-1, 1].map((s) => <line key={s} x1={520 + s * 99} x2={520 + s * 99} y1={560} y2={360} stroke={W(0.3)} strokeDasharray="3 6" opacity={rp(t, 0.5)} />)}
    <Pill x={520} y={680} s="pricing risk" size={32} o={rp(t, 0.1)} />
    <g opacity={sv}><TickRing x={1400} y={440} r={190} t={t} n={72} major={6} c={GOLD} o={0.7} spin={3} e={sv} />
      <circle cx={1400} cy={440} r={160} fill="none" stroke={GOLD} strokeWidth={2.6} pathLength={1} strokeDasharray={`${sv} 1`} /></g>
    <Pill x={1400} y={680} s="surviving it" bg={GOLD} size={32} o={sv} />
    <g opacity={ne} transform={`translate(960,${470}) scale(${lerp(1.4, 1, ne)})`}><path d="M-62,-18 L62,-18 M-62,18 L62,18 M30,-64 L-30,64" fill="none" stroke={C.peach} strokeWidth={7} strokeLinecap="round" /></g>
  </Svg>;
};

// ═════════ hook · TwoSides returns: the seller Λ turns coral ("lose"), then the buyer V; "who wins?" = the "?" in the centre (riser over the whole spec).
//   b = [sellers-lose, buyers-lose, who]
export const Hook08: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sL = rp(t, b[0] - 0.1, 0.5), bL = rp(t, b[1] - 0.1, 0.5);
  return <Svg>
    <TwoSides t={t} eL={rp(t, 0, 0.45, EIO)} eR={rp(t, 0.08, 0.45, EIO)} drain={rp(t, 0.2, 0.8)} />
    {t > 0.1 && t < b[2] - 0.3 && <QMark t={t} at={0.1} x={960} y={430} size={120} fs={false} />}
    {sL > 0 && <Glow d={sidePath(0)} c={NEG} sw={3.2} e={sL} />}
    {bL > 0 && <Glow d={sidePath(1)} c={NEG} sw={3.2} e={bL} />}
    <Pill x={520} y={760} s="lose" bg={NEG} size={34} o={sL} />
    <Pill x={1400} y={760} s="lose" bg={NEG} size={34} o={bL} />
    {t > b[2] - 0.3 && <QMark t={t} at={b[2] - 0.3} x={960} y={430} size={220} fs={false} />}
    <Lb x={960} y={760} s="who wins?" size={34} c={C.peach} o={rp(t, b[2])} />
  </Svg>;
};
void display; void TEAL;

// ═════════ full / none · overlay for the full Board: a peach bracket gathers all 5 tiers on "full"; on "holding" the hero end pulses mint.  b = [full, holding]
export const FullMark08: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <g>
  {dr("M96,205 L76,205 L76,855 L96,855", rp(t, b[0] - 0.1, 0.7, EIO), C.peach, 2.4)}
  {pulse(t, b[1] - 0.1, 1830, 146, 10, POS)}
  <circle cx={1830} cy={146} r={8} fill={POS} opacity={rp(t, b[1] - 0.1)} />
</g>;
