// Carry · 01_promise — hook (underwater −77 vs −1.2), yearly bars, sieve of costs, delta-neutral, T-bill pairs, greedy funnel, open loop.
import React from "react";
import { Svg, L, Hero, P, poly, W30, W15, W55, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C } from "../../gpt2/figs/A01";
import { rng } from "../../gpt2/hooks";
import { SRC } from "../data";
const GOLD = "#E9C77B";
const LIN = (x: number) => x;
const dash = (d: string, e: number, stroke: string, sw = 3, o = 1) => <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
export const pct = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;

// ── open / flat — underwater chart: Bitcoin's drawdown dives to −77 %, the trade's line hugs zero (magnified: −1.2 %)
// ILLUSTRATIVE drawdown shapes; the only labels are the exact troughs.
const BTC_DD = (() => { const q = rng(77); const knots: [number, number][] = [[0, 0], [0.04, -12], [0.06, -50], [0.12, -8], [0.18, 0], [0.2, -3], [0.23, -52], [0.26, -20], [0.28, 0], [0.33, -30], [0.38, -55], [0.4, -50], [0.43, -77], [0.5, -65], [0.58, -45], [0.66, -20], [0.72, -8], [0.75, 0], [0.8, -24], [0.84, -5], [0.88, 0], [0.93, -28], [0.97, -15], [1, -22]];
  const n = 260; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1); let k = 0; while (k < knots.length - 2 && knots[k + 1][0] < u) k++; const [a, va] = knots[k], [b, vb] = knots[k + 1]; const s = c01((u - a) / (b - a)); const v = lerp(va, vb, (1 - Math.cos(Math.PI * s)) / 2) + (q() - 0.5) * 4 * (va < -1 || vb < -1 ? 1 : 0.3); return Math.min(0, i === Math.round(0.43 * (n - 1)) ? -77 : Math.max(-77, v)); }); })();
