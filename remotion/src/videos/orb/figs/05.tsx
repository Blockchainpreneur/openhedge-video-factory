// ORB · 05_replicate — Attack 1, can I reproduce it?
// minute raster (Nasdaq) → two windows 2016–Feb 2023 vs May 2018–Oct 2026 → month lattice (2 yrs missing / 3.5 yrs unseen) → 2,085-dot phyllotaxis
// → 24 % waffles that match cell for cell → Sharpe rays μ/σ 1.12 vs 1.17 + lens → TQQQ clipped at the end of their test → $25,000 → $193k (log)
// → two compounding curves (2 yrs head start) → after publication: slopes flatten → the handshake of two backtests → a heart in the spreadsheet.
import React from "react";
import { Svg, L, Hero, P, arc, poly, W30, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL, fmt } from "../../gpt2/hooks";
import { SRC } from "../data";
import { W, PE, LIN, LogoOr } from "./04";

const YX = (x0: number, x1: number, a = 2016, b = 2027) => (yr: number) => lerp(x0, x1, (yr - a) / (b - a));
const YearAxis: React.FC<{ X: (y: number) => number; y: number; a?: number; b?: number; o?: number }> = ({ X, y, a = 2016, b = 2026, o = 1 }) => <g opacity={o}>
  <line x1={X(a)} x2={X(b + 1)} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.5} />
  {Array.from({ length: b - a + 2 }, (_, k) => <g key={k}><line x1={X(a + k)} x2={X(a + k)} y1={y - 8} y2={y + 8} stroke={W(0.5)} />{k <= b - a && <L x={X(a + k + 0.5)} y={y + 40} s={`${a + k}`} size={24} o={0.7} />}</g>)}
</g>;

// 1 · data — a raster of one-minute bars: every row a day, every tick a minute; the Nasdaq mark above
const RAS = (() => { const q = rng(4); return Array.from({ length: 24 * 110 }, () => q()); })();
export const Minutes: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cols = 110, rows = 24, x0 = 280, y0 = 330, dx = 12.6, dy = 19; const scan = rp(t, 0.1, 2.6, LIN) * rows * cols;
  const zr = 7; const zoom = rp(t, b, 0.6, EIO);
  return <>
    <Svg>
      {RAS.map((v, k) => { if (k > scan) return null; const i = k % cols, j = Math.floor(k / cols); const h = 4 + v * 12; const fresh = c01(1 - (scan - k) / 300);
        return <line key={k} x1={x0 + i * dx} x2={x0 + i * dx} y1={y0 + j * dy + 8 - h / 2} y2={y0 + j * dy + 8 + h / 2} stroke={fresh > 0 ? C.peach : v > 0.52 ? POS : W(0.35)} strokeOpacity={fresh > 0 ? 1 : 0.7} strokeWidth={2.4} />; })}
      {scan < rows * cols && <rect x={x0 + (Math.floor(scan) % cols) * dx - 5} y={y0 + Math.floor(scan / cols) * dy - 2} width={10} height={20} fill="#fff" />}
      {/* one row lifts into a strip of 1-minute candles */}
      <g opacity={zoom}>
        <rect x={x0 - 10} y={y0 + zr * dy - 4} width={cols * dx + 10} height={dy} fill="none" stroke={C.peach} strokeWidth={2} />
        <Tag x={x0 + cols * dx + 90} y={y0 + zr * dy + 6} s="1 min" size={28} />
      </g>
      <L x={x0 - 20} y={y0 + 14} s="day 1" size={22} a="end" o={0.6} />
    </Svg>
    <LogoOr slug="nasdaq" name="Nasdaq" t={t} at={0.75} x={960} y={220} h={86} />
  </>;
};

