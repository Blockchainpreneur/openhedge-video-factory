// HFPAPER v1 · 03_trick — Ladder Q1 "Why lend to a dying company?": the convertible note as a swap (money now → note → shares later, at a discount),
// the paper's worked example (SRC.example: $12.50 · $1,000 · 20 % · $10 · 100 shares · +25 % either way · +35 % with a short), then the DilutionSpiral + title pill.
// TO SCALE: $12.50 vs $10 price lines (same px/$). Up/down paths and the "price falls" path are DASHED NEUTRAL with no values. No derived numbers ($1,250 etc.) printed.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, Link, Pulse, TickRing, count, Glow, GA, DilutionSpiral, NewsCard, display, MINUS } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { SRC } from "../data";

const E = SRC.example;
const P = SRC.paper;
const usd2 = (v: number) => `$${v.toFixed(2)}`;
const fmt = (v: number) => Math.round(v).toLocaleString("en-US");

/** straight arrow (dir 1 = down, −1 = up), centred at (x,y), half-length s. */
export const Arrow3: React.FC<{ x: number; y: number; dir: number; c: string; s?: number; w?: number; o?: number }> = ({ x, y, dir, c, s = 34, w = 4, o = 1 }) =>
  <path d={`M${x},${y - s * dir} L${x},${y + s * dir} M${x - s * 0.55},${y + s * 0.45 * dir} L${x},${y + s * dir} L${x + s * 0.55},${y + s * 0.45 * dir}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
/** cubic bezier sampled to points; DashDraw draws a DASHED NEUTRAL path on to progress e (no values). */
const bez = (a: number[], b2: number[], c: number[], d: number[], n = 60) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u;
  return [v * v * v * a[0] + 3 * v * v * u * b2[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b2[1] + 3 * v * u * u * c[1] + u * u * u * d[1]] as const; });
const DashDraw: React.FC<{ pts: (readonly [number, number])[]; e: number; c?: string; w?: number }> = ({ pts, e, c = W(0.7), w = 2.6 }) => { const k = Math.round((pts.length - 1) * c01(e)); if (k < 1) return null;
  const d = pts.slice(0, k + 1).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="12 10" strokeLinecap="round" />; };
/** coral strike line drawn left→right over [at, at+0.3]. */
const Cross: React.FC<{ x0: number; x1: number; y: number; t: number; at: number; c?: string }> = ({ x0, x1, y, t, at, c = NEG }) => { const e = rp(t, at, 0.3, EIO); if (e <= 0) return null;
  return <line x1={x0} y1={y} x2={lerp(x0, x1, e)} y2={y} stroke={c} strokeWidth={6} strokeLinecap="round" />; };
/** a small lattice of share squares (cols × rows), `n` lit (0..cols*rows, staggered pops by `on`), twinkle idle. */
const Shares: React.FC<{ t: number; x: number; y: number; cols: number; rows: number; cell?: number; gap?: number; on: number; c?: string; o?: number; fly?: number; tx?: number; ty?: number }> =
  ({ t, x, y, cols, rows, cell = 22, gap = 8, on, c = POS, o = 1, fly = 0, tx = 0, ty = 0 }) => {
  const st = cell + gap; const x0 = x - (cols * st - gap) / 2, y0 = y - (rows * st - gap) / 2; const N = cols * rows;
  return <g opacity={o}>{Array.from({ length: N }, (_, i) => { const k = c01(on * N - i); const cx = x0 + (i % cols) * st, cy = y0 + Math.floor(i / cols) * st;
    const f = c01(fly * 1.6 - (i / N) * 0.6); const px = lerp(cx, tx, f * f), py = lerp(cy, ty, f) - Math.sin(f * Math.PI) * 60;
    if (k <= 0 || f >= 1) return <rect key={i} x={cx} y={cy} width={cell} height={cell} rx={3} fill="none" stroke={W(0.12)} strokeWidth={1} opacity={f >= 1 ? 0 : 1} />;
    const s = back(k * 0.45, 0, 0.45); const tw = 0.5 + 0.5 * Math.sin(t * 2.3 + i * 0.7);
    return <rect key={i} x={px + (cell * (1 - s)) / 2} y={py + (cell * (1 - s)) / 2} width={cell * s} height={cell * s} rx={3} fill={c} fillOpacity={0.2 + 0.45 * tw} stroke={c} strokeWidth={1.4} opacity={1 - f * 0.6} />; })}</g>;
};

// ── q → loan · Ladder children (Q1 lit): rings on the transition, LILAC pulse on "why", halo on "lend", coral crack on "broke".  b = [q2, lend, q2b, broke]
export const F3Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, lend, q2b, broke] = b;
  return <g>
    <Rings x={560} y={500} t={t} at={0.03} c={LILAC} R={620} n={4} />
    <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={3} e={rp(t, 0.1, 1)} />
    <Pulse x={560} y={500} t={t} at={q2} c={LILAC} R={300} n={3} />
    {t >= lend && <Halo x={560} y={500} t={t} at={lend} c={GOLD} r0={60} R={150} />}
    {t >= q2b && <Rings x={560} y={500} t={t} at={q2b} c={NEG} R={380} n={2} />}
    {t >= broke && <g opacity={rp(t, broke, 0.3)}>
      {[0, 1, 2].map((k) => { const a = -0.6 + k * 1.9 + t * 0.2; const r0 = 120, r1 = 150 + 30 * rp(t, broke + k * 0.08, 0.4, EZ);
        return <path key={k} d={`M${560 + Math.cos(a) * r0},${500 + Math.sin(a) * r0} L${560 + Math.cos(a + 0.08) * (r0 + r1) / 2},${500 + Math.sin(a + 0.08) * (r0 + r1) / 2} L${560 + Math.cos(a) * r1},${500 + Math.sin(a) * r1}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />; })}
    </g>}
  </g>;
};

