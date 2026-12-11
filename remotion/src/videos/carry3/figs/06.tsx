// carry3 · 06_boring — new native figures (1920×1080). The hero = the calm mint line.
// Every printed value is SRC / narration / pure math; illustrative shapes carry no numbers except exact SRC values at their exact points.
// AlwaysOn (toggle) · Dial3 ([2,5] → 3, no drift) · Excite (314 rebalances = the most exciting thing: a flatline EKG) · DatePills
// Depth (guess → Bitcoin −77 → zoom → −1.2, strong hit) · Dinner (lost more splitting a dinner bill) · MintLog ($1 → $1.875) · Compound95 (9.5 %/yr)
// Btc64 / YtdOverlay / Days52 (overlays on reused carry2 figures) · TheEnd (the course-seller "THE END" card torn off the Riddle).
import React from "react";
import { Easing } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { P, arc, L, Hero, W30, W55 } from "../../gpt2/figs/A01";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst } from "../../carry2/figs/08";
import { Coin } from "../../carry2/figs/01";
import { DATES, pathDate, Prism } from "../../carry2/figs/11";
import { Riddle } from "../story";
import { SRC, EQUITY_YE, EQUITY_PATH } from "../data";

type F = React.FC<{ t: number; b: number[] }>;
const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
const TAU = Math.PI * 2;
type Pt = readonly [number, number];

// ───────── two · "Always on": a toggle snaps on (overlay on the BTC/ETH taijitu).
export const AlwaysOn: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const e = rp(t, at - 0.25, 0.4); const on = rp(t, at + 0.1, 0.35, EIO); if (e <= 0) return null;
  return <Svg><g opacity={e} transform="translate(1620,210)">
    <rect x={-76} y={-38} width={152} height={76} rx={38} fill={on > 0.5 ? "rgba(166,235,197,0.28)" : W(0.08)} stroke={on > 0.5 ? POS : "#fff"} strokeWidth={3} />
    <circle cx={lerp(-38, 38, on)} cy={0} r={28} fill={on > 0.5 ? POS : "#fff"} />
    <Burst t={t} at={at + 0.45} x={38} y={0} r0={30} r1={140} c={POS} />
    <Pill x={0} y={90} s="always on" bg={on > 0.5 ? POS : "#fff"} size={28} />
  </g></Svg>;
};

// ───────── band · the leverage dial: drifts to 5×, outside [2, 5] → reset to 3× and HOLDS (no drift, so it never prints an in-between value at the cut).  b = [five, three]
export const Dial3: F = ({ t, b }) => {
  const cx = 960, cy = 640, R = 400; const A = (Lv: number) => Math.PI + ((Lv - 1) / 5) * Math.PI; const e = rp(t, 0.05, 0.6, EIO);
  const hit = b[0] + 0.3, snap = b[1]; const Lv = t < hit ? lerp(3, 5, c01(t / hit) ** 1.6) + 0.06 * Math.sin(t * 7) * (1 - c01(t / hit)) : t < snap ? 5.08 + 0.05 * Math.sin(t * 11) : lerp(5.08, 3, rp(t, snap, 0.35, EIO));
  const [nx, ny] = P(cx, cy, R - 40, A(Lv)); const flash = c01((t - snap - 0.3) / 0.8); const shown = t >= snap + 0.35 ? "3.0×" : t >= hit && t < snap ? "> 5×" : `${Math.min(5, Lv).toFixed(1)}×`;
  return <Svg>
    <path d={arc(cx, cy, R, Math.PI, Math.PI + Math.PI * e)} fill="none" stroke={W30} strokeWidth={3} />
    <path d={arc(cx, cy, R, A(2), A(5))} fill="none" stroke={C.peach} strokeWidth={22} opacity={0.35 * e} />
    {[1, 2, 3, 4, 5, 6].map((lv) => { const [x0, y0] = P(cx, cy, R - 20, A(lv)), [x1, y1] = P(cx, cy, R + 24, A(lv)), [tx, ty] = P(cx, cy, R + 70, A(lv));
      return <g key={lv} opacity={e}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={lv === 2 || lv === 5 ? C.peach : lv === 3 ? POS : W55} strokeWidth={lv === 3 ? 5 : 3} /><L x={tx} y={ty + 12} s={`${lv}×`} size={lv === 2 || lv === 3 || lv === 5 ? 40 : 30} c={lv === 2 || lv === 5 ? C.peach : lv === 3 ? POS : W(0.5)} /></g>; })}
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={cy} r={18} fill="#fff" />
    {t > hit && t < snap + 0.2 && <circle cx={P(cx, cy, R, A(5.08))[0]} cy={P(cx, cy, R, A(5.08))[1]} r={24 + 20 * Math.sin(t * 10)} fill="none" stroke={NEG} strokeWidth={4} />}
    {flash > 0 && flash < 1 && <circle cx={P(cx, cy, R, A(3))[0]} cy={P(cx, cy, R, A(3))[1]} r={20 + 90 * flash} fill="none" stroke={POS} strokeWidth={4} opacity={1 - flash} />}
    <Hero x={cx} y={cy + 150} s={shown} size={110} a="middle" c={t >= snap + 0.35 ? POS : t >= hit ? NEG : "#fff"} />
  </Svg>;
};

