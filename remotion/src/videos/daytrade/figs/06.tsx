// DAYTRADE v1 · 06_autopsy — Round 3: the autopsy. Right 48% / wrong 52% (exact 100-cell split), normal days (2 in 3) −$848,780 vs trend days (1 in 3) +$945,605 (SignedBars, to scale)
// → the difference +$96,825 (945,605 − 848,780, exact hand-off), best 10% = 9× the profit (ratio bars, no $), avg win $2,208 vs avg loss $1,891 (to scale; the gap = the edge, × 6 years),
// the power law (Peter Thiel · Zero to One · 2014, per BRIEF), day 1 / day 2 stopped, day 3 the trend day.
// Fake-out / trend arrows are GLYPHS (never price data); the dot field is decorative (no counts). `t` = ACT-LOCAL seconds; all beats absolute (see figs/04).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, LILAC, TEAL, POS, NEG, display, Link, Pulse, TickRing, count, SignedBars, Fly, money, GA } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { Pop, Halo, back, Rings, sc, slamK, shk, Sparks, HBar } from "./04";
import { RoundTag } from "./05";

const A = SRC.autopsy;
const Tag3: React.FC<{ t: number }> = ({ t }) => <RoundTag t={t} k={3} s="THE AUTOPSY" c={LILAC} />;

/** Fake-out glyph: a box (9:30–10:00) with dashed level extensions; `out` arrow pokes above, `ret` it turns back, `stop` it runs down to the coral stop (hit flash);
 *  or `trend`: a mint arrow that leaves and keeps going. A GLYPH, never price data. */
export const Fake: React.FC<{ t: number; x: number; y: number; w: number; h: number; out?: number; ret?: number; stop?: number; trend?: number; o?: number; e?: number }> =
  ({ t, x, y, w, h, out, ret, stop, trend, o = 1, e = 1 }) => {
  const bx = x + w * 0.08, bw = w * 0.16, top = y + h * 0.3, bot = y + h * 0.62, sy = y + h * 0.86;
  const go = out === undefined ? 0 : rp(t, out, 0.5, EZ), gr = ret === undefined ? 0 : rp(t, ret, 0.5, EIO), gs = stop === undefined ? 0 : rp(t, stop, 0.45, EIO), gt = trend === undefined ? 0 : rp(t, trend, 1.2, EIO);
  const p0 = [bx + bw, top] as const, p1 = [bx + bw + w * 0.16, y + h * 0.08] as const, p2 = [bx + bw + w * 0.3, top + 30] as const, p3 = [bx + bw + w * 0.4, sy] as const;
  const seg = (a: readonly [number, number], b: readonly [number, number], g: number, c: string, dash?: boolean) => g > 0 && <g>
    <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], g)} y2={lerp(a[1], b[1], g)} stroke={c} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={dash ? "8 6" : undefined} />
    <circle cx={lerp(a[0], b[0], g)} cy={lerp(a[1], b[1], g)} r={6} fill={c} /></g>;
  const hit = stop !== undefined && t >= stop + 0.45;
  return <g opacity={o * c01(e * 2)}>
    <line x1={x} x2={x + w} y1={y + h} y2={y + h} stroke={W(0.4)} strokeWidth={1.6} />
    <rect x={bx} y={top} width={bw} height={bot - top} fill={POS} fillOpacity={0.07} stroke="#fff" strokeWidth={2.4} />
    {[top, bot].map((yy, i) => <line key={i} x1={bx + bw} x2={x + w} y1={yy} y2={yy} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="7 7" />)}
    {stop !== undefined && <line x1={bx + bw} x2={x + w} y1={sy} y2={sy} stroke={NEG} strokeWidth={2.2} opacity={0.4 + 0.6 * rp(t, (out ?? 0), 0.3)} />}
    {out !== undefined && seg(p0, p1, go, "#fff")}
    {ret !== undefined && seg(p1, p2, gr, "#fff")}
    {stop !== undefined && seg(p2, p3, gs, NEG)}
    {hit && <g><circle cx={p3[0]} cy={p3[1]} r={14} fill={NEG} /><Rings x={p3[0]} y={p3[1]} t={t} at={stop! + 0.45} c={NEG} R={120} n={2} /></g>}
    {trend !== undefined && gt > 0 && (() => { const a = p0, b = [x + w * 0.96, y - h * 0.15] as const; const xe = lerp(a[0], b[0], gt), ye = lerp(a[1], b[1], gt);
      return <g><line x1={a[0]} y1={a[1]} x2={xe} y2={ye} stroke={POS} strokeWidth={4} strokeLinecap="round" /><line x1={a[0]} y1={a[1]} x2={xe} y2={ye} stroke={POS} strokeOpacity={0.15} strokeWidth={16} />
        <circle cx={xe} cy={ye} r={8} fill={POS} /><circle cx={a[0]} cy={a[1]} r={10 + 30 * c01(gt * 2)} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - c01(gt * 2))} strokeWidth={2} /></g>; })()}
  </g>;
};

