// Carry · 03_machine — cash + carry legs, perp vs spot volume, futures converging at expiry, F = S·e^{rT}, a century of carry,
// T → ∞, 1993 → 2013 → 2016 timeline, BitMEX's lemniscate, the exchange constellation, the leash, the 8-hour clock, sign flip, damped spring.
import React from "react";
import { Svg, L, Hero, P, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C } from "../../gpt2/figs/A01";
import { rng } from "../../gpt2/hooks";
import { SRC } from "../data";
const GOLD = "#E9C77B", TEAL = "#7FD1D9";
const LIN = (x: number) => x;
const pulse = (t: number, k = 1.1) => (t * k) % 1;
const Coin: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => <g opacity={o}><circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={W30} strokeWidth={1.5} /><L x={x} y={y + r * 0.34} s="₿" size={r * 0.95} c="#fff" w={500} /></g>;
const Inf: React.FC<{ x: number; y: number; s: number; e?: number; col?: string; sw?: number }> = ({ x, y, s, e = 1, col = C.peach, sw = 5 }) => {
  const pts = Array.from({ length: 121 }, (_, i) => { const a = (i / 120) * Math.PI * 2; const d = 1 + Math.sin(a) ** 2; return [x + (s * Math.cos(a)) / d, y + (s * Math.sin(a) * Math.cos(a)) / d] as const; });
  return <path d={poly(pts)} fill="none" stroke={col} strokeWidth={sw} pathLength={1} strokeDasharray={`${e} 1`} strokeLinecap="round" />; };

// ── name / funding — the two legs: +1 coin (cash) and −1 perp (carry) on a level beam; funding drips to the hedger
export const TwoLegs: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, by = 560; const lv = rp(t, b[0] - 0.4, 1.0, EIO); const tilt = (1 - lv) * 14 * Math.cos(t * 2.4); const fund = rp(t, b[1] - 0.3, 0.6);
  const [lx, ly] = [cx - Math.cos((tilt * Math.PI) / 180) * 420, by - Math.sin((tilt * Math.PI) / 180) * 420], [rx, ry] = [cx + Math.cos((tilt * Math.PI) / 180) * 420, by + Math.sin((tilt * Math.PI) / 180) * 420];
  return <Svg>
    <path d={`M${cx - 50},${by + 150} L${cx},${by + 10} L${cx + 50},${by + 150} Z`} fill="none" stroke={W55} strokeWidth={2} opacity={rp(t, 0.1)} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={4} opacity={rp(t, 0.1)} />
    <g opacity={rp(t, 0.2)}><Coin x={lx} y={ly - 110} r={90} /><L x={lx} y={ly + 70} s="+1 spot" size={34} c={POS} /><L x={lx} y={ly - 240} s="cash" size={40} c="#fff" w={300} /></g>
    <g opacity={rp(t, 0.5)}><circle cx={rx} cy={ry - 110} r={90} fill="none" stroke={C.peach} strokeWidth={3} /><Inf x={rx} y={ry - 110} s={62} e={rp(t, 0.5, 0.9, EIO)} /><L x={rx} y={ry + 70} s="−1 perp" size={34} c={NEG} /><L x={rx} y={ry - 240} s="carry" size={40} c="#fff" w={300} /></g>
    <g opacity={lv}><Hero x={cx} y={by + 230} s="Δ = 0" size={70} a="middle" c={C.peach} /></g>
    {/* funding: payments travel from the perp to the middle */}
    {fund > 0 && Array.from({ length: 6 }, (_, k) => { const ph = pulse(t * 0.9 + k / 6, 1); const x = lerp(rx - 90, cx, ph), y = ry - 110 - Math.sin(ph * Math.PI) * 170; return <circle key={k} cx={x} cy={y} r={9} fill={GOLD} opacity={fund * (1 - ph * 0.4)} />; })}
    <g opacity={fund}><Tag x={cx} y={290} s="funding" bg={GOLD} size={32} /></g>
  </Svg>;
};

