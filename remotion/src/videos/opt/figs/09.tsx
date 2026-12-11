// OPT v1 · 09_finale — native figures (thin luminous line art; no CSS/SVG filters). Payoff shapes, rings, lattices and dot streams are ILLUSTRATIVE.
// Printed numbers (all SRC.both / SRC.odte.stop or spoken): 10 am · −$64,327 · −$148,227 · −$212,554 · 23.18 / 22.97 pts · ≈ 1% · 0.2 pts / day ·
// 22.66 / 23.18 / 23.71 · ≈ 0.5 · 8 of 11 · 11 of 11 · (promises) 10.6% vs 11.3% · −$19,942. Stop-loss years = counts only (8 mint + 3 coral at mid; 11 coral at real).
// Optiver / Jane Street = general examples of market makers in their own frame (no flow, no $ near them).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, money, pct, PAYOFF, PayoffKind, TollGate, Toll, TwoSides, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { LogoAt } from "../../gpt2/media";
import { PromiseHit } from "../../gpt7/figs/01";
import { XStrike } from "../../exits1/figs/10";
import { shock, head, sidePath } from "./08";

type P = readonly [number, number];
const B = SRC.both;
const pts2 = (v: number) => `${v.toFixed(2)} pts`;
const bz = (p: readonly number[], s: number) => (1 - s) ** 3 * p[0] + 3 * (1 - s) ** 2 * s * p[1] + 3 * (1 - s) * s * s * p[2] + s ** 3 * p[3];
const pulseRings = (t: number, t0: number, x: number, y: number, r: number, c: string, span = 150) => t > t0 && [0, 1, 2].map((k) => { const ph = ((t - t0) * 0.7 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={r + ph * span} fill="none" stroke={c} strokeOpacity={0.45 * (1 - ph) * rp(t, t0, 0.4)} strokeWidth={1.8} />; });
/** Centre 10-year ring of the experiment: 120 month ticks (illustrative count of months in 10 years), a peach hour hand at 10 o'clock. */
const DayRing: React.FC<{ t: number; e?: number; hand?: number; col?: string }> = ({ t, e = 1, hand = 1, col = W(0.6) }) => {
  const a = (10 / 12) * Math.PI * 2 - Math.PI / 2;
  return <g>
    <TickRing x={960} y={470} r={112} t={t} n={120} major={12} c={col} e={e} spin={6} />
    {hand > 0 && <g opacity={hand}><line x1={960} y1={470} x2={960 + Math.cos(a) * 80 * hand} y2={470 + Math.sin(a) * 80 * hand} stroke={C.peach} strokeWidth={3} strokeLinecap="round" /><circle cx={960} cy={470} r={5} fill={C.peach} /></g>}
  </g>;
};

// ═════════ both · the whole board again (all chips), a peach bracket gathers it ("explains the whole board").  b = [board]
export const BoardMark09: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <g>
  {dr("M96,205 L76,205 L76,855 L96,855", rp(t, b[0] - 0.4, 0.7, EIO), C.peach, 2.4)}
  {dr("M1844,205 L1864,205 L1864,855 L1844,855", rp(t, b[0] - 0.4, 0.7, EIO), C.peach, 2.4)}
</g>;

// ═════════ ten / sold / bought / move / still / one · the experiment (callback of 01): 10-year ring at 10 am; GOLD Λ (sold) and TEAL V (bought) draw on,
//   a white tick flashes on both at "same second"; the V pulses ("moves"), the Λ pulses ("won't"); a "?" in the ring ("one should win").
//   b = [years, ten-am, sold, same, bought, moves, wont, one]
export const Exp09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const fl = t > b[3] - 0.1 ? 1 - rp(t, b[3] + 0.1, 0.9) : 0; const mv = rp(t, b[5] - 0.2, 0.4) * (1 - rp(t, b[6] - 0.2, 0.5) * 0.7); const st = rp(t, b[6] - 0.2, 0.4);
  const wob = (k: number) => 0.6 + 0.4 * Math.abs(Math.sin(t * 4 + k));
  return <Svg>
    <TwoSides t={t} eL={rp(t, b[2] - 0.1, 0.9, EIO)} eR={rp(t, b[4] - 0.2, 0.9, EIO)} />
    <DayRing t={t} e={rp(t, 0, Math.max(0.6, b[0] + 0.6), EIO)} hand={rp(t, b[1] - 0.15, 0.5, EZ) * (1 - rp(t, b[7] - 0.4, 0.3))} />
    <Lb x={960} y={322} s="10 am" size={30} c={C.peach} o={rp(t, b[1] - 0.1) * (1 - rp(t, b[7] - 0.4, 0.3))} />
    <Lb x={960} y={660} s="10 years" size={30} c={W(0.8)} o={rp(t, b[0] - 0.1)} />
    {fl > 0 && <g opacity={fl}>
      <line x1={520} x2={1400} y1={371} y2={569} stroke="#fff" strokeWidth={1.6} strokeDasharray="4 8" />
      {[[520, 371], [1400, 569]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={10} fill="#fff" /><circle cx={x} cy={y} r={10 + (1 - fl) * 60} fill="none" stroke="#fff" strokeOpacity={fl * 0.6} strokeWidth={2} /></g>)}
      <Pill x={960} y={250} s="same second" size={30} />
    </g>}
    {mv > 0 && <g opacity={mv}><Glow d={sidePath(1)} c={TEAL} sw={4.2} o={wob(0)} />
      {[-1, 1].map((s) => <g key={s}>{head(1400 + s * 300, 239, s > 0 ? -0.6 : Math.PI + 0.6, 22, TEAL, 3)}</g>)}</g>}
    {st > 0 && <g opacity={st}><Glow d={sidePath(0)} c={GOLD} sw={4.2} o={wob(1)} /></g>}
    {t > b[7] - 0.3 && <QMark t={t} at={b[7] - 0.3} x={960} y={470} size={130} fs={false} />}
  </Svg>;
};

