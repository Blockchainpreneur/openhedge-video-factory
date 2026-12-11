// Carry v2 · 02_road — follow one dollar: formulas collapse into the coin, the 7-year track, 15,107 payments, 27 Nov 2019,
// the week-by-week walk to 18 Oct 2026, the coin hopping the chapter timeline, and "why one dollar": everything else dies after costs.
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng } from "../../gpt2/hooks";
import { SRC, EQUITY_PATH, PAYMENTS, CHAPTERS } from "../data";
import { Coin, Odo, BACK, Glow } from "./01";

const nrm = (q: () => number) => Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(2 * Math.PI * q());

// ── "Instead of a lecture, I'll follow one dollar": a cloud of formulas spirals into one point and the dollar explodes out of it.
const FORM = ["F = S·eʳᵀ", "0.01% × 3 × 365", "Δ = +1 − 1 = 0", "1 / L", "clamp(I − P, ±0.05%)", "σ√t", "basis = F − S", "Σ funding − fees", "E[r] − r_f", "L ∈ [2, 5]"];
export const Lecture: React.FC<{ t: number; bFollow: number; bOne: number }> = ({ t, bFollow, bOne }) => {
  const cx = 960, cy = 480; const imp = rp(t, bFollow - 0.1, 0.55, EIO); const coin = rp(t, bOne - 0.15, 0.5, BACK); const ce = c01((t - bOne + 0.15) / 0.8);
  return <Svg>
    {FORM.map((f, i) => { const a0 = (i / FORM.length) * Math.PI * 2 + 0.3; const r0 = 330 + (i % 3) * 55; const a = a0 + t * 0.12 + imp * 2.4; const r = r0 * (1 - imp);
      const [x, y] = P(cx, cy, r, a); const e = rp(t, 0.05 + i * 0.07, 0.4, BACK);
      return <text key={f} x={x} y={y * 1 - (1 - imp) * 0} textAnchor="middle" fill={i % 3 === 0 ? C.peach : "#fff"} fontFamily="JetBrains Mono" fontSize={30 * (1 - imp * 0.8)} opacity={e * (1 - imp) * 0.9} transform={`rotate(${imp * 90} ${x} ${y})`}>{f}</text>; })}
    {imp > 0 && imp < 1 && <circle cx={cx} cy={cy} r={420 * (1 - imp)} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.6} />}
    {ce > 0 && ce < 1 && [0, 0.2].map((d) => { const e = c01(ce - d); return <circle key={d} cx={cx} cy={cy} r={140 + 380 * e} fill="none" stroke={C.peach} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} />; })}
    {coin > 0 && <g transform={`translate(${cx},${cy}) scale(${coin}) translate(${-cx},${-cy})`}><Coin x={cx} y={cy} r={170} t={t} s="$1.00" size={84} glow={0.5} flip={(1 - c01(coin)) * 3 * Math.PI} /></g>}
  </Svg>;
};

