// POLY v1 · 05_copy — TEST 3: the copy. A gold top wallet emitting new positions in 2026, $100 mint copy per position, their price vs mine
// (you only see it after → DelayClock), the next real buyer on the order line, delays +1 min / +10 min / +1 h on a log-time axis,
// fees + held to resolution (YesNo $1/$0), guess up/down, results TO SCALE on one zero axis (+1.2% · +0.2% with a dashed neutral whisker · −1.3%),
// long shots at 1–2¢ on a logit price axis, the 5¢–95¢ cut, "hobby", then a random-wallet lattice + "?".
// No invented data: trade ticks / position dots / long-shot dots / the whisker carry no values; fees = pill only.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, SRC, MINUS, GA, Strike, Link, DelayClock, YesNo, WalletLattice } from "../motifs";
import { QMark } from "../story";
import { Pulse as Hit, shake } from "../../wh/figs/04";

const p1 = (v: number) => `${v < 0 ? MINUS : "+"}${Math.abs(v).toFixed(1)}%`;

/** the top wallet (gold node) emitting new positions on golden-angle rays; `copy` = progress of the mint copy dots beside each position. */
const Emitter: React.FC<{ t: number; x: number; y: number; copy?: number; n?: number }> = ({ t, x, y, copy = 0, n = 14 }) => <g>
  {[0, 1].map((k) => { const ph = (t * 0.5 + k / 2) % 1; return <circle key={k} cx={x} cy={y} r={30 + ph * 300} fill="none" stroke={GOLD} strokeOpacity={0.3 * (1 - ph)} strokeWidth={1.4} />; })}
  {Array.from({ length: n }, (_, i) => { const e = rp(t, 0.2 + i * 0.16, 0.5, EZ); if (e <= 0) return null; const a = i * GA - 0.6; const rr = (110 + 18 * Math.sqrt(i + 1) * 4) * e;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.8; const ce = c01(copy * 1.5 - i / n * 0.5);
    return <g key={i}>
      <line x1={x} y1={y} x2={px} y2={py} stroke={GOLD} strokeOpacity={0.25} strokeWidth={1.2} />
      <circle cx={px} cy={py} r={9} fill="none" stroke={GOLD} strokeWidth={2.2} />
      {ce > 0 && <><line x1={px} y1={py} x2={px + 26 * ce} y2={py + 22 * ce} stroke={POS} strokeWidth={1.4} /><circle cx={px + 30 * ce} cy={py + 26 * ce} r={7} fill={POS} opacity={ce} /></>}
    </g>; })}
  <circle cx={x} cy={y} r={26} fill="none" stroke={GOLD} strokeWidth={3} />
  <circle cx={x} cy={y} r={11} fill={GOLD} />
</g>;

// ── rule · a top wallet opens new positions in 2026 (12-month ring).  b = [top, position, y2026]
export const Rule05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [top, pos, yr] = b; const rx = 1460, ry = 440, r = 200;
  return <Svg>
    <Emitter t={t} x={620} y={450} />
    <g opacity={rp(t, top - 0.2, 0.4)}><Pill x={620} y={830} s="top wallet" bg={GOLD} size={34} /></g>
    <g opacity={rp(t, pos - 0.2, 0.4)}><Pill x={620} y={110} s="new position" size={34} /></g>
    <g opacity={0.35 + 0.65 * rp(t, yr - 0.4, 0.5)}>
      <circle cx={rx} cy={ry} r={r} fill="none" stroke={W(0.35)} strokeWidth={1.2} />
      {Array.from({ length: 12 }, (_, m) => { const a = (m / 12) * Math.PI * 2 - Math.PI / 2; return <line key={m} x1={rx + Math.cos(a) * (r - 12)} y1={ry + Math.sin(a) * (r - 12)} x2={rx + Math.cos(a) * (r + 12)} y2={ry + Math.sin(a) * (r + 12)} stroke={W(0.6)} strokeWidth={1.5} />; })}
      <Glow d={`M${rx},${ry - r} A${r},${r} 0 1 1 ${rx - 0.1},${ry - r}`} c={GOLD} sw={2.4} e={rp(t, yr, 1.2, EIO)} />
      <Big x={rx} y={ry + 34} s="2026" size={100} />
    </g>
    <Link x1={680} y1={420} x2={rx - r - 20} y2={ry} t={t} at={yr} c={GOLD} bend={-0.15} />
  </Svg>;
};

