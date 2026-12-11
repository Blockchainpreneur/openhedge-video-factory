// HFT v1 · 07_makers — test 5 "Who gets paid?": the market maker. An order-book ladder (bids = mint rungs below, asks = coral rungs above,
// GOLD dashed mid) with ONE resting order (white capsule on the best ask). Rebate +0.005% = +0.5 bps; takers hit the resting order
// (random / better model / better cable); the old price; OKX $5.84B/day; zero-sum mirror +$315,000 / −$315,000 a day; 0.54 vs 0.50 bps
// under a magnifier; 1 ms; a parametric heart (charity); pick-off: 10 ms, $89.5M/day, −$16,300/day; 5 / 95 waffle; a field of tiny trades;
// "?" and a thin gift-box outline. Rung lengths, tick fields and waffle positions are ILLUSTRATIVE shapes (never labelled with numbers).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, fmtN, TickRing, Pulse, StepPair, rp, lerp, c01, rng, EZ, EIO, GOLD, LILAC, POS, NEG, C, W, MINUS } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";

// ── shared geometry ────────────────────────────────────────────────────────────────────────────────────────────────
const GAP = 46, NR = 6;
const LEN = (() => { const R = rng(707); const f = () => Array.from({ length: NR }, (_, i) => (i === 0 ? 420 : 210 + R() * 290)); return { a: f(), b: f() }; })();
/** y of rung i on side +1 (asks, above the mid) / −1 (bids, below). */
export const rungY = (y: number, side: 1 | -1, i: number) => y - side * GAP * (i + 0.5);
/** centre of the resting order (on the best ask). */
export const restXY = (x: number, y: number) => [x + 140, rungY(y, 1, 0)] as const;

/** Arrow with a head; e = draw progress. dash = thin dashed shaft. */
export const Arrow: React.FC<{ x0: number; y0: number; x1: number; y1: number; e: number; c?: string; sw?: number; o?: number; dash?: boolean }> = ({ x0, y0, x1, y1, e, c = NEG, sw = 2.6, o = 1, dash }) => {
  if (e <= 0) return null; const xe = lerp(x0, x1, c01(e)), ye = lerp(y0, y1, c01(e)); const a = Math.atan2(y1 - y0, x1 - x0); const h = 18;
  const head = `M${xe - h * Math.cos(a - 0.42)},${ye - h * Math.sin(a - 0.42)} L${xe},${ye} L${xe - h * Math.cos(a + 0.42)},${ye - h * Math.sin(a + 0.42)}`;
  return <g opacity={o}>
    {dash ? <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={c} strokeWidth={sw} strokeDasharray="7 9" strokeLinecap="round" /> : <Glow d={`M${x0},${y0} L${xe},${ye}`} c={c} sw={sw} />}
    <path d={head} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  </g>;
};
/** Thin ✕ drawn with progress e. */
export const XMark: React.FC<{ x: number; y: number; s?: number; e: number; c?: string; sw?: number }> = ({ x, y, s = 36, e, c = NEG, sw = 4 }) => e <= 0 ? null : <g>
  <line x1={x - s} y1={y - s} x2={lerp(x - s, x + s, c01(e * 2))} y2={lerp(y - s, y + s, c01(e * 2))} stroke={c} strokeWidth={sw} strokeLinecap="round" />
  {e > 0.5 && <line x1={x + s} y1={y - s} x2={lerp(x + s, x - s, c01(e * 2 - 1))} y2={lerp(y - s, y + s, c01(e * 2 - 1))} stroke={c} strokeWidth={sw} strokeLinecap="round" />}
</g>;

/** The resting order: a white (or coloured) capsule with a soft stacked-stroke halo. */
export const RestOrder: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#fff", o = 1 }) => {
  const b = 1 + 0.04 * Math.sin(t * 3.2);
  return <g opacity={o} transform={`translate(${x},${y}) scale(${b})`}>
    <rect x={-58} y={-17} width={116} height={34} rx={17} fill="none" stroke={c} strokeOpacity={0.12} strokeWidth={14} />
    <rect x={-50} y={-13} width={100} height={26} rx={13} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2.4} />
    <circle cx={-26} cy={0} r={4} fill={c} />
    <line x1={-12} x2={30} y1={0} y2={0} stroke={c} strokeWidth={2} strokeLinecap="round" />
  </g>;
};

/** Order-book ladder. fb/fa = bid/ask fill (0..1, rung by rung from the mid). shift = book moves up by px (stay = the resting order stays behind).
 *  flash = local s when every rung re-draws (refill). rest = resting order opacity. */
export const Book: React.FC<{ t: number; x?: number; y?: number; e?: number; fb?: number; fa?: number; shift?: number; rest?: number; restC?: string; stay?: boolean; flash?: number; axis?: boolean; o?: number }> =
  ({ t, x = 720, y = 480, e = 1, fb = 0, fa = 0, shift = 0, rest = 0, restC = "#fff", stay = false, flash, axis = true, o = 1 }) => {
  const [rx, ry] = restXY(x, y);
  return <g opacity={o}>
    {axis && <g opacity={c01(e * 2)}>
      <line x1={x - 330} x2={x - 330} y1={y - 320} y2={y + 320} stroke={W(0.3)} strokeWidth={1.2} />
      {Array.from({ length: 15 }, (_, k) => { const yy = y - 7 * GAP + k * GAP - (shift % GAP); return <line key={k} x1={x - 338} x2={x - 322} y1={yy} y2={yy} stroke={W(0.35)} strokeWidth={1} />; })}
    </g>}
    <g transform={`translate(0,${-shift})`}>
      {([1, -1] as const).map((side) => Array.from({ length: NR }, (_, i) => {
        const L = side > 0 ? LEN.a[i] : LEN.b[i]; const yy = rungY(y, side, i); const ap = c01(e * NR * 1.3 - i); const f = c01((side > 0 ? fa : fb) * NR - i);
        const d = `M${x - L / 2},${yy} L${x + L / 2},${yy}`; const fl = flash === undefined ? 0 : c01((t - flash) * 3 - i * 0.25);
        return <g key={`${side}${i}`}>
          {dr(d, ap, W(0.28), 1.4, { strokeDasharray: "3 7" })}
          {f > 0 && <Glow d={d} c={side > 0 ? NEG : POS} sw={2.2} e={f} />}
          {fl > 0 && fl < 1 && dr(d, fl, "#fff", 2.4, { strokeOpacity: 0.7 * (1 - fl) })}
        </g>; }))}
      <line x1={x - 340} x2={x + 340} y1={y} y2={y} stroke={GOLD} strokeWidth={2} strokeDasharray="6 9" opacity={c01(e * 2)} />
      <circle cx={x - 330} cy={y} r={6} fill={GOLD} opacity={c01(e * 2)} />
    </g>
    {rest > 0 && <RestOrder x={rx} y={ry - (stay ? 0 : shift)} t={t} c={restC} o={rest} />}
  </g>;
};
const BX = 720, BY = 480; const [RX, RY] = restXY(BX, BY);

