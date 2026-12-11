// OPT v1 · 06_zero — 0DTE: the "expires today" ring, the time-value decay, 30 winning ticks, 1,951 days (dim golden-angle field),
// minute-by-minute bid/ask grid, $10.94 vs the course, the 10:00 → 4 pm clock + blank toll ladder, the put spread (sell / buy 25 pts lower),
// 13 Oct 2026 (7,808 · 7,775 · 7,750 · +$80 · 7,805 · +$78), the 92.9% field + avg win/loss, 16 Oct (7,740 → 7,659, −$2,412),
// 30 good days wiped, −$19,942, the shape vs its mirror, OpenHedge agent (logo drawn by the act, ALONE), the protection leg fading.
// All payoff / decay / grid shapes are ILLUSTRATIVE geometry; every printed number comes from SRC / the narration.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, ZeroBars, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, PAYOFF, DotField, DayDecay, Toll, TollGate, money } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";

const Z = SRC.odte;
const mx = (v: number) => Math.max(0, v);
const GA = Math.PI * (3 - Math.sqrt(5));
/** price level "7,808" */
export const lvl = (v: number) => Math.round(v).toLocaleString("en-US");
/** counted money that lands exactly (rounded before formatting). */
export const cm = (t: number, t0: number, d: number, v: number) => money(Math.round(count(t, t0, d, v)));
type B = { t: number; b: number[] };

/** Payoff curve from any f(S) on S ∈ [-1,1] (same geometry as motifs' Payoff, but with an explicit f and a fixed scale `sc` px/unit),
 *  mint above zero / coral below via clipPaths (ids must be unique), or mono / dashed. */
export const PayCurve: React.FC<{ f: (S: number) => number; id: string; x?: number; y?: number; w?: number; h?: number; e?: number; sc: number; axis?: boolean; o?: number; mono?: string; sw?: number; dash?: boolean; s0?: number; s1?: number }> =
  ({ f, id, x = 960, y = 470, w = 900, h = 520, e = 1, sc, axis = true, o = 1, mono, sw = 3, dash, s0 = -1, s1 = 1 }) => {
  const N = 160; const pts = Array.from({ length: N + 1 }, (_, i) => { const S = lerp(s0, s1, i / N); return [x + S * (w / 2), y - f(S) * sc] as const; }); const d = path(pts);
  return <g opacity={o}>
    <defs>
      <clipPath id={`${id}u`}><rect x={x - w / 2 - 40} y={y - 1200} width={w + 80} height={1200} /></clipPath>
      <clipPath id={`${id}d`}><rect x={x - w / 2 - 40} y={y} width={w + 80} height={1200} /></clipPath>
    </defs>
    {axis && <g>
      <line x1={x - w / 2 - 30} x2={x + w / 2 + 30} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.4} />
      <line x1={x} x2={x} y1={y - h / 2} y2={y + h / 2} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="3 8" />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x - w / 2 + (i * w) / 20} x2={x - w / 2 + (i * w) / 20} y1={y - 5} y2={y + 5} stroke={W(0.35)} strokeWidth={1} />)}
    </g>}
    {dash ? dr(d, 1, mono ?? W(0.4), sw, { strokeDasharray: "9 10", opacity: e }) : mono ? <Glow d={d} c={mono} sw={sw} e={e} /> : <>
      <g clipPath={`url(#${id}u)`}><Glow d={d} c={POS} sw={sw} e={e} /></g>
      <g clipPath={`url(#${id}d)`}><Glow d={d} c={NEG} sw={sw} e={e} /></g></>}
  </g>;
};
export const PS = PAYOFF.putSpread;
export const MIRROR = (S: number) => -PAYOFF.putSpread(S); // lose small, win big (the opposite shape)

// ── hero/zero/same · a day-ring spins up (rays on "hero"), "0DTE" lands on "zero", "S&P options" pill, a coral arc closes the ring
// on "expire" (born and dead the same day), "expires same afternoon" on "same".  b = [hero, zero, options, expire, same]
export const Zero06: React.FC<B> = ({ t, b }) => {
  const [he, ze, op, ex, sa] = b; const cx = 960, cy = 430; const life = rp(t, ex, 1.0, EIO);
  return <Svg>
    <TickRing x={cx} y={cy} r={300} t={t} n={96} major={8} o={0.5} e={rp(t, 0, 1.1, EIO)} spin={6} />
    <circle cx={cx} cy={cy} r={250} fill="none" stroke={W(0.14)} strokeWidth={1.2} />
    <Rays x={cx} y={cy} t={t} at={he} c={GOLD} n={24} r0={320} r1={150} />
    <Rings x={cx} y={cy} t={t} at={ze} c={POS} R={420} n={3} />
    {t >= ze - 0.15 && <g transform={`translate(${cx},${cy + 60}) scale(${slam(t, ze - 0.15)})`}><Big x={0} y={0} s="0DTE" size={170} /></g>}
    {life > 0 && <g transform={`translate(${cx},${cy}) rotate(-90)`}>
      <circle r={340} fill="none" stroke={NEG} strokeWidth={2.6} pathLength={1} strokeDasharray={`${life} 1`} strokeLinecap="round" />
      <circle r={340} fill="none" stroke={NEG} strokeOpacity={0.12} strokeWidth={12} pathLength={1} strokeDasharray={`${life} 1`} /></g>}
    {life > 0 && <circle cx={cx + Math.cos(-Math.PI / 2 + life * Math.PI * 2) * 340} cy={cy + Math.sin(-Math.PI / 2 + life * Math.PI * 2) * 340} r={9} fill={NEG} />}
    <Pill x={cx} y={830} s="S&P options" size={34} o={rp(t, op, 0.4) * (1 - rp(t, sa, 0.3))} />
    <Pill x={cx} y={830} s="expires same afternoon" size={34} bg={C.peach} o={rp(t, sa, 0.4)} />
  </Svg>;
};