// ── loan → paper · NOT a loan: "loan" pill struck; the convertible note card springs in; money node → note (Link) on swap; zap → share lattice on swap2;
// disc = pill_down "discount" drops onto the price tick that sits under "price".  b = [loan, loanWord, note, convertible, swap, swap2, shares, disc, discount, price]
export const F3Swap: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [loan, loanW, note, conv, swap, swap2, sh, disc, discW, price] = b;
  const MX = 330, NX = 960, SX = 1560, Y = 480; const out = rp(t, note, 0.4, EIO);
  const drop = rp(t, disc, 0.45, EZ);
  return <Svg>
    {/* loan pill, struck */}
    {t < note + 0.5 && <g opacity={1 - out} transform={`translate(0,${-40 * out})`}>
      <Pop x={NX} y={300} t={t} at={loan}><Pill x={NX} y={300 + drift(t, 0, 3)} s="loan" size={48} /></Pop>
      <Cross x0={NX - 90} x1={NX + 90} y={300} t={t} at={loanW} />
      {t >= loanW && <Halo x={NX} y={300} t={t} at={loanW} c={NEG} r0={70} R={120} />}
    </g>}
    {/* money node */}
    <g opacity={rp(t, 0.05, 0.5)} transform={`translate(${MX},${Y}) scale(${0.85 + 0.15 * back(t, 0.05)})`}>
      <TickRing x={0} y={0} r={130} t={t} n={60} major={5} c={GOLD} spin={6} o={0.6} />
      <circle r={100 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.6} />
      <Big x={0} y={42} s="$" size={120} c={GOLD} />
    </g>
    <Lb x={MX} y={Y + 200} s="money now" size={32} c={W(0.85)} o={rp(t, swap, 0.4)} />
    {t >= swap && <Pulse x={MX} y={Y} t={t} at={swap} c={GOLD} R={200} n={2} />}
    {/* the note card */}
    {t >= note && <g transform={`translate(${NX},${Y + drift(t, 1, 4)}) scale(${back(t, note, 0.5)})`}>
      <rect x={-170} y={-115} width={340} height={230} rx={18} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.6} />
      <rect x={-178} y={-123} width={356} height={246} rx={24} fill="none" stroke={GOLD} strokeOpacity={0.1 + 0.06 * Math.sin(t * 3)} strokeWidth={8} />
      <text y={-30} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={52} fontWeight={500} letterSpacing="0.08em">NOTE</text>
      {[0, 1, 2].map((k) => <line key={k} x1={-120} x2={lerp(-120, 120 - k * 50, rp(t, note + 0.2 + k * 0.12, 0.4))} y1={20 + k * 28} y2={20 + k * 28} stroke={W(0.45)} strokeWidth={2} />)}
    </g>}
    <Lb x={NX} y={Y + 200} s="convertible note" size={32} c={GOLD} o={rp(t, conv, 0.4)} />
    {t >= conv && <Halo x={NX} y={Y} t={t} at={conv} c={GOLD} r0={190} R={90} />}
    <Link x1={MX + 120} y1={Y} x2={NX - 185} y2={Y} t={t} at={swap} d={0.5} c={GOLD} />
    {/* swap2 zap → shares */}
    <Link x1={NX + 185} y1={Y} x2={SX - 140} y2={Y} t={t} at={swap2} d={0.25} c={POS} />
    {t >= swap2 && <Rings x={SX} y={Y} t={t} at={swap2 + 0.2} c={POS} R={300} n={3} />}
    <Shares t={t} x={SX} y={Y} cols={6} rows={6} on={rp(t, swap2 + 0.15, 0.9, EIO)} />
    <Lb x={SX} y={Y + 200} s="shares later" size={32} c={POS} o={rp(t, sh, 0.4)} />
    {/* disc: pill_down + price ticks */}
    {t >= disc && <g>
      <g opacity={drop}><Pill x={SX} y={lerp(120, 250, drop)} s="discount" size={40} /></g>
      <line x1={SX + 150} x2={SX + 250} y1={340} y2={340} stroke="#fff" strokeWidth={3} opacity={rp(t, disc + 0.2, 0.3)} />
      <line x1={SX + 150} x2={SX + 250} y1={420} y2={420} stroke={POS} strokeWidth={3} opacity={rp(t, discW, 0.3)} />
      <Arrow3 x={SX + 200} y={380} dir={1} c={POS} s={26} w={3} o={rp(t, discW, 0.3)} />
      <Lb x={SX + 200} y={320} s="price" size={28} c="#fff" o={rp(t, disc + 0.2, 0.3)} />
      {t >= price && <Halo x={SX + 200} y={340} t={t} at={price} c="#fff" r0={20} R={70} />}
    </g>}
  </Svg>;
};

