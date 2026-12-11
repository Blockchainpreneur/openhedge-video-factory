// 10_greedy — native 1920×1080 figures: the greedy top-10 funding rotation and why high yield is a price.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, fmt, Tag, EIO, EZ, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, L, Big, P, W, gauss } from "../../gpt2/figs/A05";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";
import { Easing } from "remotion";

type F = React.FC<{ t: number; b?: number[] }>;
const LIN = Easing.linear;
const Abs: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;
const dot = (x: number, y: number, r: number) => `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
const PAL = [C.peach, TEAL, LILAC, GOLD, POS, "#fff"];
const bb = (b: number[] | undefined, i: number, d = 99) => (b && b[i] !== undefined ? b[i] : d);

// ── 1 · Greedy logic: if BTC pays 10 %, why not the coins that pay 50 % or 100 %?  b = [bitcoin, fifty, hundred]
export const GreedyBars: F = ({ t, b }) => {
  const base = 800, Y = (v: number) => base - v * 5.4; const grid = rp(t, 0.05, 0.9, EIO);
  const bars = [{ x: 640, v: 10, at: bb(b, 0), c: POS, lab: "BTC" }, { x: 1040, v: 50, at: bb(b, 1), c: C.peach, lab: "?" }, { x: 1440, v: 100, at: bb(b, 2), c: GOLD, lab: "?" }];
  return <>
    <Svg>
      {[0, 25, 50, 75, 100].map((v, i) => <g key={v} opacity={grid}><line x1={460} x2={lerp(460, 1620, grid)} y1={Y(v)} y2={Y(v)} stroke={W(v ? 0.12 : 0.4)} strokeDasharray={v ? "4 10" : undefined} strokeWidth={v ? 1.4 : 2.5} />
        <L x={440} y={Y(v) + 9} s={`${v}%`} a="end" size={26} o={rp(t, 0.1 + i * 0.08)} /></g>)}
      <L x={440} y={Y(100) - 50} s="funding / yr" a="end" size={26} o={grid} />
      {bars.map((B, i) => { const ghost = rp(t, 0.3 + i * 0.25, 0.6); const e = rp(t, B.at, 0.8, EIO); const h = B.v * 5.4 * e; const w = 190;
        return <g key={i}>
          <rect x={B.x - w / 2} y={Y(B.v)} width={w} height={B.v * 5.4} fill="none" stroke={W(0.3)} strokeDasharray="6 8" strokeWidth={1.6} opacity={ghost * (1 - e)} />
          <defs><linearGradient id={`gb-g${i}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={B.c} stopOpacity={0.25} /><stop offset="1" stopColor={B.c} stopOpacity={0.9} /></linearGradient></defs>
          <rect x={B.x - w / 2} y={base - h} width={w} height={h} fill={`url(#gb-g${i})`} />
          {Array.from({ length: Math.floor(h / 14) }, (_, k) => <line key={k} x1={B.x - w / 2} x2={B.x + w / 2} y1={base - 7 - k * 14} y2={base - 7 - k * 14} stroke="#0A0A0A" strokeOpacity={0.18} />)}
          <rect x={B.x - w / 2} y={base - h} width={w} height={4} fill={B.c} opacity={e} />
          <Big x={B.x} y={base - h - 28} s={`${Math.round(B.v * e)}%`} a="middle" size={i === 2 ? 120 : 100} c={B.c} o={rp(t, B.at + 0.1, 0.4)} />
          {i > 0 && <L x={B.x} y={base + 52} s={B.lab} size={40} c={W(0.6)} o={ghost} />}
        </g>; })}
      {[1, 2].map((i) => { const e = rp(t, bb(b, i) + 0.45, 0.7, EIO); const x0 = 640, x1 = bars[i].x, y0 = Y(10) - 150, y1 = Y(bars[i].v) - 150; const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 90 - i * 30;
        return <g key={i} opacity={e}><path d={`M${x0},${y0} Q${mx},${my} ${x1 - 60},${y1 + 10}`} fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="6 7" pathLength={1} style={{ strokeDasharray: `${e} 1` }} />
          <Tag x={mx} y={(y0 + y1) / 2 - 70 - i * 15} s={`×${bars[i].v / 10}`} size={30} bg={i === 2 ? GOLD : C.peach} o={rp(t, bb(b, i) + 0.8, 0.4)} /></g>; })}
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={bb(b, 0)} x={640} y={base + 52} h={58} />
  </>;
};

// ── 2 · Universe: 901 perps ever listed on Binance, the dead ones included.  b = [binance, count, dead]
const UCX = 700, UCY = 470, UR = 300;
const UNI = (() => { const q = rng(41); const n = SRC.perpsEver; const pts = Array.from({ length: n }, (_, i) => { const r = UR * Math.sqrt((i + 0.5) / n), a = i * 2.39996323; return { x: UCX + Math.cos(a) * r, y: UCY + Math.sin(a) * r, dead: false, spot: false, s: 4 + q() * 2.6 }; });
  const idx = pts.map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  idx.slice(0, SRC.withSpot).forEach((i) => (pts[i].spot = true));
  pts.forEach((p) => (p.dead = q() < (p.spot ? 0.18 : 0.5))); return pts; })();
