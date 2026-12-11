// carry2 · 11_verdict (2026) — native figures. Every printed value is SRC / EQUITY_YE / narration / pure math;
// illustrative shapes (paths, drawdown traces) carry no numbers except the exact SRC value at its exact point.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, fmt, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl, pol, wedge } from "../../gpt2/figs/A12";
import { LogoAt } from "../../gpt2/media";
import { SRC, EQUITY_YE, EQUITY_PATH } from "../data";
import { Coin } from "./01";

export const W = (a: number) => `rgba(255,255,255,${a})`;
type Pt = readonly [number, number];
const TAU = Math.PI * 2;

// ── real dates of the 9 exact year-end points (27 Nov 2019 … 18 Oct 2026)
export const DATES = [2019 + 330 / 365, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2026 + 291 / 365];
export const pathDate = (i: number) => { const s = Math.min(7, Math.floor(i / 48)); const u = i >= 48 * 8 ? 1 : (i % 48) / 48; return lerp(DATES[s], DATES[s + 1], u); };
const FULL = SRC.tbills.slice(0, 6); // 2020..2025 full years: [year, trade, tbill]
const YTD_TB = SRC.tbills[6][2]; // 3.7 (2026 YTD T-bill)

/** Isometric prism (a bar with depth). */
export const Prism: React.FC<{ x: number; y: number; w: number; h: number; d?: Pt; col?: string; o?: number; dash?: boolean }> = ({ x, y, w, h, d = [36, -20], col = POS, o = 1, dash }) => {
  const [dx, dy] = d; const top = `M${x},${y - h} L${x + w},${y - h} L${x + w + dx},${y - h + dy} L${x + dx},${y - h + dy} Z`;
  const side = `M${x + w},${y} L${x + w + dx},${y + dy} L${x + w + dx},${y + dy - h} L${x + w},${y - h} Z`;
  if (dash) return <g opacity={o} fill="none" stroke={col} strokeWidth={2.5} strokeDasharray="7 6"><rect x={x} y={y - h} width={w} height={h} /><path d={side} /><path d={top} /></g>;
  return <g opacity={o}><path d={side} fill={col} fillOpacity={0.32} stroke={col} strokeWidth={1.5} /><rect x={x} y={y - h} width={w} height={h} fill={col} fillOpacity={0.55} stroke={col} strokeWidth={1.5} /><path d={top} fill={col} fillOpacity={0.9} /></g>;
};

// ═════════ seven · "Seven years, every fee": a 7-turn Archimedean spiral of time; 314 rebalance-fee ticks land on it.
const FEES = (() => { const q = rng(314); return Array.from({ length: SRC.rebalances }, () => q()).sort((a, b) => a - b); })();
export const SevenSpiral: React.FC<{ t: number; bE: number }> = ({ t, bE }) => {
  const cx = 860, cy = 480, r0 = 46, R = 400, turns = 7, b = (R - r0) / (turns * TAU); const draw = rp(t, 0.05, 1.5, EIO);
  const P = (u: number): Pt => { const th = u * turns * TAU; return pol(cx, cy, r0 + b * th, th - Math.PI / 2); };
  const pts = Array.from({ length: 900 }, (_, k) => P(k / 899));
  const nF = Math.round(FEES.length * rp(t, bE - 0.1, 0.8, EIO));
  return <Svg>
    <path d={pl(pts.slice(0, Math.max(2, Math.round(900 * draw))))} fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, k) => { const u = k / turns; const [x, y] = P(u); return <g key={k} opacity={c01((draw - u) * 8 + 0.2)}><circle cx={x} cy={y} r={k === 7 ? 9 : 5} fill={k === 7 ? C.peach : "#fff"} />
      {k > 0 && <Lb x={x + 12} y={y - 10} s={`${2019 + k}`} a="start" size={k === 7 ? 30 : 22} c={k === 7 ? "#fff" : W(0.6)} />}</g>; })}
    {FEES.slice(0, nF).map((u, i) => { const th = u * turns * TAU; const r = r0 + b * th; const a = th - Math.PI / 2; const [x0, y0] = pol(cx, cy, r - 11, a), [x1, y1] = pol(cx, cy, r + 11, a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={NEG} strokeWidth={2.4} opacity={i > nF - 8 ? 1 : 0.75} />; })}
    <Big x={cx} y={cy + 34} s="7" size={110} c="#fff" o={rp(t, 0.2)} />
    <g opacity={rp(t, bE - 0.1)}><Big x={1560} y={470} s={fmt(nF)} size={150} c={NEG} /><Pill x={1560} y={540} s="rebalances" bg={NEG} size={28} />
      <Lb x={1560} y={610} s="every fee paid" size={26} /></g>
  </Svg>;
};

