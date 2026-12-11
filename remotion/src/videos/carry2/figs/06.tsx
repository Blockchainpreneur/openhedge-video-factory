// carry2 · 06_mania (2021) — dog-coin doubling tree, receipts, the 52-day calendar of 156 payments, the $12,457.76 wedge,
// the 77 % peak, the Carry paper (AQR + University of Chicago), carry in four asset classes (shapes only), crypto louder.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, Tag, EIO, fmt, TEAL, GOLD, LILAC } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { FUNDING90, SRC } from "../data";
import { Svg, Lb, Hero, W, pth, dr, upto, walk, P2, Clock8 } from "./05";

// ═════════ 1 · Borrowing to buy dog coins: a doubling tree of coins on borrowed links.  b = [borrowing, dog]
const Dog: React.FC<{ r: number; o: number }> = ({ r, o }) => <g opacity={o} transform={`scale(${r / 40})`}>
  <path d="M-24,-10 L-20,-34 L-6,-20 Z M24,-10 L20,-34 L6,-20 Z" fill={C.peach} />
  <circle cx={-9} cy={-6} r={3.2} fill="#fff" /><circle cx={9} cy={-6} r={3.2} fill="#fff" />
  <ellipse cx={0} cy={10} rx={12} ry={9} fill="none" stroke="#fff" strokeWidth={2} /><ellipse cx={0} cy={5} rx={4} ry={3} fill="#fff" />
</g>;
export const DogTree: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lv = 5; const nodes: { x: number; y: number; k: number; px?: number; py?: number }[] = [];
  for (let k = 0; k < lv; k++) { const n = 2 ** k; for (let j = 0; j < n; j++) { const x = 960 + (j - (n - 1) / 2) * (1560 / 16) * (16 / n) * (k === 4 ? 1 : 0.92); const y = 800 - k * 148;
    const p = k ? nodes[2 ** (k - 1) - 1 + Math.floor(j / 2)] : undefined; nodes.push({ x, y, k, px: p?.x, py: p?.y }); } }
  const dog = rp(t, b[1], 0.5);
  return <Svg>
    {nodes.map((nd, i) => nd.px !== undefined && <g key={`l${i}`}>{dr(`M${nd.px},${nd.py! - 30} L${nd.x},${nd.y + 30}`, rp(t, 0.1 + nd.k * 0.42, 0.4), NEG, 2.5, { strokeDasharray: undefined, strokeOpacity: 0.7 })}</g>)}
    {nodes.map((nd, i) => { const e = rp(t, 0.25 + nd.k * 0.42, 0.35, EIO); const r = Math.max(30, 62 - nd.k * 8); return <g key={i} transform={`translate(${nd.x},${nd.y}) scale(${e})`}>
      <circle r={r} fill="rgba(242,211,190,0.14)" stroke={C.peach} strokeWidth={2.5} />
      <Dog r={r * 0.95} o={dog} /></g>; })}
    {[1, 2, 3, 4].map((k) => <Lb key={k} x={1800} y={800 - k * 148 + 10} s="×2" a="end" c={NEG} size={30} o={rp(t, 0.25 + k * 0.42)} />)}
    <Tag x={1700} y={880} s="borrowed" bg={NEG} size={28} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ 2 · They paid whatever it took to stay long: receipts growing on an exponential.  b = [long]
const Receipt = (x: number, y: number, w: number, h: number, col: string, o: number, k: string) => { const n = 6; const zz = Array.from({ length: n + 1 }, (_, j) => `L${x + w - (j * w) / n},${y + (j % 2 ? 10 : 0)}`).join(" ");
  return <g key={k} opacity={o}><path d={`M${x},${y - h} L${x + w},${y - h} L${x + w},${y} ${zz} Z`} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={2.5} />
    {Array.from({ length: Math.max(1, Math.floor(h / 34)) }, (_, j) => <line key={j} x1={x + 14} x2={x + w - 14} y1={y - h + 22 + j * 30} y2={y - h + 22 + j * 30} stroke={col} strokeOpacity={0.4} strokeWidth={3} />)}</g>; };
