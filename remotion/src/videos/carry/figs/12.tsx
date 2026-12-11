// 12_works — native 1920×1080 figures: the sieve, the payment dipole, the leverage sankey, the order book (Jane Street),
// a pattern that dissolves, no forecast needed, crowd temperature (funding 2021 vs now), the one-number balance,
// the 30-day rent clock, the T-bill gauge, the now bar race, the part-2 exchange network, cross spread, risk, greedy rebuilt.
import React from "react";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, EIO, TEAL, GOLD } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl, pol } from "../../gpt2/figs/A12";
import { LogoAt } from "../../gpt2/media";
import { SRC, FUNDING90, EQUITY_PATH, EQUITY_YE } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
type Pt = readonly [number, number];
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mix = (a: string, b: string, u: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], c01(u)))).join(",")})`; };
const reflect = (x: number, a: number, b: number) => { const L = b - a; const m = (((x - a) % (2 * L)) + 2 * L) % (2 * L); return a + (m < L ? m : 2 * L - m); };
const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(Math.max(1e-9, r()))) * Math.cos(2 * Math.PI * r());

// ── what / found · "what actually works": 150 strategies spiral through three filter rings; one survives at the centre
const SV = (() => { const r = rng(121); const N = 150; return Array.from({ length: N }, (_, k) => { const a = k * 2.39996; const R0 = 330 + 150 * Math.sqrt((k + 1) / N);
  const q = r(); const die = k === 0 ? 3 : q < 0.42 ? 0 : q < 0.75 ? 1 : 2; return { a, R0, die, d: r() }; }); })();
const RINGS = [300, 200, 105], RLAB = ["fees", "slippage", "unseen data"];
export const Sieve: React.FC<{ t: number; bF: number }> = ({ t, bF }) => {
  const cx = 960, cy = 480; const win = rp(t, bF + 0.5, 0.6);
  return <Svg>
    {RINGS.map((R, i) => { const d = rp(t, 0.05 + i * 0.15, 0.7, EIO); return <g key={R}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="5 9" transform={`rotate(${-90 + t * (i % 2 ? 14 : -10)} ${cx} ${cy})`} opacity={d} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={NEG} strokeWidth={1.2} opacity={0.25 * d} />
      <Lb x={cx} y={cy - R - 14} s={RLAB[i]} size={24} c={W(0.7)} o={d * (1 - 0.6 * win)} /></g>; })}
    {SV.map((s, k) => {
      const surv = s.die === 3; const p = surv ? rp(t, 0.2, bF + 0.2, EIO) : rp(t, 0.15 + s.d * 0.7, 2.2, EIO);
      const Rd = surv ? 0 : RINGS[s.die]; const r = lerp(s.R0, 0, p); const ang = s.a + t * 0.12 + p * 1.6;
      if (!surv && r <= Rd) { const pd = (s.R0 - Rd) / s.R0; const q = c01((p - pd) / Math.max(0.05, 1 - pd) * 2.2); const [x, y] = pol(cx, cy, Rd, s.a + t * 0.12 + pd * 1.6);
        const yl = 850 - (k % 6) * 11; return <circle key={k} cx={x} cy={Math.min(yl, y + 620 * q * q)} r={6} fill={NEG} opacity={lerp(0.95, 0.55, q)} />; }
      const [x, y] = pol(cx, cy, r, ang); const o = rp(t, s.d * 0.3, 0.3);
      if (surv) return <g key={k}><circle cx={x} cy={y} r={lerp(8, 18, win)} fill={POS} />
        {win > 0 && [0, 0.4, 0.8].map((ph) => { const u = ((t - bF + ph) % 1.2) / 1.2; return <circle key={ph} cx={cx} cy={cy} r={20 + u * 160} fill="none" stroke={POS} strokeWidth={2.5} opacity={(1 - u) * 0.7 * win} />; })}</g>;
      return <circle key={k} cx={x} cy={y} r={5.5} fill="#fff" opacity={0.8 * o} />; })}
    <Big x={cx} y={cy + 55} s="?" size={160} c={C.peach} o={rp(t, 0.05) * (1 - rp(t, bF - 0.4, 0.5))} />
    <Pill x={cx} y={cy + 110} s="survives" bg={POS} o={win} size={30} />
    <Lb x={cx + 380} y={cy + 14} s="N → 1" size={48} c={C.peach} a="start" o={rp(t, bF)} />
  </Svg>;
};

// ── pays · "someone paying you for something": dipole field lines from the payer to you; payments flow along them
const DA: Pt = [600, 470], DB: Pt = [1320, 470];
const FL = (() => { const out: { p: Pt[]; hit: boolean }[] = []; const n = 24; for (let i = 0; i < n; i++) { const th = ((i + 0.5) / n) * Math.PI * 2; let x = DA[0] + Math.cos(th) * 30, y = DA[1] + Math.sin(th) * 30; const p: Pt[] = [[x, y]]; let hit = false;
  for (let s = 0; s < 1400; s++) { const ax = x - DA[0], ay = y - DA[1], bx = x - DB[0], by = y - DB[1]; const ra = Math.hypot(ax, ay) ** 3, rb = Math.hypot(bx, by) ** 3; let ex = ax / ra - bx / rb, ey = ay / ra - by / rb; const m = Math.hypot(ex, ey); ex /= m; ey /= m; x += ex * 6; y += ey * 6; p.push([x, y]);
    if (Math.hypot(x - DB[0], y - DB[1]) < 34) { hit = true; break; } if (x < 70 || x > 1850 || y < 90 || y > 880) break; }
  out.push({ p, hit }); } return out; })();
export const Dipole: React.FC<{ t: number; bS: number; bP: number; bY: number }> = ({ t, bS, bP, bY }) => {
  const d = rp(t, 0.1, 1.8, EIO); const flow = rp(t, bP, 0.5); const you = rp(t, bY, 0.5);
  return <Svg>
    {FL.map((L, i) => { const n = Math.max(2, Math.round(L.p.length * d)); return <path key={i} d={pl(L.p.slice(0, n))} fill="none" stroke={L.hit ? C.peach : W(1)} strokeWidth={L.hit ? 2 : 1.4} opacity={L.hit ? 0.55 : 0.22} />; })}
    {flow > 0 && FL.map((L, i) => L.hit && [0, 0.25, 0.5, 0.75].map((j) => { const ph = (t * 0.42 + j + i * 0.071) % 1; const q = L.p[Math.floor(ph * (L.p.length - 1))];
      return <circle key={`${i}-${j}`} cx={q[0]} cy={q[1]} r={6} fill={GOLD} opacity={flow * Math.sin(ph * Math.PI)} />; }))}
    <circle cx={DA[0]} cy={DA[1]} r={44} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} opacity={rp(t, 0.05)} />
    <line x1={DA[0] - 16} x2={DA[0] + 16} y1={DA[1]} y2={DA[1]} stroke="#fff" strokeWidth={4} opacity={rp(t, 0.05)} />
    <circle cx={DB[0]} cy={DB[1]} r={48 + 6 * you * Math.sin(t * 4)} fill={C.peach} fillOpacity={0.2 + 0.5 * you} stroke={C.peach} strokeWidth={3} opacity={rp(t, 0.05)} />
    <Big x={DB[0]} y={DB[1] + 22} s="$" size={60} c={you > 0.5 ? "#0A0A0A" : C.peach} w={400} o={rp(t, 0.05)} />
    <Pill x={DA[0]} y={DA[1] + 110} s="someone" o={rp(t, bS)} size={30} />
    <Pill x={DB[0]} y={DB[1] + 110} s="you" bg={C.peach} o={you} size={30} />
    <Lb x={960} y={150} s="edge = ∫ payments dt" size={40} c={C.peach} o={rp(t, 0.6)} />
  </Svg>;
};

// ── here / provide · leveraged longs (20×, 50×, 100×) → funding → you; the leverage you provide flows back
const band = (x0: number, a0: number, b0: number, x1: number, a1: number, b1: number) => { const xm = (x0 + x1) / 2; return `M${x0},${a0} C${xm},${a0} ${xm},${a1} ${x1},${a1} L${x1},${b1} C${xm},${b1} ${xm},${b0} ${x0},${b0} Z`; };
const bez = (x0: number, y0: number, x1: number, y1: number, u: number): Pt => { const xm = (x0 + x1) / 2, q = 1 - u; return [q * q * q * x0 + 3 * q * q * u * xm + 3 * q * u * u * xm + u * u * u * x1, q * q * q * y0 + 3 * q * q * u * y0 + 3 * q * u * u * y1 + u * u * u * y1]; };
const SRCN = [{ y: 290, h: 120 }, { y: 470, h: 85 }, { y: 640, h: 55 }];
export const Sankey: React.FC<{ t: number; bB: number; bP: number }> = ({ t, bB, bP }) => {
  const xs = 330, xf = 1000, xy = 1580, fy = 470; const tot = SRCN.reduce((a, s) => a + s.h, 0); let acc = fy - tot / 2;
  const d1 = rp(t, 0.1, Math.max(0.6, bB - 0.1), EIO), d2 = rp(t, bB - 0.2, 0.8, EIO), back = rp(t, bP, 0.8, EIO);
  const parts = SRCN.map((s) => { const a1 = acc; acc += s.h; return { ...s, a1, b1: acc }; });
  return <Svg>
    <defs><clipPath id="c12sk1"><rect x={xs} y={0} width={(xf - xs) * d1 + 2} height={1080} /></clipPath><clipPath id="c12sk2"><rect x={xf} y={0} width={(xy - xf) * d2 + 2} height={1080} /></clipPath></defs>
    <g clipPath="url(#c12sk1)">{parts.map((s, i) => <path key={i} d={band(xs, s.y - s.h / 2, s.y + s.h / 2, xf, s.a1, s.b1)} fill={i === 0 ? C.peach : i === 1 ? GOLD : NEG} fillOpacity={0.22} stroke={W(0.35)} strokeWidth={1} />)}</g>
    <g clipPath="url(#c12sk2)"><path d={band(xf, fy - tot / 2, fy + tot / 2, xy, fy - 110, fy + 110)} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeOpacity={0.6} /></g>
    {d1 > 0.98 && parts.map((s, i) => Array.from({ length: 5 }, (_, j) => { const u = (t * 0.5 + j / 5 + i * 0.13) % 1; const [x, y] = bez(xs, s.y, xf, (s.a1 + s.b1) / 2, u); return <circle key={`${i}${j}`} cx={x} cy={y} r={5} fill="#fff" opacity={0.85 * Math.sin(u * Math.PI)} />; }))}
    {d2 > 0.98 && Array.from({ length: 9 }, (_, j) => { const u = (t * 0.45 + j / 9) % 1; const [x, y] = bez(xf, fy + (j % 3 - 1) * 50, xy, fy + (j % 3 - 1) * 45, u); return <circle key={j} cx={x} cy={y} r={7} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}
    {parts.map((s, i) => <g key={i} opacity={rp(t, 0.05 + i * 0.12)}><rect x={xs - 16} y={s.y - s.h / 2} width={16} height={s.h} fill="#fff" /><Pill x={xs - 100} y={s.y} s={`${SRC.lev[i]}×`} size={30} /></g>)}
    <rect x={xf - 8} y={fy - tot / 2} width={16} height={tot} fill={GOLD} opacity={rp(t, bB - 0.3)} />
    <Lb x={xf} y={fy - tot / 2 - 24} s="funding" c={GOLD} size={32} o={rp(t, bB - 0.3)} />
    <rect x={xy} y={fy - 110} width={18} height={220} fill={C.peach} opacity={d2} />
    <Pill x={xy + 110} y={fy} s="you" bg={C.peach} size={34} o={d2} />
    <Lb x={xs - 60} y={190} s="leveraged longs" c="#fff" size={30} o={rp(t, 0.3)} />
    {back > 0 && <g opacity={back}>
      <path d={`M${xy + 9},${fy + 120} C${xy + 9},${880} ${xs},${880} ${xs},${700}`} fill="none" stroke={TEAL} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={t * 60} />
      <path d={`M${xs - 14},${718} L${xs},${696} L${xs + 14},${718}`} fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
      <Pill x={(xs + xy) / 2} y={820} s="leverage" bg={TEAL} size={30} /></g>}
  </Svg>;
};

// ── jane / spread · the order book: bid and ask depth staircases, the spread; an impatient order crosses it and pays
const OB = (() => { const r = rng(808); return { b: Array.from({ length: 14 }, () => 0.35 + r() * 0.8), a: Array.from({ length: 14 }, () => 0.35 + r() * 0.8) }; })();
export const OrderBook: React.FC<{ t: number; bJ: number; bS: number; bN: number; bP: number }> = ({ t, bJ, bS, bN, bP }) => {
  const mid = 960, hs = 70, step = 48, yb = 770; const lv = rp(t, 0.05, 1.0, EIO);
  const cum = (arr: number[], ph: number) => { let s = 0; return arr.map((v, i) => (s += v * (1 + 0.1 * Math.sin(t * 2.3 + i * 1.7 + ph)))); };
  const cb = cum(OB.b, 0), ca = cum(OB.a, 2); const mx = Math.max(cb[13], ca[13]); const Y = (d: number) => yb - (d / mx) * 440;
  const side = (c: number[], sgn: number) => { const n = Math.max(1, Math.round(14 * lv)); const pts: Pt[] = [[mid + sgn * hs, yb]]; for (let i = 0; i < n; i++) { const x0 = mid + sgn * (hs + i * step); pts.push([x0, Y(c[i])], [x0 + sgn * step, Y(c[i])]); } pts.push([pts[pts.length - 1][0], yb]); return pts; };
  const B = side(cb, -1), A = side(ca, 1); const sp = rp(t, bS, 0.5);
  const go = rp(t, bN - 0.6, 1.0, EIO); const ox = lerp(1620, mid + hs, go), oy = lerp(240, Y(ca[0]), go); const pay = rp(t, bP, 0.9, EIO);
  const coin = bez(mid + hs, Y(ca[0]), mid, 250, pay);
  return <><Svg>
    <line x1={mid} x2={mid} y1={220} y2={yb + 10} stroke={W(0.3)} strokeDasharray="4 8" opacity={rp(t, 0.3)} />
    <path d={`${pl(B)} Z`} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={3} />
    <path d={`${pl(A)} Z`} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={3} />
    <line x1={200} x2={1720} y1={yb} y2={yb} stroke={W(0.5)} strokeWidth={2} />
    <Pill x={mid - 420} y={yb + 50} s="bid" bg={POS} size={28} o={rp(t, 0.4)} /><Pill x={mid + 420} y={yb + 50} s="ask" bg={NEG} size={28} o={rp(t, 0.4)} />
    <g opacity={sp}><path d={`M${mid - hs},${yb + 26} v14 H${mid + hs} v-14`} fill="none" stroke={C.peach} strokeWidth={3} />
      <rect x={mid - hs} y={Y(Math.max(cb[0], ca[0])) - 10} width={2 * hs} height={yb - Y(Math.max(cb[0], ca[0])) + 10} fill={C.peach} opacity={0.14 + 0.08 * Math.sin(t * 5)} />
      <Lb x={mid} y={yb + 90} s="s = ask − bid" size={34} c={C.peach} /></g>
    {[[mid - hs, Y(cb[0])], [mid + hs, Y(ca[0])]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#fff" opacity={rp(t, 0.6)} />)}
    {go > 0 && <g><path d={`M1620,240 Q${(1620 + mid) / 2 + 140},${240} ${ox},${oy}`} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="3 7" opacity={0.6 * go} />
      <circle cx={ox} cy={oy} r={14} fill="#fff" /><circle cx={ox} cy={oy} r={14 + 12 * ((t * 2) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 2) % 1)} />
      <Pill x={1620} y={190} s="now" size={30} o={rp(t, bN - 0.6)} /></g>}
    {pay > 0 && pay < 1 && <circle cx={coin[0]} cy={coin[1]} r={11} fill={GOLD} />}
    <Lb x={mid} y={318} s="½ s" size={40} c={GOLD} o={rp(t, bP + 0.6)} />
  </Svg><LogoAt slug="jane-street" t={t} at={bJ} x={mid} y={170} h={70} /></>;
};

// ── pattern · a head-and-shoulders drawn on a price line, then the line dissolves into its own points
const HS = (() => { const r = rng(91); const g = (u: number, c: number, w: number) => Math.exp(-(((u - c) / w) ** 2)); return Array.from({ length: 140 }, (_, i) => { const u = i / 139;
  return { y: 620 - (150 * g(u, 0.27, 0.06) + 250 * g(u, 0.5, 0.07) + 150 * g(u, 0.73, 0.06) + 40 * g(u, 0.05, 0.1)) + (r() - 0.5) * 26, vx: gauss(r) * 260, vy: gauss(r) * 260 }; }); })();
export const PatternGone: React.FC<{ t: number; bD: number }> = ({ t, bD }) => {
  const X = (i: number) => 260 + (i / 139) * 1400; const dr = rp(t, 0.0, 0.8, EIO); const n = Math.max(2, Math.round(140 * dr)); const ds = c01((t - bD) / 1.0); const e = ds * ds;
  const neck = 590;
  return <Svg>
    {ds === 0 && <path d={pl(HS.slice(0, n).map((p, i) => [X(i), p.y] as const))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />}
    {ds > 0 && HS.map((p, i) => <circle key={i} cx={X(i) + p.vx * e} cy={p.y + p.vy * e} r={4.5} fill="#fff" opacity={1 - ds} />)}
    <g opacity={rp(t, 0.5, 0.3) * (1 - ds)}><line x1={X(8)} x2={X(132)} y1={neck} y2={neck} stroke={C.peach} strokeWidth={3} strokeDasharray="12 8" />
      {[0.27, 0.5, 0.73].map((u, k) => <path key={k} d={`M${260 + u * 1400 - 30},${neck - [180, 270, 180][k]} l30,-30 l30,30`} fill="none" stroke={C.peach} strokeWidth={3} />)}
      <Pill x={960} y={250} s="pattern" bg={C.peach} size={30} /></g>
    <Big x={960} y={520} s="∅" size={220} c={NEG} o={rp(t, bD + 0.4, 0.5)} />
  </Svg>;
};

// ── predict · price paths fan out (no forecast needed); the rent stair climbs every 8 h regardless
const RW = (() => { const r = rng(37); return Array.from({ length: 36 }, () => { let v = 0; return Array.from({ length: 80 }, () => (v += gauss(r))); }); })();
export const NoForecast: React.FC<{ t: number; bP: number }> = ({ t, bP }) => {
  const ox = 360, oy = 360, X = (i: number) => ox + i * 13; const d = rp(t, 0.05, 1.2, EIO); const n = Math.max(2, Math.round(80 * d)); const no = rp(t, bP, 0.4);
  const st = c01(t / 2.2); const ns = Math.round(24 * st);
  const stair: Pt[] = [[ox, 840]]; for (let k = 0; k < ns; k++) { const x = ox + (k + 1) * 46, y = 840 - (k + 1) * 9; stair.push([x - 46, y], [x, y]); }
  return <Svg>
    {RW.map((w, k) => <path key={k} d={pl(w.slice(0, n).map((v, i) => [X(i), oy + v * 14] as const))} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.32} />)}
    <path d={`M${ox},${oy} ${Array.from({ length: 21 }, (_, k) => `L${X(k * 4)},${oy - Math.sqrt(k * 4) * 14 * 1.8}`).join(" ")} ${Array.from({ length: 21 }, (_, k) => `L${X((20 - k) * 4)},${oy + Math.sqrt((20 - k) * 4) * 14 * 1.8}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, 0.3)} />
    <circle cx={ox} cy={oy} r={10} fill="#fff" />
    <Lb x={1460} y={oy + 14} s="E[ΔP] = ?" size={44} c="#fff" a="start" o={rp(t, 0.4)} />
    <line x1={1440} x2={1700} y1={oy - 2} y2={oy + 2} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${no} 1`} />
    <path d={pl(stair)} fill="none" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" />
    {ns > 0 && <circle cx={stair[stair.length - 1][0]} cy={stair[stair.length - 1][1]} r={9} fill={GOLD} />}
    <Pill x={ox + 120} y={890 - 30} s="every 8h" bg={GOLD} size={26} o={rp(t, 0.5)} />
  </Svg>;
};