// ═════════ final · "One dollar became 1.875": log-scale equity through the exact year-end points at their real dates,
//            the coin riding the curve showing each exact year-end balance; a logarithmic slide-rule on the right.
const LX = (d: number) => 230 + ((d - 2019.8) / 7.1) * 1240;
const LY = (v: number) => 800 - ((Math.log(v) - Math.log(0.95)) / (Math.log(2.0) - Math.log(0.95))) * 560;
const LPTS: Pt[] = EQUITY_PATH.map((v, i) => [LX(pathDate(i)), LY(v)] as Pt);
export const DollarLog: React.FC<{ t: number; b87: number }> = ({ t, b87 }) => {
  const p = rp(t, 0.15, Math.max(0.8, b87 - 0.05), EIO); const n = Math.max(2, Math.round(LPTS.length * p)); const tip = LPTS[n - 1]; const dNow = pathDate(n - 1);
  const k = DATES.reduce((a, d, i) => (d <= dNow + 1e-6 ? i : a), 0); const done = p > 0.999; const lab = done ? `$${SRC.final}` : `$${EQUITY_YE[k].toFixed(2)}`;
  const fin = rp(t, b87, 0.5);
  return <Svg>
    {[1, 1.25, 1.5, 1.75, 2].map((v) => <g key={v}><line x1={230} x2={1470} y1={LY(v)} y2={LY(v)} stroke={W(v === 1 ? 0.35 : 0.1)} strokeDasharray={v === 1 ? undefined : "3 9"} /><Lb x={210} y={LY(v) + 9} s={`$${v.toFixed(2)}`} a="end" size={24} c={W(0.55)} /></g>)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <g key={y}><line x1={LX(y)} x2={LX(y)} y1={800} y2={812} stroke={W(0.4)} /><Lb x={LX(y)} y={848} s={`${y}`} size={24} c={W(0.55)} /></g>)}
    <path d={pl(LPTS.slice(0, n))} fill="none" stroke={C.peach} strokeWidth={4.5} strokeLinejoin="round" />
    {DATES.map((d, i) => i < 8 && d <= dNow + 1e-6 && <circle key={i} cx={LX(d)} cy={LY(EQUITY_YE[i])} r={i === 8 ? 10 : 6} fill="#fff" />)}
    {/* slide rule: log scale 1 → 2 */}
    <g opacity={rp(t, 0.3)}>
      <line x1={1620} x2={1620} y1={LY(0.95)} y2={LY(2)} stroke={W(0.5)} strokeWidth={2} />
      {Array.from({ length: 21 }, (_, i) => 1 + i * 0.05).map((v, i) => <line key={i} x1={1620} x2={1620 + (i % 5 === 0 ? 34 : 16)} y1={LY(v)} y2={LY(v)} stroke={W(i % 5 === 0 ? 0.7 : 0.35)} strokeWidth={1.5} />)}
      <Lb x={1640} y={LY(2) - 26} s="ln $" c={C.peach} size={26} />
      <path d={`M${1610},${tip[1]} l-22,-12 l0,24 Z`} fill={C.peach} />
      <line x1={tip[0] + 60} x2={1600} y1={tip[1]} y2={tip[1]} stroke={C.peach} strokeOpacity={0.3} strokeDasharray="2 8" />
    </g>
    <Coin x={tip[0]} y={tip[1] - 2} r={56} t={t} s={lab} size={done ? 26 : 28} glow={fin} />
    <g opacity={fin}><Big x={LX(2024.2)} y={LY(SRC.final) - 110} s={`$${SRC.final}`} size={110} c={C.peach} /></g>
  </Svg>;
};

// ═════════ cagr · 9.5 %/yr: seven nested squares, each ×1.095 and turned — geometric growth.
export const Compound: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470; const v = SRC.cagr * rp(t, 0.1, 1.0, EIO);
  return <Svg>
    {Array.from({ length: 8 }, (_, k) => { const s = 190 * Math.pow(1 + SRC.cagr / 100, k * 1.6); const e = rp(t, 0.05 + k * 0.11, 0.4); const a = k * 7 + t * (k % 2 ? 3 : -3);
      return <rect key={k} x={cx - s / 2} y={cy - s / 2} width={s} height={s} fill="none" stroke={k === 7 ? C.peach : W(0.25 + k * 0.06)} strokeWidth={k === 7 ? 3 : 1.6} transform={`rotate(${a} ${cx} ${cy})`} opacity={e} />; })}
    <Big x={cx} y={cy + 50} s={`${v.toFixed(1)}%`} size={160} c={C.peach} />
    <Lb x={cx} y={cy + 110} s="per year" size={30} c="#fff" o={rp(t, 0.3)} />
    <Lb x={cx} y={885} s="(1 + r)ᵗ ,  r = 0.095" size={40} c="#fff" o={rp(t, 0.6)} />
  </Svg>;
};

// ═════════ dd / btc · polar underwater ("sonar"): time runs round the dial, depth points inward.
//            dd: zoomed scale, the dollar's worst −1.2 %; btc: the scale opens to −80 % and Bitcoin dives to −77 %.
const ddRaw = (() => { let m = -1; return EQUITY_PATH.map((v) => { m = Math.max(m, v); return v / m - 1; }); })();
const ddMin = Math.min(...ddRaw); const DD = ddRaw.map((d) => (d / ddMin) * SRC.maxDD);
const DD_ARG = DD.indexOf(Math.min(...DD));
const BTCK: Pt[] = [[2019.9, -8], [2020.05, -4], [2020.2, -52], [2020.45, -22], [2020.85, 0], [2021.15, -3], [2021.3, 0], [2021.55, -50], [2021.86, 0], [2022.2, -40], [2022.45, -66], [2022.88, SRC.btcDD], [2023.3, -50], [2023.8, -40], [2024.2, 0], [2024.6, -24], [2024.95, 0], [2025.3, -28], [2025.7, -6], [2026.1, -32], [2026.4, -22], [2026.8, -30]];
const BTC = (() => { const q = rng(77); return Array.from({ length: 300 }, (_, i) => { const d = lerp(DATES[0], DATES[8], i / 299); let j = 0; while (j < BTCK.length - 2 && BTCK[j + 1][0] < d) j++;
  const [d0, v0] = BTCK[j], [d1, v1] = BTCK[j + 1]; const u = c01((d - d0) / (d1 - d0)); const s = (1 - Math.cos(Math.PI * u)) / 2; const v = lerp(v0, v1, s);
  return [d, Math.min(0, Math.max(SRC.btcDD, v + (v < -2 ? (q() - 0.5) * 5 : 0)))] as Pt; }); })();