// ── not · "Not the person hitting the price": the book draws; a taker arrow hits the best ask on "hitting", then is struck.
export const NotTaker: React.FC<{ t: number; bHit: number }> = ({ t, bHit }) => {
  const yA = rungY(BY, 1, 0); const dim = rp(t, bHit + 0.5, 0.4);
  return <Svg>
    <Book t={t} e={rp(t, 0, 0.9)} />
    <Arrow x0={1640} y0={yA} x1={BX + 215} y1={yA} e={rp(t, 0.1, Math.max(0.3, bHit - 0.1), EIO)} c={NEG} o={1 - 0.6 * dim} />
    <g opacity={rp(t, 0.2, 0.4) * (1 - 0.5 * dim)}><Lb x={1640} y={yA - 34} s="taker" size={34} c={NEG} /></g>
    <Pulse x={BX + 215} y={yA} t={t} at={bHit} c={NEG} R={220} />
    <XMark x={1330} y={yA} s={34} e={rp(t, bHit + 0.5, 0.4)} c={W(0.9)} />
    {t > bHit && Array.from({ length: 4 }, (_, k) => { const u = ((t - bHit) * 1.4 + k / 4) % 1; return <circle key={k} cx={lerp(1640, BX + 215, u)} cy={yA} r={4} fill={NEG} opacity={0.6 * (1 - dim * 0.6)} />; })}
    <RestOrder x={RX} y={RY} t={t} o={0.3 * rp(t, 0.6, 0.6)} />
    <g opacity={0.35 * rp(t, 0.8, 0.5)}><Lb x={RX} y={RY - 40} s="?" size={34} c={W(0.9)} /></g>
  </Svg>;
};

// ── sit + mm · a resting order lights on the best ask ("sitting"), "resting order" label ("order"), "market maker" pill + orbit ("maker").
export const Maker: React.FC<{ t: number; bSit: number; bOrder: number; bMaker: number }> = ({ t, bSit, bOrder, bMaker }) => {
  const m = rp(t, bMaker, 0.5);
  return <Svg>
    <Book t={t} e={1} rest={rp(t, bSit - 0.1, 0.4)} />
    {t >= bSit && <Rings x={RX} y={RY} t={t} at={bSit} c="#fff" R={200} n={2} />}
    <g opacity={rp(t, bOrder, 0.35)}><Lb x={RX} y={RY - 40} s="resting order" size={30} c="#fff" /></g>
    <g opacity={m}>
      <circle cx={RX} cy={RY} r={92} fill="none" stroke={POS} strokeWidth={1.4} strokeDasharray="2 7" transform={`rotate(${t * 30} ${RX} ${RY})`} />
      <circle cx={RX + Math.cos(t * 2.2) * 92} cy={RY + Math.sin(t * 2.2) * 92} r={5} fill={POS} />
      <line x1={RX + 92} y1={RY - 20} x2={1360} y2={260} stroke={W(0.4)} strokeWidth={1.2} strokeDasharray="2 6" />
      <Pill x={1480} y={250} s="market maker" size={38} />
    </g>
    {t >= bMaker && <Pulse x={RX} y={RY} t={t} at={bMaker} c={POS} R={260} />}
  </Svg>;
};

// ── book · bids fill mint on "buy", asks coral on "sell"; "order book" pill; a 24-h ring on "all day"; takers hit both sides + refill on "trade".
export const BookFill: React.FC<{ t: number; bBuy: number; bSell: number; bBook: number; bDay: number; bTrade: number }> = ({ t, bBuy, bSell, bBook, bDay, bTrade }) => {
  const yA = rungY(BY, 1, 1), yB = rungY(BY, -1, 1); const day = rp(t, bDay, 0.5);
  return <Svg>
    <Book t={t} fb={rp(t, bBuy, 0.7)} fa={rp(t, bSell, 0.7)} rest={1} flash={bTrade + 0.35} />
    <g opacity={rp(t, bBuy, 0.3)}><Lb x={BX - 400} y={rungY(BY, -1, 2) + 10} s="buy" size={34} c={POS} a="end" /></g>
    <g opacity={rp(t, bSell, 0.3)}><Lb x={BX - 400} y={rungY(BY, 1, 2) + 10} s="sell" size={34} c={NEG} a="end" /></g>
    <g opacity={rp(t, bBook, 0.35)}><Pill x={BX} y={120} s="order book" size={34} /></g>
    <g opacity={day}>
      <TickRing x={1500} y={330} r={120} t={t} n={24} major={6} c={W(0.55)} spin={0} e={day} />
      <line x1={1500} y1={330} x2={1500 + Math.cos(-Math.PI / 2 + (t - bDay) * 2.2) * 100} y2={330 + Math.sin(-Math.PI / 2 + (t - bDay) * 2.2) * 100} stroke={C.peach} strokeWidth={2} strokeLinecap="round" />
      <circle cx={1500} cy={330} r={4} fill={C.peach} /><Lb x={1500} y={500} s="24 h" size={30} c={W(0.75)} />
    </g>
    <Arrow x0={1660} y0={yA - 140} x1={BX + LEN.a[1] / 2 + 8} y1={yA} e={rp(t, bTrade, 0.35, EIO)} c="#fff" sw={2.2} />
    <Arrow x0={1660} y0={yB + 160} x1={BX + LEN.b[1] / 2 + 8} y1={yB} e={rp(t, bTrade + 0.15, 0.35, EIO)} c="#fff" sw={2.2} />
    {t >= bTrade + 0.35 && <><Pulse x={BX + LEN.a[1] / 2} y={yA} t={t} at={bTrade + 0.35} c={NEG} R={160} n={2} /><Pulse x={BX + LEN.b[1] / 2} y={yB} t={t} at={bTrade + 0.5} c={POS} R={160} n={2} /></>}
  </Svg>;
};

// ── rebate · a 5-step fee-tier staircase (unlabelled), the top step lights on "top"; OKX pill; "fee" struck on "charge".
export const Tier: React.FC<{ t: number; bTop: number; bOkx: number; bCharge: number }> = ({ t, bTop, bOkx, bCharge }) => {
  const st = (k: number) => `M${380 + k * 190},${780 - k * 100} L${570 + k * 190},${780 - k * 100}`;
  const stair = Array.from({ length: 5 }, (_, k) => `${st(k)} L${570 + k * 190},${k < 4 ? 680 - k * 100 : 380}`).join(" ");
  const top = rp(t, bTop, 0.5);
  return <Svg>
    {dr(stair, rp(t, 0, 0.9, EIO), W(0.45), 1.6, { strokeDasharray: "4 7" })}
    {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={475 + k * 190} cy={780 - k * 100} r={4} fill={W(0.5)} opacity={rp(t, k * 0.12, 0.3)} />)}
    <Glow d={st(4)} c={POS} sw={3} e={top} />
    {top > 0 && <RestOrder x={1235} y={360} t={t} o={top} />}
    {t >= bTop && <Pulse x={1235} y={380} t={t} at={bTop} c={POS} R={220} />}
    <g opacity={top}><Lb x={1235} y={440} s="top tier" size={32} c={POS} /></g>
    <g opacity={rp(t, bOkx, 0.35)}><Pill x={600} y={250} s="OKX" size={44} /></g>
    <g opacity={rp(t, bCharge - 0.3, 0.35)}>
      <Lb x={1560} y={640} s="fee" size={56} c={NEG} w={400} />
      <Strike x0={1490} y0={622} x1={1630} y1={622} e={rp(t, bCharge, 0.35)} sw={5} />
    </g>
  </Svg>;
};

// ── pays · OKX node → the maker node: a mint arc with packets flowing TO the maker on "pays"; "rebate".
export const Pays: React.FC<{ t: number; bPays: number }> = ({ t, bPays }) => {
  const ax = 520, bx = 1400, y = 520, mx = 960, my = 230; const q = (u: number) => [(1 - u) ** 2 * ax + 2 * (1 - u) * u * mx + u * u * bx, (1 - u) ** 2 * y + 2 * (1 - u) * u * my + u * u * y];
  const d = `M${ax},${y} Q${mx},${my} ${bx},${y}`; const fl = rp(t, bPays, 0.4);
  return <Svg>
    <Glow d={d} c={POS} sw={2.4} e={rp(t, 0, 0.6, EIO)} />
    {fl > 0 && Array.from({ length: 6 }, (_, k) => { const u = ((t - bPays) * 0.8 + k / 6) % 1; const [px, py] = q(u); return <circle key={k} cx={px} cy={py} r={6} fill={POS} opacity={fl} />; })}
    {[30, 16].map((r, k) => <circle key={r} cx={ax} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={k ? 2.4 : 1.2} strokeOpacity={k ? 1 : 0.5} />)}
    <Pill x={ax} y={y + 80} s="OKX" size={36} />
    <RestOrder x={bx} y={y} t={t} c={POS} />
    <Lb x={bx} y={y + 80} s="market maker" size={30} c={POS} />
    {t >= bPays && <Rings x={bx} y={y} t={t} at={bPays} c={POS} R={300} n={3} />}
    <g opacity={fl}><Lb x={mx} y={my + 40} s="rebate" size={34} c={POS} /></g>
  </Svg>;
};