// ── product / notbtc / perp — traded volume as areas: the perp disc swallows the spot disc (shape only)
export const VolumeDiscs: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const g = rp(t, 0.2, 1.6, EIO); const nb = rp(t, b[0], 0.6); const pp = rp(t, b[1] - 0.2, 1.2, EIO); const Rs = 150, Rp = lerp(150, 340, pp);
  const sx = lerp(720, 520, pp), px = lerp(1200, 1180, pp), cy = 520;
  return <Svg>
    {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={px} cy={cy} r={Rp * (0.4 + k * 0.15) * g} fill="none" stroke={C.peach} strokeOpacity={0.12 + k * 0.05} strokeWidth={1.5} />)}
    <circle cx={px} cy={cy} r={Rp * g} fill="rgba(242,211,190,0.12)" stroke={C.peach} strokeWidth={3} />
    <Inf x={px} y={cy} s={Rp * 0.5 * g} e={1} sw={6} />
    <circle cx={sx} cy={cy} r={Rs * g} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth={3} opacity={1 - nb * 0.5} />
    <Coin x={sx} y={cy} r={70 * g} o={1 - nb * 0.5} />
    <g opacity={nb}><path d={`M${sx - 120},${cy + 120} L${sx + 120},${cy - 120}`} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${nb} 1`} /></g>
    <L x={sx} y={cy + Rs * g + 60} s="spot" size={34} c="#fff" o={g} />
    <L x={px} y={cy + Rp * g + 60} s="perpetual" size={38} c={C.peach} o={g} />
    <g opacity={pp}><Tag x={px} y={cy - Rp - 50} s="most traded" size={30} /></g>
  </Svg>;
};

// ── future / expiry — a contract on a price: spot wanders, the future rides above it, the expiry date T is fixed
const SPOT = (() => { const q = rng(1601); let v = 0; const raw = Array.from({ length: 200 }, () => (v += nrm(q) * 0.05)); return raw.map((_, i) => { let s = 0, c = 0; for (let k = -4; k <= 4; k++) { const j = i + k; if (j >= 0 && j < raw.length) { s += raw[j]; c++; } } return s / c; }); })();
export const Contract: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, xT = 1500, yM = 540; const X = (u: number) => lerp(x0, xT, u); const n = SPOT.length; const run = rp(t, 0.1, 2.2, LIN);
  const S = (i: number) => yM - SPOT[i] * 220; const F = (i: number) => S(i) - 140 * (1 - i / (n - 1)) * (1 + 0.2 * Math.sin(i * 0.2));
  const k = Math.max(2, Math.floor(run * n * 0.78)); const sp = Array.from({ length: k }, (_, i) => [X(i / (n - 1)), S(i)] as const), fp = Array.from({ length: k }, (_, i) => [X(i / (n - 1)), F(i)] as const);
  const tl = rp(t, b[1], 0.6, EIO); const last = sp[sp.length - 1], lastF = fp[fp.length - 1];
  return <Svg>
    <line x1={x0} x2={1700} y1={800} y2={800} stroke={W55} strokeWidth={2} />
    <L x={x0} y={850} s="today" size={28} o={rp(t, 0.2)} />
    <path d={smoothPath(sp)} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={smoothPath(fp)} fill="none" stroke={C.peach} strokeWidth={4} opacity={rp(t, b[0] - 0.3)} />
    {Array.from({ length: 14 }, (_, j) => { const i = Math.floor(((j + 0.5) / 14) * (k - 1)); return <line key={j} x1={X(i / (n - 1))} x2={X(i / (n - 1))} y1={S(i)} y2={F(i)} stroke={C.peach} strokeOpacity={0.25 * rp(t, b[0])} />; })}
    <circle cx={last[0]} cy={last[1]} r={9} fill="#fff" /><L x={last[0] + 22} y={last[1] + 34} s="S" a="start" size={38} c="#fff" w={300} />
    <g opacity={rp(t, b[0] - 0.3)}><circle cx={lastF[0]} cy={lastF[1]} r={9} fill={C.peach} /><L x={lastF[0] + 22} y={lastF[1] - 8} s="F" a="start" size={38} c={C.peach} w={300} /></g>
    <g opacity={tl}><line x1={xT} x2={xT} y1={800} y2={lerp(800, 220, tl)} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" />
      <rect x={xT - 40} y={160} width={80} height={76} rx={10} fill="none" stroke={GOLD} strokeWidth={3} /><line x1={xT - 40} x2={xT + 40} y1={182} y2={182} stroke={GOLD} strokeWidth={3} />
      <L x={xT} y={226} s="T" size={36} c={GOLD} w={500} /><L x={xT} y={850} s="expiry" size={28} c={GOLD} /></g>
  </Svg>;
};

// ── settle / glue — several expiries; each future is pulled into the spot path at its own T (F_T = S_T); springs between them shrink
export const Converge: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700, yM = 540; const n = SPOT.length; const X = (i: number) => lerp(x0, x1, i / (n - 1)); const S = (i: number) => yM - SPOT[i] * 220;
  const Ts = [0.45, 0.7, 0.95].map((u) => Math.floor(u * (n - 1))); const run = rp(t, 0.1, b[0] + 0.4, LIN); const k = Math.max(2, Math.floor(run * n)); const glue = rp(t, b[1] - 0.3, 0.6);
  const cols = [GOLD, C.peach, TEAL];
  return <Svg>
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), S(i)] as const))} fill="none" stroke="#fff" strokeWidth={4} />
    {Ts.map((T, j) => { const gap = 90 + j * 60; const F = (i: number) => S(i) - gap * Math.pow(1 - i / T, 1.0) * (1 + 0.15 * Math.sin(i * 0.3 + j)); const kk = Math.min(k, T + 1); const fp = Array.from({ length: kk }, (_, i) => [X(i), F(i)] as const); const met = k > T;
      return <g key={j}>
        {fp.length > 1 && <path d={smoothPath(fp)} fill="none" stroke={cols[j]} strokeWidth={3} opacity={0.9} />}
        <line x1={X(T)} x2={X(T)} y1={810} y2={200} stroke={cols[j]} strokeOpacity={0.35} strokeDasharray="6 8" />
        <L x={X(T)} y={850} s={`T${"₁₂₃"[j]}`} size={30} c={cols[j]} />
        {met && <g><circle cx={X(T)} cy={S(T)} r={11} fill={cols[j]} /><circle cx={X(T)} cy={S(T)} r={11 + 30 * pulse(t + j * 0.3)} fill="none" stroke={cols[j]} opacity={1 - pulse(t + j * 0.3)} /></g>}
        {/* springs between F and S */}
        {glue > 0 && Array.from({ length: 4 }, (_, q) => { const i = Math.floor((q + 0.5) / 4 * T); if (i >= kk) return null; const ya = S(i), yb = F(i); const m = 8; const zz = Array.from({ length: m + 1 }, (_, z) => [X(i) + (z % 2 ? 9 : -9) * (z > 0 && z < m ? 1 : 0), lerp(yb, ya, z / m)] as const);
          return <path key={q} d={poly(zz)} fill="none" stroke={cols[j]} strokeWidth={1.6} opacity={glue * 0.8} />; })}
      </g>; })}
    <g opacity={rp(t, b[0] * 0.6)}><Hero x={960} y={190} s="F(T) = S(T)" size={80} a="middle" c="#fff" /></g>
  </Svg>;
};

// ── parity / carry — F = S·e^{rT}: the futures term structure; the gap is interest accrued until delivery
export const Parity: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1500, yb = 760, y1 = 230; const X = (T: number) => lerp(x0, x1, T / 5); const Y = (f: number) => lerp(yb, y1, (f - 1) / 0.5);
  const rs = [0.03, 0.05, 0.08]; const draw = rp(t, 0.2, 1.4, EIO); const gap = rp(t, b[0] - 0.3, 0.8); const intr = rp(t, b[1] - 0.2, 1.8, LIN); const dl = rp(t, b[2] - 0.2, 0.6);
  const curve = (r: number) => Array.from({ length: 101 }, (_, i) => { const T = (i / 100) * 5 * draw; return [X(T), Y(Math.exp(r * T))] as const; });
  const r = rs[1]; const Tm = 5 * draw;
  return <Svg>
    <line x1={x0} x2={x1 + 40} y1={Y(1)} y2={Y(1)} stroke="#fff" strokeWidth={3} />
    <L x={x0 - 20} y={Y(1) + 10} s="S" a="end" size={38} c="#fff" w={300} />
    <line x1={x0} x2={x0} y1={yb + 10} y2={y1 - 30} stroke={W30} />
    <L x={x1 + 40} y={yb + 50} s="T →" a="end" size={30} />
    {rs.map((rr, j) => <path key={rr} d={poly(curve(rr))} fill="none" stroke={j === 1 ? C.peach : W30} strokeWidth={j === 1 ? 5 : 2} />)}
    {/* the basis gap, filled by interest steps */}
    {gap > 0 && <path d={`${poly(curve(r))} L${X(Tm)},${Y(1)} L${x0},${Y(1)} Z`} fill={C.peach} opacity={0.1 * gap} />}
    {intr > 0 && Array.from({ length: 20 }, (_, k) => { const T0 = (k / 20) * 5, T1 = ((k + 1) / 20) * 5; if (k / 20 > intr) return null; return <path key={k} d={`M${X(T0)},${Y(Math.exp(r * T0))} H${X(T1)} V${Y(Math.exp(r * T1))}`} fill="none" stroke={GOLD} strokeWidth={2.5} />; })}
    <g opacity={gap}><path d={`M${X(4.2)},${Y(1) - 8} V${Y(Math.exp(r * 4.2)) + 8}`} stroke={C.peach} strokeWidth={3} /><path d={`M${X(4.2) - 10},${Y(1) - 18} l10,10 l10,-10 M${X(4.2) - 10},${Y(Math.exp(r * 4.2)) + 18} l10,-10 l10,10`} fill="none" stroke={C.peach} strokeWidth={3} />
      <L x={X(4.2) + 24} y={(Y(1) + Y(Math.exp(r * 4.2))) / 2 + 10} s="basis" a="start" size={30} c={C.peach} /></g>
    <g opacity={rp(t, 0.5)}><Hero x={1250} y={190} s="F = S·e" size={84} a="end" c="#fff" /><text x={1252} y={140} fontFamily="Geist" fontSize={46} fill={C.peach} fontWeight={400}>rT</text></g>
    <g opacity={intr > 0 ? 1 : 0}><Tag x={X(2)} y={Y(Math.exp(r * 2)) - 70} s="interest" bg={GOLD} size={28} /></g>
    {dl > 0 && <g opacity={dl} transform={`translate(${X(5)},${Y(Math.exp(r * 5))})`}><rect x={-26} y={-26} width={52} height={52} rx={6} fill="none" stroke={GOLD} strokeWidth={3} /><path d="M-26,-6 H26 M0,-26 V-6" stroke={GOLD} strokeWidth={2} /><L x={0} y={-48} s="delivery" size={28} c={GOLD} /></g>}
  </Svg>;
};

// ── classic — a century of cash and carry: buy the commodity, store it, deliver it; a 100-tick ring sweeps
export const Century: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 520, R = 300; const sweep = rp(t, b[1] - 1.6, 1.8, EIO); const cyc = rp(t, b[0] - 0.3, 0.6); const nodes = [["buy", -Math.PI / 2], ["store", Math.PI / 6], ["deliver", (5 * Math.PI) / 6]] as const;
  return <Svg>
    {Array.from({ length: 100 }, (_, k) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2; const on = k / 100 <= sweep; const [ax, ay] = P(cx, cy, R + 40, a), [bx, by] = P(cx, cy, R + (k % 10 ? 54 : 70), a); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke={on ? C.peach : "#fff"} strokeOpacity={on ? 0.9 : 0.18} strokeWidth={k % 10 ? 1.6 : 3} />; })}
    <circle cx={cx} cy={cy} r={R - 120} fill="none" stroke={W15} strokeDasharray="3 9" />
    {nodes.map(([s, a], i) => { const [x, y] = P(cx, cy, R - 120, a); const e = rp(t, 0.2 + i * 0.25, 0.5); return <g key={s} opacity={e}>
      <circle cx={x} cy={y} r={62} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.5} />
      {i === 0 && <g transform={`translate(${x},${y})`}>{[-18, 0, 18].map((dx) => <path key={dx} d={`M${dx},28 C${dx - 4},4 ${dx + 4},-10 ${dx},-30`} stroke={GOLD} strokeWidth={4} fill="none" />)}{[-18, 0, 18].map((dx) => <ellipse key={`e${dx}`} cx={dx} cy={-24} rx={6} ry={12} fill={GOLD} />)}</g>}
      {i === 1 && <g transform={`translate(${x},${y})`}><path d="M-34,30 V-6 L0,-30 L34,-6 V30 Z" fill="none" stroke={GOLD} strokeWidth={3.5} /><rect x={-14} y={6} width={28} height={24} fill="none" stroke={GOLD} strokeWidth={2.5} /></g>}
      {i === 2 && <g transform={`translate(${x},${y})`}><ellipse cx={0} cy={-26} rx={24} ry={7} fill="none" stroke={GOLD} strokeWidth={3} /><path d="M-24,-26 V26 A24 7 0 0 0 24,26 V-26" fill="none" stroke={GOLD} strokeWidth={3} /><line x1={-24} x2={24} y1={0} y2={0} stroke={GOLD} strokeWidth={2} /></g>}
      <L x={x} y={y + 100} s={s} size={30} c="#fff" />
    </g>; })}
    {/* the cycle arrows */}
    {cyc > 0 && [0, 1, 2].map((i) => { const a0 = nodes[i][1] + 0.42, a1 = nodes[(i + 1) % 3][1] - 0.42 + (i === 2 ? Math.PI * 2 : 0); const pts = Array.from({ length: 30 }, (_, k) => P(cx, cy, R - 120, lerp(a0, a1, k / 29)));
      return <path key={i} d={poly(pts)} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${c01(cyc * 3 - i)} 1`} />; })}
    {cyc > 0 && (() => { const a = -Math.PI / 2 + t * 1.6; const [x, y] = P(cx, cy, R - 120, a); return <circle cx={x} cy={y} r={10} fill={C.peach} />; })()}
    <g opacity={rp(t, b[1] - 0.2)}><Hero x={cx} y={cy + 30} s="100+" size={110} a="middle" c={C.peach} /><L x={cx} y={cy + 80} s="years" size={30} /></g>
  </Svg>;
};

