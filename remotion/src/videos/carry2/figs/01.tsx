// Carry v2 · 01_cold — the 30-second hook: 8-hour clock, a million traders, the bill stream, the unread receipt, the dollar,
// seven years, Bitcoin's −77 % dive vs the glowing flat line, depth gauge −1.2 %, seven green years, fees, the greedy twin, the offer, the plug.
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL, GOLD } from "../../gpt2/hooks";
import { Offer } from "../story";
import { SRC } from "../data";

export const LIN = (x: number) => x;
/** ease-out-back: overshoots then settles (the "explodes into place" feel). */
export const BACK = (x: number) => { const s = 2.2; const y = x - 1; return 1 + (s + 1) * y * y * y + s * y * y; };
export const pct = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
/** Glow filter in user space (works for perfectly flat lines too). */
export const Glow: React.FC<{ id: string; s?: number }> = ({ id, s = 8 }) => <filter id={id} filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
  <feGaussianBlur stdDeviation={s} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>;
const noise = (t: number, k = 1) => Math.sin(t * 61.7 * k) * Math.sin(t * 23.1 + k);

/** THE DOLLAR (motif): a coin with its balance. `flip` = rotation about the vertical axis (rad); `glitch` 0..1 = the unstable twin. */
export const Coin: React.FC<{ x: number; y: number; r?: number; t: number; s?: string; col?: string; flip?: number; glitch?: number; o?: number; size?: number; glow?: number }> = ({ x, y, r = 90, t, s = "$1.00", col = C.peach, flip = 0, glitch = 0, o = 1, size, glow = 0 }) => {
  const sx = Math.cos(flip); const fs = size ?? r * 0.4; const face = sx >= 0 ? s : "$";
  const body = (dx: number, dy: number, c: string, op: number, k: string) => <g key={k} transform={`translate(${x + dx},${y + dy}) scale(${Math.max(0.03, Math.abs(sx))},1)`} opacity={op}>
    <circle r={r + 18 + glow * 10 * Math.sin(t * 6)} fill="none" stroke={c} strokeOpacity={0.22 + glow * 0.4} strokeWidth={1.5 + glow * 2} />
    <circle r={r} fill={c} fillOpacity={0.13 + glow * 0.12} stroke={c} strokeWidth={3.5} />
    <circle r={r * 0.82} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 7" transform={`rotate(${t * 50})`} />
    <text y={fs * 0.36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={fs} fontWeight={400} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{face}</text>
  </g>;
  const n1 = noise(t, 1), n2 = noise(t, 2.3); const flick = ((Math.floor(t * 30) * 7919) % 13) < 6;
  return <g opacity={o}>
    {glitch > 0 && body(glitch * 26 * n1, glitch * 6 * n2, TEAL, 0.4 * glitch, "g1")}
    {glitch > 0 && body(-glitch * 20 * n2, -glitch * 4 * n1, "#fff", 0.28 * glitch, "g2")}
    {body(glitch * 6 * n2, 0, col, 1, "m")}
    {glitch > 0 && flick && [0, 1, 2].map((k) => { const q = rng(Math.floor(t * 30) * 3 + k + 7); q(); const yy = y + (q() - 0.5) * r * 1.8; const hh = 5 + q() * 14; const ox = (q() - 0.5) * 60 * glitch;
      return <rect key={k} x={x - r + ox} y={yy} width={r * 2} height={hh} fill={col} opacity={0.55 * glitch} />; })}
  </g>;
};

/** Rolling integer counter (odometer): the number slides up as it increments. */
export const Odo: React.FC<{ x: number; y: number; v: number; size: number; c?: string; a?: "start" | "middle" | "end"; f?: (n: number) => string; id: string }> = ({ x, y, v, size, c = "#fff", a = "middle", f = (n) => String(n), id }) => {
  const n = Math.floor(v), fr = v - n; const sh = size * 1.05;
  return <g><clipPath id={id}><rect x={x - 1200} y={y - size * 0.86} width={2400} height={size * 1.08} /></clipPath>
    <g clipPath={`url(#${id})`}><Hero x={x} y={y - fr * sh} s={f(n)} size={size} c={c} a={a} />{fr > 0.001 && <Hero x={x} y={y + (1 - fr) * sh} s={f(n + 1)} size={size} c={c} a={a} />}</g></g>;
};

const Check: React.FC<{ x: number; y: number; k: number; r?: number; c?: string }> = ({ x, y, k, r = 22, c = POS }) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`}>
  <circle r={r} fill={c} /><path d={`M${-r * 0.45},${r * 0.04} L${-r * 0.12},${r * 0.4} L${r * 0.5},${-r * 0.36}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ── 1 · "Every eight hours": a 24-hour dial, the hand sweeps a full day; on 08:00 / 16:00 / 24:00 the bill pulses out.
//      Outer ring: the year's 1,095 bills (3 × 365) tick in.
export const Clock8h: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470, R = 270, R2 = 372; const sw = c01((t - 0.08) / 1.0); const h = 24 * sw; const A = (hh: number) => -Math.PI / 2 + (hh / 24) * Math.PI * 2;
  const yr = rp(t, 0.05, 0.95, EIO); const nY = Math.floor(SRC.perYear * yr); const big = rp(t, 0, 0.45, BACK);
  const [ex, ey] = P(cx, cy, R, A(Math.min(23.999, h))); const sector = h > 0.01 ? `M${cx},${cy} L${cx},${cy - R} A${R} ${R} 0 ${h > 12 ? 1 : 0} 1 ${ex},${ey} Z` : "";
  return <Svg>
    <g transform={`translate(${cx},${cy}) scale(${0.6 + 0.4 * big}) translate(${-cx},${-cy})`}>
      {Array.from({ length: nY }, (_, k) => { const a = -Math.PI / 2 + (k / SRC.perYear) * Math.PI * 2; const [x0, y0] = P(cx, cy, R2, a), [x1, y1] = P(cx, cy, R2 + (k % 3 === 0 ? 22 : 12), a);
        return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.peach} strokeOpacity={k % 3 === 0 ? 0.8 : 0.4} strokeWidth={1.2} />; })}
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke={W30} strokeWidth={2} />
      {sector && <path d={sector} fill={C.peach} fillOpacity={0.12} />}
      {Array.from({ length: 24 }, (_, k) => { const maj = k % 8 === 0; const [x0, y0] = P(cx, cy, R - (maj ? 34 : 16), A(k)), [x1, y1] = P(cx, cy, R, A(k));
        return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={maj ? C.peach : W55} strokeWidth={maj ? 5 : 2} />; })}
      {[0, 8, 16].map((k) => { const [x, y] = P(cx, cy, R - 70, A(k)); return <L key={k} x={x} y={y + 10} s={`${String(k).padStart(2, "0")}:00`} size={28} c="#fff" />; })}
      {[8, 16, 24].map((hh) => { if (h < hh - 0.05) return null; const tk = Math.max(0, t - (0.08 + 1.0 * hh / 24)); const e = c01(tk / 0.6); const [x, y] = P(cx, cy, R, A(hh));
        return <g key={hh}><circle cx={x} cy={y} r={14} fill={C.peach} /><circle cx={x} cy={y} r={14 + 150 * e} fill="none" stroke={C.peach} strokeWidth={4} opacity={1 - e} /><circle cx={cx} cy={cy} r={R + 160 * e} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.5 * (1 - e)} /></g>; })}
      <line x1={P(cx, cy, 118, A(h))[0]} y1={P(cx, cy, 118, A(h))[1]} x2={P(cx, cy, R - 10, A(h))[0]} y2={P(cx, cy, R - 10, A(h))[1]} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={110} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.5} />
      <Hero x={cx} y={cy + 40} s="8h" size={118} a="middle" />
    </g>
    <g opacity={rp(t, 0.5)}><L x={P(cx, cy, R2 + 50, -Math.PI / 4)[0]} y={P(cx, cy, R2 + 50, -Math.PI / 4)[1]} s={`${nY.toLocaleString("en-US")} / yr`} a="start" size={34} c={C.peach} w={300} /></g>
    <g opacity={rp(t, 0.3)}><L x={P(cx, cy, R2 + 50, -3 * Math.PI / 4)[0]} y={P(cx, cy, R2 + 50, -3 * Math.PI / 4)[1]} s="× 3 / day" a="end" size={34} c="#fff" w={300} /></g>
  </Svg>;
};