// ───────── thrill · "the most exciting thing it did in seven years": an EKG monitor, 2019 → 2026, flat but for 314 identical tiny blips;
//            a ×10 lens finds… the same tiny blips; a party horn releases one single confetto.  The 314 stays on screen.  b = [exciting, seven]
const BL = (() => { const q = rng(3141); return Array.from({ length: SRC.rebalances }, () => q()).sort((a, c) => a - c); })();
export const Excite: F = ({ t, b }) => {
  const x0 = 200, x1 = 1320, y = 560; const sw = rp(t, 0.05, 1.6, (x) => x); const hx = lerp(x0, x1, sw);
  const trace = (amp: number, xa: number, xb: number, yy: number, sx = 1, ox = 0) => { const pts: Pt[] = [[xa, yy]]; BL.forEach((u) => { const x = ox + (lerp(x0, x1, u) - ox) * sx; if (x < xa || x > xb) return; pts.push([x - 2.5 * sx, yy], [x, yy - amp], [x + 2.5 * sx, yy]); }); pts.push([xb, yy]); return pts; };
  const main = trace(5, x0, hx, y); const lens = rp(t, b[0] - 0.1, 0.5, EIO); const lx = 760, ly = 790, LR = 110;
  const pop = rp(t, b[0] + 0.7, 0.3, BK); const conf = c01((t - b[0] - 0.9) / 1.6);
  return <Svg>
    <defs><clipPath id="k6-lens"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    <line x1={170} x2={170} y1={y + 40} y2={y - 300} stroke={W(0.45)} strokeWidth={2} /><path d={`M160,${y - 284} L170,${y - 304} L180,${y - 284}`} fill="none" stroke={W(0.45)} strokeWidth={2} />
    <text transform={`translate(140,${y - 130}) rotate(-90)`} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={28}>excitement</text>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.08)} strokeWidth={14} />
    <path d={poly(main)} fill="none" stroke={POS} strokeWidth={3} strokeLinejoin="round" />
    {sw < 1 && <circle cx={hx} cy={y} r={9} fill="#fff" />}
    {sw < 1 && <rect x={hx + 10} y={y - 60} width={60} height={120} fill="#04090D" opacity={0.6} />}
    <Lb x={x0} y={y + 60} s="2019" size={26} c={W(0.6)} /><Lb x={x1} y={y + 60} s="2026" size={26} c={W(0.6)} />
    {/* seven-year bracket */}
    <g opacity={rp(t, b[1] - 0.1, 0.4)}><path d={`M${x0},${y - 120} L${x0},${y - 140} L${x1},${y - 140} L${x1},${y - 120}`} fill="none" stroke={W(0.5)} strokeWidth={2} /><Pill x={(x0 + x1) / 2} y={y - 140} s="7 years" size={28} /></g>
    {/* ×10 lens: still flat */}
    {lens > 0 && <g opacity={lens}>
      <line x1={lx} y1={y + 8} x2={lx} y2={ly - LR} stroke={W(0.35)} strokeDasharray="3 6" />
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.7)" />
      <g clipPath="url(#k6-lens)"><path d={poly(trace(10, lx - LR - 20, lx + LR + 20, ly + 20, 10, lx))} fill="none" stroke={POS} strokeWidth={3} /></g>
      <circle cx={lx} cy={ly} r={LR} fill="none" stroke="#fff" strokeWidth={4} />
      <Lb x={lx + LR + 20} y={ly - LR + 30} s="×10" size={32} c={C.peach} a="start" />
    </g>}
    {/* party horn: one confetto */}
    {pop > 0 && <g>
      <g transform={`translate(${x1 + 40},${y - 10}) rotate(-30) scale(${pop})`}><path d="M0,0 L70,-18 L70,18 Z" fill={C.peach} /><circle cx={72} cy={0} r={5} fill="#fff" /></g>
      {conf > 0 && conf < 1 && <rect x={x1 + 120 + 30 * Math.sin(conf * 9)} y={y - 120 + conf * 300} width={14} height={8} fill={GOLD} transform={`rotate(${conf * 500} ${x1 + 127 + 30 * Math.sin(conf * 9)} ${y - 116 + conf * 300})`} />}
    </g>}
    <Big x={1600} y={560} s={`${SRC.rebalances}`} size={140} c="#fff" />
    <Pill x={1600} y={630} s="rebalances" size={30} />
  </Svg>;
};