// ── b100 (cash) · "$100" lands ON the cue; each position gets a mint copy dot.  b = [hundred, same]
export const B100: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hun, same] = b; const s = rp(t, 0, 0.35, EZ);
  return <Svg>
    <Emitter t={t + 3} x={620} y={450} copy={rp(t, 0.1, 1.6, EIO)} />
    <TickRing x={1420} y={420} r={210} t={t} n={100} major={10} c={W(0.35)} spin={3} />
    <g transform={`translate(1420,420) scale(${lerp(1.4, 1, s)})`} opacity={s}><Big x={0} y={44} s="$100" size={150} c={POS} /></g>
    <g opacity={rp(t, hun, 0.4)}><Lb x={1420} y={510} s="per position" size={32} c={W(0.8)} /></g>
    <g opacity={rp(t, same - 0.2, 0.4)}><Pill x={1420} y={720} s="same thing" bg={POS} size={34} /></g>
    <Link x1={760} y1={500} x2={1200} y2={430} t={t} at={0.3} c={POS} bend={0.15} />
    <Hit x={1420} y={640} t={t} at={0} c={POS} R={100} n={3} />
  </Svg>;
};

// ── not / see · their fill at 0 on their price; "their price" struck on "can't"; I only see it after → coral gap + DelayClock.
// b = [price, cant, see, after]
export const Not05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pr, ct, see, af] = b; const ax0 = 240, ax1 = 1380, ay = 640, tx = 420, py = 380; const sx = 820; const sv = rp(t, see, 0.4); const gap = rp(t, af, 0.6, EIO);
  return <Svg>
    <line x1={ax0} x2={ax1} y1={ay} y2={ay} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: 12 }, (_, k) => <line key={k} x1={ax0 + k * 100} x2={ax0 + k * 100} y1={ay} y2={ay + 10} stroke={W(0.4)} />)}
    <Lb x={ax1 + 20} y={ay + 10} s="time" size={28} c={W(0.6)} a="start" />
    <line x1={ax0} x2={ax1} y1={py} y2={py} stroke={POS} strokeOpacity={0.35} strokeDasharray="3 8" strokeWidth={1.4} />
    <line x1={tx} x2={tx} y1={py} y2={ay} stroke={POS} strokeOpacity={0.4} strokeWidth={1.2} />
    <circle cx={tx} cy={py} r={12} fill={POS} /><Hit x={tx} y={py} t={t} at={0.1} c={POS} R={140} n={2} />
    <Lb x={tx} y={ay + 50} s="0 s" size={30} c={POS} />
    <g opacity={rp(t, pr - 0.3, 0.4)}><Pill x={tx} y={py - 70} s="their price" bg={POS} size={34} /><Strike x={tx} y={py - 70} w={240} t={t} at={ct} /></g>
    {sv > 0 && <g opacity={sv}>
      {[0, 1].map((k) => { const ph = ((t - see) * 0.7 + k / 2) % 1; return <circle key={k} cx={sx} cy={ay} r={14 + ph * 90} fill="none" stroke={NEG} strokeOpacity={0.5 * (1 - ph)} strokeWidth={1.6} />; })}
      <circle cx={sx} cy={ay} r={10} fill="none" stroke={NEG} strokeWidth={3} />
      <Pill x={sx} y={ay + 70} s="you see it" bg={NEG} size={32} />
    </g>}
    {gap > 0 && <g><path d={`M${tx},${ay - 36} V${ay - 50} H${lerp(tx, sx, gap)} V${ay - 36}`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <rect x={tx} y={ay - 50} width={(sx - tx) * gap} height={50} fill={NEG} fillOpacity={0.08} /></g>}
    <DelayClock x={1640} y={380} r={150} t={t} lag={1 / 60} at={af} d={0.6} label="later" />
  </Svg>;
};

