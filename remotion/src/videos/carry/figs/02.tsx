// Carry · 02_problem — failed backtests, search lattice, OOS coin flip, trader waffles (Brazil / Taiwan), guru economics,
// fake proof, survivorship (3 of 3,000), Greek wall, real funds, Medallion vault, three honest icons.
import React from "react";
import { Svg, L, Hero, P, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, gauss, display } from "../../gpt2/figs/A01";
import { rng } from "../../gpt2/hooks";
import { SRC, EQUITY_YE } from "../data";
const GOLD = "#E9C77B", LILAC = "#C9B8F0", TEAL = "#7FD1D9";
const LIN = (x: number) => x;
const fade = (t: number, a: number, d = 0.5) => 1 - rp(t, a, d);
const Check: React.FC<{ x: number; y: number; k: number; ok: boolean; r?: number }> = ({ x, y, k, ok, r = 24 }) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`}>
  <circle r={r} fill="none" stroke={ok ? POS : NEG} strokeWidth={3} />
  {ok ? <path d={`M${-r * 0.42},1 L${-r * 0.12},${r * 0.38} L${r * 0.46},${-r * 0.33}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : <path d={`M${-r * 0.37},${-r * 0.37} L${r * 0.37},${r * 0.37} M${r * 0.37},${-r * 0.37} L${-r * 0.37},${r * 0.37}`} stroke={NEG} strokeWidth={4} strokeLinecap="round" />}
</g>;

// ── comment / fails — 24 backtests: beautiful in-sample, broken out-of-sample
const BT = (() => { const q = rng(2401); return Array.from({ length: 24 }, () => { let v = 0; const is = Array.from({ length: 30 }, () => (v += 0.06 + nrm(q) * 0.05)); const oo = Array.from({ length: 20 }, () => (v += -0.035 + nrm(q) * 0.09)); return { is, oo }; }); })();
export const Graveyard: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cols = 6, rows = 4, cw = 250, ch = 150, x0 = 960 - (cols * cw) / 2, y0 = 250; const oos = rp(t, b[0] - 0.3, 1.4, LIN);
  return <Svg>
    {BT.map((s, i) => { const cx = x0 + (i % cols) * cw, cy = y0 + Math.floor(i / cols) * ch; const e = rp(t, 0.05 + i * 0.03, 0.6, EIO);
      const all = [...s.is, ...s.oo]; const mn = Math.min(...all), mx = Math.max(...all); const X = (k: number) => cx + 20 + (k / 49) * (cw - 40), Y = (v: number) => cy + ch - 26 - ((v - mn) / (mx - mn + 1e-9)) * (ch - 52);
      const isP = s.is.slice(0, Math.max(2, Math.floor(e * 30))).map((v, k) => [X(k), Y(v)] as const);
      const ooP = [s.is[29], ...s.oo].slice(0, Math.max(0, Math.floor(c01(oos * 1.3 - i * 0.012) * 21))).map((v, k) => [X(29 + k), Y(v)] as const);
      return <g key={i} opacity={e}>
        <line x1={X(29)} x2={X(29)} y1={cy + 14} y2={cy + ch - 18} stroke={W30} strokeDasharray="3 5" />
        <path d={poly(isP)} fill="none" stroke={POS} strokeWidth={2.6} />
        {ooP.length > 1 && <path d={poly(ooP)} fill="none" stroke={NEG} strokeWidth={2.6} />}
      </g>; })}
    <g opacity={rp(t, 0.6)}><L x={x0 + 20 + (29 / 49) * (cw - 40) - 12} y={y0 - 16} s="in-sample" a="end" size={24} /><L x={x0 + 20 + (29 / 49) * (cw - 40) + 12} y={y0 - 16} s="unseen" a="start" size={24} c={NEG} o={c01(oos * 3)} /></g>
    <g opacity={rp(t, b[1], 0.5)}><circle cx={960} cy={y0 + rows * ch + 70} r={44} fill="none" stroke={C.peach} strokeWidth={3} /><L x={960} y={y0 + rows * ch + 88} s="?" size={56} c={C.peach} /></g>
  </Svg>;
};

// ── millions / tf — the search lattice: time frames × asset classes, every cell a cloud of combinations
const TF = ["1m", "5m", "15m", "1h", "4h", "1D", "1W"], AC = ["FX", "stocks", "indexes", "rates", "metals", "energy", "crypto"];
export const SearchLattice: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 470, y0 = 210, cs = 92; const rows = rp(t, b[0] - 0.3, 1.2, LIN), cols = rp(t, b[1] - 0.3, 1.2, LIN); const q = rng(88);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < TF.length; r++) for (let c = 0; c < AC.length; c++) { const e = c01(rp(t, 0.1, 2.2, LIN) * 2 - (r + c) / 12); const lit = c01(rows * 8 - r) * 0.5 + c01(cols * 8 - c) * 0.5; const cx = x0 + c * cs + cs / 2, cy = y0 + r * cs + cs / 2;
    const dots = Array.from({ length: 18 }, (_, k) => { const a = q() * Math.PI * 2, rr = Math.sqrt(q()) * 34; const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + k + r * 2 + c)); return <circle key={k} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.4} fill={lit > 0.9 ? C.peach : "#fff"} opacity={e * tw * (0.35 + lit * 0.65)} />; });
    cells.push(<g key={`${r}-${c}`}><rect x={cx - cs / 2 + 4} y={cy - cs / 2 + 4} width={cs - 8} height={cs - 8} rx={10} fill="none" stroke={lit > 0.9 ? C.peach : W15} strokeOpacity={e} />{dots}</g>); }
  return <Svg>
    {cells}
    {TF.map((s, r) => <L key={s} x={x0 - 24} y={y0 + r * cs + cs / 2 + 10} s={s} a="end" size={28} c={rows * 8 > r ? "#fff" : W55} o={rp(t, 0.2 + r * 0.05)} />)}
    {AC.map((s, c) => <L key={s} x={x0 + c * cs + cs / 2} y={y0 - 22} s={s} size={22} c={cols * 8 > c ? "#fff" : W55} o={rp(t, 0.4 + c * 0.05)} />)}
    <g opacity={rp(t, 0.6)}><L x={1240} y={y0 + 300} s="× params" a="start" size={34} c="#fff" /><L x={1240} y={y0 + 350} s="× rules" a="start" size={34} c="#fff" /><L x={1240} y={y0 + 400} s="× filters" a="start" size={34} c="#fff" /></g>
    <g opacity={rp(t, 1.0)}><Hero x={1240} y={y0 + 250} s="10⁶⁺" size={110} c={C.peach} /></g>
  </Svg>;
};