// ───────── pays · overlay pills on the 15,107 lattice: the real first and last dates.
export const DatePills: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Pill x={330} y={175} s="Nov 2019" size={30} o={rp(t, b[0] - 0.1, 0.4)} />
  <Pill x={1450} y={175} s="Oct 2026" size={30} o={rp(t, b[1] - 0.1, 0.4)} />
</Svg>;

// ───────── guess → btc → dd · underwater chart. Guess: an empty depth slot "?". Bitcoin dives to −77 % (scale −80 %).
//            {dd}: the mint line appears hugging zero, the axis zooms ×50 and its worst point lands: −1.2 %.  b = [btc, 77 lands, dd, −1.2 lands]
const BTCK: Pt[] = [[2019.9, -8], [2020.05, -4], [2020.2, -52], [2020.45, -22], [2020.85, 0], [2021.15, -3], [2021.3, 0], [2021.55, -50], [2021.86, 0], [2022.2, -40], [2022.45, -66], [2022.88, SRC.btcDD], [2023.3, -50], [2023.8, -40], [2024.2, 0], [2024.6, -24], [2024.95, 0], [2025.3, -28], [2025.7, -6], [2026.1, -32], [2026.4, -22], [2026.8, -30]];
const T0 = DATES[0], T1 = DATES[8];
const BTC = (() => { const q = rng(77); const out = Array.from({ length: 300 }, (_, i) => { const d = lerp(T0, T1, i / 299); let j = 0; while (j < BTCK.length - 2 && BTCK[j + 1][0] < d) j++;
  const [d0, v0] = BTCK[j], [d1, v1] = BTCK[j + 1]; const u = c01((d - d0) / (d1 - d0)); const s = (1 - Math.cos(Math.PI * u)) / 2; const v = lerp(v0, v1, s);
  return [d, Math.min(0, Math.max(SRC.btcDD, v + (v < -2 ? (q() - 0.5) * 5 : 0)))] as [number, number]; });
  let k = 0; out.forEach((p, i) => { if (Math.abs(p[0] - 2022.88) < Math.abs(out[k][0] - 2022.88)) k = i; }); out[k] = [out[k][0], SRC.btcDD]; return { pts: out, arg: k }; })();