// ── b05 + just · "+0.005%" slams on "five"; "+0.5 bps" flies onto the resting order on "half"; rings on "just for being there".
export const Rebate05: React.FC<{ t: number; bPct: number; bHalf: number; bThere: number }> = ({ t, bPct, bHalf, bThere }) => {
  const fly = rp(t, bHalf, 0.7, EIO); const px = lerp(1360, RX + 10, fly), py = lerp(640, RY - 62, fly);
  return <Svg>
    <Book t={t} fb={1} fa={1} rest={1} restC={t >= bThere ? POS : "#fff"} />
    <g opacity={rp(t, bPct - 0.05, 0.25)} transform={`translate(1360,470) scale(${t >= bPct ? 0.9 + 0.1 * slam(t, bPct) : 1})`}><Big x={0} y={0} s={`+${SRC.rebatePct}`} size={130} c={POS} /></g>
    <g opacity={rp(t, bHalf - 0.1, 0.3)}>
      <Pill x={px} y={py} s={`+${SRC.rebateBps} bps`} size={lerp(44, 32, fly)} />
      {fly >= 1 && <line x1={RX + 10} y1={RY - 42} x2={RX + 10} y2={RY - 18} stroke={POS} strokeWidth={1.4} />}
    </g>
    {t >= bHalf + 0.7 && <Rings x={RX} y={RY} t={t} at={bHalf + 0.7} c={POS} R={200} n={2} />}
    {t >= bThere && <Pulse x={RX} y={RY} t={t} at={bThere} c={POS} R={300} n={3} />}
  </Svg>;
};

// ── risk · "sitting in the book has a price": a dashed coral arrow creeps toward the order; on "price" the order turns coral (+ rings, shake).
export const Risk: React.FC<{ t: number; bPrice: number }> = ({ t, bPrice }) => {
  const hit = t >= bPrice; const sx = shake(t, bPrice, 10);
  return <Svg>
    <g transform={`translate(${sx},0)`}><Book t={t} fb={1} fa={1} rest={1} restC={hit ? NEG : "#fff"} /></g>
    <Arrow x0={1680} y0={RY - 200} x1={RX + 80} y1={RY - 10} e={rp(t, 0.2, 2.2, EIO) * 0.85} c={NEG} dash sw={2.2} o={0.8} />
    {hit && <Rings x={RX} y={RY} t={t} at={bPrice} c={NEG} R={240} n={3} />}
    <RebTag t={t} />
    <g opacity={rp(t, bPrice, 0.3)}><Lb x={RX + 300} y={RY + 130} s="risk" size={36} c={NEG} /></g>
  </Svg>;
};

// ── why · arrows keep hitting the order ("every time"); the big coral hit on "trades"; a "?" at the arrow's origin on "why".
export const Why: React.FC<{ t: number; bHit: number; bWhy: number }> = ({ t, bHit, bWhy }) => <Svg>
  <Book t={t} fb={1} fa={1} rest={1} restC={NEG} />
  {[0, 0.28, 0.56].map((a, k) => <Arrow key={k} x0={1660} y0={RY - 260 + k * 200} x1={RX + 62} y1={RY} e={rp(t, a, 0.3, EIO)} c="#fff" sw={1.6} o={0.45} />)}
  <Arrow x0={1660} y0={RY - 60} x1={RX + 64} y1={RY} e={rp(t, bHit - 0.25, 0.3, EIO)} c={NEG} sw={3} />
  {t >= bHit && <Pulse x={RX} y={RY} t={t} at={bHit} c={NEG} R={260} />}
  {t >= bWhy - 0.2 && <QMark t={t} at={bWhy - 0.2} x={1560} y={260} size={190} fs={false} />}
  <RebTag t={t} />
</Svg>;

// ── random / better / cable · three takers converge on the order: "random" (dashed white), "better model" (lilac), "better cable" (coral, fast packet).
export const Three: React.FC<{ t: number; s: number[]; l: number[] }> = ({ t, s, l }) => {
  const T = [{ y: 240, c: W(0.85), lab: "random", dash: true }, { y: 520, c: LILAC, lab: "better model", dash: false }, { y: 800, c: NEG, lab: "better cable", dash: false }];
  return <Svg>
    <Book t={t} fb={1} fa={1} rest={1} restC={t >= l[2] ? NEG : "#fff"} />
    {T.map((a, k) => { const e = rp(t, s[k], Math.max(0.4, l[k] - s[k]), EIO); const dim = k < 2 && t > s[k + 1] ? 0.45 : 1; const x0 = 1660, y0 = a.y - 40;
      return <g key={k} opacity={dim}>
        <Arrow x0={x0} y0={y0} x1={RX + 64} y1={RY} e={e} c={a.c} dash={a.dash} sw={k === 2 ? 3 : 2.4} />
        <circle cx={x0} cy={y0} r={10} fill="none" stroke={a.c} strokeWidth={2} opacity={rp(t, s[k], 0.3)} />
        <g opacity={rp(t, l[k], 0.3)}><Lb x={x0} y={y0 - 34} s={a.lab} size={36} c={a.c} /></g>
        {k === 2 && e >= 1 && (() => { const u = ((t - l[2]) * 2.6) % 1; return <circle cx={lerp(x0, RX + 64, u)} cy={lerp(y0, RY, u)} r={7} fill="#fff" />; })()}
        {t >= l[k] && <Pulse x={RX} y={RY} t={t} at={l[k]} c={a.c} R={180} n={2} />}
      </g>; })}
    <RebTag t={t} />
  </Svg>;
};

// ── old · the whole book (and the GOLD mid) steps UP on "way" while the resting order stays behind at the old price; coral on "last"; "old price" pill.
export const OldPrice: React.FC<{ t: number; bWay: number; bLast: number; bOld: number }> = ({ t, bWay, bLast, bOld }) => {
  const sh = 2 * GAP * rp(t, bWay, 0.6, EIO); const last = t >= bLast;
  return <Svg>
    <Book t={t} fb={1} fa={1} rest={1} shift={sh} stay restC={last ? NEG : "#fff"} />
    <line x1={BX - 340} x2={BX + 340} y1={BY} y2={BY} stroke={GOLD} strokeOpacity={0.35 * rp(t, bWay, 0.4)} strokeWidth={1.4} strokeDasharray="2 8" />
    <g opacity={rp(t, bWay, 0.4)}><Big x={BX + 420} y={BY - 2 * GAP + 30} s="↑" size={90} c={GOLD} /></g>
    <Arrow x0={1660} y0={RY + 160} x1={RX + 64} y1={RY + 4} e={rp(t, bLast + 0.1, 0.35, EIO)} c={NEG} sw={3} />
    {last && <Rings x={RX} y={RY} t={t} at={bLast + 0.4} c={NEG} R={220} n={3} />}
    <g opacity={rp(t, bOld, 0.35)}><line x1={RX - 60} x2={RX - 260} y1={RY} y2={RY} stroke={W(0.5)} strokeDasharray="2 6" /><Pill x={RX - 380} y={RY + 10} s="old price" size={34} /></g>
    <RebTag t={t} />
  </Svg>;
};

