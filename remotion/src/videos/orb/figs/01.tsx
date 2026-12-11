// ORB · 01_cold — the 30-second hook. $25,000 → $6.6M on a log axis, the first-5-minute candle clock, two 2¢ coins crash it −96 %,
// one plain line survives and glows, the offer (rules · coin-flip test · two-cent check · plug and play).
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, fmt, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL, GOLD } from "../../gpt2/hooks";
import { Glow, BACK, Coin } from "../../carry2/figs/01";
import { Offer } from "../story";
import { SRC, DAY, FLIPS, LADDER_PATHS } from "../data";

export { Glow, BACK, Coin };
export const noise = (t: number, k = 1) => Math.sin(t * 61.7 * k) * Math.sin(t * 23.1 + k);
export const usd = (v: number) => `$${fmt(Math.round(v))}`;

// ── shared log-equity frame (2018 → 2026). lo/hi = decades (10^lo … 10^hi).
export const LX0 = 250, LX1 = 1660;
export const mkLY = (lo: number, hi: number, yTop = 200, yBot = 830) => (v: number) => yBot - ((Math.log10(Math.max(1, v)) - lo) / (hi - lo)) * (yBot - yTop);
const DEC: Record<number, string> = { 3: "$1K", 4: "$10K", 5: "$100K", 6: "$1M", 7: "$10M" };
export const LogAx: React.FC<{ o: number; lo?: number; hi?: number; years?: boolean; yTop?: number; yBot?: number }> = ({ o, lo = 4, hi = 7, years = true, yTop = 200, yBot = 830 }) => {
  const LY = mkLY(lo, hi, yTop, yBot); const ds = Array.from({ length: hi - lo + 1 }, (_, k) => lo + k);
  return <g opacity={o}>
    {ds.map((d) => <g key={d}><line x1={LX0} x2={LX1} y1={LY(10 ** d)} y2={LY(10 ** d)} stroke={d === lo ? W55 : W15} strokeWidth={d === lo ? 2 : 1} strokeDasharray={d === lo ? undefined : "4 10"} />
      {d < hi && [2, 3, 4, 5, 6, 7, 8, 9].map((m) => <line key={m} x1={LX0 - 10} x2={LX0} y1={LY(m * 10 ** d)} y2={LY(m * 10 ** d)} stroke={W30} />)}
      <L x={LX0 - 22} y={LY(10 ** d) + 9} s={DEC[d]} a="end" size={26} /></g>)}
    {years && <><L x={LX0} y={yBot + 46} s="2018" size={26} /><L x={LX1} y={yBot + 46} s="2026" size={26} /></>}
  </g>;
};
export const pathPts = (vals: number[], LY: (v: number) => number, upto = 1) => { const n = vals.length - 1; const k = Math.max(1, Math.floor(c01(upto) * n));
  return vals.slice(0, k + 1).map((v, i) => [lerp(LX0, LX1, i / n), LY(v)] as const); };
const P0 = LADDER_PATHS[0].path, P2c = LADDER_PATHS[4].path;
/** ILLUSTRATIVE survivor shape (QQQ, ends at its exact value). */
export const SURV = (() => { const r = rng(104); const n = 200; let w = 0; const o: number[] = []; for (let i = 0; i <= n; i++) { const u = i / n; w = w * 0.9 + (r() - 0.5) * 0.09;
  o.push(Math.exp(Math.log(25000) + (Math.log(SRC.surv) - Math.log(25000)) * Math.pow(u, 1.25) + w * Math.sin(Math.PI * u))); } o[n] = SRC.surv; return o; })();

const Rings: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;
const Rays: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number }> = ({ x, y, t, at, c = C.peach, n = 16 }) => { const e = c01((t - at) / 0.6); if (e <= 0 || e >= 1) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; const [x0, y0] = P(x, y, 40 + 120 * e, a), [x1, y1] = P(x, y, 70 + 220 * e, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={1 - e} />; })}</g>; };