const TR_DD = (() => { const q = rng(12); let w = 0; return Array.from({ length: 260 }, (_, i) => { w = Math.min(0, w * 0.9 + (q() - 0.55) * 0.25); return i === 6 ? -1.2 : Math.max(-1.1, w); }); })();
export const Underwater: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, y0 = 250, yH = 800; const X = (u: number) => lerp(x0, x1, u); const Y = (dd: number) => y0 + (-dd / 80) * (yH - y0);
  const n = BTC_DD.length; const draw = rp(t, 0.1, 2.0, EIO); const kk = Math.max(2, Math.floor(draw * n));
  const pts = BTC_DD.slice(0, kk).map((v, i) => [X(i / (n - 1)), Y(v)] as const);
  const area = `${poly(pts)} L${pts[pts.length - 1][0]},${y0} L${x0},${y0} Z`;
  const ti = BTC_DD.indexOf(-77); const [tx, ty] = [X(ti / (n - 1)), Y(-77)]; const trough = c01((draw * n - ti) / 8);
  const tr = rp(t, b[1], 1.4, EIO); const trPts = TR_DD.slice(0, Math.max(2, Math.floor(tr * n))).map((v, i) => [X(i / (n - 1)), Y(v)] as const);
  const lens = rp(t, b[2], 0.8); const lx = X(6 / (n - 1)) + 330, ly = 560, LR = 190; // lens: ×40 vertical zoom of the band [0, −2 %]
  const zY = (dd: number) => ly - 120 + (-dd / 2) * 240; const zX = (i: number) => lx - LR + 20 + (i / 40) * (2 * LR - 40);
  const zoom = TR_DD.slice(0, 41).map((v, i) => [zX(i), zY(v)] as const);
  const yrs = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
  return <Svg>
    <defs><linearGradient id="uw-btc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.08} /><stop offset="1" stopColor={NEG} stopOpacity={0.55} /></linearGradient>
      <clipPath id="uw-lens"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    {[0, -20, -40, -60, -80].map((v) => <g key={v} opacity={rp(t, 0.05)}><line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? W55 : W15} strokeWidth={v === 0 ? 2 : 1} strokeDasharray={v === 0 ? undefined : "4 10"} /><L x={x0 - 22} y={Y(v) + 9} s={`${v === 0 ? "0" : `−${-v}`}%`} a="end" size={26} /></g>)}
    {yrs.map((s, i) => <L key={s} x={X((i + 0.1) / 7)} y={yH + 52} s={s} size={24} o={rp(t, 0.3 + i * 0.08) * 0.8} />)}
    <g opacity={1 - lens * 0.6}><path d={area} fill="url(#uw-btc)" />
    <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={3} strokeLinejoin="round" /></g>
    <g opacity={rp(t, 0.5)} transform="translate(250 330)"><circle r={26} fill="none" stroke={NEG} strokeWidth={3} /><L x={0} y={10} s="₿" size={30} c={NEG} w={500} /><L x={44} y={10} s="BTC" a="start" size={30} c={NEG} /></g>
    {trough > 0 && <g opacity={trough}>
      <circle cx={tx} cy={ty} r={10} fill={NEG} /><circle cx={tx} cy={ty} r={10 + 30 * ((t * 1.2) % 1)} fill="none" stroke={NEG} opacity={1 - ((t * 1.2) % 1)} />
      <Hero x={tx + 40} y={ty + 30} s="−77%" size={120} c={NEG} />
    </g>}
    {/* seven-year bracket */}
    <g opacity={rp(t, b[0], 0.5)}><path d={`M${x0},${yH + 90} v-14 M${x0},${yH + 83} H${x1} M${x1},${yH + 90} v-14`} stroke={W55} strokeWidth={2} fill="none" /></g>
    {/* the trade: hugs zero */}
    {tr > 0 && <path d={poly(trPts)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />}
    {tr > 0 && <g opacity={rp(t, b[1] + 0.6)}><Tag x={x1 - 120} y={y0 - 50} s="this trade" bg={POS} size={26} /></g>}
    {lens > 0 && <g opacity={lens}>
      <line x1={X(6 / (n - 1))} y1={Y(-1.2)} x2={lx - LR * 0.7} y2={ly - LR * 0.7} stroke={W55} strokeWidth={1.5} strokeDasharray="5 6" />
      <circle cx={X(6 / (n - 1))} cy={Y(-0.6)} r={18} fill="none" stroke="#fff" strokeWidth={2} />
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.82)" stroke="#fff" strokeWidth={3} />
      <g clipPath="url(#uw-lens)">
        {[0, -1, -2].map((v) => <line key={v} x1={lx - LR} x2={lx + LR} y1={zY(v)} y2={zY(v)} stroke={v === 0 ? W55 : W15} strokeDasharray={v ? "3 8" : undefined} />)}
        {dash(smoothPath(zoom), rp(t, b[2] + 0.2, 1.0, EIO), POS, 5)}
      </g>
      <circle cx={zX(6)} cy={zY(-1.2)} r={9} fill={POS} opacity={rp(t, b[2] + 0.7)} />
      <Hero x={lx + LR + 30} y={ly + 40} s="−1.2%" size={120} c={POS} o={rp(t, b[2] + 0.5)} />
    </g>}
  </Svg>;
};