// ═════════ r3 → guess · BIG_REVEAL: the ladder, round 3 lit (LILAC burst).
export const A3Ladder: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={3}>
  <Rings x={600} y={500} t={t} at={0.05} c={LILAC} R={560} n={3} />
  <Pulse x={600} y={500} t={t} at={0.3} c={LILAC} R={260} n={2} />
</Ladder>;

// ═════════ guess → norm · "guess first", guess2 HEARTBEAT (the 100-cell grid beats twice), p48: 48 cells mint "48%", p52 PILL_DOWN: 52 cells dim, "52%" + "wrong" drops,
// coin: a flipping coin, coin2 "a coin ≈ same".  b = [guess, guess2, right, p48, p52, wrong, coin, coin2]
export const A3Guess: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bG, bG2, bRight, b48, b52, bWrong, bCoin, bCoin2] = b; const GX = 200, GY = 230, CL = 52;
  const hb = (at: number) => { const u = t - at; return u > 0 && u < 0.25 ? Math.sin((u / 0.25) * Math.PI) : 0; };
  const beat = 1 + 0.05 * (hb(bG2) + hb(bG2 + 0.3) * 0.7); const dim = rp(t, b52, 0.5);
  const v48 = Math.round(count(t, b48, 0.6, A.right)); const flip = Math.abs(Math.cos((t - bCoin) * 6 * (1 - rp(t, bCoin + 1.2, 0.4))));
  return <Svg>
    <Tag3 t={t} />
    <Pop x={960} y={140} t={t} at={bG}><Pill x={960} y={140} s="guess first" size={40} /></Pop>
    <g transform={sc(GX + 5 * CL, GY + 5 * CL, beat)}>
      {Array.from({ length: 100 }, (_, i) => { const cx = GX + (i % 10) * CL, cy = GY + Math.floor(i / 10) * CL; const on = rp(t, b48 + (i / 100) * 0.6, 0.15); const isR = i < A.right;
        const f = isR ? (on > 0 ? 0.25 + 0.6 * on : 0.12) : (0.12 + 0.05 * Math.sin(t * 2 + i)) * (1 - 0.4 * dim) * (t < b48 ? 1 : 1);
        return <rect key={i} x={cx + 3} y={cy + 3} width={CL - 6} height={CL - 6} rx={4} fill={isR && on > 0 ? POS : "#fff"} fillOpacity={f} opacity={rp(t, bG + (i % 10) * 0.02 + Math.floor(i / 10) * 0.02, 0.3)} />; })}
      {t >= bG2 && t < bG2 + 0.9 && <Halo x={GX + 5 * CL} y={GY + 5 * CL} t={t} at={bG2} c="#fff" r0={300} R={120} />}
    </g>
    {/* right? */}
    <Pop x={1040} y={250} t={t} at={bRight - 0.1}><g><rect x={940} y={226} width={60} height={40} fill={POS} fillOpacity={0.1} stroke="#fff" strokeWidth={2.2} /><Pill x={1080} y={248} s="right?" size={36} /></g></Pop>
    <g opacity={rp(t, b48 - 0.1, 0.2)} transform={sc(1060, 420, slamK(t, b48, 0.12))}><Big x={1060} y={460} s={`${v48}%`} size={150} c={POS} /></g>
    <Lb x={1060} y={520} s="right" size={36} c={POS} o={rp(t, b48 + 0.3, 0.3)} />
    {t >= b52 && <g opacity={rp(t, b52, 0.25)} transform={`translate(0,${lerp(-60, 0, rp(t, b52, 0.4, EZ))})`}><Big x={1060} y={710} s={`${A.wrong}%`} size={120} c={W(0.85)} /></g>}
    <Pop x={1060} y={790} t={t} at={bWrong}><Pill x={1060} y={790} s="wrong" size={40} bg={NEG} /></Pop>
    {/* the coin */}
    {t >= bCoin - 0.1 && <g transform={sc(1580, 470, back(t, bCoin - 0.1, 0.45))}>
      <TickRing x={1580} y={470} r={126} t={t} n={60} major={5} c={W(0.4)} spin={10} />
      <ellipse cx={1580} cy={470} rx={110 * Math.max(0.06, flip)} ry={110} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <ellipse cx={1580} cy={470} rx={66 * Math.max(0.06, flip)} ry={66} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="4 6" />
    </g>}
    <Pop x={1580} y={680} t={t} at={bCoin2}><Pill x={1580} y={680} s="a coin ≈ same" size={38} /></Pop>
  </Svg>;
};