// ── pitch/four · DayDecay draws; GOLD "sell" dot at 10:00 on "sell"; the cursor runs to 4 pm on "four"; "time value → 0" on "gone";
// "you keep it" mint pill on "keep".  b = [sell, four, gone, keep]
export const Pitch06: React.FC<B> = ({ t, b }) => {
  const [se, fo, go, ke] = b; const x0 = 300, x1 = 1620, y0 = 760, h = 460; const now = t < se ? -1 : t < fo ? 0 : rp(t, fo, 1.6, EIO);
  return <Svg>
    <DayDecay t={t} x0={x0} x1={x1} y0={y0} h={h} e={rp(t, 0, 1.2, EIO)} now={now} />
    <g opacity={rp(t, se, 0.4)}><circle cx={x0} cy={y0 - h} r={14} fill="none" stroke={GOLD} strokeWidth={3} /><Pill x={x0 + 120} y={y0 - h - 40} s="sell" bg={GOLD} size={32} /></g>
    <Rings x={x0} y={y0 - h} t={t} at={se} c={GOLD} R={160} n={2} />
    <g opacity={rp(t, go, 0.4)}><Lb x={x1} y={y0 - 70} s="time value → 0" size={34} c="#fff" a="end" /></g>
    <Rings x={x1} y={y0} t={t} at={go} c={POS} R={200} n={2} />
    <Pill x={1180} y={300} s="you keep it" bg={POS} size={34} o={rp(t, ke, 0.4)} />
  </Svg>;
};

/** a row of n small check marks between xA and xB at y; shown(i) = 0..1 per tick; col(i) colour. */
const Checks: React.FC<{ n: number; xA: number; xB: number; y: number; shown: (i: number) => number; col: (i: number) => string; drop?: (i: number) => number }> = ({ n, xA, xB, y, shown, col, drop }) =>
  <g>{Array.from({ length: n }, (_, i) => { const x = lerp(xA, xB, i / (n - 1)); const e = shown(i); const dy = drop ? drop(i) : 0; return e > 0 ? <g key={i} opacity={c01(e * 2) * (1 - c01(dy / 260))} transform={`translate(${x},${y + dy})`}>
    <circle r={19} fill="none" stroke={col(i)} strokeOpacity={0.35} strokeWidth={1.2} />
    {dr("M-9,1 L-2,8 L10,-8", e, col(i), 2.6)}</g> : null; })}</g>;

// ── thirty · 30 mint checks tick in one by one; "30" lands on "thirty"; "winning days"; a mint thread through them on "row".  b = [thirty, winning, row]
export const Thirty06: React.FC<B> = ({ t, b }) => {
  const [th, wi, ro] = b; const step = Math.max(0.02, (th - 0.1) / 30);
  return <Svg>
    <Big x={960} y={400} s={String(Math.round(count(t, 0.1, th - 0.1, 30)))} size={170} c={POS} />
    <Checks n={30} xA={230} xB={1690} y={560} shown={(i) => rp(t, 0.1 + i * step, 0.25)} col={() => POS} />
    <Glow d="M230,610 L1690,610" c={POS} sw={2} e={rp(t, ro - 0.3, 0.7, EIO)} />
    <g opacity={rp(t, wi, 0.4)}><Lb x={960} y={690} s="winning days in a row" size={34} c="#fff" /></g>
  </Svg>;
};

// ── test/days/span · the dim golden-angle field of 1,951 trading days sweeps out, the counter lands on "fifty-one"; "trading days";
// a timeline "Sep 2016" (on "September") → "Oct 2026" (on "October").  b = [one, fiftyOne, trading, sep, oct]
export const Days06: React.FC<B> = ({ t, b }) => {
  const [on, fi, tr, se, oc] = b; const tl = rp(t, se, oc - se + 0.3, EIO);
  return <Svg>
    <DotField t={t} n={Z.days} win={Z.putSpread.win / 100} x={620} y={420} r={300} e={rp(t, on - 0.3, fi - on + 0.3, EIO)} eCol={0} seed={5} />
    {t >= on - 0.1 && <Big x={1360} y={450} s={lvl(count(t, on, fi - on, Z.days))} size={160} />}
    <g opacity={rp(t, tr, 0.4)}><Lb x={1360} y={525} s="trading days" size={36} c="#fff" /></g>
    <g opacity={rp(t, se, 0.4)}>
      <line x1={300} x2={lerp(300, 1620, tl)} y1={820} y2={820} stroke={W(0.6)} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={lerp(300, 1620, i / 10)} x2={lerp(300, 1620, i / 10)} y1={810} y2={830} stroke={W(0.45)} strokeWidth={1.4} opacity={tl >= i / 10 ? 1 : 0} />)}
      <circle cx={300} cy={820} r={7} fill="#fff" /><Lb x={300} y={870} s={Z.from} size={32} c="#fff" /></g>
    <g opacity={rp(t, oc, 0.4)}><circle cx={1620} cy={820} r={7} fill="#fff" /><Lb x={1620} y={870} s={Z.to} size={32} c="#fff" /></g>
  </Svg>;
};