// ── "a seven-year backtest": the track draws from 27 Nov 2019 to 18 Oct 2026, the year gates pop in, the dollar sits at the start.
const D0 = Date.UTC(2019, 10, 27), D1 = Date.UTC(2026, 9, 18); const U = (y: number, m = 0, d = 1) => (Date.UTC(y, m, d) - D0) / (D1 - D0);
export const Track: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1680, y = 600; const X = (u: number) => lerp(x0, x1, u); const dr = rp(t, 0.05, 1.0, EIO);
  return <Svg>
    <defs><Glow id="tk-glow" s={7} /></defs>
    <line x1={x0} x2={X(dr)} y1={y} y2={y} stroke={C.peach} strokeWidth={6} strokeLinecap="round" filter="url(#tk-glow)" />
    <line x1={X(dr)} x2={x1} y1={y} y2={y} stroke={W15} strokeWidth={2} strokeDasharray="4 10" />
    {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr, k) => { const u = U(yr); const e = rp(t, 0.05 + u * 1.0, 0.35, BACK); const x = X(u);
      return <g key={yr} opacity={c01(e)}><line x1={x} x2={x} y1={y - 40 * e} y2={y + 40 * e} stroke="#fff" strokeWidth={3} /><L x={x} y={y + 90} s={String(yr)} size={30} c="#fff" /></g>; })}
    <circle cx={X(dr)} cy={y} r={12} fill="#fff" />
    <g opacity={rp(t, 0.1)}><L x={x0 - 40} y={y + 90} s="2019" a="end" size={30} c={C.peach} /></g>
    <g opacity={rp(t, 0.7, 0.4)}><path d={`M${x0},${y + 140} v-14 M${x0},${y + 133} H${x1} M${x1},${y + 140} v-14`} stroke={W55} strokeWidth={2} fill="none" /><Tag x={(x0 + x1) / 2} y={y + 180} s="7 years" size={30} /></g>
    <Coin x={x0} y={y - 150} r={90} t={t} s="$1.00" size={44} o={rp(t, 0, 0.3)} />
    <line x1={x0} x2={x0} y1={y - 58} y2={y - 14} stroke={C.peach} strokeOpacity={0.5} strokeDasharray="2 6" />
  </Svg>;
};

// ── "every real funding payment and every fee": the 8-hour payment seismograph scrolls in, the counter spins to 15,107; fee ticks bite in coral.
export const Payments: React.FC<{ t: number; bFee: number }> = ({ t, bFee }) => {
  const x0 = 180, x1 = 1740, ym = 560, n = PAYMENTS.length; const dr = rp(t, 0.05, 2.4, EIO); const kk = Math.floor(dr * n); const fee = rp(t, bFee, 1.0, EIO);
  const RB = SRC.rebalances; const q = rng(314); const rb = Array.from({ length: RB }, () => q()).sort();
  return <Svg>
    <line x1={x0} x2={x1} y1={ym} y2={ym} stroke={W30} />
    {PAYMENTS.slice(0, kk).map((v, i) => { const x = lerp(x0, x1, i / (n - 1)); const h = v >= 0 ? Math.min(230, v * 3300) : Math.max(-110, v * 3300); const head = i > kk - 12;
      return <line key={i} x1={x} x2={x} y1={ym} y2={ym - h} stroke={v >= 0 ? (head ? "#fff" : POS) : NEG} strokeWidth={1.6} opacity={0.85} />; })}
    {kk > 0 && <circle cx={lerp(x0, x1, (kk - 1) / (n - 1))} cy={ym} r={8} fill="#fff" />}
    <Hero x={960} y={250} s={Math.round(SRC.payments * dr).toLocaleString("en-US")} size={150} a="middle" />
    <L x={960} y={300} s="payments · every 8h" size={30} c={C.peach} />
    {fee > 0 && <g>{rb.filter((u) => u <= fee).map((u, i) => <line key={i} x1={lerp(x0, x1, u)} x2={lerp(x0, x1, u)} y1={ym + 140} y2={ym + 176} stroke={NEG} strokeWidth={1.4} opacity={0.85} />)}
      <Tag x={x0 + 80} y={ym + 220} s="fees" bg={NEG} size={28} />
      <L x={x1} y={ym + 230} s={`${Math.round(RB * fee)} rebalances`} a="end" size={30} c="#fff" /></g>}
  </Svg>;
};