// ═════════ norm → top · normal days (2 in 3): the fake-out pokes out, changes its mind, hits the stop → n848 CRASH −$848,780 (coral bar, shake);
// trend days (1 in 3): the mint arrow leaves and never looks back → n945 RISER + CASH +$945,605; net: "+$96,825" flies up = the whole profit.
//   b = [norm, two, poke, poke2, poke3(hits), n848, trend, trend2, never, n945, net, profit]
export const A3Days: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNorm, bTwo, bPoke, bPoke2, bHit, b848, bTrend, bTrend2, bNever, b945, bNet, bProf] = b; const sx = shk(t, b848, 18, 0.5);
  const K = 0.0006, X0 = 960; const riser = t < b945 ? rp(t, b945 - 1.2, 1.2, EIO) : 0; const xe945 = X0 + A.trend * K;
  const dots = (cx: number, y: number, lit: number, c: string, at: number) => [0, 1, 2].map((k) => { const s = back(t, at + k * 0.1, 0.35); const on = k < lit;
    return s > 0 ? <circle key={k} cx={cx - 50 + k * 50} cy={y} r={14 * s} fill={on ? c : "none"} fillOpacity={on ? 0.9 : 0} stroke={on ? c : W(0.4)} strokeWidth={2} /> : null; });
  return <Svg>
    <Tag3 t={t} />
    {/* normal day */}
    <g opacity={rp(t, bNorm - 0.1, 0.3) * (t > bTrend ? 0.55 : 1)}>
      <Pill x={430} y={150} s="normal day" size={34} />
      <Fake t={t} x={130} y={180} w={600} h={210} out={bPoke} ret={bPoke2} stop={bHit} />
      {dots(780, 150, 2, "#fff", bTwo)}
      <Lb x={780} y={200} s="2 in 3" size={30} c="#fff" o={rp(t, bTwo + 0.2, 0.3)} />
    </g>
    {/* trend day */}
    {t >= bTrend - 0.1 && <g opacity={rp(t, bTrend - 0.1, 0.3)}>
      <Pill x={1490} y={150} s="trend day" size={34} bg={POS} />
      <Fake t={t} x={1190} y={180} w={600} h={210} trend={bTrend2} />
      {dots(1140, 150, 1, POS, bTrend)}
      <Lb x={1140} y={200} s="1 in 3" size={30} c={POS} o={rp(t, bTrend + 0.2, 0.3)} />
      <Pop x={1600} y={420} t={t} at={bNever}><Pill x={1600} y={420} s="never looks back" size={30} /></Pop>
    </g>}
    <g transform={`translate(${sx},0)`}>
      <SignedBars t={t} bars={[{ v: A.normal, s: "normal days", at: b848 }, { v: A.trend, s: "trend days", at: b945 }]} x0={X0} y={580} gap={150} k={K} size={54} e={rp(t, b848 - 0.6, 0.4)} />
      {t >= b848 + 0.6 && <Rings x={X0 + A.normal * K} y={580} t={t} at={b848 + 0.6} c={NEG} R={260} n={3} />}
    </g>
    {riser > 0 && [0, 1, 2].map((k) => <circle key={k} cx={xe945} cy={730} r={lerp(300, 20, (riser * 1.4 + k / 3) % 1)} fill="none" stroke={POS} strokeOpacity={0.4 * riser} strokeWidth={2} />)}
    {t >= b945 + 0.8 && <Halo x={xe945} y={730} t={t} at={b945 + 0.8} c={POS} r0={40} R={200} />}
    {/* the difference */}
    {t >= bNet && t < bNet + 0.8 && <Fly s={money(SRC.orb.total, "+")} x1={X0} y1={660} x2={960} y2={300} t={t} at={bNet} d={0.8} s1={44} s2={76} c={POS} />}
    {t >= bNet + 0.8 && <g transform={sc(960, 280, slamK(t, bNet + 0.8, 0.12))}><Big x={960} y={300} s={money(SRC.orb.total, "+")} size={76} c={POS} /></g>}
    {t >= bNet + 0.8 && <Halo x={960} y={280} t={t} at={bNet + 0.8} c={POS} r0={120} R={120} />}
    <Pop x={960} y={370} t={t} at={bProf - 0.2}><Pill x={960} y={370} s="the whole profit" size={32} bg={POS} /></Pop>
  </Svg>;
};