// ═════════ seller / buyer / together · the two results land under each side (counters) → on {together} (boom) both numbers fly into the centre and merge
//   into the hero "−$212,554"; both lines turn coral, the ring goes coral, dots drain from both sides.  b = [64, 327, 148, 227, together]
export const Pnl09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const vS = count(t, b[0] - 0.2, Math.max(0.4, b[1] - b[0] + 0.2), B.seller), vB = count(t, b[2] - 0.2, Math.max(0.4, b[3] - b[2] + 0.2), B.buyer);
  const fly = rp(t, b[4] - 0.05, 0.4, EIO); const hero = rp(t, b[4] + 0.2, 0.5, EZ); const cor = rp(t, b[4], 0.6);
  return <Svg>
    <TwoSides t={t} drain={rp(t, b[4], 0.8)} />
    {cor > 0 && <><Glow d={sidePath(0)} c={NEG} sw={3.2} o={cor} /><Glow d={sidePath(1)} c={NEG} sw={3.2} o={cor} /></>}
    <DayRing t={t} hand={0} col={cor > 0.5 ? NEG : W(0.6)} />
    <QMark t={t} at={-1} x={960} y={470} size={130} fs={false} color={cor > 0.5 ? NEG : C.peach} />
    <g opacity={rp(t, b[0] - 0.25, 0.3) * (1 - fly)}><Big x={lerp(520, 960, fly)} y={lerp(250, 230, fly)} s={money(Math.round(vS))} size={96} c={GOLD} /></g>
    <g opacity={rp(t, b[2] - 0.25, 0.3) * (1 - fly)}><Big x={lerp(1400, 960, fly)} y={lerp(250, 230, fly)} s={money(Math.round(vB))} size={96} c={TEAL} /></g>
    {shock(t, b[4], 960, 200, 60, NEG, 420)}
    <g opacity={hero} transform={`translate(960,205) scale(${lerp(1.25, 1, hero)})`}><Big x={0} y={0} s={money(B.together)} size={150} c={NEG} />
      <Lb x={0} y={62} s="together" size={34} c={W(0.85)} /></g>
  </Svg>;
};

// ═════════ joke · two opposite bets that both lose: GOLD Λ-ring and TEAL V-ring turn coral; a tiny third ring ("§") appears between them, fed by both.
//   b = [lose, lawyer]
export const Lawyer09: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lo = rp(t, b[0] - 0.2, 0.5); const lw = rp(t, b[1] - 0.25, 0.5, EZ);
  const ring = (x: number, col: string, inv: boolean) => { const g = path(Array.from({ length: 41 }, (_, i) => { const S = -1 + i / 20; return [x + S * 110, 440 + (inv ? -1 : 1) * (0.3 - Math.abs(S)) * 150 * -1] as P; }));
    return <g opacity={rp(t, 0, 0.5)}>
      <TickRing x={x} y={440} r={210} t={t} n={72} major={6} c={lo > 0.5 ? NEG : col} o={0.6} spin={inv ? -4 : 4} />
      <circle cx={x} cy={440} r={190} fill="none" stroke={col} strokeWidth={2.4} /><circle cx={x} cy={440} r={190} fill="none" stroke={NEG} strokeWidth={2.6} opacity={lo} />
      <Glow d={g} c={lo > 0.5 ? NEG : col} sw={2.6} /></g>; };
  return <Svg>
    {ring(640, GOLD, false)}{ring(1280, TEAL, true)}
    <Pill x={640} y={720} s="lose" bg={NEG} size={32} o={lo} /><Pill x={1280} y={720} s="lose" bg={NEG} size={32} o={lo} />
    {lw > 0 && <g>
      {[0, 1].map((s) => { const x0 = s ? 1090 : 830; const R0 = rng(3 + s); return Array.from({ length: 7 }, (_, i) => { const u = ((t * 0.6 + i / 7 + R0()) % 1); return <circle key={`${s}${i}`} cx={lerp(x0, 960, u)} cy={440 + (R0() - 0.5) * 40 * (1 - u)} r={3.5} fill={NEG} opacity={lw * (1 - u)} />; }); })}
      <g transform={`translate(960,440) scale(${lw})`}><circle r={44} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.4} /><text y={18} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={50} fontWeight={300}>§</text></g>
    </g>}
  </Svg>;
};