export const Universe: F = ({ t, b }) => {
  const bC = bb(b, 1, 3.6), dead = rp(t, bb(b, 2), 0.7); const NB = 24; const prog = rp(t, 0.1, bC + 0.2, LIN);
  const batches = Array.from({ length: NB }, (_, k) => { const lo = Math.floor((k * UNI.length) / NB), hi = Math.floor(((k + 1) * UNI.length) / NB); const o = rp(t, 0.1 + (k / NB) * (bC + 0.1), 0.35);
    let alive = "", dd = "", x = ""; for (let i = lo; i < hi; i++) { const p = UNI[i]; if (p.dead) { dd += dot(p.x, p.y, p.s); x += `M${p.x - p.s},${p.y - p.s}L${p.x + p.s},${p.y + p.s}M${p.x + p.s},${p.y - p.s}L${p.x - p.s},${p.y + p.s}`; } else alive += dot(p.x, p.y, p.s); }
    return <g key={k} opacity={o}><path d={alive} fill={C.peach} fillOpacity={0.9} /><path d={dd} fill={C.peach} fillOpacity={0.9 * (1 - dead)} stroke={NEG} strokeWidth={1.6} strokeOpacity={dead} /><path d={x} stroke={NEG} strokeWidth={1.4} opacity={dead} /></g>; });
  const ring = rp(t, 0.05, 1.2, EIO);
  return <>
    <Svg>
      <circle cx={UCX} cy={UCY} r={UR + 34} fill="none" stroke={W(0.35)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${UCX} ${UCY})`} />
      {Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2 + t * 0.05; const [x1, y1] = P(a, UR + 44, UCX, UCY), [x2, y2] = P(a, UR + (i % 9 ? 52 : 62), UCX, UCY); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.3)} opacity={ring} />; })}
      {batches}
      <Big x={1170} y={560} s={fmt(Math.round(SRC.perpsEver * c01(prog)))} size={230} c={C.peach} />
      <L x={1180} y={630} s="perps ever listed" a="start" size={32} o={rp(t, 0.6)} />
      <g opacity={dead}><Tag x={1300} y={720} s="dead ones included" bg={NEG} size={30} /></g>
    </Svg>
    <LogoAt slug="binance" t={t} at={bb(b, 0)} x={1390} y={300} h={74} />
  </>;
};

// ── 3 · Venn: 901 perps ∩ spot market = 469.  b = [real(spot circle), perpetual]
const SPX = 1150, VR = 340;
const LENS = (() => { const pts: [number, number][] = []; const s = 11.5; for (let y = UCY - VR; y < UCY + VR; y += s * 0.866) for (let x = UCX; x < SPX + VR; x += s) { const xx = x + ((Math.round((y - UCY) / (s * 0.866)) & 1) ? s / 2 : 0);
    if (Math.hypot(xx - UCX, y - UCY) < VR - 10 && Math.hypot(xx - SPX, y - UCY) < VR - 10) pts.push([xx, y]); }
  const mx = (UCX + SPX) / 2; pts.sort((a, b2) => Math.hypot(a[0] - mx, a[1] - UCY) - Math.hypot(b2[0] - mx, b2[1] - UCY)); const top = pts.slice(0, SRC.withSpot); top.sort((a, b2) => a[1] - b2[1] || a[0] - b2[0]); return top; })();
const SPOTS = UNI.filter((p) => p.spot).slice().sort((a, b2) => a.y - b2.y || a.x - b2.x);
export const Venn: F = ({ t, b }) => {
  const bS = bb(b, 0, 1.9), bP = bb(b, 1, 3.2); const perp = rp(t, 0.1, 0.9, EIO), spot = rp(t, bS - 0.3, 0.9, EIO), mv = rp(t, bS + 0.2, 1.3, EIO), pulse = rp(t, bP, 0.5) * (1 - rp(t, bP + 0.5, 0.8));
  let rest = "", restD = "", mov = "", movD = ""; UNI.forEach((p) => { if (!p.spot) { if (p.dead) restD += dot(p.x, p.y, p.s); else rest += dot(p.x, p.y, p.s); } });
  SPOTS.forEach((p, i) => { const [tx, ty] = LENS[i]; const x = lerp(p.x, tx, mv), y = lerp(p.y, ty, mv); const r = lerp(p.s, 4.2, mv); if (p.dead) movD += dot(x, y, r); else mov += dot(x, y, r); });
  const lensP = `M${(UCX + SPX) / 2},${UCY - Math.sqrt(VR * VR - ((SPX - UCX) / 2) ** 2)} A${VR} ${VR} 0 0 1 ${(UCX + SPX) / 2},${UCY + Math.sqrt(VR * VR - ((SPX - UCX) / 2) ** 2)} A${VR} ${VR} 0 0 1 ${(UCX + SPX) / 2},${UCY - Math.sqrt(VR * VR - ((SPX - UCX) / 2) ** 2)} Z`;
  return <Svg>
    <path d={lensP} fill={POS} fillOpacity={0.1 * mv} stroke={POS} strokeWidth={3} strokeOpacity={mv} />
    <circle cx={UCX} cy={UCY} r={VR} fill="none" stroke={C.peach} strokeWidth={3 + pulse * 3} pathLength={1} strokeDasharray={`${perp} 1`} transform={`rotate(-90 ${UCX} ${UCY})`} />
    <circle cx={SPX} cy={UCY} r={VR} fill="none" stroke={TEAL} strokeWidth={3} pathLength={1} strokeDasharray={`${spot} 1`} transform={`rotate(-90 ${SPX} ${UCY})`} />
    <path d={rest} fill={C.peach} opacity={lerp(0.85, 0.22, mv)} /><path d={restD} fill="none" stroke={NEG} strokeWidth={1.5} opacity={lerp(0.85, 0.25, mv)} />
    <path d={mov} fill={lerp(0, 1, mv) > 0.5 ? POS : C.peach} /><path d={movD} fill="none" stroke={NEG} strokeWidth={1.5} />
    <Tag x={UCX - 190} y={UCY - VR - 10} s="perp" size={34} bg={C.peach} o={perp} />
    <Tag x={SPX + 190} y={UCY - VR - 10} s="spot" size={34} bg={TEAL} o={spot} />
    <Big x={UCX - 150} y={UCY + VR + 70} s={fmt(SRC.perpsEver)} a="middle" size={80} c={W(0.6)} o={perp * lerp(1, 0.7, mv)} />
    <Big x={(UCX + SPX) / 2} y={UCY + VR + 80} s={fmt(Math.round(SRC.withSpot * mv))} a="middle" size={130} c={POS} o={rp(t, bS + 0.3, 0.4)} />
    <L x={(UCX + SPX) / 2 + 160} y={UCY + VR + 40} s="spot ∩ perp" a="start" size={30} c={POS} o={mv} />
  </Svg>;
};

// ── 4 · Daily rotation: each day the 10 highest-funding coins (bump chart of ranks, entries from below, exits in coral).  b = [ten]
const ROT = (() => { const q = rng(7); const NC = 46, D = 22; const f = Array.from({ length: NC }, () => q() * 2); const ranks: number[][] = [];
  for (let d = 0; d < D; d++) { for (let c = 0; c < NC; c++) f[c] = 0.72 * f[c] + gauss(q) * 0.7 + (q() < 0.05 ? 3 : 0); ranks.push(f.map((v, c) => [v, c] as [number, number]).sort((a, c2) => c2[0] - a[0]).slice(0, 10).map((x) => x[1])); }
  return { D, ranks }; })();
export const Rotation: F = ({ t, b }) => {
  const x0 = 360, x1 = 1600, Xd = (d: number) => x0 + (d / (ROT.D - 1)) * (x1 - x0), Yr = (r: number) => 200 + r * 60, OUT = 840; const sweep = rp(t, 0.15, 2.6, LIN); const cx = lerp(x0 - 20, x1 + 30, sweep);
  const segs: React.ReactNode[] = []; const nodes: React.ReactNode[] = []; let k = 0;
  for (let d = 0; d < ROT.D; d++) ROT.ranks[d].forEach((c, r) => { const col = PAL[c % PAL.length]; const x = Xd(d), y = Yr(r); const vis = c01((cx - x) / 30);
    if (d > 0) { const pr = ROT.ranks[d - 1].indexOf(c); const px = Xd(d - 1); const py = pr >= 0 ? Yr(pr) : OUT; const mx = (px + x) / 2; segs.push(<path key={`s${k++}`} d={`M${px},${py} C${mx},${py} ${mx},${y} ${x},${y}`} fill="none" stroke={pr >= 0 ? col : W(0.35)} strokeWidth={pr >= 0 ? 3 : 1.6} strokeDasharray={pr >= 0 ? undefined : "4 6"} opacity={vis * (pr >= 0 ? 0.8 : 0.7)} />); }
    if (d < ROT.D - 1 && !ROT.ranks[d + 1].includes(c)) { const nx = Xd(d + 1); const mx = (x + nx) / 2; segs.push(<path key={`e${k++}`} d={`M${x},${y} C${mx},${y} ${mx},${OUT} ${nx},${OUT}`} fill="none" stroke={NEG} strokeWidth={1.6} opacity={c01((cx - nx) / 30) * 0.35} />); }
    nodes.push(<circle key={`n${k++}`} cx={x} cy={y} r={8} fill={col} opacity={vis} />); });
  const ten = rp(t, bb(b, 0, 1.2), 0.5);
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={OUT} y2={OUT} stroke={W(0.25)} strokeDasharray="3 8" />
    {segs}{nodes}
    <line x1={cx} x2={cx} y1={160} y2={OUT + 20} stroke={C.peach} strokeOpacity={0.5 * (1 - rp(t, 2.8, 0.4))} strokeWidth={2} />
    <g opacity={ten}><path d={`M${x0 - 70},${Yr(0)} L${x0 - 90},${Yr(0)} L${x0 - 90},${Yr(9)} L${x0 - 70},${Yr(9)}`} fill="none" stroke={C.peach} strokeWidth={3} /><Big x={x0 - 110} y={Yr(4.5) + 30} s="10" a="end" size={96} c={C.peach} /></g>
    <L x={x0 - 40} y={Yr(0) + 9} s="#1" a="end" size={24} /><L x={x0 - 40} y={Yr(9) + 9} s="#10" a="end" size={24} />
    <Tag x={980} y={120} s="top 10 · funding · daily" size={30} o={rp(t, 0.2)} />
    <L x={x1 + 30} y={OUT + 40} s="days →" a="end" size={26} o={rp(t, 0.4)} /><L x={x0 + 60} y={OUT + 40} s="swaps" a="start" size={26} c={NEG} o={rp(t, 1.0)} />
  </Svg>;
};

// ── 5 · Funding collected: 1,095 payment bars per year on a polar ring → +23.2 % a year.  b = [twenty-three]
const PAYS = (() => { const q = rng(19); return Array.from({ length: SRC.perYear }, (_, i) => { const s = 0.45 + 0.55 * Math.abs(Math.sin(i / 70)) ; return q() < 0.07 ? -(0.2 + q() * 0.5) : s * (0.3 + q() * 0.9) + (q() < 0.03 ? 1.2 : 0); }); })();
export const FundingRing: F = ({ t, b }) => {
  const cx = 960, cy = 480, R0 = 230; const sw = rp(t, 0.1, 2.4, LIN); const n = Math.floor(sw * PAYS.length); let pos = "", neg = "";
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / PAYS.length) * Math.PI * 2; const v = PAYS[i]; const r1 = R0 + Math.min(v, 1.1) * 90; const [x0, y0] = P(a, R0, cx, cy), [x1, y1] = P(a, r1, cx, cy); if (v >= 0) pos += `M${x0},${y0}L${x1},${y1}`; else neg += `M${x0},${y0}L${x1},${y1}`; }
  const cnt = rp(t, 0.2, Math.max(0.6, bb(b, 0, 0.7) + 0.6), EZ); const [hx, hy] = P(-Math.PI / 2 + sw * Math.PI * 2, R0 + 230, cx, cy);
  return <Svg>
    <circle cx={cx} cy={cy} r={R0} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
    {Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2; const [x0, y0] = P(a, R0 - 14, cx, cy), [x1, y1] = P(a, R0 - 2, cx, cy); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={2} />; })}
    <path d={pos} stroke={POS} strokeWidth={1.3} strokeOpacity={0.85} /><path d={neg} stroke={NEG} strokeWidth={1.5} />
    <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={C.peach} strokeOpacity={0.35 * (1 - rp(t, 2.5, 0.3))} strokeWidth={2} />
    <Big x={cx} y={cy + 30} s={`+${(SRC.gFunding * cnt).toFixed(1)}%`} a="middle" size={120} c={POS} />
    <L x={cx} y={cy + 85} s="funding / yr" size={30} o={rp(t, 0.5)} />
    <L x={250} y={170} s="8h × 3 × 365 = 1,095" a="start" size={30} c={W(0.6)} o={rp(t, 0.4)} />
    <Tag x={1660} y={170} s="top 10 coins" size={28} o={rp(t, 0.7)} />
  </Svg>;
};

// ── 6 · Fees: every swap of a slot costs; chips fall into a fee bar that sinks to −34.6 %.  b = [switching]
const SWAPS = (() => { const q = rng(77); return Array.from({ length: 26 }, (_, k) => ({ at: 0.35 + k * 0.17 + (k > 10 ? -0.4 : 0) * 0 + q() * 0.06, s: Math.floor(q() * 10) })); })();
export const FeeChurn: F = ({ t, b }) => {
  const cx = 600, cy = 470, R = 230; const zero = 440, k = 10; const bS = bb(b, 0, 2.9);
  const evs = SWAPS.map((e, i) => ({ ...e, at: e.at * (i > 12 ? 1 : 1) - (i > 12 ? 0 : 0) })).filter((e) => e.at < 4.2);
  const fee = c01(evs.filter((e) => t > e.at + 0.5).length / evs.length); const feeS = lerp(0, 1, rp(t, 0.6, 3.4, LIN)); const f = Math.max(fee, feeS) ; const bot = zero + SRC.gFees * -k * f;
  const slotCol = (s: number) => { const n = evs.filter((e) => e.s === s && t > e.at).length; return PAL[(s * 3 + n) % PAL.length]; };
  const fast = rp(t, bS, 0.4);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeDasharray="3 9" />
    <circle cx={cx} cy={cy} r={R + 140} fill="none" stroke={W(0.12)} strokeDasharray="2 10" />
    {Array.from({ length: 10 }, (_, s) => { const [x, y] = P(-Math.PI / 2 + (s / 10) * Math.PI * 2, R, cx, cy); return <g key={s}><circle cx={x} cy={y} r={26} fill={slotCol(s)} /><circle cx={x} cy={y} r={34} fill="none" stroke={W(0.3)} /></g>; })}
    {evs.map((e, i) => { const u = c01((t - e.at) / 0.55); if (u <= 0 || u >= 1) return null; const a = -Math.PI / 2 + (e.s / 10) * Math.PI * 2; const [ox, oy] = P(a, lerp(R, R + 140, EIO(u)), cx, cy); const [ix, iy] = P(a, lerp(R + 140, R, EIO(u)), cx, cy); const [sx, sy] = P(a, R, cx, cy);
      const fx = lerp(sx, 1420, EIO(u)), fy = lerp(sy, bot - 10, EIO(u)) - Math.sin(Math.PI * u) * 120;
      return <g key={i}><circle cx={ox} cy={oy} r={20} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - u} /><circle cx={ix} cy={iy} r={18} fill={C.peach} opacity={u} />
        <path d={`M${sx},${sy} A${R} ${R} 0 0 1 ${ix},${iy}`} stroke={W(0.2)} fill="none" /><rect x={fx - 7} y={fy - 7} width={14} height={14} fill={NEG} transform={`rotate(${u * 220} ${fx} ${fy})`} /></g>; })}
    <circle cx={cx} cy={cy} r={64 + fast * 6} fill="none" stroke={NEG} strokeWidth={2} opacity={0.3 + fast * 0.5} />
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={64} fontWeight={300}>⇄</text>
    <line x1={1160} x2={1640} y1={zero} y2={zero} stroke={W(0.5)} strokeWidth={2} />
    <rect x={1180} y={zero - SRC.gFunding * k} width={130} height={SRC.gFunding * k} fill={POS} fillOpacity={0.8} /><L x={1245} y={zero - SRC.gFunding * k - 20} s={`+${SRC.gFunding}%`} size={34} c={POS} />
    <rect x={1355} y={zero} width={130} height={bot - zero} fill={NEG} fillOpacity={0.85} />
    <Big x={1520} y={Math.max(bot, zero + 60) + 10} s={`${(SRC.gFees * f).toFixed(1)}%`} size={80} c={NEG} />
    <L x={1245} y={zero + 40} s="funding" size={26} /><L x={1420} y={zero - 20} s="fees" size={26} c={NEG} />
  </Svg>;
};

// ── 7 · Hedges that didn't hold: spot vs perp of a thin coin drift apart; the gap bleeds −3.7 %.  b = [hold, four]
const HG = (() => { const q = rng(23); const n = 160; const s: number[] = [], p: number[] = []; let v = 0, g = 0; for (let i = 0; i < n; i++) { v += gauss(q) * 0.05 + (i > 60 && i < 80 ? 0.08 : 0) - (i > 110 && i < 125 ? 0.09 : 0); g = 0.9 * g + gauss(q) * 0.05 + (i > 70 && i < 90 ? 0.06 : 0) + (i > 115 && i < 122 ? -0.12 : 0); s.push(v); p.push(v + g); } return { s, p, n }; })();
export const HedgeGap: F = ({ t, b }) => {
  const x0 = 260, x1 = 1380, X = (i: number) => x0 + (i / (HG.n - 1)) * (x1 - x0), Y = (v: number) => 380 - v * 95; const dr = rp(t, 0.1, 1.6, EIO); const n = Math.max(2, Math.floor(dr * HG.n));
  const ln = (a: number[]) => a.slice(0, n).map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v)}`).join(""); const gap = rp(t, bb(b, 0, 1.5), 0.6);
  const area = `${ln(HG.s)} ${HG.p.slice(0, n).map((_, j) => { const i = n - 1 - j; return `L${X(i)},${Y(HG.p[i])}`; }).join("")} Z`;
  const pn = rp(t, bb(b, 0, 1.5) + 0.2, 1.6, EIO); const PY0 = 640; const pl = Array.from({ length: n }, (_, i) => { let cum = 0; for (let j = 1; j <= i; j++) cum += Math.abs(HG.p[j] - HG.s[j] - (HG.p[j - 1] - HG.s[j - 1])); return cum; }); const pmax = pl[pl.length - 1] || 1;
  const pnl = pl.map((v, i) => `${i ? "L" : "M"}${X(i)},${PY0 + (v / Math.max(pmax, 1e-6)) * 160 * pn}`).join("");
  return <Svg>
    <path d={area} fill={NEG} fillOpacity={0.28 * gap} />
    <path d={ln(HG.s)} fill="none" stroke={POS} strokeWidth={3.5} /><path d={ln(HG.p)} fill="none" stroke={C.peach} strokeWidth={3.5} strokeDasharray="10 6" />
    <Tag x={x1 + 120} y={Y(HG.s[n - 1]) - 36} s="coin +1" bg={POS} size={26} o={dr} /><Tag x={x1 + 120} y={Y(HG.p[n - 1]) + 36} s="short −1" bg={C.peach} size={26} o={dr} />
    <line x1={x0} x2={x1} y1={PY0} y2={PY0} stroke={W(0.45)} strokeWidth={2} /><L x={x0 - 20} y={PY0 + 9} s="0" a="end" size={26} />
    <path d={pnl} fill="none" stroke={NEG} strokeWidth={4} opacity={pn} />
    <L x={x0 - 20} y={PY0 + 60} s="hedge gap" a="end" size={26} c={NEG} o={gap} />
    <Big x={x1 + 40} y={PY0 + 190} s={`${(SRC.gHedge * pn).toFixed(1)}%`} size={110} c={NEG} o={rp(t, bb(b, 1, 2.1), 0.4)} />
    <L x={x1 + 40} y={PY0 + 240} s="per year" a="start" size={28} o={rp(t, bb(b, 1, 2.1) + 0.2, 0.4)} />
    <text x={x0} y={170} fill={W(0.7)} fontFamily={display} fontSize={40} fontWeight={300}>{"+1 + (−1) ≠ 0"}</text>
  </Svg>;
};