// ── 2 · "millions of crypto traders": a phyllotaxis field of traders explodes outward into place; leverage tags light up.
const NT = 1300, GA = Math.PI * (3 - Math.sqrt(5));
export const TraderBurst: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470; const rot = t * 0.18; const front = rp(t, 0.02, 0.75, EIO) * 430;
  const tags: [number, string][] = [[310, `${SRC.lev[0]}×`], [760, `${SRC.lev[1]}×`], [1190, `${SRC.lev[2]}×`]];
  const pos = (i: number, e: number) => P(cx, cy, 11.6 * Math.sqrt(i + 1) * e, i * GA + rot);
  return <Svg>
    <circle cx={cx} cy={cy} r={front} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - rp(t, 0.5, 0.4)} />
    {Array.from({ length: NT }, (_, i) => { const e = rp(t, 0.02 + (i / NT) * 0.5, 0.5, BACK); if (e <= 0) return null; const [x, y] = pos(i, e); const long = i % 9 === 0, short = i % 37 === 5;
      return <circle key={i} cx={x} cy={y} r={long ? 5 : 3.3} fill={long ? POS : short ? NEG : "#fff"} opacity={long ? 0.95 : 0.7} />; })}
    {tags.map(([i, s], k) => { const e = rp(t, 0.45 + k * 0.12, 0.35, BACK); const [x, y] = pos(i, 1); const [tx, ty] = [[300, 250], [1630, 330], [1560, 780]][k];
      return <g key={s} opacity={c01(e)}><circle cx={x} cy={y} r={14} fill="none" stroke={POS} strokeWidth={3} /><line x1={x} y1={y} x2={tx} y2={ty} stroke={POS} strokeWidth={1.5} strokeDasharray="3 5" /><Tag x={tx} y={ty} s={s} bg={POS} size={30} /></g>; })}
  </Svg>;
};

// ── 3 · "traders pay": the field collapses onto a ring; every trader fires bill packets that spiral into one coin.
export const BillStream: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470, R = 410, N = 96; const ring = rp(t, 0, 0.35, EIO);
  const arrive = (w: number) => c01((t - 0.12 - w * 0.3 - 0.42) / 0.25);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W15} strokeWidth={1.5} strokeDasharray="2 8" />
    {Array.from({ length: N }, (_, j) => { const a = (j / N) * Math.PI * 2 + t * 0.12; const [x, y] = P(cx, cy, lerp(R * 0.5, R, ring), a); const long = j % 3 !== 1;
      const pk = [0, 1, 2].map((w) => { const p = c01((t - 0.12 - w * 0.3 - (j % 6) * 0.025) / 0.45); if (p <= 0 || p >= 1) return null;
        const at = (pp: number) => P(cx, cy, R * (1 - EIO(pp)) + 96 * EIO(pp), a + 1.1 * EIO(pp));
        const [hx, hy] = at(p), [qx, qy] = at(Math.max(0, p - 0.12));
        return <g key={w}><line x1={qx} y1={qy} x2={hx} y2={hy} stroke={long ? POS : C.peach} strokeWidth={3} strokeLinecap="round" opacity={0.75} /><circle cx={hx} cy={hy} r={4.5} fill="#fff" /></g>; });
      return <g key={j}><circle cx={x} cy={y} r={6} fill={long ? POS : "#fff"} opacity={0.9} />{pk}</g>; })}
    <Coin x={cx} y={cy} r={92} t={t} s="$" size={84} glow={Math.max(arrive(0), arrive(1)) * 0.8} o={rp(t, 0.05, 0.3)} />
    {[0, 1, 2].map((w) => { const e = arrive(w); return e > 0 && e < 1 ? <circle key={w} cx={cx} cy={cy} r={100 + 130 * e} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - e} /> : null; })}
    <g opacity={rp(t, 0.2)}><Tag x={300} y={170} s="longs" bg={POS} size={30} /><Tag x={1620} y={170} s={`${SRC.base8h.toFixed(2)}% / 8h`} size={30} /></g>
  </Svg>;
};

