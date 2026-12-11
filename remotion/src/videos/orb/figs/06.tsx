// ORB · 06_coin — Attack 2, does the first candle know anything?
// lineup of suspects → outcome histogram walled by stop/target (direction = noise?) → coin toss → same entries/stops/exits
// → rule row vs coin row of directions → permutation lines σ → Fisher → the tea cups → 200 coin-flip dots vs the real +0.16R line (0 / 200)
// → R vectors +0.16 vs +0.03 → 80 % from direction → drift hidden in noise (θ) → μn vs σ√n → the coin's scoreboard → ▶ video.
import React from "react";
import { Svg, L, Hero, P, arc, poly, nrm, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL } from "../../gpt2/hooks";
import { PersonHero } from "../../gpt2/media";
import { SRC, FLIPS } from "../data";
import { W, PE, LIN, dash } from "./04";

const Arrow: React.FC<{ x: number; y: number; a: number; len: number; col: string; sw?: number; o?: number }> = ({ x, y, a, len, col, sw = 6, o = 1 }) => {
  const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len; const h = Math.max(12, sw * 3);
  return <g opacity={o}><line x1={x} y1={y} x2={ex} y2={ey} stroke={col} strokeWidth={sw} strokeLinecap="round" />
    <path d={`M${ex},${ey} l${Math.cos(a + 2.6) * h},${Math.sin(a + 2.6) * h} M${ex},${ey} l${Math.cos(a - 2.6) * h},${Math.sin(a - 2.6) * h}`} stroke={col} strokeWidth={sw} strokeLinecap="round" /></g>;
};
const CoinG: React.FC<{ x: number; y: number; r: number; t: number; spin?: number; face?: string; col?: string }> = ({ x, y, r, t, spin = 4, face, col = C.peach }) => {
  const a = t * spin; const k = Math.abs(Math.cos(a)); const f = face ?? (Math.cos(a) > 0 ? "L" : "S");
  return <g transform={`translate(${x},${y})`}><ellipse rx={r * Math.max(0.06, k)} ry={r} fill="rgba(242,211,190,0.15)" stroke={col} strokeWidth={4} />
    <ellipse rx={r * 0.8 * Math.max(0.05, k)} ry={r * 0.8} fill="none" stroke={col} strokeOpacity={0.5} strokeDasharray="3 6" />
    <text y={r * 0.3} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.9} opacity={k} transform={`scale(${Math.max(0.05, k)},1)`}>{f}</text></g>;
};

// 1 · suspect — a police lineup: direction · stop · target, a lens passing over them
export const Lineup: React.FC<{ t: number }> = ({ t }) => {
  const xs = [560, 960, 1360]; const names = ["direction", "stop", "target"]; const lens = 400 + rp(t, 0.3, 2.6, EIO) * 1100;
  return <Svg>
    {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={rp(t, 0.05 + k * 0.05)}><line x1={300} x2={1620} y1={220 + k * 100} y2={220 + k * 100} stroke={W(0.18)} strokeWidth={2} /><line x1={300} x2={330} y1={270 + k * 100} y2={270 + k * 100} stroke={W(0.18)} /></g>)}
    {xs.map((x, i) => { const e = rp(t, 0.3 + i * 0.25, 0.5); return <g key={i} opacity={e} transform={`translate(0,${(1 - e) * 30})`}>
      <circle cx={x} cy={330} r={62} fill="rgba(4,9,13,0.55)" stroke={W(0.7)} strokeWidth={3} />
      <path d={`M${x - 140},${760} C${x - 140},${470} ${x - 90},${420} ${x},${420} C${x + 90},${420} ${x + 140},${470} ${x + 140},${760}`} fill="rgba(4,9,13,0.55)" stroke={W(0.7)} strokeWidth={3} />
      {i === 0 && <Arrow x={x - 50} y={640} a={-0.9} len={130} col={POS} sw={7} />}
      {i === 1 && <><line x1={x - 90} x2={x + 90} y1={600} y2={600} stroke={NEG} strokeWidth={7} strokeDasharray="16 10" /><path d={`M${x - 80},${520} L${x - 20},${590} L${x + 40},${540}`} fill="none" stroke="#fff" strokeWidth={4} /></>}
      {i === 2 && <><line x1={x - 90} x2={x + 90} y1={520} y2={520} stroke={POS} strokeWidth={7} strokeDasharray="16 10" /><text x={x} y={650} textAnchor="middle" fill={POS} fontFamily={display} fontSize={64} fontWeight={300}>10R</text></>}
      <Tag x={x} y={820} s={names[i]} size={30} />
    </g>; })}
    <g opacity={rp(t, 1.2)}><circle cx={lens} cy={560} r={110} fill="none" stroke={C.peach} strokeWidth={4} /><line x1={lens + 78} y1={638} x2={lens + 150} y2={710} stroke={C.peach} strokeWidth={10} strokeLinecap="round" /></g>
    <text x={960} y={190} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={90} fontWeight={300} opacity={rp(t, 1.8)}>?</text>
  </Svg>;
};