const DDM = (() => { let mx = -1; const raw = EQUITY_PATH.map((v) => { mx = Math.max(mx, v); return v / mx - 1; }); const mn = Math.min(...raw); const d = raw.map((x) => (x / mn) * SRC.maxDD); return { pts: d, arg: d.indexOf(Math.min(...d)) }; })();
export const Depth: F = ({ t, b }) => {
  const X = (d: number) => 240 + ((d - T0) / (T1 - T0)) * 1300; const Yt = 340, Yb = 800;
  const zm = rp(t, b[2] + 0.2, 1.0, EIO); const D = Math.exp(lerp(Math.log(82), Math.log(1.6), zm)); const Y = (v: number) => Yt + (-v / D) * (Yb - Yt);
  const e = rp(t, 0, 0.5); const g0 = 1 - rp(t, b[0] - 0.3, 0.4); const bd = rp(t, b[0], Math.max(0.6, b[1] - b[0] - 0.2), EIO);
  const bPts = BTC.pts.filter((p) => (p[0] - T0) / (T1 - T0) <= bd + 1e-6).map(([d, v]) => [X(d), Y(v)] as Pt); const bh = bPts[bPts.length - 1];
  const md = rp(t, b[2], 0.4); const mPts = DDM.pts.map((v, i) => [X(pathDate(i)), Y(v)] as Pt);
  const l77 = rp(t, b[1], 0.35, BK); const l12 = rp(t, b[3], 0.35, BK); const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  const [bx, by] = [X(BTC.pts[BTC.arg][0]), Y(SRC.btcDD)]; const [mx, my] = [X(pathDate(DDM.arg)), Y(SRC.maxDD)];
  const fl = t >= b[2] ? c01(1 - (t - b[2]) / 0.5) : 0;
  return <><Svg>
    <defs><clipPath id="k6-uw"><rect x={230} y={Yt - 6} width={1330} height={Yb - Yt + 40} /></clipPath>
      <linearGradient id="k6-uwg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.1} /><stop offset="1" stopColor={NEG} stopOpacity={0.45} /></linearGradient></defs>
    {fl > 0 && <rect x={0} y={Yt - 20} width={1920} height={40} fill={POS} opacity={0.3 * fl} />}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr) => <g key={yr} opacity={e}><line x1={X(yr)} x2={X(yr)} y1={Yt} y2={Yb} stroke={W(0.07)} /><Lb x={X(yr)} y={Yb + 56} s={`${yr}`} size={24} c={W(0.55)} /></g>)}
    {[-20, -40, -60, -80].map((v) => <g key={v} opacity={(1 - zm) * rp(t, b[0] - 0.2, 0.5)}><line x1={240} x2={1540} y1={Y(v)} y2={Y(v)} stroke={W(0.12)} strokeDasharray="3 9" /><Lb x={222} y={Y(v) + 9} s={`−${-v}%`} a="end" size={24} c={W(0.6)} /></g>)}
    {[-0.5, -1.0, -1.5].map((v) => <g key={v} opacity={zm}><line x1={240} x2={1540} y1={Y(v)} y2={Y(v)} stroke={W(0.12)} strokeDasharray="3 9" /><Lb x={222} y={Y(v) + 9} s={`−${(-v).toFixed(1)}%`} a="end" size={24} c={W(0.6)} /></g>)}
    <g clipPath="url(#k6-uw)">
      {bd > 0 && bPts.length > 1 && <g opacity={1 - zm}><path d={`${poly(bPts)} L${bh[0]},${Yt} L240,${Yt} Z`} fill="url(#k6-uwg)" /><path d={smoothPath(bPts)} fill="none" stroke={NEG} strokeWidth={3.5} /></g>}
      {md > 0 && <g opacity={md}><path d={`${poly(mPts)} L${mPts[mPts.length - 1][0]},${Yt} L240,${Yt} Z`} fill={POS} fillOpacity={0.28} /><path d={smoothPath(mPts)} fill="none" stroke={POS} strokeWidth={4.5} /></g>}
    </g>
    <line x1={240} x2={1540} y1={Yt} y2={Yt} stroke="#fff" strokeWidth={2.5} opacity={e} /><Lb x={222} y={Yt + 9} s="0%" a="end" size={26} c="#fff" o={e} />
    {/* the guess slot */}
    {g0 > 0 && <g opacity={g0 * e}>
      <line x1={890} x2={890} y1={Yt + 10} y2={lerp(560, 760, pulse)} stroke="#fff" strokeWidth={3} strokeDasharray="10 9" />
      <path d={`M872,${lerp(560, 760, pulse) - 18} L890,${lerp(560, 760, pulse)} L908,${lerp(560, 760, pulse) - 18}`} fill="none" stroke="#fff" strokeWidth={3} />
      <Big x={1060} y={640} s="?" size={240} c={C.peach} />
      <Pill x={890} y={Yt - 50} s="worst drawdown" size={30} />
    </g>}
    {/* Bitcoin −77 */}
    {l77 > 0 && <g opacity={l77 * (1 - 0.55 * zm)}>
      {zm < 0.5 && <><circle cx={bx} cy={by} r={10} fill="#fff" /><line x1={240} x2={1540} y1={by} y2={by} stroke={NEG} strokeDasharray="6 8" opacity={0.6} /></>}
      <g transform={`translate(380,250) scale(${lerp(1.3, 1, l77) * lerp(1, 0.6, zm)})`}><Big x={0} y={0} s={`−${-SRC.btcDD}%`} size={110} c={NEG} a="start" /></g>
    </g>}
    <Burst t={t} at={b[1]} x={bx} y={by} r0={20} r1={200} c={NEG} />
    {/* the mint line's worst point */}
    {l12 > 0 && <g>
      <line x1={240} x2={1540} y1={my} y2={my} stroke={POS} strokeDasharray="6 8" opacity={0.7 * l12} />
      <circle cx={mx} cy={my} r={11} fill="#fff" opacity={l12} />
      <g opacity={l12} transform={`translate(1540,250) scale(${lerp(1.4, 1, l12)})`}><Big x={0} y={0} s={`−${(-SRC.maxDD).toFixed(1)}%`} size={130} c={POS} a="end" /></g>
    </g>}
    <Burst t={t} at={b[3]} x={mx} y={my} r0={20} r1={240} c={POS} />
    <Burst t={t} at={b[2]} x={890} y={Yt} r0={40} r1={600} c={POS} d={0.8} />
  </Svg><LogoAt slug="bitcoin" t={t} at={b[0]} x={320} y={212} h={70} /></>;
};