// ── 8 · Waterfall: +23.2 funding − 34.6 fees − 3.7 hedges = −15.3 % a year.  b = [minus]
export const Waterfall: F = ({ t, b }) => {
  const zero = 360, k = 11, Y = (v: number) => zero - v * k; const cols = [{ x: 430, a: 0, v: SRC.gFunding, c: POS, l: "funding" }, { x: 780, a: SRC.gFunding, v: SRC.gFees, c: NEG, l: "fees" }, { x: 1130, a: SRC.gFunding + SRC.gFees, v: SRC.gHedge, c: NEG, l: "hedges" }];
  const net = rp(t, bb(b, 0, 0.6), 0.9, EIO); const w = 190;
  return <Svg>
    <line x1={280} x2={1720} y1={zero} y2={zero} stroke={W(0.5)} strokeWidth={2} /><L x={260} y={zero + 9} s="0" a="end" size={28} />
    {cols.map((c, i) => { const e = rp(t, 0.05 + i * 0.22, 0.6, EIO); const top = Y(Math.max(c.a, c.a + c.v * e)), bot = Y(Math.min(c.a, c.a + c.v * e));
      return <g key={i}><rect x={c.x - w / 2} y={top} width={w} height={bot - top} fill={c.c} fillOpacity={0.8} />
        {i < 2 && <line x1={c.x + w / 2} x2={cols[i + 1].x - w / 2} y1={Y(c.a + c.v)} y2={Y(c.a + c.v)} stroke={W(0.4)} strokeDasharray="5 6" opacity={rp(t, 0.5 + i * 0.22)} />}
        <L x={c.x} y={c.v > 0 ? top - 18 : bot + 42} s={`${c.v > 0 ? "+" : ""}${c.v}%`} size={36} c={c.c} o={e} />
        <L x={c.x} y={c.v > 0 ? zero + 44 : top - 18} s={c.l} size={28} o={e} /></g>; })}
    <line x1={1130 + w / 2} x2={1480 - w / 2} y1={Y(SRC.gNet)} y2={Y(SRC.gNet)} stroke={W(0.4)} strokeDasharray="5 6" opacity={net} />
    <rect x={1480 - w / 2} y={zero} width={w} height={-SRC.gNet * k * net} fill={NEG} />
    <rect x={1480 - w / 2 - 10} y={zero - 10} width={w + 20} height={-SRC.gNet * k * net + 20} fill="none" stroke={NEG} strokeWidth={2} opacity={net * 0.6} />
    <L x={1480} y={zero - 20} s="net" size={30} c="#fff" o={net} />
    <Big x={1480} y={Y(SRC.gNet) + 170} s={`${(SRC.gNet * net).toFixed(1)}%`} a="middle" size={150} c={NEG} o={rp(t, bb(b, 0, 0.6), 0.4)} />
    <L x={1480} y={Y(SRC.gNet) + 225} s="per year" size={30} o={net} />
  </Svg>;
};