// ── next · the order line: their fill at 0, my delay (coral), then the next real buyer's tick lights up — that is my price.  b = [next, buyer, actually]
const TICKS = [520, 610, 760, 880, 1010, 1080, 1230, 1330, 1450, 1520, 1650];
export const Next05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nx, by, ac] = b; const ay = 560, tx = 340, dx = 960; const hit = TICKS.find((x) => x > dx)!; const lit = rp(t, by - 0.2, 0.4);
  return <Svg>
    <line x1={220} x2={1760} y1={ay} y2={ay} stroke={W(0.55)} strokeWidth={1.5} />
    {TICKS.map((x, k) => <g key={k} opacity={rp(t, 0.1 + k * 0.05, 0.3)}><line x1={x} x2={x} y1={ay - 30} y2={ay + 30} stroke={x === hit && lit > 0.5 ? "#fff" : W(0.45)} strokeWidth={x === hit && lit > 0.5 ? 3 : 1.6} />
      <circle cx={x} cy={ay - 30} r={x === hit && lit > 0.5 ? 9 : 4} fill={x === hit && lit > 0.5 ? "#fff" : W(0.45)} /></g>)}
    <Lb x={1000} y={ay + 90} s="real trades" size={30} c={W(0.6)} />
    <circle cx={tx} cy={ay} r={12} fill={POS} /><Lb x={tx} y={ay + 60} s="their fill" size={30} c={POS} />
    <rect x={tx} y={ay - 6} width={(dx - tx) * rp(t, 0, 0.8, EIO)} height={12} fill={NEG} fillOpacity={0.25} />
    <line x1={dx} x2={dx} y1={ay - 120} y2={ay + 40} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" />
    <Lb x={dx - 16} y={ay - 90} s="+ delay" size={30} c={NEG} a="end" />
    <g opacity={rp(t, nx, 0.4)}><Pill x={hit} y={ay - 220} s="next real buyer" size={36} /></g>
    <Link x1={hit} y1={ay - 190} x2={hit} y2={ay - 45} t={t} at={nx + 0.3} c="#fff" />
    {lit > 0 && <><Hit x={hit} y={ay - 30} t={t} at={by - 0.2} c="#fff" R={160} n={2} />
      <g opacity={rp(t, ac, 0.4)}><circle cx={hit} cy={ay + 170} r={16} fill="none" stroke={POS} strokeWidth={3} /><Lb x={hit + 40} y={ay + 180} s="my fill" size={32} c={POS} a="start" /></g></>}
    <Link x1={hit} y1={ay + 36} x2={hit} y2={ay + 150} t={t} at={ac} c={POS} />
    <DelayClock x={1640} y={230} r={100} t={t} lag={0.5 / 60 + 0.5 / 60 * rp(t, 0, 1.5)} at={-10} d={0.01} />
  </Svg>;
};