// ───────── dinner · "I've lost more than that splitting a dinner bill": the dollar coin with its −1.2 % sliver vs a receipt torn four ways, unevenly.  b = [splitting, dinner]
export const Dinner: F = ({ t, b }) => {
  const cx = 560, cy = 480, R = 220; const e = rp(t, 0, 0.5, EIO); const sl = rp(t, 0.2, 0.5, BK); const a0 = -Math.PI / 2, a1 = a0 + TAU * (-SRC.maxDD / 100);
  const ox = Math.cos((a0 + a1) / 2) * 40 * sl, oy = Math.sin((a0 + a1) / 2) * 40 * sl;
  const sec = (r: number) => `M0,0 L${Math.cos(a0) * r},${Math.sin(a0) * r} A${r} ${r} 0 0 1 ${Math.cos(a1) * r},${Math.sin(a1) * r} Z`;
  const rx = 1330, ry = 470, rw = 320, rh = 460; const tear = rp(t, b[0], 0.6, EIO); const you = rp(t, b[1], 0.4);
  const cuts = [0, 0.42, 0.6, 0.83, 1]; const off = [-1.5, -0.5, 0.5, 1.5]; const rot = [-9, -3, 4, 10];
  const zig = Array.from({ length: 17 }, (_, i) => `L${rx + rw / 2 - (i / 16) * rw},${ry + rh / 2 + (i % 2 ? 14 : 0)}`).join(" ");
  const receipt = <g>
    <path d={`M${rx - rw / 2},${ry - rh / 2} L${rx + rw / 2},${ry - rh / 2} ${zig} Z`} fill="rgba(255,255,255,0.92)" />
    <circle cx={rx} cy={ry - rh / 2 + 70} r={38} fill="none" stroke="#04090D" strokeWidth={4} /><circle cx={rx} cy={ry - rh / 2 + 70} r={22} fill="none" stroke="#04090D" strokeOpacity={0.4} strokeWidth={2} />
    <line x1={rx - 62} x2={rx - 62} y1={ry - rh / 2 + 36} y2={ry - rh / 2 + 104} stroke="#04090D" strokeWidth={4} strokeLinecap="round" /><line x1={rx + 62} x2={rx + 62} y1={ry - rh / 2 + 36} y2={ry - rh / 2 + 104} stroke="#04090D" strokeWidth={4} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={rx - rw / 2 + 30} y={ry - rh / 2 + 150 + i * 36} width={120 + ((i * 37) % 70)} height={12} rx={6} fill="#04090D" opacity={0.35} /><rect x={rx + rw / 2 - 90} y={ry - rh / 2 + 150 + i * 36} width={60} height={12} rx={6} fill="#04090D" opacity={0.35} /></g>)}
    <rect x={rx - rw / 2 + 30} y={ry + rh / 2 - 60} width={rw - 60} height={18} rx={9} fill="#04090D" opacity={0.7} />
  </g>;
  return <Svg>
    <defs>{cuts.slice(0, 4).map((c0, i) => <clipPath key={i} id={`k6-rc${i}`}><rect x={rx - rw / 2 + c0 * rw} y={ry - rh / 2 - 10} width={(cuts[i + 1] - c0) * rw + 0.5} height={rh + 40} /></clipPath>)}</defs>
    <g opacity={e} transform={`translate(${cx},${cy})`}>
      <circle r={R + 16} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={1.5} />
      <path d={`M0,0 L${Math.cos(a1) * R},${Math.sin(a1) * R} A${R} ${R} 0 1 1 ${Math.cos(a0) * R},${Math.sin(a0) * R} Z`} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={3.5} />
      <text y={36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={100} fontWeight={300}>$1</text>
      <g transform={`translate(${ox},${oy})`}><path d={sec(R)} fill={NEG} stroke={NEG} strokeWidth={2} /></g>
      <Lb x={90} y={-R - 50} s={`−${(-SRC.maxDD).toFixed(1)}%`} size={52} c={NEG} a="start" o={sl} />
    </g>
    <Big x={945} y={500} s="<" size={140} c={C.peach} o={rp(t, b[0] - 0.2, 0.4)} />
    {cuts.slice(0, 4).map((_, i) => <g key={i} transform={`translate(${off[i] * 70 * tear},${(i % 2 ? 26 : -18) * tear}) rotate(${rot[i] * tear} ${rx} ${ry})`} opacity={rp(t, 0.1, 0.4)}>
      <g clipPath={`url(#k6-rc${i})`}>{receipt}</g>
      {i === 0 && you > 0 && <rect x={rx - rw / 2 - 6} y={ry - rh / 2 - 6} width={cuts[1] * rw + 12} height={rh + 32} rx={8} fill="none" stroke={NEG} strokeWidth={4} opacity={you} />}
    </g>)}
    <Pill x={rx} y={ry - rh / 2 - 60} s="÷ 4" size={34} o={tear} />
    <Pill x={rx - rw / 2 + cuts[1] * rw / 2 - 105} y={ry + rh / 2 + 80} s="you" bg={NEG} size={30} o={you} />
  </Svg>;
};