// ── 4 · "a bill they never read": a receipt unrolls, its 8-hour lines blur past; it stops on the yearly total 0.01 % × 3 × 365 = 10.95 %.
export const Receipt: React.FC<{ t: number; bRead: number }> = ({ t, bRead }) => {
  const x0 = 740, x1 = 1180, top = 110; const un = rp(t, 0, 0.55, EIO); const bot = top + 700 * un;
  const stop = rp(t, bRead, 0.5, EIO); const scroll = t < bRead ? t * 1400 : bRead * 1400 + (1 - Math.pow(1 - stop, 2)) * 300; const blur = (1 - stop) * 5;
  const zig = Array.from({ length: 23 }, (_, k) => `${k ? "L" : "M"}${lerp(x0, x1, k / 22)},${bot + (k % 2 ? 14 : 0)}`).join(" ");
  const rowH = 46; const first = Math.floor(scroll / rowH);
  const tot = rp(t, bRead - 0.25, 0.4, BACK);
  return <Svg>
    <defs><clipPath id="rc-clip"><rect x={x0} y={top} width={x1 - x0} height={Math.max(0, bot - top - 150)} /></clipPath>
      <filter id="rc-blur" filterUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><feGaussianBlur stdDeviation={`0 ${blur}`} /></filter></defs>
    <path d={`M${x0},${top} H${x1} V${bot} ${zig.replace("M", "L").split(" ").reverse().join(" ")} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />
    <path d={`M${x0},${top} V${bot}`} stroke="#fff" strokeWidth={2.5} />
    <path d={zig} fill="none" stroke="#fff" strokeWidth={2.5} />
    <g clipPath="url(#rc-clip)" filter="url(#rc-blur)">
      {Array.from({ length: 20 }, (_, k) => { const i = first + k; const y = top + 40 + k * rowH - (scroll % rowH); const hh = ["00:00", "08:00", "16:00"][i % 3];
        return <g key={i}><L x={x0 + 36} y={y} s={hh} a="start" size={26} c={W55} /><line x1={x0 + 150} x2={x1 - 150} y1={y - 8} y2={y - 8} stroke={W15} strokeDasharray="2 6" /><L x={x1 - 36} y={y} s={`${SRC.base8h.toFixed(2)}%`} a="end" size={26} c="#fff" /></g>; })}
    </g>
    {un > 0.75 && <g opacity={c01((un - 0.75) * 4)}>
      <line x1={x0 + 30} x2={x1 - 30} y1={bot - 140} y2={bot - 140} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
      <L x={(x0 + x1) / 2} y={bot - 96} s={`${SRC.base8h.toFixed(2)}% × ${SRC.perDay} × 365`} size={30} c="#fff" />
    </g>}
    <g opacity={c01(tot)} transform={`translate(${(x0 + x1) / 2},${bot - 30}) scale(${tot})`}><Hero x={0} y={0} s={`= ${SRC.baseApr.toFixed(2)}%`} size={64} c={C.peach} a="middle" /></g>
    {/* the unread side: the reader's eye is closed */}
    <g opacity={rp(t, 0.3)} transform="translate(1420,440)"><path d="M-80,0 Q0,-56 80,0 Q0,56 -80,0 Z" fill="none" stroke={W55} strokeWidth={3} /><circle r={20} fill="none" stroke={W55} strokeWidth={3} />
      <line x1={-90} y1={50} x2={90} y2={-50} stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${rp(t, bRead, 0.35) * 210} 999`} /></g>
    <g opacity={rp(t, 0.2)} transform="translate(500,440)"><circle r={70} fill="none" stroke={W30} strokeWidth={2} />{[0, 1, 2].map((k) => <line key={k} x1={0} y1={0} x2={P(0, 0, 56, -Math.PI / 2 + k * 2 * Math.PI / 3)[0]} y2={P(0, 0, 56, -Math.PI / 2 + k * 2 * Math.PI / 3)[1]} stroke={C.peach} strokeWidth={3} />)}<line x1={0} y1={0} x2={P(0, 0, 60, t * 9)[0]} y2={P(0, 0, 60, t * 9)[1]} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><L x={0} y={116} s="every 8h" size={28} c="#fff" /></g>
  </Svg>;
};