const BTC_ARG = (() => { let k = 0; BTC.forEach((p, i) => { if (Math.abs(p[0] - 2022.88) < Math.abs(BTC[k][0] - 2022.88)) k = i; }); return k; })();
BTC[BTC_ARG] = [BTC[BTC_ARG][0], SRC.btcDD];
export const Sonar: React.FC<{ t: number; mode: "dd" | "btc"; b: number }> = ({ t, mode, b }) => {
  const cx = 960, cy = 480, R = 380; const btc = mode === "btc"; const open = btc ? rp(t, 0.15, 1.1, EIO) : 0;
  const S = Math.exp(lerp(Math.log(1.6), Math.log(82), open)); // depth (in %) at the inner limit
  const rr = (d: number) => R * (1 - 0.86 * c01(-d / S));
  const th = (d: number) => -Math.PI / 2 + TAU * (0.02 + 0.96 * (d - DATES[0]) / (DATES[8] - DATES[0]));
  const sw = btc ? 1 : rp(t, 0.1, 1.5, EIO); const bsw = btc ? rp(t, 0.5, 1.6, EIO) : 0;
  const dPts = DD.map((d, i) => [pathDate(i), d] as Pt).filter((p) => (p[0] - DATES[0]) / (DATES[8] - DATES[0]) <= sw + 1e-6);
  const area = (pts: Pt[]) => pts.length < 2 ? "" : `${pl(pts.map(([d, v]) => pol(cx, cy, rr(v), th(d))))} ${pl(pts.slice().reverse().map(([d]) => pol(cx, cy, R, th(d)))).replace(/^M/, "L")} Z`;
  const bPts = BTC.filter((p) => (p[0] - DATES[0]) / (DATES[8] - DATES[0]) <= bsw + 1e-6);
  const armA = th(lerp(DATES[0], DATES[8], btc ? bsw : sw));
  const rings = btc ? [-20, -40, -60, -80] : [-0.5, -1.0, -1.5];
  const [mx, my] = pol(cx, cy, rr(DD[DD_ARG]), th(pathDate(DD_ARG)));
  const [bx, by] = pol(cx, cy, rr(SRC.btcDD), th(BTC[BTC_ARG][0]));
  return <><Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(127,209,217,0.05)" stroke="#fff" strokeWidth={3} />
    {rings.map((d) => rr(d) > R * 0.12 && <g key={d} opacity={btc ? rp(t, 0.6) : 1}><circle cx={cx} cy={cy} r={rr(d)} fill="none" stroke={W(0.16)} strokeDasharray="3 8" />
      <Lb x={cx + 8} y={cy - rr(d) + 26} s={`${d}%`} a="start" size={22} c={W(0.5)} /></g>)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => { const [x0, y0] = pol(cx, cy, R, th(y)), [x1, y1] = pol(cx, cy, R + 16, th(y)), [lx, ly] = pol(cx, cy, R + 46, th(y));
      return <g key={y}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.6)} strokeWidth={2} /><Lb x={lx} y={ly + 8} s={`${y}`} size={22} c={W(0.6)} /></g>; })}
    {/* radar arm */}
    <line x1={cx} y1={cy} x2={pol(cx, cy, R, armA)[0]} y2={pol(cx, cy, R, armA)[1]} stroke={btc ? NEG : C.peach} strokeWidth={2} opacity={0.6 * (1 - (btc ? rp(t, 2.2) : rp(t, 1.7)))} />
    {bPts.length > 1 && <path d={area(bPts)} fill={NEG} fillOpacity={0.28} stroke={NEG} strokeWidth={2.5} strokeLinejoin="round" />}
    {dPts.length > 1 && <path d={area(dPts)} fill={C.peach} fillOpacity={0.35} stroke={C.peach} strokeWidth={2.5} strokeLinejoin="round" />}
    {!btc && <g opacity={rp(t, b)}><circle cx={mx} cy={my} r={9} fill="#fff" /><line x1={mx} y1={my} x2={cx} y2={cy + 60} stroke={W(0.4)} strokeDasharray="3 6" />
      <Big x={cx} y={cy + 175} s={`${SRC.maxDD}%`.replace("-", "−")} size={110} c={C.peach} /><Pill x={cx} y={cy + 225} s="worst drawdown" size={26} /></g>}
    {btc && <g opacity={1 - rp(t, 0.1, 0.5)}><Big x={cx} y={cy + 175} s={`${SRC.maxDD}%`.replace("-", "−")} size={120} c={C.peach} /></g>}
    {btc && <g opacity={rp(t, 0.9)}><Pill x={cx + R + 120} y={cy - 300} s={`$1 · ${SRC.maxDD}%`.replace("-", "−")} bg={C.peach} size={26} /></g>}
    {btc && <g opacity={rp(t, b)}><circle cx={bx} cy={by} r={10} fill="#fff" /><circle cx={bx} cy={by} r={10 + 30 * rp(t, b, 0.8)} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - rp(t, b, 0.8)} />
      <line x1={bx} y1={by} x2={1420} y2={cy + 120} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" />
      <Big x={1440} y={cy + 160} s={`${SRC.btcDD}%`.replace("-", "−")} size={120} c={NEG} a="start" /></g>}
    {!btc && <Coin x={cx} y={cy} r={52} t={t} s="$" size={42} o={rp(t, 0.1)} />}
  </Svg>{btc && <LogoAt slug="bitcoin" t={t} at={0.2} x={cx} y={cy} h={78} />}</>;
};

// ═════════ every · "Every single year positive": eight sign coins flip from ? to +.
export const SignFlip: React.FC<{ t: number }> = ({ t }) => {
  const y = 450; const step = 1.4 / 8;
  return <Svg>
    <line x1={160} x2={1760} y1={y} y2={y} stroke={W(0.2)} strokeDasharray="4 10" />
    {SRC.years.map(([yr], i) => { const x = 245 + i * 204; const f = rp(t, 0.1 + i * step, 0.3, EIO); const sx = Math.abs(Math.cos(Math.PI * f)); const plus = f >= 0.5;
      return <g key={yr}><g transform={`translate(${x},${y}) scale(${Math.max(0.04, sx)},1)`}>
        <circle r={78} fill={plus ? POS : "rgba(4,9,13,0.5)"} fillOpacity={plus ? 0.2 : 1} stroke={plus ? POS : W(0.4)} strokeWidth={3} />
        {plus ? <path d="M-30,0 L30,0 M0,-30 L0,30" stroke={POS} strokeWidth={10} strokeLinecap="round" /> : <text y={22} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>}</g>
        {plus && <circle cx={x} cy={y} r={78 + 50 * rp(t, 0.25 + i * step, 0.6)} fill="none" stroke={POS} strokeWidth={2} opacity={1 - rp(t, 0.25 + i * step, 0.6)} />}
        <Lb x={x} y={y + 140} s={yr.replace("2026 YTD", "2026")} size={28} c={plus ? "#fff" : W(0.5)} /></g>; })}
    <Big x={960} y={790} s="sgn(r) = +1" size={72} c={C.peach} o={rp(t, 1.4)} />
  </Svg>;
};