// ───────── final · $1 → $1.875 on a log axis, MINT (the hero line); year-end coin values are exact compounding of SRC.years.  b = [eighty]
const LX = (d: number) => 230 + ((d - 2019.8) / 7.1) * 1240;
const LY = (v: number) => 800 - ((Math.log(v) - Math.log(0.95)) / (Math.log(2.0) - Math.log(0.95))) * 560;
const LPTS: Pt[] = EQUITY_PATH.map((v, i) => [LX(pathDate(i)), LY(v)] as Pt);
export const MintLog: F = ({ t, b }) => {
  const p = rp(t, 0.15, Math.max(0.8, b[0] - 0.15), EIO); const n = Math.max(2, Math.round(LPTS.length * p)); const tip = LPTS[n - 1]; const dNow = pathDate(n - 1);
  const k = DATES.reduce((a, d, i) => (d <= dNow + 1e-6 ? i : a), 0); const done = p > 0.999; const lab = done ? `$${SRC.final}` : `$${EQUITY_YE[k].toFixed(2)}`;
  const fin = rp(t, b[0], 0.4, BK); const land = 0.15 + Math.max(0.8, b[0] - 0.15);
  return <Svg>
    {[1, 1.25, 1.5, 1.75, 2].map((v) => <g key={v}><line x1={230} x2={1470} y1={LY(v)} y2={LY(v)} stroke={W(v === 1 ? 0.35 : 0.1)} strokeDasharray={v === 1 ? undefined : "3 9"} /><Lb x={210} y={LY(v) + 9} s={`$${v.toFixed(2)}`} a="end" size={24} c={W(0.55)} /></g>)}
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <g key={y}><line x1={LX(y)} x2={LX(y)} y1={800} y2={812} stroke={W(0.4)} /><Lb x={LX(y)} y={848} s={`${y}`} size={24} c={W(0.55)} /></g>)}
    <path d={`${poly(LPTS.slice(0, n))} L${tip[0]},${LY(0.95)} L230,${LY(0.95)} Z`} fill={POS} fillOpacity={0.07} />
    <path d={poly(LPTS.slice(0, n))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    {DATES.map((d, i) => i < 8 && d <= dNow + 1e-6 && <circle key={i} cx={LX(d)} cy={LY(EQUITY_YE[i])} r={6} fill="#fff" />)}
    <Burst t={t} at={0} x={LPTS[0][0]} y={LPTS[0][1]} r0={30} r1={260} c={POS} />
    <Burst t={t} at={land} x={tip[0]} y={tip[1]} r0={56} r1={300} c={POS} />
    <Burst t={t} at={land + 0.12} x={tip[0]} y={tip[1]} r0={56} r1={200} c="#fff" />
    <Coin x={tip[0]} y={tip[1] - 2} r={60} t={t} s={lab} col={POS} size={done ? 28 : 28} glow={fin} />
    <g opacity={fin} transform={`translate(${LX(2023.6)},${LY(SRC.final) - 120}) scale(${lerp(1.3, 1, fin)})`}><Big x={0} y={0} s={`$1 → $${SRC.final}`} size={110} c={POS} /></g>
  </Svg>;
};