// ── paper → any · the paper's worked example. $12.50 and $10 price lines TO SCALE; $1,000 counts; 20 % gap bracket; $10; 100-share lattice counts; sell → the
// shares fly to the $12.50 line; k25 = cash: "+25%" slams (mint, big) and holds.  b = [paper, paperW, px, twelve, k1, thousand, k20, twenty, k10, ten, k100, hundred, sell, twelve2, k25, tw5]
export const F3Example: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [paper, paperW, px, tw, k1, th, k20, twenty, k10, ten, k100, hund, sell, tw2, k25, tw5] = b;
  const X0 = 180, X1 = 980; const PY = (v: number) => 330 + (E.price - v) * 80; const yH = PY(E.price), yL = PY(E.convPrice);
  const lineH = rp(t, px, 0.6, EIO), lineL = rp(t, k20, 0.6, EIO);
  const NX = 300, NY = 750; const v1 = count(t, k1, Math.max(0.6, th - k1 + 0.3), E.invest);
  const v100 = count(t, k100, Math.max(0.5, hund - k100 + 0.3), E.shares);
  const flyOut = rp(t, sell, 1.1, EIO); const LX = 1500, LY = 430;
  const v25 = count(t, k25, Math.max(0.5, tw5 - k25 + 0.2), E.riskFree);
  return <Svg>
    {/* the paper card */}
    <NewsCard t={t} x={560} y={140} w={760} head={`paper · JFE ${P.year}`} title={`${P.authors[0].split(" ").pop()} · ${P.authors[1].split(" ").pop()}`} c={LILAC} size={40} e={rp(t, paper, 0.6)} />
    {t >= paperW && <WHalo x={560} y={140} w={760} h={170} t={t} at={paperW} c={LILAC} />}
    {/* worked-example backdrop (LILAC ring behind the shares / result) */}
    <g opacity={rp(t, paper, 0.8) * (0.55 - 0.25 * rp(t, k100, 0.5))}>
      <TickRing x={LX} y={LY} r={290} t={t} n={140} major={10} c={LILAC} spin={-3} e={rp(t, paper, 1.2, EIO)} />
      <circle cx={LX} cy={LY} r={250 + 4 * Math.sin(t * 1.7)} fill="none" stroke={LILAC} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="2 8" />
    </g>
    <Lb x={LX} y={LY + 12} s="worked example" size={40} c={LILAC} o={rp(t, paperW, 0.4) * (1 - rp(t, k1, 0.4))} />
    {t >= paperW && t < k1 + 0.5 && <Pulse x={LX} y={LY} t={t} at={paperW} c={LILAC} R={260} n={2} />}
    {/* $12.50 line */}
    {t >= px && <g>
      <Glow d={`M${X0},${yH} H${lerp(X0, X1, lineH)}`} c="#fff" sw={2.4} />
      <Big x={X1 + 24} y={yH + 24} s={usd2(E.price)} size={72} c="#fff" a="start" o={rp(t, tw, 0.3)} />
      <Lb x={X0} y={yH - 22} s="stock price" size={28} c={W(0.7)} a="start" o={rp(t, px + 0.3, 0.4)} />
      {t >= tw && <circle cx={X1} cy={yH} r={8 + 2 * Math.sin(t * 4)} fill="#fff" />}
    </g>}
    {/* 20 % gap + $10 line (same px/$) */}
    {t >= k20 && <g>
      <path d={`M${X0},${yL} H${lerp(X0, X1, lineL)}`} stroke={POS} strokeWidth={2.6} strokeDasharray="10 8" fill="none" />
      {(() => { const g = rp(t, twenty, 0.5, EZ); const yy = lerp(yH, yL, g); return <g>
        <line x1={600} x2={600} y1={yH} y2={yy} stroke={POS} strokeWidth={3} />
        <path d={`M${586},${yy - 16} L600,${yy} L614,${yy - 16}`} fill="none" stroke={POS} strokeWidth={3} opacity={g} />
      </g>; })()}
      <Pop x={420} y={yH + (yL - yH) / 2} t={t} at={twenty}><Pill x={420} y={yH + (yL - yH) / 2 + drift(t, 2, 2)} s={`${MINUS}${E.discount}%`} size={48} /></Pop>
    </g>}
    {t >= k10 && <g>
      <Big x={X1 + 24} y={yL + 24} s={`$${E.convPrice}`} size={72} c={POS} a="start" o={rp(t, ten, 0.3)} />
      {t >= ten && <WHalo x={X1 + 80} y={yL} w={150} h={80} t={t} at={ten} c={POS} R={70} />}
      <Lb x={X0} y={yL + 46} s="conversion price" size={28} c={POS} a="start" o={rp(t, k10, 0.4)} />
    </g>}
    {/* the $1,000 node */}
    {t >= k1 && <g>
      <g transform={`translate(${NX},${NY}) scale(${back(t, k1, 0.45)})`}>
        <TickRing x={0} y={0} r={96} t={t} n={60} major={5} c={GOLD} spin={8} o={0.7} />
        <circle r={74 + 3 * Math.sin(t * 2.2)} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.6} />
        <text y={14} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={34}>fund</text>
      </g>
      <Big x={NX + 130} y={NY + 28} s={`$${fmt(v1)}`} size={84} c="#fff" a="start" />
      {t >= th && <Halo x={NX} y={NY} t={t} at={th + 0.3} c={GOLD} r0={100} R={90} />}
      <Link x1={NX} y1={NY - 100} x2={700} y2={yL + 10} t={t} at={k10} d={0.6} c={POS} bend={-0.15} />
    </g>}
    {/* the 100 shares */}
    {t >= k100 && <g>
      <Shares t={t} x={LX} y={LY} cols={10} rows={10} cell={20} gap={8} on={rp(t, k100, 0.9, EIO)} fly={flyOut} tx={X1 + 280} ty={yH} />
      <g opacity={1 - 0.6 * rp(t, k25, 0.4)}>
        <Big x={LX} y={760} s={fmt(v100)} size={120} c="#fff" />
        <Lb x={LX} y={810} s="shares" size={32} c={W(0.8)} />
      </g>
      <g opacity={1 - rp(t, sell, 0.4)}><Link x1={X1 + 150} y1={yL - 10} x2={LX - 170} y2={LY} t={t} at={k100} d={0.5} c={POS} /></g>
    </g>}
    {/* sell at $12.50 */}
    {t >= sell && <g>
      <Pop x={LX} y={230} t={t} at={sell} out={k25 - 0.1}><Pill x={LX} y={230} s={`sell at ${usd2(E.price)}`} size={40} /></Pop>
      {t >= tw2 && <WHalo x={X1 + 125} y={yH} w={250} h={80} t={t} at={tw2} c="#fff" R={70} />}
    </g>}
    {/* k25: cash → +25 % */}
    {t >= k25 && <g transform={`translate(${LX},${LY + 60}) scale(${slam(t, k25)}) translate(${-LX},${-(LY + 60)})`}>
      <Halo x={LX} y={LY} t={t} at={k25} c={POS} r0={215} R={200} />
      <TickRing x={LX} y={LY} r={210} t={t} n={100} major={10} c={POS} spin={6} o={0.5} e={rp(t, k25, 0.6)} />
      <Big x={LX} y={LY + 58} s={`+${Math.round(v25)}%`} size={170} c={POS} />
      {t >= tw5 + 0.2 && <Halo x={LX} y={LY} t={t} at={tw5 + 0.2} c={POS} r0={230} R={120} />}
    </g>}
  </Svg>;
};