// ── never — the perpetual: the expiry line slides away to infinity, the gap never has to close
export const NeverExpires: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 260, yM = 540; const slide = rp(t, b - 0.3, 1.4, EIO); const xT = lerp(1300, 2400, slide); const n = SPOT.length; const X = (i: number) => lerp(x0, 1700, i / (n - 1));
  const S = (i: number) => yM - SPOT[i] * 220; const run = rp(t, 0.1, 2.4, LIN); const k = Math.max(2, Math.floor(run * n));
  const P_ = (i: number) => S(i) - 100 - 70 * Math.sin(i * 0.06);
  return <Svg>
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), S(i)] as const))} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), P_(i)] as const))} fill="none" stroke={C.peach} strokeWidth={4} />
    <line x1={xT} x2={xT} y1={820} y2={220} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" opacity={1 - slide * 0.6} />
    <L x={Math.min(xT, 1700)} y={200} s={slide > 0.5 ? "T → ∞" : "T"} size={44} c={GOLD} a={slide > 0.5 ? "end" : "middle"} />
    <g opacity={slide}><Inf x={960} y={890} s={70} e={rp(t, b, 1.0, EIO)} /></g>
    <L x={X(k - 1) + 24} y={P_(k - 1) + 12} s="perp" a="start" size={30} c={C.peach} o={rp(t, 0.5)} />
    <L x={X(k - 1) + 24} y={S(k - 1) + 12} s="spot" a="start" size={30} c="#fff" o={rp(t, 0.5)} />
  </Svg>;
};