// ───────── cagr · 9.5 %/yr: nested squares, each ×1.095 and turned (geometric growth), mint; the number lands fast and holds.
export const Compound95: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470; const g = rp(t, 0.05, 0.7, EIO); const v = t >= 0.75 ? SRC.cagr : SRC.cagr * g;
  return <Svg>
    {Array.from({ length: 8 }, (_, k) => { const s = 190 * Math.pow(1 + SRC.cagr / 100, k * 1.6); const e = rp(t, 0.03 + k * 0.08, 0.35); const a = k * 7 + t * (k % 2 ? 3 : -3);
      return <rect key={k} x={cx - s / 2} y={cy - s / 2} width={s} height={s} fill="none" stroke={k === 7 ? POS : W(0.25 + k * 0.06)} strokeWidth={k === 7 ? 3 : 1.6} transform={`rotate(${a} ${cx} ${cy})`} opacity={e} />; })}
    <Big x={cx} y={cy + 50} s={`${v.toFixed(1)}%`} size={160} c={POS} />
    <Lb x={cx} y={cy + 110} s="per year" size={30} c="#fff" o={rp(t, 0.3)} />
    <Lb x={cx} y={885} s="(1 + r)ᵗ ,  r = 0.095" size={40} c="#fff" o={rp(t, 0.5)} />
    <Burst t={t} at={0.75} x={cx} y={cy} r0={120} r1={420} c={POS} />
  </Svg>;
};

// ───────── y22 overlay · "when Bitcoin lost 64 %" (top-left of the ×10 loupe figure).
export const Btc64: React.FC<{ t: number; at: number }> = ({ t, at }) => <>
  <Svg><g opacity={rp(t, at - 0.1, 0.35)}><Big x={750} y={250} s={`${SRC.btc2022}%`.replace("-", "−")} size={86} c={NEG} a="start" /><Lb x={752} y={296} s="2022" size={26} c={W(0.6)} a="start" /></g></Svg>
  <LogoAt slug="bitcoin" t={t} at={at - 0.1} x={690} y={222} h={60} />
</>;