export const Receipts: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const N = 12, yb = 820; const H = (k: number) => 44 * Math.pow(1.26, k); const X = (k: number) => 260 + k * 118;
  const tops = Array.from({ length: 41 }, (_, j) => { const k = (j / 40) * (N - 1); return [X(k) + 40, yb - H(k) - 18] as P2; });
  return <Svg>
    {Array.from({ length: N }, (_, k) => Receipt(X(k), yb, 80, Math.min(640, H(k)), k > 7 ? POS : C.peach, rp(t, 0.05 + k * 0.14, 0.3), String(k)))}
    {dr(pth(tops), rp(t, 0.3, 1.8), "#fff", 3, { strokeDasharray: undefined })}
    <Tag x={360} y={260} s="long" bg={POS} size={34} o={rp(t, b)} />
    <Clock8 t={t} x={360} y={420} r={80} speed={1.2} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ 3 · First 52 days of 2021: a calendar of 3 payments a day; 156 lit, counter to 156.  b = [first, times]
export const Calendar156: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 470, y0 = 210, cw = 112, ch = 80; const e = rp(t, 0, 0.5); const lit = (k: number) => rp(t, lerp(b[0], b[1], k / 155), 0.2);
  const cnt = Math.round(155 * c01((t - b[0]) / (b[1] - b[0]))) + (t >= b[0] ? 1 : 0); const done = rp(t, b[1] + 0.2, 0.5);
  return <Svg>
    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <Lb key={i} x={x0 + i * cw + cw / 2} y={y0 - 18} s={d} size={24} o={e} />)}
    {Array.from({ length: SRC.maniaDays }, (_, d) => { const s = 4 + d, col = s % 7, row = Math.floor(s / 7); const x = x0 + col * cw, y = y0 + row * ch; const day = d < 31 ? d + 1 : d - 30;
      return <g key={d} opacity={rp(t, d * 0.008, 0.3)}><rect x={x + 4} y={y + 4} width={cw - 8} height={ch - 8} rx={10} fill="rgba(4,9,13,0.4)" stroke={W(0.18 + 0.4 * done)} strokeWidth={1.2} />
        <text x={x + 14} y={y + 30} fill={W(0.55)} fontFamily={display} fontSize={18}>{day}</text>
        {[0, 1, 2].map((j) => { const k = d * 3 + j, l = lit(k); return <circle key={j} cx={x + 34 + j * 24} cy={y + 52} r={6 + 2 * l} fill={l > 0 ? POS : "none"} stroke={l > 0 ? POS : W(0.35)} strokeWidth={1.5} />; })}</g>; })}
    <Tag x={x0 - 70} y={y0 + ch / 2} s="Jan" size={26} o={e} /><Tag x={x0 - 70} y={y0 + 5 * ch + ch / 2} s="Feb" size={26} o={e} />
    <Hero x={1560} y={520} s={String(Math.max(0, cnt))} size={170} c={POS} o={rp(t, b[0] - 0.1, 0.3)} />
    <Lb x={1560} y={600} s="× 8h" size={32} c="#fff" o={rp(t, b[0] + 0.3)} />
    <Lb x={1560} y={300} s="2021" size={44} c={C.peach} o={e} />
  </Svg>;
};

// ═════════ 4 · Not one payment was negative: 156 stems above zero; the region below stays empty.  b = []
const ST = (() => { const q = rng(156); return Array.from({ length: 156 }, (_, i) => 0.35 + 0.5 * q() + 0.25 * Math.sin(i / 9)); })();
export const NoNeg: React.FC<{ t: number }> = ({ t }) => {
  const yb = 560; const z = rp(t, 0.6, 0.6);
  return <Svg>
    <rect x={200} y={yb} width={1520} height={300} fill={NEG} fillOpacity={0.07 * z} stroke={NEG} strokeOpacity={0.4 * z} strokeDasharray="6 8" />
    {ST.map((v, i) => { const x = 220 + i * 9.6; const e = rp(t, i * 0.004, 0.4); return <g key={i}><line x1={x} x2={x} y1={yb} y2={yb - v * 300 * e} stroke={POS} strokeWidth={4} strokeLinecap="round" /><circle cx={x} cy={yb - v * 300 * e} r={3.5} fill={POS} /></g>; })}
    <line x1={200} x2={1720} y1={yb} y2={yb} stroke="#fff" strokeWidth={2.5} />
    <Lb x={186} y={yb + 9} s="0" a="end" size={26} c="#fff" />
    <Hero x={960} y={780} s="0" size={170} c={NEG} o={z} />
    <Tag x={1120} y={720} s="< 0" bg={NEG} size={30} o={z} />
  </Svg>;
};