// ── "It starts its job on the 27th of November 2019": the month assembles; day 27 lights, the coin lands on it, 3 bills a day begin.
export const Calendar: React.FC<{ t: number; b27: number; bNov: number; b19: number }> = ({ t, b27, bNov, b19 }) => {
  const gx = 500, gy = 330, cw = 132, ch = 96, off = 4; // 1 Nov 2019 = Friday (Mon-first grid)
  const land = rp(t, b27, 0.45, EIO); const hit = c01((t - b27 - 0.45) / 0.7); const cell = (d: number) => { const k = d - 1 + off; return [gx + (k % 7) * cw, gy + Math.floor(k / 7) * ch] as const; };
  const [x27, y27] = cell(27);
  return <Svg>
    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <L key={i} x={gx + i * cw + cw / 2} y={gy - 22} s={d} size={26} c={W55} o={rp(t, 0.1 + i * 0.03)} />)}
    {Array.from({ length: 30 }, (_, i) => { const d = i + 1; const [x, y] = cell(d); const k = d - 1 + off; const e = rp(t, 0.05 + ((k * 37) % 17) * 0.03, 0.45, BACK); const is27 = d === 27; const after = d >= 27; const dim = d < 27 ? 1 - 0.55 * rp(t, b27, 0.4) : 1;
      return <g key={d} opacity={c01(e) * dim} transform={`translate(${x + cw / 2},${y + ch / 2}) scale(${0.5 + 0.5 * e}) translate(${-(x + cw / 2)},${-(y + ch / 2)})`}>
        <rect x={x + 6} y={y + 6} width={cw - 12} height={ch - 12} rx={12} fill={is27 ? `rgba(242,211,190,${0.22 * rp(t, b27, 0.4)})` : "rgba(4,9,13,0.35)"} stroke={is27 && t > b27 ? C.peach : W30} strokeWidth={is27 && t > b27 ? 3.5 : 1.5} />
        <L x={x + 22} y={y + 40} s={String(d)} a="start" size={28} c={is27 && t > b27 ? "#fff" : W55} />
        {after && [0, 1, 2].map((j) => { const pe = rp(t, b27 + 0.6 + (d - 27) * 0.18 + j * 0.06, 0.25, BACK); return <circle key={j} cx={x + cw - 30 - j * 22} cy={y + ch - 28} r={7 * c01(pe)} fill={C.peach} />; })}
      </g>; })}
    {land > 0 && <Coin x={x27 + cw - 10} y={lerp(80, y27 + 4, land)} r={30} t={t} s="$" size={30} glow={0.5} />}
    {hit > 0 && hit < 1 && <circle cx={x27 + cw / 2} cy={y27 + ch / 2} r={50 + 220 * hit} fill="none" stroke={C.peach} strokeWidth={4} opacity={1 - hit} />}
    <g transform={`translate(${gx + 3.5 * cw},${gy - 90})`}>
      <g opacity={rp(t, bNov - 0.1, 0.35)} transform={`scale(${0.7 + 0.3 * rp(t, bNov - 0.1, 0.35, BACK)})`}><Hero x={-14} y={0} s="Nov" size={86} c="#fff" a="end" /></g>
      <g opacity={rp(t, b19 - 0.1, 0.35)} transform={`scale(${0.7 + 0.3 * rp(t, b19 - 0.1, 0.35, BACK)})`}><Hero x={14} y={0} s="2019" size={86} c={C.peach} a="start" /></g>
    </g>
    <g opacity={rp(t, b19 + 0.4)}><Tag x={x27 + cw / 2} y={y27 + ch + 44} s={SRC.start} size={30} /></g>
  </Svg>;
};