// ── meas · "I measured this on OKX": OKX pill; a ruler draws and a magnifier ring slides along it on "measured".
export const Measure: React.FC<{ t: number; bMeas: number }> = ({ t, bMeas }) => {
  const e = rp(t, bMeas, 1.2, EIO); const mx = lerp(520, 1400, rp(t, bMeas + 0.2, 1.8, EIO));
  return <Svg>
    <Pill x={960} y={250} s="OKX" size={52} />
    {dr("M960,290 L960,560", rp(t, 0.2, 0.8), W(0.4), 1.4, { strokeDasharray: "2 7" })}
    <g opacity={0.35}><Book t={t} x={1500} y={330} e={rp(t, 0, 1)} axis={false} fb={1} fa={1} /></g>
    {dr("M420,600 L1500,600", e, W(0.6), 1.6)}
    {Array.from({ length: 55 }, (_, k) => <line key={k} x1={420 + k * 20} x2={420 + k * 20} y1={600} y2={k % 10 === 0 ? 570 : 588} stroke={W(0.5)} strokeWidth={1} opacity={c01(e * 55 - k)} />)}
    <g opacity={rp(t, bMeas + 0.1, 0.4)}>
      <circle cx={mx} cy={480} r={78} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.4} />
      <circle cx={mx} cy={480} r={92} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={10} />
      <line x1={mx + 56} y1={536} x2={mx + 110} y2={590} stroke={POS} strokeWidth={4} strokeLinecap="round" />
      {[-30, -10, 10, 30].map((dy, k) => <line key={k} x1={mx - 46} x2={mx + 46} y1={480 + dy} y2={480 + dy} stroke={k < 2 ? NEG : POS} strokeWidth={1.8} />)}
    </g>
  </Svg>;
};

// ── b58 · 32-day ring lights on "thirty-two … days"; flow lines stream into the book on "traded"; "$5.84B / day" lands on "billion";
//          rungs light on "resting orders"; "OKX · BTC perp" on "Bitcoin future".
export const Flow58: React.FC<{ t: number; b32: number; bDays: number; bTraded: number; bFive: number; bBil: number; bRest: number; bBtc: number }> = ({ t, b32, bDays, bTraded, bFive, bBil, bRest, bBtc }) => {
  const k = SRC.days * rp(t, b32, bDays - b32 + 0.4, EIO); const v = count(t, bFive, bBil - bFive, 5.84); const landed = t >= bBil; const fl = rp(t, bTraded, 0.5);
  const cx = 380, cy = 520, r = 170;
  return <Svg>
    {Array.from({ length: SRC.days }, (_, i) => { const a = -Math.PI / 2 + (i / SRC.days) * Math.PI * 2; const lit = c01(k - i);
      return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + 26)} y2={cy + Math.sin(a) * (r + 26)} stroke={lit > 0.5 ? POS : W(0.3)} strokeWidth={lit > 0.5 ? 3 : 1.4} strokeLinecap="round" />; })}
    <circle cx={cx} cy={cy} r={r - 14} fill="none" stroke={W(0.18)} strokeDasharray="1 7" />
    <g opacity={rp(t, bDays, 0.35)}><Big x={cx} y={cy + 30} s={`${SRC.days}`} size={96} /><Lb x={cx} y={cy + 76} s="days" size={28} c={W(0.7)} /></g>
    <g opacity={fl}>{Array.from({ length: 7 }, (_, i) => { const y = 380 + i * 46; return <line key={i} x1={620} x2={1000} y1={y + (cy - 520)} y2={y} stroke={i % 2 ? NEG : POS} strokeOpacity={0.7} strokeWidth={1.8} strokeDasharray="14 18" strokeDashoffset={-(t - bTraded) * 160 - i * 9} />; })}</g>
    <Book t={t} x={1270} y={520} axis={false} fa={rp(t, bRest, 0.6)} fb={rp(t, bRest, 0.6)} rest={1} />
    <g opacity={rp(t, bFive - 0.1, 0.25)} transform={`translate(960,190) scale(${landed ? 0.9 + 0.1 * slam(t, bBil) : 1})`}>
      <Big x={0} y={0} s={landed ? `${SRC.flowPerDay} / day` : `$${v.toFixed(2)}B / day`} size={110} c={landed ? "#fff" : W(0.85)} /></g>
    {landed && <Rings x={960} y={160} t={t} at={bBil} c={C.peach} R={360} n={2} />}
    <g opacity={rp(t, bRest, 0.35)}><Lb x={1270} y={830} s="resting orders" size={30} c={W(0.8)} /></g>
    <g opacity={rp(t, bBtc, 0.35)}><Pill x={380} y={790} s="OKX · BTC perp" size={32} /></g>
  </Svg>;
};

// ── sec · a trade dot on a time axis; the "1 s" bracket draws on "second" (price after the trade drawn as a thin unlabelled shape).
const AFTER = (() => { const R = rng(31); let w = 0; return Array.from({ length: 70 }, (_, i) => { w = w * 0.8 + (R() - 0.45) * 14; return [600 + i * 10, 470 - i * 1.4 - w] as const; }); })();
export const OneSec: React.FC<{ t: number; bSec: number }> = ({ t, bSec }) => {
  const e = rp(t, bSec, 0.8, EIO);
  return <Svg>
    {dr("M360,640 L1560,640", rp(t, 0, 0.5), W(0.5), 1.4)}
    {Array.from({ length: 13 }, (_, k) => <line key={k} x1={360 + k * 100} x2={360 + k * 100} y1={640} y2={652} stroke={W(0.4)} />)}
    <circle cx={600} cy={470} r={11} fill="#fff" opacity={rp(t, 0, 0.3)} /><circle cx={600} cy={470} r={24} fill="none" stroke="#fff" strokeOpacity={0.35} opacity={rp(t, 0, 0.3)} />
    <line x1={600} x2={600} y1={470} y2={640} stroke={W(0.35)} strokeDasharray="2 6" />
    <g opacity={rp(t, 0.1, 0.3)}><Lb x={600} y={700} s="trade" size={30} c={W(0.8)} /></g>
    <Glow d={path(AFTER.slice(0, Math.max(1, Math.round(70 * e))))} c={W(0.8)} sw={1.6} />
    {dr("M600,760 L600,780 L1300,780 L1300,760", e, C.peach, 2.4)}
    <g opacity={rp(t, bSec, 0.3)}><Big x={950} y={860} s={SRC.hold} size={90} c={C.peach} /></g>
    {e >= 1 && <circle cx={1300} cy={AFTER[69][1]} r={8} fill={C.peach} />}
    <g opacity={0.55}><Pill x={420} y={200} s={`${SRC.flowPerDay} / day`} size={30} /></g>
    <Pill x={1300} y={AFTER[69][1] - 60} s="ahead?" size={30} o={rp(t, bSec + 0.8, 0.4) * 0.8} />
  </Svg>;
};