// ── d1 / d10 / d60 · the villain: one DelayClock sweeping 1 → 10 → 60 min (labels on each word), markers lighting on a log-time axis.  b = [d10, d60]
const LX = (min: number) => 1120 + ((Math.log10(min) + 0.5) / 2.4) * 640;
export const Delay05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [d10, d60] = b; const lag = t < d10 ? lerp(0, 1 / 60, rp(t, 0, 0.5, EIO)) : t < d60 ? lerp(1 / 60, 10 / 60, rp(t, d10, 0.5, EIO)) : lerp(10 / 60, 0.995, rp(t, d60, 0.8, EIO));
  const lab = t < d10 ? "+1 min" : t < d60 ? "+10 min" : "+1 h"; const ay = 620;
  const mk = [{ m: 1, s: "1 min", at: 0 }, { m: 10, s: "10 min", at: d10 }, { m: 60, s: "1 h", at: d60 }];
  return <Svg>
    <DelayClock x={600} y={420} r={250} t={t} lag={lag} at={-10} d={0.01} label={lab} size={40} />
    <line x1={1080} x2={1800} y1={ay} y2={ay} stroke={W(0.55)} strokeWidth={1.5} />
    {[0.25, 0.5, 2, 3, 5, 20, 30, 40, 50].map((m) => <line key={m} x1={LX(m)} x2={LX(m)} y1={ay} y2={ay + 10} stroke={W(0.35)} />)}
    <Lb x={1440} y={ay + 110} s="delay · log time" size={28} c={W(0.55)} />
    {mk.map((k, i) => { const e = rp(t, k.at, 0.35, EZ); const cur = lab === ["+1 min", "+10 min", "+1 h"][i]; return <g key={i}>
      <line x1={LX(k.m)} x2={LX(k.m)} y1={ay - 20 - 120 * e} y2={ay + 18} stroke={cur ? NEG : W(0.6)} strokeWidth={cur ? 3 : 2} />
      <circle cx={LX(k.m)} cy={ay - 20 - 120 * e} r={cur ? 10 : 6} fill={cur ? NEG : W(0.6)} opacity={e} />
      <Lb x={LX(k.m)} y={ay + 56} s={k.s} size={cur ? 36 : 30} c={cur ? NEG : W(0.7)} o={c01(e * 2)} />
      <Hit x={LX(k.m)} y={ay - 140} t={t} at={k.at} c={NEG} R={120} n={2} />
    </g>; })}
    <Link x1={860} y1={420} x2={LX(t < d10 ? 1 : t < d60 ? 10 : 60)} y2={ay - 150} t={t} at={0.2} c={NEG} bend={-0.15} />
  </Svg>;
};

// ── fees / hold · a fee notch on my fill (pill only, no rate), then the share is held until the market is decided (YesNo shows $1 / $0 only).
// b = [fees, hold, decided]
export const Fees05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fe, hd, dc] = b; const fx = 480, fy = 460; const n = rp(t, fe - 0.3, 0.5, EZ); const res = lerp(0.55, 1, rp(t, dc, 0.7, EIO));
  return <Svg>
    <path d={`M${fx - 260},${fy} H${fx - 30} L${fx},${fy + 50 * n} L${fx + 30},${fy} H${fx + 260}`} fill="none" stroke={W(0.7)} strokeWidth={2.2} />
    <circle cx={fx} cy={fy + 50 * n} r={7} fill={NEG} opacity={n} />
    <g opacity={n}><Pill x={fx} y={fy + 140} s="fees included" bg={NEG} size={34} /></g>
    <circle cx={fx - 260} cy={fy} r={10} fill="none" stroke={POS} strokeWidth={3} /><Lb x={fx - 260} y={fy - 34} s="my fill" size={30} c={POS} />
    <TickRing x={fx} y={fy} r={300} t={t} n={90} major={9} c={W(0.15)} spin={2} />
    <Link x1={fx + 270} y1={fy} x2={1080} y2={430} t={t} at={hd - 0.2} c={W(0.7)} />
    {t >= hd - 0.1 && <YesNo t={t} x={1420} y={430} yes={0} no={0} r={110} res={res} e={rp(t, hd - 0.1, 0.4)} />}
    <g opacity={rp(t, hd, 0.4)}><Pill x={1420} y={650} s="held to resolution" size={34} /></g>
    <g opacity={rp(t, dc, 0.4)}><Lb x={1420} y={260} s="decided" size={32} c={POS} /></g>
    <Hit x={1420 - 148} y={300} t={t} at={dc} c={POS} R={120} n={2} />
  </Svg>;
};

// ── pred · pause and guess: a pause ring, the +1 min clock, up (mint) / down (coral) around a "?".  b = [guess, oneMinute, up, down]
const Arrow = ({ x, y, dir, c, e }: { x: number; y: number; dir: 1 | -1; c: string; e: number }) => e <= 0 ? null : <g opacity={e} transform={`translate(${x},${y - dir * 20 * (1 - e)})`}>
  {dr(`M0,${dir * 90} L0,${-dir * 90}`, e, c, 3)}{dr(`M-40,${-dir * 50} L0,${-dir * 90} L40,${-dir * 50}`, e, c, 3)}</g>;