// ── nobel / nobel2 — the timeline 1993 → 2013 (Nobel) → 2016 (BitMEX)
export const Timeline: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, y = 560; const X = (yr: number) => lerp(x0, x1, (yr - 1990) / 30); const a1 = rp(t, b[0] - 0.2, 1.4, EIO); const a2 = rp(t, b[1] - 0.3, 0.8, EIO);
  const arcP = (ya: number, yb: number, h: number, e: number) => { const xa = X(ya), xb = X(yb); const pts = Array.from({ length: 41 }, (_, i) => { const u = (i / 40) * e; return [lerp(xa, xb, u), y - Math.sin(u * Math.PI) * h] as const; }); return poly(pts); };
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W55} strokeWidth={2} />
    {Array.from({ length: 31 }, (_, k) => <line key={k} x1={X(1990 + k)} x2={X(1990 + k)} y1={y} y2={y + (k % 10 ? 10 : 22)} stroke={W55} />)}
    {[1990, 2000, 2010, 2020].map((yr) => <L key={yr} x={X(yr)} y={y + 60} s={`${yr}`} size={24} />)}
    <g opacity={rp(t, 0.1)}><circle cx={X(SRC.shiller)} cy={y} r={14} fill={C.peach} /><Hero x={X(SRC.shiller)} y={y - 60} s={`${SRC.shiller}`} size={72} a="middle" c={C.peach} /><Inf x={X(SRC.shiller)} y={y + 130} s={46} e={rp(t, 0.2, 1.0, EIO)} sw={4} /></g>
    {a1 > 0 && <path d={arcP(SRC.shiller, SRC.shillerNobel, 260, a1)} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" />}
    <g opacity={c01(a1 * 2 - 1)}><circle cx={X(SRC.shillerNobel)} cy={y} r={14} fill={GOLD} /><Hero x={X(SRC.shillerNobel)} y={y - 60} s={`${SRC.shillerNobel}`} size={72} a="middle" c={GOLD} />
      <L x={(X(SRC.shiller) + X(SRC.shillerNobel)) / 2} y={y - 280} s="20 years" size={32} c={GOLD} /></g>
    {a2 > 0 && <g opacity={a2}><circle cx={X(SRC.bitmex)} cy={y} r={14} fill="#fff" /><Hero x={X(SRC.bitmex) + 30} y={y + 150} s={`${SRC.bitmex}`} size={72} c="#fff" /></g>}
  </Svg>;
};