// ═════════ avg / moved / off / edge · priced 23.18 pts vs moved 22.97 pts as two luminous rules (1 tick = 1 pt) that look identical; a lens zooms on the ends:
//   "≈ 1%" brace, then the sliver turns mint: the seller's edge "0.2 pts / day".  b = [23, eight, 22, seven, one, zero, two, off(cue)]
export const Bars09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 240, k = 1300 / B.straddle; const y1 = 360, y2 = 600; const lx = x0 + B.straddle * k - 6, ly = 480, LR = 175, Z = 12;
  const v1 = count(t, b[0] - 0.4, Math.max(0.4, b[1] - b[0] + 0.4), B.straddle), v2 = count(t, b[2] - 0.4, Math.max(0.4, b[3] - b[2] + 0.4), B.move);
  const lens = rp(t, b[7] - 0.1, 0.7, EIO); const off = rp(t, b[4] - 0.15, 0.4); const edge = rp(t, b[5] - 0.2, 0.5); const vE = count(t, b[5] - 0.1, Math.max(0.3, b[6] - b[5] + 0.1), B.edge);
  const e1 = x0 + v1 * k, e2 = x0 + v2 * k; const z1 = lx + (x0 + B.straddle * k - lx) * Z, z2 = lx + (x0 + B.move * k - lx) * Z;
  const rule = (y: number, xe: number, c: string, o: number) => <g opacity={o}>
    <Glow d={`M${x0},${y} L${xe},${y}`} c={c} sw={3} />
    {Array.from({ length: Math.floor((xe - x0) / k) + 1 }, (_, i) => <line key={i} x1={x0 + i * k} x2={x0 + i * k} y1={y + 10} y2={y + (i % 5 ? 20 : 30)} stroke={W(0.35)} strokeWidth={1} />)}
    <circle cx={xe} cy={y} r={6} fill={c} /></g>;
  return <Svg>
    <defs><clipPath id="lens09"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    {[y1, y2].map((y, i) => <g key={i} opacity={rp(t, 0.1 + i * 0.25, 0.6)}>{dr(`M${x0},${y} L${x0 + 1300},${y}`, rp(t, 0.1 + i * 0.25, 1.0, EIO), W(0.25), 1.4, { strokeDasharray: "3 8" })}
      {Array.from({ length: 24 }, (_, j) => <line key={j} x1={x0 + j * k} x2={x0 + j * k} y1={y + 10} y2={y + (j % 5 ? 20 : 30)} stroke={W(0.25)} strokeWidth={1} />)}</g>)}
    {t > b[0] - 0.4 && rule(y1, e1, "#fff", 1)}
    {t > b[2] - 0.4 && rule(y2, e2, POS, 1)}
    <g opacity={rp(t, b[0] - 0.4, 0.3)}><Big x={x0} y={y1 - 40} s={pts2(v1)} size={88} a="start" c="#fff" /></g><Lb x={x0 + 430} y={y1 - 44} s="straddle cost" size={30} c={W(0.75)} a="start" o={rp(t, 0.3)} />
    <g opacity={rp(t, b[2] - 0.4, 0.3)}><Big x={x0} y={y2 - 40} s={pts2(v2)} size={88} a="start" c={POS} /></g><Lb x={x0 + 430} y={y2 - 44} s="S&P moved" size={30} c={W(0.75)} a="start" o={rp(t, 0.6)} />
    {lens > 0 && <g opacity={lens}>
      <circle cx={lx} cy={ly} r={LR * lens} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2.4} />
      <TickRing x={lx} y={ly} r={LR + 14} t={t} n={90} major={9} c={W(0.5)} spin={8} e={lens} />
      <g clipPath="url(#lens09)">
        <Glow d={`M${lx - 400},${y1} L${z1},${y1}`} c="#fff" sw={3} /><circle cx={z1} cy={y1} r={7} fill="#fff" />
        <Glow d={`M${lx - 400},${y2} L${z2},${y2}`} c={POS} sw={3} /><circle cx={z2} cy={y2} r={7} fill={POS} />
        <line x1={z1} x2={z1} y1={y1} y2={y2 + 30} stroke={W(0.4)} strokeDasharray="3 6" /><line x1={z2} x2={z2} y1={y1 - 30} y2={y2} stroke={W(0.4)} strokeDasharray="3 6" />
        {edge > 0 && <rect x={z2} y={y1 + 6} width={(z1 - z2) * edge} height={y2 - y1 - 12} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={1.6} />}
      </g>
      <g opacity={off}><path d={`M${z2},${ly - 4} L${z2},${ly + 8} M${z2},${ly + 2} L${z1},${ly + 2} M${z1},${ly - 4} L${z1},${ly + 8}`} fill="none" stroke={edge > 0.5 ? POS : "#fff"} strokeWidth={2.4} />
        <Lb x={(z1 + z2) / 2} y={ly - 22} s="≈ 1%" size={40} c="#fff" w={400} /></g>
    </g>}
    <g opacity={edge}><Big x={lx} y={ly + LR + 110} s={`${vE.toFixed(1)} pts / day`} size={64} c={POS} /><Lb x={lx} y={ly + LR + 160} s="seller's edge" size={30} c={W(0.8)} /></g>
  </Svg>;
};

