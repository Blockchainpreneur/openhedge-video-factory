// 11_trading — native 1920×1080 figures for the opening (0 → "trades") and the ending ("large" → end)
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { SRC, TICKS, MKTS10 } from "../data";
import { Svg, L, Big, P, arc, W, gauss, draw, LIN } from "./A05";

type F = { t: number; b?: number[] };

// 1 · Lab test vs real test: a calibration diagram (bits) gives way to a dollar ledger
export const LabReal: React.FC<F> = ({ t, b = [2.55] }) => {
  const x0 = 220, s = 460, y0 = 800; const q = rng(4); const pts = Array.from({ length: 12 }, (_, i) => { const p = (i + 0.5) / 12; return [p, c01(p + gauss(q) * 0.025)] as const; });
  const real = rp(t, b[0], 0.7, EIO); const pnl = React.useMemo(() => { const r = rng(17); const o = [0]; for (let i = 1; i < 70; i++) o.push(o[i - 1] + gauss(r) * 1.0 - 0.18); return o; }, []);
  const k = Math.floor(rp(t, b[0] + 0.2, 1.7, LIN) * 69); const rx0 = 1080, rw = 640, ry = 340; const pmin = Math.min(...pnl), pmax = Math.max(...pnl, 0.1); const sc = Math.min(480 / -pmin, 200 / pmax); const RX = (i: number) => rx0 + (i / 69) * rw, RY = (v: number) => ry - v * sc;
  return <Svg>
    <g opacity={lerp(1, 0.35, real)}>
      <line x1={x0} x2={x0 + s} y1={y0} y2={y0} stroke={W(0.45)} /><line x1={x0} x2={x0} y1={y0} y2={y0 - s} stroke={W(0.45)} />
      {draw(`M${x0},${y0} L${x0 + s},${y0 - s}`, rp(t, 0.1, 0.8, EIO), W(0.6), 2, { strokeDasharray: undefined })}
      {pts.map(([p, f], i) => <circle key={i} cx={x0 + p * s} cy={y0 - f * s} r={9} fill={TEAL} opacity={rp(t, 0.3 + i * 0.05)} />)}
      <L x={x0 + s / 2} y={y0 + 50} s="predicted p" size={26} /><L x={x0 - 20} y={y0 - s - 20} s="observed" size={26} a="start" />
      <Tag x={x0 + s / 2} y={y0 - s - 70} s="lab · bits" bg={TEAL} size={28} /></g>
    <g opacity={real}>
      {draw(`M${x0 + s + 60},${y0 - s / 2} L${rx0 - 50},${ry}`, real, "#fff", 3)}
      <line x1={rx0} x2={rx0 + rw} y1={ry} y2={ry} stroke={W(0.45)} /><L x={rx0 - 14} y={ry + 9} s="$0" a="end" size={26} />
      <path d={pnl.slice(0, k + 1).map((v, i) => `${i ? "H" + RX(i) + " V" + RY(v) : "M" + RX(0) + "," + RY(v)}`).join(" ")} fill="none" stroke={NEG} strokeWidth={3.5} />
      <circle cx={RX(k)} cy={RY(pnl[k])} r={9} fill="#fff" />
      <Tag x={rx0 + rw / 2} y={ry - 220} s="real · $" bg={C.peach} size={28} /></g>
  </Svg>;
};