// 2 · stops / dir — outcomes walled in by the stop (−1R) and the target (+10R); then the direction arrow dissolves into noise
const OUT = [70, 9, 7, 5.5, 4.4, 3.5, 2.8, 2.2, 1.8, 1.5, 1.3, 6];
export const Walls: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X = (r: number) => lerp(420, 1560, (r + 1) / 11); const y0 = 780; const grow = rp(t, 0.2, 1.2, EIO); const nz = rp(t, b[0], 0.6); const q = rng(Math.floor(t * 8));
  return <Svg>
    <line x1={X(-1) - 60} x2={X(10) + 60} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} />
    {OUT.map((h, k) => { const r = k - 1; const hh = Math.sqrt(h) * 62 * grow; return <rect key={k} x={X(r) - 34} y={y0 - hh} width={68} height={hh} rx={6} fill={r < 0 ? NEG : r === 10 ? POS : W(0.35)} fillOpacity={r < 0 || r === 10 ? 0.75 : 0.5} />; })}
    <line x1={X(-1) - 50} x2={X(-1) - 50} y1={y0} y2={220} stroke={NEG} strokeWidth={6} opacity={rp(t, 0.1)} />
    <line x1={X(10) + 50} x2={X(10) + 50} y1={y0} y2={220} stroke={POS} strokeWidth={6} opacity={rp(t, 0.3)} />
    <L x={X(-1)} y={y0 + 50} s="−1R" size={36} c={NEG} /><L x={X(10)} y={y0 + 50} s={`+${SRC.targetR}R`} size={36} c={POS} />
    {/* the direction arrow */}
    <g transform="translate(960,330)">
      {nz > 0 && Array.from({ length: 60 }, (_, k) => { const a = q() * Math.PI * 2, rr = q() * 150 * nz; return <circle key={k} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={3.5} fill="#fff" opacity={0.4 * nz} />; })}
      <Arrow x={0} y={0} a={lerp(-0.8, -0.8 + Math.sin(t * 9) * 2.6 + t * 3, nz)} len={140} col={nz > 0.5 ? "#fff" : POS} sw={8} />
    </g>
    <Tag x={960} y={540} s="direction = noise?" size={30} o={nz} />
  </Svg>;
};

// 3 · coin — a coin tossed along a parabola, spinning, lands
export const Toss: React.FC<{ t: number }> = ({ t }) => {
  const u = rp(t, 0.1, 0.9, LIN); const x = lerp(420, 1380, u), y = 760 - 4 * 520 * u * (1 - u); const landed = u > 0.99;
  const trail = Array.from({ length: 40 }, (_, k) => { const v = (k / 39) * u; return [lerp(420, 1380, v), 760 - 4 * 520 * v * (1 - v)] as const; });
  return <Svg>
    <path d={poly(trail)} fill="none" stroke={PE(0.35)} strokeWidth={3} strokeDasharray="4 10" />
    <ellipse cx={1380} cy={820} rx={120 * (0.4 + 0.6 * u)} ry={18} fill="rgba(0,0,0,0.35)" />
    <CoinG x={x} y={landed ? 740 : y} r={110} t={landed ? 0 : t} spin={14} face={landed ? "L" : undefined} col={landed ? POS : C.peach} />
    {landed && <circle cx={1380} cy={740} r={110 + 80 * ((t - 1.0) % 1)} fill="none" stroke={POS} strokeWidth={3} opacity={1 - ((t - 1.0) % 1)} />}
    <Tag x={1380} y={560} s="long" size={34} bg={POS} o={landed ? rp(t, 1.0) : 0} />
  </Svg>;
};