// ═════════ a/b · 2020 & 2021, the euphoric years: two giant isometric prisms.
export const Euphoria: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const base = 820, k = 16.5; const ys: [string, number, number][] = [["2020", SRC.years[1][1], 560], ["2021", SRC.years[2][1], 1120]];
  return <Svg>
    <defs><radialGradient id="eu11-g" cx="50%" cy="60%" r="50%"><stop offset="0" stopColor={GOLD} stopOpacity={0.22} /><stop offset="1" stopColor={GOLD} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={960} cy={560} rx={760} ry={420} fill="url(#eu11-g)" opacity={rp(t, b[0])} />
    {[0, 10, 20, 30].map((v) => <g key={v}><line x1={330} x2={1600} y1={base - v * k} y2={base - v * k} stroke={W(v ? 0.1 : 0.4)} strokeDasharray={v ? "3 9" : undefined} /><Lb x={310} y={base - v * k + 9} s={`${v}%`} a="end" size={24} c={W(0.5)} /></g>)}
    {ys.map(([yr, v, x], i) => { const g = rp(t, b[i] - 0.25, 0.9, EIO); const h = v * k * g; const top = base - h - 30;
      return <g key={yr}>
        <Prism x={x} y={base} w={240} h={Math.max(1, h)} d={[70, -40]} col={POS} />
        {Array.from({ length: Math.floor(h / 14) }, (_, j) => <line key={j} x1={x} x2={x + 240} y1={base - 7 - j * 14} y2={base - 7 - j * 14} stroke="#04090D" strokeOpacity={0.25} />)}
        <Big x={x + 155} y={top - 30} s={(v * g).toFixed(1)} size={130} c="#fff" o={rp(t, b[i] - 0.2, 0.3)} />
        <Lb x={x + 120} y={base + 52} s={yr} size={34} c="#fff" o={rp(t, b[i] - 0.4, 0.3)} />
      </g>; })}
    <Pill x={960} y={140} s="euphoria" bg={GOLD} size={30} o={rp(t, b[1] + 0.3)} />
  </Svg>;
};

// ═════════ c · 2022: a tiny prism on the same scale, read through a ×10 loupe — still above zero.
export const Loupe: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const base = 760, k = 16.5, x = 560, v = SRC.years[3][1]; const g = rp(t, 0.1, 0.5); const L = rp(t, 0.5, 0.7, EIO); const lx = 1260, ly = 420, LR = 290, M = 10;
  return <Svg>
    <defs><clipPath id="lp11-c"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    <line x1={200} x2={900} y1={base} y2={base} stroke={W(0.45)} />
    {[[260, SRC.years[1][1]], [400, SRC.years[2][1]]].map(([xx, vv]) => <Prism key={xx} x={xx} y={base} w={90} h={vv * k} d={[28, -16]} col={W(0.5)} dash o={0.5} />)}
    <Prism x={x} y={base} w={90} h={Math.max(1, v * k * g)} d={[28, -16]} col={POS} />
    <Lb x={x + 45} y={base + 46} s="2022" size={32} c="#fff" />
    <g opacity={L}>
      <circle cx={x + 55} cy={base - 12} r={44} fill="none" stroke="#fff" strokeWidth={2} />
      <line x1={x + 55 + 31} y1={base - 12 - 31} x2={lx - LR * 0.72} y2={ly + LR * 0.69} stroke={W(0.35)} strokeDasharray="3 6" />
      <line x1={x + 55 + 31} y1={base - 12 + 31} x2={lx - LR * 0.2} y2={ly + LR * 0.98} stroke={W(0.35)} strokeDasharray="3 6" />
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.55)" />
      <g clipPath="url(#lp11-c)">
        {[0, 0.5, 1, 1.5].map((vv) => <g key={vv}><line x1={lx - LR} x2={lx + LR} y1={ly + 150 - vv * k * M} y2={ly + 150 - vv * k * M} stroke={W(vv ? 0.14 : 0.6)} strokeWidth={vv ? 1.5 : 3} strokeDasharray={vv ? "4 8" : undefined} />
          <Lb x={lx - LR + 30} y={ly + 150 - vv * k * M - 8} s={`${vv}%`} a="start" size={22} c={W(0.5)} /></g>)}
        <Prism x={lx - 60} y={ly + 150} w={140} h={v * k * M * rp(t, b - 0.3, 0.7, EIO)} d={[50, -28]} col={POS} />
      </g>
      <circle cx={lx} cy={ly} r={LR} fill="none" stroke="#fff" strokeWidth={5} />
      <line x1={lx + LR * 0.72} y1={ly + LR * 0.72} x2={lx + LR * 0.72 + 120} y2={ly + LR * 0.72 + 120} stroke="#fff" strokeWidth={16} strokeLinecap="round" />
      <Lb x={lx + LR - 10} y={ly - LR + 20} s="×10" size={36} c={C.peach} a="start" />
    </g>
    <Big x={lx + LR + 30} y={ly + 40} s={`+${v}`} size={110} c={POS} a="start" o={rp(t, b, 0.4)} />
  </Svg>;
};