// ═════════ zoom / mid / bid / ask / half / before · THE TOLL. A zoom (ticks fan apart, a lens ring opens) into the price ladder; mid 23.18 (white dashed);
//   the GOLD seller dot slides from mid down to the bid 22.66; on {ask} (cash) the TEAL buyer dot climbs to the ask 23.71 and the coral band sweeps open,
//   coins spilling out; "≈ 0.5" braces each side; a small toll gate closes "before the market moves" while the mint market dot still sits on mid.
//   b = [price, mid, seller, bid, 22, ask(cue), buyer, 23, half, gone, before, moves]
export const TOLL = { lo: 22.3, hi: 24.1, x: 960, y0: 840, y1: 150, w: 760 };
const TY = (v: number) => lerp(TOLL.y0, TOLL.y1, (v - TOLL.lo) / (TOLL.hi - TOLL.lo));
export const Ladder09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const L = TOLL.x - TOLL.w / 2, R = TOLL.x + TOLL.w / 2; const yb = TY(B.bid), ym = TY(B.mid), ya = TY(B.ask);
  const z = rp(t, 0.05, 1.6, EIO); const lad = rp(t, b[0] - 0.4, 0.8);
  const sDot = rp(t, b[2] - 0.2, 0.4); const sDn = rp(t, b[3] - 0.25, 0.8, EIO); const bDot = rp(t, b[5] - 0.1, 0.3); const bUp = rp(t, b[6] - 0.25, 0.8, EIO);
  const band = rp(t, b[5], 0.9, EIO); const half = rp(t, b[8] - 0.15, 0.6, EIO); const gone = rp(t, b[9] - 0.15, 0.6); const gate = rp(t, b[10] - 0.15, 0.7, EIO); const mk = rp(t, b[11] - 0.3, 0.5);
  const R0 = rng(23); const coins = Array.from({ length: 22 }, () => ({ a: R0() * Math.PI * 2, v: 0.6 + R0() * 0.8, d: R0() * 0.25 }));
  const brace = (x: number, yA: number, yB: number, dir: number, e: number) => { const m = (yA + yB) / 2; return dr(`M${x},${yA} Q${x + dir * 18},${yA} ${x + dir * 18},${yA + (m - yA) * 0.4} L${x + dir * 18},${m - 10} L${x + dir * 34},${m} L${x + dir * 18},${m + 10} L${x + dir * 18},${yB - (yB - m) * 0.4} Q${x + dir * 18},${yB} ${x},${yB}`, e, NEG, 2.2); };
  return <Svg>
    {/* zoom: coarse ticks fan apart around the mid and fade; a lens ring opens */}
    {z < 1 && <g opacity={1 - z}>{Array.from({ length: 41 }, (_, i) => { const yy = ym + (i - 20) * lerp(14, 160, z); return yy > 60 && yy < 960 ? <line key={i} x1={960 - (i % 5 ? 30 : 70)} x2={960 + (i % 5 ? 30 : 70)} y1={yy} y2={yy} stroke={W(0.5)} strokeWidth={i === 20 ? 2.4 : 1.2} /> : null; })}
      <circle cx={960} cy={ym} r={lerp(30, 900, z)} fill="none" stroke={C.peach} strokeOpacity={0.7 * (1 - z)} strokeWidth={2} />
      <circle cx={960} cy={ym} r={lerp(20, 640, z)} fill="none" stroke="#fff" strokeOpacity={0.4 * (1 - z)} strokeWidth={1.2} strokeDasharray="2 7" /></g>}
    <g opacity={lad}>
      {/* faint radial fans from each trader to its level (the geometry of the quote) */}
      <Toll t={t} bid={B.bid} mid={B.mid} ask={B.ask} lo={TOLL.lo} hi={TOLL.hi} x={TOLL.x} y0={TOLL.y0} y1={TOLL.y1} w={TOLL.w}
        eMid={rp(t, b[1] - 0.3, 0.6)} eBid={rp(t, b[3] - 0.2, 0.6)} eAsk={rp(t, b[5], 0.5)} band={band} />
      {gone > 0 && <g opacity={gone * (0.55 + 0.25 * Math.sin(t * 5))}>
        <rect x={L + 40} y={ym} width={(TOLL.w - 80) / 2} height={yb - ym} fill={NEG} fillOpacity={0.22} />
        <rect x={TOLL.x} y={ya} width={(TOLL.w - 80) / 2} height={ym - ya} fill={NEG} fillOpacity={0.22} /></g>}
    </g>
    {/* value labels on the spoken words */}
    <g opacity={rp(t, b[1] - 0.1, 0.35)}><Big x={R + 28} y={ym + 22} s={B.mid.toFixed(2)} size={64} c="#fff" a="start" /></g>
    <g opacity={rp(t, b[4] - 0.1, 0.35)}><Big x={L - 28} y={yb + 24} s={B.bid.toFixed(2)} size={70} c={NEG} a="end" /></g>
    <g opacity={rp(t, b[7] - 0.1, 0.35)}><Big x={R + 28} y={ya + 24} s={B.ask.toFixed(2)} size={70} c={NEG} a="start" /></g>
    {/* traders */}
    {sDot > 0 && <g opacity={sDot}><circle cx={L + 60} cy={lerp(ym, yb, sDn)} r={11} fill={GOLD} /><Lb x={L + 60} y={lerp(ym, yb, sDn) - 22} s="seller" size={28} c={GOLD} /></g>}
    {bDot > 0 && <g opacity={bDot}><circle cx={R - 60} cy={lerp(ym, ya, bUp)} r={11} fill={TEAL} /><Lb x={R - 60} y={lerp(ym, ya, bUp) + 44} s="buyer" size={28} c={TEAL} /></g>}
    {/* cash hit on {ask}: coins spill from the band */}
    {t > b[5] && coins.map((q, i) => { const u = c01((t - b[5] - q.d) / 1.4); if (u <= 0 || u >= 1) return null; const r = 40 + u * 360 * q.v;
      return <circle key={i} cx={TOLL.x + Math.cos(q.a) * r * 1.3} cy={(ya + yb) / 2 + Math.sin(q.a) * r * 0.7 + u * u * 120} r={6} fill="none" stroke={GOLD} strokeWidth={2} opacity={1 - u} />; })}
    {shock(t, b[5], TOLL.x, (ya + yb) / 2, 40, NEG, 380)}
    {/* half a point each side */}
    {half > 0 && <g>{brace(1600, ya, ym, 1, half)}{brace(320, ym, yb, -1, half)}
      <Lb x={1650} y={(ya + ym) / 2 + 12} s={`≈ ${B.half}`} size={40} c={NEG} a="start" o={half} />
      <Lb x={270} y={(ym + yb) / 2 + 12} s={`≈ ${B.half}`} size={40} c={NEG} a="end" o={half} /></g>}
    {/* before the market even moves */}
    <g opacity={mk}><circle cx={TOLL.x} cy={ym} r={10} fill={POS} />{pulseRings(t, b[11] - 0.3, TOLL.x, ym, 12, POS, 70)}</g>
    <TollGate x={1650} y={700} s={0.85} t={t} e={gate} lift={1 - gate} />
    <Pill x={960} y={92} s="before the market moves" size={30} o={gate} />
  </Svg>;
};

