// Carry v3 · 03_rent — new figures: the contract with no end date (founder joke), the leverage lattice 20×/50×/100×,
// the year lattice 3 × 365 = 1,095 → 10.95 % ≈ 11 %, the rent ladder (≈11 % · 50 % · 100 %), the optimistic tenants,
// and the "without caring where the price goes?" hook. Illustrative shapes carry no numbers; printed values are SRC / narration / pure math.
import React from "react";
import { Svg, L, Hero, poly, W30, W15, nrm, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, fmt } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
const PE = (a: number) => `rgba(242,211,190,${a})`;
const walk = (seed: number, n: number, vol = 1) => { const q = rng(seed); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + nrm(q) * vol); return o; };

// ═════════ relate — a contract scroll that never ends (expiry = ∞); a founder's launch flag that retreats forever.  b = [founder, relatable]
const LINES = (() => { const q = rng(1414); return Array.from({ length: 60 }, () => [0.35 + q() * 0.55, q() < 0.25] as const); })();
export const NoEndDate: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const px = 330, pw = 460, top = 190; const e = rp(t, 0, 0.6); const sc = t * 80; const fo = rp(t, b[0], 0.6); const rel = rp(t, b[1], 0.6);
  // founder treadmill: the axis scrolls left, the dot runs, the launch flag stays exactly as far ahead
  const ax0 = 1000, ax1 = 1780, ay = 600, dot = 1150, flag = 1560; const shift = (t * 140) % 80;
  return <Svg>
    <defs><linearGradient id="ned-f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={1} /><stop offset="0.75" stopColor="#fff" stopOpacity={1} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
      <mask id="ned-m"><rect x={px - 20} y={top + 150} width={pw + 40} height={560} fill="url(#ned-f)" /></mask></defs>
    <g opacity={e}>
      {/* roller + paper */}
      <rect x={px - 30} y={top - 18} width={pw + 60} height={30} rx={15} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={3} />
      <path d={`M${px},${top + 12} V${top + 720} M${px + pw},${top + 12} V${top + 720}`} stroke={W(0.5)} strokeWidth={2} mask="url(#ned-m)" />
      <rect x={px} y={top + 12} width={pw} height={140} fill="rgba(4,9,13,0.35)" stroke={W(0.5)} strokeWidth={2} />
      <L x={px + 30} y={top + 70} s="expiry" a="start" size={32} c={W(0.75)} />
      <line x1={px + 30} x2={px + 230} y1={top + 112} y2={top + 112} stroke={W(0.35)} strokeWidth={2} strokeDasharray="4 6" />
      <text x={px + pw - 90} y={top + 118} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={110} fontWeight={300}>∞</text>
      <g mask="url(#ned-m)">
        {LINES.map(([len, sig], i) => { const y = top + 190 + i * 40 - (sc % (LINES.length * 40)); if (y < top + 160 || y > top + 720) return null;
          return <g key={i}><line x1={px + 30} x2={px + 30 + (pw - 60) * len} y1={y} y2={y} stroke={W(0.4)} strokeWidth={6} strokeLinecap="round" />
            {sig && <circle cx={px + pw - 40} cy={y} r={7} fill={C.peach} opacity={0.7} />}</g>; })}
      </g>
      {/* the paper keeps unrolling: chevrons at the fade */}
      {[0, 1, 2].map((k) => { const u = ((t * 1.2 + k / 3) % 1); return <path key={k} d={`M${px + pw / 2 - 26},${top + 600 + u * 90} l26,18 l26,-18`} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - u) * 0.8} />; })}
    </g>
    {/* founder: the launch flag that never arrives */}
    <g opacity={fo}>
      <line x1={ax0} x2={ax1} y1={ay} y2={ay} stroke={W(0.6)} strokeWidth={3} />
      {Array.from({ length: 11 }, (_, k) => { const x = ax0 + k * 80 - shift; return x >= ax0 && x <= ax1 ? <line key={k} x1={x} x2={x} y1={ay - 14} y2={ay + 14} stroke={W(0.5)} strokeWidth={2} /> : null; })}
      {[0, 1, 2, 3].map((k) => <line key={`s${k}`} x1={dot - 30 - k * 36} x2={dot - 54 - k * 36} y1={ay - 50} y2={ay - 50} stroke={C.peach} strokeOpacity={0.6 - k * 0.13} strokeWidth={4} strokeLinecap="round" />)}
      <circle cx={dot} cy={ay - 50 + 6 * Math.abs(Math.sin(t * 9))} r={24} fill={C.peach} />
      <Tag x={dot} y={ay + 70} s="founder" size={30} bg={C.peach} />
      <line x1={flag} x2={flag} y1={ay} y2={ay - 220} stroke={GOLD} strokeWidth={4} />
      <path d={`M${flag},${ay - 220} l${110 + 8 * Math.sin(t * 6)},${30} l${-110 - 8 * Math.sin(t * 6)},${30} Z`} fill={GOLD} opacity={0.85} />
      <Tag x={flag} y={ay + 70} s="launch date" size={30} bg={GOLD} />
      <path d={`M${dot + 40},${ay - 130} H${flag - 20}`} stroke={W(0.5)} strokeWidth={2} strokeDasharray="5 7" />
      <path d={`M${dot + 40},${ay - 142} v24 M${flag - 20},${ay - 142} v24`} stroke={W(0.5)} strokeWidth={2} />
      <L x={(dot + flag) / 2 + 10} y={ay - 160} s="next month" size={30} c={W(0.8)} />
    </g>
    {/* relatable: the contract's ∞ and the founder's ∞ */}
    <g opacity={rel}>
      <path d={`M${px + pw - 30},${top + 60} Q${1100},${top - 40} ${flag},${ay - 290}`} fill="none" stroke={GOLD} strokeWidth={2.5} strokeDasharray="6 8" />
      <text x={flag} y={ay - 300} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={90} fontWeight={300}>∞</text>
    </g>
  </Svg>;
};