// ── years — every year positive, after every fee: 8 bars rise one per beat, each gets a check
export const YearBars: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ys = SRC.years; const n = ys.length; const x0 = 300, dx = (1620 - 300) / (n - 1), yb = 720, k = 15; // px per %
  return <Svg>
    <line x1={x0 - 90} x2={1620 + 90} y1={yb} y2={yb} stroke={W55} strokeWidth={2} opacity={rp(t, 0.05)} />
    <L x={x0 - 110} y={yb + 9} s="0" a="end" size={26} o={rp(t, 0.05)} />
    {ys.map(([y, v], i) => { const e = rp(t, 0.15 + i * (b[0] / n), 0.6, EIO); const h = Math.max(6, v * k) * e; const x = x0 + i * dx; const ck = rp(t, b[1] + i * 0.06, 0.4);
      return <g key={y}>
        <rect x={x - 46} y={yb - h} width={92} height={h} rx={8} fill={POS} opacity={0.85} />
        <L x={x} y={yb - h - 22} s={pct(v)} size={32} c="#fff" o={e} w={300} />
        <L x={x} y={yb + 46} s={y} size={24} o={e * 0.85} />
        {ck > 0 && <g transform={`translate(${x},${yb + 110}) scale(${ck})`}><circle r={24} fill="none" stroke={POS} strokeWidth={3} /><path d="M-10,1 L-3,9 L11,-8" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
    <g opacity={rp(t, b[1], 0.5)}><Tag x={960} y={200} s="net of every fee" size={30} /></g>
  </Svg>;
};

// ── four — four empty slots drawn before the promises fill them
export const FourSlots: React.FC<{ t: number; at: number }> = ({ t, at }) => <Svg>
  {[330, 750, 1170, 1590].map((x, i) => { const e = rp(t, 0.05 + i * 0.12, 0.7, EIO); const hot = rp(t, at + i * 0.1, 0.4); return <g key={x}>
    <circle cx={x} cy={470} r={128 + hot * 6} fill="none" stroke={`rgba(242,211,190,${0.3 + hot * 0.4})`} strokeWidth={1.6} strokeDasharray="5 9" pathLength={1} opacity={e} transform={`rotate(${-90 + t * 8} ${x} 470)`} />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const [ax, ay] = P(x, 470, 142, a), [bx, by] = P(x, 470, k % 6 ? 148 : 156, a); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke="#fff" strokeOpacity={0.35 * e} />; })}
  </g>; })}
</Svg>;

// ── p1b — the cost sieve: every sold strategy is a dot; the cost line rises and almost all fall through
const SV = (() => { const q = rng(303); return Array.from({ length: 170 }, (_, i) => ({ x: 220 + q() * 1480, r: i === 101 ? 1.0 : Math.pow(q(), 1.6) * 0.78, ph: q() })); })();
export const CostSieve: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const yZero = 760, yTop = 220; const Y = (r: number) => lerp(yZero, yTop, r); const cost = rp(t, b[0] - 0.6, 1.8, EIO) * 0.86; const cy = Y(cost);
  return <Svg>
    <line x1={160} x2={1760} y1={yZero} y2={yZero} stroke={W55} strokeWidth={2} />
    <L x={150} y={yZero + 9} s="0" a="end" size={26} />
    {SV.map((d, i) => { const e = rp(t, 0.05 + d.ph * 0.7, 0.4); const dead = d.r < cost; const fall = dead ? c01((cost - d.r) * 4) : 0; const y = lerp(Y(d.r) + (1 - e) * 30, yZero + 80, EIO(fall)); const surv = !dead && cost > 0.5;
      return <g key={i} opacity={e * (1 - fall * 0.75)}><circle cx={d.x} cy={y} r={surv ? 18 : 9} fill={dead ? NEG : surv ? POS : "#fff"} opacity={dead ? 0.7 : 0.9} />
        {surv && <circle cx={d.x} cy={y} r={18 + 34 * ((t * 1.1) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 1.1) % 1)} />}</g>; })}
    {cost > 0 && <g><rect x={160} y={cy} width={1600} height={yZero - cy} fill={NEG} opacity={0.08} />
      <line x1={160} x2={1760} y1={cy} y2={cy} stroke={NEG} strokeWidth={3} strokeDasharray="14 8" />
      <Tag x={300} y={cy - 40} s="real costs" bg="#fff" size={28} />
      {Array.from({ length: 33 }, (_, k) => <path key={k} d={`M${180 + k * 48},${cy} l10,14 l10,-14`} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.6} />)}</g>}
  </Svg>;
};