// ═════════ who · the band (the toll) flows in three coin streams into three equal rings: market makers · exchange · broker (labels on the spoken words; no split shown).
//   b = [makers, exchange, broker]
export const Who09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sx = 470, sy = 470; const tgt = [[1330, 230], [1330, 470], [1330, 710]] as const; const labs = ["market makers", "exchange", "broker"];
  return <Svg>
    <rect x={sx - 170} y={sy - 70} width={340} height={140} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} opacity={rp(t, 0, 0.4)} />
    <line x1={sx - 210} x2={sx + 210} y1={sy - 70} y2={sy - 70} stroke={NEG} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <line x1={sx - 210} x2={sx + 210} y1={sy + 70} y2={sy + 70} stroke={NEG} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <line x1={sx - 210} x2={sx + 210} y1={sy} y2={sy} stroke="#fff" strokeWidth={1.6} strokeDasharray="8 8" opacity={rp(t, 0, 0.4)} />
    <Lb x={sx} y={sy + 130} s="the toll" size={32} c={NEG} o={rp(t, 0.2)} />
    {tgt.map(([x, y], i) => { const e = rp(t, b[i] - 0.35, 0.6, EIO); const P0 = [sx + 180, sx + 480, x - 380, x - 80], Q0 = [sy, sy, y, y];
      return <g key={i} opacity={c01(e * 2)}>
        {dr(`M${P0[0]},${Q0[0]} C${P0[1]},${Q0[1]} ${P0[2]},${Q0[2]} ${P0[3]},${Q0[3]}`, e, NEG, 1.4, { strokeDasharray: "3 7", strokeOpacity: 0.6 })}
        {e >= 1 && Array.from({ length: 6 }, (_, k) => { const u = ((t - b[i]) * 0.5 + k / 6) % 1; return <circle key={k} cx={bz(P0, u)} cy={bz(Q0, u)} r={5} fill="none" stroke={GOLD} strokeWidth={1.8} opacity={0.9 * Math.sin(Math.PI * u)} />; })}
        <circle cx={x} cy={y} r={58} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.2} />
        <TickRing x={x} y={y} r={70} t={t} n={36} major={9} c={W(0.5)} spin={i % 2 ? -8 : 8} e={e} />
        <circle cx={x} cy={y} r={9} fill={GOLD} opacity={0.8} />
        <Lb x={x + 100} y={y + 12} s={labs[i]} size={36} c="#fff" a="start" />
      </g>; })}
  </Svg>;
};

// ═════════ mm · quoting both sides is a whole industry: a lattice of two-sided quotes (bid | ask tick pairs) fills in and breathes; then the general label
//   "market makers" and two small logos (Optiver, Jane Street) as examples. No flow, no $ in this frame.  b = [industry, firms, optiver, jane]
export const MM09: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cols = 13, rows = 5; const R0 = rng(41); const ph = Array.from({ length: cols * rows }, () => R0() * 6.28);
  const dim = 1 - 0.45 * rp(t, b[1] - 0.2, 0.6);
  return <><Svg>
    <g opacity={dim}>{Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const x = 960 + (c - (cols - 1) / 2) * 120 + (r % 2 ? 30 : -30), y = 200 + r * 92;
      const d = Math.hypot(c - (cols - 1) / 2, (r - 2) * 1.6); const e = rp(t, (d / 7) * Math.max(0.6, b[0] - 0.2), 0.4); const g = 10 + 6 * Math.sin(t * 2.2 + ph[i]);
      return <g key={i} opacity={e}>
        <line x1={x - g - 28} x2={x - g} y1={y} y2={y} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={x + g} x2={x + g + 28} y1={y} y2={y} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={x} cy={y} r={2.6} fill="#fff" opacity={0.7} /></g>; })}</g>
    <Pill x={960} y={690} s="market makers" size={36} o={rp(t, b[1] - 0.1)} />
    <Lb x={960} y={130} s="bid | ask" size={30} c={W(0.75)} o={rp(t, 0.3) * dim} />
  </Svg>
    <LogoAt slug="optiver" t={t} at={b[2] - 0.2} x={770} y={810} h={56} />
    <LogoAt slug="jane-street" t={t} at={b[3] - 0.2} x={1150} y={810} h={60} /></>;
};