// ── any → short · either way: two mirrored DASHED unlabeled price paths from one start, both end in "+25%" (mint); "=" on "same"; joke = a coral "price risk"
// pill flies off-screen ("outsourced") with a flash.  b = [any, up, down, same, tw5, joke, risk, politely, outsourced]
export const F3Either: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [any, up, down, same, tw5, joke, risk, pol, outs] = b;
  const SX = 360, SY = 490, EX = 1260; const eu = rp(t, any, 0.9, EIO), ed = rp(t, up + 0.6, 0.9, EIO);
  const pU = bez([SX + 80, SY], [SX + 380, SY - 20], [EX - 400, 280], [EX, 270]), pD = bez([SX + 80, SY], [SX + 380, SY + 20], [EX - 400, 710], [EX, 720]);
  const fx = rp(t, outs, 0.8, EIO);
  return <Svg>
    {/* start: the fund ring */}
    <g transform={`translate(${SX},${SY}) scale(${0.9 + 0.1 * back(t, 0.05)})`}>
      <TickRing x={0} y={0} r={92} t={t} n={60} major={5} c={GOLD} spin={-6} o={0.6} />
      <circle r={70 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.6} />
      <text y={12} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={34}>fund</text>
      {t >= outs + 0.5 && <g transform={`translate(52,-52) scale(${back(t, outs + 0.5)})`}><circle r={24} fill={POS} /><path d="M-10,1 L-2,9 L11,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
    </g>
    {/* mirrored dashed paths (no values) */}
    <DashDraw pts={pU} e={eu} />
    <DashDraw pts={pD} e={ed} />
    <Pop x={EX} y={270} t={t} at={up}><Arrow3 x={EX} y={270} dir={-1} c="#fff" s={30} w={3.5} /></Pop>
    <Pop x={EX} y={720} t={t} at={down}><Arrow3 x={EX} y={720} dir={1} c="#fff" s={30} w={3.5} /></Pop>
    {/* +25 % both ends */}
    {[[310, up + 0.5], [760, down + 0.4]].map(([y, at], i) => <g key={i} opacity={rp(t, at, 0.3)} transform={`translate(1580,${y}) scale(${back(t, at, 0.5) || 0.001}) translate(-1580,${-y})`}>
      <Big x={1580} y={y + 40} s={`+${E.riskFree}%`} size={130} c={POS} />
      {t >= at && <Halo x={1580} y={y} t={t} at={at} c={POS} r0={150} R={90} />}
    </g>)}
    {t >= same && <g>
      <Big x={1580} y={575} s="=" size={110} c="#fff" o={rp(t, same, 0.3)} />
      <Pulse x={1580} y={540} t={t} at={same} c={POS} R={260} n={3} />
      <Lb x={1360} y={555} s="same" size={34} c="#fff" a="end" o={rp(t, same, 0.3)} />
    </g>}
    {t >= tw5 && <WHalo x={1580} y={540} w={420} h={560} t={t} at={tw5} c={POS} />}
    {/* joke: price risk, outsourced */}
    {t >= joke && <g transform={`translate(${-900 * fx * fx},${-120 * fx})`} opacity={1 - c01((fx - 0.7) / 0.3)}>
      <Pop x={SX} y={260} t={t} at={joke}><g transform={`rotate(${t >= pol && t < outs ? 6 * Math.sin((t - pol) * 9) : 0} ${SX} 260)`}><Chip x={SX} y={260 + drift(t, 0, 3)} s="price risk" t={t} on={rp(t, risk, 0.3)} c={NEG} size={38} /></g></Pop>
    </g>}
    {t >= risk && t < outs + 0.2 && <Rings x={SX} y={260} t={t} at={risk} c={NEG} R={180} n={2} />}
    {t >= pol && <Lb x={SX} y={180} s="politely" size={30} c={W(0.6)} o={rp(t, pol, 0.3) * (1 - rp(t, outs + 0.4, 0.4))} />}
    {t >= outs && t < outs + 0.6 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.08 * (1 - rp(t, outs, 0.6))} />}
    {t >= outs && <path d={`M${SX - 60},260 H${lerp(SX - 60, -40, fx)}`} stroke={NEG} strokeWidth={2} strokeDasharray="4 8" opacity={0.6 * (1 - rp(t, outs + 0.8, 0.5))} />}
  </Svg>;
};