// ── "and we walk with it, year by year, until today": a week-by-week grid (rows = years) fills in time order; the coin rides the front.
const WK0 = 47, WK1 = 41; // 27 Nov 2019 = week 47; 18 Oct 2026 = week 41
const CELLS = (() => { const q = rng(19); const out: { r: number; w: number; a: number }[] = []; for (let r = 0; r < 8; r++) for (let w = 0; w < 52; w++) { if ((r === 0 && w < WK0) || (r === 7 && w > WK1)) continue; out.push({ r, w, a: 0.25 + 0.6 * q() }); } return out; })();
export const Walk: React.FC<{ t: number; bToday: number }> = ({ t, bToday }) => {
  const gx = 290, gy = 300, sx = 27.5, sy = 52; const pr = rp(t, 0.15, Math.max(1, bToday - 0.15), EIO); const k = Math.floor(pr * (CELLS.length - 1)); const cur = CELLS[k];
  const cxy = (c: { r: number; w: number }) => [gx + c.w * sx + 11, gy + c.r * sy + 17] as const; const [hx, hy] = cxy(cur); const end = rp(t, bToday, 0.5, BACK);
  return <Svg>
    {["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"].map((y, r) => <L key={y} x={gx - 24} y={gy + r * sy + 27} s={y} a="end" size={26} c={r <= cur.r ? "#fff" : W30} />)}
    {CELLS.map((c, i) => { const [x, y] = cxy(c); const on = i <= k; return <rect key={i} x={x - 11} y={y - 17} width={22} height={34} rx={4} fill={on ? C.peach : "#fff"} fillOpacity={on ? c.a : 0.05} />; })}
    <Coin x={hx} y={hy - 70} r={30} t={t} s="$" size={30} glow={0.4} />
    <line x1={hx} x2={hx} y1={hy - 38} y2={hy - 20} stroke={C.peach} strokeWidth={2} />
    <g opacity={rp(t, 0.1)}><Tag x={cxy(CELLS[0])[0] - 40} y={gy - 50} s={SRC.start} size={26} /></g>
    <Odo id="wk-odo" x={960} y={830} v={2019 + cur.r + (k === CELLS.length - 1 ? 0 : 0)} size={120} c="#fff" />
    {end > 0 && <g opacity={c01(end)}><Tag x={cxy(CELLS[CELLS.length - 1])[0]} y={gy + 8 * sy + 40} s={SRC.end} size={30} />
      <circle cx={cxy(CELLS[CELLS.length - 1])[0]} cy={cxy(CELLS[CELLS.length - 1])[1]} r={20 + 60 * c01((t - bToday) / 0.8)} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - c01((t - bToday) / 0.8)} /></g>}
  </Svg>;
};

/** The dollar hops from chapter node to chapter node over <Timeline> (same node geometry as story.tsx). */
export const CoinHop: React.FC<{ t: number; beats: number[]; names: number[] }> = ({ t, beats, names }) => {
  const N = CHAPTERS.length; const node = (i: number) => { const u = i / (N - 1); return [lerp(220, 1700, u), 700 - Math.pow(u, 1.25) * 330] as const; };
  let i = -1; beats.forEach((b, k) => { if (t >= b) i = k; }); if (i < 0) return null;
  const h = rp(t, beats[i], 0.45, EIO); const [ax, ay] = node(Math.max(0, i - 1)), [bx, by] = node(i); const x = lerp(ax, bx, h), y = lerp(ay, by, h) - 160 - Math.sin(Math.PI * h) * 90;
  const last = i === N - 1; const pe = c01((t - (names[i] ?? 99)) / 0.7); const pop = 1 + 0.18 * Math.sin(Math.PI * pe);
  return <Svg>
    {pe > 0 && pe < 1 && <circle cx={bx} cy={by} r={60 + 140 * pe} fill="none" stroke={C.peach} strokeWidth={4 * (1 - pe) + 1} opacity={1 - pe} />}
    <g transform={`translate(${x},${y}) scale(${pop}) translate(${-x},${-y})`}><Coin x={x} y={y} r={58} t={t} s={last ? "?" : `$${CHAPTERS[i].bal.toFixed(2)}`} size={last ? 56 : 28} glow={0.5} o={i === 0 ? h : 1} /></g>
    <line x1={x} x2={x} y1={y + 62} y2={y + 104} stroke={C.peach} strokeOpacity={0.4} strokeDasharray="2 6" /></Svg>;
};

// ── "Why one dollar?": the coin spins, a question mark pops beside it.
export const Why: React.FC<{ t: number; b: number }> = ({ t, b }) => <Svg>
  <Coin x={760} y={480} r={170} t={t} s="$1.00" size={80} flip={t * 4.2} />
  <g transform={`translate(1250,600) scale(${rp(t, b - 0.1, 0.45, BACK)})`}><Hero x={0} y={0} s="?" size={420} c={C.peach} a="middle" /></g>
</Svg>;