// ═════════ cruel / midp / real · the stop-loss, 11 years as 11 slots on two rings: at the mid price 8 mint then 3 coral (counts, no years) "8 of 11";
//   at real prices all 11 coral "11 of 11".  b = [cruelest, middle, eight, eleven, real, every, one]
export const Stop09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = SRC.odte.stop.years, G = SRC.odte.stop.midGreenYears; const move = rp(t, b[1] - 0.3, 0.8, EIO); const ax = lerp(960, 600, move); const ay = 450, r = 190;
  const slot = (cx: number, i: number, col: string | null, e: number) => { const a = -Math.PI / 2 + (i / N) * Math.PI * 2; const x = cx + Math.cos(a) * r, y = ay + Math.sin(a) * r;
    return <g key={`${cx}-${i}`}><circle cx={x} cy={y} r={17} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="3 4" />
      {col && e > 0 && <><circle cx={x} cy={y} r={13 * e} fill={col} /><circle cx={x} cy={y} r={24} fill="none" stroke={col} strokeOpacity={0.35 * e} strokeWidth={6} /></>}</g>; };
  const g8 = (i: number) => rp(t, lerp(b[1] + 0.4, b[2], i / (G - 1)) - 0.1, 0.3, EZ); const c3 = (i: number) => rp(t, b[2] + 0.3 + i * 0.18, 0.3, EZ);
  const real = rp(t, b[4] - 0.2, 0.7, EIO); const rc = (i: number) => rp(t, lerp(b[4] + 0.4, b[5], i / (N - 1)), 0.3, EZ);
  return <Svg>
    <Pill x={960} y={120} s="stop loss · 2× credit" size={32} o={rp(t, 0.1)} />
    <g opacity={rp(t, 0, 0.6)}>
      <TickRing x={ax} y={ay} r={r + 40} t={t} n={N * 4} major={4} c={W(0.35)} spin={2} e={rp(t, b[0] - 0.3, 1.0, EIO)} />
      {Array.from({ length: N }, (_, i) => slot(ax, i, i < G ? POS : NEG, i < G ? g8(i) : c3(i - G)))}
      <Lb x={ax} y={ay + 14} s="11 years" size={34} c={W(0.75)} o={1 - rp(t, b[2] - 0.2, 0.3)} />
      <g opacity={rp(t, b[2] - 0.2, 0.35)}><Big x={ax} y={ay + 30} s={`${G} of ${N}`} size={88} c={POS} /></g>
      <Pill x={ax} y={ay + r + 100} s="at mid price" size={32} o={move} />
    </g>
    <g opacity={real}>
      <TickRing x={1320} y={ay} r={r + 40} t={t} n={N * 4} major={4} c={NEG} o={0.6} spin={-2} e={real} />
      {Array.from({ length: N }, (_, i) => slot(1320, i, NEG, rc(i)))}
      <g opacity={rp(t, b[6] - 0.3, 0.35)}><Big x={1320} y={ay + 30} s={`${N} of ${N}`} size={88} c={NEG} /></g>
      <Pill x={1320} y={ay + r + 100} s="at real prices" bg={NEG} size={32} />
    </g>
  </Svg>;
};

// ═════════ answer / where / paid / booth · THE ANSWER (one spec): the big "?" with rings contracting (riser) → "!" (bang, mint shock + rays) →
//   it shrinks into the centre of TwoSides; "−$212,554" pill; dots drain ("didn't vanish") → the "!" becomes the TollGate ("paid"), the pill slides
//   under the lifting arm ("toll booth").  b = [bang, where, two, vanish, paid, booth, toll]
export const Answer09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const bg = rp(t, b[0], 0.6, EZ); const sh = rp(t, b[1] - 0.2, 0.9, EIO); const gate = rp(t, b[4] - 0.25, 0.7, EIO); const go = rp(t, b[5] - 0.1, Math.max(1, b[6] - b[5] + 0.4), EIO);
  const qx = 960, qy = lerp(440, 470, sh), qs = lerp(380, 150, sh); const lift = rp(t, b[5] - 0.2, 0.6, EIO) * (1 - rp(t, b[6] + 0.3, 0.6, EIO));
  const pill = rp(t, b[2] - 0.15, 0.4); const px = lerp(lerp(960, 780, gate), 1150, go), py = lerp(210, 440, gate);
  return <Svg>
    {/* riser: rings contract into the "?" faster and faster until the bang */}
    {bg < 1 && Array.from({ length: 6 }, (_, k) => { const ph = ((t * (0.7 + t * 0.5) + k / 6) % 1); const rr = lerp(820, 200, ph); return <circle key={k} cx={qx} cy={440} r={rr} fill="none" stroke={C.peach} strokeOpacity={0.35 * ph * (1 - bg)} strokeWidth={1.4} />; })}
    {/* bang: mint ticks ring + rays + shock */}
    <g opacity={c01(bg * 2) * (1 - sh)}>
      <TickRing x={qx} y={440} r={300} t={t} n={144} major={12} c={POS} spin={5} e={bg} />
      {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; const r0 = 330, r1 = 330 + 140 * bg; return <line key={i} x1={qx + Math.cos(a) * r0} y1={440 + Math.sin(a) * r0} x2={qx + Math.cos(a) * r1} y2={440 + Math.sin(a) * r1} stroke={POS} strokeOpacity={0.5 * (1 - rp(t, b[0] + 0.4, 0.8))} strokeWidth={i % 3 ? 1.2 : 2.4} />; })}
    </g>
    {shock(t, b[0], qx, 440, 200, POS, 520)}
    {/* TwoSides comes back around it */}
    <g opacity={sh}><TwoSides t={t} eL={sh} eR={sh} drain={rp(t, b[3] - 0.4, 0.6)} labels={true} /></g>
    <g opacity={1 - gate}><QMark t={t} at={-0.7} bang={b[0]} x={qx} y={qy} size={qs} fs={false} /></g>
    {gate > 0 && <g>{shock(t, b[4], 960, 420, 40, NEG, 200)}<TollGate x={960} y={401} s={1.15} t={t} e={gate} lift={lift} /></g>}
    <Lb x={960} y={600} s="the toll" size={40} c={NEG} o={rp(t, b[6] - 0.2)} />
    <g opacity={pill}><Pill x={px} y={py} s={money(B.together)} bg={go > 0.5 ? NEG : "#fff"} size={30} /></g>
    <Lb x={960} y={150} s="paid" size={44} c={NEG} o={rp(t, b[4] - 0.1) * (1 - go)} />
  </Svg>;
};