// 2 · Only the most confident calls: the distribution of |p − ½|, cut at its 99th percentile
export const TopPct: React.FC<F> = ({ t, b = [3.65] }) => {
  const x0 = 260, x1 = 1460, yB = 780, nb = 60; const dens = (u: number) => Math.exp(-u * 4.2) * (1 - Math.exp(-u * 40)); const vals = Array.from({ length: nb }, (_, i) => dens((i + 0.5) / nb));
  const mx = Math.max(...vals); const cum = vals.reduce((a: number[], v) => [...a, (a[a.length - 1] ?? 0) + v], []); const tot = cum[nb - 1]; const q99 = cum.findIndex((c) => c / tot >= 0.99);
  const fill = rp(t, 0.1, 1.6, LIN) * nb; const sweep = rp(t, 1.8, b[0] - 1.8, EIO) * q99; const cut = rp(t, b[0], 0.5, EIO); const bw = (x1 - x0) / nb;
  return <Svg>
    {vals.map((v, i) => { const on = c01(fill - i); const tail = i >= q99; const h = (v / mx) * 500 * on; return <rect key={i} x={x0 + i * bw + 2} y={yB - Math.max(h, tail ? 6 * on : 0)} width={bw - 4} height={Math.max(h, tail ? 6 * on : 0)} rx={3} fill={tail && cut > 0 ? C.peach : "#fff"} opacity={tail ? 0.95 : lerp(0.75, 0.2, cut)} />; })}
    <line x1={x0} x2={x1} y1={yB + 2} y2={yB + 2} stroke={W(0.45)} /><L x={x0} y={yB + 46} s="0" size={26} /><L x={x1} y={yB + 46} s="½" size={30} /><L x={(x0 + x1) / 2} y={yB + 80} s="confidence |p − ½|" size={26} />
    <g opacity={rp(t, 1.8, 0.4)}><line x1={x0 + sweep * bw} x2={x0 + sweep * bw} y1={yB} y2={yB - 560} stroke={GOLD} strokeWidth={3} /><L x={x0 + sweep * bw} y={yB - 576} s={`${Math.round((sweep / q99) * 99)}th pct`} c={GOLD} size={30} /></g>
    <g opacity={cut}><Tag x={x0 + q99 * bw + 130} y={yB - 120} s="top 1%" bg={C.peach} size={34} /><Big x={1540} y={420} s="1%" size={170} c={C.peach} /><L x={1548} y={480} s="most confident calls" a="start" size={28} /></g>
  </Svg>;
};

// 3 · No peeking: the cut-off is measured on 2025, then carried unchanged into the locked 2026
export const Threshold: React.FC<F> = ({ t }) => {
  const x0 = 300, x1 = 1400; const xs = Array.from({ length: 80 }, (_, i) => i / 79); const d = (u: number, s: number) => Math.exp(-u * s) * (1 - Math.exp(-u * 40)); const qx = 0.78;
  const row = (y: number, col: string, s: number, e: number) => <g opacity={e}><path d={`${smoothPath(xs.map((u) => [x0 + u * (x1 - x0), y - d(u, s) * 260] as const))} L${x1},${y} L${x0},${y} Z`} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={3} /><line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.4)} /></g>;
  const ln = rp(t, 0.8, 0.6, EIO), carry = rp(t, 1.5, 0.9, EIO); const X = x0 + qx * (x1 - x0);
  return <Svg>
    {row(430, LILAC, 4.2, rp(t, 0, 0.6))}{row(800, C.peach, 4.6, rp(t, 0.3, 0.6))}
    <Tag x={x0 - 120} y={340} s="2025" bg={LILAC} size={30} /><Tag x={x0 - 120} y={710} s="2026" bg={C.peach} size={30} o={rp(t, 0.3)} />
    <line x1={X} x2={X} y1={430} y2={430 - 300 * ln} stroke={GOLD} strokeWidth={4} />
    <line x1={X} x2={X} y1={440} y2={lerp(440, 800, carry)} stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" />
    <path d={`M${X - 14},${lerp(440, 800, carry) - 18} L${X},${lerp(440, 800, carry)} L${X + 14},${lerp(440, 800, carry) - 18}`} fill="none" stroke={GOLD} strokeWidth={4} opacity={carry} />
    <L x={X + 20} y={140} s="99th pct · set on 2025" c={GOLD} size={30} a="start" o={ln} />
    <g opacity={carry} transform={`translate(${x1 + 160} 640)`}><path d="M -26 0 L -26 -30 A 26 26 0 0 1 26 -30 L 26 0" fill="none" stroke="#fff" strokeWidth={7} /><rect x={-38} y={-4} width={76} height={58} rx={12} fill="#fff" /><circle cy={20} r={7} fill="#0A1418" /></g>
    <L x={x1 + 160} y={740} s="no peeking" c="#fff" size={28} o={carry} />
  </Svg>;
};