// 2 · from … to — their window vs mine on one year axis
export const Windows: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = YX(220, 1700); const P0 = rp(t, 0.1, 0.9, EIO); const M = rp(t, b[0], Math.max(0.3, b[1] - b[0] + 0.4), EIO);
  const pa = [2016, 2023 + 1.5 / 12] as const, mi = [2018 + 4 / 12, 2026 + 10 / 12] as const;
  return <Svg>
    <YearAxis X={X} y={720} />
    <rect x={X(pa[0])} y={330} width={(X(pa[1]) - X(pa[0])) * P0} height={90} rx={45} fill={GOLD} fillOpacity={0.85} />
    <L x={X(pa[0])} y={300} s="2016" size={34} a="start" c={GOLD} o={P0} /><L x={X(pa[1])} y={300} s="Feb 2023" size={34} a="end" c={GOLD} o={P0} />
    <Tag x={X(pa[0]) + 110} y={375} s="paper" size={30} o={c01(P0 * 3 - 1)} />
    <rect x={X(mi[0])} y={500} width={(X(mi[1]) - X(mi[0])) * M} height={90} rx={45} fill={POS} fillOpacity={0.85} />
    <L x={X(mi[0])} y={640} s={SRC.dataStart} size={34} a="start" c={POS} o={rp(t, b[0], 0.4)} /><L x={X(mi[1])} y={640} s={SRC.dataEnd} size={34} a="end" c={POS} o={rp(t, b[1], 0.4)} />
    <Tag x={X(mi[0]) + 100} y={545} s="mine" size={30} o={rp(t, b[0] + 0.4)} />
    {[pa[1], mi[0]].map((yr, k) => <line key={k} x1={X(yr)} x2={X(yr)} y1={250} y2={720} stroke={W(0.25)} strokeDasharray="4 8" opacity={rp(t, b[1])} />)}
  </Svg>;
};

// 3 · missing / extra — the calendar lattice: 11 years × 12 months; their months outlined, mine filled
export const Months: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 360, y0 = 170, s = 58; const m = (y: number, mo: number) => (y - 2016) * 12 + mo; // mo 0-based
  const pa0 = 0, pa1 = m(2023, 1), mi0 = m(2018, 4), mi1 = m(2026, 9); const miss = rp(t, 0.15, 0.5); const ext = rp(t, b[0], 0.5);
  return <Svg>
    {Array.from({ length: 11 * 12 }, (_, k) => { const yy = Math.floor(k / 12), mo = k % 12; const x = x0 + mo * s, y = y0 + yy * s; const e = rp(t, 0.02 + k * 0.004, 0.3);
      const inP = k >= pa0 && k <= pa1, inM = k >= mi0 && k <= mi1; const isMiss = inP && !inM, isExt = inM && !inP;
      const fill = isMiss ? `rgba(255,155,143,${0.08 + 0.5 * miss * (0.75 + 0.25 * Math.sin(t * 6 + k * 0.3))})` : isExt ? `rgba(166,235,197,${lerp(0.25, 0.85, ext)})` : inM ? "rgba(166,235,197,0.25)" : "rgba(255,255,255,0.03)";
      return <rect key={k} x={x + 3} y={y + 3} width={s - 6} height={s - 6} rx={6} opacity={e} fill={fill} stroke={inP ? GOLD : isExt ? POS : W(0.15)} strokeWidth={inP ? 2.2 : isExt ? 2.5 * ext + 0.5 : 1} />; })}
    {Array.from({ length: 11 }, (_, k) => <L key={k} x={x0 - 18} y={y0 + k * s + 38} s={`${2016 + k}`} size={24} a="end" o={0.7} />)}
    {/* brackets */}
    <g opacity={miss}><path d={`M${x0 + 12 * s + 30},${y0} V${y0 + 2 * s + 5 * s / 12}`} stroke={NEG} strokeWidth={4} />
      <Hero x={x0 + 12 * s + 70} y={y0 + 110} s={`${SRC.missingYears} yrs`} size={90} c={NEG} /><Tag x={x0 + 12 * s + 175} y={y0 + 170} s="missing" size={28} bg={NEG} /></g>
    <g opacity={ext}><path d={`M${x0 + 12 * s + 30},${y0 + 7 * s + s * 0.2} V${y0 + 11 * s}`} stroke={POS} strokeWidth={4} />
      <Hero x={x0 + 12 * s + 70} y={y0 + 9 * s + 30} s={`${SRC.extraYears} yrs`} size={90} c={POS} /><Tag x={x0 + 12 * s + 190} y={y0 + 9 * s + 90} s="never seen" size={28} bg={POS} /></g>
    <g opacity={rp(t, 0.3)}><rect x={x0 - 250} y={y0 + 4 * s} width={26} height={26} rx={5} fill="none" stroke={GOLD} strokeWidth={2.2} /><L x={x0 - 214} y={y0 + 4 * s + 21} s="paper" size={24} a="start" />
      <rect x={x0 - 250} y={y0 + 5 * s} width={26} height={26} rx={5} fill="rgba(166,235,197,0.5)" /><L x={x0 - 214} y={y0 + 5 * s + 21} s="mine" size={24} a="start" /></g>
  </Svg>;
};