// ═════════ d · the full isometric skyline of years; 2023, 2024, 2025 land on their words.
export const Skyline: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const base = 800, k = 15.5; const at = [0.05, 0.1, 0.15, 0.2, b[0], b[1], b[2]];
  return <Svg>
    <line x1={160} x2={1780} y1={base} y2={base} stroke={W(0.45)} />
    {SRC.years.map(([yr, v], i) => { const x = 210 + i * 196; const ytd = i === 7; const g = ytd ? 0 : rp(t, at[i] - 0.15, 0.6, EIO); const lit = i >= 4 && !ytd ? rp(t, at[i] - 0.15, 0.4) : 1;
      return <g key={yr}>
        {ytd ? <Prism x={x} y={base} w={110} h={80} d={[36, -20]} col={W(0.35)} dash /> : <Prism x={x} y={base} w={110} h={Math.max(1, v * k * g)} d={[36, -20]} col={i === 0 ? W(0.7) : POS} o={0.4 + 0.6 * lit} />}
        {!ytd && <Big x={x + 72} y={base - v * k * g - 44} s={v.toFixed(1)} size={i >= 4 ? 70 : 54} c={i >= 4 ? "#fff" : W(0.75)} o={g} />}
        {i >= 4 && !ytd && <circle cx={x + 72} cy={base - v * k - 70} r={40 + 60 * rp(t, at[i], 0.7)} fill="none" stroke={POS} strokeWidth={2} opacity={1 - rp(t, at[i], 0.7)} />}
        <Lb x={x + 55} y={base + 44} s={yr.replace(" YTD", "")} size={26} c={W(0.7)} />
      </g>; })}
    <Lb x={210 + 35} y={base + 80} s="* 5 weeks" size={20} c={W(0.45)} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ e · 2026 so far: a partial-year dial (1 Jan → 18 Oct) and +1.2.
export const YtdDial: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 300; const frac = 291 / 365; const sw = rp(t, 0.1, 1.2, EIO); const a0 = -Math.PI / 2, a1 = a0 + TAU * frac * sw;
  const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeWidth={14} strokeDasharray="2 10" />
    <path d={wedge(cx, cy, R - 7, R + 7, a0, Math.max(a0 + 0.001, a1))} fill={C.peach} />
    {M.map((m, i) => { const a = a0 + (i + 0.5) / 12 * TAU; const [x, y] = pol(cx, cy, R + 52, a); const [x0, y0] = pol(cx, cy, R + 14, a0 + i / 12 * TAU), [x1, y1] = pol(cx, cy, R + 30, a0 + i / 12 * TAU);
      return <g key={i}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={2} /><Lb x={x} y={y + 9} s={m} size={26} c={i < 10 ? "#fff" : W(0.4)} /></g>; })}
    {sw > 0.98 && <g><circle cx={pol(cx, cy, R, a1)[0]} cy={pol(cx, cy, R, a1)[1]} r={14} fill="#fff" /><Pill x={pol(cx, cy, R + 120, a1)[0] - 40} y={pol(cx, cy, R + 120, a1)[1]} s={SRC.end} size={26} /></g>}
    <Big x={cx} y={cy + 40} s={`+${SRC.years[7][1]}`} size={170} c={POS} o={rp(t, b - 0.1, 0.4)} />
    <Pill x={cx} y={cy + 110} s="2026 YTD" size={28} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ shape · a fan of yearly slopes from one origin (angle ∝ the year's return) with a protractor: steep = euphoric (gold).
export const SlopeFan: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ox = 330, oy = 800, L = 1250; const ys = SRC.years.slice(1);
  return <Svg>
    {[0, 15, 30, 45, 60, 75, 90].map((d) => { const a = -d * Math.PI / 180; const [x0, y0] = pol(ox, oy, 360, a), [x1, y1] = pol(ox, oy, 380, a), [lx, ly] = pol(ox, oy, 410, a);
      return <g key={d} opacity={rp(t, 0.1)}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={2} /><Lb x={lx} y={ly + 8} s={`${d}°`} size={20} c={W(0.45)} /></g>; })}
    <path d={`M${ox + 370},${oy} A370,370 0 0 0 ${ox},${oy - 370}`} fill="none" stroke={W(0.25)} strokeWidth={1.5} />
    <line x1={ox - 40} x2={ox + L + 80} y1={oy} y2={oy} stroke={W(0.4)} />
    {ys.map(([yr, v], i) => { const a = -Math.atan(v / 8); const d = rp(t, 0.1 + i * 0.12, 0.7, EIO); const eu = i < 2; const lit = eu ? rp(t, b[0], 0.5) : 0;
      const len = Math.min(L, (oy - 150) / Math.max(0.01, Math.sin(-a))); if (yr === "2022") return null; const [x, y] = pol(ox, oy, len * d, a); const col = eu ? (lit > 0 ? GOLD : "#fff") : TEAL;
      return <g key={yr}><line x1={ox} y1={oy} x2={x} y2={y} stroke={col} strokeWidth={eu ? 3 + 4 * lit : 3} strokeLinecap="round" opacity={eu ? 0.6 + 0.4 * lit : 0.75} />
        <circle cx={x} cy={y} r={6} fill={col} />
        <Lb x={x + 14} y={y + 8} s={yr === "2026 YTD" ? "2022 · 2026" : yr} a="start" size={24} c={eu ? (lit > 0 ? GOLD : "#fff") : W(0.7)} o={d} /></g>; })}
    <Pill x={760} y={170} s="euphoric" bg={GOLD} size={30} o={rp(t, b[1])} />
    <circle cx={ox} cy={oy} r={10} fill="#fff" />
    <Lb x={ox} y={oy + 50} s="θ ∝ r" size={30} c={C.peach} />
  </Svg>;
};

// ═════════ flat · two spirit levels: the euphoric slope (bubble pinned) vs the sober one (bubble almost centred).
const Vial: React.FC<{ cx: number; cy: number; ang: number; bub: number; col: string; o: number }> = ({ cx, cy, ang, bub, col, o }) =>
  <g opacity={o} transform={`rotate(${ang} ${cx} ${cy})`}>
    <rect x={cx - 420} y={cy - 46} width={840} height={92} rx={46} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
    <line x1={cx - 60} x2={cx - 60} y1={cy - 46} y2={cy + 46} stroke={W(0.5)} strokeWidth={2} /><line x1={cx + 60} x2={cx + 60} y1={cy - 46} y2={cy + 46} stroke={W(0.5)} strokeWidth={2} />
    <ellipse cx={cx + bub} cy={cy} rx={52} ry={28} fill={col} fillOpacity={0.55} stroke="#fff" strokeWidth={2} />
  </g>;