// ── 1 · "Twenty-five thousand dollars": the coin slams in, 25 segments light around it as the counter spins to $25,000.
export const Start25k: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 400; const big = rp(t, 0, 0.45, BACK); const v = SRC.start * rp(t, 0.05, 0.95, EIO); const lit = Math.round(25 * v / SRC.start);
  const LY = mkLY(4, 7, 180, 820);
  return <Svg>
    <defs><Glow id="s25-g" s={8} /></defs>
    <g transform={`translate(${cx},${cy}) scale(${0.5 + 0.5 * big}) translate(${-cx},${-cy})`}>
      {Array.from({ length: 25 }, (_, k) => { const a0 = -Math.PI / 2 + (k / 25) * Math.PI * 2 + 0.03, a1 = a0 + (Math.PI * 2) / 25 - 0.06; const [x0, y0] = P(cx, cy, 250, a0), [x1, y1] = P(cx, cy, 250, a1);
        return <path key={k} d={`M${x0},${y0} A250 250 0 0 1 ${x1},${y1}`} fill="none" stroke={k < lit ? C.peach : W15} strokeWidth={k < lit ? 16 : 8} strokeLinecap="butt" />; })}
      <circle cx={cx} cy={cy} r={300} fill="none" stroke={W15} strokeDasharray="2 9" transform={`rotate(${t * 20} ${cx} ${cy})`} />
      <Coin x={cx} y={cy} r={180} t={t} s="$" size={170} glow={0.3 + 0.5 * rp(t, b, 0.3)} />
    </g>
    <Rings x={cx} y={cy} t={t} at={b} R={420} />
    <Hero x={cx} y={830} s={usd(v)} size={150} a="middle" />
    <g opacity={rp(t, 0.3)}>
      <line x1={250} x2={250} y1={LY(1e7)} y2={LY(1e4)} stroke={W30} strokeWidth={2} />
      {[4, 5, 6, 7].map((d) => <g key={d}><line x1={236} x2={264} y1={LY(10 ** d)} y2={LY(10 ** d)} stroke={W55} strokeWidth={2} /><L x={220} y={LY(10 ** d) + 9} s={DEC[d]} a="end" size={26} /></g>)}
      <circle cx={250} cy={LY(Math.max(1e4, v))} r={11} fill={C.peach} filter="url(#s25-g)" />
    </g>
  </Svg>;
};

// ── 2 · "Six point six million": the log curve rockets 25k → 6,592,088; decades flash as the tip crosses them; explosion on "million".
export const Rocket: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const LY = mkLY(4, 7); const dr = rp(t, 0.02, 0.95, EIO); const pts = pathPts(P0, LY, dr); const tip = pts[pts.length - 1]; const val = P0[Math.floor(dr * (P0.length - 1))];
  const area = `${poly(pts)} L${tip[0]},${LY(1e4)} L${LX0},${LY(1e4)} Z`;
  return <Svg>
    <defs><Glow id="rk-g" s={9} /><linearGradient id="rk-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={POS} stopOpacity={0.35} /><stop offset="1" stopColor={POS} stopOpacity={0} /></linearGradient></defs>
    <LogAx o={rp(t, 0, 0.3)} />
    {[5, 6].map((d) => { const cross = P0.findIndex((v) => v >= 10 ** d) / (P0.length - 1); const tc = 0.02 + 0.95 * cross; const e = c01((t - tc) / 0.5);
      return e > 0 && e < 1 ? <line key={d} x1={LX0} x2={LX1} y1={LY(10 ** d)} y2={LY(10 ** d)} stroke={C.peach} strokeWidth={4} opacity={1 - e} /> : null; })}
    <path d={area} fill="url(#rk-a)" />
    <path d={poly(pts)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" filter="url(#rk-g)" />
    <circle cx={tip[0]} cy={tip[1]} r={12} fill="#fff" filter="url(#rk-g)" />
    <circle cx={LX0} cy={LY(25000)} r={9} fill={C.peach} /><L x={LX0 + 18} y={LY(25000) - 18} s="$25,000" a="start" size={30} c={C.peach} />
    <Rings x={tip[0]} y={tip[1]} t={t} at={b} c={POS} R={300} /><Rays x={tip[0]} y={tip[1]} t={t} at={b} c={POS} />
    <Hero x={LX0 + 40} y={300} s={usd(dr >= 1 ? SRC.tight0 : val)} size={130} a="start" c="#fff" />
  </Svg>;
};

// ── 3 · "One trade a day": one candle slams in; on "day" it multiplies into a lattice of 2,085 trading days.
export const OneTrade: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const s = rp(t, 0, 0.4, BACK); const lat = rp(t, b, 0.55, EIO); const cols = 139, rows = 15; const n = Math.floor(SRC.trades * lat);
  return <Svg>
    <g transform={`translate(960,380) scale(${s * (1 - 0.35 * lat)}) translate(-960,-380)`}>
      <line x1={960} x2={960} y1={150} y2={610} stroke={POS} strokeWidth={6} />
      <rect x={890} y={220} width={140} height={320} rx={10} fill={POS} fillOpacity={0.85} />
      <Hero x={1110} y={430} s="1" size={200} c="#fff" />
    </g>
    {Array.from({ length: n }, (_, i) => { const cI = Math.floor(i / rows), rI = i % rows; return <rect key={i} x={265 + cI * 10} y={650 + rI * 11} width={7} height={8} fill={(i * 7919) % 4 === 0 ? POS : "#fff"} opacity={(i * 7919) % 4 === 0 ? 0.9 : 0.45} />; })}
    <g opacity={rp(t, 0.15)}><Tag x={1500} y={260} s="1 trade / day" size={32} /></g>
    <g opacity={rp(t, b + 0.4)}><Tag x={960} y={860} s={`${fmt(SRC.trades)} trades`} size={30} /></g>
  </Svg>;
};