// ── quotes · a dense grid of minute cells (illustrative, no values): each cell = a pair of ticks (bid low, ask high); a sweep runs minute by minute;
// "real" pill, bid ticks light on "bid", ask ticks on "ask", rows multiply on "option", "every minute" on "minute".  b = [real, bid, ask, option, minute]
export const Quotes06: React.FC<B> = ({ t, b }) => {
  const [re, bi, as, op, mi] = b; const cols = 60, rows = 12; const X0 = 300, X1 = 1680, Y0 = 250, Y1 = 690;
  const rowsOn = lerp(4, rows, rp(t, op, 0.8, EIO)); const sweep = (t * 22) % (cols + 8);
  const bl = rp(t, bi, 0.4), al = rp(t, as, 0.4);
  return <Svg>
    {Array.from({ length: rows }, (_, r) => r < rowsOn ? Array.from({ length: cols }, (_, k) => { const x = lerp(X0, X1, k / (cols - 1)), y = lerp(Y0, Y1, r / (rows - 1)); const hot = Math.abs(k - sweep) < 1.5 ? 1 : 0;
      const ro = c01(rowsOn - r) * rp(t, 0.05 + k * 0.012, 0.3);
      return <g key={`${r}-${k}`} opacity={ro}>
        <line x1={x - 6} x2={x + 6} y1={y + 6} y2={y + 6} stroke={bl > 0 ? GOLD : W(0.5)} strokeOpacity={0.35 + 0.5 * bl + 0.3 * hot} strokeWidth={1.6} />
        <line x1={x - 6} x2={x + 6} y1={y - 6} y2={y - 6} stroke={al > 0 ? TEAL : W(0.5)} strokeOpacity={0.35 + 0.5 * al + 0.3 * hot} strokeWidth={1.6} />
      </g>; }) : null)}
    <line x1={lerp(X0, X1, sweep / (cols - 1))} x2={lerp(X0, X1, sweep / (cols - 1))} y1={Y0 - 30} y2={Y1 + 30} stroke={POS} strokeOpacity={0.5 * rp(t, mi, 0.4) + 0.15} strokeWidth={1.6} />
    <g opacity={bl}><Lb x={X0 - 30} y={Y0 + 44} s="bid" size={30} c={GOLD} a="end" /></g>
    <g opacity={al}><Lb x={X0 - 30} y={Y0 - 12} s="ask" size={30} c={TEAL} a="end" /></g>
    <Pill x={960} y={150} s="real quotes" size={32} o={rp(t, re, 0.4)} />
    <Pill x={960} y={800} s="every option · every minute" size={32} o={rp(t, mi, 0.4)} />
  </Svg>;
};

// ── cost/course · a small ring with a thin data cube, "$10.94" lands on "ten"; "<" on "cheaper"; a big EMPTY dashed ring "the course" (no price).
// b = [ten, cents, cheaper, course]
export const Cost06: React.FC<B> = ({ t, b }) => {
  const [te, , ch, co] = b; const cx = 660, cy = 420; const cube = "M0,-60 L52,-30 L52,30 L0,60 L-52,30 L-52,-30 Z M0,-60 L0,0 M0,0 L52,30 M0,0 L-52,30";
  return <Svg>
    <TickRing x={cx} y={cy} r={140} t={t} n={60} major={5} o={0.5} e={rp(t, 0, 0.8, EIO)} spin={8} />
    <g transform={`translate(${cx},${cy})`}><Glow d={cube} c={POS} sw={2.2} e={rp(t, 0.1, 0.9, EIO)} /></g>
    {t >= te && <g transform={`translate(${cx},${cy + 280}) scale(${slam(t, te)})`}><Big x={0} y={0} s={money(Z.dataCost)} size={120} c={POS} /></g>}
    <g opacity={rp(t, te + 0.3, 0.4)}><Lb x={cx} y={cy + 340} s="the data" size={32} c="#fff" /></g>
    <g opacity={rp(t, ch, 0.4)}><Lb x={1010} y={cy + 40} s="<" size={120} c="#fff" w={300} /></g>
    <g opacity={rp(t, co, 0.5)}>
      <circle cx={1360} cy={cy} r={300 * rp(t, co, 0.7, EZ)} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="10 12" />
      <Lb x={1360} y={cy + 380} s="the course" size={34} c={W(0.8)} /></g>
  </Svg>;
};