// ═════════ 5 · $100,000 short → $12,457.76: a wedge sweeps 12.46 % of the disc; then splits into 7 weeks.  b = [twelve, cents, weeks]
export const Wedge: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 700, cy = 470, R = 300; const frac = SRC.maniaGot / SRC.maniaShort; const u = rp(t, b[0], b[1] - b[0], (x) => x); const land = rp(t, b[1], 0.4); const wk = rp(t, b[2], 0.6, EIO);
  const a0 = -Math.PI / 2, a1 = a0 + frac * Math.PI * 2 * u; const e = rp(t, 0, 0.6);
  const wedge = u > 0.003 ? `M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 0 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R} Z` : "";
  const v = SRC.maniaGot * u;
  return <Svg>
    <g opacity={e}><circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke="#fff" strokeWidth={2.5} />
      {Array.from({ length: 100 }, (_, i) => { const a = a0 + (i / 100) * Math.PI * 2; return <line key={i} x1={cx + Math.cos(a) * (R + 8)} y1={cy + Math.sin(a) * (R + 8)} x2={cx + Math.cos(a) * (R + (i % 10 ? 18 : 30))} y2={cy + Math.sin(a) * (R + (i % 10 ? 18 : 30))} stroke={W(0.45)} strokeWidth={i % 10 ? 1.2 : 2.4} />; })}
      <Lb x={cx} y={cy + 140} s={`$${fmt(SRC.maniaShort)}`} size={40} c="#fff" /><Tag x={cx} y={cy + 196} s="short" size={26} /></g>
    {wedge && <path d={wedge} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={3} />}
    {wk > 0 && Array.from({ length: 8 }, (_, k) => { const a = a0 + (frac * Math.PI * 2 * k) / 7; return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * (R + 60 * wk)} y2={cy + Math.sin(a) * (R + 60 * wk)} stroke="#fff" strokeWidth={2} opacity={wk} />; })}
    {wk > 0 && Array.from({ length: 7 }, (_, k) => { const a = a0 + (frac * Math.PI * 2 * (k + 0.5)) / 7; return <circle key={k} cx={cx + Math.cos(a) * (R + 46)} cy={cy + Math.sin(a) * (R + 46)} r={7} fill={POS} opacity={rp(t, b[2] + k * 0.08, 0.2)} />; })}
    {land > 0 && <circle cx={cx} cy={cy} r={R + 80 * land} fill="none" stroke={POS} strokeWidth={3} opacity={1 - land} />}
    <Hero x={1130} y={500} s={`$${fmt(v, 2)}`} size={118} c={POS} a="start" o={rp(t, b[0] - 0.2, 0.3)} />
    <Tag x={1300} y={620} s="7 weeks" bg={POS} size={32} o={wk} />
  </Svg>;
};

// ═════════ 6 · No view on the market: a uniform rose of directions; the needle spins free; Δ = 0.
export const NoView: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 460; const e = rp(t, 0, 0.6, EIO); const na = t * 7 + Math.sin(t * 3) * 1.5;
  return <Svg>
    {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const r = 120 + 200 * e * rp(t, i * 0.012, 0.3); return <line key={i} x1={cx + Math.cos(a) * 110} y1={cy + Math.sin(a) * 110} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={i % 2 ? POS : NEG} strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
    <circle cx={cx} cy={cy} r={330} fill="none" stroke={W(0.2)} strokeDasharray="2 9" />
    <circle cx={cx} cy={cy} r={100} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />
    <g transform={`translate(${cx},${cy}) rotate(${(na * 180) / Math.PI})`}><path d="M0,-86 L14,0 L0,86 L-14,0 Z" fill={W(0.85)} /></g>
    <Hero x={1500} y={490} s="Δ = 0" size={96} c="#fff" a="start" o={rp(t, 0.5)} />
  </Svg>;
};