// 4 · One micro contract, held one minute: entry ▲/▼, a one-minute box, exit
export const OneContract: React.FC<F> = ({ t, b = [2.16] }) => {
  const n = 40, x0 = 200, x1 = 1500; const cs = TICKS.slice(0, n).reduce((a: number[], v) => [...a, (a[a.length - 1] ?? 0) + v], []); const mn = Math.min(...cs), mxv = Math.max(...cs);
  const X = (i: number) => x0 + (i / n) * (x1 - x0), Y = (v: number) => 760 - ((v - mn) / (mxv - mn)) * 480; const bw = (x1 - x0) / n;
  const trades = [[6, 1], [13, -1], [21, 1], [29, -1], [35, 1]] as const; const dr = rp(t, 0, 1.4, LIN) * n; const hold = rp(t, b[0], 1.0, LIN);
  return <Svg>
    {TICKS.slice(0, n).map((v, i) => { if (i > dr) return null; const o = i ? cs[i - 1] : 0, c = cs[i]; const up = c >= o; return <g key={i}><line x1={X(i) + bw / 2} x2={X(i) + bw / 2} y1={Y(Math.max(o, c)) - 8} y2={Y(Math.min(o, c)) + 8} stroke={up ? POS : NEG} strokeWidth={1.5} opacity={0.6} /><rect x={X(i) + 4} y={Y(Math.max(o, c))} width={bw - 8} height={Math.max(2, Math.abs(Y(o) - Y(c)))} rx={2} fill={up ? POS : NEG} opacity={0.55} /></g>; })}
    {trades.map(([i, s], k) => { const e = rp(t, 0.5 + k * 0.3, 0.4, EIO); const pe = i ? cs[i - 1] : 0, px = cs[i]; const win = (px - pe) * s > 0; const ye = Y(pe), yx = Y(px);
      return <g key={k} opacity={e}><rect x={X(i)} y={Math.min(ye, yx) - 30} width={bw} height={Math.abs(ye - yx) + 60} fill={win ? POS : NEG} fillOpacity={0.12} stroke={W(0.7)} strokeWidth={1.5} strokeDasharray="4 4" />
        <path d={s > 0 ? `M${X(i) - 22},${ye + 12} L${X(i) - 8},${ye - 12} L${X(i) + 6},${ye + 12} Z` : `M${X(i) - 22},${ye - 12} L${X(i) - 8},${ye + 12} L${X(i) + 6},${ye - 12} Z`} fill={s > 0 ? POS : NEG} />
        <circle cx={X(i) + bw} cy={yx} r={6} fill="#fff" /><L x={X(i) + bw / 2} y={Math.min(ye, yx) - 44} s={s > 0 ? "buy 1" : "sell 1"} c={s > 0 ? POS : NEG} size={24} /></g>; })}
    <g opacity={rp(t, b[0] - 0.2, 0.4)} transform="translate(1680 360)"><circle r={110} fill="none" stroke={W(0.2)} strokeWidth={10} /><path d={arc(0, 0, 110, -Math.PI / 2, -Math.PI / 2 + hold * Math.PI * 2 - 0.0001)} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => { const [a1, b1] = P((i / 12) * Math.PI * 2, 128, 0, 0), [a2, b2] = P((i / 12) * Math.PI * 2, 138, 0, 0); return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={W(0.5)} />; })}
      <L x={0} y={16} s={`${Math.round(hold * 60)} s`} c="#fff" size={52} /></g>
    <Tag x={1680} y={560} s="1 micro" size={30} o={rp(t, 0.3)} />
  </Svg>;
};