// ── high / low · funding 2020→2026 (90-day, sample shape) drives a gas of the crowd: hot at the 77 % peak, calm at 5.1 %
const PK = FUNDING90.indexOf(Math.max(...FUNDING90));
const GAS = (() => { const r = rng(4242); return Array.from({ length: 80 }, () => { const a = r() * Math.PI * 2; const s = 0.4 + r() * 0.9; return { x: r(), y: r(), vx: Math.cos(a) * s, vy: Math.sin(a) * s }; }); })();
const fx0 = 180, fx1 = 1250, fyb = 800; const FY = (v: number) => fyb - (v / 82) * 560; const FX = (i: number) => fx0 + (i / (FUNDING90.length - 1)) * (fx1 - fx0);
export const CrowdHeat: React.FC<{ t: number; bE: number; b21: number }> = ({ t, bE, b21 }) => {
  const frac = (tt: number) => (PK / (FUNDING90.length - 1)) * rp(tt, 0.05, Math.max(0.5, bE - 0.05), EIO) + (1 - PK / (FUNDING90.length - 1)) * rp(tt, b21 + 0.4, 1.5, EIO);
  const val = (tt: number) => FUNDING90[Math.round(frac(tt) * (FUNDING90.length - 1))];
  let S = 0; for (let tt = 0; tt < t; tt += 1 / 30) S += (0.08 + Math.sqrt(Math.max(0, val(tt)) / 77)) / 30;
  const n = Math.max(2, Math.round(frac(t) * (FUNDING90.length - 1)) + 1); const heat = c01(Math.sqrt(Math.max(0, val(t)) / 77));
  const bx0 = 1400, bx1 = 1760, by0 = 260, by1 = 740; const pk = rp(t, bE, 0.5);
  return <Svg>
    {[0, 20, 40, 60, 80].map((v) => <g key={v} opacity={rp(t, 0.05)}><line x1={fx0} x2={fx1} y1={FY(v)} y2={FY(v)} stroke={W(v ? 0.1 : 0.45)} /><Lb x={fx0 - 16} y={FY(v) + 8} s={`${v}`} a="end" size={22} c={W(0.5)} /></g>)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => { const x = fx0 + ((y - 2020) / 6.8) * (fx1 - fx0); return <Lb key={y} x={x} y={fyb + 40} s={`${y}`} size={22} c={W(0.55)} o={rp(t, 0.1)} />; })}
    <path d={`${pl(FUNDING90.slice(0, n).map((v, i) => [FX(i), FY(Math.max(0, v))] as const))} L${FX(n - 1)},${fyb} L${fx0},${fyb} Z`} fill={GOLD} fillOpacity={0.12} />
    <path d={pl(FUNDING90.slice(0, n).map((v, i) => [FX(i), FY(Math.max(0, v))] as const))} fill="none" stroke={GOLD} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={FX(n - 1)} cy={FY(Math.max(0, FUNDING90[n - 1]))} r={8} fill="#fff" />
    <g opacity={pk}><circle cx={FX(PK)} cy={FY(FUNDING90[PK])} r={12} fill={NEG} /><circle cx={FX(PK)} cy={FY(FUNDING90[PK])} r={12 + 18 * ((t * 1.5) % 1)} fill="none" stroke={NEG} opacity={1 - ((t * 1.5) % 1)} />
      <Big x={FX(PK) + 30} y={FY(FUNDING90[PK]) - 10} s={`${SRC.maniaPeakApr}%`} size={84} c={NEG} a="start" /></g>
    <Pill x={FX(PK) - 90} y={FY(FUNDING90[PK]) + 30} s="2021" bg={NEG} o={rp(t, b21)} size={28} />
    <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} fill="none" stroke={W(0.35)} strokeWidth={2} opacity={rp(t, 0.1)} />
    {GAS.map((g, k) => { const x = reflect(bx0 + 12 + g.x * (bx1 - bx0 - 24) + g.vx * S * 330, bx0 + 12, bx1 - 12), y = reflect(by0 + 12 + g.y * (by1 - by0 - 24) + g.vy * S * 330, by0 + 12, by1 - 12);
      return <circle key={k} cx={x} cy={y} r={6} fill={mix(TEAL, NEG, heat)} opacity={0.85 * rp(t, 0.1 + k * 0.004)} />; })}
    <Pill x={(bx0 + bx1) / 2} y={by1 + 46} s="crowd" size={28} o={rp(t, 0.2)} />
    <Lb x={(bx0 + bx1) / 2} y={by0 - 26} s="T ∝ funding" size={30} c={C.peach} o={rp(t, 0.4)} />
  </Svg>;
};