// ── short → spiral · add a short: "+25%" flies into the centre during the riser (charge), k35 = big_reveal: counter climbs 25 → 35 and holds; then fund ↑ (mint arrow)
// vs company ↓ (coral arrow), no bars.  b = [short, add, short2, shorts, falls, k35, tf, percent, flip, earns, more, flip2, worse]
export const F3Short: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [short, add, short2, shorts, falls, k35, tf, pc, flip, earns, more, flip2, worse] = b;
  const CX = 1480, CY = 440; const fl = rp(t, k35 - 1, 0.9, EIO);
  const v = count(t, k35, Math.max(0.6, tf - k35 + 0.1), E.withShort, E.riskFree); const up = rp(t, flip, 0.5, EIO);
  const pF = bez([620, 290], [820, 300], [900, 620], [1100, 630]);
  return <Svg>
    {/* +25 % (carried from the previous scene) */}
    {t < k35 && <Big x={lerp(360, CX, fl)} y={lerp(330, CY + 60, fl) - Math.sin(fl * Math.PI) * 80} s={`+${E.riskFree}%`} size={lerp(96, 170, fl)} c={POS} o={0.6 + 0.4 * fl} />}
    {t < k35 && <Lb x={360} y={390} s="note alone" size={30} c={W(0.7)} o={1 - fl} />}
    {/* the short */}
    <Pop x={360} y={540} t={t} at={short}><Chip x={360} y={540 + drift(t, 1, 3)} s="SHORT" t={t} on={1} c={NEG} size={42} /></Pop>
    {t >= short && <Rings x={360} y={540} t={t} at={short} c={NEG} R={220} n={3} />}
    <Pop x={360} y={650} t={t} at={add}><Arrow3 x={360} y={660} dir={1} c={NEG} s={42} w={4} /></Pop>
    {t >= add && <Pulse x={360} y={660} t={t} at={add} c={NEG} R={120} n={2} />}
    {/* the price falls (dashed, no values) */}
    {t >= short2 && <g>
      <DashDraw pts={pF} e={rp(t, short2, Math.max(0.8, falls - short2 + 0.3), EIO)} />
      <Lb x={620} y={250} s="price" size={30} c={W(0.75)} o={rp(t, short2, 0.4)} />
      {t >= falls && <Pop x={1100} y={650} t={t} at={falls}><Arrow3 x={1100} y={660} dir={1} c={NEG} s={36} w={4} /></Pop>}
      {t >= shorts && <Halo x={360} y={540} t={t} at={shorts} c={NEG} r0={110} R={90} />}
    </g>}
    <Charge x={CX} y={CY} t={t} end={k35} d={1} c={POS} R={480} />
    {/* k35: +35 % */}
    {t >= k35 && <g transform={`translate(0,${-120 * up})`}>
      <g transform={`translate(${CX},${CY}) scale(${slam(t, k35) * (1 - 0.25 * up)}) translate(${-CX},${-CY})`}>
        <Halo x={CX} y={CY} t={t} at={k35} c={POS} r0={250} R={260} />
        <TickRing x={CX} y={CY} r={250} t={t} n={120} major={10} c={POS} spin={5} o={0.55} e={rp(t, k35, 0.7)} />
        <Big x={CX} y={CY + 62} s={`+${Math.round(v)}%`} size={180} c={POS} />
      </g>
      {t >= tf && <Halo x={CX} y={CY} t={t} at={tf + 0.1} c={POS} r0={250} R={120} />}
    </g>}
    <Pop x={CX} y={CY + 230} t={t} at={pc} out={flip}><Pill x={CX} y={CY + 230} s="note + short" size={36} /></Pop>
    {/* fund ↑ vs company ↓ */}
    {t >= flip && <g>
      <g transform={`translate(1300,700)`}><g transform={`scale(${back(t, earns)})`}><Arrow3 x={0} y={-10 - 20 * rp(t, more, 0.4)} dir={-1} c={POS} s={60 + 25 * rp(t, more, 0.4, EZ)} w={6} /></g></g>
      <Lb x={1300} y={860} s="fund" size={34} c={POS} o={rp(t, flip, 0.4)} />
      {t >= more && <Halo x={1300} y={680} t={t} at={more} c={POS} r0={60} R={90} />}
      <g transform={`translate(1680,700)`}><g transform={`scale(${back(t, flip2)})`}><Arrow3 x={0} y={10 * rp(t, worse, 0.4)} dir={1} c={NEG} s={60 + 25 * rp(t, worse, 0.4, EZ)} w={6} /></g></g>
      <Lb x={1680} y={860} s="company" size={34} c={NEG} o={rp(t, flip2, 0.4)} />
      {t >= worse && <Rings x={1680} y={720} t={t} at={worse} c={NEG} R={200} n={3} />}
      <line x1={1490} x2={1490} y1={620} y2={lerp(620, 860, rp(t, flip, 0.5))} stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="3 7" />
    </g>}
  </Svg>;
};