// 5 · Eight markets: K₈ on a decagon; the two bond futures are left out
export const EightMkts: React.FC<F> = ({ t }) => {
  const cx = 760, cy = 500, R = 320; const pos = MKTS10.map((_, i) => P(-Math.PI / 2 + (i / 10) * Math.PI * 2, R, cx, cy)); const out = rp(t, 1.0, 0.6, EIO);
  const chords: React.ReactNode[] = []; let k = 0; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const e = rp(t, 0.2 + k * 0.03, 0.4, EIO); k++; chords.push(<path key={`${i}-${j}`} d={`M${pos[i][0]},${pos[i][1]} Q${cx},${cy} ${lerp(pos[i][0], pos[j][0], e)},${lerp(pos[i][1], pos[j][1], e)}`} fill="none" stroke={C.peach} strokeOpacity={0.35} strokeWidth={1.6} />); }
  return <Svg>
    {chords}
    {MKTS10.map((m, i) => { const bond = i >= 8; const [x, y] = pos[i]; const [lx, ly] = P(-Math.PI / 2 + (i / 10) * Math.PI * 2, R + 62, cx, cy);
      return <g key={m} opacity={bond ? lerp(1, 0.35, out) : 1}><circle cx={x} cy={y} r={30} fill={bond ? "none" : C.peach} fillOpacity={0.9} stroke={bond ? NEG : C.peach} strokeWidth={3} /><L x={lx} y={ly + 10} s={m} c={bond ? NEG : "#fff"} size={32} w={500} />
        {bond && <path d={`M${x - 24},${y - 24} L${x + 24},${y + 24} M${x + 24},${y - 24} L${x - 24},${y + 24}`} stroke={NEG} strokeWidth={5} opacity={out} strokeLinecap="round" />}</g>; })}
    <Big x={1300} y={460} s="8" size={220} c={C.peach} /><L x={1430} y={460} s="/ 10" a="start" size={60} c={W(0.6)} />
    <L x={1306} y={540} s="markets · bonds out" a="start" size={30} o={out} />
  </Svg>;
};

// 6 · The cost of a round trip: one tick of slippage in, one tick out, then $1.22 commission
export const TickLadder: React.FC<F> = ({ t, b = [1.35, 2.16] }) => {
  const lx = 560, ly = 500, step = 58; const Y = (k: number) => ly - k * step; const sIn = rp(t, 0.2, 0.6, EIO), sOut = rp(t, b[0], 0.6, EIO), com = rp(t, b[1], 0.6, EIO);
  const bars = [[sIn, "1 tick", NEG], [sOut, "1 tick", NEG], [com, "$1.22", GOLD]] as const;
  return <Svg>
    {Array.from({ length: 11 }, (_, i) => { const k = i - 5; return <g key={k}><line x1={lx - 180} x2={lx + 180} y1={Y(k)} y2={Y(k)} stroke={W(k === 0 ? 0.7 : 0.18)} strokeWidth={k === 0 ? 2 : 1} /><L x={lx - 200} y={Y(k) + 9} s={k === 0 ? "mid" : `${k > 0 ? "+" : ""}${k}`} a="end" size={24} o={0.8} /></g>; })}
    <g opacity={sIn}><circle cx={lx - 70} cy={Y(0)} r={12} fill={W(0.6)} /><path d={`M${lx - 70},${Y(0) - 14} L${lx - 70},${lerp(Y(0), Y(1), sIn) + 14}`} stroke={NEG} strokeWidth={4} /><circle cx={lx - 70} cy={lerp(Y(0), Y(1), sIn)} r={14} fill={POS} /><L x={lx - 70} y={Y(1) - 30} s="buy fills" c={POS} size={26} /></g>
    <g opacity={sOut}><circle cx={lx + 70} cy={Y(1)} r={12} fill={W(0.6)} /><path d={`M${lx + 70},${Y(1) + 14} L${lx + 70},${lerp(Y(1), Y(0), sOut) - 14}`} stroke={NEG} strokeWidth={4} /><circle cx={lx + 70} cy={lerp(Y(1), Y(0), sOut)} r={14} fill={NEG} /><L x={lx + 70} y={Y(0) + 46} s="sell fills" c={NEG} size={26} /></g>
    {bars.map(([e, s, col], i) => { const by = 760 - i * 150; return <g key={i} opacity={c01(e * 3)}><rect x={1100} y={by - 110 * e} width={140} height={110 * e} rx={10} fill={col} opacity={0.85} transform={`translate(0 ${-i * 0})`} /><L x={1270} y={by - 45} s={s} c={col} size={40} a="start" /></g>; })}
    <L x={1100} y={830} s="per round trip" a="start" size={28} o={rp(t, 0.4)} />
    <g opacity={com} transform={`translate(1700 ${lerp(150, 330, com)})`}><circle r={60} fill={GOLD} /><circle r={46} fill="none" stroke="#0A0A0A" strokeOpacity={0.3} strokeWidth={3} /><L x={0} y={14} s="$" c="#0A0A0A" size={50} w={500} /></g>
  </Svg>;
};