// ── coin — distribution of strategy Sharpe: in-sample on the right, unseen data collapses it to 0, costs push it left; a coin spins at 0
export const CoinFlip: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, yb = 720, H = 360; const X = (s: number) => lerp(x0, x1, (s + 2) / 5); // s ∈ [−2, 3]
  const oos = rp(t, b[1] - 0.4, 1.4, EIO), cost = rp(t, b[0], 1.0, EIO) * 0.6 * oos + rp(t, b[3] - 0.2, 0.8, EIO) * 0.25; const mu = lerp(1.6, 0, oos) - cost, sd = lerp(0.55, 0.6, oos);
  const pts = Array.from({ length: 161 }, (_, i) => { const s = -2 + (i / 160) * 5; return [X(s), yb - gauss((s - mu) / sd) * H * rp(t, 0.05, 0.8)] as const; });
  const flip = rp(t, b[2] - 0.6, 1.2, LIN); const sx = Math.cos(flip * Math.PI * 7); const cx = X(0), cy = 230;
  return <Svg>
    <line x1={x0} x2={x1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {[-2, -1, 0, 1, 2, 3].map((s) => <g key={s}><line x1={X(s)} x2={X(s)} y1={yb} y2={yb + 14} stroke={W55} /><L x={X(s)} y={yb + 48} s={s < 0 ? `−${-s}` : `${s}`} size={26} /></g>)}
    <L x={x1} y={yb + 96} s="Sharpe" a="end" size={28} c="#fff" />
    <line x1={X(0)} x2={X(0)} y1={yb} y2={300} stroke="#fff" strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />
    <path d={`${poly(pts)} L${x1},${yb} L${x0},${yb} Z`} fill={oos > 0.5 ? (mu < 0 ? NEG : C.peach) : POS} opacity={0.22} />
    <path d={poly(pts)} fill="none" stroke={oos > 0.5 ? (mu < 0 ? NEG : C.peach) : POS} strokeWidth={4} />
    {/* where the in-sample hump was */}
    {oos > 0.05 && <path d={poly(Array.from({ length: 81 }, (_, i) => { const s = 0 + (i / 80) * 3.2; return [X(s), yb - gauss((s - 1.6) / 0.55) * H] as const; }))} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 8" opacity={0.55} />}
    <g opacity={rp(t, 0.3)}><Tag x={X(1.6)} y={yb - H - 40} s="in-sample" bg={POS} size={26} /></g>
    <g opacity={oos}><Tag x={X(mu)} y={yb - H * 1.0 - 40} s="unseen data" size={26} /></g>
    <g opacity={rp(t, b[0], 0.5)}><path d={`M${X(mu) + 180},${yb - 170} h-120 m20,-16 l-20,16 l20,16`} fill="none" stroke={NEG} strokeWidth={3} /><L x={X(mu) + 190} y={yb - 160} s="− costs" a="start" size={30} c={NEG} /></g>
    {flip > 0 && <g transform={`translate(${cx},${cy})`} opacity={c01(flip * 4)}>
      <ellipse rx={64 * Math.abs(sx) + 2} ry={64} fill={sx > 0 ? GOLD : "rgba(233,199,123,0.55)"} stroke="#fff" strokeWidth={2} />
      {Math.abs(sx) > 0.3 && <L x={0} y={16} s={sx > 0 ? "H" : "T"} size={44} c="#0A0A0A" w={600} />}
      <L x={110} y={14} s="50 / 50" a="start" size={40} c="#fff" o={c01(flip * 2 - 1)} />
    </g>}
  </Svg>;
};

// ── science / brazil / lost — 100 Brazilian day traders (one dot = 1 %), a 300-day ring, 97 turn coral
export const BrazilWaffle: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx0 = 640, cy0 = 500, g = 58; const lost = rp(t, b[2], 1.2, LIN); const ring = rp(t, b[0], b[1] - b[0] + 0.8, EIO); const q = rng(5);
  const days = Math.round(ring * SRC.brazilDays);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const r = Math.floor(i / 10), c = i % 10; const x = cx0 + (c - 4.5) * g, y = cy0 + (r - 4.5) * g; const fx = 960 + (q() - 0.5) * 1800, fy = 540 + (q() - 0.5) * 1100;
      const e = rp(t, 0.1 + (q() * 1.6), 0.9, EIO); const dead = i < 97 && c01(lost * 1.15 - (i / 97)) > 0; const win = i === 99;
      return <circle key={i} cx={lerp(fx, x, e)} cy={lerp(fy, y, e)} r={win && lost > 0.9 ? 22 : 20} fill={dead ? NEG : win && lost > 0.9 ? POS : "#fff"} opacity={e * (dead ? 0.85 : 0.9)} />; })}
    {/* day ring */}
    <circle cx={cx0} cy={cy0} r={370} fill="none" stroke={W15} strokeWidth={10} opacity={rp(t, b[0] - 0.3)} />
    <circle cx={cx0} cy={cy0} r={370} fill="none" stroke={C.peach} strokeWidth={10} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${cx0} ${cy0})`} />
    {Array.from({ length: 30 }, (_, k) => { const a = -Math.PI / 2 + (k / 30) * Math.PI * 2; const [ax, ay] = P(cx0, cy0, 386, a), [bx, by] = P(cx0, cy0, 400, a); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke="#fff" strokeOpacity={k / 30 <= ring ? 0.7 : 0.15} />; })}
    <g opacity={rp(t, b[0], 0.5)}>
      <Tag x={1400} y={250} s="Brazil · mini index" size={30} />
      <Hero x={1220} y={420} s={`${days}${ring >= 0.999 ? "+" : ""}`} size={110} c={C.peach} />
      <L x={1222} y={470} s="days" a="start" size={30} />
    </g>
    <g opacity={rp(t, b[2] + 0.3, 0.5)}><Hero x={1220} y={680} s="97%" size={150} c={NEG} /><L x={1222} y={730} s="lost money" a="start" size={30} c={NEG} /></g>
  </Svg>;
};

// ── wage — the earnings distribution of the survivors: a minimum-wage line; about 1 % beyond it
export const WageTail: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 240, x1 = 1680, yb = 720, H = 420; const X = (u: number) => lerp(x0, x1, u); const wage = 0.72; // ILLUSTRATIVE shape
  const f = (u: number) => Math.exp(-Math.pow((u - 0.22) / 0.13, 2)) * 0.95 + 0.1 * Math.exp(-Math.max(0, u - 0.2) * 1.6) * c01((u - 0.04) * 6);
  const draw = rp(t, 0.1, 1.2, EIO); const pts = Array.from({ length: 141 }, (_, i) => { const u = i / 140; return [X(u), yb - f(u) * H] as const; }).filter((_, i) => i / 140 <= draw);
  const tail = Array.from({ length: 41 }, (_, i) => { const u = wage + (i / 40) * (1 - wage); return [X(u), yb - f(u) * H] as const; });
  const wl = rp(t, b - 0.4, 0.7, EIO); const tl = rp(t, b + 0.4, 0.6);
  return <Svg>
    <line x1={x0} x2={x1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    <line x1={X(0.34)} x2={X(0.34)} y1={yb} y2={yb - H - 30} stroke={W30} strokeDasharray="4 8" /><L x={X(0.34)} y={yb + 46} s="0" size={26} />
    {pts.length > 1 && <path d={`${poly(pts)} L${pts[pts.length - 1][0]},${yb} L${x0},${yb} Z`} fill="#fff" opacity={0.1} />}
    {pts.length > 1 && <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={3.5} />}
    <path d={`${poly(tail)} L${X(1)},${yb} L${X(wage)},${yb} Z`} fill={POS} opacity={0.85 * tl} />
    <g opacity={wl}><line x1={X(wage)} x2={X(wage)} y1={yb + 10} y2={lerp(yb, 230, wl)} stroke={GOLD} strokeWidth={4} />
      <Tag x={X(wage)} y={210} s="minimum wage" bg={GOLD} size={28} /></g>
    <g opacity={tl}><path d={`M${X(0.9)},${yb - 40} C${X(0.92)},${yb - 160} ${X(0.92)},${yb - 220} ${X(0.88)},${yb - 280}`} fill="none" stroke={POS} strokeWidth={2} />
      <Hero x={X(0.88)} y={yb - 300} s="≈1%" size={120} a="middle" c={POS} /></g>
    <L x={x1} y={yb + 46} s="earnings →" a="end" size={26} o={rp(t, 0.6)} />
  </Svg>;
};

// ── taiwan — every day trader over 15 years: one column per year, fewer than 1 % predictably profitable after fees
export const TaiwanYears: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const Y = SRC.taiwanYears, R = 14; const x0 = 300, dx = 84, y0 = 250, dy = 34; const yrs = rp(t, b[0] - 0.4, 1.0, LIN); const cut = rp(t, b[1], 1.1, EIO); const fee = rp(t, b[2] - 0.3, 0.6, EIO);
  const keep = (c: number, r: number) => c === 9 && r === 4;
  return <Svg>
    {Array.from({ length: Y }, (_, c) => <g key={c}>
      {Array.from({ length: R }, (_, r) => { const e = rp(t, 0.05 + c * 0.05 + r * 0.01, 0.4); const k = keep(c, r); const o = e * (k ? 1 : lerp(0.9, 0.13, cut)); return <circle key={r} cx={x0 + c * dx} cy={y0 + r * dy} r={k ? lerp(9, 18, cut) : 9} fill={k && cut > 0.3 ? POS : cut > 0.3 ? NEG : "#fff"} opacity={o} />; })}
      <L x={x0 + c * dx} y={y0 + R * dy + 30} s={`${c + 1}`} size={22} o={c01(yrs * Y - c)} c={W55} />
    </g>)}
    <g opacity={c01(yrs * 2)}><path d={`M${x0},${y0 + R * dy + 60} v12 H${x0 + (Y - 1) * dx} v-12`} fill="none" stroke={W55} strokeWidth={2} /><L x={960} y={y0 + R * dy + 110} s={`${Y} years`} size={32} c="#fff" /></g>
    <Tag x={1660} y={210} s="Taiwan" size={30} o={rp(t, 0.2)} />
    {cut > 0.6 && <circle cx={x0 + 9 * dx} cy={y0 + 4 * dy} r={18 + 30 * ((t * 1.1) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 1.1) % 1)} />}
    <g opacity={cut}><Hero x={1640} y={480} s="< 1%" size={130} a="middle" c={POS} /></g>
    <g opacity={fee}><line x1={x0 - 40} x2={x0 + (Y - 1) * dx + 40} y1={y0 - 34} y2={y0 - 34} stroke={NEG} strokeWidth={3} strokeDasharray="12 7" /><L x={x0 - 50} y={y0 - 24} s="fees" a="end" size={28} c={NEG} /></g>
  </Svg>;
};

// ── guru / price / edge — a star of buyers paying $997 a month into a "secret" that turns out to be the payment itself
export const GuruStar: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 760, cy = 500, N = 28, R = 330; const pay = rp(t, b[0], 0.6); const ed = rp(t, b[2], 0.9, EIO); const mo = rp(t, b[1] - 0.3, 1.6, LIN);
  return <Svg>
    {Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2; const [x, y] = P(cx, cy, R + (i % 2) * 40, a); const e = rp(t, 0.05 + i * 0.04, 0.4);
      const ph = ((t * 0.7 + i * 0.137) % 1); const [px, py] = [lerp(x, cx, ph), lerp(y, cy, ph)];
      return <g key={i} opacity={e}>
        <line x1={x} y1={y} x2={cx} y2={cy} stroke={W15} />
        <circle cx={x} cy={y} r={10} fill="#fff" opacity={0.85} />
        {pay > 0 && <circle cx={px} cy={py} r={6} fill={GOLD} opacity={pay * (1 - ph * 0.3)} />}
      </g>; })}
    {/* the "secret": a lock that opens on "edge" to show the $997 */}
    <circle cx={cx} cy={cy} r={110} fill="rgba(4,9,13,0.75)" stroke={ed > 0.5 ? GOLD : "#fff"} strokeWidth={3} />
    <g opacity={1 - ed}><rect x={cx - 38} y={cy - 12} width={76} height={60} rx={10} fill="none" stroke="#fff" strokeWidth={4} /><path d={`M${cx - 24},${cy - 12} v-20 a24 24 0 0 1 48 0 v20`} fill="none" stroke="#fff" strokeWidth={4} /><L x={cx} y={cy - 130} s="the secret?" size={30} c="#fff" o={rp(t, 0.4) * (1 - pay)} /></g>
    <g opacity={ed}><Hero x={cx} y={cy + 30} s="$997" size={84} a="middle" c={GOLD} /></g>
    <g opacity={pay}><Hero x={1240} y={330} s="$997" size={120} c={GOLD} /><L x={1250} y={380} s="/ month" a="start" size={34} c="#fff" />
      {/* a 12-month ring fills */}
      <g transform="translate(1600 330)">{Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; const on = c01(mo * 12 - k); return <circle key={k} cx={Math.cos(a) * 70} cy={Math.sin(a) * 70} r={12} fill={on > 0 ? GOLD : "none"} stroke={GOLD} strokeWidth={2} opacity={0.35 + on * 0.65} />; })}</g></g>
    <g opacity={ed}><L x={1240} y={560} s="edge =" a="start" size={60} c="#fff" w={300} /><Hero x={1460} y={566} s="$997" size={84} c={GOLD} />
      <path d={`M1260,640 h360`} stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" /><L x={1260} y={700} s="strategy = ?" a="start" size={40} c={W55} /></g>
  </Svg>;
};

// ── proof / inspect — a stroked "screenshot": equity curve + balance digits; a right-click, one digit edited, the curve bent upward
export const FakeShot: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const fx = 420, fy = 230, fw = 1080, fh = 560; const draw = rp(t, 0.2, 1.4, EIO); const menu = rp(t, b[0], 0.4); const ed = rp(t, b[1], 0.7, EIO);
  const q = rng(41); let v = 0; const base = Array.from({ length: 60 }, () => (v += nrm(q) * 0.6 + 0.02)); const mn = Math.min(...base), mx = Math.max(...base);
  const pts = base.map((y, i) => { const u = i / 59; const lift = ed * Math.pow(u, 3) * 9; return [fx + 60 + u * (fw - 120), fy + fh - 80 - ((y - mn) / (mx - mn)) * 180 - lift * 22] as const; }).filter((_, i) => i / 59 <= draw);
  const dg = [0, 1, 2, 3, 4, 5]; const editK = 0;
  const cur = [lerp(1500, fx + 290, rp(t, b[0] - 0.8, 0.8, EIO)), lerp(860, fy + 150, rp(t, b[0] - 0.8, 0.8, EIO))];
  return <Svg>
    <rect x={fx} y={fy} width={fw} height={fh} rx={18} fill="none" stroke={W55} strokeWidth={2} opacity={rp(t, 0.05)} />
    {[0, 1, 2].map((k) => <circle key={k} cx={fx + 28 + k * 22} cy={fy + 24} r={6} fill="none" stroke={W55} />)}
    <L x={fx + 60} y={fy + 110} s="$" a="start" size={60} c="#fff" w={300} o={rp(t, 0.3)} />
    {dg.map((k) => { const x = fx + 110 + k * 64 + (k > 2 ? 18 : 0); const hot = k === editK && ed > 0; return <g key={k} opacity={rp(t, 0.3 + k * 0.05)}>
      <rect x={x} y={fy + 50} width={54} height={76} rx={8} fill="none" stroke={hot ? GOLD : W30} strokeWidth={hot ? 3 : 1.5} />
      {hot && ed > 0.5 ? <path d={`M${x + 27},${fy + 110} v-44 m-14,14 l14,-14 l14,14`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" /> : <rect x={x + 12} y={fy + 84 + Math.sin(t * 9 + k) * 3} width={30} height={8} rx={4} fill="#fff" opacity={0.45} />}</g>; })}
    {pts.length > 1 && <path d={smoothPath(pts)} fill="none" stroke={ed > 0.2 ? GOLD : POS} strokeWidth={4} />}
    {/* right-click menu (geometry only) */}
    {menu > 0 && <g opacity={menu} transform={`translate(${fx + 300},${fy + 160})`}>
      <rect width={250} height={170} rx={12} fill="none" stroke="#fff" strokeWidth={2} />
      {[0, 1, 2].map((k) => <rect key={k} x={18} y={22 + k * 48} width={k === 2 ? 210 : 150 - k * 30} height={18} rx={9} fill={k === 2 ? C.peach : W30} />)}
    </g>}
    <g transform={`translate(${cur[0]},${cur[1]})`} opacity={rp(t, b[0] - 0.8)}><path d="M0,0 L0,44 L12,33 L21,54 L29,50 L20,30 L36,30 Z" fill="#fff" stroke="#0A0A0A" strokeWidth={1.5} /></g>
    {ed > 0 && <Tag x={fx + fw - 120} y={fy + fh + 50} s="edited" bg={GOLD} size={28} o={ed} />}
  </Svg>;
};

// ── demo — the same frame: a balance odometer rolls to $2,000,000 and turns hollow (pretend money)
export const DemoMillions: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const fx = 420, fy = 230, fw = 1080, fh = 560; const run = rp(t, 0.2, b[0] + 0.1, EIO); const val = Math.round(Math.pow(run, 2.2) * SRC.demo); const ghost = rp(t, b[1], 0.7);
  const s = `$${val.toLocaleString("en-US")}`;
  return <Svg>
    <rect x={fx} y={fy} width={fw} height={fh} rx={18} fill="none" stroke={ghost > 0.3 ? GOLD : W55} strokeWidth={2} strokeDasharray={ghost > 0.3 ? "14 10" : undefined} />
    {[0, 1, 2].map((k) => <circle key={k} cx={fx + 28 + k * 22} cy={fy + 24} r={6} fill="none" stroke={W55} />)}
    <text x={960} y={fy + 330} textAnchor="middle" fontFamily={display} fontSize={150} fontWeight={300} letterSpacing="-0.04em" fill={ghost > 0 ? `rgba(242,211,190,${1 - ghost * 0.9})` : "#fff"} stroke={ghost > 0 ? C.peach : "none"} strokeWidth={2} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>
    {/* a sine "live" line under it */}
    <path d={poly(Array.from({ length: 80 }, (_, i) => [fx + 80 + i * 12, fy + 460 - Math.sin(i * 0.25 + t * 2) * 18 - i * 0.9] as const))} fill="none" stroke={POS} strokeWidth={3} opacity={0.7 * (1 - ghost * 0.6)} />
    <g opacity={rp(t, b[0] - 0.6)}><Tag x={fx + fw - 110} y={fy + 40} s="demo" bg={GOLD} size={30} /></g>
    <g opacity={ghost}><circle cx={fx + 70} cy={fy + 80} r={10} fill={NEG} opacity={0.5 + 0.5 * Math.sin(t * 6)} /></g>
  </Svg>;
};

// ── survivor / grave — 3,000 students, 3 testimonials; the rest stop posting and sink
const SC = 100, SR = 30; const STU = (() => { const q = rng(3000); const pts = Array.from({ length: SRC.students }, (_, i) => ({ c: i % SC, r: Math.floor(i / SC), ph: q(), w: false })); [1210, 1967, 2533].forEach((k) => (pts[k].w = true)); return pts; })();
export const Students: React.FC<{ t: number; b: [number, number]; sink?: number }> = ({ t, b, sink = -1 }) => {
  const g = 16, gy = 17, x0 = 960 - ((SC - 1) * g) / 2, y0 = 260; const win = rp(t, b[0], 0.6); const sk = sink >= 0 ? rp(t, sink, 1.6, LIN) : 0; const hero = rp(t, b[1], 0.5);
  return <Svg>
    {sink >= 0 && <line x1={x0 - 30} x2={x0 + (SC - 1) * g + 30} y1={y0 + SR * gy + 10} y2={y0 + SR * gy + 10} stroke={W55} strokeWidth={2} />}
    {STU.map((d, i) => { const e = rp(t, 0.02 + d.ph * 0.6, 0.35); const x = x0 + d.c * g, y0d = y0 + d.r * gy; const fall = d.w ? 0 : c01(sk * 1.6 - d.ph * 0.6);
      const y = y0d + EIO(fall) * (y0 + SR * gy + 30 - y0d); if (fall >= 0.999) return null;
      return <circle key={i} cx={x} cy={y} r={d.w ? lerp(3.5, 11, win) : 3.5} fill={d.w && win > 0 ? POS : "#fff"} opacity={e * (d.w ? 1 : lerp(0.55, 0.3, win)) * (1 - fall)} />; })}
    {STU.filter((d) => d.w).map((d, k) => <circle key={k} cx={x0 + d.c * g} cy={y0 + d.r * gy} r={11 + 30 * ((t * 1.1 + k * 0.3) % 1)} fill="none" stroke={POS} opacity={win * (1 - ((t * 1.1 + k * 0.3) % 1))} />)}
    <g opacity={hero}><Hero x={960} y={190} s={`3 / ${SRC.students.toLocaleString("en-US")}`} size={96} a="middle" c="#fff" /></g>
    {sink >= 0 && <g opacity={sk}>{Array.from({ length: 9 }, (_, k) => { const x = x0 + 60 + k * 190; return <g key={k} transform={`translate(${x},${y0 + SR * gy + 70})`}><path d="M-16,22 v-26 a16 16 0 0 1 32 0 v26 Z" fill="none" stroke={W30} strokeWidth={2} /><path d="M0,-8 v18 M-7,0 h14" stroke={W30} strokeWidth={2} /></g>; })}</g>}
  </Svg>;
};

// ── bias — the outcome distribution, truncated: the losers' half is hidden, so the visible mean slides right
export const Truncated: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, yb = 720, H = 380; const X = (z: number) => lerp(x0, x1, (z + 3.5) / 7); const cutZ = 1.9; const tr = rp(t, b, 1.0, EIO);
  const pts = Array.from({ length: 141 }, (_, i) => { const z = -3.5 + (i / 140) * 7; return [X(z), yb - gauss(z) * H * rp(t, 0.05, 0.7)] as const; });
  const cutX = lerp(x0, X(cutZ), tr); const vis = pts.filter(([x]) => x >= cutX); const hid = pts.filter(([x]) => x <= cutX);
  const muSeen = lerp(0, 2.3, tr);
  return <Svg>
    <line x1={x0} x2={x1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    {hid.length > 1 && <path d={poly(hid)} fill="none" stroke={NEG} strokeWidth={2.5} strokeDasharray="6 8" opacity={0.6} />}
    {hid.length > 1 && <path d={`${poly(hid)} L${hid[hid.length - 1][0]},${yb} L${hid[0][0]},${yb} Z`} fill={NEG} opacity={0.07} />}
    {vis.length > 1 && <path d={`${poly(vis)} L${vis[vis.length - 1][0]},${yb} L${vis[0][0]},${yb} Z`} fill={tr > 0.5 ? POS : "#fff"} opacity={0.22} />}
    {vis.length > 1 && <path d={poly(vis)} fill="none" stroke={tr > 0.5 ? POS : "#fff"} strokeWidth={4} />}
    <line x1={X(0)} x2={X(0)} y1={yb} y2={yb - H - 40} stroke="#fff" strokeWidth={2} strokeDasharray="5 7" />
    <L x={X(0)} y={yb - H - 56} s="μ true" size={30} c="#fff" />
    {tr > 0 && <g><line x1={X(muSeen)} x2={X(muSeen)} y1={yb} y2={yb - H * 0.75} stroke={POS} strokeWidth={3} /><L x={X(muSeen)} y={yb - H * 0.75 - 18} s="μ seen" size={30} c={POS} o={tr} /></g>}
    {tr > 0 && <g opacity={tr}><line x1={cutX} x2={cutX} y1={yb + 20} y2={yb - H - 10} stroke={GOLD} strokeWidth={3} /><L x={cutX - 16} y={yb + 56} s="stopped posting" a="end" size={26} c={GOLD} /></g>}
    <L x={x1} y={yb + 56} s="outcome →" a="end" size={26} o={rp(t, 0.4)} />
  </Svg>;
};

// ── quant / greek — a wall of Greek letters and formulas assembles, a timer sweeps, then it dissolves
const GL = "αβγδεζηθικλμνξπρστυφχψωΣΔΓΘΛΞΠΦΨΩ∂∫∇∞".split("");
const FORM = ["dS = μS dt + σS dW", "∂V/∂t + ½σ²S² ∂²V/∂S² + rS ∂V/∂S − rV = 0", "α = E[rₚ − r_f − β(r_m − r_f)]", "ŵ = Σ⁻¹μ / (1ᵀ Σ⁻¹ μ)"];
const GW = (() => { const q = rng(314); return Array.from({ length: 22 * 9 }, (_, i) => ({ ch: GL[Math.floor(q() * GL.length)], c: i % 22, r: Math.floor(i / 22), ph: q(), vx: (q() - 0.5) * 900, vy: -200 - q() * 500, rot: (q() - 0.5) * 360 })); })();
export const GreekWall: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 960 - 21 * 39, y0 = 220, g = 78, gy = 64; const fm = rp(t, b[0], 0.8); const dis = rp(t, b[1], 1.4, LIN); const timer = rp(t, b[0], b[1] - b[0], LIN);
  return <Svg>
    {GW.map((d, i) => { const e = rp(t, 0.05 + d.ph * 1.4, 0.4); const dd = c01(dis * 1.6 - d.ph * 0.6); const x = x0 + d.c * g + d.vx * dd, y = y0 + d.r * gy + d.vy * dd * (1 - dd * 0.3);
      const inForm = fm > 0 && d.r >= 2 && d.r <= 6; return <text key={i} x={x} y={y} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill={d.ph > 0.85 ? C.peach : "#fff"} opacity={e * (1 - dd) * (inForm ? 0.12 : 0.55)} transform={`rotate(${d.rot * dd} ${x} ${y})`}>{d.ch}</text>; })}
    {FORM.map((f, k) => { const e = rp(t, b[0] + k * 0.35, 0.5); const dd = c01(dis * 1.5 - k * 0.1); return <text key={k} x={960 + (k % 2 ? 1 : -1) * dd * 300} y={y0 + 170 + k * 96 - dd * 200} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={k === 1 ? 50 : 56} fill="#fff" opacity={e * (1 - dd)} style={{ filter: dd > 0 ? `blur(${dd * 8}px)` : undefined }}>{f}</text>; })}
    {/* the "just long enough" timer */}
    <g opacity={rp(t, b[0]) * (1 - dis)} transform="translate(1720 860)"><circle r={34} fill="none" stroke={W30} strokeWidth={4} /><circle r={34} fill="none" stroke={C.peach} strokeWidth={4} pathLength={1} strokeDasharray={`${timer} 1`} transform="rotate(-90)" /></g>
  </Svg>;
};

// ── real — rooms full of PhDs (a lattice of rooms, each with a node network) and a data stack taller than a house
export const RealFund: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const phd = rp(t, b[0] - 0.3, 1.0, LIN); const data = rp(t, b[1], 1.6, EIO); const house = rp(t, b[2] - 0.8, 0.5);
  const rooms = Array.from({ length: 9 }, (_, i) => ({ x: 220 + (i % 3) * 200, y: 260 + Math.floor(i / 3) * 190 }));
  const hx = 1260, hb = 800, hw = 190, hh = 210; const stackH = data * 560;
  return <Svg>
    {rooms.map((r, i) => { const e = rp(t, 0.05 + i * 0.06, 0.5); const fill = c01(phd * 9 - i); return <g key={i} opacity={e}>
      <rect x={r.x} y={r.y} width={170} height={160} rx={12} fill="none" stroke={W55} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, k) => { const px = r.x + 32 + (k % 3) * 53, py = r.y + 52 + Math.floor(k / 3) * 64; const on = c01(fill * 6 - k);
        return <g key={k} opacity={on}><path d={`M${px - 16},${py - 16} L${px},${py - 24} L${px + 16},${py - 16} L${px},${py - 8} Z`} fill={LILAC} /><circle cx={px} cy={py + 6} r={10} fill="#fff" /></g>; })}
    </g>; })}
    <L x={520} y={880} s="PhD" size={32} c={LILAC} o={rp(t, b[0])} />
    {/* house vs data stack */}
    <g opacity={house}><path d={`M${hx},${hb} v${-hh * 0.62} l${hw / 2},${-hh * 0.38} l${hw / 2},${hh * 0.38} v${hh * 0.62} Z`} fill="none" stroke="#fff" strokeWidth={3} />
      <rect x={hx + hw / 2 - 22} y={hb - 70} width={44} height={70} fill="none" stroke="#fff" strokeWidth={2} />
      <line x1={hx - 40} x2={1800} y1={hb - hh} y2={hb - hh} stroke={W55} strokeDasharray="6 8" /></g>
    {Array.from({ length: 14 }, (_, k) => { const h = 40; const y = hb - (k + 1) * h; const on = c01((stackH - k * h) / h); if (on <= 0) return null;
      return <g key={k} opacity={on}><path d={`M1560,${y} l60,-16 l60,16 l-60,16 Z`} fill={TEAL} opacity={0.35} /><path d={`M1560,${y} v${h - 4} l60,16 v${-(h - 4)} Z M1680,${y} v${h - 4} l-60,16 v${-(h - 4)} Z`} fill={TEAL} opacity={0.18} stroke={TEAL} strokeWidth={1.2} /></g>; })}
    <L x={1620} y={850} s="data" size={30} c={TEAL} o={rp(t, b[1])} />
    {stackH > hh && <g opacity={house}><path d={`M1730,${hb - hh} V${hb - stackH} m-10,14 l10,-14 l10,14`} fill="none" stroke={TEAL} strokeWidth={3} /><L x={1750} y={hb - (hh + stackH) / 2} s=">" a="start" size={50} c={TEAL} /></g>}
  </Svg>;
};

// ── medal / course — Medallion as a sealed vault: outside money bounces off; a course tag is struck out
export const Vault: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 520, R = 260; const lock = rp(t, 0.3, 1.4, EIO); const bounce = rp(t, b[0] - 0.3, 0.1); const dec = rp(t, b[1] - 0.2, 0.9, EIO); const course = rp(t, b[2], 0.5); const strike = rp(t, b[2] + 0.5, 0.4);
  return <Svg>
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={R + 30 + k * 34} fill="none" stroke={C.peach} strokeOpacity={0.4 - k * 0.07} strokeWidth={1.5} pathLength={1} strokeDasharray={`${c01(dec * 4 - k + 1)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={4} />
    <circle cx={cx} cy={cy} r={R - 34} fill="none" stroke={W30} strokeWidth={2} />
    {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + lock * Math.PI * 0.5; const [x, y] = P(cx, cy, R - 17, a); const [x2, y2] = P(cx, cy, R + 4 - lock * 20, a); return <line key={k} x1={x} y1={y} x2={x2} y2={y2} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />; })}
    <g transform={`rotate(${lock * 270} ${cx} ${cy})`}>{[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI * 2; const [x, y] = P(cx, cy, 120, a); return <line key={k} x1={cx} y1={cy} x2={x} y2={y} stroke="#fff" strokeWidth={6} strokeLinecap="round" />; })}<circle cx={cx} cy={cy} r={34} fill="none" stroke="#fff" strokeWidth={5} /></g>
    {/* outside money bounces off */}
    {bounce > 0 && Array.from({ length: 10 }, (_, i) => { const side = i % 2 ? 1 : -1; const ph = ((t - b[0] + 0.3) * 0.8 + i * 0.1) % 1.2; const yy = cy - 220 + i * 46; const hit = cx + side * (R + 12);
      const x = ph < 0.6 ? lerp(cx + side * 900, hit, ph / 0.6) : lerp(hit, cx + side * 700, (ph - 0.6) / 0.6); return <circle key={i} cx={x} cy={yy + (ph > 0.6 ? (ph - 0.6) * 160 : 0)} r={10} fill={GOLD} opacity={ph > 0.6 ? 1 - (ph - 0.6) / 0.6 : 0.9} />; })}
    {/* course tag struck out */}
    <g opacity={course} transform={`translate(${cx},${cy + R + 70})`}><Tag x={0} y={0} s="$997 course" bg={GOLD} size={32} />{strike > 0 && <line x1={-130} x2={-130 + 260 * strike} y1={-2} y2={-2} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}</g>
  </Svg>;
};