export const Levels: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const e1 = rp(t, 0.05, 0.6, EIO), e2 = rp(t, b - 0.2, 0.9, EIO);
  return <Svg>
    <Vial cx={960} cy={330} ang={-14 * e1} bub={lerp(0, 330, rp(t, 0.2, 0.8, EIO))} col={GOLD} o={e1} />
    <Vial cx={960} cy={690} ang={-1.5 * e2} bub={lerp(330, 24, e2) + 4 * Math.sin(t * 3)} col={TEAL} o={0.3 + 0.7 * e2} />
    <Pill x={300} y={250} s="euphoric" bg={GOLD} size={30} o={e1} />
    <Pill x={300} y={610} s="sober" bg={TEAL} size={30} o={e2} />
    <Lb x={1560} y={260} s="2020 · 2021" size={28} c={GOLD} o={e1} /><Lb x={1560} y={620} s="2023 → 2026" size={28} c={TEAL} o={e2} />
  </Svg>;
};

// ═════════ four · log–log scatter: x = T-bill, y = the trade, diagonal y = x. Above = beat cash. 4 of 6 full years.
export const TbillScatter: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 420, X1 = 1180, Y0 = 840, Y1 = 120; const lo = Math.log10(0.05), hi = Math.log10(50);
  const X = (v: number) => lerp(X0, X1, (Math.log10(v) - lo) / (hi - lo)), Y = (v: number) => lerp(Y0, Y1, (Math.log10(v) - lo) / (hi - lo));
  const dg = rp(t, 0.1, 0.8, EIO);
  return <Svg>
    <path d={`M${X0},${Y0} L${X1},${Y1} L${X0},${Y1} Z`} fill={POS} opacity={0.07 * dg} /><path d={`M${X0},${Y0} L${X1},${Y1} L${X1},${Y0} Z`} fill={NEG} opacity={0.07 * dg} />
    <rect x={X0} y={Y1} width={X1 - X0} height={Y0 - Y1} fill="none" stroke={W(0.3)} />
    {[0.1, 1, 10].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={Y0} y2={Y1} stroke={W(0.08)} /><line x1={X0} x2={X1} y1={Y(v)} y2={Y(v)} stroke={W(0.08)} />
      <Lb x={X(v)} y={Y0 + 36} s={`${v}%`} size={24} c={W(0.55)} /><Lb x={X0 - 14} y={Y(v) + 8} s={`${v}%`} size={24} c={W(0.55)} a="end" /></g>)}
    <line x1={X0} y1={Y0} x2={lerp(X0, X1, dg)} y2={lerp(Y0, Y1, dg)} stroke="#fff" strokeWidth={2.5} strokeDasharray="8 8" />
    <Lb x={X1 - 20} y={Y1 + 50} s="y = x" size={30} c="#fff" a="end" o={dg} />
    <Lb x={(X0 + X1) / 2} y={Y0 + 80} s="T-bill" size={28} c="#fff" /><Lb x={X0 - 90} y={(Y0 + Y1) / 2} s="trade" size={28} c={C.peach} />
    {FULL.map(([yr, tr, tb], i) => { const e = rp(t, 0.4 + i * 0.15, 0.4); const win = tr > tb; const x = X(tb), y = Y(tr); const lw = rp(t, b + 0.1 * i, 0.4);
      return <g key={yr} opacity={e}><circle cx={x} cy={y} r={14 + 4 * lw} fill={win ? POS : NEG} />
        <line x1={x} y1={y} x2={x} y2={Y(tb)} stroke={win ? POS : NEG} strokeWidth={2} strokeDasharray="3 5" opacity={0.7} />
        <Lb x={x + (yr === "2023" ? -24 : 24)} y={y + (yr === "2024" ? -18 : yr === "2023" ? 30 : 8)} s={yr} a={yr === "2023" ? "end" : "start"} size={24} c="#fff" /></g>; })}
    <g opacity={rp(t, b, 0.5)}><Big x={1530} y={500} s={`${SRC.beat}/${SRC.fullYears}`} size={200} c={POS} /><Lb x={1530} y={570} s="full years above" size={28} c="#fff" /></g>
  </Svg>;
};

// ═════════ losing · 2026 YTD: two concentric gauge arcs, the trade 1.2 vs T-bills 3.7, the shortfall shaded.
export const YtdRace: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 520, R1 = 330, R2 = 240, A0 = Math.PI * 0.75, SPAN = Math.PI * 1.5, MAX = 5; const ang = (v: number) => A0 + SPAN * v / MAX;
  const tr = SRC.years[7][1] * rp(t, b[0] - 0.1, 0.7, EIO), tb = YTD_TB * rp(t, b[1] - 0.6, 0.9, EIO); const gap = rp(t, b[1] + 0.4, 0.6);
  return <Svg>
    {[0, 1, 2, 3, 4, 5].map((v) => { const [x0, y0] = pol(cx, cy, R1 + 30, ang(v)), [x1, y1] = pol(cx, cy, R1 + 48, ang(v)), [lx, ly] = pol(cx, cy, R1 + 80, ang(v));
      return <g key={v}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.6)} strokeWidth={2} /><Lb x={lx} y={ly + 9} s={`${v}%`} size={24} c={W(0.55)} /></g>; })}
    {[R1, R2].map((r) => <path key={r} d={wedge(cx, cy, r - 14, r + 14, A0, A0 + SPAN)} fill={W(0.06)} />)}
    {gap > 0 && <path d={wedge(cx, cy, R2 + 18, R1 - 18, ang(SRC.years[7][1]), ang(YTD_TB))} fill={NEG} opacity={0.22 * gap} />}
    {tr > 0.01 && <path d={wedge(cx, cy, R1 - 14, R1 + 14, A0, ang(tr))} fill={NEG} />}
    {tb > 0.01 && <path d={wedge(cx, cy, R2 - 14, R2 + 14, A0, ang(tb))} fill="#fff" />}
    <g opacity={rp(t, b[0])}><Big x={pol(cx, cy, R1 + 150, ang(SRC.years[7][1]))[0]} y={pol(cx, cy, R1 + 150, ang(SRC.years[7][1]))[1] + 30} s={`${SRC.years[7][1]}`} size={96} c={NEG} /></g>
    <g opacity={rp(t, b[1])}><Big x={cx} y={cy + 40} s={`${YTD_TB}`} size={130} c="#fff" /><Pill x={cx} y={cy + 100} s="T-bill" size={28} /></g>
    <Pill x={pol(cx, cy, R1 + 150, ang(SRC.years[7][1]))[0]} y={pol(cx, cy, R1 + 150, ang(SRC.years[7][1]))[1] + 80} s="trade" bg={NEG} size={28} o={rp(t, b[0])} />
    <Pill x={cx} y={100} s="2026 YTD" size={30} o={rp(t, 0.1)} />
  </Svg>;
};