// ── 5 · "I tested sitting on the receiving end": the dollar flips in; the leveraged longs' payments start flowing into it.
const TEN = (() => { const q = rng(41); return Array.from({ length: 90 }, () => [200 + q() * 400, 250 + q() * 430, q()] as const); })();
export const DollarFlip: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 1290, cy = 470; const fl = rp(t, 0, 0.95, EIO); const flow = rp(t, b, 0.4);
  return <Svg>
    {TEN.map(([x, y, ph], i) => { const e = rp(t, 0.1 + ph * 0.4, 0.4, BACK); return <circle key={i} cx={x} cy={y} r={5.5} fill={POS} opacity={0.85 * c01(e)} transform={`translate(${(1 - c01(e)) * -60},0)`} />; })}
    <g opacity={rp(t, 0.3)}><Tag x={400} y={190} s="leveraged longs" bg={POS} size={30} /></g>
    {flow > 0 && TEN.filter((_, i) => i % 3 === 0).map(([x, y, ph], i) => { const p = ((t - b) * 1.15 + ph) % 1; const c1x = lerp(x, cx, 0.5), c1y = y, c2x = lerp(x, cx, 0.6), c2y = cy;
      const bz = (u: number) => { const m = 1 - u; return [m * m * m * x + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * (cx - 150), m * m * m * y + 3 * m * m * u * c1y + 3 * m * u * u * c2y + u * u * u * cy] as const; };
      const d = Array.from({ length: 24 }, (_, k) => bz(k / 23)); const [hx, hy] = bz(p);
      return <g key={i} opacity={flow}><path d={poly(d)} fill="none" stroke={POS} strokeOpacity={0.16} strokeWidth={1.5} /><circle cx={hx} cy={hy} r={5} fill="#fff" /><circle cx={hx} cy={hy} r={11} fill={POS} opacity={0.3} /></g>; })}
    {flow > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${cx - 230 + k * 24},${cy - 34} l26,34 l-26,34`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={flow * (0.35 + 0.65 * c01(Math.sin(t * 8 - k * 1.2)))} />)}
    <Coin x={cx} y={cy} r={150} t={t} flip={(1 - fl) * 6 * Math.PI} s="$1.00" size={74} glow={flow * (0.6 + 0.4 * Math.sin(t * 7))} o={c01(fl * 3)} />
    <g opacity={rp(t, b + 0.2)}><Tag x={cx} y={cy + 230} s="receiving end" size={30} /></g>
  </Svg>;
};

// ── 6 · "for seven years": seven year-orbits spring out around the dollar; the year odometer rolls 2019 → 2026.
export const SevenYears: React.FC<{ t: number }> = ({ t }) => {
  const cx = 720, cy = 470; const yrs = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"]; const v = 2019 + 7 * rp(t, 0.15, 1.15, EIO);
  return <Svg>
    {yrs.map((y, k) => { const R = 150 + k * 38; const e = rp(t, 0.05 + k * 0.09, 0.45, BACK); const a = -Math.PI / 2 + t * (2.6 / (1 + k * 0.4)) + k * 0.9; const [ox, oy] = P(cx, cy, R * c01(e), a);
      const lit = v >= 2020 + k;
      return <g key={y} opacity={c01(e)}><circle cx={cx} cy={cy} r={R * e} fill="none" stroke={lit ? C.peach : W30} strokeWidth={lit ? 2.4 : 1.5} />
        <circle cx={ox} cy={oy} r={lit ? 9 : 6} fill={lit ? C.peach : "#fff"} />
        <L x={cx} y={cy - R + 29} s={y} size={25} c={lit ? "#fff" : W55} /></g>; })}
    <Coin x={cx} y={cy} r={84} t={t} s="$1.00" size={42} glow={0.4} />
    <Odo id="sy-odo" x={1490} y={520} v={v} size={190} c="#fff" />
    <g opacity={rp(t, 0.4)}><L x={1490} y={280} s={SRC.start} size={34} c={W55} /></g>
    <g opacity={rp(t, 0.9)}><Tag x={1490} y={630} s="7 years" size={34} /></g>
  </Svg>;
};

// ── 7 · "Bitcoin crashed seventy-seven percent": ₿ slams in, its drawdown line dives; the counter spins to −77 %.
const BTC = (() => { const q = rng(777); const kn: [number, number][] = [[0, 0], [0.07, -6], [0.11, -2], [0.17, -22], [0.22, -9], [0.27, 0], [0.33, -14], [0.38, -38], [0.42, -30], [0.5, -62], [0.56, -77], [0.62, -64], [0.7, -48], [0.76, -58], [0.84, -36], [0.92, -44], [1, -30]];
  const n = 220; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1); let k = 0; while (k < kn.length - 2 && kn[k + 1][0] < u) k++; const [a, va] = kn[k], [b2, vb] = kn[k + 1]; const s = c01((u - a) / (b2 - a));
    const v = lerp(va, vb, (1 - Math.cos(Math.PI * s)) / 2) + (q() - 0.5) * 5 * (va < -2 || vb < -2 ? 1 : 0.2); return Math.max(-77, Math.min(0, v)); }); })();
const BTI = (() => { let m = 0, mi = 0; BTC.forEach((v, i) => { if (v < m) { m = v; mi = i; } }); BTC[mi] = -77; return mi; })();
const CX0 = 220, CX1 = 1700, CY0 = 230; const CY = (dd: number) => CY0 + (-dd / 80) * 590; const CXu = (u: number) => lerp(CX0, CX1, u);
const Axes: React.FC<{ o: number }> = ({ o }) => <g opacity={o}>{[0, -20, -40, -60, -80].map((v) => <g key={v}><line x1={CX0} x2={CX1} y1={CY(v)} y2={CY(v)} stroke={v === 0 ? W55 : W15} strokeWidth={v === 0 ? 2 : 1} strokeDasharray={v === 0 ? undefined : "4 10"} /><L x={CX0 - 20} y={CY(v) + 9} s={`${v === 0 ? "0" : `−${-v}`}%`} a="end" size={26} /></g>)}</g>;
export const Crash: React.FC<{ t: number }> = ({ t }) => {
  const n = BTC.length; const draw = rp(t, 0.3, 1.5, EIO); const kk = Math.max(2, Math.floor(draw * (n - 1)) + 1);
  const pts = BTC.slice(0, kk).map((v, i) => [CXu(i / (n - 1)), CY(v)] as const); const tip = pts[pts.length - 1]; 
  const hit = kk - 1 >= BTI; const tHit = 0.3 + 1.5 * 0.5; const shake = hit ? Math.exp(-(t - tHit) * 6) * 10 : 0; const [tx, ty] = [CXu(BTI / (n - 1)), CY(-77)];
  const slam = rp(t, 0, 0.55, EIO); const bx = lerp(960, 300, slam), by = lerp(470, 140, slam), bs = lerp(3.2, 1, slam);
  const area = `${poly(pts)} L${tip[0]},${CY0} L${CX0},${CY0} Z`;
  return <Svg>
    <defs><linearGradient id="cr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.05} /><stop offset="1" stopColor={NEG} stopOpacity={0.5} /></linearGradient></defs>
    <g transform={`translate(${shake * noise(t, 3)},${shake * noise(t, 5)})`}>
      <Axes o={rp(t, 0.15)} />
      <path d={area} fill="url(#cr-g)" />
      <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
      {!hit && draw > 0 && <g><circle cx={tip[0]} cy={tip[1]} r={8} fill="#fff" /><circle cx={tip[0]} cy={tip[1]} r={22} fill="none" stroke={NEG} strokeWidth={2} /></g>}
      {hit && <g><circle cx={tx} cy={ty} r={11} fill={NEG} />{[0, 0.18, 0.36].map((d) => { const e = c01((t - tHit - d) / 0.8); return e > 0 && e < 1 ? <circle key={d} cx={tx} cy={ty} r={12 + 220 * e} fill="none" stroke={NEG} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}
        <g transform={`translate(${tx + 36},${ty + 26}) scale(${rp(t, tHit, 0.4, BACK)})`}><Hero x={0} y={0} s="−77%" size={140} c={NEG} /></g></g>}
    </g>
    <g transform={`translate(${bx},${by}) scale(${bs})`}><circle r={44} fill="rgba(255,155,143,0.14)" stroke={NEG} strokeWidth={3} /><text y={17} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={50} fontWeight={500}>₿</text></g>
    <g opacity={slam}><L x={360} y={152} s="BTC" a="start" size={34} c={NEG} /></g>
  </Svg>;
};

// ── 8 · "This trade's worst moment": the crash fades to a ghost; the trade's line draws flat and glows. A scanner finds its worst point.
const TR = (() => { const q = rng(12); let w = 0; return Array.from({ length: 220 }, (_, i) => { w = Math.min(0, w * 0.88 + (q() - 0.55) * 0.22); return i === 6 ? -1.2 : Math.max(-1.0, w); }); })();
export const FlatGlow: React.FC<{ t: number; bWorst: number }> = ({ t, bWorst }) => {
  const n = TR.length; const dr = rp(t, 0.05, 0.6, EIO); const kk = Math.max(2, Math.floor(dr * (n - 1)) + 1); const ghost = 1 - rp(t, 0, 0.5) * 0.75;
  const trp = TR.slice(0, kk).map((v, i) => [CXu(i / (n - 1)), CY(v * 4)] as const); // ×4 so the wiggle is visible (labelled only at the exact −1.2 point)
  const sc = rp(t, bWorst, 0.6, EIO); const wi = Math.round(lerp(n - 1, 6, sc)); const [rx, ry] = [CXu(wi / (n - 1)), CY(TR[wi] * 4)]; const found = sc >= 1; const [wx, wy] = [CXu(6 / (n - 1)), CY(-1.2 * 4)];
  return <Svg>
    <defs><Glow id="fg-glow" s={9} /></defs>
    <Axes o={1} />
    <g opacity={ghost}><path d={poly(BTC.map((v, i) => [CXu(i / (n - 1)), CY(v)] as const))} fill="none" stroke={NEG} strokeWidth={3} /><L x={CXu(BTI / (n - 1)) + 30} y={CY(-77) + 12} s="−77%" a="start" size={44} c={NEG} w={300} /></g>
    <path d={poly(trp)} fill="none" stroke={POS} strokeWidth={6} strokeLinejoin="round" filter="url(#fg-glow)" />
    <circle cx={trp[trp.length - 1][0]} cy={trp[trp.length - 1][1]} r={10} fill="#fff" filter="url(#fg-glow)" />
    <g opacity={rp(t, 0.3)}><Tag x={CX1 - 110} y={CY0 - 56} s="this trade" bg={POS} size={30} /></g>
    {sc > 0 && !found && <g><circle cx={rx} cy={ry} r={20} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={rx} cy={ry} r={6} fill="#fff" /></g>}
    {found && <g><circle cx={wx} cy={wy} r={16} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={wx} cy={wy} r={16 + 50 * ((t * 1.4) % 1)} fill="none" stroke={POS} strokeWidth={2} opacity={1 - ((t * 1.4) % 1)} /><Tag x={wx + 30} y={wy + 70} s="worst" size={26} /></g>}
  </Svg>;
};

// ── 9 · "minus one point two": depth gauges — Bitcoin's −77 % well vs the trade's −1.2 % sliver, magnified ×15 in a lens.
export const Depth: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const top = 220, k = 7.4; const Yd = (d: number) => top + d * k; const lx0 = 840, lx1 = 1000, rx0 = 1180, rx1 = 1340;
  const L1 = rp(t, 0, 0.5, EIO) * 77; const r = rp(t, b, 0.6, EIO) * 1.2; const lens = rp(t, b - 0.2, 0.5, BACK);
  const lcx = 1590, lcy = 600, LR = 150; const zk = k * 15; const zy = (d: number) => lcy - 80 + d * zk;
  return <Svg>
    <defs><Glow id="dp-glow" s={7} /><clipPath id="dp-lens"><circle cx={lcx} cy={lcy} r={LR} /></clipPath></defs>
    {[0, 20, 40, 60, 80].map((d) => <g key={d}><line x1={300} x2={1380} y1={Yd(d)} y2={Yd(d)} stroke={d ? W15 : W55} strokeDasharray={d ? "4 10" : undefined} /><L x={285} y={Yd(d) + 9} s={d ? `−${d}%` : "0"} a="end" size={24} /></g>)}
    <rect x={lx0} y={top} width={lx1 - lx0} height={L1 * k} fill={NEG} opacity={0.55} /><rect x={lx0} y={top} width={lx1 - lx0} height={L1 * k} fill="none" stroke={NEG} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, j) => <line key={j} x1={lx0} x2={lx1} y1={top + L1 * k - j * 14 - ((t * 60) % 14)} y2={top + L1 * k - j * 14 - ((t * 60) % 14)} stroke="#fff" strokeOpacity={0.08} />)}
    <Hero x={lx0 - 30} y={Yd(77) + 10} s="−77%" size={120} c={NEG} a="end" />
    <rect x={rx0} y={top} width={rx1 - rx0} height={Math.max(2, r * k)} fill={POS} filter="url(#dp-glow)" />
    <Tag x={(lx0 + lx1) / 2} y={top - 50} s="BTC" bg={NEG} size={28} /><Tag x={(rx0 + rx1) / 2} y={top - 50} s="this trade" bg={POS} size={28} />
    <g opacity={rp(t, b - 0.1, 0.3)}><Hero x={rx1 + 40} y={top + 120} s={`−${r.toFixed(1)}%`} size={130} c={POS} /></g>
    {lens > 0 && <g opacity={c01(lens)}>
      <line x1={rx1} y1={top + 6} x2={lcx - LR * 0.75} y2={lcy - LR * 0.66} stroke={W55} strokeWidth={1.5} strokeDasharray="5 6" />
      <circle cx={lcx} cy={lcy} r={LR * lens} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
      <g clipPath="url(#dp-lens)">{[0, 1, 2].map((d) => <g key={d}><line x1={lcx - LR} x2={lcx + LR} y1={zy(d)} y2={zy(d)} stroke={d ? W15 : W55} strokeDasharray={d ? "3 8" : undefined} /><L x={lcx - LR + 40} y={zy(d) - 8} s={d ? `−${d}%` : "0"} size={24} c={W55} /></g>)}
        <rect x={lcx - 40} y={zy(0)} width={80} height={r * zk} fill={POS} opacity={0.85} /></g>
      <L x={lcx} y={lcy + LR + 40} s="×15" size={28} c="#fff" />
    </g>}
  </Svg>;
};

// ── 10 · "Every year positive": seven yearly bars burst up (exact net returns), each gets a check.
const YRS = SRC.years.slice(1) as [string, number][];
const BX0 = 360, BDX = 200, BYB = 760, BK = 15.5;
export const YearBurst: React.FC<{ t: number; still?: boolean }> = ({ t, still }) => <Svg>
  <line x1={BX0 - 120} x2={BX0 + 6 * BDX + 120} y1={BYB} y2={BYB} stroke={W55} strokeWidth={2} />
  {YRS.map(([y, v], i) => { const e = still ? 1 : rp(t, 0.05 + i * 0.09, 0.55, BACK); const h = Math.max(8, v * BK) * e; const x = BX0 + i * BDX; const ck = still ? 1 : rp(t, 0.7 + i * 0.05, 0.3, BACK); const s0 = c01((t - 0.05 - i * 0.09) / 0.5);
    return <g key={y}>
      {!still && s0 > 0 && s0 < 1 && <ellipse cx={x} cy={BYB} rx={30 + 110 * s0} ry={8 + 24 * s0} fill="none" stroke={POS} strokeWidth={3} opacity={1 - s0} />}
      <rect x={x - 50} y={BYB - h} width={100} height={h} rx={8} fill={POS} opacity={0.88} />
      <L x={x} y={BYB - h - 22} s={pct(v)} size={40} c="#fff" o={c01(e)} w={300} />
      <L x={x} y={BYB + 44} s={y.replace(" YTD", "")} size={28} o={0.85} c="#fff" />
      {y.includes("YTD") && <L x={x} y={BYB + 76} s="YTD" size={24} o={0.75} />}
      <Check x={x} y={BYB + 118} k={ck} r={20} />
    </g>; })}
</Svg>;

// ── 11 · "after every fee": three fee pills slam down; a sieve line sweeps through every bar and the bars stay green.
export const FeeComb: React.FC<{ t: number }> = ({ t }) => {
  const fees: [string, number][] = [["spot", SRC.fees.spot], ["perp", SRC.fees.perp], ["slippage", SRC.fees.slip]]; const sv = rp(t, 0.45, 0.75, EIO); const sy = lerp(210, BYB, sv);
  return <Svg>
    <YearBurst t={9} still />
    {sv > 0 && sv < 1 && YRS.map(([y, v], i) => { const x = BX0 + i * BDX; const top = BYB - Math.max(8, v * BK); return sy > top ? <rect key={y} x={x - 50} y={top} width={100} height={Math.min(sy, BYB) - top} rx={8} fill="#fff" opacity={0.18} /> : null; })}
    {sv > 0 && <g opacity={1 - rp(t, 1.1, 0.2)}><line x1={BX0 - 120} x2={BX0 + 6 * BDX + 120} y1={sy} y2={sy} stroke={C.peach} strokeWidth={4} />
      {Array.from({ length: 40 }, (_, k) => <line key={k} x1={BX0 - 120 + k * 36} x2={BX0 - 120 + k * 36} y1={sy} y2={sy + 16} stroke={C.peach} strokeWidth={2} />)}</g>}
    {fees.map(([n, f], i) => { const e = rp(t, i * 0.1, 0.4, BACK); const x = 640 + i * 320; const y = lerp(-80, 140, c01(e));
      return <g key={n} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * e})`}><Tag x={0} y={0} s={`${n} ${f.toFixed(2)}%`} bg={NEG} size={32} /></g>; })}
  </Svg>;
};