// ── p2 — delta neutral: price swings up and down; long +1 and short −1 cancel to a flat line
const SP = (u: number, up: number, dn: number) => 0.3 * Math.sin(u * 11) * c01(u * 4) + up * 1.2 * c01((u - 0.35) / 0.3) - dn * 2.0 * c01((u - 0.68) / 0.25);
export const DeltaFlat: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660; const n = 120; const run = rp(t, 0.1, b[1] + 0.9, LIN);
  const up = rp(t, b[0] - 0.6, 0.9, EIO), dn = rp(t, b[1] - 0.4, 0.9, EIO);
  const path = (sgn: number, y: number, k: number) => Array.from({ length: Math.max(2, Math.floor(run * n)) }, (_, i) => { const u = i / (n - 1); const s = SP(u, u <= run ? up : 0, u <= run ? dn : 0); return [lerp(x0, x1, u), y - sgn * s * k] as const; });
  const yP = 330, yS = 640; const pP = path(1, yP, 120), pL = path(1, yS, 90), pS = path(-1, yS, 90); const flat = pL.map(([x]) => [x, yS] as const);
  const last = pP[pP.length - 1];
  return <Svg>
    <line x1={x0} x2={x1} y1={yP} y2={yP} stroke={W15} strokeDasharray="4 10" />
    <L x={x0 - 30} y={yP + 10} s="₿" a="end" size={44} c="#fff" />
    <path d={smoothPath(pP)} fill="none" stroke="#fff" strokeWidth={4} />
    <circle cx={last[0]} cy={last[1]} r={9} fill="#fff" />
    <path d={smoothPath(pL)} fill="none" stroke={POS} strokeWidth={3} opacity={0.75} />
    <path d={smoothPath(pS)} fill="none" stroke={NEG} strokeWidth={3} opacity={0.75} />
    <path d={poly(flat)} fill="none" stroke={C.peach} strokeWidth={7} strokeLinecap="round" />
    <L x={x0 - 30} y={yS - 60} s="+1" a="end" size={40} c={POS} w={300} />
    <L x={x0 - 30} y={yS + 80} s="−1" a="end" size={40} c={NEG} w={300} />
    <L x={x0 - 30} y={yS + 12} s="Σ" a="end" size={40} c={C.peach} />
    <g opacity={rp(t, 0.8)}><Hero x={x1 + 30} y={yS + 26} s="Δ = 0" size={72} c={C.peach} /></g>
    {/* up / down arrows on the price */}
    <g opacity={up * (1 - dn)}><path d={`M${last[0] + 40},${last[1] + 40} l0,-80 m-16,16 l16,-16 l16,16`} stroke={POS} strokeWidth={4} fill="none" /></g>
    <g opacity={dn}><path d={`M${last[0] + 40},${last[1] - 40} l0,80 m-16,-16 l16,16 l16,-16`} stroke={NEG} strokeWidth={4} fill="none" /></g>
  </Svg>;
};