// ── ten/bid/fee/hold · TICK: a 12-hour clock snaps in on the cue; entry dot at 10 on "ten"; "open" pill; a BLANK toll ladder
// (mid on "sell", bid on "bid", ask on "ask", coral band) + a small TollGate on "bid"; "$1 / contract" on "dollar"; the hand sweeps 10 → 4 on "hold"/"four", "4 pm close".
// b = [ten, open, sell, bid, ask, dollar, hold, four, close]
export const Clock06: React.FC<B> = ({ t, b }) => {
  const [te, op, se, bi, as, dl, ho, fo, cl] = b; const cx = 540, cy = 430, r = 250;
  const hr = 10 + 6 * rp(t, ho, fo - ho + 0.4, EIO); const ang = (h: number) => ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const P = (h: number, rr: number) => [cx + Math.cos(ang(h)) * rr, cy + Math.sin(ang(h)) * rr] as const;
  const arc = (h0: number, h1: number, rr: number) => { const n = 40; return path(Array.from({ length: n + 1 }, (_, i) => P(lerp(h0, h1, i / n), rr))); };
  const sn = rp(t, 0, 0.25, EIO); const [hx, hy] = P(hr, r - 70); const [ex, ey] = P(10, r); const [fx, fy] = P(16, r);
  return <Svg>
    <g opacity={sn} transform={`translate(${cx},${cy}) scale(${lerp(1.15, 1, sn)}) translate(${-cx},${-cy})`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.5)} strokeWidth={1.6} />
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const L = i % 5 ? 8 : 20; return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r - L)} y2={cy + Math.sin(a) * (r - L)} stroke={W(i % 5 ? 0.3 : 0.7)} strokeWidth={i % 5 ? 1 : 2} />; })}
      {dr(arc(10, 16, r + 22), 1, W(0.25), 2, { strokeDasharray: "3 8" })}
      <Glow d={arc(10, hr, r + 22)} c={POS} sw={2.6} e={t >= ho ? 1 : 0} />
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={9} fill="#fff" />
    </g>
    <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={340} n={3} />
    <g opacity={rp(t, te, 0.3)}><circle cx={ex} cy={ey} r={13} fill={GOLD} /><Lb x={ex - 30} y={ey - 22} s="10:00" size={34} c={GOLD} a="end" /></g>
    <Rings x={ex} y={ey} t={t} at={te} c={GOLD} R={120} n={2} />
    <g opacity={rp(t, fo + 0.3, 0.4)}><circle cx={fx} cy={fy} r={13} fill={POS} /><Lb x={fx + 30} y={fy + 40} s="4 pm" size={34} c={POS} a="start" /></g>
    <Pill x={cx} y={780} s="open the trade" size={30} o={rp(t, op, 0.4) * (1 - rp(t, dl, 0.3))} />
    <Pill x={cx} y={780} s="$1 / contract" size={34} bg={C.peach} o={rp(t, dl, 0.4) * (1 - rp(t, cl, 0.3))} />
    <Pill x={cx} y={780} s="hold to the close" size={30} o={rp(t, cl, 0.4)} />
    <Toll t={t} bid={0.38} mid={0.5} ask={0.62} lo={0} hi={1} x={1370} y0={760} y1={200} w={560} eMid={rp(t, se, 0.4)} eBid={rp(t, bi, 0.4)} eAsk={rp(t, as, 0.4)} band={rp(t, as + 0.2, 0.8, EIO)} />
    <TollGate x={1370} y={850} s={0.42} t={t} e={rp(t, bi, 0.6, EIO)} />
  </Svg>;
};

// ── nosig · a sine "signal" struck on "signals", a funnel "filter" struck on "filters", "how it's sold" pill on "sold".  b = [signals, filters, sold]
export const NoSig06: React.FC<B> = ({ t, b }) => {
  const [si, fi, so] = b; const wave = path(Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(300, 820, u), 420 - Math.sin(u * Math.PI * 6) * 90 * Math.sin(u * Math.PI)] as const; }));
  const fun = "M1140,300 L1580,300 L1400,470 L1400,560 L1320,560 L1320,470 Z";
  return <Svg>
    <Glow d={wave} c={TEAL} sw={2.6} e={rp(t, 0, 0.8, EIO)} />
    <Lb x={560} y={600} s="signals" size={36} c="#fff" o={rp(t, 0.2, 0.4)} />
    <Strike x0={280} y0={520} x1={840} y1={320} e={rp(t, si + 0.15, 0.3, EIO)} />
    <Glow d={fun} c={GOLD} sw={2.4} e={rp(t, 0.3, 0.8, EIO)} />
    {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1200 + k * 80} cy={260 - (k % 2) * 30} r={7} fill={W(0.7)} opacity={rp(t, 0.5, 0.4)} />)}
    <Lb x={1360} y={600} s="filters" size={36} c="#fff" o={rp(t, 0.4, 0.4)} />
    <Strike x0={1100} y0={540} x1={1620} y1={280} e={rp(t, fi + 0.15, 0.3, EIO)} />
    <Pill x={960} y={780} s="how it's sold" size={36} o={rp(t, so, 0.4)} />
  </Svg>;
};