// ═════════ top → avg · IMPACT_HEAVY: ten slots (trades ranked best → worst) slam in; the best 10% glows; top2: ratio bars, whole profit (1) vs best 10% (9×), "9×";
// rest: the other nine slots go coral, "loses money".  b = [top, ten, top2, nine, rest, loses]
export const A3Top: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTop, bTen, bTop2, bNine, bRest, bLoses] = b; const SX = 360, SW = 120, L = 130; const g9 = rp(t, bNine - 0.2, 0.9, EZ); const rest = rp(t, bRest, 0.6);
  return <Svg>
    <Tag3 t={t} />
    <Lb x={SX} y={250} s="best trades" size={30} a="start" c={W(0.7)} o={rp(t, bTop, 0.4)} /><Lb x={SX + 10 * SW} y={250} s="worst" size={30} a="end" c={W(0.7)} o={rp(t, bTop, 0.4)} />
    {Array.from({ length: 10 }, (_, i) => { const best = i === 0 ? rp(t, bTen, 0.4) : 0; const cr = i > 0 ? rp(t, bRest + i * 0.05, 0.3) : 0;
      const c = best > 0 ? POS : cr > 0 ? NEG : "#fff"; const k = t >= bTop + i * 0.03 ? lerp(1.35, 1, rp(t, bTop + i * 0.03, 0.3, EZ)) : 0;
      return k > 0 ? <g key={i} transform={sc(SX + (i + 0.5) * SW, 330, k)}>
        <rect x={SX + i * SW + 4} y={290} width={SW - 8} height={80} rx={6} fill={c} fillOpacity={best > 0 ? 0.35 : cr > 0 ? 0.18 : 0.08} stroke={c} strokeWidth={best > 0 ? 3.2 : 1.8} />
        {best > 0 && <rect x={SX + i * SW - 4} y={282} width={SW + 8} height={96} rx={10} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={10} />}</g> : null; })}
    {t >= bTop && <Rings x={960} y={330} t={t} at={bTop} c="#fff" R={600} n={2} />}
    <Pop x={SX + SW / 2} y={430} t={t} at={bTen}><Pill x={SX + SW / 2 + 40} y={430} s="best 10%" size={34} bg={POS} /></Pop>
    {/* ratio bars */}
    <g opacity={rp(t, bTop2 - 0.2, 0.4)}>
      <Lb x={SX} y={540} s="the whole profit" size={30} a="start" c={W(0.8)} />
      <rect x={SX} y={560} width={L} height={50} fill="#fff" fillOpacity={0.18} stroke="#fff" strokeWidth={2.2} />
      <Lb x={SX} y={690} s="best 10% of trades" size={30} a="start" c={POS} />
      <rect x={SX} y={710} width={Math.max(2, 9 * L * g9)} height={50} fill={POS} fillOpacity={0.22} stroke={POS} strokeWidth={2.4} />
      {Array.from({ length: 8 }, (_, k) => <line key={k} x1={SX + (k + 1) * L} x2={SX + (k + 1) * L} y1={712} y2={758} stroke={POS} strokeOpacity={0.35 * c01(g9 * 9 - k - 1)} strokeWidth={1.4} />)}
    </g>
    {t >= bNine && <g transform={sc(SX + 9 * L + 120, 735, slamK(t, bNine + 0.6, 0.15))}><Big x={SX + 9 * L + 40} y={785} s={`${A.top10x}×`} size={140} c={POS} a="start" o={rp(t, bNine + 0.5, 0.2)} /></g>}
    {t >= bNine + 0.6 && <Halo x={SX + 9 * L + 120} y={735} t={t} at={bNine + 0.6} c={POS} r0={90} R={130} />}
    <Link x1={SX + SW / 2} y1={460} x2={SX + 40} y2={700} t={t} at={bTop2} d={0.4} c={POS} bend={0.2} />
    {rest > 0 && <Link x1={SX + 5.5 * SW} y1={380} x2={1300} y2={520} t={t} at={bRest + 0.3} d={0.4} c={NEG} />}
    <Pop x={1420} y={540} t={t} at={bLoses - 0.1}><Pill x={1420} y={540} s="the rest loses money" size={36} bg={NEG} /></Pop>
  </Svg>;
};