// ── 4 · "decided in the first five minutes": a 60-minute dial from 9:30; the hand sweeps 5 minutes; the first candle forms and breaks out.
export const CandleClock: React.FC<{ t: number; b5: number; bMin: number }> = ({ t, b5, bMin }) => {
  const cx = 720, cy = 470, R = 300; const A = (m: number) => -Math.PI / 2 + (m / 60) * Math.PI * 2; const big = rp(t, 0, 0.45, BACK);
  const sw = rp(t, Math.max(0.15, b5 - 0.35), 0.7, EIO) * 5; const [ex, ey] = P(cx, cy, R, A(sw)); const brk = rp(t, bMin, 0.6, EIO);
  const grow = sw / 5; const kx = 1380, top = 300, bot = 640; const cTop = lerp(bot - 20, top, grow);
  return <Svg>
    <defs><Glow id="cc-g" s={7} /></defs>
    <g transform={`translate(${cx},${cy}) scale(${0.6 + 0.4 * big}) translate(${-cx},${-cy})`}>
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke={W30} strokeWidth={2} />
      {sw > 0.01 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R} ${R} 0 0 1 ${ex},${ey} Z`} fill={C.peach} fillOpacity={0.28} stroke={C.peach} strokeWidth={2} />}
      {Array.from({ length: 60 }, (_, k) => { const maj = k % 5 === 0; const [x0, y0] = P(cx, cy, R - (maj ? 30 : 14), A(k)), [x1, y1] = P(cx, cy, R, A(k));
        return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={k <= sw + 0.01 && k <= 5 ? C.peach : maj ? W55 : W30} strokeWidth={maj ? 4 : 1.5} />; })}
      <line x1={cx} y1={cy} x2={P(cx, cy, R - 20, A(sw))[0]} y2={P(cx, cy, R - 20, A(sw))[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={12} fill={C.peach} />
      <L x={cx} y={cy - R - 30} s="9:30" size={34} c="#fff" />
      <g opacity={rp(t, b5)}><L x={P(cx, cy, R + 70, A(5))[0]} y={P(cx, cy, R + 70, A(5))[1] + 10} s="9:35" size={34} c={C.peach} /></g>
      <Hero x={cx} y={cy + 150} s="5 min" size={80} a="middle" c="#fff" o={rp(t, b5 + 0.2)} />
    </g>
    {/* the first candle forms with the sweep, then the breakout */}
    <line x1={kx} x2={kx} y1={cTop - 30} y2={bot + 20} stroke={POS} strokeWidth={4} opacity={c01(grow * 3)} />
    <rect x={kx - 50} y={cTop} width={100} height={Math.max(4, bot - cTop)} rx={8} fill={POS} opacity={0.88 * c01(grow * 3)} />
    <g opacity={brk}><line x1={kx - 120} x2={1760} y1={top} y2={top} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 8" />
      <path d={`M${kx + 60},${top} L${lerp(kx + 60, 1740, brk)},${lerp(top, top - 170, brk)}`} stroke={POS} strokeWidth={7} strokeLinecap="round" filter="url(#cc-g)" fill="none" />
      <Tag x={kx} y={bot + 90} s="first candle" bg={POS} size={28} /></g>
  </Svg>;
};

// ── 5 · "I rebuilt the strategy": a scan line sweeps 1-minute bars (May 2018 → Oct 2026) and redraws the curve in wireframe.
const BARS = (() => { const r = rng(9); return Array.from({ length: 240 }, () => 0.2 + r() * r() * 0.8); })();
export const Rebuild: React.FC<{ t: number }> = ({ t }) => {
  const LY = mkLY(4, 7, 200, 640); const sc = rp(t, 0.02, 0.9, EIO); const sx = lerp(LX0, LX1, sc); const pts = pathPts(P0, LY, sc);
  return <Svg>
    <LogAx o={0.7} yTop={200} yBot={640} years={false} />
    {BARS.map((h, i) => { const x = lerp(LX0, LX1, i / (BARS.length - 1)); if (x > sx) return null; return <line key={i} x1={x} x2={x} y1={820} y2={820 - h * 150} stroke={Math.abs(x - sx) < 60 ? C.peach : "#fff"} strokeOpacity={Math.abs(x - sx) < 60 ? 0.95 : 0.35} strokeWidth={3} />; })}
    <path d={poly(pts)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="10 5" />
    {pts.filter((_, i) => i % 10 === 0).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="none" stroke="#fff" strokeWidth={1.5} />)}
    <line x1={sx} x2={sx} y1={170} y2={840} stroke={C.peach} strokeWidth={3} />
    <L x={LX0} y={872} s={SRC.dataStart} a="start" size={28} c="#fff" /><L x={LX1} y={872} s={SRC.dataEnd} a="end" size={28} c="#fff" o={rp(t, 0.7)} />
    <g opacity={rp(t, 0.15)}><Tag x={960} y={130} s="1-min bars" size={30} /></g>
  </Svg>;
};

// ── 6 · "behind that number": the reticle locks onto $6,592,088.
export const Reticle: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 520; const k = rp(t, 0, 0.6, EIO); const hw = lerp(860, 560, k), hh = lerp(330, 130, k); const lock = rp(t, 0.55, 0.3);
  const cr = (sx: number, sy: number) => <path key={`${sx}${sy}`} d={`M${cx + sx * hw},${cy + sy * hh - sy * 60} L${cx + sx * hw},${cy + sy * hh} L${cx + sx * hw - sx * 60},${cy + sy * hh}`} fill="none" stroke={lock > 0 ? POS : "#fff"} strokeWidth={6} strokeLinecap="round" />;
  return <Svg>
    <circle cx={cx} cy={cy} r={470} fill="none" stroke={W15} strokeWidth={2} strokeDasharray="3 12" transform={`rotate(${t * 40} ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={400} fill="none" stroke={W30} strokeWidth={1.5} strokeDasharray="40 20" transform={`rotate(${-t * 25} ${cx} ${cy})`} />
    {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dy], i) => <line key={i} x1={cx + dx * (hw + 30)} y1={cy + dy * (hh + 30)} x2={cx + dx * 900} y2={cy + dy * 480} stroke={W30} strokeWidth={2} />)}
    {cr(-1, -1)}{cr(1, -1)}{cr(-1, 1)}{cr(1, 1)}
    <Hero x={cx} y={cy + 55} s={usd(SRC.tight0)} size={160} a="middle" />
    {lock > 0 && <rect x={cx - hw} y={cy - hh} width={hw * 2} height={hh * 2} fill="none" stroke={POS} strokeWidth={2} opacity={lock * (0.5 + 0.5 * Math.sin(t * 20))} />}
  </Svg>;
};