// ── p3b — trade vs doing nothing (3-month T-bill), paired bars per full year; ✗ where the T-bill won
export const TbillPairs: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const R = SRC.tbills; const x0 = 330, dx = 210, yb = 700, k = 13;
  return <Svg>
    <line x1={x0 - 110} x2={x0 + (R.length - 1) * dx + 110} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {R.map(([y, tr, tb], i) => { const e = rp(t, 0.05 + i * 0.09, 0.5, EIO); const x = x0 + i * dx; const lost = tr < tb; const mk = rp(t, b + i * 0.08, 0.4);
      return <g key={y}>
        <rect x={x - 56} y={yb - tr * k * e} width={52} height={tr * k * e} rx={6} fill={POS} opacity={lost ? 0.45 : 0.9} />
        <rect x={x + 4} y={yb - tb * k * e} width={52} height={tb * k * e} rx={6} fill="#fff" opacity={0.75} />
        <L x={x - 30} y={yb - tr * k * e - 16} s={tr.toFixed(1)} size={24} c={POS} o={e} />
        <L x={x + 30} y={yb - tb * k * e - 16} s={tb.toFixed(1)} size={24} c="#fff" o={e} />
        <L x={x} y={yb + 44} s={y} size={24} o={e * 0.85} />
        {mk > 0 && (lost ? <g transform={`translate(${x},${yb + 105}) scale(${mk})`}><circle r={24} fill="none" stroke={NEG} strokeWidth={3} /><path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>
          : <g transform={`translate(${x},${yb + 105}) scale(${mk})`}><circle r={24} fill="none" stroke={POS} strokeWidth={3} /><path d="M-10,1 L-3,9 L11,-8" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>)}
      </g>; })}
    <g opacity={rp(t, 0.3)}><rect x={300} y={196} width={26} height={26} rx={5} fill={POS} /><L x={340} y={218} s="trade %" a="start" size={28} c="#fff" />
      <rect x={560} y={196} width={26} height={26} rx={5} fill="#fff" opacity={0.75} /><L x={600} y={218} s="T-bill %" a="start" size={28} c="#fff" /></g>
  </Svg>;
};

// ── loop — the greedy version: every perp ever (901) → those with spot (469) → the top 10
const PH = Array.from({ length: SRC.perpsEver }, (_, i) => { const a = i * 2.39996323, r = 15.2 * Math.sqrt(i + 0.5); return [Math.cos(a) * r, Math.sin(a) * r] as const; });
const KEEP = (() => { const q = rng(469); const idx = PH.map((_, i) => i).sort(() => q() - 0.5); return new Set(idx.slice(0, SRC.withSpot)); })();
const TOP = (() => { const a = [...KEEP]; return new Set(a.slice(0, SRC.topN)); })();
export const GreedyFunnel: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 700, cy = 500; const s1 = rp(t, b[0], 0.9, EIO), s2 = rp(t, b[1], 1.0, EIO);
  const topArr = [...TOP]; const stage = s2 > 0.5 ? 2 : s1 > 0.5 ? 1 : 0; const n = [SRC.perpsEver, SRC.withSpot, SRC.topN][stage];
  return <Svg>
    {PH.map(([x, y], i) => { const e = c01(rp(t, 0.05, 1.0, LIN) * 1.25 - (i / PH.length) * 0.25); const keep = KEEP.has(i), top = TOP.has(i); const k2 = topArr.indexOf(i);
      const o = e * (keep ? (top ? 1 : 1 - s2 * 0.92) : 1 - s1 * 0.9); const tx = top ? lerp(x, Math.cos((k2 / 10) * Math.PI * 2 - Math.PI / 2) * 230, s2) : x * (1 + (keep ? 0 : s1 * 0.15)); const ty = top ? lerp(y, Math.sin((k2 / 10) * Math.PI * 2 - Math.PI / 2) * 230, s2) : y * (1 + (keep ? 0 : s1 * 0.15));
      const r = top ? lerp(5, 26, s2) : 5; return <circle key={i} cx={cx + tx} cy={cy + ty} r={r} fill={top && s2 > 0 ? GOLD : keep && s1 > 0 ? "#fff" : W55} opacity={o} />; })}
    {s2 > 0 && <circle cx={cx} cy={cy} r={230} fill="none" stroke={GOLD} strokeWidth={1.5} strokeDasharray="4 8" opacity={s2} />}
    <g opacity={rp(t, 0.3)}>
      {[SRC.perpsEver, SRC.withSpot, SRC.topN].map((v, i) => { const on = i <= stage; const cur = i === stage;
        return <g key={v} opacity={on ? 1 : 0.25}><Hero x={1240} y={330 + i * 170} s={`${v}`} size={cur ? 130 : 84} c={cur ? (i === 2 ? GOLD : "#fff") : W55} />
          {i < 2 && <path d={`M1190,${360 + i * 170} v100`} stroke={W30} strokeWidth={2} strokeDasharray="4 6" />}</g>; })}
      <L x={1640} y={316} s="perps" a="start" size={28} o={stage === 0 ? 1 : 0.5} />
      <L x={1580} y={486} s="+ spot" a="start" size={28} o={stage >= 1 ? 1 : 0} />
      <L x={1430} y={656} s="top" a="start" size={28} o={stage >= 2 ? 1 : 0} />
    </g>
    <L x={cx} y={cy + 380} s={`n = ${n}`} size={30} c="#fff" o={rp(t, 0.4)} />
  </Svg>;
};