// ── low / sober · Maxwell–Boltzmann: the hot crowd (77 %) cools to a narrow, calm distribution (5.1 % now)
const CHI = (() => { const r = rng(77); return Array.from({ length: 70 }, () => ({ v: Math.hypot(gauss(r), gauss(r), gauss(r)), j: r() })); })();
export const Boltzmann: React.FC<{ t: number; bS: number; bN: number }> = ({ t, bS, bN }) => {
  const x0 = 260, x1 = 1500, yb = 780, aH = 0.27, aC = 0.075; const k = rp(t, bS - 0.5, 1.2, EIO); const a = lerp(aH, aC, k); const SC = 520 / (0.587 / aC);
  const f = (v: number, s: number) => Math.sqrt(2 / Math.PI) * v * v * Math.exp(-(v * v) / (2 * s * s)) / (s * s * s);
  const X = (v: number) => x0 + v * (x1 - x0); const curve = (s: number) => Array.from({ length: 161 }, (_, i) => { const v = i / 160; return [X(v), yb - f(v, s) * SC] as const; });
  const d = rp(t, 0.05, 0.8, EIO); const cur = curve(a).slice(0, Math.max(2, Math.round(161 * d))); const col = mix(NEG, TEAL, k);
  const pkH = [X(aH * Math.SQRT2), yb - f(aH * Math.SQRT2, aH) * SC] as const, pkC = [X(a * Math.SQRT2), yb - f(a * Math.SQRT2, a) * SC] as const;
  return <Svg>
    <line x1={x0} x2={x1 + 40} y1={yb} y2={yb} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x1 + 60} y={yb + 10} s="v" size={30} c={W(0.6)} a="start" />
    {k > 0.05 && <path d={smoothPath(curve(aH))} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="6 7" opacity={0.6 * k} />}
    <path d={`${smoothPath(cur)} L${cur[cur.length - 1][0]},${yb} L${x0},${yb} Z`} fill={col} fillOpacity={0.2} />
    <path d={smoothPath(cur)} fill="none" stroke={col} strokeWidth={4.5} />
    {CHI.map((c, i) => { const v = c.v * a; if (v > 1) return null; const jit = Math.sin(t * (2 + 10 * (1 - k)) + i) * 6 * (1 - k * 0.8); return <circle key={i} cx={X(v) + jit} cy={yb + 26 + c.j * 50} r={5} fill={col} opacity={0.8 * rp(t, 0.2 + i * 0.005)} />; })}
    <g opacity={rp(t, 0.2) * (1 - k)}><Big x={pkH[0] + 60} y={pkH[1] - 30} s={`${SRC.maniaPeakApr}%`} size={80} c={NEG} a="start" /><Pill x={pkH[0]} y={pkH[1] - 70} s="2021" bg={NEG} size={26} /></g>
    <g opacity={k}><Big x={pkC[0] + 70} y={pkC[1] + 10} s={`${SRC.rentNow90}%`} size={90} c={TEAL} a="start" /><Pill x={pkC[0] + 170} y={pkC[1] + 70} s="now" bg={TEAL} size={28} o={rp(t, bN)} />
      <Pill x={pkH[0]} y={pkH[1] - 40} s="2021" bg={NEG} size={24} o={0.7} /></g>
    <Lb x={960} y={150} s="f(v) ∝ v² · e^(−v²/2kT)" size={38} c={C.peach} o={rp(t, 0.4)} />
  </Svg>;
};