// ── spiral → end · the DilutionSpiral draws as the price goes lower; share dots pop on "more shares"; name = verdict: "Death Spiral Convertibles" pill slams +
// LILAC paper credit; "death" flashes the spiral.  b = [spiral, lower, goes, spiral2, more, shares, into, name, paperW, death, convertibles]
export const F3Spiral: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [spiral, lower, goes, spiral2, more, shares, into, name, paperW, death, convs] = b;
  const SX = 560, SY = 470; const dw = rp(t, spiral, 1.6, EIO); const dots = rp(t, spiral2, Math.max(0.8, into - spiral2 + 0.4), EIO);
  const PX = 1340;
  return <Svg>
    <g transform={`translate(${shake(t, name, 10)},0)`}>
      <TickRing x={SX} y={SY} r={350} t={t} n={160} major={10} c={W(0.18)} spin={-2} e={rp(t, spiral, 1)} />
      <DilutionSpiral t={t} x={SX} y={SY} R={310} draw={dw} dots={dots} />
      {t >= death && t < death + 0.6 && <circle cx={SX} cy={SY} r={330} fill="none" stroke={NEG} strokeWidth={10 * (1 - rp(t, death, 0.6))} opacity={0.6 * (1 - rp(t, death, 0.6))} />}
      {t >= spiral && <Pulse x={SX} y={SY} t={t} at={spiral} c={NEG} R={200} n={2} />}
    </g>
    {/* price ↓ · shares ↑ */}
    <Pop x={1180} y={260} t={t} at={lower}><g><Arrow3 x={1180} y={260} dir={1} c="#fff" s={34} w={4} /></g></Pop>
    <Lb x={1240} y={274} s="price" size={40} c="#fff" a="start" o={rp(t, lower, 0.3)} />
    {t >= goes && <Halo x={1180} y={260} t={t} at={goes} c="#fff" r0={40} R={70} />}
    <Pop x={1180} y={410} t={t} at={more}><g><Arrow3 x={1180} y={410} dir={-1} c={NEG} s={34} w={4} /></g></Pop>
    <Lb x={1240} y={424} s="shares" size={40} c={NEG} a="start" o={rp(t, more, 0.3)} />
    {t >= shares && <Halo x={1180} y={410} t={t} at={shares} c={NEG} r0={40} R={70} />}
    {t >= spiral2 && <Link x1={1160} y1={410} x2={SX + 150} y2={SY - 40} t={t} at={spiral2} d={0.5} c={NEG} bend={0.1} />}
    {/* the name */}
    {t >= name && <g>
      <g transform={`translate(${PX},620) scale(${slam(t, name)}) translate(${-PX},-620)`}><Pill x={PX} y={620} s={P.title} size={52} /></g>
      <WHalo x={PX} y={620} w={820} h={90} t={t} at={name} c="#fff" />
      <Halo x={PX} y={620} t={t} at={name} c={NEG} r0={430} R={200} />
      {t >= death && <WHalo x={PX} y={620} w={820} h={90} t={t} at={death} c={NEG} />}
    </g>}
    <Lb x={PX} y={730} s={`${P.authors[0].split(" ").pop()} · ${P.authors[1].split(" ").pop()} · ${P.year}`} size={34} c={LILAC} o={rp(t, paperW, 0.4)} />
    {t >= convs && <Pulse x={PX} y={620} t={t} at={convs} c={LILAC} R={300} n={2} />}
  </Svg>;
};