// ═════════ lev — one margin cell, borrowed cells pile up: 20× → 50× → 100× of a 10×10 lattice; the long arrow fattens.  b = [love, twenty, fifty, hundred]
export const LevLattice: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const gx = 1000, gy = 250, s = 58; const st = t >= b[3] ? 3 : t >= b[2] ? 2 : t >= b[1] ? 1 : 0; const lv = [1, 20, 50, 100][st]; const prev = [1, 1, 20, 50][st];
  const n = Math.round(lerp(prev, lv, rp(t, [0, b[1], b[2], b[3]][st], 0.4, EIO))); const lg = rp(t, b[0], 0.7, EIO);
  const sw = 10 + 26 * (n / 100); const ay0 = 800, ay1 = lerp(800, 300, lg);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const r = Math.floor(i / 10), c = i % 10; const x = gx + c * s, y = gy + (9 - r) * s; const on = i < n;
      return <rect key={i} x={x + 4} y={y + 4} width={s - 8} height={s - 8} rx={8} fill={i === 0 ? C.peach : on ? (lv === 100 ? "rgba(255,155,143,0.35)" : PE(0.22)) : "none"} stroke={i === 0 ? C.peach : on ? (lv === 100 ? NEG : C.peach) : W(0.3)} strokeWidth={on ? 2.5 : 1.6} strokeDasharray={on ? undefined : "3 6"} opacity={rp(t, 0.05 + r * 0.03, 0.4)} />; })}
    <g opacity={rp(t, 0.3)}><Tag x={gx + s / 2} y={gy + 10 * s + 50} s="margin" size={28} bg={C.peach} /><line x1={gx + s / 2} x2={gx + s / 2} y1={gy + 10 * s + 26} y2={gy + 9 * s + s - 6} stroke={C.peach} strokeWidth={2} /></g>
    {st > 0 && <Hero x={gx + 5 * s} y={gy - 40} s={`${lv}×`} size={110} a="middle" c={lv === 100 ? NEG : C.peach} />}
    {/* the long: a mint arrow that fattens with leverage */}
    <g opacity={lg}>
      <line x1={560} x2={560} y1={ay0} y2={ay1 + 40} stroke={POS} strokeWidth={sw} strokeLinecap="round" />
      <path d={`M${560 - 40 - sw},${ay1 + 70} L560,${ay1 - 10} L${560 + 40 + sw},${ay1 + 70} Z`} fill={POS} />
      <Tag x={560} y={850} s="long" size={34} bg={POS} />
    </g>
  </Svg>;
};