// ═════════ avg → vc · average win $2,208 (mint) vs average loss $1,891 (coral), TO SCALE; tiny: the gap between the ends is highlighted, tiny2: it repeats × 6 years, tiny3 "the edge".
//   b = [avg, avgw, avl, avlv, tiny, tiny2, six, edge]
export const A3Avg: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bAvg, bW, bAvl, bL, bTiny, bTiny2, bSix, bEdge] = b; const X0 = 300, K = 0.5; const xw = X0 + A.avgWin * K, xl = X0 + A.avgLoss * K; const gG = rp(t, bTiny, 0.5, EZ);
  return <Svg>
    <Tag3 t={t} />
    <line x1={X0} x2={X0} y1={300} y2={640} stroke={W(0.6)} strokeWidth={2} opacity={rp(t, bAvg - 0.2, 0.4)} />
    <Lb x={X0} y={330} s="average win" size={34} a="start" c={POS} o={rp(t, bAvg, 0.3)} />
    <HBar t={t} x0={X0} y={390} v={A.avgWin} k={K} at={bW} c={POS} val={money(Math.round(count(t, bW, 0.8, A.avgWin)))} size={72} h={60} hit />
    <Lb x={X0} y={510} s="average loss" size={34} a="start" c={NEG} o={rp(t, bAvl, 0.3)} />
    <HBar t={t} x0={X0} y={570} v={A.avgLoss} k={K} at={bL} c={NEG} val={money(Math.round(count(t, bL, 0.8, A.avgLoss)))} size={72} h={60} hit />
    {/* the gap */}
    {gG > 0 && <g opacity={gG}>
      <rect x={xl} y={420} width={(xw - xl) * gG} height={120} fill={POS} fillOpacity={0.1 + 0.05 * Math.sin(t * 4)} />
      <line x1={xl} x2={xl} y1={340} y2={640} stroke={POS} strokeWidth={2} strokeDasharray="6 6" /><line x1={xw} x2={xw} y1={340} y2={640} stroke={POS} strokeWidth={2} strokeDasharray="6 6" />
      <path d={`M${xl},650 v14 H${xw} v-14`} fill="none" stroke={POS} strokeWidth={2.4} />
      <Pulse x={(xl + xw) / 2} y={480} t={t} at={bTiny} c={POS} R={160} n={2} />
    </g>}
    {/* × 6 years */}
    {Array.from({ length: A.years }, (_, k) => { const at = lerp(bTiny2, bSix + 0.2, k / (A.years - 1)); const s = back(t, at, 0.35); const x = 300 + k * 190;
      return s > 0 ? <g key={k} transform={sc(x + 80, 760, s)}><rect x={x} y={740} width={xw - xl} height={40} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={2} />
        <Link x1={(xl + xw) / 2} y1={672} x2={x + 80} y2={738} t={t} at={at} d={0.25} c={POS} packet={false} o={0.5} /></g> : null; })}
    <Pop x={1660} y={760} t={t} at={bSix}><Pill x={1660} y={760} s={`× ${A.years} years`} size={40} /></Pop>
    <Pop x={(xl + xw) / 2 + 160} y={250} t={t} at={bEdge - 0.1}><Pill x={(xl + xw) / 2 + 80} y={250} s="the edge" size={46} bg={POS} /></Pop>
    {t >= bEdge && <Halo x={(xl + xw) / 2} y={480} t={t} at={bEdge} c={POS} r0={120} R={160} />}
  </Svg>;
};