// ── end → 04 · "Nice theory": the spiral settles left (dim), a LILAC "theory" chip; end2 = GOLD deal dots gather into a globe ("in the wild") + the small "?".
// b = [nice, theory, end2, wild]
export const F3End: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nice, theory, end2, wild] = b; const GX = 1260, GY = 500;
  return <Svg>
    <DilutionSpiral t={t + 4} x={460} y={480} R={260} draw={1} dots={1} o={0.4 + 0.1 * Math.sin(t * 2)} />
    <Pop x={460} y={830} t={t} at={nice}><Pill x={460} y={830 + drift(t, 0, 3)} s={P.title} size={30} /></Pop>
    <Pop x={GX} y={200} t={t} at={theory}><Chip x={GX} y={200} s="theory" t={t} on={1} c={LILAC} size={40} /></Pop>
    {t >= theory && <Rings x={GX} y={200} t={t} at={theory} c={LILAC} R={220} n={2} />}
    {t >= end2 && <g>
      {Array.from({ length: 140 }, (_, i) => { const a = i * GA + t * 0.25; const rr = Math.sqrt(i + 1) * 17; const k = rp(t, end2 + (i / 140) * 1.2, 0.35, EZ);
        const fx = GX + Math.cos(a) * rr, fy = GY + Math.sin(a) * rr; const sx = GX + Math.cos(a) * 700, sy = GY + Math.sin(a) * 700;
        return k > 0 ? <circle key={i} cx={lerp(sx, fx, k)} cy={lerp(sy, fy, k)} r={3.6} fill={GOLD} opacity={(0.45 + 0.5 * Math.sin(t * 3 + i)) * k} /> : null; })}
      <TickRing x={GX} y={GY} r={230} t={t} n={120} major={10} c={GOLD} spin={4} o={0.5} e={rp(t, end2, 1.2)} />
    </g>}
    {t >= wild && <Pulse x={GX} y={GY} t={t} at={wild} c={GOLD} R={300} n={2} />}
    <QMark t={t} x={1640} y={760} size={170} at={end2 + 0.2} fs={false} />
  </Svg>;
};