// ── k315 + lost · ZERO-SUM MIRROR. Takers' mint bar rises with "+$315,000 / day" (counts from "three", lands on "thousand");
//                 the makers' coral bar is its mirror image "−$315,000 / day" (on "lost") with "=" on "exactly".
export const ZeroSum: React.FC<{ t: number; bHit: number; bThree: number; bThou: number; bMakers?: number; bLost?: number; bExact?: number; cash?: boolean }> =
  ({ t, bHit, bThree, bThou, bMakers = 99, bLost = 99, bExact = 99, cash }) => {
  const ax = 470, H = 240, ux = 700, dx = 1220; const up = rp(t, bThree, bThou - bThree, EIO); const v = count(t, bThree, bThou - bThree, SRC.makersLose); const dn = rp(t, bLost - 0.15, 0.6, EIO);
  const bar = (x: number, h: number, c: string) => <g>
    <rect x={x - 70} y={Math.min(ax, ax - h)} width={140} height={Math.abs(h)} fill={c} fillOpacity={0.08} />
    <Glow d={`M${x - 70},${ax} L${x - 70},${ax - h} L${x + 70},${ax - h} L${x + 70},${ax}`} c={c} sw={2.4} /></g>;
  return <Svg>
    {dr(`M300,${ax} L1620,${ax}`, rp(t, 0, 0.5), W(0.6), 1.6)}<Lb x={1650} y={ax + 9} s="0" size={28} c={W(0.6)} a="start" />
    {cash && [0, 0.18, 0.36].map((a, k) => <Arrow key={k} x0={ux - 420} y0={ax - 40 - k * 60} x1={ux - 80} y1={ax - 10} e={rp(t, a, 0.3, EIO)} c={POS} sw={2} o={0.6} />)}
    {cash && <Rings x={ux} y={ax} t={t} at={0} c={POS} R={420} n={3} />}
    {up > 0 && bar(ux, H * up, POS)}
    <g opacity={rp(t, bHit, 0.35)}><Lb x={ux} y={ax + 50} s="takers" size={32} c={POS} /></g>
    <g opacity={rp(t, bThree - 0.1, 0.25)} transform={`translate(${ux},${ax - H - 40}) scale(${t >= bThou ? 0.9 + 0.1 * slam(t, bThou) : 1})`}><Big x={0} y={0} s={`+$${fmtN(Math.round(v))} / day`} size={86} c={POS} /></g>
    {dn < 1 && <rect x={dx - 70} y={ax} width={140} height={H} fill="none" stroke={NEG} strokeOpacity={0.3 * (1 - dn)} strokeWidth={1.4} strokeDasharray="4 7" />}
    {dn > 0 && bar(dx, -H * dn, NEG)}
    {dn > 0 && <path d={`M${ux + 80},${ax - H} Q${(ux + dx) / 2},${ax - H - 60} ${dx - 80},${ax + H}`} fill="none" stroke={W(0.25)} strokeDasharray="2 7" opacity={dn} />}
    <g opacity={rp(t, bMakers, 0.35)}><Lb x={dx} y={ax - 26} s="market makers" size={32} c={NEG} /></g>
    <g opacity={dn}><Big x={dx} y={ax + H + 100} s={`${MINUS}$${fmtN(SRC.makersLose)} / day`} size={86} c={NEG} /></g>
    {t >= bLost && <Rings x={dx} y={ax + H} t={t} at={bLost} c={NEG} R={300} n={3} />}
    {dn > 0.5 && Array.from({ length: 6 }, (_, k) => { const u = ((t - bLost) * 0.7 + k / 6) % 1; const v0 = 1 - u; const qx = v0 * v0 * (dx - 80) + 2 * v0 * u * ((ux + dx) / 2) + u * u * (ux + 80), qy = v0 * v0 * (ax + H) + 2 * v0 * u * (ax - H - 60) + u * u * (ax - H);
      return <circle key={k} cx={qx} cy={qy} r={6} fill={lerp(0, 1, u) > 0.5 ? POS : NEG} />; })}
    <g opacity={0.55 * rp(t, 0, 0.5)}><Pill x={1560} y={150} s="after 1 s" size={30} /></g>
    <g opacity={rp(t, bExact, 0.3)} transform={`translate(${(ux + dx) / 2},${ax + 30}) scale(${t >= bExact ? 0.9 + 0.1 * slam(t, bExact) : 1})`}><Big x={0} y={0} s="=" size={110} c="#fff" /></g>
  </Svg>;
};

// ── b054 / b050 / micro · two outline bars: makers lose "0.54 bps" (coral, on "four") vs best rebate "0.50" (mint, on "five");
//    micro (DING at 0): a magnifier over the two tops; "market makers" pill; a meridian globe + OKX ("world"); on "microscope" the lens
//    grows and shows the gap "≈ −0.04 bps".
export const Margin: React.FC<{ t: number; b54: number; bDollar: number; b50: number; mic?: number; bMakers?: number; bWorld?: number; bScope?: number }> =
  ({ t, b54, bDollar, b50, mic, bMakers = 99, bWorld = 99, bScope = 99 }) => {
  const ax = 780, K = 900; const h54 = SRC.makersLoseBps * K * rp(t, b54 - 0.6, 0.6, EIO), h50 = SRC.rebateBps * K * rp(t, b50 - 0.6, 0.6, EIO);
  const bar = (x: number, h: number, c: string) => h <= 0 ? null : <g>
    <rect x={x - 66} y={ax - h} width={132} height={h} fill={c} fillOpacity={0.07} />
    <Glow d={`M${x - 66},${ax} L${x - 66},${ax - h} L${x + 66},${ax - h} L${x + 66},${ax}`} c={c} sw={2.4} /></g>;
  const lx = 910, ly = ax - 0.52 * K; const zoom = rp(t, bScope, 0.6, EIO); const lr = lerp(105, 190, zoom); const m = mic !== undefined ? rp(t, mic, 0.3) : 0;
  return <Svg>
    {dr(`M560,${ax} L1260,${ax}`, rp(t, 0, 0.4), W(0.6), 1.6)}
    {bar(760, h54, NEG)}{bar(1060, h50, POS)}
    {(() => { const o = mic !== undefined ? 0.35 : lerp(0.9, 0.5, rp(t, b54 + 0.4, 0.6)); const fl = rp(t, b54 - 0.9, 0.9, EIO);
      return <g opacity={o * rp(t, 0, 0.5)}>
        <Pill x={330} y={560} s={`${MINUS}$${fmtN(SRC.makersLose)} / day`} size={30} />
        <Pill x={330} y={630} s={`÷ ${SRC.flowPerDay} / day`} size={30} />
        {dr(`M470,595 Q600,500 694,${ax - 0.3 * K}`, fl, NEG, 2, { strokeDasharray: "4 6" })}
        {fl > 0 && fl < 1 && (() => { const u = fl; const qx = (1 - u) ** 2 * 470 + 2 * (1 - u) * u * 600 + u * u * 694, qy = (1 - u) ** 2 * 595 + 2 * (1 - u) * u * 500 + u * u * (ax - 0.3 * K); return <circle cx={qx} cy={qy} r={7} fill={NEG} />; })()}
      </g>; })()}
    <g opacity={rp(t, b54, 0.3)}><Lb x={680} y={ax - SRC.makersLoseBps * K + 14} s={`${SRC.makersLoseBps} bps`} size={46} c={NEG} w={400} a="end" /><Lb x={760} y={ax + 46} s="makers lose" size={28} c={W(0.75)} /></g>
    <g opacity={rp(t, bDollar, 0.3)}><Lb x={760} y={ax + 84} s="per $ traded" size={28} c={W(0.55)} /></g>
    <g opacity={rp(t, b50, 0.3)}><Lb x={1140} y={ax - SRC.rebateBps * K + 14} s={`${SRC.rebateBps.toFixed(2)} bps`} size={46} c={POS} w={400} a="start" /><Lb x={1060} y={ax + 46} s="best rebate" size={28} c={W(0.75)} /></g>
    {t >= b54 && <Pulse x={760} y={ax - SRC.makersLoseBps * K} t={t} at={b54} c={NEG} R={160} n={2} />}
    {t >= b50 && <Pulse x={1060} y={ax - SRC.rebateBps * K} t={t} at={b50} c={POS} R={160} n={2} />}
    {m > 0 && <g opacity={m}>
      <circle cx={lx} cy={ly} r={lr} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2.6} />
      <circle cx={lx} cy={ly} r={lr + 12} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={12} />
      <line x1={lx + lr * 0.7} y1={ly + lr * 0.7} x2={lx + lr * 0.7 + 90} y2={ly + lr * 0.7 + 90} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <line x1={lx - lr + 20} x2={lx + lr - 20} y1={ly - lerp(18, 50, zoom)} y2={ly - lerp(18, 50, zoom)} stroke={NEG} strokeWidth={2.6} />
      <line x1={lx - lr + 20} x2={lx + lr - 20} y1={ly + lerp(18, 50, zoom)} y2={ly + lerp(18, 50, zoom)} stroke={POS} strokeWidth={2.6} />
      <g opacity={zoom}>{dr(`M${lx - 40},${ly - 50} L${lx - 54},${ly - 50} L${lx - 54},${ly + 50} L${lx - 40},${ly + 50}`, zoom, C.peach, 2)}
        <Lb x={lx + 6} y={ly + 12} s={`≈ ${MINUS}0.04 bps`} size={42} c={C.peach} w={400} /></g>
    </g>}
    {mic !== undefined && t >= mic && <Rings x={lx} y={ly} t={t} at={mic} c="#fff" R={320} n={3} />}
    {t >= bScope && <Rings x={lx} y={ly} t={t} at={bScope} c={C.peach} R={300} n={2} />}
    <g opacity={rp(t, bMakers, 0.35)}><Pill x={1560} y={250} s="market makers" size={34} /></g>
    {(() => { const e = rp(t, bWorld, 0.8, EIO); if (e <= 0) return null; const gx = 1560, gy = 560, R = 130;
      return <g opacity={e}>
        <circle cx={gx} cy={gy} r={R} fill="none" stroke={W(0.6)} strokeWidth={1.6} />
        {[0.25, 0.6, 0.9].map((f, k) => { const rx = R * Math.abs(Math.cos(t * 0.5 + f * Math.PI)); return <ellipse key={k} cx={gx} cy={gy} rx={rx} ry={R} fill="none" stroke={W(0.3)} strokeWidth={1} />; })}
        {[-0.5, 0, 0.5].map((f, k) => <ellipse key={`p${k}`} cx={gx} cy={gy + f * R} rx={R * Math.sqrt(1 - f * f)} ry={10} fill="none" stroke={W(0.25)} strokeWidth={1} strokeDasharray="2 5" />)}
        <circle cx={gx + 40} cy={gy - 50} r={7} fill="#fff" /><Pill x={gx} y={gy + R + 50} s="OKX" size={30} />
      </g>; })()}
  </Svg>;
};