// 4 · same — two trade diagrams (rule / coin); '=' lights on entries, stops, exits
export const SameTrade: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const rows = [260, 740]; const xE = 470, xS = 900, xX = 1500;
  const row = (y: number, k: number) => <g key={k} opacity={rp(t, 0.05 + k * 0.2)}>
    <line x1={xE} x2={xX} y1={y - 120} y2={y - 120} stroke={POS} strokeWidth={4} strokeDasharray="14 10" />
    <line x1={xE} x2={xX} y1={y + 50} y2={y + 50} stroke={NEG} strokeWidth={4} strokeDasharray="14 10" />
    <path d={poly(Array.from({ length: 50 }, (_, i) => { const q = Math.sin(i * 0.7 + k * 0.4) * 14 + Math.sin(i * 0.23) * 24; return [xE + (i / 49) * (xX - xE), y - i * 1.0 + q] as const; }))} fill="none" stroke="#fff" strokeWidth={3} />
    <circle cx={xE} cy={y} r={12} fill="#fff" /><line x1={xX} x2={xX} y1={y - 150} y2={y + 80} stroke="#fff" strokeWidth={4} />
    {k === 0 ? <g transform={`translate(${xE - 130},${y})`}><line x1={0} x2={0} y1={-70} y2={70} stroke={POS} strokeWidth={4} /><rect x={-26} y={-50} width={52} height={90} rx={6} fill={POS} /></g> : <CoinG x={xE - 130} y={y} r={56} t={t} spin={6} />}
    <Tag x={xE - 130} y={y + 120} s={k === 0 ? "rule" : "coin"} size={28} bg={k === 0 ? POS : C.peach} />
  </g>;
  const eq = (x: number, at: number, lab: string) => { const e = rp(t, at, 0.4); return <g opacity={e}><text x={x} y={(rows[0] + rows[1]) / 2 + 10} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300}>=</text>
    <Tag x={x} y={(rows[0] + rows[1]) / 2 + 66} s={lab} size={26} /><line x1={x} x2={x} y1={rows[0] + 70} y2={rows[1] - 130} stroke={PE(0.4)} strokeDasharray="4 6" /></g>; };
  return <Svg>{rows.map(row)}{eq(xE, b[0], "entries")}{eq(xS, b[1], "stops")}{eq(xX, b[2], "exits")}</Svg>;
};

// 5 · flip — 24 trading days: the rule's direction row vs the coin's row (re-flipped every beat); only the arrows change
const RULE = (() => { const q = rng(71); return Array.from({ length: 24 }, () => q() < 0.55); })();
export const FlipRows: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 280, dx = 58; const ep = Math.floor(t / 0.4); const q = rng(100 + ep); const coin = RULE.map(() => q() < 0.5); const ph = (t / 0.4) % 1; const sq = Math.abs(Math.cos(Math.min(1, ph * 4) * Math.PI / 2 + Math.PI / 2));
  return <Svg>
    {RULE.map((up, i) => { const x = x0 + i * dx; const e = rp(t, 0.03 * i, 0.3); const same = coin[i] === up;
      return <g key={i} opacity={e}>
        <Arrow x={x} y={up ? 480 : 340} a={up ? -Math.PI / 2 : Math.PI / 2} len={140} col={up ? POS : NEG} sw={5} />
        <g transform={`translate(${x},${680}) scale(1,${lerp(0.15, 1, 1 - sq * 0.85)}) translate(${-x},${-680})`}><Arrow x={x} y={coin[i] ? 750 : 610} a={coin[i] ? -Math.PI / 2 : Math.PI / 2} len={140} col={coin[i] ? POS : NEG} sw={5} /></g>
        <rect x={x - 22} y={523} width={44} height={44} rx={8} fill="none" stroke={same ? POS : W(0.25)} strokeWidth={2} />
      </g>; })}
    <Tag x={1770} y={410} s="rule" size={30} bg={POS} /><Tag x={1770} y={590} s="coin" size={30} bg={C.peach} />
    
    <CoinG x={1770} y={700} r={52} t={t} spin={7.85} />
  </Svg>;
};