// ── "almost everything I test dies the moment real costs touch it": 70 rising curves hit the cost wall, bend down and die in coral.
const CURV = (() => { const q = rng(808); return Array.from({ length: 70 }, () => { const g = 0.2 + q() * 0.8, d = 0.35 + q() * 1.1; let w = 0; const pts = Array.from({ length: 80 }, (_, i) => { const u = i / 79; w = w * 0.9 + nrm(q) * 0.035; return u < 0.5 ? g * u * 2 * 0.5 + w : g * 0.5 - d * (u - 0.5) * 2 * 0.6 + w; }); return pts; }); })();
export const Dying: React.FC<{ t: number; bDies: number; bCosts: number }> = ({ t, bDies, bCosts }) => {
  const x0 = 200, xw = 960, x1 = 1720, y0 = 600, k = 300; const a = rp(t, 0.1, Math.max(0.6, bDies - 0.2), EIO); const wall = rp(t, bDies - 0.05, 0.35, BACK); const b = rp(t, bDies + 0.2, 1.8, EIO);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W55} strokeWidth={2} /><L x={x0 - 20} y={y0 + 9} s="0" a="end" size={26} />
    {CURV.map((c, i) => { const n = c.length; const upto = Math.floor(lerp(0, 39, a) + lerp(0, 40, b)); const pts = c.slice(0, Math.max(2, upto + 1)).map((v, j) => [lerp(x0, x1, j / (n - 1)), y0 - v * k] as const); const past = b > 0;
      const tip = pts[pts.length - 1]; const dead = b > 0.98;
      return <g key={i}><path d={poly(pts)} fill="none" stroke={past ? NEG : "#fff"} strokeOpacity={past ? 0.55 - 0.3 * b : 0.45} strokeWidth={1.8} />
        {past && b < 1 && <circle cx={tip[0]} cy={tip[1]} r={3.5} fill={NEG} />}
        {dead && <path d={`M${tip[0] - 7},${tip[1] - 7} l14,14 M${tip[0] + 7},${tip[1] - 7} l-14,14`} stroke={NEG} strokeWidth={2.5} opacity={0.8} />}</g>; })}
    {wall > 0 && <g><rect x={xw} y={140} width={18 * c01(wall)} height={720} fill={NEG} opacity={0.75} />
      {Array.from({ length: 20 }, (_, j) => <path key={j} d={`M${xw + 18},${160 + j * 36} l14,10 l-14,10`} fill="none" stroke={NEG} strokeOpacity={0.6 * c01(wall)} strokeWidth={2} />)}</g>}
    <g opacity={rp(t, bCosts)}><Tag x={xw + 9} y={110} s="real costs" size={32} /></g>
    <g opacity={rp(t, 0.4)}><Tag x={x0 + 120} y={150} s="backtest" bg={POS} size={28} /></g>
  </Svg>;
};