// ═════════ year — 365 day-columns × 3 payments: 1,095 marks, then 0.01 % × 3 × 365 = 10.95 % ≈ 11 %.  b = [every day (sweep), about, eleven]
const DAYP = (d: number, k: number) => { const band = Math.floor(d / 73), col = d % 73; return [150 + col * 11.6, 380 + band * 92 + k * 17] as const; };
export const Year11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const k3 = Math.min(3, Math.floor(rp(t, 0.1, 0.5) * 3 + 0.001)); const sweep = rp(t, b[0], 0.6, (x) => x); const nDays = sweep > 0 ? Math.max(1, Math.round(sweep * 365)) : 1;
  const lit: string[] = [], dim: string[] = [];
  for (let d = 0; d < 365; d++) for (let k = 0; k < 3; k++) { const [x, y] = DAYP(d, k); ((d < nDays && (sweep > 0 || k < k3)) ? lit : dim).push(`M${x.toFixed(1)},${y}h0`); }
  const cnt = sweep > 0 ? nDays * 3 : k3; const done = sweep >= 1;
  return <Svg>
    <path d={dim.join("")} stroke="#fff" strokeOpacity={0.14} strokeWidth={7} strokeLinecap="round" />
    <path d={lit.join("")} stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
    <Hero x={572} y={300} s={fmt(cnt)} size={120} a="middle" c={done ? C.peach : "#fff"} />
    <L x={150} y={860} s="× 3 / day" a="start" size={34} c={C.peach} o={rp(t, 0.1)} />
    <L x={994} y={860} s="× 365 days" a="end" size={34} c={C.peach} o={rp(t, b[0])} />
    <g opacity={rp(t, b[1] - 0.3, 0.4)}><text x={1440} y={360} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={56} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{`${SRC.base8h.toFixed(2)}% × ${SRC.perDay} × 365`}</text></g>
    <g opacity={rp(t, b[1], 0.4)}><text x={1440} y={450} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={56} fontWeight={300}>{`= ${SRC.baseApr}%`}</text></g>
    <g opacity={rp(t, b[2], 0.4)}><Hero x={1440} y={700} s="≈ 11%" size={200} a="middle" c={C.peach} /><L x={1440} y={770} s="a year" size={34} /></g>
  </Svg>;
};

// ═════════ wilder — the rent ladder: Bitcoin ≈ 11 %, smaller coins 50 %, 100 %; then "who pays it?".  b = [fifty, hundred, who]
export const Wilder: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const yb = 800, pp = 5.2; const bars: [number, number, number, string][] = [[520, SRC.baseApr, 0.1, C.peach], [960, 50, b[0], GOLD], [1400, 100, b[1], NEG]];
  const who = rp(t, b[2], 0.5);
  return <>
    <Svg>
      {[50, 100].map((v) => <line key={v} x1={380} x2={1560} y1={yb - v * pp} y2={yb - v * pp} stroke={W15} strokeDasharray="3 9" />)}
      <line x1={380} x2={1560} y1={yb} y2={yb} stroke={W(0.6)} strokeWidth={2} />
      {bars.map(([x, v, at, col], i) => { const g = rp(t, at, 0.45, EIO); const h = v * pp * g; const lab = i === 0 ? "≈ 11%" : `${v}%`;
        return <g key={i}>
          <rect x={x - 80} y={yb - h} width={160} height={Math.max(0.01, h)} rx={8} fill={col} fillOpacity={0.2} stroke={col} strokeWidth={3} opacity={g > 0 ? 1 : 0} />
          <Hero x={x} y={yb - h - 26} s={lab} size={i === 0 ? 64 : 84} a="middle" c={col} o={rp(t, at + 0.25, 0.3)} />
          {i > 0 && <g opacity={rp(t, 0.4 + i * 0.15, 0.4)}>{[-40, 0, 40].map((dx, k) => <circle key={k} cx={x + dx} cy={yb + 50} r={k === 1 ? 16 : 12} fill="none" stroke={col} strokeWidth={3} />)}</g>}
          {who > 0 && <path d={`M${x + 80},${yb - h + 10} Q${(x + 1720) / 2},${yb - h - 120} 1690,${420}`} fill="none" stroke={col} strokeOpacity={0.5 * who} strokeWidth={2} strokeDasharray="5 8" />}
        </g>; })}
      <text x={1720} y={510} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={lerp(180, 230, who) + 8 * Math.sin(t * 6) * who} fontWeight={300} opacity={who}>?</text>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.1} x={520} y={856} h={56} />
  </>;
};