// ── 7 · "two cents of slippage dragged it down": two tiny 2¢ coins fall onto the curve; it bends from the 0¢ path onto the 2¢ path.
export const TwoCents: React.FC<{ t: number; bHit: number }> = ({ t, bHit }) => {
  const LY = mkLY(4, 7); const n = P0.length - 1; const m = rp(t, bHit + 0.2, 0.55, EIO);
  const vals = P0.map((v, i) => Math.exp(lerp(Math.log(v), Math.log(P2c[i]), m))); const pts = vals.map((v, i) => [lerp(LX0, LX1, i / n), LY(v)] as const); const tip = pts[n];
  const hits = [[0.62, 1], [0.86, 2]].map(([u, k]) => { const i = Math.round(u * n); return { x: lerp(LX0, LX1, u), y: LY(P0[i]), d: k === 2 ? 0.12 : 0 }; });
  const col = m > 0.05 ? NEG : POS;
  return <Svg>
    <defs><Glow id="tc-g" s={8} /></defs>
    <LogAx o={1} />
    <path d={poly(pathPts(P0, LY))} fill="none" stroke={POS} strokeOpacity={0.25 * m} strokeWidth={3} />
    <path d={poly(pts)} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" filter="url(#tc-g)" />
    {hits.map((h, k) => { const f = c01((t - 0.05 - h.d) / (bHit - 0.05)); const y = lerp(-80, h.y - 52, f * f); const landed = f >= 1;
      return <g key={k}>
        {!landed && <line x1={h.x} x2={h.x} y1={y - 140} y2={y - 50} stroke={NEG} strokeOpacity={0.5} strokeWidth={3} />}
        <g opacity={1 - rp(t, bHit + 0.5, 0.3)}><Coin x={h.x} y={y} r={46} t={t + k} s="2¢" size={38} col={NEG} flip={landed ? 0 : t * 9} /></g>
        <Rings x={h.x} y={h.y} t={t} at={bHit + h.d} c={NEG} R={200} />
        {landed && Array.from({ length: 7 }, (_, j) => { const a = Math.PI * (0.15 + j * 0.12); const e = rp(t, bHit + h.d, 0.3); const [x1, y1] = P(h.x, h.y, 90 * e, a); return <line key={j} x1={h.x} y1={h.y} x2={x1} y2={y1} stroke={NEG} strokeWidth={3} opacity={1 - m} />; })}
      </g>; })}
    <circle cx={tip[0]} cy={tip[1]} r={11} fill="#fff" />
    <Hero x={LX0 + 40} y={300} s={m >= 1 ? usd(SRC.ladder[4][1]) : m <= 0 ? usd(SRC.tight0) : usd(vals[n])} size={120} a="start" c={m > 0 ? NEG : "#fff"} />
    <g opacity={rp(t, 0.1) * (m > 0 && m < 1 ? 0 : 1)}><Tag x={LX0 + 170} y={370} s={m >= 1 ? "2¢ slippage" : "0¢ slippage"} bg={m >= 1 ? NEG : "#fff"} size={28} /></g>
  </Svg>;
};

// ── 8 · "ninety-six percent": a disc eaten 96 %, only a 4 % sliver of the peak left; counter to −96 %.
export const Minus96: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 640, cy = 470, R = 310; const e = rp(t, 0.02, Math.max(0.5, b), EIO); const f = (-SRC.dd2c / 100) * e; const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2;
  const [x1, y1] = P(cx, cy, R, a1); const land = rp(t, b, 0.4, BACK);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={3} />
    {f > 0.001 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R} ${R} 0 ${f > 0.5 ? 1 : 0} 1 ${x1},${y1} Z`} fill={NEG} fillOpacity={0.75} stroke={NEG} strokeWidth={3} />}
    {Array.from({ length: 100 }, (_, k) => { const [ax, ay] = P(cx, cy, R + 14, a0 + (k / 100) * Math.PI * 2), [bx, by] = P(cx, cy, R + (k % 10 ? 26 : 44), a0 + (k / 100) * Math.PI * 2); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke={k < f * 100 ? NEG : W30} strokeWidth={k % 10 ? 1.5 : 3} />; })}
    <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="#fff" strokeWidth={4} />
    <circle cx={cx} cy={cy} r={10} fill="#fff" />
    <g transform={`translate(1500,${cy + 60}) scale(${0.8 + 0.2 * land})`}><Hero x={0} y={0} s={`−${Math.round(96 * e)}%`} size={230} a="middle" c={NEG} /></g>
    <g opacity={rp(t, b)}><Tag x={1500} y={cy + 160} s="drawdown at 2¢" bg={NEG} size={30} /></g>
    <Rings x={1500} y={cy} t={t} at={b} c={NEG} R={360} />
  </Svg>;
};

// ── 9 · "But one version refused to die": the fallers dive and fade; one plain line keeps climbing and glows.
const FALL = (() => [0, 1, 2, 3, 4, 5].map((k) => { const r = rng(60 + k); const n = 200; let w = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.9 + (r() - 0.5) * 0.15;
  return Math.exp(Math.log(25000) + Math.sin(u * Math.PI * (0.8 + k * 0.1)) * (0.6 + k * 0.25) - u * u * (3.2 + k * 0.4) + w); }); }))();
export const Survivor: React.FC<{ t: number; bRef: number; bDie: number }> = ({ t, bRef, bDie }) => {
  const LY = mkLY(3, 6, 180, 830); const dr = rp(t, 0.02, 0.9, EIO); const fade = rp(t, bRef, 0.5); const glow = rp(t, bRef, 0.6);
  const sp = pathPts(SURV, LY, dr); const tip = sp[sp.length - 1];
  return <Svg>
    <defs><Glow id="sv-g" s={10} /></defs>
    <LogAx o={0.8} lo={3} hi={6} yTop={180} yBot={830} />
    {[...FALL, P2c, LADDER_PATHS[5].path].map((p, k) => { const pts = pathPts(p, LY, dr); const end = pts[pts.length - 1];
      return <g key={k} opacity={1 - 0.75 * fade}><path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={2.5} />{dr >= 1 && <path d={`M${end[0] - 10},${end[1] - 10} l20,20 M${end[0] + 10},${end[1] - 10} l-20,20`} stroke={NEG} strokeWidth={3} />}</g>; })}
    <path d={poly(sp)} fill="none" stroke={glow > 0 ? POS : "#fff"} strokeWidth={4 + 3 * glow} strokeLinejoin="round" filter={glow > 0 ? "url(#sv-g)" : undefined} />
    <circle cx={tip[0]} cy={tip[1]} r={10 + 4 * glow} fill="#fff" />
    <Rings x={tip[0]} y={tip[1]} t={t} at={bDie} c={POS} R={260} />
    <g opacity={rp(t, bDie)}><L x={tip[0] - 20} y={tip[1] - 40} s={usd(SRC.surv)} a="end" size={44} c={POS} w={400} /><Tag x={tip[0] - 120} y={tip[1] + 60} s="QQQ" bg={POS} size={28} /></g>
  </Svg>;
};

// ── 10 · "and I tried hard": five strikes hit the glowing line; it shakes and holds.
export const Tried: React.FC<{ t: number }> = ({ t }) => {
  const LY = mkLY(3, 6, 180, 830); const sp = pathPts(SURV, LY); const hitAt = (k: number) => 0.08 + k * 0.2;
  let shake = 0; for (let k = 0; k < 5; k++) { const d = t - hitAt(k); if (d > 0) shake += Math.exp(-d * 7) * 14; }
  const us = [0.18, 0.36, 0.52, 0.7, 0.86];
  return <Svg>
    <defs><Glow id="tr-g" s={10} /></defs>
    <LogAx o={0.6} lo={3} hi={6} yTop={180} yBot={830} />
    <g transform={`translate(0,${shake * noise(t, 4)})`}><path d={poly(sp)} fill="none" stroke={POS} strokeWidth={7} strokeLinejoin="round" filter="url(#tr-g)" /></g>
    {us.map((u, k) => { const i = Math.round(u * 200); const [x, y] = sp[i]; const e = rp(t, hitAt(k) - 0.1, 0.12); if (e <= 0) return null; const z = lerp(110, y, e);
      const bolt = `M${x - 30},110 L${x + 18},${lerp(110, z, 0.4)} L${x - 14},${lerp(110, z, 0.6)} L${x},${z}`;
      return <g key={k}><path d={bolt} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" opacity={1 - 0.6 * rp(t, hitAt(k) + 0.2, 0.3)} />
        <Rings x={x} y={y} t={t} at={hitAt(k)} c={NEG} n={2} R={150} />
        <L x={x - 30} y={90} s={String(k + 1)} size={36} c={NEG} w={400} /></g>; })}
  </Svg>;
};

// ── Offer: the four offer icons + a shock ring on the newly named one.
const OXS = [330, 750, 1170, 1590];
export const OfferStep: React.FC<{ t: number; on: number[]; f: number }> = ({ t, on, f }) => <>
  <Offer t={t} on={on} focus={f} />
  <Svg>{(() => { const e = c01((t - 0.05) / 0.7); return e > 0 && e < 1 ? <g><circle cx={OXS[f]} cy={470} r={135 + 170 * e} fill="none" stroke={f === 3 ? POS : C.peach} strokeWidth={6 * (1 - e) + 1} opacity={1 - e} /><circle cx={OXS[f]} cy={470} r={135 + 90 * e} fill="none" stroke="#fff" strokeWidth={2} opacity={(1 - e) * 0.6} /></g> : null; })()}</Svg>
</>;

// ── 12 · "the exact rules": 5-minute candles of one day; first candle → entry 9:35 → stop at its low → 10R target.
export const RulesBig: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1640, n = DAY.length; const lo = Math.min(...DAY.map((d) => d.l)), hi = Math.max(...DAY.map((d) => d.h)); const Y = (p: number) => 800 - ((p - lo) / (hi - lo)) * 560; const X = (i: number) => lerp(x0, x1, (i + 0.5) / n);
  const cw = ((x1 - x0) / n) * 0.62; const show = rp(t, 0.02, 0.6, EIO); const f = DAY[0]; const entry = DAY[1].o; const R = entry - f.l; const tgt = entry + 10 * R; const tgtY = Math.max(150, Y(tgt));
  const s1 = rp(t, 0.25, 0.3), s2 = rp(t, 0.45, 0.3), s3 = rp(t, 0.65, 0.3);
  return <Svg>
    {DAY.map((d, i) => { if (i / n > show) return null; const up = d.c >= d.o; const first = i === 0;
      return <g key={i} opacity={first ? 1 : 0.75}><line x1={X(i)} x2={X(i)} y1={Y(d.h)} y2={Y(d.l)} stroke={up ? POS : NEG} strokeWidth={first ? 4 : 1.5} />
        <rect x={X(i) - (first ? cw * 1.6 : cw / 2)} y={Y(Math.max(d.o, d.c))} width={first ? cw * 3.2 : cw} height={Math.max(2, Math.abs(Y(d.o) - Y(d.c)))} fill={up ? POS : NEG} /></g>; })}
    <g opacity={s1}><rect x={X(0) - cw * 2.6} y={Y(f.h) - 14} width={cw * 5.2} height={Y(f.l) - Y(f.h) + 28} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" /><L x={X(0)} y={Y(f.l) + 60} s="9:30" size={28} c="#fff" /></g>
    <g opacity={s2}><circle cx={X(1)} cy={Y(entry)} r={11} fill="#fff" /><L x={X(1) + 26} y={Y(entry) + 50} s="9:35" a="start" size={28} c="#fff" /></g>
    <g opacity={s3}><line x1={X(0)} x2={x1} y1={Y(f.l)} y2={Y(f.l)} stroke={NEG} strokeWidth={3} strokeDasharray="8 8" /><Tag x={x1 - 60} y={Y(f.l) + 40} s="stop" bg={NEG} size={28} />
      <line x1={X(0)} x2={x1} y1={tgtY} y2={tgtY} stroke={POS} strokeWidth={3} strokeDasharray="8 8" /><Tag x={x1 - 60} y={tgtY - 40} s="10R" bg={POS} size={28} />
      <Tag x={760} y={Y(f.l) + 48} s={`${SRC.riskPct}% risk`} size={28} /></g>
  </Svg>;
};

// ── 13 · "the coin-flip test": 200 coin-flip strategies drop into a histogram around +0.03 R; the real +0.16 R stands beyond all of them.
export const Flips: React.FC<{ t: number; bReal: number }> = ({ t, bReal }) => {
  const xMin = -0.06, xMax = 0.2; const X = (v: number) => lerp(260, 1660, (v - xMin) / (xMax - xMin)); const bw = 0.01; const cnt: Record<number, number> = {};
  const pos = FLIPS.map((v) => { const b = Math.floor(v / bw); cnt[b] = (cnt[b] ?? 0) + 1; return [X((b + 0.5) * bw), 800 - (cnt[b] - 1) * 17] as const; });
  const real = rp(t, bReal, 0.4, BACK);
  return <Svg>
    <line x1={240} x2={1680} y1={815} y2={815} stroke={W55} strokeWidth={2} />
    {[0, 0.1].map((v) => <L key={v} x={X(v)} y={860} s={v === 0 ? "0 R" : "+0.1 R"} size={26} />)}
    {pos.map(([x, y], i) => { const d = 0.02 + (i / 200) * 0.7; const e = c01((t - d) / 0.25); if (e <= 0) return null; return <circle key={i} cx={x} cy={lerp(120, y, e * e)} r={7} fill={C.peach} opacity={0.85} />; })}
    <g opacity={rp(t, 0.8)}><line x1={X(SRC.coinR)} x2={X(SRC.coinR)} y1={300} y2={815} stroke="#fff" strokeWidth={2} strokeDasharray="5 7" /><Tag x={X(SRC.coinR)} y={260} s={`coin +${SRC.coinR} R`} size={28} /></g>
    {real > 0 && <g><line x1={X(SRC.realR)} x2={X(SRC.realR)} y1={lerp(815, 200, c01(real))} y2={815} stroke={POS} strokeWidth={6} /><Rings x={X(SRC.realR)} y={500} t={t} at={bReal} c={POS} R={220} />
      <g transform={`translate(${X(SRC.realR)},170) scale(${real})`}><Tag x={0} y={0} s={`real +${SRC.realR} R`} bg={POS} size={32} /></g>
      <L x={X(SRC.realR) - 20} y={560} s={`${SRC.flipsReaching} / ${SRC.flips}`} a="end" size={40} c="#fff" w={300} /></g>}
    <g opacity={rp(t, 0.2)}><Tag x={420} y={180} s={`${SRC.flips} coin flips`} size={28} /></g>
  </Svg>;
};

// ── 14 · "the two-cent check that kills most headline backtests": the slippage ladder fans out 0¢ … 3¢; the 2¢ and 3¢ paths die.
export const Ladder: React.FC<{ t: number; bKill: number }> = ({ t, bKill }) => {
  const LY = mkLY(3, 7, 170, 830); const kill = rp(t, bKill, 0.4, BACK);
  return <Svg>
    <defs><Glow id="ld-g" s={6} /></defs>
    <LogAx o={0.8} lo={3} hi={7} yTop={170} yBot={830} />
    {LADDER_PATHS.map((lp, k) => { const dr = rp(t, 0.02 + k * 0.08, 0.6, EIO); const pts = pathPts(lp.path, LY, dr); const end = pts[pts.length - 1]; const bad = lp.cents >= 2; const col = bad ? NEG : lp.cents === 0 ? POS : lp.cents >= 1.5 ? GOLD : "#fff";
      return <g key={k}><path d={poly(pts)} fill="none" stroke={col} strokeWidth={bad ? 4 : 3} opacity={bad ? 1 : 0.85} filter={bad ? "url(#ld-g)" : undefined} />
        {dr >= 1 && <g><L x={LX1 + 26} y={end[1] + 9} s={`${lp.cents}¢`} a="start" size={26} c={col} /><L x={LX1 - 30} y={end[1] - 16} s={usd(SRC.ladder[k][1])} a="end" size={26} c="#fff" /></g>}
        {bad && kill > 0 && <g transform={`translate(${end[0]},${end[1]}) scale(${kill})`}><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>}</g>; })}
    <g opacity={rp(t, 0.1)}><Tag x={LX0 + 160} y={160} s="slippage / share" size={28} /></g>
  </Svg>;
};

// ── 16 · "plug-and-play … rather not code at all": the plug clicks into its socket; the rule runs by itself; </> and the keyboard get struck out.
export const PlugRun: React.FC<{ t: number; bCode: number }> = ({ t, bCode }) => {
  const s = rp(t, 0.05, 0.4, EIO); const sx = 900, cy = 430; const click = 0.45; const on = t >= click; const code = rp(t, bCode - 0.5, 0.4, BACK); const strike = rp(t, bCode, 0.35, EIO);
  const run = c01((t - click) / 1.4); const lx0 = sx + 230, lx1 = 1760; const ln = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [lerp(lx0, lx1, u), cy - 40 * u - 26 * Math.sin(u * 14) * (1 - u * 0.5)] as const; }).filter((_, i) => i / 79 <= run);
  return <Svg>
    <defs><Glow id="pr-g" s={8} /></defs>
    <rect x={sx} y={cy - 150} width={210} height={300} rx={40} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} />
    <rect x={sx + 50} y={cy - 70} width={22} height={40} rx={6} fill="#fff" opacity={0.85} /><rect x={sx + 50} y={cy + 30} width={22} height={40} rx={6} fill="#fff" opacity={0.85} />
    <circle cx={sx + 160} cy={cy - 110} r={12} fill={on ? POS : W30} filter={on ? "url(#pr-g)" : undefined} />
    <g transform={`translate(${lerp(-520, 0, s)},0)`}>
      <path d={`M${sx - 250},${cy} C${sx - 450},${cy} ${sx - 520},${cy + 330} ${sx - 980},${cy + 330}`} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
      <rect x={sx - 250} y={cy - 110} width={190} height={220} rx={36} fill={TEAL} fillOpacity={0.2} stroke={TEAL} strokeWidth={5} />
      <line x1={sx - 60} x2={sx + 60} y1={cy - 50} y2={cy - 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" /><line x1={sx - 60} x2={sx + 60} y1={cy + 50} y2={cy + 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
    </g>
    {on && <Rings x={sx + 20} y={cy} t={t} at={click} c={POS} R={320} />}
    {ln.length > 1 && <><path d={poly(ln)} fill="none" stroke={POS} strokeWidth={5} filter="url(#pr-g)" /><circle cx={ln[ln.length - 1][0]} cy={ln[ln.length - 1][1]} r={9} fill="#fff" /></>}
    <g opacity={c01(code) * (1 - 0.5 * strike)} transform={`translate(560,170) scale(${0.6 + 0.4 * code})`}>
      <text y={40} x={-160} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={110}>{"</>"}</text>
      <g transform="translate(150,0)">{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-120 + (k % 6) * 40} y={-20 + Math.floor(k / 6) * 40} width={32} height={32} rx={5} fill="none" stroke="#fff" strokeWidth={2.5} />)}</g>
      {strike > 0 && <line x1={-290} y1={30} x2={lerp(-290, 300, strike)} y2={lerp(30, -10, strike)} stroke={NEG} strokeWidth={9} strokeLinecap="round" />}
    </g>
    <g opacity={rp(t, click + 0.2)}><Tag x={sx + 105} y={cy + 210} s="plug and play" bg={TEAL} size={30} /></g>
  </Svg>;
};

export { display };