// ── "Millions of combinations, every time frame, every asset class": an isometric lattice of strategy cubes builds itself.
const TF = ["1m", "5m", "15m", "1h", "4h", "1d"], AC = ["crypto", "FX", "indexes", "bonds", "commodities"]; const NK = 6;
const CUBES = (() => { const q = rng(66); const out: { i: number; j: number; k: number; d: number }[] = []; for (let i = 0; i < TF.length; i++) for (let j = 0; j < AC.length; j++) for (let k = 0; k < NK; k++) out.push({ i, j, k, d: q() }); return out.sort((a, b) => a.i + a.j - (b.i + b.j) || a.k - b.k); })();
export const Combos: React.FC<{ t: number; bTF: number; bAC: number }> = ({ t, bTF, bAC }) => {
  const cx = 960, cy = 510, s = 58; const iso = (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s] as const; const pp = (...ps: (readonly [number, number])[]) => poly(ps) + " Z";
  const tf = rp(t, bTF, 0.4), ac = rp(t, bAC, 0.4); const g = 0.1;
  return <Svg>
    {CUBES.map(({ i, j, k, d }, n) => { const e = rp(t, 0.05 + d * 1.6 + k * 0.05, 0.35, BACK); if (e <= 0) return null; const lit = (tf > 0 && i === Math.floor((t * 6) % TF.length)) || (ac > 0 && j === Math.floor((t * 5) % AC.length));
      const a0 = i + g, a1 = i + 1 - g, b0 = j + g, b1 = j + 1 - g, z0 = k + g, z1 = k + g + (1 - 2 * g) * c01(e) + (e > 1 ? (e - 1) * 0.6 : 0);
      const top = pp(iso(a0, b0, z1), iso(a1, b0, z1), iso(a1, b1, z1), iso(a0, b1, z1)); const fl = pp(iso(a0, b1, z0), iso(a1, b1, z0), iso(a1, b1, z1), iso(a0, b1, z1)); const fr = pp(iso(a1, b0, z0), iso(a1, b1, z0), iso(a1, b1, z1), iso(a1, b0, z1));
      const col = lit ? C.peach : "#fff";
      return <g key={n} opacity={c01(e * 2)}><path d={top} fill={col} fillOpacity={lit ? 0.55 : 0.22} stroke={col} strokeOpacity={0.6} strokeWidth={1} /><path d={fl} fill={col} fillOpacity={lit ? 0.32 : 0.1} stroke={col} strokeOpacity={0.45} strokeWidth={1} /><path d={fr} fill={col} fillOpacity={lit ? 0.18 : 0.05} stroke={col} strokeOpacity={0.45} strokeWidth={1} /></g>; })}
    {TF.map((f, i) => { const [x, y] = iso(i + 0.5, AC.length, 0); return <L key={f} x={x - 26} y={y + 34} s={f} a="end" size={28} c="#fff" o={rp(t, bTF + i * 0.06, 0.3)} />; })}
    {AC.map((a, j) => { const [x, y] = iso(TF.length, j + 0.5, 0); return <L key={a} x={x + 26} y={y + 34} s={a} a="start" size={28} c="#fff" o={rp(t, bAC + j * 0.07, 0.3)} />; })}
    <g opacity={tf}><Tag x={iso(0.5, AC.length + 3.4, 0)[0]} y={iso(0.5, AC.length + 3.4, 0)[1]} s="time frame" size={28} /></g>
    <g opacity={ac}><Tag x={iso(TF.length + 3.8, 0.2, 0)[0]} y={iso(TF.length + 3.8, 0.2, 0)[1]} s="asset class" size={28} /></g>
    <g opacity={rp(t, 0.3)}><Tag x={960} y={110} s="millions" bg={C.peach} size={34} /></g>
  </Svg>;
};

// ── "On data it has never seen, it's a coin flip or worse": out-of-sample results drop into a histogram centred at or below 0; a coin flips.
const OOS = (() => { const q = rng(4242); return Array.from({ length: 300 }, () => nrm(q) * 1.0 - 0.3); })();
const OOS_BIN = (() => { const cnt: Record<number, number> = {}; return OOS.map((v) => { const b = Math.max(-18, Math.min(17, Math.round(v / 0.22))); const h = cnt[b] ?? 0; cnt[b] = h + 1; return { b, h }; }); })();
export const CoinFlip: React.FC<{ t: number; bCoin: number; bWorse: number }> = ({ t, bCoin, bWorse }) => {
  const zx = 700, yb = 780, bw = 21, dh = 15; const worse = rp(t, bWorse, 0.5);
  const fl = t < bCoin ? t * 1.2 : bCoin * 1.2 + (1 - Math.exp(-(t - bCoin) * 1.6)) * 7 * Math.PI;
  return <Svg>
    <line x1={zx - 19 * bw} x2={zx + 18 * bw} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    <line x1={zx} x2={zx} y1={yb + 10} y2={250} stroke="#fff" strokeWidth={2} strokeDasharray="5 7" /><L x={zx} y={yb + 44} s="0" size={30} c="#fff" />
    {OOS_BIN.map(({ b, h }, i) => { const e = rp(t, 0.15 + (i / OOS.length) * 2.0, 0.3, EIO); if (e <= 0) return null; const x = zx + b * bw; const y = lerp(180, yb - 9 - h * dh, e); const neg = b < 0;
      return <circle key={i} cx={x} cy={y} r={7} fill={neg ? (worse > 0 ? NEG : "#fff") : "#fff"} opacity={neg ? 0.6 + 0.35 * worse : 0.6} />; })}
    <g opacity={rp(t, 0.1)}><Tag x={zx} y={190} s="unseen data" size={30} /></g>
    <Coin x={1470} y={470} r={160} t={t} s="$" size={110} flip={fl} col="#fff" />
    <g opacity={rp(t, bCoin, 0.4)}><L x={1470} y={720} s="p = ½" size={44} c="#fff" w={300} /></g>
    <g opacity={worse}><Hero x={250} y={330} s="≤ 0" size={90} c={NEG} a="start" /></g>
  </Svg>;
};