// 4 · trades — 2,085 trades on a golden-angle spiral; wins are mint
export const Trades: React.FC<{ t: number }> = ({ t }) => {
  const N = SRC.trades, cx = 720, cy = 500, k = 390 / Math.sqrt(N); const n = rp(t, 0.05, 1.6, EIO) * N; const q = rng(8); const ga = Math.PI * (3 - Math.sqrt(5));
  const win = Array.from({ length: N }, () => q() < SRC.myWin / 100);
  return <Svg>
    {Array.from({ length: Math.floor(n) }, (_, i) => { const r = k * Math.sqrt(i + 0.5), a = i * ga + t * 0.08; const fresh = n < N - 1 ? c01(1 - (n - i) / 160) : 0;
      return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={4.2 + fresh * 3} fill={fresh > 0 ? "#fff" : win[i] ? POS : W(0.28)} />; })}
    <Hero x={1220} y={540} s={fmt(Math.round(n))} size={170} />
    <L x={1226} y={610} s="trades" size={40} a="start" o={rp(t, 0.6)} />
  </Svg>;
};

// 5 · win — two 10×10 waffles light 24 cells each; on "mine" every lit cell links to its twin
export const Waffles: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const s = 44, xs = [250, 1230], y0 = 190; const A = rp(t, 0.3, 0.9, LIN) * 24, B = rp(t, b[0], 0.9, LIN) * 24; const link = rp(t, b[0] + 0.5, 0.6, EIO);
  const cell = (k: number) => [k % 10, Math.floor(k / 10)] as const; const lit = (k: number) => { const [i, j] = cell(k); return i * 10 + (9 - j); }; // fill bottom-up by column
  return <Svg>
    {xs.map((x0, w) => <g key={w}>{Array.from({ length: 100 }, (_, k) => { const [i, j] = cell(k); const idx = lit(k); const on = (w ? B : A) - idx; const col = w ? POS : GOLD;
      return <rect key={k} x={x0 + i * s + 3} y={y0 + j * s + 3} width={s - 6} height={s - 6} rx={5} fill={on > 0 ? col : "rgba(255,255,255,0.04)"} fillOpacity={on > 0 ? lerp(0.3, 0.9, c01(on)) : 1} stroke={on > 0 ? col : W(0.2)} strokeWidth={1.4} opacity={w ? rp(t, b[0] - 0.3, 0.4) : rp(t, 0.05)} />; })}</g>)}
    {Array.from({ length: 24 }, (_, idx) => { const i = Math.floor(idx / 10), j = 9 - (idx % 10); const y = y0 + j * s + s / 2; const x1 = xs[0] + i * s + s / 2, x2 = xs[1] + i * s + s / 2; const bend = 120 + i * 30;
      return <path key={idx} d={`M${x1},${y} C${x1 + 300},${y - bend} ${x2 - 300},${y - bend} ${x2},${y}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.6} {...{ pathLength: 1, strokeDasharray: `${link} 2` }} />; })}
    <Hero x={xs[0] + 220} y={y0 + 10 * s + 150} s={`${SRC.paperWin}%`} size={130} a="middle" c={GOLD} o={rp(t, 0.8)} />
    <Hero x={xs[1] + 220} y={y0 + 10 * s + 150} s={`${SRC.myWin}%`} size={130} a="middle" c={POS} o={rp(t, b[0] + 0.5)} />
    <Tag x={xs[0] + 220} y={y0 - 40} s="paper" size={30} o={rp(t, 0.2)} /><Tag x={xs[1] + 220} y={y0 - 40} s="mine" size={30} bg={POS} o={rp(t, b[0])} />
    <text x={960} y={y0 + 10 * s + 110} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={110} fontWeight={300} opacity={link}>=</text>
  </Svg>;
};

// 6 · sharpe — SR = μ/σ is a slope: two rays from the origin, 1.12 and 1.17, nearly one line; a lens shows the sliver between them
const CLOUD = (() => { const q = rng(14); return Array.from({ length: 140 }, () => ({ u: q(), v: (q() + q() + q() - 1.5) })); })();
export const SharpeRays: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ox = 300, oy = 820, Lr = 780; const r1 = rp(t, b[0], 0.8, EIO), r2 = rp(t, b[1], 0.8, EIO); const a1 = Math.atan(SRC.paperSharpe), a2 = Math.atan(SRC.mySharpe);
  const end = (a: number, e: number) => [ox + Math.cos(a) * Lr * e, oy - Math.sin(a) * Lr * e] as const; const lens = rp(t, b[1] + 0.9, 0.6);
  const lx = 1460, ly = 360, lr = 170; const fx = ox + Math.cos(a1) * 560, fy = oy - Math.sin(a1) * 560;
  return <Svg>
    <line x1={ox} x2={1250} y1={oy} y2={oy} stroke={W(0.6)} strokeWidth={2} /><line x1={ox} x2={ox} y1={oy} y2={140} stroke={W(0.6)} strokeWidth={2} />
    <L x={1260} y={oy + 10} s="σ" size={44} a="start" c="#fff" /><L x={ox} y={120} s="μ" size={44} c="#fff" />
    {CLOUD.map((p, k) => { const e = rp(t, 0.05 + k * 0.006, 0.3); const d = p.u * Lr * 0.95; const x = ox + Math.cos(a1) * d + Math.sin(a1) * p.v * 50, y = oy - Math.sin(a1) * d + Math.cos(a1) * p.v * 50; return <circle key={k} cx={x} cy={y} r={3.5} fill={W(0.5)} opacity={e} />; })}
    <line x1={ox} y1={oy} x2={end(a1, r1)[0]} y2={end(a1, r1)[1]} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <line x1={ox} y1={oy} x2={end(a2, r2)[0]} y2={end(a2, r2)[1]} stroke={POS} strokeWidth={5} strokeLinecap="round" />
    <path d={arc(ox, oy, 120, 0, -a1 * r1)} fill="none" stroke={GOLD} strokeWidth={3} />
    <L x={end(a1, 1)[0] + 30} y={end(a1, 1)[1] + 40} s={SRC.paperSharpe.toFixed(2)} size={56} a="start" c={GOLD} o={r1} />
    <L x={end(a2, 1)[0] - 30} y={end(a2, 1)[1] - 10} s={SRC.mySharpe.toFixed(2)} size={56} a="end" c={POS} o={r2} />
    <Hero x={980} y={720} s="SR = μ / σ" size={64} c={C.peach} o={rp(t, 0.3)} />
    {/* lens */}
    <g opacity={lens}>
      <circle cx={fx} cy={fy} r={30} fill="none" stroke={C.peach} strokeWidth={2.5} />
      <line x1={fx + 26} y1={fy - 16} x2={lx - lr + 10} y2={ly + 60} stroke={PE(0.4)} />
      <clipPath id="orb05lens"><circle cx={lx} cy={ly} r={lr} /></clipPath>
      <circle cx={lx} cy={ly} r={lr} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
      <g clipPath="url(#orb05lens)">
        <line x1={lx - lr * 1.2} y1={ly + lr * 1.2 * Math.tan(a1 - 0.6)} x2={lx + lr * 1.2} y2={ly - lr * 1.2 * Math.tan(a1 - 0.6)} stroke={GOLD} strokeWidth={6} />
        <line x1={lx - lr * 1.2} y1={ly + lr * 1.2 * Math.tan(a2 - 0.6) + 26} x2={lx + lr * 1.2} y2={ly - lr * 1.2 * Math.tan(a2 - 0.6) - 26} stroke={POS} strokeWidth={6} />
      </g>
    </g>
  </Svg>;
};

// 7 · TQQQ — my window, cut at the end of their test (Feb 2023)
export const TqqqCut: React.FC<{ t: number }> = ({ t }) => {
  const X = YX(220, 1700); const mi = [2018 + 4 / 12, 2026 + 10 / 12], cut = 2023 + 1.5 / 12; const e = rp(t, 0.05, 0.6); const c = rp(t, 0.8, 0.7, EIO); const fade = rp(t, 1.4, 0.6);
  return <>
    <Svg>
      <YearAxis X={X} y={720} />
      <rect x={X(mi[0])} y={480} width={(X(cut) - X(mi[0])) * e} height={110} rx={20} fill={TEAL} fillOpacity={0.85} />
      <rect x={X(cut) + 10 * c} y={480 + 60 * fade} width={(X(mi[1]) - X(cut))} height={110} rx={20} fill={POS} fillOpacity={lerp(0.6, 0.12, fade)} opacity={e} />
      <line x1={X(cut)} x2={X(cut)} y1={lerp(420, 400, c)} y2={lerp(420, 660, c)} stroke="#fff" strokeWidth={5} strokeDasharray="12 8" opacity={c} />
      {/* scissors */}
      <g opacity={c} transform={`translate(${X(cut)},${lerp(330, 380, c)})`}><circle cx={-22} cy={-30} r={16} fill="none" stroke="#fff" strokeWidth={4} /><circle cx={22} cy={-30} r={16} fill="none" stroke="#fff" strokeWidth={4} />
        <line x1={-12} y1={-18} x2={14 * (1 - c) + 6} y2={40} stroke="#fff" strokeWidth={5} /><line x1={12} y1={-18} x2={-14 * (1 - c) - 6} y2={40} stroke="#fff" strokeWidth={5} /></g>
      <L x={X(cut)} y={300} s="Feb 2023" size={34} c="#fff" o={c} />
      <L x={X(mi[0])} y={640} s={SRC.dataStart} size={30} a="start" c={TEAL} o={e} />
      <Tag x={(X(mi[0]) + X(cut)) / 2} y={535} s="TQQQ" size={40} o={rp(t, 0.4)} />
    </Svg>
    <LogoOr slug="proshares" name="ProShares" t={t} at={0.5} x={960} y={190} h={70} />
  </>;
};

// 8 · $25,000 → $193k on a log axis (illustrative path, exact endpoints)
const G193 = (() => { const q = rng(21); const n = 160; let w = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.9 + (q() - 0.5) * 0.16; return Math.log(25000) + (Math.log(SRC.myTQQQtoFeb23) - Math.log(25000)) * u + w * Math.sin(Math.PI * u) + 0.25 * Math.sin(u * 7) * Math.sin(Math.PI * u); }); })();
const logY = (y0: number, y1: number, a = 20000, b = 500000) => (v: number) => lerp(y0, y1, (Math.log(v) - Math.log(a)) / (Math.log(b) - Math.log(a)));
export const Grow193: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1300, Y = logY(800, 180); const run = rp(t, 0.2, 2.2, EIO); const k = Math.max(2, Math.floor(run * 160) + 1);
  const pts = G193.slice(0, k).map((v, i) => [lerp(x0, x1, i / 160), lerp(800, 180, (v - Math.log(20000)) / (Math.log(500000) - Math.log(20000)))] as const);
  const cur = Math.exp(G193[k - 1]); const [ex, ey] = pts[pts.length - 1]; const done = run > 0.99;
  return <Svg>
    {[25000, 50000, 100000, 200000, 400000].map((v) => <g key={v}><line x1={x0} x2={x1 + 60} y1={Y(v)} y2={Y(v)} stroke={W(0.12)} /><L x={x0 - 16} y={Y(v) + 9} s={`$${v / 1000}k`} size={24} a="end" o={0.6} /></g>)}
    <path d={`${smoothPath(pts)} L${ex},800 L${x0},800 Z`} fill="rgba(127,209,217,0.08)" />
    <path d={smoothPath(pts)} fill="none" stroke={TEAL} strokeWidth={5} />
    <circle cx={x0} cy={Y(25000)} r={10} fill="#fff" /><L x={x0 + 20} y={Y(25000) + 50} s={`$${fmt(SRC.start)}`} size={34} a="start" c="#fff" />
    <circle cx={ex} cy={ey} r={12} fill={TEAL} /><circle cx={ex} cy={ey} r={12 + 30 * ((t * 1.4) % 1)} fill="none" stroke={TEAL} opacity={1 - ((t * 1.4) % 1)} />
    <Hero x={1350} y={done ? ey + 40 : 300} s={done ? "$193k" : `$${fmt(Math.round(cur / 1000))}k`} size={done ? 130 : 90} c={done ? TEAL : W(0.7)} a="start" o={rp(t, 0.3)} />
    <L x={x0} y={850} s={SRC.dataStart} size={26} a="start" o={0.7} /><L x={x1} y={850} s="Feb 2023" size={26} a="end" o={0.7} />
    <Tag x={x0 + 120} y={140} s="TQQQ" size={30} />
  </Svg>;
};

// 9 · less — two compounding curves on one log axis: theirs starts in 2016, mine in May 2018; the head start is the gap
const curve = (seed: number, a: number, b: number, v0: number, v1: number, n = 140) => { const q = rng(seed); let w = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.9 + (q() - 0.5) * 0.12; return [lerp(a, b, u), Math.log(v0) + (Math.log(v1) - Math.log(v0)) * u + w * Math.sin(Math.PI * u)] as const; }); };
const PAPER = curve(33, 2016, 2023 + 1.5 / 12, 25000, 25000 * (1 + SRC.paperTQQQPct / 100)), MINE = curve(21, 2018 + 4 / 12, 2023 + 1.5 / 12, 25000, SRC.myTQQQtoFeb23);
export const HeadStart: React.FC<{ t: number }> = ({ t }) => {
  const X = YX(300, 1500, 2016, 2023.3); const Y = (lv: number) => lerp(800, 160, (lv - Math.log(20000)) / (Math.log(500000) - Math.log(20000)));
  const r1 = rp(t, 0.05, 1.4, EIO), r2 = rp(t, 0.5, 1.4, EIO); const P1 = PAPER.slice(0, Math.max(2, Math.floor(r1 * 140) + 1)).map(([x, v]) => [X(x), Y(v)] as const), P2 = MINE.slice(0, Math.max(2, Math.floor(r2 * 140) + 1)).map(([x, v]) => [X(x), Y(v)] as const);
  const gap = rp(t, 1.5, 0.6); const xe = X(2023 + 1.5 / 12);
  return <Svg>
    {[2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023].map((y) => <L key={y} x={X(y)} y={850} s={`${y}`} size={24} o={0.6} />)}
    <line x1={X(2016)} x2={X(2023.3)} y1={815} y2={815} stroke={W(0.4)} />
    <rect x={X(2016)} y={170} width={X(2018 + 4 / 12) - X(2016)} height={630} fill="rgba(255,155,143,0.07)" opacity={gap} />
    <path d={`M${X(2016)},${880} h${X(2018 + 4 / 12) - X(2016)}`} stroke={NEG} strokeWidth={4} opacity={gap} />
    <Tag x={(X(2016) + X(2018 + 4 / 12)) / 2} y={240} s={`${SRC.missingYears} yrs compounding`} size={28} bg={NEG} o={gap} />
    <path d={smoothPath(P1)} fill="none" stroke={GOLD} strokeWidth={5} />
    <path d={smoothPath(P2)} fill="none" stroke={TEAL} strokeWidth={5} />
    <g opacity={rp(t, 1.6)}>
      <line x1={xe} x2={xe} y1={P1[P1.length - 1][1]} y2={P2[P2.length - 1][1]} stroke="#fff" strokeWidth={3} strokeDasharray="6 6" />
      <L x={xe + 30} y={P1[P1.length - 1][1] + 14} s={`+${fmt(SRC.paperTQQQPct)}%`} size={46} a="start" c={GOLD} />
      <L x={xe + 30} y={P2[P2.length - 1][1] + 14} s="$193k" size={46} a="start" c={TEAL} />
      <Tag x={xe + 110} y={P1[P1.length - 1][1] - 50} s="paper" size={24} bg={GOLD} /><Tag x={xe + 100} y={P2[P2.length - 1][1] + 66} s="mine" size={24} bg={TEAL} />
    </g>
  </Svg>;
};

// 10 · after — QQQ after the paper: the curve keeps rising, its slope flattens (two tangents, two angles) + avg R before
const QQQP = (() => { const q = rng(57); let w = 0; let v = 0; return Array.from({ length: 201 }, (_, i) => { const u = i / 200; const pub = (2023.27 - 2018.33) / (2026.83 - 2018.33); const sl = u < pub ? 1 : 0.42; w = w * 0.92 + (q() - 0.5) * 0.05; v += sl * 0.0085; return v + w; }); })();
export const AfterPaper: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 240, x1 = 1260; const pub = (2023.27 - 2018.33) / (2026.83 - 2018.33); const X = (u: number) => lerp(x0, x1, u); const top = QQQP[200]; const Y = (v: number) => lerp(780, 220, v / top);
  const run = rp(t, 0.05, 1.6, LIN); const k = Math.max(2, Math.floor(run * 200) + 1); const pts = QQQP.slice(0, k).map((v, i) => [X(i / 200), Y(v)] as const);
  const pl = rp(t, 0.9, 0.5); const tg = rp(t, 1.8, 0.7); const less = rp(t, b[0], 0.5); const s1 = (QQQP[Math.round(pub * 200)] - QQQP[0]) / pub, s2 = (top - QQQP[Math.round(pub * 200)]) / (1 - pub);
  const ang = (s: number) => Math.atan2((s * 560) / top, x1 - x0); const px = X(pub), py = Y(QQQP[Math.round(pub * 200)]);
  return <Svg>
    <line x1={x0} x2={x1} y1={800} y2={800} stroke={W(0.4)} />
    <L x={x0} y={845} s="2018" size={24} o={0.6} /><L x={x1} y={845} s="2026" size={24} o={0.6} />
    <rect x={px} y={200} width={x1 - px} height={600} fill="rgba(255,255,255,0.035)" opacity={pl} />
    <line x1={px} x2={px} y1={180} y2={800} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" opacity={pl} /><Tag x={px} y={160} s="paper published" size={26} o={pl} />
    <path d={poly(pts)} fill="none" stroke={POS} strokeWidth={4.5} />
    <g opacity={tg}>
      <line x1={X(0)} y1={Y(QQQP[0])} x2={X(0) + (px - X(0)) * 1.15} y2={Y(QQQP[0]) - Math.tan(ang(s1)) * (px - X(0)) * 1.15} stroke={GOLD} strokeWidth={3} strokeDasharray="8 6" />
      <line x1={px} y1={py} x2={x1 + 40} y2={py - Math.tan(ang(s2)) * (x1 + 40 - px)} stroke={TEAL} strokeWidth={3} strokeDasharray="8 6" />
      <path d={arc(X(0), Y(QQQP[0]), 150, 0, -ang(s1))} fill="none" stroke={GOLD} strokeWidth={4} /><path d={arc(px, py, 150, 0, -ang(s2))} fill="none" stroke={TEAL} strokeWidth={4 + 4 * less} />
      <line x1={px} x2={px + 170} y1={py} y2={py} stroke={W(0.4)} /><line x1={X(0)} x2={X(0) + 170} y1={Y(QQQP[0])} y2={Y(QQQP[0])} stroke={W(0.4)} />
      <L x={X(0) + 180} y={Y(QQQP[0]) - 40} s="θ₁" size={38} a="start" c={GOLD} /><L x={px + 190} y={py + 44} s="θ₂" size={38} a="start" c={TEAL} />
    </g>
    <Hero x={1360} y={420} s="θ₂ < θ₁" size={90} c="#fff" o={less} />
    {/* average R per trade before / after */}
    <g opacity={rp(t, 1.2)}>
      <rect x={1360} y={560} width={420} height={44} rx={22} fill={W(0.08)} /><rect x={1360} y={560} width={420 * rp(t, 1.3, 0.7)} height={44} rx={22} fill={GOLD} />
      <L x={1360} y={545} s={`before · +${SRC.beforePaperR.toFixed(2)}R`} size={28} a="start" c="#fff" />
      <rect x={1360} y={680} width={420} height={44} rx={22} fill={W(0.08)} /><rect x={1360} y={680} width={420 * 0.6 * rp(t, 1.6, 0.7)} height={44} rx={22} fill={TEAL} />
      <L x={1360} y={665} s="after" size={28} a="start" c="#fff" />
    </g>
    <Tag x={x0 + 70} y={200} s="QQQ" size={30} />
  </Svg>;
};

// 11 · stranger — two backtests drawn from opposite ends meet in the middle and overlap like a handshake; the residual hugs zero
const HS = curve(61, 0, 1, 1, 7.7, 180).map(([, v]) => v);
const HS2 = (() => { const q = rng(62); return HS.map((v) => v + (q() - 0.5) * 0.05); })();
export const Handshake: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 240, x1 = 1680; const X = (i: number) => lerp(x0, x1, i / 180); const Y = (v: number) => lerp(640, 180, v / HS[180]);
  const run = rp(t, 0.1, 1.5, EIO); const kA = Math.max(2, Math.floor(run * 90) + 1); const kB = Math.max(2, Math.floor(run * 90) + 1);
  const A = HS.slice(0, kA).map((v, i) => [X(i), Y(v)] as const); const B = HS2.slice(181 - kB).map((v, i) => [X(181 - kB + i), Y(v)] as const);
  const met = run > 0.99; const ov = rp(t, 1.7, 1.0); const res = rp(t, 2.0, 1.0, LIN);
  return <Svg>
    <path d={poly(A)} fill="none" stroke={GOLD} strokeWidth={5} />
    <path d={poly(B)} fill="none" stroke={POS} strokeWidth={5} />
    {met && <g opacity={ov}><path d={poly(HS.map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={GOLD} strokeWidth={5} /><path d={poly(HS2.map((v, i) => [X(i), Y(v)] as const))} fill="none" stroke={POS} strokeWidth={3} /></g>}
    {met && (() => { const mx = X(90), my = Y(HS[90]); const u = ((t - 1.6) * 1.2) % 1; return <g><circle cx={mx} cy={my} r={16} fill="#fff" /><circle cx={mx} cy={my} r={16 + 90 * u} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - u} /></g>; })()}
    <Tag x={x0 + 80} y={Y(HS[0]) + 60} s="paper" size={28} bg={GOLD} o={rp(t, 0.2)} /><Tag x={x1 - 70} y={Y(HS2[180]) - 50} s="mine" size={28} bg={POS} o={rp(t, 0.2)} />
    {/* residual strip */}
    <g opacity={rp(t, 1.9)}>
      <line x1={x0} x2={x1} y1={790} y2={790} stroke={W(0.4)} /><L x={x0 - 20} y={800} s="Δ" size={36} a="end" c="#fff" />
      <path d={poly(HS.slice(0, Math.max(2, Math.floor(res * 180) + 1)).map((v, i) => [X(i), 790 - (HS2[i] - v) * 600] as const))} fill="none" stroke={C.peach} strokeWidth={3} />
      <L x={x1} y={760} s="≈ 0" size={40} a="end" c={C.peach} o={rp(t, 2.6)} />
    </g>
  </Svg>;
};

const HEART = Array.from({ length: 120 }, (_, k) => { const u = (k / 120) * Math.PI * 2; return [16 * Math.sin(u) ** 3, 13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)] as const; });
// 12 · the most meaningful relationship — a heart lit cell by cell in a spreadsheet
export const SheetHeart: React.FC<{ t: number }> = ({ t }) => {
  const cols = 20, rows = 14, cw = 70, ch = 44, x0 = 260, y0 = 170; const e = rp(t, 0.05, 0.5); const fill = rp(t, 0.4, 1.6, LIN); const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 7)) * rp(t, 2.0, 0.3);
  const inHeart = (i: number, j: number) => { const x = ((i + 0.5) / cols - 0.5) * 36, y = 13.5 - ((j + 0.5) / rows) * 31; let inside = false;
    for (let k = 0, m = HEART.length - 1; k < HEART.length; m = k++) { const [xi, yi] = HEART[k], [xj, yj] = HEART[m]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; } return inside; };
  const cells: { i: number; j: number; d: number }[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (inHeart(i, j)) cells.push({ i, j, d: Math.hypot(i - 9.5, j - 6) });
  const maxD = Math.max(...cells.map((c) => c.d));
  return <Svg>
    <g opacity={e}>
      {Array.from({ length: cols + 1 }, (_, i) => <line key={`v${i}`} x1={x0 + i * cw} x2={x0 + i * cw} y1={y0} y2={y0 + rows * ch} stroke={W(0.18)} />)}
      {Array.from({ length: rows + 1 }, (_, j) => <line key={`h${j}`} x1={x0} x2={x0 + cols * cw} y1={y0 + j * ch} y2={y0 + j * ch} stroke={W(0.18)} />)}
      {Array.from({ length: cols }, (_, i) => <L key={`c${i}`} x={x0 + i * cw + cw / 2} y={y0 - 16} s={String.fromCharCode(65 + i)} size={22} o={0.5} />)}
      {Array.from({ length: rows }, (_, j) => <L key={`r${j}`} x={x0 - 18} y={y0 + j * ch + 30} s={`${j + 1}`} size={22} a="end" o={0.5} />)}
    </g>
    <g transform={`translate(${x0 + cols * cw / 2},${y0 + rows * ch * 0.45}) scale(${beat}) translate(${-(x0 + cols * cw / 2)},${-(y0 + rows * ch * 0.45)})`}>
      {cells.map(({ i, j, d }) => { const on = c01((fill * (maxD + 2) - d) / 1.5); return <rect key={`${i}-${j}`} x={x0 + i * cw + 3} y={y0 + j * ch + 3} width={cw - 6} height={ch - 6} rx={4} fill={NEG} fillOpacity={0.25 + 0.55 * on} stroke={NEG} strokeWidth={1.5} opacity={on} />; })}
    </g>
    {/* selection cursor sweeping */}
    {(() => { const k = Math.min(cells.length - 1, Math.floor(fill * cells.length)); const c = cells.slice().sort((a, b) => a.d - b.d)[k]; return fill < 1 && c ? <rect x={x0 + c.i * cw} y={y0 + c.j * ch} width={cw} height={ch} fill="none" stroke="#fff" strokeWidth={3} /> : null; })()}
  </Svg>;
};
void P; void W30; void PE; void Hero;