// ═════════ vc → d1 · venture capital compressed into one trading day: a field of bets squeezes into a day box; Thiel card (power law); most bets lose (coral), a few pay for everything (mint, links).
//   b = [vc, vc2, one, thiel, power, pl, pl2, everything]
export const A3Power: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bVc, bVc2, bOne, bTh, bPow, bPl, bPl2, bEv] = b; const cx = 620, cy = 500; const sq = rp(t, bVc2, 1.0, EIO); const lose = rp(t, bPl, 0.6); const win = rp(t, bPl2, 0.6, EZ);
  const winners = [7, 23, 41]; const BX = 360, BY = 380, BW = 520, BH = 260; const EX = 1480, EY = 720;
  return <Svg>
    <Tag3 t={t} />
    <Pop x={cx} y={180} t={t} at={bVc}><Pill x={cx} y={180} s="venture capital" size={40} /></Pop>
    <rect x={lerp(cx - 330, BX, sq)} y={lerp(cy - 330, BY, sq)} width={lerp(660, BW, sq)} height={lerp(660, BH, sq)} rx={lerp(330, 4, sq)} fill="none" stroke={sq > 0.5 ? "#fff" : W(0.25)} strokeWidth={lerp(1.2, 2.6, sq)} strokeDasharray={sq > 0.5 ? undefined : "3 8"} />
    {sq > 0.5 && <g opacity={rp(t, bVc2 + 0.5, 0.4)}><line x1={BX} x2={BX + BW} y1={BY + BH} y2={BY + BH} stroke={W(0.5)} strokeWidth={1.6} /><Lb x={BX} y={BY + BH + 40} s="9:30" size={28} a="start" c={W(0.7)} /><Lb x={BX + BW} y={BY + BH + 40} s="4:00" size={28} a="end" c={W(0.7)} /></g>}
    <Pop x={cx} y={BY + BH + 110} t={t} at={bOne}><Pill x={cx} y={BY + BH + 110} s="1 trading day" size={38} /></Pop>
    {Array.from({ length: 64 }, (_, i) => { const a = i * GA, r = 300 * Math.sqrt((i + 0.5) / 64); const fx = cx + Math.cos(a + t * 0.15) * r, fy = cy + Math.sin(a + t * 0.15) * r;
      const bx2 = BX + 30 + ((i * 37) % 64) / 64 * (BW - 60), by2 = BY + 30 + ((i * 19) % 64) / 64 * (BH - 60) + Math.sin(t * 2 + i) * 4;
      const x = lerp(fx, bx2, sq), y = lerp(fy, by2, sq); const isW = winners.includes(i); const s = back(t, bVc + (i % 16) * 0.03, 0.4);
      const c = isW && win > 0 ? POS : lose > 0.5 && !isW ? NEG : "#fff"; const r0 = isW ? lerp(5, 22, win) : 5;
      return s > 0 ? <g key={i}><circle cx={x} cy={y} r={r0 * s} fill={c} opacity={isW ? 1 : lerp(0.8, 0.35, lose)} />
        {isW && win > 0 && <Link x1={x} y1={y} x2={EX} y2={EY} t={t} at={bPl2 + winners.indexOf(i) * 0.12} d={0.5} c={POS} bend={0.1} />}</g> : null; })}
    {/* Thiel card */}
    {(() => { const g = rp(t, bTh, 0.45, EZ); return g > 0 && <g opacity={g} transform={`translate(0,${(1 - g) * 120})`}>
      <rect x={1100} y={240} width={680} height={190} rx={18} fill="rgba(4,9,13,0.72)" stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} />
      <rect x={1100} y={240} width={8} height={190} rx={3} fill={TEAL} />
      <Lb x={1140} y={300} s="Peter Thiel · Zero to One · 2014" size={30} a="start" c={TEAL} />
      <Lb x={1140} y={384} s="the power law" size={56} a="start" c="#fff" o={rp(t, bPow, 0.3)} /></g>; })()}
    <Pop x={1440} y={530} t={t} at={bPl}><Pill x={1440} y={530} s="most bets lose" size={38} bg={NEG} /></Pop>
    {t >= bPl2 && <g transform={sc(EX, EY, back(t, bPl2 + 0.3, 0.45))}><circle cx={EX} cy={EY} r={70} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={3} />
      <TickRing x={EX} y={EY} r={86} t={t} n={60} major={5} c={POS} spin={12} o={0.6} /></g>}
    <Pop x={EX} y={EY + 130} t={t} at={bEv - 0.2}><Pill x={EX} y={EY + 130} s="a few pay for all" size={36} bg={POS} /></Pop>
    {t >= bEv && <Halo x={EX} y={EY} t={t} at={bEv} c={POS} r0={80} R={140} />}
  </Svg>;
};