// ───────── rest overlay · 2026 so far: a solid +1.2 prism inside the dashed (unfinished-year) outline of the skyline.
export const YtdOverlay: React.FC<{ t: number; at: number }> = ({ t, at }) => { const x = 210 + 7 * 196, base = 800, k = 15.5; const g = rp(t, at - 0.15, 0.5, EIO); const v = SRC.years[7][1];
  return <Svg>
    <Prism x={x} y={base} w={110} h={Math.max(1, v * k * g)} d={[36, -20]} col={POS} />
    <Big x={x + 72} y={base - 80 - 50} s={`+${v}`} size={70} c="#fff" o={rp(t, at - 0.1, 0.3)} />
    <Burst t={t} at={at} x={x + 55} y={base - 20} r0={30} r1={160} c={POS} />
    <Lb x={x + 55} y={base + 76} s="YTD" size={22} c={W(0.5)} o={rp(t, at - 0.1, 0.3)} />
  </Svg>; };

// ───────── mania overlay · "fifty-two days".
export const Days52: React.FC<{ t: number; at: number }> = ({ t, at }) => <Svg><Pill x={1560} y={720} s={`${SRC.maniaDays} days`} bg={C.peach} size={34} o={rp(t, at - 0.1, 0.4)} /></Svg>;

// ───────── seller → notdone · the Riddle (8/8 years positive on the right); a course-seller "THE END" card drops over it, then tears in two.  b = [that's, not]
export const TheEnd: F = ({ t, b }) => {
  const inC = rp(t, b[0], 0.5, BK); const tear = rp(t, b[1], 0.6, EIO); const k = 1 - 0.75 * rp(t, b[0], 0.4) * (1 - rp(t, b[1], 0.4));
  const cx = 960, cy = 470, w = 880, h = 420; const jag = Array.from({ length: 11 }, (_, i) => [cx + (i % 2 ? 22 : -18), cy - h / 2 - 20 + (i / 10) * (h + 40)] as Pt);
  const leftClip = `M${cx - w},${cy - h} ${jag.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${cx - w},${cy + h} Z`;
  const rightClip = `M${cx + w},${cy - h} ${jag.map((p) => `L${p[0]},${p[1]}`).join(" ")} L${cx + w},${cy + h} Z`;
  const card = <g>
    <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={16} fill="#0B0F14" stroke={GOLD} strokeWidth={4} />
    <rect x={cx - w / 2 + 18} y={cy - h / 2 + 18} width={w - 36} height={h - 36} rx={10} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} />
    <text x={cx} y={cy + 44} textAnchor="middle" fill={GOLD} fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontSize={150} letterSpacing="0.04em">THE END</text>
    {Array.from({ length: 5 }, (_, i) => { const x = cx - 120 + i * 60, y = cy + 130; return <path key={i} d={`M${x},${y - 18} L${x + 5},${y - 5} L${x + 19},${y - 5} L${x + 8},${y + 4} L${x + 12},${y + 18} L${x},${y + 9} L${x - 12},${y + 18} L${x - 8},${y + 4} L${x - 19},${y - 5} L${x - 5},${y - 5} Z`} fill={GOLD} />; })}
    {[[-380, -150], [370, -140], [-400, 140], [395, 150]].map(([dx, dy], i) => { const s = 0.6 + 0.4 * Math.sin(t * 5 + i * 1.7); return <path key={i} d={`M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5 Z`} fill="#fff" opacity={0.8} transform={`translate(${cx + dx},${cy + dy}) scale(${s})`} />; })}
  </g>;
  return <>
    <Riddle t={t} k={k} />
    {inC > 0 && tear < 1 && <Svg>
      <defs><clipPath id="k6-tl"><path d={leftClip} /></clipPath><clipPath id="k6-tr"><path d={rightClip} /></clipPath></defs>
      <g opacity={c01(inC * 1.5) * (1 - tear * 0.8)} transform={`translate(${cx},${cy}) scale(${lerp(1.35, 1, inC)}) rotate(${lerp(-6, 0, inC)}) translate(${-cx},${-cy})`}>
        <g transform={`translate(${-640 * tear},${80 * tear}) rotate(${-14 * tear} ${cx} ${cy})`}><g clipPath="url(#k6-tl)">{card}</g></g>
        <g transform={`translate(${640 * tear},${-60 * tear}) rotate(${12 * tear} ${cx} ${cy})`}><g clipPath="url(#k6-tr)">{card}</g></g>
      </g>
    </Svg>}
    <Svg><Burst t={t} at={b[1]} x={cx} y={cy} r0={60} r1={520} c={C.peach} d={0.8} /></Svg>
  </>;
};