// ═════════ 7 · The 90-day average funding, 2020 → 2026: the peak at 77 %. The first 52 days of 2021 are shaded.  b = [ninety-day, seventy-seven]
export const Peak77: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = (u: number) => 220 + u * 1480, Y = (v: number) => 790 - v * 6.4; const n = FUNDING90.length; const yrs = 6.8;
  const pts = FUNDING90.map((v, i) => [X(i / (n - 1)), Y(v)] as P2); const d = rp(t, 0, 1.3, EIO); const shown = upto(pts, d);
  let m = 0; FUNDING90.forEach((v, i) => { if (v > FUNDING90[m]) m = i; }); const pk = pts[m]; const pe = rp(t, b[1], 0.6, EIO);
  const wx0 = X(1 / yrs), wx1 = X((1 + SRC.maniaDays / 365) / yrs);
  return <Svg>
    {[0, 20, 40, 60, 80].map((v) => <g key={v}><line x1={220} x2={1700} y1={Y(v)} y2={Y(v)} stroke={W(v ? 0.07 : 0.4)} /><Lb x={200} y={Y(v) + 9} s={`${v}%`} a="end" size={22} /></g>)}
    {Array.from({ length: 7 }, (_, k) => <Lb key={k} x={X(k / yrs)} y={840} s={String(2020 + k)} size={24} />)}
    <rect x={wx0} y={Y(85)} width={wx1 - wx0} height={Y(0) - Y(85)} fill={POS} fillOpacity={0.12} stroke={POS} strokeOpacity={0.5} strokeDasharray="4 6" opacity={rp(t, 0.8)} />
    <path d={`${pth(shown)} L${shown[shown.length - 1][0]},${Y(0)} L${X(0)},${Y(0)} Z`} fill={C.peach} fillOpacity={0.1} />
    <path d={pth(shown)} fill="none" stroke={C.peach} strokeWidth={4} strokeLinejoin="round" />
    <Tag x={360} y={190} s="90-day average" bg={C.peach} size={30} o={rp(t, b[0])} />
    {pe > 0 && <g><line x1={pk[0]} x2={pk[0]} y1={pk[1]} y2={Y(0)} stroke="#fff" strokeDasharray="4 6" opacity={pe} />
      <circle cx={pk[0]} cy={pk[1]} r={12 * pe} fill="#fff" /><circle cx={pk[0]} cy={pk[1]} r={12 + 40 * ((t * 1.1) % 1)} fill="none" stroke="#fff" opacity={pe * (1 - ((t * 1.1) % 1))} />
      <Hero x={pk[0] + 50} y={pk[1] + 40} s={`${Math.round(SRC.maniaPeakApr * pe)}%`} size={120} a="start" c="#fff" /></g>}
  </Svg>;
};

// ═════════ 8 · Not a crypto quirk: the crypto node joins four other nodes (K5).
export const Quirk: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470, R = 300; const P = (k: number): P2 => [cx + Math.cos(-Math.PI / 2 + (k / 5) * Math.PI * 2) * R, cy + Math.sin(-Math.PI / 2 + (k / 5) * Math.PI * 2) * R];
  return <Svg>
    {Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => j > i && <line key={`${i}${j}`} x1={P(i)[0]} y1={P(i)[1]} x2={P(j)[0]} y2={P(j)[1]} stroke={W(0.25)} strokeWidth={1.5} opacity={rp(t, 0.6 + (i + j) * 0.06, 0.4)} />))}
    {Array.from({ length: 5 }, (_, k) => { const [x, y] = P(k); const e = rp(t, k ? 0.2 + k * 0.15 : 0, 0.4, EIO); return <g key={k} transform={`translate(${x},${y}) scale(${e})`}>
      <circle r={k ? 46 : 62} fill={k ? "rgba(4,9,13,0.5)" : "rgba(242,211,190,0.2)"} stroke={k ? "#fff" : C.peach} strokeWidth={3} />
      {k > 0 && <circle r={10} fill={[GOLD, TEAL, LILAC, POS][k - 1]} />}</g>; })}
    <Tag x={P(0)[0]} y={P(0)[1] - 100} s="crypto" bg={C.peach} size={30} o={rp(t, 0.1)} />
  </Svg>;
};