// ═════════ back · 100 payment arrows round a ring (to you, clockwise); 26 of them turn backwards.
const FLIP = (() => { const q = rng(26); const idx = Array.from({ length: 100 }, (_, i) => i).sort(() => q() - 0.5); return new Set(idx.slice(0, SRC.neg2026)); })();
export const Ring100: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 330; const order = [...FLIP].sort((a, c) => a - c);
  const nf = order.filter((_, j) => t > b + 0.1 + j * 0.06).length;
  return <><Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} />
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * TAU; const j = order.indexOf(i); const f = FLIP.has(i) ? rp(t, b + 0.1 + j * 0.06, 0.3, EIO) : 0;
      const e = rp(t, (i / 100) * 0.6, 0.3); const dir = Math.cos(Math.PI * f); const [x, y] = pol(cx, cy, R, a); const tx = -Math.sin(a) * dir, ty = Math.cos(a) * dir;
      const col = f > 0.5 ? NEG : POS; const L = 17;
      return <g key={i} opacity={e}><line x1={x - tx * L} y1={y - ty * L} x2={x + tx * L} y2={y + ty * L} stroke={col} strokeWidth={3.5} strokeLinecap="round" />
        <path d={`M${x + tx * L},${y + ty * L} l${(-tx * 9 + -ty * 7).toFixed(1)},${(-ty * 9 + tx * 7).toFixed(1)} M${x + tx * L},${y + ty * L} l${(-tx * 9 + ty * 7).toFixed(1)},${(-ty * 9 - tx * 7).toFixed(1)}`} stroke={col} strokeWidth={3} strokeLinecap="round" fill="none" /></g>; })}
    <Big x={cx} y={cy + 50} s={`${nf}%`} size={170} c={NEG} />
    <Pill x={cx} y={cy + 120} s="2026 · BTC payments" size={26} o={rp(t, 0.3)} />
  </Svg><LogoAt slug="bitcoin" t={t} at={0.2} x={cx} y={cy - 140} h={60} /></>;
};

// ═════════ ran backwards · longs ⇄ shorts: mint pulses longs → shorts (you), 26 % run back along the lower arc in coral.
const PULSE = (() => { const q = rng(126); return Array.from({ length: 40 }, () => q() < SRC.neg2026 / 100); })();
export const FlowFlip: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const L: Pt = [430, 480], R: Pt = [1490, 480]; const e = rp(t, 0.05, 0.5);
  const up = (u: number): Pt => [lerp(L[0], R[0], u), L[1] - Math.sin(Math.PI * u) * 260], dn = (u: number): Pt => [lerp(R[0], L[0], u), L[1] + Math.sin(Math.PI * u) * 260];
  const arc = (f: (u: number) => Pt) => pl(Array.from({ length: 60 }, (_, k) => f(k / 59)));
  return <Svg>
    <path d={arc(up)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={3} /><path d={arc(dn)} fill="none" stroke={NEG} strokeOpacity={0.35} strokeWidth={3} />
    {PULSE.map((neg, k) => { const ph = ((t * 0.45 + k / 40) % 1); const [x, y] = (neg ? dn : up)(ph); return <circle key={k} cx={x} cy={y} r={neg ? 11 : 8} fill={neg ? NEG : POS} opacity={e * Math.sin(Math.PI * ph)} />; })}
    <circle cx={L[0]} cy={L[1]} r={120} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={3 + 3 * rp(t, b[1])} />
    {Array.from({ length: 9 }, (_, k) => { const [x, y] = pol(L[0], L[1], 62, (k / 9) * TAU); return <g key={k}><circle cx={x} cy={y - 10} r={9} fill="#fff" opacity={0.75} /><path d={`M${x - 12},${y + 16} Q${x},${y - 4} ${x + 12},${y + 16}`} fill="#fff" opacity={0.75} /></g>; })}
    <Coin x={R[0]} y={R[1]} r={120} t={t} s="$" size={80} glow={rp(t, b[0])} />
    <Pill x={L[0]} y={L[1] + 170} s="longs" size={30} /><Pill x={R[0]} y={R[1] + 170} s="shorts · you" size={30} bg={C.peach} />
    <Big x={960} y={L[1] + 290} s={`${SRC.neg2026}%`} size={96} c={NEG} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ tax · "my numbers ignore taxes": the log equity curve and, under it, a dashed after-tax ghost with no number on it.
export const AfterTax: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const d = rp(t, 0.05, 0.6, EIO); const g = rp(t, b - 0.2, 1.0, EIO);
  const ghost: Pt[] = EQUITY_PATH.map((v, i) => [LX(pathDate(i)), LY(1 + (v - 1) * 0.72)] as Pt);
  return <Svg>
    {[1, 1.25, 1.5, 1.75, 2].map((v) => <line key={v} x1={230} x2={1470} y1={LY(v)} y2={LY(v)} stroke={W(v === 1 ? 0.35 : 0.08)} strokeDasharray={v === 1 ? undefined : "3 9"} />)}
    <path d={pl(LPTS)} fill="none" stroke={C.peach} strokeWidth={4.5} pathLength={1} strokeDasharray={`${d} 1`} />
    <Coin x={LPTS[LPTS.length - 1][0]} y={LPTS[LPTS.length - 1][1]} r={56} t={t} s={`$${SRC.final}`} size={26} o={d} />
    {g > 0 && <path d={`${pl(LPTS)} ${pl(ghost.slice().reverse()).replace(/^M/, "L")} Z`} fill={NEG} opacity={0.12 * g} />}
    <path d={pl(ghost)} fill="none" stroke={NEG} strokeWidth={3} strokeDasharray="10 10" opacity={g} />
    <g opacity={g}><Pill x={1560} y={ghost[ghost.length - 1][1] + 10} s="after tax" bg={NEG} size={28} /><Big x={1700} y={ghost[ghost.length - 1][1] + 30} s="?" size={110} c={NEG} a="start" /></g>
    <Lb x={1560} y={LPTS[LPTS.length - 1][1] - 70} s="before tax" size={26} c={C.peach} o={d} />
  </Svg>;
};