// ═════════ guessb · the market's guess was closer than the toll: the ladder with its values; the actual move 22.97 (mint) lands inside the band;
//   a short mint brace (mid → move) vs the long coral brace (mid → bid).  b = [guess, closer, toll]
export const Guess09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const L = TOLL.x - TOLL.w / 2; const ym = TY(B.mid), yb = TY(B.bid), yx = TY(B.move); const cl = rp(t, b[1] - 0.2, 0.6, EIO); const tl = rp(t, b[2] - 0.2, 0.5);
  return <Svg>
    <Toll t={t} bid={B.bid} mid={B.mid} ask={B.ask} lo={TOLL.lo} hi={TOLL.hi} x={TOLL.x} y0={TOLL.y0} y1={TOLL.y1} w={TOLL.w} vals={[B.bid.toFixed(2), B.mid.toFixed(2), B.ask.toFixed(2)]}
      extra={{ v: B.move, s: `${B.move.toFixed(2)} moved`, e: cl }} />
    <Lb x={L - 24} y={ym + 50} s="= the guess" size={28} c={W(0.85)} a="end" o={rp(t, b[0] - 0.2)} />
    {cl > 0 && <g>{dr(`M1480,${ym} L1500,${ym} L1500,${yx} L1480,${yx}`, cl, POS, 2.6)}{dr(`M1560,${ym} L1580,${ym} L1580,${yb} L1560,${yb}`, cl, NEG, 2.6)}</g>}
    <Lb x={1604} y={(ym + yb) / 2 + 10} s="toll" size={32} c={NEG} a="start" o={cl} />
    {tl > 0 && <rect x={L + 40} y={TY(B.ask)} width={TOLL.w - 80} height={yb - TY(B.ask)} fill="none" stroke={NEG} strokeWidth={3} strokeOpacity={tl * (0.5 + 0.4 * Math.sin(t * 6))} />}
    <Pill x={960} y={92} s="closer than the toll" bg={POS} size={30} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ reshape / risk · options don't make money by themselves: the stock line (your risk) — a dashed "free money" line above it is struck —
//   then ONE payoff curve morphs stock → covered call → protective put → straddle (risk reshaped, nothing created; ghost of the stock line stays).
//   b = [money, themselves, reshape, risk, already]
const KS: PayoffKind[] = ["stock", "coveredCall", "protPut", "longStraddle"]; const KN = ["", "covered call", "protective put", "straddle"];
export const Reshape09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 960, y0 = 500, w = 1100, k = 300; const st = [0, b[2] - 0.1, b[3] - 0.1, b[4] - 0.1];
  let i = 0; for (let j = 1; j < 4; j++) if (t >= st[j]) i = j; const u = i === 0 ? 1 : rp(t, st[i], 0.55, EIO); const fa = PAYOFF[KS[Math.max(0, i - 1)]], fb = PAYOFF[KS[i]];
  const curve = path(Array.from({ length: 161 }, (_, n) => { const S = -1 + n / 80; return [x0 + S * (w / 2), y0 - lerp(fa(S), fb(S), u) * k] as P; }));
  const stock = path(Array.from({ length: 3 }, (_, n) => { const S = -1 + n; return [x0 + S * (w / 2), y0 - S * k] as P; }));
  const free = rp(t, b[0] - 0.2, 0.5); const morph = i > 0;
  return <Svg>
    <defs><clipPath id="rs9u"><rect x={0} y={0} width={1920} height={y0} /></clipPath><clipPath id="rs9d"><rect x={0} y={y0} width={1920} height={600} /></clipPath></defs>
    <line x1={x0 - w / 2 - 30} x2={x0 + w / 2 + 30} y1={y0} y2={y0} stroke={W(0.45)} strokeWidth={1.4} />
    {Array.from({ length: 21 }, (_, n) => <line key={n} x1={x0 - w / 2 + (n * w) / 20} x2={x0 - w / 2 + (n * w) / 20} y1={y0 - 5} y2={y0 + 5} stroke={W(0.35)} />)}
    {morph && <path d={stock} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="8 8" />}
    {!morph ? <Glow d={stock} c="#fff" sw={2.8} e={rp(t, 0, 0.9, EIO)} /> : <>
      <g clipPath="url(#rs9u)"><Glow d={curve} c={POS} sw={3} /></g><g clipPath="url(#rs9d)"><Glow d={curve} c={NEG} sw={3} /></g></>}
    {!morph && free > 0 && <g opacity={free * (1 - rp(t, b[2] - 0.4, 0.4))}>
      {dr(`M${x0 - w / 2},${y0 + k - 150} L${x0 + w / 2},${y0 - k - 150}`, free, POS, 2.2, { strokeDasharray: "10 9" })}
      <XStrike t={t} at={b[1] - 0.1} x={x0 + 300} y={y0 - (300 / (w / 2)) * k - 150} s={50} sw={5} /></g>}
    <Pill x={x0 - 330} y={250} s="your risk" size={30} o={rp(t, 0.3) * (morph ? 0.85 : 1)} />
    {KN.map((s, j) => j > 0 && <Pill key={j} x={x0 + 360} y={210} s={s} bg={j === 3 ? TEAL : GOLD} size={32} o={i === j ? rp(t, st[j], 0.3) : 0} />)}
    <Pill x={960} y={830} s="risk reshaped" bg={C.peach} size={32} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ stamp / rule1 · ONE RULE: a seal (toll gate on top) slams on {stamp}: "before the toll" then "≠ works".  b = [rule, before, doesnt]