// ═════════ 9 · The paper "Carry": AQR + University of Chicago → a page with C = (S − F)/F.  b = [AQR, University, paper, Carry]
export const Paper: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const pe = rp(t, b[2], 0.6, EIO); const ti = rp(t, b[3], 0.5); const cx = 960, cy = 520;
  return <><Svg>
    {[[420, 260, b[0]], [1500, 260, b[1]]].map(([x, y, at], k) => dr(`M${x},${y + 60} C${x},${y + 200} ${cx + (k ? 120 : -120)},${cy - 300} ${cx + (k ? 100 : -100)},${cy - 250}`, rp(t, at + 0.3, 0.7), W(0.4), 2, { key: k, strokeDasharray: undefined }))}
    <g opacity={pe} transform={`translate(${cx},${cy + (1 - pe) * 60}) rotate(${lerp(-8, -2.5, pe)})`}>
      <rect x={-230} y={-260} width={460} height={560} rx={8} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.5} />
      {Array.from({ length: 12 }, (_, j) => <rect key={j} x={-190} y={-60 + j * 26} width={j % 4 === 3 ? 220 : 380} height={8} rx={4} fill={W(0.22)} opacity={rp(t, b[2] + 0.2 + j * 0.05, 0.3)} />)}
      <text x={0} y={-150} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={86} fontWeight={300} letterSpacing="-0.03em" opacity={ti}>Carry</text>
      <text x={0} y={-90} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={34} fontWeight={300} opacity={rp(t, b[3] + 0.3)} style={{ fontVariantNumeric: "tabular-nums" }}>C = (S − F) / F</text>
    </g>
  </Svg>
    <LogoAt slug="aqr-capital" t={t} at={b[0]} x={420} y={260} h={70} />
    <LogoAt slug="university-of-chicago" t={t} at={b[1]} x={1500} y={260} h={70} /></>;
};

// ═════════ 10 · Currencies, bonds, commodities, stock indexes: four carry shapes.  b = [currencies, bonds, commodities, indexes]
export const FourCarry: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590], y = 470; const names = ["currencies", "bonds", "commodities", "stock indexes"]; const cols = [GOLD, TEAL, LILAC, POS];
  const glyph = (i: number, e: number) => { const col = cols[i];
    switch (i) {
      case 0: return <g>{/* borrow low-rate, lend high-rate */}<rect x={-110} y={60 - 50 * e} width={70} height={50 * e} rx={6} fill={W(0.5)} /><rect x={40} y={60 - 190 * e} width={70} height={190 * e} rx={6} fill={col} />
        {dr("M-75,-20 C-60,-120 40,-170 70,-150", rp(t, b[0] + 0.4, 0.5), "#fff", 3, { strokeDasharray: undefined })}<line x1={-140} x2={140} y1={60} y2={60} stroke={W(0.5)} /></g>;
      case 1: { const pts = Array.from({ length: 31 }, (_, k) => [-130 + k * (260 / 30), 60 - Math.log(1 + k * 0.6) * 60] as P2); const u = ((t * 0.35) % 1); const k = Math.round(lerp(30, 4, u));
        return <g>{dr(pth(pts), e, col, 4, { strokeDasharray: undefined })}<circle cx={pts[k][0]} cy={pts[k][1]} r={12} fill="#fff" opacity={e} /><line x1={-140} x2={140} y1={60} y2={60} stroke={W(0.5)} /></g>; }
      case 2: { const pts = Array.from({ length: 7 }, (_, k) => [-120 + k * 40, -110 + Math.sqrt(k) * 60] as P2);
        return <g>{pts.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={k ? 9 : 14} fill={k ? col : "#fff"} opacity={rp(t, b[2] + k * 0.08, 0.2)} />)}{dr(pth(pts), e, col, 2.5, { strokeDasharray: undefined, strokeOpacity: 0.6 })}<line x1={-140} x2={140} y1={60} y2={60} stroke={W(0.5)} /></g>; }
      default: { const w = walk(77, 40, 1, 0.25).map((v, k) => [-130 + k * 6.6, -40 - v * 7] as P2);
        return <g>{dr(pth(w), e, "#fff", 3, { strokeDasharray: undefined })}{[8, 18, 28, 38].map((k, j) => { const f = ((t * 0.8 + j * 0.25) % 1); return <circle key={k} cx={w[k][0]} cy={w[k][1] + 20 + f * 90} r={8} fill={col} opacity={e * (1 - f)} />; })}<line x1={-140} x2={140} y1={60} y2={60} stroke={W(0.5)} /></g>; }
    } };
  return <Svg>{xs.map((x, i) => { const e = rp(t, b[i], 0.6, EIO); return <g key={i} opacity={e} transform={`translate(${x},${y + (1 - e) * 30})`}>
    <circle r={180} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />{glyph(i, e)}<Tag x={0} y={230} s={names[i]} size={28} /></g>; })}</Svg>;
};