// ── ms1 · a millisecond axis: the taker arrives one tick before the cancel; "1 ms" bracket on "millisecond"; the late cancel ✕ on "cancel".
export const OneMs: React.FC<{ t: number; bMs: number; bCancel: number }> = ({ t, bMs, bCancel }) => {
  const ay = 560, X = (k: number) => 360 + k * 100; const hit = bMs + 0.25;
  return <Svg>
    {dr(`M${X(0)},${ay} L${X(12)},${ay}`, rp(t, 0, 0.5), W(0.55), 1.4)}
    {Array.from({ length: 13 }, (_, k) => <line key={k} x1={X(k)} x2={X(k)} y1={ay} y2={ay + 14} stroke={W(0.45)} strokeWidth={1.2} />)}
    <RestOrder x={X(5)} y={ay - 60} t={t} c={t >= hit ? NEG : "#fff"} />
    <Arrow x0={X(5)} y0={170} x1={X(5)} y1={ay - 84} e={rp(t, hit - 0.3, 0.3, EIO)} c={NEG} sw={3} />
    {t >= hit && <Pulse x={X(5)} y={ay - 60} t={t} at={hit} c={NEG} R={200} n={2} />}
    {dr(`M${X(5)},${ay + 40} L${X(5)},${ay + 56} L${X(6)},${ay + 56} L${X(6)},${ay + 40}`, rp(t, bMs, 0.4), C.peach, 2.4)}
    <g opacity={rp(t, bMs, 0.3)}><Big x={(X(5) + X(6)) / 2} y={ay + 150} s="1 ms" size={90} c={C.peach} /></g>
    <Arrow x0={X(6)} y0={170} x1={X(6)} y1={ay - 30} e={rp(t, bCancel - 0.3, 0.3, EIO)} c="#fff" sw={2} dash />
    <g opacity={rp(t, bCancel, 0.3)}><Lb x={X(6) + 30} y={200} s="cancel" size={32} c="#fff" a="start" /></g>
    <XMark x={X(6) + 130} y={ay - 60} s={26} e={rp(t, bCancel + 0.3, 0.35)} c={NEG} />
    {(() => { const u = rp(t, 0, 0.8, EIO); return <g opacity={lerp(1, 0.5, u)}>
      <circle cx={lerp(960, 1600, u)} cy={lerp(420, 240, u)} r={lerp(110, 64, u)} fill="rgba(4,9,13,0.5)" stroke={W(0.8)} strokeWidth={2} />
      <Lb x={lerp(960, 1600, u)} y={lerp(420, 240, u) + 12} s={`≈ ${MINUS}0.04`} size={lerp(42, 30, u)} c={C.peach} w={400} />
      <Lb x={1600} y={340} s="bps" size={28} c={W(0.6)} o={u} /></g>; })()}
    <g opacity={0.5}>{Array.from({ length: 13 }, (_, k) => { const ph = ((t * 0.8) - k * 0.08) % 1; return <circle key={k} cx={X(k)} cy={ay} r={3 + 3 * Math.max(0, 1 - Math.abs(ph - 0.5) * 6)} fill={W(0.8)} />; })}</g>
  </Svg>;
};

// ── charity · a parametric heart (x = 16 sin³u, y = 13cos u − 5cos 2u − 2cos 3u − cos 4u) draws on "charity";
//             three thin fibre cables to the right; mint coins flow from the heart down the cables on "better cables".
const HEART = Array.from({ length: 241 }, (_, i) => { const u = (i / 240) * Math.PI * 2; return [620 + 16 * Math.pow(Math.sin(u), 3) * 14, 470 - (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * 14] as const; });
const CABLE = (k: number) => Array.from({ length: 61 }, (_, i) => { const x = 900 + i * 13; return [x, 400 + k * 70 + Math.sin(i * 0.18 + k) * 10] as const; });
export const Charity: React.FC<{ t: number; bChar: number; bCables: number }> = ({ t, bChar, bCables }) => {
  const fl = rp(t, bCables, 0.4);
  return <Svg>
    {(() => { const bt = 1 + 0.035 * Math.max(0, Math.sin(t * 5.2)) * rp(t, bChar + 0.4, 0.4); return <g transform={`translate(620,470) scale(${bt}) translate(-620,-470)`}>
      <Glow d={path(HEART)} c={C.peach} sw={2.6} e={rp(t, Math.max(0, bChar - 0.5), 0.9, EIO)} /></g>; })()}
    <RestOrder x={620} y={440} t={t} c={NEG} o={0.7 * rp(t, 0, 0.4)} />
    {(() => { const u = rp(t, 0, 0.9, EIO); return <g opacity={lerp(1, 0.5, u)}><Big x={lerp(910, 1600, u)} y={lerp(710, 250, u)} s="1 ms" size={lerp(90, 48, u)} c={C.peach} /></g>; })()}
    {t >= bChar + 0.3 && <Rings x={620} y={440} t={t} at={bChar + 0.3} c={C.peach} R={300} n={2} />}
    {[0, 1, 2].map((k) => <g key={k}><Glow d={path(CABLE(k))} c={NEG} sw={1.6} e={rp(t, 0.1 + k * 0.15, 0.8)} o={0.8} />
      {fl > 0 && Array.from({ length: 4 }, (_, j) => { const u = ((t - bCables) * 0.6 + j / 4 + k * 0.1) % 1; const p = CABLE(k)[Math.floor(u * 60)]; return <circle key={j} cx={p[0]} cy={p[1]} r={6} fill={POS} opacity={fl} />; })}</g>)}
    <g opacity={fl}><Lb x={1290} y={650} s="better cables" size={34} c={NEG} /></g>
  </Svg>;
};

// ── pick · the obvious pick-off: a StepPair window with a crosshair ("pick-off" pill); the crosshair tightens on "tested".
export const PickOff: React.FC<{ t: number; bPick: number; bTested: number }> = ({ t, bPick, bTested }) => {
  const cx = 923, cy = 460; const r = lerp(lerp(440, 210, rp(t, 0, 0.8, EZ)), 120, rp(t, bTested, 0.6, EIO));
  return <Svg>
    <StepPair x={960} y={460} w={1100} h={220} t={t} e={lerp(0.4, 1, rp(t, 0, 0.9, EIO))} lag={170} />
    {t < 1.2 && <Pulse x={cx} y={cy} t={t} at={0} c={NEG} R={300} n={2} />}
    <g opacity={rp(t, 0, 0.3)}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={NEG} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r + 14} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={10} />
      {[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2; return <line key={k} x1={cx + Math.cos(a) * (r - 30)} y1={cy + Math.sin(a) * (r - 30)} x2={cx + Math.cos(a) * (r + 30)} y2={cy + Math.sin(a) * (r + 30)} stroke={NEG} strokeWidth={2} />; })}
    </g>
    <g opacity={rp(t, bPick, 0.35)}><Pill x={960} y={150} s="pick-off" size={40} /></g>
    {t >= bTested && <Pulse x={cx} y={cy} t={t} at={bTested} c={NEG} R={260} />}
  </Svg>;
};