// ── 12 · "Its greedy twin": the dollar splits in two; the coral twin is unstable and glitches.
export const TwinGlitch: React.FC<{ t: number }> = ({ t }) => {
  const s = rp(t, 0.02, 0.5, BACK); const g = 0.35 + 0.65 * rp(t, 0.25, 0.3);
  return <Svg>
    <line x1={lerp(960, 640, s)} x2={lerp(960, 1280, s)} y1={470} y2={470} stroke={W30} strokeDasharray="4 8" />
    <Coin x={lerp(960, 640, s)} y={470} r={150} t={t} s="$1.00" size={70} />
    <Coin x={lerp(960, 1280, s)} y={470} r={150} t={t + 0.37} s="$1.00" size={70} col={NEG} glitch={g} />
    <g opacity={rp(t, 0.3)}><Tag x={1280} y={700} s="greedy twin" bg={NEG} size={32} /><Tag x={1280} y={250} s={`top ${SRC.topN}`} size={28} /><Tag x={640} y={700} s="the dollar" size={32} /></g>
  </Svg>;
};

// ── 13 · "lost fifteen percent a year": the twin dives; counter to −15.3 % / yr; its waterfall +23.2 − 34.6 − 3.7 = −15.3.
export const TwinDive: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 200, x1 = 1240, y0 = 300, y1 = 820; const dr = rp(t, 0.05, 1.25, EIO); const n = 90;
  const pts = Array.from({ length: Math.max(2, Math.floor(dr * n)) }, (_, i) => { const u = i / (n - 1); const st = Math.floor(u * 14) / 14; return [lerp(x0, x1, u), y0 + (y1 - y0) * Math.pow(lerp(u, st, 0.6), 1.15) + 10 * noise(i * 0.37, 2)] as const; });
  const tip = pts[pts.length - 1]; const cnt = rp(t, b, 0.7, EIO); const wf = (k: number) => rp(t, 0.75 + k * 0.12, 0.35, BACK);
  const s = 8, zy = 590; const bars: [string, number, number, string][] = [["funding", 0, SRC.gFunding, POS], ["fees", SRC.gFunding, SRC.gFunding + SRC.gFees, NEG], ["hedge", SRC.gFunding + SRC.gFees, SRC.gNet, NEG], ["net", 0, SRC.gNet, NEG]];
  const vals = [SRC.gFunding, SRC.gFees, SRC.gHedge, SRC.gNet];
  return <Svg>
    <defs><Glow id="td-glow" s={6} /></defs>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={C.peach} strokeWidth={4} filter="url(#td-glow)" opacity={0.9} />
    <Coin x={x1 + 10} y={y0} r={40} t={t} s="$" size={36} />
    <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
    <Coin x={tip[0]} y={tip[1]} r={52} t={t} s="$" size={44} col={NEG} glitch={0.8} />
    <Hero x={1780} y={250} s={`−${(15.3 * cnt).toFixed(1)}%`} size={140} c={NEG} a="end" o={rp(t, b - 0.15, 0.2)} />
    <L x={1780} y={310} s="/ yr" a="end" size={40} c={NEG} o={rp(t, b, 0.3)} />
    {bars.map(([nm, a, z], k) => { const e = c01(wf(k)); const x = 1400 + k * 96; const ya = zy - a * s, yz = zy - lerp(a, z, e) * s;
      return <g key={nm} opacity={e}><rect x={x - 34} y={Math.min(ya, yz)} width={68} height={Math.max(2, Math.abs(yz - ya))} rx={5} fill={bars[k][3]} opacity={nm === "net" ? 1 : 0.8} />
        <L x={x} y={z >= a ? Math.min(ya, yz) - 12 : Math.max(ya, yz) + 30} s={pct(vals[k])} size={27} c="#fff" />
        <L x={x} y={850} s={nm} size={26} /></g>; })}
    <line x1={1350} x2={1780} y1={zy} y2={zy} stroke={W55} opacity={c01(wf(0))} />
  </Svg>;
};