// ═════════ 11 · A premium in all of them: four cumulative carry paths, all ending above zero; four checks.  b = [all]
const CP = [0, 1, 2, 3].map((k) => walk(300 + k, 140, 1, 0.3 + k * 0.04));
export const PremiumAll: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cols = [GOLD, TEAL, LILAC, POS]; const names = ["currencies", "bonds", "commodities", "stock indexes"]; const yb = 760;
  return <Svg>
    <line x1={220} x2={1600} y1={yb} y2={yb} stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 8" /><Lb x={200} y={yb + 9} s="0" a="end" size={26} />
    {CP.map((w, k) => { const mx = Math.max(...CP.map((c) => Math.max(...c))); void mx; const pts = w.map((v, i) => [220 + i * 9.6, yb - (v / w[w.length - 1]) * (480 - k * 70)] as P2); const s = upto(pts, rp(t, 0.1 + k * 0.25, 1.6, EIO)); const h = s[s.length - 1]; const ck = rp(t, b + k * 0.12, 0.4, EIO);
      return <g key={k}><path d={pth(s)} fill="none" stroke={cols[k]} strokeWidth={3.5} strokeLinejoin="round" /><circle cx={h[0]} cy={h[1]} r={8} fill={cols[k]} />
        <g opacity={ck} transform={`translate(${h[0] + 40},${h[1]}) scale(${ck})`}><circle r={22} fill={POS} /><path d="M-10,1 L-2,9 L11,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>
        <Lb x={h[0] + 76} y={h[1] + 9} s={names[k]} a="start" size={26} c={cols[k]} o={rp(t, 1.6 + k * 0.2)} /></g>; })}
  </Svg>;
};

// ═════════ 12 · Crypto just pays it louder: four quiet waveforms and one loud one.  b = [louder]
export const Louder: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cols = [GOLD, TEAL, LILAC, POS]; const loud = rp(t, b, 0.7, EIO);
  const wave = (y: number, A: number, f: number, ph: number) => pth(Array.from({ length: 160 }, (_, k) => { const x = 320 + k * 9; return [x, y + A * Math.sin(k * f + ph - t * 5) * Math.sin((k / 159) * Math.PI)] as P2; }));
  return <Svg>
    {cols.map((c, k) => <path key={k} d={wave(200 + k * 105, 14, 0.22 + k * 0.03, k)} fill="none" stroke={c} strokeWidth={3} opacity={rp(t, k * 0.1, 0.3) * 0.8} />)}
    <path d={wave(720, lerp(14, 150, loud), 0.2, 0)} fill="none" stroke={C.peach} strokeWidth={5} opacity={rp(t, 0.3)} />
    <Tag x={200} y={720} s="crypto" bg={C.peach} size={30} o={rp(t, 0.3)} />
    {[0, 1, 2].map((k) => { const f = ((t * 0.9 + k / 3) % 1); return <path key={k} d={`M${1780 + f * 60},${720 - 60 - f * 50} A${80 + f * 60},${80 + f * 60} 0 0 1 ${1780 + f * 60},${720 + 60 + f * 50}`} fill="none" stroke={C.peach} strokeWidth={3} opacity={loud * (1 - f)} />; })}
  </Svg>;
};