// ── ps/short/long · the put-spread payoff draws on "put"; GOLD short-strike line on "sell" with "~10% chance" on "ten"; TEAL long strike on "buy";
// "25 pts" brace on "twenty-five"; the floor below the long strike glows TEAL on "protection".  b = [put, short, ten, long, twentyFive, protection]
const SP = { x: 960, y: 420, w: 1100, sc: (520 * 0.44) / 0.19 };
const sx = (S: number) => SP.x + S * (SP.w / 2);
export const Spread06: React.FC<B> = ({ t, b }) => {
  const [pu, sh, te, lo, tw, pr] = b; const xs = sx(-0.2), xl = sx(-0.45); const fl = rp(t, pr, 0.8, EIO);
  const floor = path(Array.from({ length: 30 }, (_, i) => { const S = lerp(-1, -0.45, i / 29); return [sx(S), SP.y - PS(S) * SP.sc] as const; }));
  return <Svg>
    <PayCurve f={PS} id="o06sp" x={SP.x} y={SP.y} w={SP.w} sc={SP.sc} h={520} e={rp(t, pu - 0.2, 1.1, EIO)} />
    <Pill x={960} y={800} s="put spread" size={34} o={rp(t, pu, 0.4)} />
    <g opacity={rp(t, sh, 0.4)}>{dr(`M${xs},170 L${xs},700`, rp(t, sh, 0.6, EIO), GOLD, 2, { strokeDasharray: "6 8" })}<Lb x={xs + 14} y={170} s="sell" size={32} c={GOLD} a="start" /></g>
    <g opacity={rp(t, te, 0.4)}><Lb x={xs + 14} y={215} s="~10% chance" size={28} c={W(0.8)} a="start" /></g>
    <g opacity={rp(t, lo, 0.4)}>{dr(`M${xl},170 L${xl},700`, rp(t, lo, 0.6, EIO), TEAL, 2, { strokeDasharray: "6 8" })}<Lb x={xl - 14} y={170} s="buy" size={32} c={TEAL} a="end" /></g>
    <g opacity={rp(t, tw, 0.4)}>
      <path d={`M${xl},700 L${xl},720 L${xs},720 L${xs},700`} fill="none" stroke="#fff" strokeWidth={2} />
      <Lb x={(xl + xs) / 2} y={765} s="25 pts" size={32} c="#fff" /></g>
    {fl > 0 && <Glow d={floor} c={TEAL} sw={4} e={fl} />}
    <g opacity={fl}><Lb x={sx(-0.75)} y={SP.y - PS(-0.75) * SP.sc + 60} s="protection" size={30} c={TEAL} /></g>
  </Svg>;
};

// ── oct/lvl/sell/buy/n80/close/n78 · one real day (13 Oct 2026): 10:00 → 4 pm axis, spot 7,808, short 7,775 (GOLD), long 7,750 (TEAL), "+$80" collected,
// a straight dashed line to the 7,805 close, "+$78" kept.  b = [date, spot, short, long, eighty, closes, closeLvl, kept]
const EX = Z.ex;
export const Oct1306: React.FC<B> = ({ t, b }) => {
  const [da, sp, sh, lo, ei, cs, cl, ke] = b; const X0 = 420, X1 = 1500; const Y = (v: number) => lerp(820, 220, (v - 7735) / 85);
  const ln = rp(t, cs, cl - cs + 0.4, EIO);
  return <Svg>
    <Pill x={960} y={130} s={EX.date} size={34} o={rp(t, da, 0.4)} />
    <line x1={X0} x2={X1} y1={840} y2={840} stroke={W(0.4)} strokeWidth={1.4} opacity={rp(t, 0, 0.5)} />
    <g opacity={rp(t, 0.2, 0.5)}><Lb x={X0} y={885} s={Z.entry} size={28} c={W(0.7)} /><Lb x={X1} y={885} s={Z.close} size={28} c={W(0.7)} /></g>
    <g opacity={rp(t, sp, 0.4)}>
      {dr(`M${X0},${Y(EX.spx)} L${X1},${Y(EX.spx)}`, 1, W(0.22), 1.4, { strokeDasharray: "3 8" })}
      <circle cx={X0} cy={Y(EX.spx)} r={10} fill="#fff" /><Lb x={X0 - 26} y={Y(EX.spx) + 14} s={lvl(EX.spx)} size={44} c="#fff" a="end" /></g>
    <Rings x={X0} y={Y(EX.spx)} t={t} at={sp} c="#fff" R={140} n={2} />
    <g opacity={rp(t, sh, 0.4)}><Glow d={`M${X0},${Y(EX.shortK)} L${X1},${Y(EX.shortK)}`} c={GOLD} sw={2.4} e={rp(t, sh, 0.7, EIO)} />
      <Lb x={X1 + 26} y={Y(EX.shortK) + 14} s={lvl(EX.shortK)} size={40} c={GOLD} a="start" /><Lb x={X1 + 26} y={Y(EX.shortK) + 50} s="sell" size={28} c={W(0.7)} a="start" /></g>
    <g opacity={rp(t, lo, 0.4)}><Glow d={`M${X0},${Y(EX.longK)} L${X1},${Y(EX.longK)}`} c={TEAL} sw={2.4} e={rp(t, lo, 0.7, EIO)} />
      <Lb x={X1 + 26} y={Y(EX.longK) + 14} s={lvl(EX.longK)} size={40} c={TEAL} a="start" /><Lb x={X1 + 26} y={Y(EX.longK) + 50} s="buy" size={28} c={W(0.7)} a="start" />
      <rect x={X0} y={Y(EX.shortK)} width={(X1 - X0) * rp(t, lo + 0.3, 0.8, EIO)} height={Y(EX.longK) - Y(EX.shortK)} fill={NEG} fillOpacity={0.07} /></g>
    {t >= ei && <g opacity={1 - 0.5 * rp(t, ke, 0.4)} transform={`translate(760,450) scale(${slam(t, ei)})`}><Big x={0} y={0} s={money(EX.credit, "+")} size={104} c={POS} /></g>}
    <g opacity={rp(t, ei + 0.3, 0.4)}><Lb x={760} y={498} s="collected" size={28} c={W(0.75)} /></g>
    {ln > 0 && <>{dr(`M${X0},${Y(EX.spx)} L${X1},${Y(EX.close)}`, ln, "#fff", 2.4, {})}</>}
    <g opacity={rp(t, cl, 0.4)}><circle cx={X1} cy={Y(EX.close)} r={10} fill="#fff" /><Lb x={X1 + 26} y={Y(EX.close) + 14} s={lvl(EX.close)} size={40} c="#fff" a="start" /><Lb x={X1 + 26} y={Y(EX.close) - 40} s="close" size={28} c={W(0.7)} a="start" /></g>
    {t >= ke && <g transform={`translate(1200,450) scale(${slam(t, ke)})`}><Big x={0} y={0} s={money(EX.kept, "+")} size={124} c={POS} /></g>}
    <g opacity={rp(t, ke + 0.3, 0.4)}><Lb x={1200} y={498} s="kept" size={30} c="#fff" /></g>
    <Rings x={1200} y={420} t={t} at={ke} c={POS} R={260} n={2} />
  </Svg>;
};