// ── "This dollar is the exception … watch it earn every cent": dead curves sink; one peach path rises; 100 cent ticks fill around the coin.
const DEAD = (() => { const q = rng(515); return Array.from({ length: 34 }, () => { let w = 0; const d = 0.2 + q() * 0.8; return Array.from({ length: 60 }, (_, i) => { w = w * 0.9 + nrm(q) * 0.03; return 0.15 * Math.sin(i * 0.15 + d * 6) * (1 - i / 60) - d * (i / 59) * 0.6 + w; }); }); })();
export const Exception: React.FC<{ t: number; bExc: number; bEarn: number }> = ({ t, bExc, bEarn }) => {
  const x0 = 220, x1 = 1400, y0 = 640, k = 320; const dr = rp(t, 0.2, Math.max(0.8, bExc - 0.1), EIO); const n = EQUITY_PATH.length; const m = Math.max(2, Math.floor(dr * n));
  const ep = EQUITY_PATH.slice(0, m).map((v, i) => [lerp(x0, x1, i / (n - 1)), y0 - (v - 1) * k * 1.1] as const); const tip = ep[ep.length - 1]; const cents = rp(t, bEarn, 1.3, EIO);
  return <Svg>
    <defs><Glow id="ex-glow" s={8} /></defs>
    <line x1={x0} x2={x1 + 200} y1={y0} y2={y0} stroke={W30} />
    {DEAD.map((c, i) => { const sk = rp(t, 0.1 + (i % 7) * 0.12, 3.2, EIO); const m2 = Math.max(2, Math.floor(rp(t, 0, 1.0, EIO) * 60)); return <path key={i} d={poly(c.slice(0, m2).map((v, j) => [lerp(x0, x1, j / 59), y0 - v * k + sk * 160 * (j / 59)] as const))} fill="none" stroke={sk > 0.5 ? NEG : "#fff"} strokeOpacity={0.3 - 0.15 * sk} strokeWidth={1.5} />; })}
    <path d={smoothPath(ep)} fill="none" stroke={C.peach} strokeWidth={6} filter="url(#ex-glow)" />
    <Coin x={tip[0] + 10} y={tip[1] - 110} r={80} t={t} s="$" size={70} glow={0.6} />
    {Array.from({ length: 100 }, (_, j) => { const a = -Math.PI / 2 + (j / 100) * Math.PI * 2; const head = ((cents > 0 ? (t - bEarn) * 0.9 : 0) % 1) * 100; const dj = (head - j + 100) % 100; const on = cents > 0 && dj < 30;
      const [ax, ay] = P(tip[0] + 10, tip[1] - 110, 104, a), [bx, by] = P(tip[0] + 10, tip[1] - 110, j % 10 ? 116 : 128, a);
      return <line key={j} x1={ax} y1={ay} x2={bx} y2={by} stroke={on ? C.peach : W30} strokeOpacity={on ? 1 - dj / 30 : 1} strokeWidth={j % 10 ? 2 : 3} />; })}
    <g opacity={rp(t, bEarn + 0.2)}><L x={tip[0] + 160} y={tip[1] - 96} s="¢" a="start" size={56} c={C.peach} w={300} /></g>
    <g opacity={rp(t, bExc, 0.4)}><Tag x={tip[0] + 10} y={tip[1] + 40} s="the exception" bg={C.peach} size={30} /></g>
  </Svg>;
};