// ── m895 · StepPair: "10 ms" bracket over the window on "ten … milliseconds"; the GOLD jump on "jump"; "$89.5M / day" counts from
//           "eighty-nine" and lands on "million"; OKX pill; a mint arrow up the follower step on "direction".
export const TenMs: React.FC<{ t: number; bTen: number; bMs: number; bJump: number; b89: number; bMil: number; bOkx: number; bDir: number }> = ({ t, bTen, bMs, bJump, b89, bMil, bOkx, bDir }) => {
  const e = t < bJump ? lerp(0.22, 0.39, c01(t / Math.max(0.1, bJump))) : 0.39 + 0.61 * rp(t, bJump, 1.0, EIO);
  const xj = 828, xf = 948, y = 330; const v = count(t, b89, bMil - b89, 89.5); const landed = t >= bMil;
  return <Svg>
    <StepPair x={960} y={y} w={1100} h={180} t={t} e={1} lag={120} labels={false} o={0.28 * (1 - rp(t, bJump, 0.8))} />
    <StepPair x={960} y={y} w={1100} h={180} t={t} e={e} lag={120} />
    {dr(`M${xj + 10},${y - 116} L${xj + 10},${y - 130} L${xf + 10},${y - 130} L${xf + 10},${y - 116}`, rp(t, bTen, bMs - bTen + 0.3), "#fff", 2.2)}
    <g opacity={rp(t, bMs, 0.3)}><Lb x={(xj + xf) / 2 + 10} y={y - 150} s="10 ms" size={46} c="#fff" w={400} /></g>
    {t >= bJump && <Rings x={xj + 10} y={y} t={t} at={bJump} c={GOLD} R={260} n={3} />}
    <g opacity={rp(t, b89 - 0.1, 0.25)} transform={`translate(960,680) scale(${landed ? 0.9 + 0.1 * slam(t, bMil) : 1})`}><Big x={0} y={0} s={`$${v.toFixed(1)}M / day`} size={120} c={landed ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, bOkx, 0.35)}><Pill x={960} y={790} s="on OKX" size={32} /></g>
    {(() => { const u = rp(t, 0, 0.8, EIO); return <g opacity={lerp(1, 0.45, u)}><Pill x={lerp(960, 1640, u)} y={lerp(150, 140, u)} s="pick-off" size={lerp(40, 30, u)} /></g>; })()}
    {(() => { const r = lerp(120, 70, rp(t, 0, 0.8, EIO)); const cx = lerp(923, 1640, rp(t, 0, 0.8, EIO)), cy = lerp(460, 230, rp(t, 0, 0.8, EIO)); return <g opacity={0.45}>
      <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke={NEG} strokeWidth={1.6} />{[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2 + t * 0.6; return <line key={k} x1={cx + Math.cos(a) * r * 0.3} y1={cy + Math.sin(a) * r * 0.3} x2={cx + Math.cos(a) * r * 0.7} y2={cy + Math.sin(a) * r * 0.7} stroke={NEG} strokeWidth={1.6} />; })}</g>; })()}
    <Arrow x0={xf + 60} y0={y + 80} x1={xf + 60} y1={y - 80} e={rp(t, bDir, 0.4, EIO)} c={POS} sw={3} />
    <g opacity={rp(t, bDir, 0.3)}><Lb x={xf + 90} y={y + 10} s="same direction" size={28} c={POS} a="start" /></g>
  </Svg>;
};