// ═════════ d1 → hook · three days: day 1 stopped, day 2 stopped, d3 BIG_REVEAL: the trend day (mint card, arrow leaves); quit "most quit here" on day 2.
//   b = [d1, stopped1, d2, stopped2, d3, trendday, quit, two]
export const A3Three: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bD1, bS1, bD2, bS2, bD3, bTd, bQuit, bTwo] = b; const xs = [130, 710, 1290], CW = 500;
  const card = (i: number, at: number, mint: boolean) => { const s = back(t, at - 0.1, 0.45); if (s <= 0) return null; const x = xs[i]; const m = mint ? rp(t, at, 0.4) : 0;
    return <g transform={sc(x + CW / 2, 470, s)}>
      <rect x={x} y={250} width={CW} height={420} rx={18} fill={POS} fillOpacity={0.06 * m} stroke={m > 0 ? POS : W(0.4)} strokeWidth={m > 0 ? 3 : 1.6} />
      {m > 0 && <rect x={x - 6} y={244} width={CW + 12} height={432} rx={22} fill="none" stroke={POS} strokeOpacity={0.2} strokeWidth={12} />}
      <Lb x={x + 30} y={310} s={`Day ${i + 1}`} size={40} a="start" c={m > 0 ? POS : "#fff"} />
    </g>; };
  return <Svg>
    <Tag3 t={t} />
    {card(0, bD1, false)}{card(1, bD2, false)}{card(2, bD3, true)}
    {t >= bD1 && <Fake t={t} x={xs[0] + 30} y={370} w={CW - 60} h={230} out={bD1 + 0.3} ret={bS1 - 0.4} stop={bS1 - 0.1} o={t > bD2 ? 0.6 : 1} />}
    {t >= bD2 && <Fake t={t} x={xs[1] + 30} y={370} w={CW - 60} h={230} out={bD2 + 0.3} ret={bS2 - 0.4} stop={bS2 - 0.1} o={t > bD3 ? 0.6 : 1} />}
    {t >= bD3 && <Fake t={t} x={xs[2] + 30} y={370} w={CW - 60} h={230} trend={bD3 + 0.3} />}
    <Pop x={xs[0] + CW / 2} y={740} t={t} at={bS1}><Pill x={xs[0] + CW / 2} y={740} s="stopped out" size={36} bg={NEG} /></Pop>
    <Pop x={xs[1] + CW / 2} y={740} t={t} at={bS2}><Pill x={xs[1] + CW / 2} y={740} s="stopped out" size={36} bg={NEG} /></Pop>
    {t >= bD3 && <Rings x={xs[2] + CW / 2} y={460} t={t} at={bD3} c={POS} R={480} n={3} />}
    {t >= bD3 && <Sparks t={t} at={bD3 + 0.3} x={xs[2] + CW - 60} y={330} R={200} c={POS} n={10} />}
    <Pop x={xs[2] + CW / 2} y={740} t={t} at={bTd}><Pill x={xs[2] + CW / 2} y={740} s="the trend day" size={40} bg={POS} /></Pop>
    {/* most quit here */}
    {t >= bQuit && <g opacity={rp(t, bQuit, 0.3)}><path d={`M${xs[1] + CW / 2},${830} v-40`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><path d={`M${xs[1] + CW / 2 - 12},${802} l12,-14 l12,14`} fill="none" stroke="#fff" strokeWidth={3} /></g>}
    <Pop x={xs[1] + CW / 2} y={860} t={t} at={bQuit}><Pill x={xs[1] + CW / 2} y={862} s="most quit here" size={34} /></Pop>
    {t >= bTwo && <Pulse x={xs[1] + CW / 2} y={460} t={t} at={bTwo} c="#fff" R={260} n={2} />}
  </Svg>;
};

// ═════════ hook → end · "?" + the big days have a favourite direction: a mint up-arrow rises on "favorite".  b = [hook, favorite]
export const A3Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHook, bFav] = b; const e = rp(t, bFav, 0.7, EZ);
  return <Svg>
    <TickRing x={760} y={440} r={360} t={t} n={180} major={15} c={W(0.2)} spin={3} />
    <QMark t={t} x={760} y={420} size={300} at={bHook} fs={false} />
    {e > 0 && <g><line x1={1360} y1={760} x2={1360} y2={lerp(760, 260, e)} stroke={POS} strokeWidth={5} strokeLinecap="round" /><line x1={1360} y1={760} x2={1360} y2={lerp(760, 260, e)} stroke={POS} strokeOpacity={0.15} strokeWidth={20} />
      <path d={`M${1320},${lerp(760, 260, e) + 40} L1360,${lerp(760, 260, e)} L1400,${lerp(760, 260, e) + 40}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <Rings x={1360} y={260} t={t} at={bFav + 0.6} c={POS} R={200} n={2} /></g>}
    <Pop x={1360} y={850} t={t} at={bFav + 0.2}><Pill x={1360} y={850} s="a favorite direction" size={36} bg={POS} /></Pop>
  </Svg>;
};