// ═════════ snacks · "a slice of every payment": a train of 8-hour payment pulses; a coral blade shaves the top off each one.
export const Shave: React.FC<{ t: number }> = ({ t }) => {
  const y0 = 700, N = 46; const blade = rp(t, 0.3, 0.4, EIO); const q = rng(8);
  const H = Array.from({ length: N }, () => 160 + q() * 260);
  const sweep = (t - 0.6) * 22;
  return <Svg>
    <line x1={120} x2={1800} y1={y0} y2={y0} stroke={W(0.45)} />
    {H.map((h, i) => { const x = 160 + i * 35.5; const cut = i < sweep ? 1 : 0; const sl = h * 0.22; const fly = cut ? c01((sweep - i) / 10) : 0;
      return <g key={i}><rect x={x} y={y0 - h + sl} width={18} height={h - sl} rx={3} fill={POS} opacity={0.85} />
        <rect x={x} y={y0 - h - fly * 120} width={18} height={sl} rx={3} fill={cut ? NEG : POS} opacity={cut ? 1 - 0.7 * fly : 0.85} transform={cut ? `rotate(${fly * 40} ${x + 9} ${y0 - h - fly * 120})` : undefined} /></g>; })}
    <g opacity={blade} transform={`translate(${lerp(-300, 0, blade) + c01(sweep / N) * 1640},0)`}>
      <path d={`M150,180 L150,${y0 + 20}`} stroke={NEG} strokeWidth={4} /><path d="M150,180 L190,215 L150,250 Z" fill={NEG} />
    </g>
    <Pill x={960} y={140} s="tax" bg={NEG} size={34} o={rp(t, 0.6)} />
    <Lb x={960} y={y0 + 60} s="every 8 h payment" size={28} c="#fff" o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ 15,107 · every payment is one dot on a receipt roll (Archimedean spiral); counter; then the popcorn arrives.
const ROLL = (() => { const out: Pt[] = []; const gap = 6.6, s = 4.8, r0 = 50; let th = 0; for (let i = 0; i < SRC.payments; i++) { const r = r0 + (gap / TAU) * th; out.push([r * Math.cos(th - Math.PI / 2), r * Math.sin(th - Math.PI / 2)]); th += s / r; } return out; })();
export const Roll15107: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 720, cy = 470; const n = Math.round(SRC.payments * rp(t, 0.05, Math.max(1.2, b - 0.3), (x) => x * (2 - x)));
  let d = ""; for (let i = 0; i < n; i++) { const [x, y] = ROLL[i]; d += `M${(cx + x - 1.6).toFixed(1)},${(cy + y - 1.6).toFixed(1)}h3.2v3.2h-3.2z`; }
  const pop = rp(t, b, 0.5); const bx = 1520, by = 640; const q = rng(9);
  const stripes = 6, tw = 250, bw = 180, top = by - 120, bot = by + 140;
  return <Svg>
    <path d={d} fill={C.peach} opacity={0.85} />
    <Big x={bx} y={250} s={fmt(n)} size={130} c="#fff" />
    <Pill x={bx} y={310} s="payments" size={28} />
    <g opacity={pop} transform={`translate(0,${(1 - pop) * 60})`}>
      {Array.from({ length: stripes }, (_, k) => { const xa = lerp(bx - tw / 2, bx + tw / 2, k / stripes), xb = lerp(bx - tw / 2, bx + tw / 2, (k + 1) / stripes); const ya = lerp(bx - bw / 2, bx + bw / 2, k / stripes), yb = lerp(bx - bw / 2, bx + bw / 2, (k + 1) / stripes);
        return <path key={k} d={`M${xa},${top} L${xb},${top} L${yb},${bot} L${ya},${bot} Z`} fill={k % 2 ? "#fff" : NEG} />; })}
      {Array.from({ length: 16 }, (_, k) => { const x = bx - 110 + q() * 220, y = top - 8 - q() * 50, r = 18 + q() * 12; const e = rp(t, b + 0.15 + k * 0.06, 0.25); return <circle key={k} cx={x} cy={y} r={r * e} fill={k % 3 ? "#FFF6E8" : GOLD} />; })}
      {Array.from({ length: 4 }, (_, k) => { const ph = ((t - b) * 0.9 + k * 0.25) % 1; const x = bx - 60 + k * 40; return t > b + 0.4 && <circle key={k} cx={x + ph * 30} cy={top - 60 - Math.sin(Math.PI * ph) * 90} r={13} fill="#FFF6E8" opacity={1 - ph * 0.5} />; })}
    </g>
  </Svg>;
};