// ── bitmex — the perpetual becomes a crypto product: the lemniscate with trades orbiting on it
export const Lemniscate: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 560, s = 440; const e = rp(t, 0.2, 1.4, EIO); const live = rp(t, b - 0.3, 0.6);
  return <Svg>
    {[0.6, 0.8, 1.0, 1.2].map((k, i) => <g key={k} opacity={0.18 + i * 0.05}><Inf x={cx} y={cy} s={s * k} e={e} col={i === 2 ? C.peach : "#fff"} sw={i === 2 ? 6 : 1.5} /></g>)}
    {live > 0 && Array.from({ length: 40 }, (_, k) => { const a = ((t * 0.35 + k / 40) % 1) * Math.PI * 2; const d = 1 + Math.sin(a) ** 2; const x = cx + (s * Math.cos(a)) / d, y = cy + (s * Math.sin(a) * Math.cos(a)) / d;
      return <circle key={k} cx={x} cy={y} r={k % 2 ? 7 : 5} fill={k % 2 ? POS : NEG} opacity={live * 0.9} />; })}
    <g opacity={rp(t, 0.6)}><Hero x={cx} y={cy + 330} s={`${SRC.bitmex}`} size={84} a="middle" c="#fff" /></g>
  </Svg>;
};

// ── copied — almost every exchange lists them: a constellation of venues around the perpetual
export const Constellation: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 520; const q = rng(52); const N = 36; const spread = rp(t, b - 0.4, 1.4, LIN);
  const nodes = Array.from({ length: N }, (_, i) => { const a = i * 2.39996 + 0.3, r = 210 + Math.sqrt(i / N) * 220 + q() * 20; return { x: cx + Math.cos(a) * r * 1.5, y: cy + Math.sin(a) * r * 0.82, d: i / N }; });
  return <Svg>
    {nodes.map((n, i) => { const on = c01(spread * 1.3 - n.d) > 0; const e = rp(t, 0.1 + n.d * 0.4, 0.4); return <g key={i} opacity={e}>
      <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={on ? C.peach : W15} strokeOpacity={on ? 0.45 : 1} strokeWidth={on ? 1.6 : 1} />
      <circle cx={n.x} cy={n.y} r={on ? 12 : 8} fill={on ? C.peach : "#fff"} opacity={on ? 1 : 0.5} />
      {on && <Inf x={n.x} y={n.y} s={9} sw={2} col="#0A0A0A" />}
    </g>; })}
    <circle cx={cx} cy={cy} r={86} fill="rgba(4,9,13,0.75)" stroke={C.peach} strokeWidth={3} />
    <Inf x={cx} y={cy} s={58} />
  </Svg>;
};