export const Pred05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [gs, om, up, dn] = b;
  return <Svg>
    <TickRing x={400} y={430} r={150} t={t} n={60} major={5} c={W(0.4)} spin={2} />
    <rect x={360} y={370} width={22} height={120} rx={6} fill="none" stroke="#fff" strokeWidth={2.6} />
    <rect x={418} y={370} width={22} height={120} rx={6} fill="none" stroke="#fff" strokeWidth={2.6} />
    <g opacity={rp(t, gs, 0.4)}><Pill x={400} y={660} s="guess" size={36} /></g>
    <g opacity={rp(t, om - 0.3, 0.5)}><DelayClock x={960} y={430} r={170} t={t} lag={1 / 60} at={om} d={0.5} label="+1 min" size={36} /></g>
    <Arrow x={1460} y={300} dir={1} c={POS} e={rp(t, up, 0.4)} />
    <Arrow x={1460} y={600} dir={-1} c={NEG} e={rp(t, dn, 0.4)} />
    <g opacity={rp(t, up, 0.3)}><Lb x={1540} y={260} s="up" size={40} c={POS} a="start" /></g>
    <g opacity={rp(t, dn, 0.3)}><Lb x={1540} y={660} s="down" size={40} c={NEG} a="start" /></g>
    <g opacity={rp(t, up, 0.4)}><Big x={1680} y={480} s="?" size={150} c={C.peach} /></g>
    <Link x1={1140} y1={430} x2={1400} y2={300} t={t} at={up} c={POS} bend={-0.1} />
    <Link x1={1140} y1={430} x2={1400} y2={600} t={t} at={dn} c={NEG} bend={0.1} />
  </Svg>;
};

// ── the results TO SCALE on one zero axis (150 px per 1%): 1 min +1.2% · 1 min 5–95¢ +0.2% (dashed neutral whisker crossing 0, no values) · 1 h −1.3%.
// cols: [startGrow, land] per column (−1 = hidden); err = whisker time; hl = hero column; clk = which delay the clock shows; extra = pills.
const ZY = 560, PX = 150, CX = [560, 960, 1360], BW = 150;
const COLS = [{ v: SRC.copy1m, k: "1 min", c: POS }, { v: SRC.copyEx, k: "1 min · 5–95¢", c: POS }, { v: SRC.copy1h, k: "1 h", c: NEG }];
export const CopyBars: React.FC<{ t: number; cols: [number, number][]; err?: number; inc?: number; hl: number; clk: "1m" | "1h"; clkAt?: number; hobby?: number; shk?: number }> =
  ({ t, cols, err = -1, inc = -1, hl, clk, clkAt = -10, hobby = -1, shk = -1 }) => {
  const dx = shk >= 0 ? shake(t, shk, 16) : 0;
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <line x1={380} x2={1520} y1={ZY} y2={ZY} stroke={W(0.6)} strokeWidth={1.6} />
      <Lb x={360} y={ZY + 10} s="0" size={30} c={W(0.7)} a="end" />
      {COLS.map((col, i) => { const [s0, l] = cols[i]; if (s0 === -1) return null; const e = rp(t, s0, Math.max(0.3, l - s0), EIO); const v = count(t, s0, Math.max(0.3, l - s0), col.v * 10) / 10;
        const h = col.v * PX * e; const dim = hl === i ? 1 : 0.45; const x = CX[i];
        return <g key={i} opacity={dim * c01(e * 4 + 0.2)}>
          <rect x={x - BW / 2} y={h >= 0 ? ZY - h : ZY} width={BW} height={Math.max(2, Math.abs(h))} fill={col.c} fillOpacity={0.16} stroke={col.c} strokeWidth={hl === i ? 3 : 2} />
          <Lb x={x} y={col.v >= 0 ? 660 : ZY - 30} s={col.k} size={30} c={W(0.85)} />
          {t >= s0 && <Big x={x} y={col.v >= 0 ? (i === 1 ? 410 : ZY - h - 26) : ZY - h + 76} s={p1(v)} size={hl === i ? 84 : 64} c={col.c} />}
        </g>; })}
      {err !== -1 && t >= err && (() => { const e = rp(t, err, 0.6, EIO); const top = ZY - SRC.copyEx * PX; return <g opacity={0.9}>
        <line x1={CX[1]} x2={CX[1]} y1={lerp(top, 440, e)} y2={lerp(top, 615, e)} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="7 7" />
        <line x1={CX[1] - 30} x2={CX[1] + 30} y1={lerp(top, 440, e)} y2={lerp(top, 440, e)} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="5 5" />
        <line x1={CX[1] - 30} x2={CX[1] + 30} y1={lerp(top, 615, e)} y2={lerp(top, 615, e)} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="5 5" />
        <circle cx={CX[1]} cy={ZY} r={9} fill="none" stroke="#fff" strokeWidth={2} opacity={rp(t, inc, 0.3)} />
      </g>; })()}
      {inc >= 0 && <g opacity={rp(t, inc, 0.4)}><Pill x={CX[1] + 230} y={ZY} s="includes 0" size={32} /></g>}
    </g>
    <DelayClock x={1700} y={230} r={90} t={t} lag={clk === "1m" ? 1 / 60 : 0.995} at={clkAt} d={0.6} label={clk === "1m" ? "+1 min" : "+1 h"} size={30} o={0.85} />
    {hobby >= 0 && <g opacity={rp(t, hobby, 0.4)}><Pill x={960} y={180} s="hobby" bg={C.peach} size={40} /></g>}
    {hl >= 0 && cols[hl][0] >= 0 && <Hit x={CX[hl]} y={ZY} t={t} at={cols[hl][0]} c={COLS[hl].c} R={110} n={2} />}
  </Svg>;
};