// ── k163 · the window turns coral (makers' loss inside it); "−$16,300 / day" counts from "sixteen" and lands on "hundred"; "makers".
export const Lose163: React.FC<{ t: number; b16: number; bLand: number }> = ({ t, b16, bLand }) => {
  const v = count(t, b16, bLand - b16, SRC.pickLoss); const landed = t >= bLand;
  return <Svg>
    <StepPair x={960} y={330} w={1100} h={180} t={t} e={1} lag={120} eat={rp(t, 0.1, 0.8, EIO)} />
    <g opacity={rp(t, b16 - 0.1, 0.25)} transform={`translate(960,680) scale(${landed ? 0.9 + 0.1 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={`${MINUS}$${fmtN(Math.round(v))} / day`} size={120} c={NEG} /></g>
    <g opacity={rp(t, 0.2, 0.35)}><Lb x={960} y={790} s="market makers" size={32} c={W(0.8)} /></g>
    {landed && <Rings x={888} y={330} t={t} at={bLand} c={NEG} R={300} n={2} />}
    {Array.from({ length: 6 }, (_, k) => { const u = ((t - 0.3) * 0.8 + k / 6) % 1; if (t < 0.3) return null; return <circle key={k} cx={lerp(888, 960 + (k - 2.5) * 60, u)} cy={lerp(360, 600, u)} r={5} fill={NEG} opacity={0.7 * (1 - u)} />; })}
    <g opacity={0.5}><Pill x={1560} y={560} s="$89.5M / day" size={30} /></g>
  </Svg>;
};

// ── p5 + p95 · 10×10 waffle (positions illustrative): 5 coral dots on "five" ("5%"); the other 95 turn dim dashed coral on "ninety-five" ("95%");
//              "faster" / "better informed" labels; on "signal" a narrow beam from "my one signal" lights only the 5.
export const Waffle: React.FC<{ t: number; b5: number; b95?: number; bFast?: number; bInf?: number; bSig?: number }> = ({ t, b5, b95 = 99, bFast = 99, bInf = 99, bSig = 99 }) => {
  const gx = 1000, gy = 250, s = 52; const f5 = rp(t, b5, 0.4), f95 = rp(t, b95, 0.6); const beam = rp(t, bSig, 0.6, EIO);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const x = gx + Math.floor(i / 10) * s, y = gy + (i % 10) * s; const five = i < SRC.pickShare;
      if (five) return <g key={i}><circle cx={x} cy={y} r={13} fill="none" stroke={W(0.5)} strokeDasharray="2 4" opacity={1 - f5} /><circle cx={x} cy={y} r={13 * f5} fill={NEG} /></g>;
      const d = c01(f95 * 1.6 - (i / 100) * 0.6);
      return <circle key={i} cx={x} cy={y} r={13} fill="none" stroke={d > 0 ? NEG : W(0.5)} strokeOpacity={d > 0 ? 0.25 + 0.3 * d : 1} strokeWidth={d > 0 ? 1.8 : 1.2} strokeDasharray={d > 0 ? "4 4" : "2 4"} opacity={rp(t, i * 0.004, 0.3)} />; })}
    <g opacity={f5} transform={`translate(520,430) scale(${t >= b5 ? 0.9 + 0.1 * slam(t, b5) : 1})`}><Big x={0} y={0} s={`${SRC.pickShare}%`} size={130} c={NEG} /></g>
    {t >= b5 && <Rings x={gx} y={gy + 2 * s} t={t} at={b5} c={NEG} R={260} n={2} />}
    <g opacity={f95 * 0.7}><Big x={520} y={660} s={`${SRC.rest}%`} size={130} c={NEG} /></g>
    <g opacity={rp(t, bFast, 0.3)}><Lb x={1500} y={420} s="faster" size={32} c={W(0.8)} a="start" /></g>
    <g opacity={rp(t, bInf, 0.3)}><Lb x={1500} y={600} s="better informed" size={32} c={W(0.8)} a="start" /></g>
    {beam > 0 && <g opacity={beam}>
      <path d={`M830,354 L${gx - 18},${gy - 26} L${gx - 18},${gy + 4 * s + 26} Z`} fill={NEG} fillOpacity={0.07} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="4 6" />
      <ellipse cx={810} cy={354} rx={26} ry={16} fill="none" stroke="#fff" strokeWidth={2} /><circle cx={810} cy={354} r={6} fill="#fff" />
      <Lb x={810} y={418} s="my one signal" size={28} c="#fff" />
    </g>}
  </Svg>;
};

// ── tiny + all · a field of ~1,300 tiny trade ticks (illustrative): "HFT" pill; the field fills on "thousands"; one tick in a ring "< 1 bp"
//                 on "fraction"; then (all) a sweep turns almost all mint (up) and a few coral (down) on "win"; "almost all" pill.
const FIELD = (() => { const R = rng(1608); return Array.from({ length: 60 * 22 }, (_, i) => ({ x: 270 + (i % 60) * 23.5 + (R() - 0.5) * 8, y: 300 + Math.floor(i / 60) * 22 + (R() - 0.5) * 6, L: 5 + R() * 9, win: R() > 0.06, o: R() })); })();
export const Ticks: React.FC<{ t: number; bHft: number; bThou: number; bFrac: number; bWin?: number; bAll?: number; full?: boolean }> = ({ t, bHft, bThou, bFrac, bWin = 99, bAll = 99, full }) => {
  const n = full ? FIELD.length : Math.round(FIELD.length * (0.08 + 0.92 * rp(t, bThou - 0.3, 1.2, EIO))); const sw = rp(t, bWin - 0.5, 1.3, EIO);
  const fx = FIELD[11 * 60 + 29]; const fr = rp(t, bFrac, 0.4);
  return <Svg>
    {FIELD.slice(0, n).map((p, i) => { const col = (p.x - 270) / 1400 < sw; const c = col ? (p.win ? POS : NEG) : W(0.3 + 0.3 * p.o); const dir = col && !p.win ? 1 : -1;
      return <line key={i} x1={p.x} x2={p.x} y1={p.y} y2={p.y + dir * p.L} stroke={c} strokeWidth={col ? 2.4 : 1.4} strokeLinecap="round" />; })}
    <g opacity={rp(t, bHft, 0.35)}><Pill x={960} y={190} s="HFT" size={40} /></g>
    {fr > 0 && <g opacity={fr * (1 - rp(t, bWin - 0.6, 0.4))}>
      <circle cx={fx.x} cy={fx.y} r={64} fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={2.2} />
      <line x1={fx.x} x2={fx.x} y1={fx.y + 26} y2={fx.y - 26} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      <Lb x={fx.x} y={fx.y + 120} s="< 1 bp" size={46} c={C.peach} w={400} />
    </g>}
    <g opacity={rp(t, bAll, 0.35)}><Pill x={960} y={860} s="almost all" size={36} /></g>
    {t >= bWin && <Pulse x={960} y={540} t={t} at={bWin} c={POS} R={700} n={2} />}
  </Svg>;
};

// ── where · "So where does the edge actually live?": a faint StepPair window under a big "?"; the window glints on "edge".
export const WhereQ: React.FC<{ t: number; bEdge: number }> = ({ t, bEdge }) => <Svg>
  <StepPair x={960} y={500} w={1100} h={220} t={t} e={1} lag={170} o={0.3} labels={false} />
  {t >= bEdge && <Pulse x={923} y={500} t={t} at={bEdge} c={POS} R={420} n={2} />}
  <Pill x={960} y={800} s="edge" size={36} o={rp(t, bEdge, 0.35)} />
  <QMark t={t} at={0} x={960} y={430} size={340} fs={false} />
</Svg>;

// ── clue · a thin gift-box outline draws; the lid lifts on "gift" with a "Bybit?" pill.
export const Gift: React.FC<{ t: number; bGift: number }> = ({ t, bGift }) => {
  const e = rp(t, 0, 1.1, EIO); const lift = 46 * rp(t, bGift, 0.6, EZ); const cx = 960;
  return <Svg>
    {dr(`M${cx - 180},440 L${cx - 180},700 L${cx + 180},700 L${cx + 180},440 Z`, e, "#fff", 2.4)}
    {dr(`M${cx},440 L${cx},700`, e, C.peach, 2.2)}
    <g transform={`translate(0,${-lift}) rotate(${-lift * 0.12} ${cx + 200} 440)`}>
      {dr(`M${cx - 205},370 L${cx - 205},440 L${cx + 205},440 L${cx + 205},370 Z`, e, "#fff", 2.4)}
      {dr(`M${cx},370 L${cx},440`, e, C.peach, 2.2)}
      {dr(`M${cx},370 C${cx - 40},300 ${cx - 140},320 ${cx - 90},368`, e, C.peach, 2.2)}
      {dr(`M${cx},370 C${cx + 40},300 ${cx + 140},320 ${cx + 90},368`, e, C.peach, 2.2)}
    </g>
    {t >= bGift && <Rays x={cx} y={420} t={t} at={bGift} />}
    {t >= bGift && <Pulse x={cx} y={420} t={t} at={bGift} c={C.peach} R={360} n={2} />}
    <g opacity={rp(t, bGift, 0.35)}><Pill x={cx} y={810} s="Bybit?" size={40} /></g>
  </Svg>;
};
// thin rays (used once in Gift): kept local so the file has no extra orb2 dependency surface
const Rays: React.FC<{ x: number; y: number; t: number; at: number }> = ({ x, y, t, at }) => { const e = c01((t - at) / 0.7); if (e <= 0 || e >= 1) return null;
  return <g>{Array.from({ length: 14 }, (_, k) => { const a = -Math.PI + (k / 13) * Math.PI; return <line key={k} x1={x + Math.cos(a) * (60 + 140 * e)} y1={y + Math.sin(a) * (60 + 140 * e)} x2={x + Math.cos(a) * (100 + 200 * e)} y2={y + Math.sin(a) * (100 + 200 * e)} stroke={C.peach} strokeWidth={2} strokeLinecap="round" opacity={1 - e} />; })}</g>; };

// dim "+0.5 bps" rebate tag that rides on the resting order through the risk beats (continuity with b05).
const RebTag: React.FC<{ t: number }> = ({ t }) => <g opacity={0.5 + 0.08 * Math.sin(t * 2)}><Lb x={RX} y={RY - 40} s={`+${SRC.rebateBps} bps`} size={30} c={POS} /></g>;
/** Persistent corner chip for act 07: a slowly turning tick ring around "5" + "TEST 5" (the ladder motif, dimmed). t = act time. */
export const Chip07: React.FC<{ t: number }> = ({ t }) => <Svg><g opacity={0.5}>
  <TickRing x={120} y={92} r={30} t={t} n={24} major={6} c={GOLD} spin={12} />
  <Lb x={120} y={102} s="5" size={28} c={GOLD} />
  <Lb x={168} y={102} s="TEST 5" size={28} c={W(0.8)} a="start" />
</g></Svg>;