// 7 · The large model lost less: −$37,791 against −$53,122
export const LargeLoss: React.FC<F> = ({ t, b = [1.98] }) => {
  const xr = 1500, W2 = 1150; const X = (v: number) => xr + (v / 53122) * W2; const m = rp(t, 0.1, 0.9, EIO), l = rp(t, b[0] - 0.4, 1.0, EIO);
  return <Svg>
    <line x1={xr} x2={xr} y1={250} y2={760} stroke={W(0.6)} strokeWidth={2} /><L x={xr} y={800} s="$0" size={28} c="#fff" />
    <rect x={X(SRC.net * m)} y={330} width={xr - X(SRC.net * m)} height={110} rx={14} fill={NEG} opacity={0.85} />
    <L x={xr + 30} y={400} s="medium" a="start" size={32} c={NEG} />
    <Big x={X(SRC.net) - 10} y={310} s={`−$${fmt(Math.round(-SRC.net * m))}`} size={70} c={NEG} />
    <rect x={X(SRC.large * l)} y={560} width={xr - X(SRC.large * l)} height={110} rx={14} fill={GOLD} opacity={0.9} />
    <L x={xr + 30} y={630} s="large" a="start" size={32} c={GOLD} />
    <Big x={X(SRC.large) - 10} y={540} s={`−$${fmt(Math.round(-SRC.large * l))}`} size={70} c={GOLD} o={c01(l * 3)} />
    <g opacity={rp(t, b[0] + 1.0)}><line x1={X(SRC.net)} x2={X(SRC.net)} y1={450} y2={720} stroke={W(0.5)} strokeDasharray="5 6" /><path d={`M${X(SRC.net)},${700} L${X(SRC.large)},${700}`} stroke="#fff" strokeWidth={3} /><L x={(X(SRC.net) + X(SRC.large)) / 2} y={745} s={`$${fmt(SRC.large - SRC.net)} less`} c="#fff" size={30} /></g>
  </Svg>;
};