// ── Offer wrapper: the four offer icons + a shock ring on the one being named.
const OX = [330, 750, 1170, 1590];
export const OfferPulse: React.FC<{ t: number; on: number[]; foc: [number, number][] }> = ({ t, on, foc }) => {
  let f: number | undefined; foc.forEach(([b, i]) => { if (t >= b) f = i; });
  return <>
    <Offer t={t} on={on} focus={f} />
    <Svg>{on.map((b, i) => { const e = c01((t - b) / 0.6); return e > 0 && e < 1 ? <circle key={`o${i}`} cx={OX[i]} cy={470} r={60 + 160 * e} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - e} /> : null; })}
      {foc.map(([b, k]) => { const e = c01((t - b) / 0.7); return e > 0 && e < 1 ? <g key={`f${k}${b}`}><circle cx={OX[k]} cy={470} r={135 + 150 * e} fill="none" stroke={k === 3 ? POS : C.peach} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /><circle cx={OX[k]} cy={470} r={135 + 80 * e} fill="none" stroke="#fff" strokeWidth={2} opacity={(1 - e) * 0.6} /></g> : null; })}</Svg>
  </>;
};

// ── 15 · "the one number that says if it pays today": a balance — rent vs T-bill — swings, then tips to rent; "> 0" lights.
export const OneNumber: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, py = 520, Lb = 470; const th = (7 * Math.sin(t * 2.6)) * Math.PI / 180 * c01(t * 3); // undecided: the one number decides
  const end = (sg: number) => [cx + sg * Lb * Math.cos(th), py + sg * Lb * Math.sin(th)] as const; const [lx, ly] = end(-1), [rx, ry] = end(1); const ok = rp(t, b, 0.4, BACK);
  const pan = (x: number, y: number, kind: "rent" | "tbill") => <g transform={`translate(${x},${y})`}>
    <line x1={-70} y1={140} x2={0} y2={0} stroke={W55} strokeWidth={2} /><line x1={70} y1={140} x2={0} y2={0} stroke={W55} strokeWidth={2} />
    <path d="M-100,140 Q0,200 100,140 Z" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    {kind === "rent" ? [0, 1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={128 - k * 16} rx={46} ry={11} fill={C.peach} fillOpacity={0.3} stroke={C.peach} strokeWidth={2.5} />)
      : <rect x={-50} y={96} width={100} height={40} rx={6} fill="none" stroke="#fff" strokeWidth={2.5} />}
    <Tag x={0} y={250} s={kind === "rent" ? "rent" : "T-bill"} bg={kind === "rent" ? C.peach : "#fff"} size={30} />
  </g>;
  return <Svg>
    <path d={`M${cx},${py} L${cx - 70},${py + 260} L${cx + 70},${py + 260} Z`} fill="none" stroke={W55} strokeWidth={3} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cx={cx} cy={py} r={12} fill={C.peach} />
    {pan(lx, ly, "rent")}{pan(rx, ry, "tbill")}
    <L x={cx - 40} y={230} s="rent − T-bill" size={56} c="#fff" a="end" w={300} />
    <g opacity={c01(ok)} transform={`translate(${cx + 10},212) scale(${0.6 + 0.4 * ok})`}><Hero x={0} y={18} s="> 0 ?" size={84} c={C.peach} /></g>
    {ok > 0 && <circle cx={cx + 150} cy={192} r={30 + 120 * c01((t - b) / 0.8)} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - c01((t - b) / 0.8)} />}
  </Svg>;
};