// ── guess/n929/n84/n1250 (one spec, one field) · the dim 1,951-day field with a "?" ("10 years" on "ten"); DING: the field colours to 92.9% mint
// and "92.9%" slams on the cue; then the field slides left and two bars land: "+$84" avg win (tiny) on "eighty-four", "−$1,250" avg loss (huge) on "one".
// b = [ten, win, n929, percent, n84, eightyFour, one, loss]
export const Win06: React.FC<B> = ({ t, b }) => {
  const [te, wi, n9, pc, n8, e84, on] = b; const m = rp(t, n8, 0.9, EIO); const ps = Z.putSpread;
  const fx = lerp(lerp(960, 720, rp(t, n9, 0.6, EIO)), 420, m), fr = lerp(330, 230, m); const k = 0.36; const Y0 = 300;
  return <Svg>
    <DotField t={t} n={Z.days} win={ps.win / 100} x={fx} y={lerp(450, 420, m)} r={fr} eCol={rp(t, n9, 0.7)} seed={5} o={lerp(0.6, 1, rp(t, n9, 0.5))} />
    {t < n9 + 0.6 && <g opacity={1 - rp(t, n9, 0.4)}><QMark t={t} fs={false} x={960} y={450} size={300} at={0.15} /></g>}
    <Rings x={960} y={450} t={t} at={wi} c={C.peach} R={360} n={2} />
    <Pill x={960} y={860} s="10 years" size={32} o={rp(t, te, 0.4) * (1 - rp(t, n9, 0.3))} />
    <Rings x={fx} y={450} t={t} at={n9} c={POS} R={520} n={4} />
    {t >= n9 && <g transform={`translate(${lerp(1430, 420, m)},${lerp(510, 760, m)}) scale(${slam(t, n9) * lerp(1, 0.55, m)})`}><Big x={0} y={0} s={pct(ps.win)} size={180} c={POS} /></g>}
    <g opacity={rp(t, pc, 0.4) * (1 - m)}><Lb x={1430} y={580} s="of days won" size={34} c="#fff" /></g>
    {m > 0 && <g opacity={m}>
      <ZeroBars t={t} vals={[ps.avgWin, ps.avgLoss]} labels={["", ""]} land={[e84, on]} x={1230} y={Y0} w={900} scale={k} fmt={() => ""} />
      {t >= e84 && <Big x={1005} y={Y0 - ps.avgWin * k - 40} s={money(ps.avgWin, "+")} size={84} c={POS} o={rp(t, e84, 0.3)} />}
      {t >= on && <Big x={1455} y={Y0 - ps.avgLoss * k + 96} s={money(ps.avgLoss)} size={92} c={NEG} o={rp(t, on, 0.3)} />}
      <g opacity={rp(t, e84, 0.4)}><Lb x={1005} y={Y0 + 44} s="avg win" size={30} c={W(0.8)} /></g>
      <g opacity={rp(t, on, 0.4)}><Lb x={1455} y={Y0 - 22} s="avg loss" size={30} c={W(0.8)} /></g>
      <Rings x={1455} y={Y0 - ps.avgLoss * k} t={t} at={on + 0.2} c={NEG} R={240} n={2} />
    </g>}
  </Svg>;
};
const pct = (v: number) => `${v.toFixed(1)}%`;