// ── honest / rules / check — the real equity line (exact year-ends), then three icons: a rule, a fee, a bad year; a lens checks them
export const ThreeIcons: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const n = EQUITY_YE.length; const draw = rp(t, 0.1, 2.0, EIO); const up = rp(t, b[0] - 0.4, 0.8, EIO);
  const ex = (i: number) => lerp(360, 1560, i / (n - 1)), ey = (v: number) => lerp(lerp(700, 330, up), lerp(400, 150, up), (v - 1) / 0.9);
  const pts = EQUITY_YE.map((v, i) => [ex(i), ey(v)] as const); const vis = pts.slice(0, Math.max(2, Math.ceil(draw * n)));
  const ic = [rp(t, b[0], 0.5), rp(t, b[1], 0.5), rp(t, b[2], 0.5)]; const xs = [560, 960, 1360], iy = 640; const lens = rp(t, b[3] - 0.2, 1.4, EIO); const lx = lerp(400, 1520, lens);
  return <Svg>
    <g opacity={1 - up * 0.55}>
      <line x1={340} x2={1580} y1={ey(1)} y2={ey(1)} stroke={W30} strokeDasharray="4 8" />
      <path d={smoothPath(vis)} fill="none" stroke={POS} strokeWidth={5} />
      {vis.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={POS} />)}
    </g>
    {/* rule: a lattice of if → then lines */}
    <g opacity={ic[0]} transform={`translate(${xs[0]},${iy + (1 - ic[0]) * 30})`}>
      <circle r={130} fill="rgba(4,9,13,0.5)" stroke={W55} strokeWidth={2} />
      {[0, 1, 2, 3].map((k) => <g key={k}><circle cx={-60} cy={-54 + k * 36} r={8} fill={C.peach} /><line x1={-40} x2={c01(ic[0] * 4 - k) * 110 - 40} y1={-54 + k * 36} y2={-54 + k * 36} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>)}
    </g>
    {/* fee: a coin with a wedge cut out */}
    <g opacity={ic[1]} transform={`translate(${xs[1]},${iy + (1 - ic[1]) * 30})`}>
      <circle r={130} fill="rgba(4,9,13,0.5)" stroke={W55} strokeWidth={2} />
      <path d={`M0,0 L${Math.cos(-0.5) * 72},${Math.sin(-0.5) * 72} A72 72 0 1 1 ${Math.cos(-1.2) * 72},${Math.sin(-1.2) * 72} Z`} fill={GOLD} />
      <path d={`M0,0 L${Math.cos(-1.2) * 72},${Math.sin(-1.2) * 72} A72 72 0 0 1 ${Math.cos(-0.5) * 72},${Math.sin(-0.5) * 72} Z`} fill={NEG} transform={`translate(${Math.cos(-0.85) * 26 * ic[1]},${Math.sin(-0.85) * 26 * ic[1]})`} />
    </g>
    {/* bad year: bars with one down */}
    <g opacity={ic[2]} transform={`translate(${xs[2]},${iy + (1 - ic[2]) * 30})`}>
      <circle r={130} fill="rgba(4,9,13,0.5)" stroke={W55} strokeWidth={2} />
      <line x1={-80} x2={80} y1={10} y2={10} stroke={W55} strokeWidth={2} />
      {[[-60, 50], [-20, 70], [20, -46], [60, 34]].map(([x, h], k) => { const hh = h * c01(ic[2] * 4 - k); return <rect key={k} x={x - 14} y={hh > 0 ? 10 - hh : 10} width={28} height={Math.abs(hh)} rx={4} fill={h > 0 ? POS : NEG} />; })}
    </g>
    {/* the check: a lens sweeping across */}
    {lens > 0 && <g transform={`translate(${lx},${iy - 10})`} opacity={c01(lens * 5)}><circle r={70} fill="none" stroke="#fff" strokeWidth={5} /><line x1={50} y1={50} x2={110} y2={110} stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
    {xs.map((x, k) => <Check key={k} x={x + 92} y={iy - 92} k={rp(t, b[3] + 0.2 + k * 0.35, 0.4)} ok />)}
  </Svg>;
};