// ── leash / pay — with no expiry the perp drifts; a leash (the funding payment) ties it back to spot
export const Leash: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1600; const n = 160; const X = (i: number) => lerp(x0, x1, i / (n - 1)); const lsh = rp(t, b[0] - 0.3, 0.7, EIO); const pay = rp(t, b[1] - 0.2, 0.6);
  const S = (i: number) => 560 - SPOT[i] * 180; const drift = (i: number) => 230 * Math.sin((i / n) * 2.2) * (i / n) * (1 - lsh * 0.45 * c01((i / n - 0.55) * 3));
  const run = rp(t, 0.1, 2.0, LIN); const k = Math.max(2, Math.floor(run * n)); const Pp = (i: number) => S(i) - drift(i);
  const ex = X(k - 1), es = S(k - 1), ep = Pp(k - 1);
  const zig = Array.from({ length: 15 }, (_, z) => [ex + 60 + (z % 2 ? 16 : -16) * (z > 0 && z < 14 ? 1 : 0), lerp(ep, es, z / 14)] as const);
  return <Svg>
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), S(i)] as const))} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={smoothPath(Array.from({ length: k }, (_, i) => [X(i), Pp(i)] as const))} fill="none" stroke={C.peach} strokeWidth={4} />
    <circle cx={ex} cy={es} r={10} fill="#fff" /><circle cx={ex} cy={ep} r={10} fill={C.peach} />
    <L x={ex - 20} y={es + 50} s="spot" a="end" size={30} c="#fff" />
    <L x={ex - 20} y={ep - 30} s="perp" a="end" size={30} c={C.peach} />
    {lsh > 0 && <g opacity={lsh}><path d={`M${ex},${ep} H${ex + 60}`} stroke={GOLD} strokeWidth={3} /><path d={`M${ex},${es} H${ex + 60}`} stroke={GOLD} strokeWidth={3} /><path d={poly(zig)} fill="none" stroke={GOLD} strokeWidth={3.5} /></g>}
    {pay > 0 && Array.from({ length: 4 }, (_, j) => { const ph = pulse(t + j / 4, 0.9); return <circle key={j} cx={ex + 60} cy={lerp(ep, es, ph)} r={9} fill={GOLD} opacity={pay * (1 - ph * 0.5)} />; })}
    <g opacity={pay}><Tag x={ex + 160} y={(ep + es) / 2 - 70} s="funding" bg={GOLD} size={30} /></g>
    <g opacity={rp(t, 0.6) * (1 - lsh)}><L x={1500} y={210} s="no T" size={40} c={GOLD} /></g>
  </Svg>;
};