// 6 · fisher — permutation: trade outcomes on top, direction labels below, re-wired by σ every beat
const OUTS = (() => { const q = rng(9); return Array.from({ length: 10 }, () => (q() < 0.3 ? 0.4 + q() * 0.6 : -0.25 - q() * 0.2)); })();
export const Perm: React.FC<{ t: number }> = ({ t }) => {
  const N = 10, x0 = 380, dx = 128; const ep = Math.floor(t / 0.8); const ph = c01(((t / 0.8) % 1) * 2.5); const perm = (s: number) => { const q = rng(300 + s); const a = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const A = ep === 0 ? Array.from({ length: N }, (_, i) => i) : perm(ep - 1), B = perm(ep); const lab = ["L", "S", "L", "L", "S", "L", "S", "S", "L", "L"];
  return <Svg>
    {OUTS.map((v, i) => { const x = x0 + i * dx; const h = v * 220; return <g key={i} opacity={rp(t, 0.03 * i, 0.3)}><rect x={x - 22} y={h > 0 ? 330 - h : 330} width={44} height={Math.abs(h)} rx={5} fill={h > 0 ? POS : NEG} fillOpacity={0.8} /><circle cx={x} cy={450} r={9} fill="#fff" /></g>; })}
    <line x1={x0 - 60} x2={x0 + 9 * dx + 60} y1={330} y2={330} stroke={W(0.4)} />
    {Array.from({ length: N }, (_, i) => { const xa = x0 + A[i] * dx, xb = x0 + B[i] * dx; const xt = lerp(xa, xb, EIO(ph)); const x1 = x0 + i * dx;
      return <path key={i} d={`M${x1},${460} C${x1},${590} ${xt},${590} ${xt},${700}`} fill="none" stroke={C.peach} strokeOpacity={0.7} strokeWidth={3} opacity={rp(t, 0.3)} />; })}
    {lab.map((s, j) => { const x = x0 + j * dx; return <g key={j} opacity={rp(t, 0.2)}><circle cx={x} cy={740} r={34} fill="rgba(4,9,13,0.55)" stroke={s === "L" ? POS : NEG} strokeWidth={3} /><text x={x} y={754} textAnchor="middle" fill={s === "L" ? POS : NEG} fontFamily={display} fontSize={38}>{s}</text></g>; })}
    <Hero x={1640} y={560} s="σ" size={150} c={C.peach} o={rp(t, 0.5)} a="middle" />
    <Tag x={1000} y={170} s="permutation test" size={34} o={rp(t, 0.6)} />
  </Svg>;
};

// 7 · tea — the lady tasting tea: cups on a circle (top view), milk-first cups light on "milk", tea-first on "tea"
export const TeaCups: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 500, R = 290; const milk = rp(t, b[0], 0.5), tea = rp(t, b[1], 0.5); const MF = [0, 2, 3, 6];
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.15)} strokeDasharray="3 10" transform={`rotate(${t * 8} ${cx} ${cy})`} />
    {Array.from({ length: 8 }, (_, k) => { const a = -Math.PI / 2 + (k / 8) * Math.PI * 2; const [x, y] = P(cx, cy, R, a); const isM = MF.includes(k); const e = rp(t, 0.05 + k * 0.08, 0.4);
      const lit = isM ? milk : tea * (isM ? 0 : 1); const swirl = t * (isM ? 2 : -2) + k;
      return <g key={k} opacity={e} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * e + 0.08 * lit})`}>
        <ellipse cx={0} cy={0} rx={96} ry={96} fill="none" stroke={W(0.3)} strokeWidth={2} />
        <circle r={70} fill="rgba(160,110,60,0.55)" stroke={isM ? (milk > 0 ? "#fff" : W(0.6)) : tea > 0 ? GOLD : W(0.6)} strokeWidth={lit > 0 ? 5 : 3} />
        {isM ? <path d={`M0,0 ${Array.from({ length: 30 }, (_, i) => { const r = i * 2; const aa = swirl + i * 0.45; return `L${Math.cos(aa) * r},${Math.sin(aa) * r}`; }).join(" ")}`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={6} strokeLinecap="round" />
          : <circle r={34} fill="#fff" fillOpacity={0.75} />}
        <path d="M70,-14 C104,-14 104,14 70,14" fill="none" stroke={W(0.6)} strokeWidth={4} transform={`rotate(${(a * 180) / Math.PI + 90})`} />
      </g>; })}
    {/* the lady's choices: a polygon through the milk-first cups */}
    <path d={poly(MF.map((k) => P(cx, cy, R, -Math.PI / 2 + (k / 8) * Math.PI * 2))) + " Z"} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={3} {...dash(milk)} />
    <Tag x={cx} y={cy - 20} s="milk first?" size={34} o={rp(t, 0.5)} />
    <L x={cx} y={cy + 50} s="tea first?" size={30} c={GOLD} o={tea} />
  </Svg>;
};

// 8 · runs / none — 200 coin-flip averages fall into a dot histogram; the real +0.16R line slams down past all of them
const BIN = 0.005; const XR = (v: number) => lerp(260, 1660, (v + 0.06) / 0.24);
const STACK = (() => { const h: Record<number, number> = {}; return FLIPS.map((v) => { const k = Math.round(v / BIN); h[k] = (h[k] ?? 0) + 1; return { k, j: h[k] - 1 }; }); })();
export const FlipHist: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const y0 = 760; const n = rp(t, 0.1, 2.1, LIN) * 200; const line = rp(t, b[0], 0.45, EIO); const ticks = [-0.04, 0, 0.04, 0.08, 0.12, 0.16];
  return <Svg>
    <line x1={XR(-0.06)} x2={XR(0.18)} y1={y0 + 14} y2={y0 + 14} stroke={W(0.5)} strokeWidth={2} />
    {ticks.map((v) => <g key={v}><line x1={XR(v)} x2={XR(v)} y1={y0 + 8} y2={y0 + 22} stroke={W(0.6)} /><L x={XR(v)} y={y0 + 60} s={`${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(2)}R`} size={24} o={0.7} /></g>)}
    {STACK.map(({ k, j }, i) => { const f = c01(n - i); if (f <= 0) return null; const yy = y0 - 8 - j * 17; const fall = lerp(120, yy, EIO(c01(f * 1.6)));
      return <circle key={i} cx={XR(k * BIN)} cy={fall} r={7} fill={f < 1 ? "#fff" : C.peach} opacity={0.9} />; })}
    <Hero x={260} y={200} s={`${Math.round(Math.min(200, n))}`} size={110} c={C.peach} o={rp(t, 0.2)} />
    <L x={265} y={250} s="coin-flip versions" size={30} a="start" o={rp(t, 0.4)} />
    <g opacity={line}>
      <rect x={XR(SRC.realR)} y={200} width={XR(0.18) - XR(SRC.realR)} height={y0 - 186} fill={POS} opacity={0.07} />
      <line x1={XR(SRC.realR)} x2={XR(SRC.realR)} y1={lerp(120, 200, line)} y2={lerp(200, y0 + 14, line)} stroke={POS} strokeWidth={7} />
      <Tag x={XR(SRC.realR)} y={170} s={`real +${SRC.realR.toFixed(2)}R`} size={30} bg={POS} />
      <Hero x={1180} y={300} s={`${SRC.flipsReaching} / ${SRC.flips}`} size={130} a="middle" c="#fff" o={rp(t, b[0] + 0.3)} />
    </g>
  </Svg>;
};

// 9 · real / coinr — R per trade as vectors on one axis: +0.16 (real) and +0.03 (coin), with the coin's 200 dots as a ghost
export const RVec: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X = (v: number) => lerp(300, 1600, v / 0.2); const r = rp(t, 0.3, 1.2, EIO); const cn = rp(t, b[0], 0.9, EIO); const yR = 400, yC = 640;
  return <Svg>
    <line x1={X(0)} x2={X(0.2)} y1={820} y2={820} stroke={W(0.5)} strokeWidth={2} />
    {[0, 0.05, 0.1, 0.15, 0.2].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={200} y2={828} stroke={W(0.08)} /><L x={X(v)} y={866} s={`${v.toFixed(2)}R`} size={24} o={0.6} /></g>)}
    <rect x={X(0)} y={yR - 34} width={(X(SRC.realR) - X(0)) * r} height={68} rx={34} fill={POS} fillOpacity={0.85} />
    <Hero x={X(SRC.realR * r) + 30} y={yR + 38} s={`+${(SRC.realR * r).toFixed(2)}R`} size={100} c={POS} />
    <Tag x={X(0) + 90} y={yR - 80} s="real rule" size={30} bg={POS} />
    {FLIPS.map((v, k) => { const q = Math.sin(k * 12.9898) * 43758.5453; const jy = (q - Math.floor(q) - 0.5) * 90; return <circle key={k} cx={X(Math.max(0, v))} cy={yC + 120 + jy * 0.5} r={4} fill={C.peach} opacity={0.45 * cn} />; })}
    <rect x={X(0)} y={yC - 26} width={(X(SRC.coinR) - X(0)) * cn} height={52} rx={26} fill={C.peach} opacity={cn > 0 ? 1 : 0} />
    <Hero x={X(SRC.coinR) + 40} y={yC + 32} s={`+${SRC.coinR.toFixed(2)}R`} size={84} c={C.peach} o={cn} />
    <g opacity={cn}><CoinG x={X(0) - 90} y={yC} r={48} t={t} spin={6} /></g>
    <g transform={`translate(${X(0) - 90},${yR})`}><line x1={0} x2={0} y1={-60} y2={60} stroke={POS} strokeWidth={4} /><rect x={-22} y={-42} width={44} height={76} rx={6} fill={POS} /></g>
  </Svg>;
};

// 9b · coinr — the coin's 200 averages centre on +0.03R; the real rule sits at +0.16R, far to the right
export const CoinMean: React.FC<{ t: number }> = ({ t }) => {
  const y0 = 720; const m = rp(t, 0.2, 0.6, EIO); const gap = rp(t, 0.9, 0.9, EIO); const ticks = [-0.04, 0, 0.04, 0.08, 0.12, 0.16];
  return <Svg>
    <line x1={XR(-0.06)} x2={XR(0.18)} y1={y0 + 14} y2={y0 + 14} stroke={W(0.5)} strokeWidth={2} />
    {ticks.map((v) => <g key={v}><line x1={XR(v)} x2={XR(v)} y1={y0 + 8} y2={y0 + 22} stroke={W(0.6)} /><L x={XR(v)} y={y0 + 60} s={`${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(2)}R`} size={24} o={0.7} /></g>)}
    {STACK.map(({ k, j }, i) => <circle key={i} cx={XR(k * BIN)} cy={y0 - 8 - j * 17} r={7} fill={C.peach} opacity={lerp(0.9, 0.45, m)} />)}
    <line x1={XR(SRC.coinR)} x2={XR(SRC.coinR)} y1={lerp(y0, 300, m)} y2={y0 + 14} stroke={C.peach} strokeWidth={6} />
    <CoinG x={XR(SRC.coinR)} y={230} r={56} t={t} spin={5} />
    <Hero x={XR(SRC.coinR) + 80} y={330} s={`+${SRC.coinR.toFixed(2)}R`} size={90} c={C.peach} o={m} />
    <line x1={XR(SRC.realR)} x2={XR(SRC.realR)} y1={200} y2={y0 + 14} stroke={POS} strokeWidth={7} />
    <Tag x={XR(SRC.realR)} y={170} s={`real +${SRC.realR.toFixed(2)}R`} size={30} bg={POS} />
    <g opacity={gap}><line x1={XR(SRC.coinR) + 10} x2={lerp(XR(SRC.coinR) + 10, XR(SRC.realR) - 14, gap)} y1={470} y2={470} stroke="#fff" strokeWidth={4} />
      <path d={`M${XR(SRC.realR) - 14},470 l-22,-14 M${XR(SRC.realR) - 14},470 l-22,14`} stroke="#fff" strokeWidth={4} opacity={gap > 0.95 ? 1 : 0} /></g>
  </Svg>;
};

// 10 · eighty — the +0.16 bar splits: the coin's slice and the direction's slice; a ring fills to 80 %
export const Eighty: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 760, x1 = 1700, y = 470; const split = rp(t, 0.3, 0.8, EIO); const xc = lerp(x0, x1, SRC.coinR / SRC.realR); const ring = rp(t, 0.9, 1.4, EIO) * SRC.edgeFromDirection / 100;
  const cx = 400, cy = 480, R = 200;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={36} />
    <path d={arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.001, ring))} fill="none" stroke={POS} strokeWidth={36} />
    <Hero x={cx} y={cy + 45} s={`${Math.round(ring * 100)}%`} size={120} a="middle" c={POS} />
    <rect x={x0} y={y - 40} width={x1 - x0} height={80} rx={14} fill={POS} fillOpacity={0.85} />
    <rect x={x0} y={y - 40} width={(xc - x0) * split + 0.01} height={80} rx={14} fill={C.peach} />
    <line x1={xc} x2={xc} y1={y - 48} y2={y + 60} stroke="#fff" strokeWidth={3} opacity={split} />
    <L x={x0} y={y - 70} s="0" size={28} a="start" /><L x={x1} y={y - 70} s={`+${SRC.realR.toFixed(2)}R`} size={34} a="end" c={POS} />
    <g opacity={split}><Tag x={x0 + 40} y={y + 130} s="coin" size={28} bg={C.peach} /><L x={xc} y={y - 70} s={`+${SRC.coinR.toFixed(2)}R`} size={30} c={C.peach} a="start" /></g>
    <g opacity={rp(t, 1.1)}><Tag x={(xc + x1) / 2} y={y + 130} s="direction" size={32} bg={POS} />
      <g transform={`translate(${(xc + x1) / 2},${y + 270})`}><line x1={0} x2={0} y1={-70} y2={70} stroke={POS} strokeWidth={4} /><rect x={-26} y={-50} width={52} height={90} rx={6} fill={POS} /></g>
      <path d={`M${(xc + x1) / 2},${y + 180} V${y + 48}`} stroke={POS} strokeWidth={3} strokeDasharray="4 6" /></g>
  </Svg>;
};

// 11 · knows / not much — 40 noisy walks around a faint drift; the drift's angle θ is tiny
const WALKS = (() => { const q = rng(44); return Array.from({ length: 40 }, () => { let v = 0; return Array.from({ length: 121 }, () => (v += nrm(q) * 11 - 0.9)); }); })();
export const Drift: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1600, y0 = 560; const run = rp(t, 0.05, 1.4, LIN); const k = Math.max(2, Math.floor(run * 120) + 1); const X = (i: number) => lerp(x0, x1, i / 120); const th = rp(t, b[0], 0.5);
  const mean = Array.from({ length: k }, (_, i) => [X(i), y0 - i * 0.9] as const);
  return <Svg>
    {WALKS.map((w, j) => <path key={j} d={poly(w.slice(0, k).map((v, i) => [X(i), y0 + v] as const))} fill="none" stroke={W(0.16)} strokeWidth={1.6} />)}
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.4)} strokeDasharray="4 8" />
    <path d={poly(mean)} fill="none" stroke={C.peach} strokeWidth={6} />
    <g opacity={th}>
      <path d={arc(x0, y0, 900, 0, -Math.atan(0.9 / ((x1 - x0) / 120)))} fill="none" stroke="#fff" strokeWidth={4} />
      <L x={x0 + 930} y={y0 - 2} s="θ" size={56} a="start" c="#fff" />
      <Tag x={x0 + 1060} y={y0 - 120} s="not much" size={30} />
    </g>
    <Tag x={x0 + 120} y={200} s="edge" size={30} bg={C.peach} o={rp(t, 0.8)} />
  </Svg>;
};

// 12 · a lot — the edge grows like μn, the noise like σ√n: past the crossing, the edge wins
export const MuN: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1500, y0 = 780; const N = 100; const mu = 5.4, sg = 34; const run = rp(t, 0.1, 1.6, EIO); const k = Math.max(2, Math.floor(run * N) + 1); const X = (n: number) => lerp(x0, x1, n / N);
  const lin = Array.from({ length: k }, (_, n) => [X(n), y0 - mu * n] as const); const sq = Array.from({ length: k }, (_, n) => [X(n), y0 - sg * Math.sqrt(n)] as const);
  const nx = (sg / mu) ** 2; const cross = rp(t, 1.6, 0.5);
  return <Svg>
    <line x1={x0} x2={x1 + 40} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={180} stroke={W(0.5)} strokeWidth={2} />
    <L x={x1 + 60} y={y0 + 10} s="n" size={40} a="start" c="#fff" />
    <rect x={X(nx)} y={180} width={x1 - X(nx)} height={y0 - 180} fill={POS} opacity={0.06 * cross} />
    <path d={poly(sq)} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 8" />
    <path d={poly(lin)} fill="none" stroke={POS} strokeWidth={6} />
    <g opacity={cross}><circle cx={X(nx)} cy={y0 - mu * nx} r={14} fill="#fff" /><line x1={X(nx)} x2={X(nx)} y1={y0} y2={y0 - mu * nx} stroke={W(0.5)} strokeDasharray="4 6" /></g>
    <L x={X(N) + 20} y={y0 - mu * N + 10} s="μ·n" size={50} a="start" c={POS} o={rp(t, 1.2)} />
    <L x={X(N) + 20} y={y0 - sg * Math.sqrt(N) + 30} s="σ·√n" size={50} a="start" c="#fff" o={rp(t, 1.2)} />
  </Svg>;
};

// 13 · usually — the coin's scoreboard: a ring of past duels, crowns pop on the coin; on "video" a play triangle
export const Score: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 320; const N = 12; const win = rp(t, b[0], 0.6); const vid = rp(t, b[1], 0.5, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.15)} strokeWidth={2} strokeDasharray="4 10" />
    {Array.from({ length: N }, (_, k) => { const a = -Math.PI / 2 + (k / N) * Math.PI * 2; const [x, y] = P(cx, cy, R, a); const e = rp(t, 0.05 + k * 0.08, 0.4); const lost = k === 4 || k === 9; const crown = lost ? 0 : Math.max(rp(t, 1.0 + k * 0.17, 0.4), c01(win * 3 - k * 0.15));
      return <g key={k} opacity={e} transform={`translate(${x},${y})`}>
        <circle r={54} fill="rgba(4,9,13,0.55)" stroke={crown > 0 ? C.peach : W(0.35)} strokeWidth={crown > 0 ? 3 : 1.5} />
        <ellipse cx={-14} rx={20} ry={30} fill="none" stroke={C.peach} strokeWidth={3} />
        <g opacity={lerp(1, 0.3, crown)}><line x1={22} x2={22} y1={-30} y2={30} stroke={POS} strokeWidth={2} /><rect x={13} y={-18} width={18} height={34} rx={3} fill={POS} /></g>
        {lost && <circle r={54} fill="none" stroke={POS} strokeWidth={3} opacity={rp(t, 1.0 + k * 0.17, 0.4)} />}
        <g opacity={crown} transform={`translate(-14,${-52 - 10 * crown})`}><path d="M-20,8 L-20,-10 L-10,0 L0,-14 L10,0 L20,-10 L20,8 Z" fill={GOLD} /></g>
      </g>; })}
    <g opacity={1 - vid}><CoinG x={cx} y={cy} r={140} t={t} spin={3} /></g>
    <g opacity={vid} transform={`translate(${cx},${cy}) scale(${lerp(0.6, 1, vid)})`}><circle r={150} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} /><path d="M-45,-70 L80,0 L-45,70 Z" fill="#fff" /></g>
  </Svg>;
};

export const Fisher: React.FC<{ t: number }> = ({ t }) => <PersonHero slug="ronald-fisher" name="Ronald Fisher" role="permutation test" year={`${SRC.fisher}`} t={t} />;
void TEAL;