// ── 9 · 2025 alone: the greedy equity path (shape) with the 2025 year cut out: −48.7 %.  b = [twenty, forty-eight]
const GEQ = (() => { const ye = [1, 1.22, 1.46, 1.08, 0.98, 0.86, 0.86 * (1 + SRC.g2025 / 100), 0.34]; const q = rng(3); const out: number[] = []; const per = 40;
  for (let s = 0; s < 7; s++) { const a = ye[s], c = ye[s + 1]; let w = 0; for (let i = 0; i < per; i++) { const u = i / per; w = w * 0.8 + (q() - 0.5) * 0.05; out.push(a + (c - a) * u + w * Math.sin(Math.PI * u) * a); } } out.push(ye[7]); return { out, ye, per }; })();
export const Year2025: F = ({ t, b }) => {
  const x0 = 260, x1 = 1640, N = GEQ.out.length, X = (i: number) => x0 + (i / (N - 1)) * (x1 - x0), Y = (v: number) => 800 - v * 360; const dr = rp(t, 0.05, 1.3, EIO); const n = Math.max(2, Math.floor(dr * N));
  const d = GEQ.out.slice(0, n).map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v)}`).join(""); const i0 = 6 * GEQ.per - GEQ.per + GEQ.per, i1 = 7 * GEQ.per; const hb = rp(t, bb(b, 0, 0.15), 0.6), cnt = rp(t, bb(b, 1, 1.9), 1.0, EZ);
  const seg = GEQ.out.slice(i0 - GEQ.per, i0 + 1).map((v, j) => `${j ? "L" : "M"}${X(i0 - GEQ.per + j)},${Y(v)}`).join("");
  const xa = X(i0 - GEQ.per), xb = X(i0), ya = Y(GEQ.ye[5]), yb = Y(GEQ.ye[6]);
  return <Svg>
    <rect x={xa} y={160} width={(xb - xa) * hb} height={640} fill={NEG} fillOpacity={0.1} />
    <line x1={x0} x2={x1} y1={Y(1)} y2={Y(1)} stroke={W(0.35)} strokeDasharray="4 8" /><L x={x0 - 18} y={Y(1) + 9} s="$1" a="end" size={28} />
    <line x1={x0} x2={x1} y1={800} y2={800} stroke={W(0.4)} />
    {["2020", "2021", "2022", "2023", "2024", "2025", "2026"].map((y, i) => <L key={y} x={X(i * GEQ.per + GEQ.per * 0.15)} y={840} s={y} size={26} c={y === "2025" ? NEG : W(0.6)} o={rp(t, 0.1 + i * 0.05)} />)}
    <path d={d} fill="none" stroke={W(0.85)} strokeWidth={3.5} />
    <path d={seg} fill="none" stroke={NEG} strokeWidth={6} opacity={hb} />
    <g opacity={cnt}><line x1={xb + 30} x2={xb + 30} y1={ya} y2={lerp(ya, yb, cnt)} stroke={NEG} strokeWidth={3} /><path d={`M${xb + 18},${lerp(ya, yb, cnt) - 14} L${xb + 30},${lerp(ya, yb, cnt)} L${xb + 42},${lerp(ya, yb, cnt) - 14}`} fill="none" stroke={NEG} strokeWidth={3} />
      <line x1={xa} x2={xb + 40} y1={ya} y2={ya} stroke={NEG} strokeDasharray="4 6" opacity={0.6} /></g>
    <Big x={xb - 60} y={300} s={`${(SRC.g2025 * cnt).toFixed(1)}%`} a="end" size={150} c={NEG} o={rp(t, bb(b, 1, 1.9), 0.4)} />
    <Tag x={xb - 250} y={360} s="2025 alone" bg={NEG} size={30} o={hb} />
    <circle cx={X(n - 1)} cy={Y(GEQ.out[n - 1])} r={9} fill="#fff" />
  </Svg>;
};

// ── 10 · Why: next-move distributions widen with funding; extreme tails appear.  b = [extreme]
const dens = (x: number, s: number, w: number, m: number) => { const g = (u: number, mu: number, sg: number) => Math.exp(-0.5 * ((u - mu) / sg) ** 2) / sg; return (1 - w) * g(x, 0, s) + w * 0.6 * g(x, -m, s * 1.6) + w * 0.4 * g(x, m, s * 1.6); };
export const TailFan: F = ({ t, b }) => {
  const rows = [{ v: 10, s: 0.06, w: 0.0, m: 0.5, c: POS }, { v: 50, s: 0.13, w: 0.12, m: 0.5, c: C.peach }, { v: 100, s: 0.2, w: 0.25, m: 0.62, c: GOLD }]; const xa = 520, xb = 1640, cx = (xa + xb) / 2, X = (u: number) => cx + u * (xb - xa) / 2;
  const ex = rp(t, bb(b, 0, 2.6), 0.7);
  return <Svg>
    <line x1={cx} x2={cx} y1={180} y2={800} stroke={W(0.3)} strokeDasharray="3 8" /><L x={cx} y={845} s="0" size={26} /><L x={xb} y={845} s="price move →" a="end" size={26} /><L x={xa} y={845} s="←" a="start" size={26} />
    {rows.map((r, i) => { const e = rp(t, 0.1 + i * 0.5, 0.9, EIO); const base = 330 + i * 225; const pk = dens(0, r.s, r.w, r.m); const H = 190;
      const pts = Array.from({ length: 161 }, (_, j) => { const u = -1 + j / 80; return [X(u), base - (dens(u, r.s, r.w, r.m) / pk) * H * e] as const; });
      const d = pts.map(([x, y], j) => `${j ? "L" : "M"}${x},${y}`).join(""); const tail = (lo: number, hi: number) => { const s = pts.filter(([x]) => x >= X(lo) && x <= X(hi)); return s.length ? `M${s[0][0]},${base} ${s.map(([x, y]) => `L${x},${y}`).join("")} L${s[s.length - 1][0]},${base} Z` : ""; };
      return <g key={i}><path d={`${d} L${X(1)},${base} L${X(-1)},${base} Z`} fill={r.c} fillOpacity={0.12} /><path d={d} fill="none" stroke={r.c} strokeWidth={3} />
        <line x1={X(-1)} x2={X(1)} y1={base} y2={base} stroke={W(0.3)} />
        {i > 0 && <><path d={tail(-1, -0.33)} fill={NEG} fillOpacity={0.75 * ex} /><path d={tail(0.33, 1)} fill={NEG} fillOpacity={0.75 * ex} /></>}
        <Big x={xa - 40} y={base - 10} s={`${r.v}%`} a="end" size={84} c={r.c} o={e} /></g>; })}
    <g opacity={ex}><line x1={X(-0.33)} x2={X(-0.33)} y1={190} y2={790} stroke={NEG} strokeDasharray="6 6" strokeWidth={2} /><line x1={X(0.33)} x2={X(0.33)} y1={190} y2={790} stroke={NEG} strokeDasharray="6 6" strokeWidth={2} />
      <Tag x={X(-0.7)} y={160} s="extreme" bg={NEG} size={28} /><Tag x={X(0.7)} y={160} s="extreme" bg={NEG} size={28} /></g>
    <L x={xa - 40} y={160} s="funding" a="end" size={28} o={rp(t, 0.2)} />
  </Svg>;
};

// ── 11 · Yield × time-to-event = const: equal-area rectangles under a hyperbola; "you" slide to 100 % and get hit.  b = [collecting]
export const YieldHyper: F = ({ t, b }) => {
  const ox = 380, oy = 800, X = (v: number) => ox + v * 12.4, Y = (T: number) => oy - T * 560; const T = (v: number) => 10 / v; const cv = rp(t, 0.05, 1.1, EIO);
  const curve = Array.from({ length: 120 }, (_, i) => { const v = 9 + (i / 119) * 91; return `${i ? "L" : "M"}${X(v)},${Y(T(v))}`; }).join("");
  const mv = rp(t, 0.6, 1.6, EIO); const v = lerp(10, 100, mv); const hit = rp(t, bb(b, 0, 1.7), 0.5); const col = hit > 0.5 ? NEG : C.peach;
  return <Svg>
    <line x1={ox} x2={X(104)} y1={oy} y2={oy} stroke={W(0.5)} strokeWidth={2} /><line x1={ox} x2={ox} y1={oy} y2={Y(1.12)} stroke={W(0.5)} strokeWidth={2} />
    {[10, 50, 100].map((u) => <g key={u}><line x1={X(u)} x2={X(u)} y1={oy} y2={oy + 12} stroke={W(0.6)} /><L x={X(u)} y={oy + 46} s={`${u}%`} size={28} /></g>)}
    <L x={X(104)} y={oy + 90} s="funding yield" a="end" size={28} /><L x={ox - 20} y={Y(1.12) + 10} s="time to event" a="end" size={28} />
    {[10, 25].map((u, i) => <rect key={u} x={ox} y={Y(T(u))} width={X(u) - ox} height={oy - Y(T(u))} fill="none" stroke={W(0.25)} strokeDasharray="4 7" opacity={rp(t, 0.4 + i * 0.2)} />)}
    <rect x={ox} y={Y(T(v))} width={X(v) - ox} height={oy - Y(T(v))} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2} opacity={rp(t, 0.5)} />
    <path d={curve} fill="none" stroke="#fff" strokeWidth={3.5} pathLength={1} strokeDasharray={`${cv} 1`} />
    <circle cx={X(v)} cy={Y(T(v))} r={14} fill={col} />
    {hit > 0 && <circle cx={X(v)} cy={Y(T(v))} r={14 + hit * 90} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - hit} />}
    <Tag x={X(v) + 10} y={Y(T(v)) - 56} s="you" bg={col} size={30} o={rp(t, 0.6)} />
    <text x={1500} y={260} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={48} fontWeight={300}>yield × time ≈ const</text>
  </Svg>;
};

// ── 12 · Lifespans: coins as bars in time; the new one started last Tuesday (magnified week).  b = [hundred, launched, tuesday]
const LIFE = (() => { const q = rng(55); return Array.from({ length: 10 }, (_, i) => { const s = i === 0 ? 0 : i === 1 ? 0.18 : 0.3 + q() * 0.62; const dead = i > 1 && q() < 0.45; return { s, e: dead ? Math.min(0.98, s + 0.08 + q() * 0.3) : 1, dead }; }); })();
export const Lifespan: F = ({ t, b }) => {
  const x0 = 300, xn = 1340, X = (u: number) => x0 + u * (xn - x0), Yr = (i: number) => 170 + i * 46; const sw = rp(t, 0.05, 1.1, EIO); const nw = rp(t, bb(b, 0, 0.4), 0.5), lens = rp(t, bb(b, 1, 2.0), 0.7, EIO), tue = rp(t, bb(b, 2, 3.0), 0.5);
  const ly = Yr(10.6), lx = 1600, lyC = 640, LR = 200;
  return <>
    <Svg>
      <line x1={xn} x2={xn} y1={140} y2={ly + 40} stroke={C.peach} strokeDasharray="4 7" strokeWidth={2} /><L x={xn} y={120} s="now" size={28} c={C.peach} />
      {LIFE.map((l, i) => { const e = c01((sw * 1.2 - l.s) / Math.max(0.05, l.e - l.s)); const xe = lerp(X(l.s), X(l.e), e);
        return <g key={i}><rect x={X(l.s)} y={Yr(i) - 11} width={Math.max(0, xe - X(l.s))} height={22} rx={11} fill={l.dead ? W(0.35) : C.peach} fillOpacity={i < 2 ? 0.95 : 0.6} />
          {l.dead && e >= 1 && <path d={`M${xe + 4},${Yr(i) - 10} l14,20 M${xe + 18},${Yr(i) - 10} l-14,20`} stroke={NEG} strokeWidth={3} />}</g>; })}
      <g opacity={nw}><rect x={xn - 8} y={ly - 11} width={8} height={22} fill={GOLD} /><circle cx={xn - 4} cy={ly} r={18 + 6 * Math.sin(t * 8)} fill="none" stroke={GOLD} strokeWidth={2.5} />
        <Tag x={xn - 110} y={ly} s="100%" bg={GOLD} size={30} /></g>
      <g opacity={lens}><line x1={xn + 18} y1={ly} x2={lx - LR * 0.92} y2={lyC - LR * 0.38} stroke={W(0.4)} /><line x1={xn + 18} y1={ly + 6} x2={lx - LR * 0.75} y2={lyC + LR * 0.66} stroke={W(0.4)} />
        <circle cx={lx} cy={lyC} r={LR * lens} fill="rgba(4,9,13,0.55)" stroke={W(0.8)} strokeWidth={3} />
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => { const x = lx - 150 + i * 50; return <g key={i}><line x1={x} x2={x} y1={lyC - 30} y2={lyC + 30} stroke={W(0.35)} /><L x={x} y={lyC + 70} s={d} size={26} c={i === 1 ? GOLD : W(0.6)} o={i === 1 ? lerp(0.6, 1, tue) : 1} /></g>; })}
        <rect x={lx - 100} y={lyC - 14} width={250 * rp(t, bb(b, 1, 2.0) + 0.3, 0.7)} height={28} rx={14} fill={GOLD} />
        <circle cx={lx - 100} cy={lyC} r={14 + tue * 30} fill="none" stroke={GOLD} strokeWidth={3} opacity={tue * (1 - rp(t, bb(b, 2, 3) + 0.5, 0.6))} />
        <L x={lx} y={lyC - 70} s="last week" size={28} /></g>
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.2} x={250} y={Yr(0)} h={40} />
  </>;
};

// ── 13a · Loan: principal (area 1) out, 100 % interest back (area 2); the borrower's history is 7 ticks of 365.  b = [hundred, interest, borrower]
export const Loan: F = ({ t, b }) => {
  const yx = 420, bx = 1500, cy = 440; const out = rp(t, 0.1, 1.1, EIO), back = rp(t, bb(b, 1, 1.5), 1.0, EIO), bor = rp(t, bb(b, 2, 2.4), 0.6);
  const r1 = 62, r2 = r1 * Math.SQRT2; const ox = lerp(yx, bx, out), oyy = cy - Math.sin(Math.PI * out) * 220, bx2 = lerp(bx, yx, back), by2 = cy + Math.sin(Math.PI * back) * 220;
  return <Svg>
    <path d={`M${yx},${cy} Q${(yx + bx) / 2},${cy - 440} ${bx},${cy}`} fill="none" stroke={W(0.3)} strokeDasharray="5 8" /><path d={`M${bx},${cy} Q${(yx + bx) / 2},${cy + 440} ${yx},${cy}`} fill="none" stroke={W(0.3)} strokeDasharray="5 8" opacity={rp(t, bb(b, 0, 0.8))} />
    <circle cx={yx} cy={cy} r={40} fill={C.peach} /><L x={yx} y={cy + 90} s="you" size={30} />
    <circle cx={bx} cy={cy} r={40} fill="#fff" opacity={lerp(0.5, 1, bor)} /><L x={bx} y={cy + 90} s="borrower" size={30} o={bor} />
    <circle cx={ox} cy={oyy} r={r1} fill="none" stroke={C.peach} strokeWidth={3} opacity={out * (1 - back)} /><L x={ox} y={oyy + 10} s="1" size={40} c={C.peach} o={out * (1 - back)} />
    <g opacity={back}><circle cx={bx2} cy={by2} r={r2} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={3} /><L x={bx2} y={by2 + 12} s="2" size={44} c={GOLD} /></g>
    <Big x={960} y={300} s="100%" a="middle" size={140} c={GOLD} o={rp(t, bb(b, 0, 0.8), 0.4)} /><L x={960} y={350} s="interest" size={30} o={rp(t, bb(b, 1, 1.5), 0.4)} />
    <g opacity={bor}>{Array.from({ length: 365 }, (_, i) => { const x = 600 + i * 2.7; const lit = i >= 358; return <line key={i} x1={x} x2={x} y1={800} y2={i % 30 === 0 ? 772 : 784} stroke={lit ? GOLD : W(0.25)} strokeWidth={lit ? 2.5 : 1} />; })}
      <L x={600} y={840} s="history" a="start" size={26} /><L x={600 + 364 * 2.7} y={840} s="7 days" a="end" size={26} c={GOLD} /></g>
  </Svg>;
};

// ── 13b · Credit history as a confidence funnel: the error of a default estimate shrinks as 1/√n; 7 days leaves it wide open.  b = [history, tuesday]
export const CreditFunnel: F = ({ t, b }) => {
  const x0 = 360, x1 = 1640, lnN = Math.log(365), X = (n: number) => x0 + (Math.log(n) / lnN) * (x1 - x0), cy = 470, Hh = (n: number) => 330 / Math.sqrt(n); const dr = rp(t, 0.05, 1.2, EIO);
  const up = Array.from({ length: 90 }, (_, i) => { const n = Math.exp((i / 89) * lnN * dr); return `${i ? "L" : "M"}${X(n)},${cy - Hh(n)}`; }).join(""); const dn = Array.from({ length: 90 }, (_, i) => { const n = Math.exp((i / 89) * lnN * dr); return `${i ? "L" : "M"}${X(n)},${cy + Hh(n)}`; }).join("");
  const h7 = rp(t, bb(b, 0, 0.5), 0.7, EIO), long = rp(t, 1.2, 0.6), tue = rp(t, bb(b, 1, 2.3), 0.6);
  return <Svg>
    <line x1={x0} x2={x1} y1={cy} y2={cy} stroke={W(0.3)} strokeDasharray="4 8" />
    <path d={`${up} ${dn.replace(/^M/, "M")}`} fill="none" stroke={W(0.8)} strokeWidth={3} />
    {[1, 7, 30, 365].map((n) => <g key={n}><line x1={X(n)} x2={X(n)} y1={830} y2={842} stroke={W(0.6)} /><L x={X(n)} y={876} s={`${n}`} size={26} c={n === 7 ? GOLD : W(0.6)} /></g>)}
    <line x1={x0} x2={x1} y1={830} y2={830} stroke={W(0.4)} /><L x={x1} y={800} s="days of history" a="end" size={26} />
    <g opacity={h7}><line x1={X(7)} x2={X(7)} y1={cy - Hh(7) * h7} y2={cy + Hh(7) * h7} stroke={GOLD} strokeWidth={6} /><circle cx={X(7)} cy={cy} r={12} fill={GOLD} />
      <rect x={X(7) - 30} y={cy - Hh(7)} width={60} height={Hh(7) * 2} fill={GOLD} fillOpacity={0.1 * h7} /></g>
    <g opacity={long}><line x1={X(365)} x2={X(365)} y1={cy - Hh(365)} y2={cy + Hh(365)} stroke={POS} strokeWidth={6} /><circle cx={X(365)} cy={cy} r={12} fill={POS} /></g>
    <text x={1300} y={240} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={56} fontWeight={300}>± 1/√n</text>
    <Tag x={X(7)} y={cy - Hh(7) - 50} s="since Tuesday" bg={GOLD} size={30} o={tue} />
  </Svg>;
};

// ── 14 · The rate is spectacular until the borrower vanishes: accrued value doubles, then a cliff to −100 %.  b = [spectacular, until, vanishes]
export const Vanish: F = ({ t, b }) => {
  const x0 = 300, xe = 1240, Y = (v: number) => 760 - v * 230; const vT = bb(b, 2, 2.9); const g = rp(t, 0.05, Math.max(0.5, vT - 0.2), EZ); const drop = rp(t, vT, 0.45, EIO);
  const n = 100; const pts = Array.from({ length: n }, (_, i) => { const u = (i / (n - 1)) * g; return [lerp(x0, xe, u), Y(Math.pow(2, u * 1.1))] as const; });
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("") + (drop > 0 ? ` L${pts[n - 1][0] + 6},${lerp(pts[n - 1][1], Y(0), drop)}` : ""); const [tx, ty] = pts[n - 1];
  const sp = rp(t, bb(b, 0, 0.5), 0.5), un = rp(t, bb(b, 1, 1.7), 0.5);
  return <Svg>
    <line x1={x0} x2={1600} y1={Y(0)} y2={Y(0)} stroke={W(0.4)} strokeWidth={2} /><line x1={x0} x2={1600} y1={Y(1)} y2={Y(1)} stroke={W(0.25)} strokeDasharray="4 8" />
    <L x={x0 - 20} y={Y(0) + 9} s="0" a="end" size={28} /><L x={x0 - 20} y={Y(1) + 9} s="1" a="end" size={28} /><L x={x0 - 20} y={Y(2) + 9} s="2" a="end" size={28} o={rp(t, 0.6)} />
    <path d={d} fill="none" stroke={drop > 0 ? NEG : GOLD} strokeWidth={5} />
    {sp > 0 && drop < 1 && <circle cx={tx} cy={ty} r={12 + 14 * sp * (0.5 + 0.5 * Math.sin(t * 9))} fill={GOLD} fillOpacity={0.35 * (1 - drop)} />}
    <line x1={xe + 40} x2={xe + 40} y1={150} y2={Y(0)} stroke={NEG} strokeDasharray="8 8" strokeWidth={2} opacity={un * (1 - drop * 0.3)} />
    <circle cx={1420} cy={Y(2.1)} r={46} fill="#fff" opacity={lerp(1, 0, drop)} /><circle cx={1420} cy={Y(2.1)} r={46} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 8" opacity={drop} />
    <L x={1420} y={Y(2.1) + 90} s="borrower" size={28} />
    <Big x={x0 + 40} y={250} s="100%" size={110} c={GOLD} o={sp * (1 - drop)} />
    <Big x={xe - 40} y={Y(0) - 60} s="−100%" a="end" size={130} c={NEG} o={drop} />
  </Svg>;
};

// ── 15 · Rule #1 stamp + a yield column that overshoots into the danger band; the gift glyph gets struck.  b = [yield, high, gift]
export const RuleOne: F = ({ t, b }) => {
  const scx = 520, scy = 470, Rr = 210; const st = rp(t, 0.05, 0.45, EIO); const sc = lerp(1.6, 1, st); const ripple = c01((t - 0.35) / 0.9);
  const ticks = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const [x1, y1] = P(a, Rr - 26, 0, 0), [x2, y2] = P(a, Rr - (i % 4 ? 36 : 44), 0, 0); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.peach} strokeWidth={2} />; });
  const colX = 1180, base = 780, top = 220, Yv = (v: number) => base - (v / 100) * (base - top); const fill = rp(t, bb(b, 0, 1.4), 1.3, EIO) * 100; const hi = rp(t, bb(b, 1, 2.7), 0.5); const gift = rp(t, bb(b, 2, 3.9), 0.5);
  const fc = fill < 30 ? POS : fill < 60 ? GOLD : NEG;
  return <Svg>
    <defs><path id="r1arc" d={`M${-Rr + 62},0 A${Rr - 62} ${Rr - 62} 0 0 1 ${Rr - 62},0`} /><path id="r1arcB" d={`M${-Rr + 40},0 A${Rr - 40} ${Rr - 40} 0 0 0 ${Rr - 40},0`} /></defs>
    {ripple > 0 && ripple < 1 && <circle cx={scx} cy={scy} r={Rr + ripple * 160} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - ripple) * 0.6} />}
    <g transform={`translate(${scx} ${scy}) rotate(${lerp(-22, -8, st)}) scale(${sc})`} opacity={st}>
      <circle r={Rr} fill="rgba(242,211,190,0.08)" stroke={C.peach} strokeWidth={6} /><circle r={Rr - 18} fill="none" stroke={C.peach} strokeWidth={2} />{ticks}
      <text fill={C.peach} fontFamily={display} fontSize={38} fontWeight={500} letterSpacing="0.3em"><textPath href="#r1arc" startOffset="50%" textAnchor="middle">RULE</textPath></text>
      <text y={74} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={220} fontWeight={300} letterSpacing="-0.04em">1</text>
      <text fill={C.peach} fontFamily={display} fontSize={26} letterSpacing="0.25em" opacity={0.8}><textPath href="#r1arcB" startOffset="50%" textAnchor="middle">· YIELD · RISK ·</textPath></text>
    </g>
    <rect x={colX - 50} y={top} width={100} height={base - top} rx={50} fill="none" stroke={W(0.5)} strokeWidth={2} />
    <rect x={colX - 50} y={Yv(fill)} width={100} height={base - Yv(fill)} rx={50} fill={fc} fillOpacity={0.85} />
    <rect x={colX - 80} y={top - 10} width={160} height={Yv(40) - top + 10} fill={NEG} fillOpacity={0.08 + 0.1 * hi} stroke={NEG} strokeDasharray="6 6" opacity={hi} />
    {[10, 50, 100].map((v) => <L key={v} x={colX - 80} y={Yv(v) + 9} s={`${v}%`} a="end" size={28} />)}
    <L x={colX} y={base + 50} s="yield" size={30} />
    <g transform="translate(1560 500)" opacity={rp(t, bb(b, 2, 3.9) - 0.6, 0.5)}>
      <rect x={-90} y={-60} width={180} height={150} rx={10} fill="none" stroke={C.peach} strokeWidth={4} /><rect x={-104} y={-96} width={208} height={40} rx={8} fill="none" stroke={C.peach} strokeWidth={4} />
      <line x1={0} x2={0} y1={-96} y2={90} stroke={C.peach} strokeWidth={4} /><path d="M0,-96 C-40,-150 -80,-110 0,-96 C80,-110 40,-150 0,-96" fill="none" stroke={C.peach} strokeWidth={4} />
      <path d={`M-140,-150 L${lerp(-140, 140, gift)},${lerp(-150, 130, gift)} M140,-150 L${lerp(140, -140, gift)},${lerp(-150, 130, gift)}`} stroke={NEG} strokeWidth={10} strokeLinecap="round" opacity={gift > 0 ? 1 : 0} />
    </g>
  </Svg>;
};

// ── 16 · Yield is a price: a danger gauge; the needle reads yield and the arc reads danger.  b = [risk, dangerous]
export const DangerDial: F = ({ t, b }) => {
  const cx = 960, cy = 740, R = 420; const A = (v: number) => Math.PI + (v / 100) * Math.PI; const dr = rp(t, 0.05, 1.0, EIO); const nd = rp(t, 0.4, 1.0, EIO), nd2 = rp(t, bb(b, 1, 3.5), 0.8, EIO); const v = lerp(10, lerp(55, 100, nd2), nd);
  const segs = Array.from({ length: 60 }, (_, i) => { const u0 = i / 60, u1 = (i + 0.8) / 60; const [x0, y0] = P(A(u0 * 100), R, cx, cy), [x1, y1] = P(A(u1 * 100), R, cx, cy); const c = u0 < 0.3 ? POS : u0 < 0.6 ? GOLD : NEG; return <path key={i} d={`M${x0},${y0} A${R} ${R} 0 0 1 ${x1},${y1}`} stroke={c} strokeWidth={34} fill="none" opacity={c01(dr * 60 - i) * (u0 * 100 <= v ? 1 : 0.3)} />; });
  const [nx, ny] = P(A(v), R * 0.42, cx, cy); const risk = rp(t, bb(b, 0, 1.1), 0.5); const pulse = nd2 * (0.5 + 0.5 * Math.sin(t * 10));
  return <Svg>
    {segs}
    {Array.from({ length: 21 }, (_, i) => { const [x0, y0] = P(A(i * 5), R + 26, cx, cy), [x1, y1] = P(A(i * 5), R + (i % 5 ? 36 : 50), cx, cy); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.6)} strokeWidth={2} opacity={dr} />; })}
    {[0, 50, 100].map((u) => { const [x, y] = P(A(u), R + 90, cx, cy); return <L key={u} x={x} y={y + 10} s={`${u}%`} size={30} o={dr} />; })}
    <path d={`M${cx},${cy} L${nx},${ny}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" /><circle cx={cx} cy={cy} r={26} fill="#fff" />
    <circle cx={cx} cy={cy} r={R + 70} fill="none" stroke={NEG} strokeWidth={3} opacity={pulse * 0.6} />
    <Big x={cx} y={cy - 250} s={`${Math.round(v)}%`} a="middle" size={130} c={v > 60 ? NEG : v > 30 ? GOLD : POS} />
    <L x={cx} y={cy - 205} s="yield" size={30} />
    <g opacity={risk}><Tag x={cx - 300} y={cy + 80} s="price" size={34} /><Tag x={cx + 300} y={cy + 80} s="danger" bg={NEG} size={34} /><L x={cx} y={cy + 92} s="=" size={60} c="#fff" /></g>
  </Svg>;
};