// ── oct16/n2412 · 16 Oct 2026: 7,740 (on its "seven") → straight coral drop to 7,659 (on its "seven"); CRASH on the cue: shake + coral rings,
// "−$2,412" counts and lands on "two"; "same trade".  b = [later, s7740, s7659, crash, two]
export const Oct1606: React.FC<B> = ({ t, b }) => {
  const [la, a, z, cr, tw] = b; const B0 = Z.bad; const XA = 520, XB = 1400; const Y = (v: number) => lerp(780, 240, (v - 7650) / 100);
  const ln = rp(t, z, 1.0, EIO); const sh = shake(t, cr, 18);
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <Pill x={960} y={140} s={B0.date} size={34} o={rp(t, 0.1, 0.4)} />
      <g opacity={rp(t, la, 0.4)}><Lb x={960} y={200} s="3 days later" size={28} c={W(0.7)} /></g>
      <g opacity={rp(t, a, 0.4)}><circle cx={XA} cy={Y(B0.from)} r={10} fill="#fff" /><Lb x={XA - 26} y={Y(B0.from) + 14} s={lvl(B0.from)} size={44} c="#fff" a="end" /></g>
      {ln > 0 && <Glow d={`M${XA},${Y(B0.from)} L${XB},${Y(B0.to)}`} c={NEG} sw={t >= cr ? 4 : 2.6} e={ln} />}
      <g opacity={rp(t, z + 0.8, 0.4)}><circle cx={XB} cy={Y(B0.to)} r={10} fill={NEG} /><Lb x={XB + 26} y={Y(B0.to) + 14} s={lvl(B0.to)} size={44} c={NEG} a="start" /></g>
      {t >= cr && <g transform={`translate(720,700) scale(${slam(t, cr)})`}><Big x={0} y={0} s={cm(t, cr, tw - cr, B0.loss)} size={140} c={NEG} /></g>}
      <g opacity={rp(t, cr + 0.3, 0.4)}><Lb x={720} y={770} s="same trade" size={32} c="#fff" /></g>
    </g>
    <Rings x={XB} y={Y(B0.to)} t={t} at={cr} c={NEG} R={460} n={4} />
    <Rays x={720} y={650} t={t} at={cr} c={NEG} n={18} r0={170} r1={160} />
  </Svg>;
};

// ── n30 · 30 mint checks (good days), "30 good days" on "thirty"; one coral bar sweeps through on "in" and wipes them; "1 afternoon".  b = [thirty, in]
export const Wipe06: React.FC<B> = ({ t, b }) => {
  const [th, inn] = b; const sw = rp(t, inn, 0.8, EIO); const bx = lerp(170, 1750, sw);
  return <Svg>
    <Checks n={30} xA={230} xB={1690} y={520} shown={(i) => rp(t, 0.05 + i * 0.025, 0.2)} col={(i) => (lerp(230, 1690, i / 29) < bx && sw > 0 ? NEG : POS)} drop={(i) => (lerp(230, 1690, i / 29) < bx && sw > 0 ? (bx - lerp(230, 1690, i / 29)) * 0.6 : 0)} />
    <g opacity={rp(t, th, 0.4)}><Big x={960} y={400} s="30" size={150} c={POS} o={1 - 0.6 * sw} /><Lb x={960} y={660} s="good days" size={34} c="#fff" o={1 - sw} /></g>
    {sw > 0 && sw < 1 && <><rect x={bx - 14} y={420} width={28} height={200} rx={8} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={2.6} /><line x1={170} x2={bx} y1={520} y2={520} stroke={NEG} strokeWidth={4} strokeOpacity={0.6} /></>}
    <g opacity={rp(t, inn + 0.4, 0.4)}><Pill x={960} y={760} s="one afternoon" bg={NEG} size={36} /></g>
  </Svg>;
};