// ═════════ optimism — an endless queue of optimists (mint up-arrows) walks into the house; every one leaves rent.  b = [reliable, tenant]
export const Tenants: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const hx = 1400, hy = 640, hw = 320, hh = 260; const door = hx - hw / 2; const v = 230, gap = 120; const N = 14; const rel = rp(t, b[0], 0.5), ten = rp(t, b[1], 0.5);
  const per = gap / v * 2.2;
  return <Svg>
    {/* the house (landlord) */}
    <g opacity={rp(t, 0, 0.5)}>
      <path d={`M${hx - hw / 2},${hy + hh / 2} V${hy - hh / 2 + 40} L${hx},${hy - hh / 2 - 110} L${hx + hw / 2},${hy - hh / 2 + 40} V${hy + hh / 2} Z`} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={4} strokeLinejoin="round" />
      <rect x={door - 2} y={hy + hh / 2 - 150} width={70} height={150} rx={6} fill="rgba(242,211,190,0.18)" stroke={C.peach} strokeWidth={3} />
      <rect x={hx + 30} y={hy - 40} width={90} height={80} rx={6} fill="none" stroke={W(0.5)} strokeWidth={2} />
    </g>
    <line x1={140} x2={hx + hw / 2 + 60} y1={hy + hh / 2} y2={hy + hh / 2} stroke={W30} strokeWidth={2} />
    {/* the queue */}
    {Array.from({ length: N }, (_, k) => { const x = 140 + ((t * v + k * gap) % (N * gap)); if (x > door + 30) return null; const fin = c01((x - 140) / 100) * c01((door + 30 - x) / 50);
      const y = hy + hh / 2 - 20 - Math.abs(Math.sin((t * v + k * gap) / 40)) * 8;
      return <g key={k} opacity={fin}><line x1={x} x2={x} y1={y} y2={y - 90} stroke={POS} strokeWidth={8} strokeLinecap="round" /><path d={`M${x - 22},${y - 76} L${x},${y - 112} L${x + 22},${y - 76}`} fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><circle cx={x} cy={y - 130} r={11} fill={POS} /></g>; })}
    {/* rent coins rising from the roof, stacking at the right — metronome-regular (one per tenant) */}
    {[0, 1, 2].map((j) => { const k = Math.floor(t / per) - j; if (k < 0) return null; const u = c01((t - k * per) / (per * 2.6)); if (u >= 1) return null;
      return <circle key={j} cx={lerp(hx, 1720, u)} cy={hy - hh / 2 - 130 - Math.sin(u * Math.PI) * 100 + u * (hh / 2 + 110 - 14 * Math.min(9, k))} r={16} fill={GOLD} opacity={1 - u * 0.2} />; })}
    {Array.from({ length: Math.min(10, Math.floor(t / per)) }, (_, j) => <ellipse key={j} cx={1720} cy={hy + hh / 2 - 14 - j * 22} rx={50} ry={12} fill="rgba(233,199,123,0.25)" stroke={GOLD} strokeWidth={2.5} />)}
    {rel > 0 && <circle cx={1720} cy={hy + hh / 2 - 14 - Math.min(9, Math.floor(t / per)) * 22} r={30 + 50 * ((t / per) % 1)} fill="none" stroke={GOLD} strokeWidth={3} opacity={rel * (1 - ((t / per) % 1))} />}
    <g opacity={rp(t, 0.3)}><Tag x={560} y={hy + hh / 2 + 60} s="optimism" size={32} bg={POS} /></g>
    <g opacity={ten}><Tag x={560} y={hy - 210} s="tenant" size={40} bg={C.peach} /></g>
    <g opacity={rp(t, 0.6)}><Tag x={hx} y={hy + hh / 2 + 60} s="landlord" size={30} /></g>
  </Svg>;
};

// ═════════ care — the price whips (white, ±); underneath, the rent ticks in on a flat line. Can you keep one and drop the other?
const WHIP = (() => { const w = walk(808, 160, 1.6).map((v, i) => v * (0.6 + 0.4 * Math.sin(i * 0.11))); const lo = Math.min(...w), hi = Math.max(...w); return w.map((v) => (v - lo) / (hi - lo)); })();
export const CareHook: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 220, x1 = 1560; const run = rp(t, 0.05, 1.1, (x) => x); const k = Math.max(2, Math.floor(run * 159) + 1);
  const pts = Array.from({ length: k }, (_, i) => [lerp(x0, x1, i / 159), lerp(600, 200, WHIP[i])] as const);
  const flat = 760; const ticks = Math.floor(run * 24);
  return <Svg>
    <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
    <Tag x={x0 + 70} y={160} s="price" size={30} />
    <line x1={x0} x2={lerp(x0, x1, run)} y1={flat} y2={flat} stroke={C.peach} strokeWidth={6} strokeLinecap="round" />
    {Array.from({ length: ticks }, (_, i) => { const x = lerp(x0, x1, (i + 0.5) / 24); return <g key={i}><line x1={x} x2={x} y1={flat} y2={flat - 26} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /><circle cx={x} cy={flat - 36} r={6} fill={GOLD} /></g>; })}
    <Tag x={x0 + 70} y={flat + 60} s="rent" size={30} bg={C.peach} />
    <text x={1720} y={660} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={260 + 10 * Math.sin(t * 6)} fontWeight={300} opacity={rp(t, 0.4)}>?</text>
  </Svg>;
};