// ── greedy / why — −15.3 % a year compounding down; an unclosed loop marks the open question
export const GreedyLoss: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1180, yT = 250, yB = 780; const g = 1 + SRC.gNet / 100; const N = 6; const Y = (v: number) => lerp(yB, yT, (v - 0.3) / 0.75);
  const draw = rp(t, 0.1, 1.6, EIO); const pts = Array.from({ length: 121 }, (_, i) => { const u = (i / 120) * N; return [lerp(x0, x1, u / N), Y(Math.pow(g, u))] as const; }).filter((_, i) => i / 120 <= draw);
  const loop = rp(t, b[0], 1.4, EIO); const cx = 1480, cy = 520, R = 220;
  return <Svg>
    <line x1={x0} x2={x1} y1={Y(1)} y2={Y(1)} stroke={W55} strokeDasharray="6 8" strokeWidth={2} />
    <L x={x0 - 24} y={Y(1) + 10} s="$1" a="end" size={30} c="#fff" />
    {Array.from({ length: N + 1 }, (_, k) => <g key={k}><line x1={lerp(x0, x1, k / N)} x2={lerp(x0, x1, k / N)} y1={yB} y2={yB + 14} stroke={W55} /><circle cx={lerp(x0, x1, k / N)} cy={Y(Math.pow(g, k))} r={7} fill={NEG} opacity={c01(draw * N - k + 0.5)} /></g>)}
    <line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W30} />
    <L x={x1} y={yB + 52} s="years" a="end" size={24} />
    {pts.length > 1 && <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
    {pts.length > 1 && <path d={`${poly(pts)} L${pts[pts.length - 1][0]},${Y(1)} L${x0},${Y(1)} Z`} fill={NEG} opacity={0.12} />}
    <L x={lerp(x0, x1, 0.55)} y={Y(Math.pow(g, 3.3)) - 34} s="× 0.847 / yr" size={30} c={NEG} o={rp(t, 1.0)} />
    {/* the open loop around the number */}
    <path d={`M${P(cx, cy, R, -Math.PI / 2 + 0.35)[0]},${P(cx, cy, R, -Math.PI / 2 + 0.35)[1]} A${R} ${R} 0 1 1 ${P(cx, cy, R, -Math.PI / 2 - 0.35)[0]},${P(cx, cy, R, -Math.PI / 2 - 0.35)[1]}`} fill="none" stroke={C.peach} strokeWidth={4} pathLength={1} strokeDasharray={`${loop} 1`} strokeLinecap="round" />
    {loop > 0.95 && [0.35, -0.35].map((d) => { const [x, y] = P(cx, cy, R, -Math.PI / 2 + d); return <circle key={d} cx={x} cy={y} r={8 + 4 * Math.sin(t * 5)} fill={C.peach} />; })}
    <Hero x={cx} y={cy + 30} s="−15.3%" size={112} a="middle" c={NEG} o={rp(t, 0.2)} />
    <L x={cx} y={cy + 90} s="per year" size={30} o={rp(t, 0.5)} />
    <g opacity={rp(t, b[1], 0.5)}><L x={cx} y={cy - R - 36} s="?" size={80} c={C.peach} w={300} /></g>
  </Svg>;
};