// ── total/n19942 · a 10-year ring (10 major ticks) draws on "ten"; BOOM on the cue: "−$19,942" slams and counts to land on "thousand",
// the ring ticks turn coral, coral rings + rays; "per contract" on "per".  b = [ten, boom, thousand, per]
export const Total06: React.FC<B> = ({ t, b }) => {
  const [te, bo, th, pe] = b; const cx = 960, cy = 460, r = 330; const cor = rp(t, bo, 0.8);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={cor > 0 ? NEG : W(0.4)} strokeOpacity={0.5} strokeWidth={1.4} pathLength={1} strokeDasharray={`${rp(t, te, 0.9, EIO)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    {Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; const e = rp(t, te + i * 0.08, 0.3);
      return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + 26)} y2={cy + Math.sin(a) * (r + 26)} stroke={cor > 0 ? NEG : "#fff"} strokeWidth={2.4} opacity={e} />; })}
    <g opacity={rp(t, te, 0.4) * (1 - 0.4 * cor)}><Lb x={cx} y={cy + r + 80} s="10 years" size={32} c="#fff" /></g>
    {t >= bo && <g transform={`translate(${cx},${cy + 60}) scale(${slam(t, bo)})`}><Big x={0} y={0} s={cm(t, bo, th - bo, Z.putSpread.total)} size={190} c={NEG} /></g>}
    <Rings x={cx} y={cy} t={t} at={bo} c={NEG} R={640} n={4} />
    <Rays x={cx} y={cy} t={t} at={bo} c={NEG} n={24} r0={360} r1={180} />
    <g opacity={rp(t, pe, 0.4)}><Lb x={cx} y={cy + 140} s="per contract" size={36} c="#fff" /></g>
  </Svg>;
};

// ── rate/shapev · "win rate" pill, "≠ edge" on "edge"; the put-spread shape (small win · big loss) on "shape", its mirror (small loss · big win) on "is".
// b = [rate, edge, shape, is]
export const Shape06: React.FC<B> = ({ t, b }) => {
  const [ra, ed, sh, is] = b; const sc = (380 * 0.44) / 0.19;
  return <Svg>
    <Pill x={820} y={170} s="win rate" size={36} o={rp(t, ra, 0.4)} />
    <g opacity={rp(t, ed, 0.4)}><path d="M992,160 L1036,160 M992,178 L1036,178 M1026,140 L1002,198" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" /><Lb x={1060} y={186} s="edge" size={48} c="#fff" a="start" /></g>
    <g opacity={rp(t, ed, 0.4)}><PayCurve f={PS} id="o06sa" x={560} y={500} w={640} h={380} sc={sc} e={rp(t, ed, 1.2, EIO)} />
      <Lb x={560} y={800} s="small win · big loss" size={30} c={W(0.85)} /></g>
    <g opacity={rp(t, is - 0.1, 0.4)}><PayCurve f={MIRROR} id="o06sb" x={1360} y={500} w={640} h={380} sc={sc} e={rp(t, is - 0.1, 0.9, EIO)} />
      <Lb x={1360} y={800} s="small loss · big win" size={30} c={W(0.85)} /></g>
    <Rings x={1360} y={500} t={t} at={is} c={POS} R={360} n={2} />
  </Svg>;
};

// ── agent · around the OpenHedge logo (drawn by the act at 960,300, ALONE): an agent orbit of 100 tiny nodes on "agent";
// "founder" pill on "founded"; the opposite shape (mirror payoff, no numbers) on "opposite".  b = [agent, founded, opposite]
export const Agent06: React.FC<B> = ({ t, b }) => {
  const [ag, fd, op] = b; const e = rp(t, 0, 0.9, EIO); const lit = rp(t, ag, 0.5);
  return <Svg>
    <g opacity={e}>
      <ellipse cx={960} cy={300} rx={420 * e} ry={150 * e} fill="none" stroke={W(0.25)} strokeDasharray="2 8" />
      <ellipse cx={960} cy={300} rx={300 * e} ry={110 * e} fill="none" stroke={W(0.18)} />
      {Array.from({ length: 100 }, (_, i) => { const a = i * GA + t * 0.2; const rr = 0.72 + 0.28 * ((i * 0.618) % 1); return <circle key={i} cx={960 + Math.cos(a) * 420 * rr * e} cy={300 + Math.sin(a) * 150 * rr * e} r={i % 10 === 0 ? 4 + 2 * lit : 2.2} fill={i % 10 === 0 ? C.peach : W(0.55)} />; })}
    </g>
    <Rings x={960} y={300} t={t} at={ag} c={C.peach} R={360} n={2} />
    <g opacity={rp(t, fd, 0.4)} transform={`translate(0,${(1 - rp(t, fd, 0.4)) * 12})`}><Pill x={960} y={500} s="founder" size={32} /></g>
    <g opacity={rp(t, op - 0.2, 0.4)}><PayCurve f={MIRROR} id="o06ag" x={960} y={720} w={560} h={240} sc={(240 * 0.44) / 0.19} e={rp(t, op - 0.2, 0.9, EIO)} />
      <Pill x={960} y={872} s="opposite shape" bg={POS} size={30} /></g>
  </Svg>;
};

// ── hook · the put spread again; its protection leg (TEAL) fades on "protection" → the shape falls open (naked short put); "costs" coral; "?" on "maybe".
// b = [protection, costs, maybe]
export const Hook06: React.FC<B> = ({ t, b }) => {
  const [pr, co, ma] = b; const k = 1 - rp(t, pr, 1.2, EIO); const f = (S: number) => 0.06 - mx(-0.2 - S) + k * mx(-0.45 - S); const sc = 480;
  const xl = 960 - 0.45 * 550; const leg = path(Array.from({ length: 30 }, (_, i) => { const S = lerp(-1, -0.45, i / 29); return [960 + S * 550, 380 - PS(S) * sc] as const; }));
  return <Svg>
    <PayCurve f={f} id="o06hk" x={960} y={380} w={1100} h={520} sc={sc} e={rp(t, 0, 0.6, EIO)} />
    <g opacity={k}><Glow d={leg} c={TEAL} sw={3} e={1} /><Lb x={xl - 120} y={380 - PS(-0.75) * sc + 60} s="protection" size={30} c={TEAL} /></g>
    {dr(`M${xl},200 L${xl},760`, 1, TEAL, 1.6, { strokeDasharray: "6 8", opacity: 0.6 * k })}
    <g opacity={rp(t, co, 0.4)}><Pill x={760} y={860} s="costs money" bg={NEG} size={32} /></g>
    {t >= ma - 0.1 && <QMark t={t} fs={false} x={1460} y={640} size={230} at={ma - 0.1} />}
  </Svg>;
};