// ── question · the 7-year curve (1 → 1.875, exact year ends) is settled ✓; then it steps aside — not the question
export const Settled: React.FC<{ t: number; bA: number }> = ({ t, bA }) => {
  const x0 = 260, x1 = 1420, y0 = 800, y1 = 260; const lmax = Math.log(1.95); const Y = (v: number) => y0 - (Math.log(v) / lmax) * (y0 - y1); const N = EQUITY_PATH.length;
  const d = rp(t, 0.05, 1.3, EIO); const n = Math.max(2, Math.round(N * d)); const X = (i: number) => x0 + (i / (N - 1)) * (x1 - x0); const aw = rp(t, bA, 0.8, EIO);
  return <Svg>
    <g opacity={lerp(1, 0.3, aw)} transform={`translate(${-120 * aw},${40 * aw}) scale(${lerp(1, 0.94, aw)})`}>
      {[1, 1.25, 1.5, 1.75].map((v) => <g key={v}><line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={W(0.1)} /><Lb x={x0 - 14} y={Y(v) + 8} s={`${v}`} size={22} a="end" c={W(0.5)} /></g>)}
      <path d={pl(EQUITY_PATH.slice(0, n).map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={POS} strokeWidth={4} strokeLinejoin="round" />
      {EQUITY_YE.map((v, s) => { const i = Math.min(N - 1, s * 48); return i < n ? <circle key={s} cx={X(i)} cy={Y(v)} r={6} fill="#fff" /> : null; })}
      <Big x={x1 + 30} y={Y(SRC.final) + 20} s={`$${SRC.final}`} size={70} c={POS} a="start" o={rp(t, 1.2)} />
      <g opacity={rp(t, 1.4)} transform={`translate(${x1 + 150},${Y(SRC.final) - 110})`}><circle r={34} fill={POS} /><path d="M-14,1 L-3,12 L15,-10" fill="none" stroke="#0A0A0A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    <g opacity={rp(t, bA + 0.4, 0.6)}><path d={`M1560,760 L1640,620 L1720,760 Z`} fill="none" stroke={C.peach} strokeWidth={4} /><line x1={1440} x2={1840} y1={600 + 24 * Math.sin(t * 2.4)} y2={640 - 24 * Math.sin(t * 2.4)} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
      <Big x={1640} y={520} s="?" size={140} c={C.peach} /></g>
  </Svg>;
};

// ── check / rent · the one number: a beam balance, rent vs T-bill (shared with 13_close)
export const beamGeo = (cx: number, cy: number, A: number, tilt: number) => { const L: Pt = [cx - A * Math.cos(tilt), cy - A * Math.sin(tilt)], R: Pt = [cx + A * Math.cos(tilt), cy + A * Math.sin(tilt)]; const H = 170; return { L, R, PL: [L[0], L[1] + H] as Pt, PR: [R[0], R[1] + H] as Pt }; };
export const Beam: React.FC<{ cx: number; cy: number; A: number; tilt: number; o?: number; wl: number; wr: number; cl?: string; cr?: string; ll?: string; lr?: string }> = ({ cx, cy, A, tilt, o = 1, wl, wr, cl = GOLD, cr = "#fff", ll, lr }) => {
  const g = beamGeo(cx, cy, A, tilt); const pan = (p: Pt) => `M${p[0] - 120},${p[1]} A120,46 0 0 0 ${p[0] + 120},${p[1]} Z`;
  const stack = (p: Pt, w: number, col: string) => Array.from({ length: 4 }, (_, k) => { const e = c01(w * 4 - k); return e > 0 ? <rect key={k} x={p[0] - 70 + k * 4} y={p[1] - 26 - k * 30 - (1 - e) * 80} width={140 - k * 8} height={24} rx={5} fill={col} opacity={e * 0.92} /> : null; });
  return <g opacity={o}>
    <path d={`M${cx},${cy} L${cx},${820} M${cx - 130},${820} H${cx + 130}`} stroke={W(0.6)} strokeWidth={5} strokeLinecap="round" />
    <path d={`M${cx - 26},${cy + 44} L${cx},${cy - 4} L${cx + 26},${cy + 44} Z`} fill={W(0.85)} />
    <line x1={g.L[0]} y1={g.L[1]} x2={g.R[0]} y2={g.R[1]} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    {[g.L, g.R].map((p, i) => { const q = i ? g.PR : g.PL; return <g key={i}><line x1={p[0]} y1={p[1]} x2={q[0] - 110} y2={q[1]} stroke={W(0.5)} strokeWidth={1.6} /><line x1={p[0]} y1={p[1]} x2={q[0] + 110} y2={q[1]} stroke={W(0.5)} strokeWidth={1.6} />
      <path d={pan(q)} fill={W(0.12)} stroke={W(0.75)} strokeWidth={2.5} /></g>; })}
    {stack(g.PL, wl, cl)}{stack(g.PR, wr, cr)}
    {ll && <Lb x={g.PL[0]} y={g.PL[1] + 94} s={ll} size={34} c={cl} o={c01(wl * 3)} />}
    {lr && <Lb x={g.PR[0]} y={g.PR[1] + 94} s={lr} size={34} c={cr} o={c01(wr * 3)} />}
    <circle cx={cx} cy={cy} r={9} fill={C.peach} />
  </g>;
};
export const OneNumber: React.FC<{ t: number; bN: number; bR: number; bT: number }> = ({ t, bN, bR, bT }) => {
  const cx = 960, cy = 330, A = 430; const wl = rp(t, bR, 0.6), wr = rp(t, bT, 0.6);
  const tilt = -0.16 * wl * (1 - wr) + (wr > 0 ? 0.07 * Math.sin((t - bT) * 3.1) * Math.exp(-0.25 * (t - bT)) : 0) + 0.01 * Math.sin(t * 1.7);
  const g = beamGeo(cx, cy, A, tilt); const nl = rp(t, bN, 0.6, EIO); const dot = 140 * Math.sin(t * 1.9) * (1 - 0.4 * wr);
  return <>
    <Svg>
      <Beam cx={cx} cy={cy} A={A} tilt={tilt} o={rp(t, 0.1)} wl={wl} wr={wr} ll="rent" lr="T-bill" />
      <text x={cx} y={170} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={68} opacity={rp(t, 0.1)}>r<tspan baselineShift="sub" fontSize={40}>rent</tspan> − r<tspan baselineShift="sub" fontSize={40}>T-bill</tspan> ≷ 0</text>
      <g opacity={nl}><line x1={cx - 330 * nl} x2={cx + 330 * nl} y1={880} y2={880} stroke={W(0.6)} strokeWidth={2} />
        <line x1={cx} x2={cx} y1={866} y2={894} stroke="#fff" strokeWidth={3} /><Lb x={cx} y={860} s="0" size={22} c={W(0.6)} />
        <rect x={cx} y={872} width={300} height={16} fill={POS} opacity={0.25} /><rect x={cx - 300} y={872} width={300} height={16} fill={NEG} opacity={0.25} />
        <circle cx={cx + dot} cy={880} r={13} fill="#fff" /></g>
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={bT} x={g.R[0] + 40} y={g.R[1] - 90} h={84} />
  </>;
};

// ── today · Binance BTC: 30 days × 3 payments = 90 ticks on a clock (sample heights), averaging to 3.7 % a year
const P90 = (() => { const r = rng(303); return Array.from({ length: 90 }, () => { const neg = r() < 0.1; return neg ? -(0.15 + r() * 0.35) : 0.2 + r() * 0.8; }); })();
export const RentClock: React.FC<{ t: number; bB: number; bD: number; bV: number; bY: number }> = ({ t, bB, bD, bV, bY }) => {
  const cx = 960, cy = 490, R = 250; const f = rp(t, 0.3, Math.max(1, bV - 0.5), (x) => x); const n = Math.round(90 * f); const cnt = rp(t, bV, 0.7, EIO);
  const ang = (k: number) => -Math.PI / 2 + (k / 90) * Math.PI * 2;
  return <>
    <Svg>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.4)} strokeWidth={2} opacity={rp(t, 0.05)} />
      {Array.from({ length: 30 }, (_, d) => { const [a0, a1] = [pol(cx, cy, R - 14, ang(d * 3)), pol(cx, cy, R - (d % 10 === 9 ? 34 : 24), ang(d * 3))]; return <line key={d} x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, 0.05 + d * 0.01)} />; })}
      {P90.slice(0, n).map((v, k) => { const a = ang(k + 0.5); const [x0, y0] = pol(cx, cy, R + 6, a), [x1, y1] = pol(cx, cy, R + 6 + v * 90, a);
        return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={v < 0 ? NEG : GOLD} strokeWidth={6} strokeLinecap="round" opacity={0.9} />; })}
      {n > 0 && n < 90 && (() => { const [x, y] = pol(cx, cy, R - 40, ang(n)); return <line x1={cx} y1={cy} x2={x} y2={y} stroke={C.peach} strokeWidth={3} opacity={0.8} />; })()}
      <Big x={cx} y={cy + 50} s={fmt(SRC.now.binanceBTC * cnt, 1)} size={150} c={C.peach} o={cnt} />
      <Lb x={cx} y={cy + 100} s="% / year" size={30} c={W(0.75)} o={cnt} />
      <Lb x={cx} y={cy + 20} s="30 d × 3 = 90" size={38} c="#fff" o={rp(t, bD) * (1 - cnt)} />
      <Lb x={cx} y={cy + 380 - 10} s="× 365 / 30" size={34} c={C.peach} o={rp(t, bY)} />
    </Svg>
    <LogoAt slug="binance" t={t} at={0.1} x={300} y={300} h={80} />
    <LogoAt slug="bitcoin" t={t} at={bB} x={1620} y={300} h={90} label="BTC" />
  </>;
};