// 8 · Confident less often: each model's 2026 confidence vs its own 2025 cut-off; the large model's tail is thinner
export const FewerCalls: React.FC<F> = ({ t, b = [1.62, 3.69] }) => {
  const x0 = 300, x1 = 1300; const xs = Array.from({ length: 90 }, (_, i) => i / 89); const qx = 0.55; const X = (u: number) => x0 + u * (x1 - x0);
  const dens = (u: number, s: number) => Math.exp(-u * s) * (1 - Math.exp(-u * 40)) * s / 4; const tailA = (s: number) => xs.filter((u) => u >= qx).reduce((a, u) => a + dens(u, s), 0);
  const sh = rp(t, b[0], 0.6, EIO); const cmp = rp(t, b[1], 0.7, EIO);
  const row = (y: number, col: string, s: number, lab: string, k: number) => { const e = rp(t, 0.1 + k * 0.3, 0.6, EIO); const pts = xs.map((u) => [X(u), y - dens(u, s) * 230 * e] as const); const tail = pts.filter((_, i) => xs[i] >= qx);
    return <g key={lab}><path d={`${smoothPath(pts)} L${x1},${y} L${x0},${y} Z`} fill={col} fillOpacity={0.15} stroke={col} strokeWidth={3} />
      {tail.length > 1 && <path d={`${smoothPath(tail)} L${x1},${y} L${tail[0][0]},${y} Z`} fill={col} opacity={0.85 * sh} />}
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.4)} /><Tag x={x0 - 110} y={y - 60} s={lab} bg={col} size={28} /></g>; };
  const rM = Math.sqrt(tailA(4.2)) * 60, rL = Math.sqrt(tailA(7.5)) * 60;
  return <Svg>
    {row(450, NEG, 4.2, "medium", 0)}{row(810, GOLD, 7.5, "large", 1)}
    <line x1={X(qx)} x2={X(qx)} y1={150} y2={830} stroke="#fff" strokeWidth={2.5} strokeDasharray="8 7" /><L x={X(qx)} y={130} s="each model's 2025 cut-off" c="#fff" size={26} />
    <L x={X(0)} y={870} s="less sure" a="start" size={26} /><L x={X(1)} y={870} s="more sure" a="end" size={26} />
    <g opacity={cmp}><circle cx={1580} cy={360} r={rM} fill={NEG} opacity={0.85} /><circle cx={1580} cy={680} r={rL} fill={GOLD} opacity={0.9} />
      <L x={1580} y={360 + rM + 44} s="trades" size={28} c={NEG} /><L x={1580} y={680 + rL + 44} s="fewer trades" size={28} c={GOLD} /></g>
    <L x={1460} y={150} s="area ∼ P(conf > q)" c={W(0.85)} size={30} a="start" o={sh} />
  </Svg>;
};

// 9 · Its only edge was doubt: binary entropy H(p); the large model sits nearer the top
export const Doubt: React.FC<F> = ({ t }) => {
  const x0 = 360, x1 = 1260, yB = 800, H0 = 520; const Hf = (p: number) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p))); const X = (p: number) => x0 + p * (x1 - x0), Y = (h: number) => yB - h * H0;
  const dr = rp(t, 0, 0.8, EIO); const pm = 0.5 + 0.17 * rp(t, 0.5, 0.6, EIO), pl = 0.5 + 0.07 * rp(t, 0.7, 0.6, EIO);
  return <Svg>
    <line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W(0.45)} /><line x1={x0} x2={x0} y1={yB} y2={yB - H0 - 30} stroke={W(0.45)} />
    <L x={x0} y={yB + 46} s="0" size={28} /><L x={X(0.5)} y={yB + 46} s="½" size={30} c="#fff" /><L x={x1} y={yB + 46} s="1" size={28} /><L x={x0 - 18} y={Y(1) + 9} s="1 bit" a="end" size={26} /><L x={x1 + 20} y={yB + 10} s="p" a="start" size={30} c="#fff" />
    {draw(smoothPath(Array.from({ length: 101 }, (_, i) => [X(i / 100), Y(Hf(i / 100))] as const)), dr, "#fff", 4)}
    {[[pm, NEG, "medium"], [pl, GOLD, "large"]].map(([p, col, lab], i) => { const pp = p as number; return <g key={i} opacity={rp(t, 0.5 + i * 0.2)}><line x1={X(pp)} x2={X(pp)} y1={yB} y2={Y(Hf(pp))} stroke={col as string} strokeDasharray="4 6" strokeWidth={2} /><circle cx={X(pp)} cy={Y(Hf(pp))} r={14} fill={col as string} />
      <L x={X(pp) + (i ? -24 : 24)} y={Y(Hf(pp)) - 24} s={lab as string} c={col as string} size={30} a={i ? "end" : "start"} /></g>; })}
    <L x={1380} y={420} s="H = −Σ p log p" c="#fff" size={52} a="start" o={rp(t, 0.2)} />
    <Big x={1380} y={600} s="doubt" size={120} c={GOLD} o={rp(t, 1.1)} />
  </Svg>;
};