// ── 17 · "plug-and-play … rather not code at all": a big plug clicks into its socket; power flows into the dollar; </> gets struck out.
export const PlugBig: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const s = rp(t, 0.05, 0.42, EIO); const px = lerp(-520, 0, s); const click = 0.47; const ce = c01((t - click) / 0.8); const on = t >= click;
  const sx = 1060, cy = 470; const code = rp(t, b - 0.35, 0.4, BACK); const strike = rp(t, b + 0.15, 0.4, EIO);
  return <Svg>
    <defs><Glow id="pb-glow" s={8} /></defs>
    {/* socket */}
    <rect x={sx} y={cy - 150} width={210} height={300} rx={40} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} />
    <rect x={sx + 50} y={cy - 70} width={22} height={40} rx={6} fill="#fff" opacity={0.85} /><rect x={sx + 50} y={cy + 30} width={22} height={40} rx={6} fill="#fff" opacity={0.85} />
    <circle cx={sx + 160} cy={cy - 110} r={12} fill={on ? POS : W30} filter={on ? "url(#pb-glow)" : undefined} />
    {/* plug */}
    <g transform={`translate(${px},0)`}>
      <path d={`M${sx - 250},${cy} C${sx - 450},${cy} ${sx - 520},${cy + 330} ${sx - 980},${cy + 330}`} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
      <rect x={sx - 250} y={cy - 110} width={190} height={220} rx={36} fill={TEAL} fillOpacity={0.2} stroke={TEAL} strokeWidth={5} />
      <line x1={sx - 60} x2={sx + 60} y1={cy - 50} y2={cy - 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" /><line x1={sx - 60} x2={sx + 60} y1={cy + 50} y2={cy + 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
    </g>
    {on && ce < 1 && <g>{[0, 0.15].map((d) => { const e = c01((t - click - d) / 0.7); return <circle key={d} cx={sx + 20} cy={cy} r={60 + 300 * e} fill="none" stroke={POS} strokeWidth={6 * (1 - e) + 1} opacity={1 - e} />; })}
      {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; const [x0, y0] = P(sx + 20, cy, 80 + 60 * ce, a), [x1, y1] = P(sx + 20, cy, 110 + 120 * ce, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={POS} strokeWidth={4} opacity={1 - ce} strokeLinecap="round" />; })}</g>}
    {/* power → the dollar */}
    <line x1={sx + 210} x2={1500} y1={cy} y2={cy} stroke={on ? POS : W15} strokeWidth={3} strokeDasharray="6 8" />
    {on && Array.from({ length: 4 }, (_, k) => { const p = ((t - click) * 1.3 + k / 4) % 1; return <circle key={k} cx={lerp(sx + 210, 1500, p)} cy={cy} r={8} fill={POS} filter="url(#pb-glow)" />; })}
    <Coin x={1620} y={cy} r={115} t={t} s="$" size={90} glow={on ? 0.7 + 0.3 * Math.sin(t * 6) : 0} col={on ? POS : C.peach} />
    {/* no code */}
    <g opacity={c01(code) * (1 - 0.55 * strike)} transform={`translate(560,215) scale(${0.6 + 0.4 * code})`}>
      <text y={40} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={120}>{"</>"}</text>
      <line x1={-150} y1={-20} x2={-150 + 300 * strike} y2={-20 + 0 * strike} stroke={NEG} strokeWidth={9} strokeLinecap="round" transform="rotate(-12)" />
    </g>
    <g opacity={rp(t, b + 0.3)}><Tag x={560} y={330} s="no code" size={32} /></g>
    <g opacity={rp(t, click + 0.2)}><Tag x={sx + 105} y={cy + 210} s="plug and play" bg={TEAL} size={30} /></g>
  </Svg>;
};

export { smoothPath, GOLD };