export const Seal09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 960, y = 470; const hit = c01(t / 0.16); const sc = lerp(1.35, 1, hit * hit); const shk = t < 0.35 ? Math.sin(t * 60) * 7 * (1 - t / 0.35) : 0;
  return <Svg>
    {shock(t, 0, x, y, 270, C.peach, 260)}
    <g transform={`translate(${x + shk},${y}) scale(${sc}) translate(${-x},${-y})`}>
      <TickRing x={x} y={y} r={282} t={t} n={96} major={8} c={C.peach} spin={1.5} />
      <circle cx={x} cy={y} r={260} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
      <circle cx={x} cy={y} r={240} fill="none" stroke={C.peach} strokeWidth={1.2} strokeDasharray="2 6" />
      <TollGate x={x} y={y - 120} s={0.6} t={t} lift={1 - rp(t, 0.9, 0.9, EIO)} />
      <Lb x={x} y={y + 50} s="before the toll" size={56} c="#fff" w={400} o={rp(t, b[1] - 0.15, 0.35)} />
      <g opacity={rp(t, b[2] - 0.15, 0.35)}><path d={`M${x - 132},${y + 98} L${x - 82},${y + 98} M${x - 132},${y + 116} L${x - 82},${y + 116} M${x - 96},${y + 82} L${x - 118},${y + 132}`} fill="none" stroke={NEG} strokeWidth={4.5} strokeLinecap="round" /><Lb x={x + 30} y={y + 130} s="works" size={64} c={NEG} w={400} /></g>
    </g>
    <Pill x={x} y={120} s="1 rule" bg={C.peach} size={32} o={rp(t, b[0] - 0.2)} />
  </Svg>;
};

// ═════════ stamp2 / pay2 · options sold as income: the GOLD seller dot gets small mint coins (income) from a dashed "?" ring (the other side) →
//   "who's on the other side?" → the flow reverses: coral, out of the GOLD dot — "the one paying".  b = [income, ask, whos, hes, paying]
export const Other09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const gx = 560, ox = 1360, y = 460; const rev = rp(t, b[3] - 0.2, 0.6, EIO); const ring = rp(t, b[1] - 0.2, 0.6, EIO);
  const flow = (dir: number, col: string, o: number) => o > 0 && Array.from({ length: 10 }, (_, k) => { const u = ((t * 0.55 + k / 10) % 1); const x = dir > 0 ? lerp(gx + 40, ox - 130, u) : lerp(ox - 130, gx + 40, u);
    return <circle key={`${dir}${k}`} cx={x} cy={y - 50 * Math.sin(Math.PI * u)} r={6} fill="none" stroke={col} strokeWidth={2} opacity={o * Math.sin(Math.PI * u)} />; });
  return <Svg>
    <circle cx={gx} cy={y} r={16} fill={GOLD} opacity={rp(t, 0, 0.4)} /><TickRing x={gx} y={y} r={60} t={t} n={36} major={9} c={GOLD} o={0.7} spin={8} e={rp(t, 0, 0.7)} />
    <Pill x={gx} y={y - 130} s="options as income" bg={GOLD} size={32} o={rp(t, b[0] - 0.3)} />
    {dr(`M${gx + 80},${y} L${ox - 130},${y}`, rp(t, 0.2, 0.8, EIO), W(0.3), 1.4, { strokeDasharray: "2 8" })}
    {flow(-1, POS, rp(t, b[0] - 0.2, 0.4) * (1 - rev))}
    {flow(1, NEG, rev)}
    {rev > 0.98 && head(ox - 130, y, 0, 18, NEG, 2.6)}
    <g opacity={ring}><circle cx={ox} cy={y} r={110} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="4 8" /><TickRing x={ox} y={y} r={130} t={t} n={60} major={6} c={W(0.35)} spin={-4} e={ring} /></g>
    {t > b[1] - 0.2 && <QMark t={t} at={b[1] - 0.2} x={ox} y={y} size={150} fs={false} />}
    <Pill x={ox} y={y + 190} s="the other side?" size={32} o={rp(t, b[2] - 0.2)} />
    <Pill x={gx} y={y + 190} s="the one paying" bg={NEG} size={32} o={rp(t, b[4] - 0.2)} />
  </Svg>;
};

// ═════════ prom / next · the four promises with checks on the spoken words; facts under each from SRC; on "next" the plug promise pulses.
//   win = [p1..p4] local; chk = check times; nx = "next"
export const Prom09: React.FC<{ t: number; win: [number, number, number, number]; chk: [number, number, number, number]; nx: number }> = ({ t, win, chk, nx }) => {
  const xs = [330, 750, 1170, 1590], y = 770; const cur = win.filter((w) => t >= w).length - 1;
  return <><Promises4 t={t} on={[0.1, 0.25, 0.4, 0.55]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < nx ? 3 : undefined} />
    <Svg>
      <g opacity={rp(t, chk[0] - 0.3, 0.3)}><Lb x={xs[0]} y={y} s={`${SRC.cc.d30}% vs ${SRC.spx.since1989}%`} size={34} c={POS} w={400} /></g>
      <g opacity={rp(t, chk[1] - 0.3, 0.3)}><Lb x={xs[1]} y={y} s={money(SRC.odte.putSpread.total)} size={38} c={NEG} w={400} /></g>
      <g opacity={rp(t, chk[2] - 0.3, 0.3)}><Lb x={xs[2]} y={y} s="the toll" size={38} c={NEG} w={400} /></g>
      <Pill x={xs[3]} y={y} s="next" bg={C.peach} size={32} o={rp(t, nx - 0.1)} />
    </Svg>
    {t > nx - 0.1 && <PromiseHit t={t} i={3} at={nx - 0.1} />}
  </>;
};
void pct;