// ── eight — the 8-hour clock: a 24-hour dial, a hand sweeping, a payment pulse at 00 / 08 / 16
export const EightClock: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 760, cy = 520, R = 280; const h = (t * 9) % 24; const a = -Math.PI / 2 + (h / 24) * Math.PI * 2; const side = rp(t, b - 0.2, 0.6);
  const lastPay = Math.floor(h / 8) * 8; const since = (h - lastPay) / 9; // seconds since the last payment tick
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    {Array.from({ length: 24 }, (_, k) => { const aa = -Math.PI / 2 + (k / 24) * Math.PI * 2; const big = k % 8 === 0; const [x0, y0] = P(cx, cy, R - (big ? 36 : 16), aa), [x1, y1] = P(cx, cy, R, aa); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={big ? GOLD : W55} strokeWidth={big ? 5 : 2} />; })}
    {[0, 8, 16].map((k) => { const aa = -Math.PI / 2 + (k / 24) * Math.PI * 2; const [x, y] = P(cx, cy, R + 50, aa); const [px, py] = P(cx, cy, R, aa); const hot = k === lastPay; return <g key={k}>
      <L x={x} y={y + 12} s={`${String(k).padStart(2, "0")}:00`} size={32} c={GOLD} />
      {hot && <circle cx={px} cy={py} r={14 + since * 120} fill="none" stroke={GOLD} strokeWidth={3} opacity={c01(1 - since * 1.6)} />}
      <circle cx={px} cy={py} r={hot ? 14 : 9} fill={GOLD} /></g>; })}
    {/* elapsed sector since the last payment */}
    <path d={`M${cx},${cy} L${P(cx, cy, R - 50, -Math.PI / 2 + (lastPay / 24) * Math.PI * 2)[0]},${P(cx, cy, R - 50, -Math.PI / 2 + (lastPay / 24) * Math.PI * 2)[1]} A${R - 50} ${R - 50} 0 0 1 ${P(cx, cy, R - 50, a)[0]},${P(cx, cy, R - 50, a)[1]} Z`} fill={GOLD} opacity={0.12} />
    <line x1={cx} y1={cy} x2={P(cx, cy, R - 40, a)[0]} y2={P(cx, cy, R - 40, a)[1]} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={12} fill="#fff" />
    <g opacity={rp(t, 0.3)}><Hero x={1280} y={420} s="8h" size={150} c={GOLD} /><L x={1290} y={480} s="× 3 / day" a="start" size={36} c="#fff" /></g>
    <g opacity={side}><circle cx={1310} cy={640} r={40} fill="none" stroke={POS} strokeWidth={3} /><circle cx={1620} cy={640} r={40} fill="none" stroke={NEG} strokeWidth={3} />
      {Array.from({ length: 3 }, (_, j) => { const ph = pulse(t + j / 3, 1.2); return <circle key={j} cx={lerp(1350, 1580, ph)} cy={640} r={7} fill={GOLD} />; })}
      <path d="M1560,628 l20,12 l-20,12" fill="none" stroke={GOLD} strokeWidth={3} /></g>
  </Svg>;
};

// ── above / longs / below / shorts — the premium (perp − spot) swings; its sign decides who pays whom
export const SignFlip: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1300, y0 = 560; const n = 200; const X = (i: number) => lerp(x0, x1, i / (n - 1)); const flipU = c01((b[1] + 0.1) / (b[2] + 1.6)); // fraction of the path where it flips
  const prem = (i: number) => { const u = i / (n - 1); const sgn = u < flipU ? 1 : -1; return sgn * (90 + 40 * Math.sin(u * 23)) * Math.sin(Math.PI * c01(u < flipU ? u / flipU : (u - flipU) / (1 - flipU))); };
  const run = rp(t, 0.1, b[2] + 1.6, LIN); const k = Math.max(2, Math.floor(run * n)); const cur = prem(k - 1); const above = cur >= 0;
  const pp = Array.from({ length: k }, (_, i) => [X(i), y0 - prem(i)] as const); const cx = 1580;
  const lp = rp(t, b[0] - 0.4, 0.5) * (above ? 1 : 0), sp = rp(t, b[2] - 0.4, 0.5) * (above ? 0 : 1);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke="#fff" strokeWidth={3} /><L x={x0 - 20} y={y0 + 10} s="spot" a="end" size={28} c="#fff" />
    <path d={`${poly(pp)} L${pp[pp.length - 1][0]},${y0} L${x0},${y0} Z`} fill={POS} opacity={0.0} />
    {pp.slice(1).map(([x, y], i) => i % 3 ? null : <line key={i} x1={x} x2={x} y1={y0} y2={y} stroke={y < y0 ? POS : NEG} strokeOpacity={0.35} strokeWidth={2} />)}
    <path d={smoothPath(pp)} fill="none" stroke={C.peach} strokeWidth={4} />
    <circle cx={pp[pp.length - 1][0]} cy={pp[pp.length - 1][1]} r={10} fill={C.peach} />
    <L x={x0 - 20} y={y0 - 140} s="perp > spot" a="end" size={24} c={POS} o={rp(t, 0.3)} />
    <L x={x0 - 20} y={y0 + 160} s="perp < spot" a="end" size={24} c={NEG} o={rp(t, b[1] - 0.2)} />
    {/* who pays whom */}
    <g transform={`translate(${cx},${y0})`}>
      <circle cy={-180} r={70} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={3} /><L x={0} y={-170} s="longs" size={32} c={POS} />
      <circle cy={180} r={70} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3} /><L x={0} y={190} s="shorts" size={32} c={NEG} />
      {lp > 0 && Array.from({ length: 4 }, (_, j) => { const ph = pulse(t + j / 4, 1.1); return <circle key={j} cx={0} cy={lerp(-100, 100, ph)} r={10} fill={GOLD} opacity={lp} />; })}
      {sp > 0 && Array.from({ length: 4 }, (_, j) => { const ph = pulse(t + j / 4, 1.1); return <circle key={j} cx={0} cy={lerp(100, -100, ph)} r={10} fill={GOLD} opacity={sp} />; })}
      <path d={above ? "M-14,84 l14,16 l14,-16" : "M-14,-84 l14,-16 l14,16"} fill="none" stroke={GOLD} strokeWidth={3} opacity={Math.max(lp, sp)} />
      <L x={-110} y={10} s="$" size={44} c={GOLD} o={Math.max(lp, sp)} />
    </g>
  </Svg>;
};