// ── tbill / below · radial gauge 0–10 %: rent 3.7 vs the T-bill mark at 4.1 — the gap turns coral
export const TbillGauge: React.FC<{ t: number; bT: number; bV: number; bB: number }> = ({ t, bT, bV, bB }) => {
  const cx = 960, cy = 720, R = 440; const a = (v: number) => Math.PI + (v / 10) * Math.PI; const arc = (v0: number, v1: number, r: number) => { const [x0, y0] = pol(cx, cy, r, a(v0)), [x1, y1] = pol(cx, cy, r, a(v1)); return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`; };
  const rv = SRC.now.binanceBTC, tb = SRC.now.tbill; const g = rp(t, 0.05, 0.7, EIO); const tm = rp(t, bT, 0.5); const bl = rp(t, bB, 0.5);
  const nd = rv * g + 0.03 * Math.sin(t * 5); const [tx, ty] = pol(cx, cy, R + 175, a(tb));
  return <>
    <Svg>
      <path d={arc(0, 10, R)} fill="none" stroke={W(0.18)} strokeWidth={46} />
      {Array.from({ length: 51 }, (_, k) => { const v = k / 5; const [x0, y0] = pol(cx, cy, R + 30, a(v)), [x1, y1] = pol(cx, cy, R + (k % 5 ? 40 : 54), a(v)); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={k % 5 ? 1.2 : 2.5} />; })}
      {[0, 2, 4, 6, 8, 10].map((v) => { const [x, y] = pol(cx, cy, R + 86, a(v)); return <Lb key={v} x={x} y={y + 8} s={`${v}`} size={24} c={W(0.6)} />; })}
      <path d={arc(0, Math.max(0.01, nd), R)} fill="none" stroke={mix(GOLD, NEG, bl)} strokeWidth={46} />
      <g opacity={bl}><path d={arc(rv, tb, R)} fill="none" stroke={NEG} strokeWidth={46} opacity={0.55 + 0.35 * Math.sin(t * 6)} /></g>
      <g opacity={tm}>{(() => { const [x0, y0] = pol(cx, cy, R - 40, a(tb)), [x1, y1] = pol(cx, cy, R + 60, a(tb)); return <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={7} strokeLinecap="round" />; })()}</g>
      <circle cx={pol(cx, cy, R, a(nd))[0]} cy={pol(cx, cy, R, a(nd))[1]} r={30} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} />
      <Big x={cx - 40} y={cy - 60} s={fmt(rv, 1)} size={130} c={mix(GOLD, NEG, bl)} a="end" />
      <Big x={cx + 40} y={cy - 60} s={fmt(tb, 1)} size={130} c="#fff" a="start" o={rp(t, bV)} />
      <Lb x={cx - 40} y={cy} s="rent" size={28} a="end" c={GOLD} /><Lb x={cx + 40} y={cy} s="T-bill" size={28} a="start" c="#fff" o={rp(t, bV)} />
      <Big x={cx} y={cy - 220} s="−0.4" size={80} c={NEG} o={bl} />
      <Pill x={cx} y={cy + 80} s="< cash" bg={NEG} size={30} o={bl} />
    </Svg>
    <LogoAt slug="us-treasury" t={t} at={bT} x={tx} y={ty - 10} h={80} />
  </>;
};

// ── eth / hl / hleth · bar race vs the T-bill line: Binance BTC 3.7, ETH 4.4 · Hyperliquid BTC 8.9, ETH 9.2
export const NowRace: React.FC<{ t: number; b1: number; bH: number; b2: number; b3: number }> = ({ t, b1, bH, b2, b3 }) => {
  const X0 = 560, k = 110, X = (v: number) => X0 + v * k, h = 64; const tb = SRC.now.tbill;
  const rows = [{ y: 300, v: SRC.now.binanceBTC, tk: "BTC", b: -1 }, { y: 410, v: SRC.now.binanceETH, tk: "ETH", b: b1 }, { y: 590, v: SRC.now.hlBTC, tk: "BTC", b: b2 }, { y: 700, v: SRC.now.hlETH, tk: "ETH", b: b3 }];
  const hl = rp(t, bH, 0.6);
  return <>
    <Svg>
      {[0, 2, 4, 6, 8, 10].map((v) => <g key={v} opacity={rp(t, 0.05)}><line x1={X(v)} x2={X(v)} y1={240} y2={790} stroke={W(0.08)} /><Lb x={X(v)} y={830} s={`${v}${v === 10 ? " %" : ""}`} size={24} c={W(0.55)} /></g>)}
      {rows.map((r, i) => { const e = r.b < 0 ? 1 : rp(t, r.b - 0.5, 0.9, EIO); const o = i < 2 ? (i === 0 ? 1 : rp(t, 0.1)) : hl; const v = r.v * e; const lo = Math.min(v, tb);
        return <g key={i} opacity={o}>
          <rect x={X0} y={r.y - h / 2} width={(X(tb) - X0)} height={h} rx={8} fill={W(0.05)} />
          <rect x={X0} y={r.y - h / 2} width={Math.max(0, X(lo) - X0)} height={h} rx={8} fill={r.v < tb ? NEG : W(0.55)} opacity={0.85} />
          {v > tb && <rect x={X(tb)} y={r.y - h / 2} width={X(v) - X(tb)} height={h} rx={8} fill={POS} />}
          {Array.from({ length: 12 }, (_, j) => { const L = X(v) - X0; if (L < 30) return null; const x = X0 + ((j * 97 + t * r.v * 40) % L); return <rect key={j} x={x} y={r.y - h / 2 + 10} width={3} height={h - 20} fill="#0A0A0A" opacity={0.18} />; })}
          <Pill x={X0 - 70} y={r.y} s={r.tk} size={26} />
          <Big x={X(v) + 18} y={r.y + 22} s={fmt(r.v, 1)} size={64} c={r.v < tb ? NEG : r.v > 8 ? POS : "#fff"} a="start" o={c01((e - 0.8) / 0.2)} />
        </g>; })}
      <line x1={X(tb)} x2={X(tb)} y1={230} y2={790} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
      <Lb x={X(tb)} y={872} s={`T-bill ${fmt(tb, 1)}`} size={30} c="#fff" />
    </Svg>
    <LogoAt slug="binance" t={t} at={0} x={260} y={355} h={66} />
    <LogoAt slug="hyperliquid" t={t} at={bH} x={260} y={645} h={66} />
    <LogoAt slug="us-treasury" t={t} at={0.1} x={X(tb)} y={170} h={74} />
  </>;
};

// ── part2 / ten / exch · exchange network: Binance ↔ Hyperliquid, then ×10 nodes, hourly pulses on every edge
const NODES: Pt[] = (() => { const out: Pt[] = [[720, 470], [1200, 470]]; const angs = [-2.4, -1.75, -1.2, -0.55, 0.6, 1.25, 1.85, 2.5]; angs.forEach((a) => out.push([960 + Math.cos(a) * 660, 480 + Math.sin(a) * 330])); return out; })();
const EDGES = (() => { const e: [number, number][] = []; for (let i = 0; i < NODES.length; i++) for (let j = i + 1; j < NODES.length; j++) e.push([i, j]); return e; })();
export const ExNet: React.FC<{ t: number; bP: number; bT: number; bE: number; bH: number }> = ({ t, bP, bT, bE, bH }) => {
  const x = rp(t, bT, 1.0, EIO); const all = rp(t, bE, 0.6); const hr = rp(t, bH, 0.6); const hour = (t * 1.6) % 1;
  const Q = (i: number): Pt => i < 2 ? NODES[i] : [lerp(960, NODES[i][0], x), lerp(470, NODES[i][1], x)];
  const ne = (i: number) => i < 2 ? rp(t, 0.05) : rp(t, bT + 0.2 + i * 0.05, 0.5);
  return <>
    <Svg>
      {EDGES.map(([i, j], k) => { const core = i === 0 && j === 1; const e = core ? rp(t, 0.1, 0.6, EIO) : Math.min(ne(i), ne(j)) * rp(t, bT + 0.3 + (k % 9) * 0.06, 0.6, EIO); if (e <= 0) return null; const A = Q(i), B = Q(j);
        const pu = core ? (t * 0.8) % 1 : ((t * 0.9 + k * 0.137) % 1); const p2 = 1 - ((t * 0.8 + 0.5) % 1);
        return <g key={k}><line x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], core ? e : 1)} y2={lerp(A[1], B[1], core ? e : 1)} stroke={core ? C.peach : W(1)} strokeWidth={core ? 4 : 1.2} opacity={core ? 0.9 : 0.22 * e} />
          {(core || all > 0) && e > 0.99 && <circle cx={lerp(A[0], B[0], pu)} cy={lerp(A[1], B[1], pu)} r={core ? 8 : 4.5} fill={GOLD} opacity={core ? 1 : all * 0.9 * (1 - 0.6 * hr + 0.6 * hr * (hour < 0.25 ? 1 : 0.3))} />}
          {core && e > 0.99 && <circle cx={lerp(A[0], B[0], p2)} cy={lerp(A[1], B[1], p2)} r={8} fill={TEAL} />}</g>; })}
      {NODES.map((_, i) => { const q = Q(i); return <g key={i} opacity={ne(i)}><circle cx={q[0]} cy={q[1]} r={i < 2 ? 44 : 24} fill="rgba(4,9,13,0.8)" stroke={i < 2 ? C.peach : W(0.7)} strokeWidth={i < 2 ? 4 : 2} />
          <circle cx={q[0]} cy={q[1]} r={i < 2 ? 14 : 7} fill={i < 2 ? C.peach : "#fff"} />
          {i < 2 && <circle cx={q[0]} cy={q[1]} r={44 + 30 * ((t * 1.2 + i * 0.5) % 1)} fill="none" stroke={C.peach} opacity={0.6 * (1 - ((t * 1.2 + i * 0.5) % 1))} />}</g>; })}
      <g opacity={hr}>{Array.from({ length: 24 }, (_, h) => { const a = -Math.PI / 2 + (h / 24) * Math.PI * 2; const [x0, y0] = [960 + Math.cos(a) * 760, 480 + Math.sin(a) * 375], [x1, y1] = [960 + Math.cos(a) * 790, 480 + Math.sin(a) * 392];
        const on = h === Math.floor(((t - bH) * 1.6) % 24); return <line key={h} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? GOLD : W(0.45)} strokeWidth={on ? 7 : 3} />; })}
        <Lb x={1760} y={130} s="every 1h" size={30} c={GOLD} a="end" /></g>
      <Big x={960} y={420} s="10×" size={140} c={C.peach} o={rp(t, bT) * (1 - 0.8 * all)} />
      <Pill x={960} y={830} s="Part 2" bg={C.peach} size={32} o={rp(t, bP)} />
    </Svg>
    <LogoAt slug="binance" t={t} at={0.05} x={NODES[0][0] - 20} y={NODES[0][1] + 90} h={40} />
    <LogoAt slug="hyperliquid" t={t} at={0.05} x={NODES[1][0] + 20} y={NODES[1][1] + 90} h={40} />
  </>;
};

// ── cross · Binance vs Hyperliquid funding over time (sample shapes, ending at the exact BTC values now)
const XS = (() => { const r = rng(64); const n = 120; const a: number[] = [], b: number[] = []; let ua = 0, ub = 0; for (let i = 0; i < n; i++) { ua = ua * 0.9 + (r() - 0.5) * 1.6; ub = ub * 0.9 + (r() - 0.5) * 2.2; const u = i / (n - 1);
  a.push(5 + 2 * Math.sin(u * 7) + ua); b.push(10 + 3 * Math.sin(u * 6 + 1) + ub); }
  const fa = SRC.now.binanceBTC - a[n - 1], fb = SRC.now.hlBTC - b[n - 1]; return { a: a.map((v, i) => v + fa * (i / (n - 1)) ** 3), b: b.map((v, i) => v + fb * (i / (n - 1)) ** 3) }; })();
export const CrossSpread: React.FC<{ t: number; bA: number; bH: number }> = ({ t, bA, bH }) => {
  const x0 = 240, x1 = 1460, yb = 780, k = 34; const X = (i: number) => x0 + (i / 119) * (x1 - x0), Y = (v: number) => yb - v * k; const d = rp(t, 0.05, 1.2, EIO); const n = Math.max(2, Math.round(120 * d));
  const A = XS.a.slice(0, n).map((v, i) => [X(i), Y(v)] as const), B = XS.b.slice(0, n).map((v, i) => [X(i), Y(v)] as const); const hl = rp(t, bH - 0.3, 0.5);
  return <>
    <Svg>
      <line x1={x0} x2={x1} y1={yb} y2={yb} stroke={W(0.45)} strokeWidth={2} />
      {hl > 0 && <path d={`${pl(B)} ${A.slice().reverse().map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} Z`} fill={C.peach} fillOpacity={0.2 * hl} />}
      <path d={pl(A)} fill="none" stroke="#fff" strokeWidth={3.5} />
      <path d={pl(B)} fill="none" stroke={POS} strokeWidth={3.5} opacity={hl} />
      <Big x={x1 + 30} y={Y(SRC.now.binanceBTC) + 24} s={fmt(SRC.now.binanceBTC, 1)} size={64} a="start" o={rp(t, 1.0)} />
      <Big x={x1 + 30} y={Y(SRC.now.hlBTC) + 24} s={fmt(SRC.now.hlBTC, 1)} size={64} c={POS} a="start" o={rp(t, bH + 0.3)} />
      <Lb x={960} y={150} s="Δr = r_HL − r_BN" size={44} c={C.peach} o={rp(t, bA)} />
      <Lb x={x0} y={yb + 40} s="BTC" size={26} a="start" c={W(0.6)} />
    </Svg>
    <LogoAt slug="binance" t={t} at={0.2} x={x1 + 280} y={Y(SRC.now.binanceBTC)} h={52} />
    <LogoAt slug="hyperliquid" t={t} at={bH} x={x1 + 280} y={Y(SRC.now.hlBTC)} h={52} />
  </>;
};

// ── risk · exchange risk priced into the rent: survival curves e^(−λt) with a default jump; the rent bar loses a risk slice
export const RiskPriced: React.FC<{ t: number; bR: number; bP: number }> = ({ t, bR, bP }) => {
  const x0 = 200, x1 = 900, y0 = 760, y1 = 260; const d = rp(t, 0.05, 1.0, EIO); const sl = rp(t, bP, 0.6, EIO);
  const curves = [0.4, 0.9, 1.6].map((lam) => Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [x0 + u * (x1 - x0), y0 - Math.exp(-lam * u * 2) * (y0 - y1)] as const; }));
  const jump = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const s = u < 0.55 ? Math.exp(-0.3 * u) : 0.05; return [x0 + u * (x1 - x0), y0 - s * (y0 - y1)] as const; });
  const bx = 1340, bw = 170, k = 50, top = 790 - SRC.now.hlBTC * k, cut = 0.28 * (790 - top);
  return <>
    <Svg>
      <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={y1 - 20} stroke={W(0.45)} strokeWidth={2} />
      {curves.map((c, i) => <path key={i} d={smoothPath(c.slice(0, Math.max(2, Math.round(61 * d))))} fill="none" stroke={W(0.6)} strokeWidth={2.5} strokeDasharray="7 6" />)}
      <path d={pl(jump.slice(0, Math.max(2, Math.round(61 * rp(t, bR - 0.2, 0.8)))))} fill="none" stroke={NEG} strokeWidth={4.5} />
      <Lb x={(x0 + x1) / 2} y={y1 - 50} s="S(t) = e^(−λt)" size={38} c={C.peach} o={rp(t, 0.3)} />
      <rect x={bx} y={top} width={bw} height={790 - top} rx={8} fill={POS} opacity={rp(t, 0.1)} />
      <g opacity={sl} transform={`translate(${sl * 70},${-sl * 40})`}><rect x={bx} y={top} width={bw} height={cut} rx={8} fill={NEG} />
        {Array.from({ length: 9 }, (_, j) => <line key={j} x1={bx + j * 22} y1={top} x2={bx + j * 22 + 30} y2={top + cut} stroke="#0A0A0A" strokeOpacity={0.25} strokeWidth={4} />)}</g>
      <Big x={bx + bw / 2} y={top - 30} s={fmt(SRC.now.hlBTC, 1)} size={64} c={POS} o={rp(t, 0.1) * (1 - sl)} />
      <Pill x={bx + bw + 160} y={top + cut / 2 - 40} s="exchange risk" bg={NEG} size={28} o={sl} />
      <Lb x={bx + bw / 2} y={880} s="r − λ · LGD" size={40} c="#fff" o={rp(t, bP)} />
    </Svg>
    <LogoAt slug="ftx" t={t} at={bR} x={x0 + 0.55 * (x1 - x0) + 80} y={y0 - 120} h={50} />
  </>;
};

// ── fixed · the greedy waterfall (+23.2 / −34.6 / −3.7 = −15.3) gets rebuilt: the fee bar shrinks, net becomes "?"
export const GreedyRebuilt: React.FC<{ t: number; bR: number; bS: number }> = ({ t, bR, bS }) => {
  const zy = 520, k = 9, xs = [420, 740, 1060, 1380], w = 180; const rb = rp(t, bR, 0.9, EIO); const Y = (v: number) => zy - v * k;
  const fee = lerp(SRC.gFees, SRC.gFees * 0.35, rb), hed = lerp(SRC.gHedge, SRC.gHedge * 0.5, rb); const l1 = SRC.gFunding, l2 = l1 + fee, l3 = l2 + hed;
  const col = [{ a: 0, b: l1, c: GOLD, s: `+${SRC.gFunding}`, n: "funding" }, { a: l1, b: l2, c: NEG, s: `${fmt(SRC.gFees, 1).replace("-", "−")}`, n: "fees" }, { a: l2, b: l3, c: NEG, s: `${fmt(SRC.gHedge, 1).replace("-", "−")}`, n: "hedge" }];
  return <Svg>
    <line x1={280} x2={1560} y1={zy} y2={zy} stroke={W(0.55)} strokeWidth={2} />
    {col.map((c, i) => { const e = rp(t, 0.05 + i * 0.25, 0.5, EIO); const top = Y(Math.max(c.a, c.a + (c.b - c.a) * e)), bot = Y(Math.min(c.a, c.a + (c.b - c.a) * e));
      return <g key={i}><rect x={xs[i] - w / 2} y={top} width={w} height={Math.max(1, bot - top)} rx={6} fill={c.c} opacity={0.88} />
        {i < 3 && <line x1={xs[i] + w / 2} x2={xs[i + 1] - w / 2} y1={Y(c.b)} y2={Y(c.b)} stroke={W(0.5)} strokeDasharray="5 6" opacity={e} />}
        <Big x={xs[i]} y={c.b >= c.a ? top - 18 : bot + 62} s={c.s} size={52} c={c.c} o={e * (i === 0 ? 1 : 1 - rb)} />
        <Lb x={xs[i]} y={i === 0 ? zy + 44 : Y(c.a) - 16} s={c.n} size={26} c={W(0.75)} o={e} /></g>; })}
    {(() => { const e = rp(t, 0.8, 0.5, EIO); const net = SRC.gNet * e; return <g opacity={1 - rb}><rect x={xs[3] - w / 2} y={zy} width={w} height={-net * k} rx={6} fill={NEG} />
      <Big x={xs[3]} y={zy - net * k + 62} s={`${fmt(SRC.gNet, 1).replace("-", "−")}`} size={60} c={NEG} o={e} /><Lb x={xs[3]} y={zy - 22} s="net" size={26} c={W(0.75)} o={e} /></g>; })()}
    <g opacity={rb}><rect x={xs[3] - w / 2} y={Y(10)} width={w} height={10 * k} rx={6} fill={POS} fillOpacity={0.15 + 0.15 * rp(t, bS)} stroke={POS} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={t * 30} />
      <Big x={xs[3]} y={Y(10) - 24} s="?" size={110} c={POS} /><Lb x={xs[3]} y={zy + 44} s="net" size={26} c={W(0.75)} /></g>
    <Pill x={800} y={140} s="greedy" bg={NEG} size={32} o={rp(t, 0.1) * (1 - 0.6 * rb)} />
    <Lb x={960} y={152} s="→" size={44} c="#fff" o={rb} />
    <Pill x={1120} y={140} s="rebuilt" bg={POS} size={32} o={rb} />
  </Svg>;
};