// ── but / long / cut · a logit price axis 1¢ … 99¢ (to scale by construction): a few long shots at 1–2¢ blaze and hit ($1), Link into the +1.2% bar;
// then everything below 5¢ / above 95¢ is cut and the 5¢–95¢ band bracket draws.  b = [look, long, cents, hit, below, above, band] (−1 = not yet)
const lg = (p: number) => Math.log(p / (1 - p)); const PAX0 = 200, PAX1 = 1280, PAY = 640;
const PXc = (c: number) => PAX0 + ((lg(c / 100) - lg(0.01)) / (lg(0.99) - lg(0.01))) * (PAX1 - PAX0);
const LONG = [[1.1, 0], [1.4, 1], [1.7, 0], [1.9, 1], [1.25, 1]] as const;
export const PriceAx05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [look, lo, cents, hit, below, above, band] = b; const bx = 1620, bz = 640;
  const cutL = below >= 0 ? rp(t, below, 0.6, EIO) : 0, cutR = above >= 0 ? rp(t, above, 0.6, EIO) : 0; const bd = band >= 0 ? rp(t, band, 0.6, EIO) : 0;
  const ls = lo >= 0 ? rp(t, lo, 0.5) : 0; const hv = hit >= 0 ? rp(t, hit, 0.6, EZ) : 0;
  return <Svg>
    <line x1={PAX0 - 20} x2={PAX1 + 20} y1={PAY} y2={PAY} stroke={W(0.6)} strokeWidth={1.6} />
    {[1, 2, 5, 10, 25, 50, 75, 90, 95, 99].map((c) => <g key={c}><line x1={PXc(c)} x2={PXc(c)} y1={PAY} y2={PAY + 14} stroke={W(0.55)} strokeWidth={1.4} />
      {[1, 5, 50, 95, 99].includes(c) && <Lb x={PXc(c)} y={PAY + 54} s={`${c}¢`} size={30} c={W(0.8)} />}</g>)}
    <Lb x={(PAX0 + PAX1) / 2} y={PAY + 110} s="price paid" size={28} c={W(0.55)} />
    {/* cut regions */}
    {cutL > 0 && <g opacity={cutL}><rect x={PAX0 - 20} y={PAY - 330} width={(PXc(5) - PAX0 + 20) * cutL} height={330} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeOpacity={0.5} strokeDasharray="4 6" />
      <Strike x={(PAX0 + PXc(5)) / 2} y={PAY - 170} w={PXc(5) - PAX0} t={t} at={below + 0.3} /></g>}
    {cutR > 0 && <g opacity={cutR}><rect x={PXc(95)} y={PAY - 330} width={(PAX1 + 20 - PXc(95)) * cutR} height={330} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeOpacity={0.5} strokeDasharray="4 6" />
      <Strike x={(PXc(95) + PAX1) / 2} y={PAY - 170} w={PAX1 - PXc(95)} t={t} at={above + 0.3} /></g>}
    {bd > 0 && <g><path d={`M${PXc(5)},${PAY - 360} V${PAY - 380} H${lerp(PXc(5), PXc(95), bd)} V${PAY - 360}`} fill="none" stroke={POS} strokeWidth={2.6} />
      <g opacity={bd}><Pill x={(PXc(5) + PXc(95)) / 2} y={PAY - 430} s="5¢–95¢" bg={POS} size={40} /></g></g>}
    {/* long shots */}
    {ls > 0 && LONG.map(([c, k], i) => { const x = PXc(c), y0 = PAY - 30 - k * 34; const up = hv * (1 - cutL); const y = lerp(y0, 250, up * (0.8 + i * 0.05));
      return <g key={i} opacity={ls * (1 - 0.8 * cutL)}>
        {up > 0 && <line x1={x} x2={x} y1={y0} y2={y} stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} />}
        <circle cx={x} cy={y} r={8 + 2 * Math.sin(t * 7 + i)} fill={GOLD} />
        <circle cx={x} cy={y} r={18} fill="none" stroke={GOLD} strokeOpacity={0.35} />
      </g>; })}
    {ls > 0 && <g opacity={ls * (1 - cutL)}><Pill x={PXc(1.5) + 40} y={PAY - 380} s={cents >= 0 && t >= cents ? "1–2¢" : "long shots"} bg={GOLD} size={36} /></g>}
    {hv > 0 && <g opacity={hv * (1 - cutL)}><Lb x={PXc(1.5) + 150} y={262} s="hit → $1" size={32} c={GOLD} a="start" /></g>}
    {/* the +1.2% bar it came from (same 150 px/% scale) */}
    <g opacity={look >= 0 ? 1 - 0.55 * cutL : 1}>
      <line x1={bx - 120} x2={bx + 120} y1={bz} y2={bz} stroke={W(0.6)} strokeWidth={1.4} />
      <rect x={bx - BW / 2} y={bz - SRC.copy1m * PX} width={BW} height={SRC.copy1m * PX} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={2} />
      <Big x={bx} y={bz - SRC.copy1m * PX - 26} s={p1(SRC.copy1m)} size={64} c={POS} />
      <Lb x={bx} y={bz + 50} s="1 min" size={30} c={W(0.8)} />
      {cutL > 0 && <Big x={bx} y={bz - SRC.copy1m * PX - 120} s="?" size={90} c={C.peach} o={cutL} />}
    </g>
    {ls > 0 && <Link x1={PXc(1.9) + 30} y1={hv > 0 ? 300 : PAY - 60} x2={bx - BW / 2 - 20} y2={bz - 90} t={t} at={lo + 0.6} c={GOLD} bend={-0.2} o={1 - cutL} />}
  </Svg>;
};

// ── strange · a test I almost didn't bother with: the whole lattice with a random sample lighting white (no count), "?" on the right.  b = [test, almost]
export const Strange05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ts, al] = b; const R = rng(1000); const pick = Array.from({ length: 34 * 22 }, () => R() < 0.06);
  return <Svg>
    <WalletLattice t={t} x={720} y={450} cols={34} rows={22} step={22} e={1} o={1} />
    {pick.map((p, i) => { if (!p) return null; const e = rp(t, ts - 0.4 + (i % 37) * 0.02, 0.3); const x = 720 + (i % 34 - 16.5) * 22, y = 450 + (Math.floor(i / 34) - 10.5) * 22;
      return <circle key={i} cx={x} cy={y} r={4.5} fill="#fff" opacity={e} />; })}
    <g opacity={rp(t, al - 0.3, 0.4)}><Pill x={720} y={760} s="almost skipped" bg={C.peach} size={34} /></g>
    <QMark t={t} at={0.2} x={1520} y={430} size={240} fs={false} />
  </Svg>;
};