// ── spring / pull — a damped oscillator: x(t) = A·e^{−γt}·cos ωt pulls the perp to spot; the phase portrait spirals into 0
export const Spring: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ax = 520, ay = 520; const g = 0.55, w = 5.2; const pull = rp(t, b[0] - 0.2, 0.9, EIO); const tr = Math.max(0, t - b[0] - 0.9); const A = lerp(80, 230, pull);
  const x = t < b[0] + 0.9 ? lerp(80 * Math.cos(t * w) * Math.exp(-g * t), A, pull) : A * Math.exp(-g * tr) * Math.cos(w * tr);
  const my = ay + x; const coils = 16; const top = 230;
  const zz = Array.from({ length: coils + 1 }, (_, i) => [ax + (i % 2 ? 28 : -28) * (i > 0 && i < coils ? 1 : 0), lerp(top, my - 40, i / coils)] as const);
  const F = -x; const fa = rp(t, b[1] - 0.2, 0.5);
  // phase portrait: (x, v/w) trace from the release
  const pc = [1380, 520]; const ps = 1.05; const trail = Array.from({ length: 160 }, (_, i) => { const s = (i / 159) * tr; return [pc[0] + A * Math.exp(-g * s) * Math.cos(w * s) * ps, pc[1] + (A * Math.exp(-g * s) * (g * Math.cos(w * s) + w * Math.sin(w * s)) / w) * ps] as const; });
  return <Svg>
    <line x1={ax - 120} x2={ax + 120} y1={top} y2={top} stroke={W55} strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={ax - 110 + i * 30} x2={ax - 90 + i * 30} y1={top} y2={top - 20} stroke={W30} />)}
    <line x1={ax - 260} x2={ax + 260} y1={ay} y2={ay} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" /><L x={ax - 270} y={ay + 10} s="spot" a="end" size={30} c="#fff" />
    <path d={poly(zz)} fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={ax} cy={my} r={40} fill="rgba(242,211,190,0.2)" stroke={C.peach} strokeWidth={4} /><Inf x={ax} y={my} s={24} sw={3} />
    <L x={ax + 70} y={my + 10} s="perp" a="start" size={30} c={C.peach} />
    {Math.abs(x) > 8 && <g opacity={fa}><path d={`M${ax - 120},${my} V${my + F * 0.9}`} stroke={GOLD} strokeWidth={6} /><path d={`M${ax - 134},${my + F * 0.9 - Math.sign(F) * 16} l14,${Math.sign(F) * 16} l14,${-Math.sign(F) * 16}`} fill="none" stroke={GOLD} strokeWidth={5} /></g>}
    {/* braces for x */}
    <L x={ax + 70} y={(my + ay) / 2 + 10} s="x" a="start" size={34} c="#fff" o={c01(Math.abs(x) / 40)} />
    <g opacity={rp(t, 0.3)}><text x={960} y={190} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={58} fill="#fff">ẍ = −k·x − γ·ẋ</text></g>
    {/* phase portrait */}
    <g opacity={rp(t, b[0] + 0.6)}>
      <line x1={pc[0] - 280} x2={pc[0] + 280} y1={pc[1]} y2={pc[1]} stroke={W30} /><line x1={pc[0]} x2={pc[0]} y1={pc[1] - 280} y2={pc[1] + 280} stroke={W30} />
      <L x={pc[0] + 290} y={pc[1] + 10} s="x" a="start" size={30} /><L x={pc[0]} y={pc[1] - 296} s="ẋ" size={30} />
      {trail.length > 1 && tr > 0 && <path d={smoothPath(trail)} fill="none" stroke={C.peach} strokeWidth={3} />}
      {tr > 0 && <circle cx={trail[trail.length - 1][0]} cy={trail[trail.length - 1][1]} r={9} fill={C.peach} />}
      <circle cx={pc[0]} cy={pc[1]} r={7} fill="#fff" />
    </g>
  </Svg>;
};
