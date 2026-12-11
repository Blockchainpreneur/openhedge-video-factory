// TN1B v2 · 05_risk (28.9 s) — the 2 % limit. Scenes take ACT-local time T and word times b (resolved in acts/A05).
// but: the nine stubs shrink under a cap · two: account circle (100 ticks) + 2 % slice + "2%" hold · hurt: tiny hits barely dent it (gauge)
// alive: the account dot still on the track when the big move shows up · human: heartbeat line goes erratic
// fifth: five coral stubs + tally · scream: warning rings + stop octagon (no text) · quit: dots peel off the track · next: slot 6 rises tall mint.
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, C } from "../../bots/motifs";
import { Rays } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { Amb, Hits, slamS, pk } from "../../tn1/figs/01";
import type { Hit } from "../../tn1/figs/01";
import { Portrait } from "../story";
import { B, circ, arc, wedge, OPill, Pop, Check, BigAt, Arrow, slotX } from "./04";

const D2R = Math.PI / 180;
const BY = 560;

// ───────────────────────── but · the losses must stay small ─────────────────────────
export const Small05: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const sm = rp(T, b.small, 0.6, EZ); const cap = rp(T, b.small - 0.1, 0.45, EZ);
  return <Svg>
    <Amb t={T} o={0.7} />
    {dr(`M240,${BY} L1680,${BY}`, rp(T, 0, 0.6, EZ), W(0.4), 1.6)}
    {Array.from({ length: 9 }, (_, k) => { const e = rp(T, 0.05 + k * 0.05, 0.4, EZ); const h = lerp(120, 30, sm) * e * (1 + 0.12 * pk(T, b.losses + k * 0.04, 0.4)); const x = slotX(k);
      return <g key={k}><rect x={x - 30} y={BY} width={60} height={h} rx={4} fill={NEG} opacity={lerp(0.55, 0.92, sm)} />
        {[10, 5].map((g, j) => <rect key={j} x={x - 30 - g} y={BY - g} width={60 + 2 * g} height={h + 2 * g} rx={4 + g} fill="none" stroke={NEG} strokeOpacity={0.06 + 0.06 * j} strokeWidth={2} />)}
        {cap > 0 && <path d={`M${x - 18},${BY + 74} L${x},${BY + 54} L${x + 18},${BY + 74}`} fill="none" stroke={C.peach} strokeWidth={2.4} opacity={cap * (0.6 + 0.4 * Math.sin(T * 6 + k))} />}
      </g>; })}
    {/* the cap (limit) line slams down onto them */}
    {cap > 0 && <g opacity={cap}><Glow d={`M300,${BY + 40} L1620,${BY + 40}`} c={C.peach} sw={2.6} e={cap} />
      {[300, 1620].map((x) => <line key={x} x1={x} x2={x} y1={BY + 20} y2={BY + 60} stroke={C.peach} strokeWidth={3} />)}</g>}
    <TickRing x={960} y={BY} r={380} t={T} n={120} major={12} c={W(0.3)} o={0.5} spin={6} e={rp(T, 0.2, 1.2, EZ)} />
    <Hits t={T} list={[[b.losses, 960, BY + 60, NEG, 260], [b.small, 960, BY + 40, C.peach, 360]]} />
  </Svg>;
};

// ───────────────────────── two / hurt · the account circle, the 2 % slice, tiny hits ─────────────────────────
const CX = 720, CY = 470, R0 = 230; const A0 = -90 * D2R, A2 = (-90 + 7.2) * D2R;
const HITS = [0, 0.22, 0.45, 0.66, 0.92, 1.12, 1.33, 1.55, 1.75, 1.93]; // offsets from "wrong"
const HA = (() => { const r = rng(55); return HITS.map(() => (20 + r() * 300) * D2R); })();
export const Account05: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const e = rp(T, b.two, 0.8, EZ); const hard = rp(T, b.hard, 0.5, EZ); const gh = rp(T, b.never, 0.5, EZ); const strike = rp(T, b.more, 0.35, EZ);
  const sl = rp(T, b.twoW, 0.45, EZ); const ghostA = lerp(40, 7.2, rp(T, b.twoW - 0.3, 0.5, EIO));
  const hurt = rp(T, b.hurt, 0.7, EIO); const nH = HITS.filter((o) => T >= b.wrong + o).length; const R = R0 - 1.3 * nH;
  const mid = (-90 + 3.6) * D2R; const pop = 26 * sl + 8 * pk(T, b.trade, 0.5);
  const nx = lerp(1360, 1470, hurt), ny = lerp(540, 270, hurt), ns = lerp(1, 0.5, hurt);
  const shk = HITS.reduce((s, o) => s + shake(T, b.wrong + o, 5), 0);
  const GX = 1420, GY = 760, GR = 150; const gE = rp(T, b.hurt + 0.3, 0.6, EZ); const needle = (180 + 1.8 * nH) * D2R;
  return <Svg>
    <Amb t={T} o={0.7} />
    <g transform={`translate(${shk},0)`}>
      {[22, 11].map((g, i) => <circle key={i} cx={CX} cy={CY} r={R + g} fill="none" stroke="#fff" strokeOpacity={(0.05 + i * 0.05) * e} strokeWidth={2} />)}
      {dr(circ(CX, CY, R), e, "#fff", 2.6)}
      <circle cx={CX} cy={CY} r={R} fill="rgba(166,235,197,0.035)" opacity={e} />
      <TickRing x={CX} y={CY} r={R + 24} t={T} n={100} major={10} c={W(0.5)} o={0.8} spin={0} e={e} />
      {/* hard limit: the fence at 2 % */}
      {hard > 0 && [A0, A2].map((a, i) => <g key={i} opacity={hard}>{dr(`M${CX},${CY} L${CX + (R + 80) * Math.cos(a)},${CY + (R + 80) * Math.sin(a)}`, hard, C.peach, 3)}
        <circle cx={CX + (R + 80) * Math.cos(a)} cy={CY + (R + 80) * Math.sin(a)} r={7} fill={C.peach} /></g>)}
      {/* never more than: a ghost bigger slice gets struck and shrinks to 2 % */}
      {gh > 0 && sl < 1 && <g opacity={gh * (1 - sl)}><path d={wedge(CX, CY, R, A0, (-90 + ghostA) * D2R)} fill="rgba(255,155,143,0.08)" stroke={W(0.6)} strokeWidth={2} strokeDasharray="7 6" />
        {strike > 0 && <g>{dr(`M${CX + 30},${CY - R + 20} L${CX + 150},${CY - 90}`, strike, NEG, 4)}{dr(`M${CX + 150},${CY - R + 20} L${CX + 30},${CY - 90}`, strike, NEG, 4)}</g>}</g>}
      {sl > 0 && <g transform={`translate(${pop * Math.cos(mid)},${pop * Math.sin(mid)})`} opacity={sl}>
        <path d={wedge(CX, CY, R + 4, A0, A2)} fill={C.peach} />
        {[14, 7].map((g, i) => <path key={i} d={wedge(CX, CY, R + 4 + g, A0 - 0.01, A2 + 0.01)} fill="none" stroke={C.peach} strokeOpacity={0.1 + i * 0.1} strokeWidth={2} />)}
      </g>}
      {/* hits: tiny projectiles, tiny notches */}
      {HITS.map((o, k) => { const at = b.wrong + o; const a = HA[k]; const f = rp(T, at - 0.22, 0.22, EIO); if (T < at - 0.22) return null;
        const r0 = R0 + 320, rr = lerp(r0, R, f); return <g key={k}>
          {T < at && <circle cx={CX + rr * Math.cos(a)} cy={CY + rr * Math.sin(a)} r={6} fill={NEG} />}
          {T >= at && <line x1={CX + (R - 10) * Math.cos(a)} y1={CY + (R - 10) * Math.sin(a)} x2={CX + (R + 12) * Math.cos(a)} y2={CY + (R + 12) * Math.sin(a)} stroke={NEG} strokeWidth={4} strokeLinecap="round" />}
        </g>; })}
    </g>
    {/* Dennis (round, small) */}
    <Portrait who="dennisFace" t={T} at={b.dennis} x={230} y={230} w={170} h={210} tint={C.peach} />
    {/* leader wedge → "2%" */}
    {sl > 0 && dr(`M${CX + (R + 40) * Math.cos(mid)},${CY + (R + 40) * Math.sin(mid)} L${nx - 170 * ns},${ny - 80 * ns}`, rp(T, b.twoW, 0.5, EZ) * (1 - hurt), W(0.5), 1.6)}
    <g transform={`translate(${nx},${ny}) scale(${ns})`}><BigAt T={T} at={b.twoW} x={0} y={0} s="2%" size={240} c="#fff" />
      {sl > 0 && <circle cx={0} cy={-80} r={190 + 6 * Math.sin(T * 3)} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeWidth={2} opacity={sl} />}</g>
    <Pop T={T} at={b.account} x={CX} y={CY + R0 + 90} o={1 - rp(T, b.alive - 0.6, 0.4)}><Pill x={0} y={0} s="account" size={32} /></Pop>
    <Pop T={T} at={b.trade} x={1360} y={705} o={1 - hurt}><OPill x={0} y={0} s="one trade" c={C.peach} size={30} /></Pop>
    {/* barely-hurts gauge */}
    {gE > 0 && <g opacity={gE}>
      {dr(arc(GX, GY, GR, Math.PI, 2 * Math.PI), gE, W(0.5), 2)}
      {dr(arc(GX, GY, GR, Math.PI, Math.PI * 1.12), gE, POS, 8, { strokeLinecap: "butt" })}
      {dr(arc(GX, GY, GR, Math.PI * 1.7, 2 * Math.PI), gE, NEG, 8, { strokeLinecap: "butt", strokeOpacity: 0.45 })}
      {Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return <line key={i} x1={GX + (GR - 14) * Math.cos(a)} y1={GY + (GR - 14) * Math.sin(a)} x2={GX + GR * Math.cos(a)} y2={GY + GR * Math.sin(a)} stroke={W(0.6)} strokeWidth={1.6} />; })}
      <line x1={GX} y1={GY} x2={GX + (GR - 26) * Math.cos(needle)} y2={GY + (GR - 26) * Math.sin(needle)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <circle cx={GX} cy={GY} r={9} fill="#fff" />
      <Check T={T} at={b.barely} x={GX + GR + 50} y={GY - 40} r={26} />
    </g>}
    <Hits t={T} list={[[b.twoW, CX + R * Math.cos(mid), CY + R * Math.sin(mid), C.peach, 220], [b.hard, CX, CY - R, C.peach, 180], ...HITS.map((o, k) => [b.wrong + o, CX + R * Math.cos(HA[k]), CY + R * Math.sin(HA[k]), NEG, 60] as Hit)]} />
  </Svg>;
};

// ───────────────────────── alive · still on the track when the big move shows up ─────────────────────────
export const Track05: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const TY = 600; const mv = rp(T, b.alive, 2.1, EIO); const up = rp(T, b.up, 0.8, EZ);
  const ramp: [number, number][] = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [1180 + 540 * u, TY - 380 * Math.pow(u, 1.8) - 10 * Math.sin(u * 18) * u]; });
  const rampD = ramp.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const rp2 = ramp[Math.min(40, Math.floor(up * 40))]; const dx = up > 0 ? rp2[0] : lerp(380, 1180, mv), dy = up > 0 ? rp2[1] : TY;
  const big = rp(T, b.big, 0.8, EZ);
  return <Svg>
    <Amb t={T} o={0.7} />
    {dr(`M180,${TY} L1180,${TY}`, rp(T, b.alive, 0.6, EZ), W(0.5), 2)}
    <line x1={1180} x2={1740} y1={TY} y2={TY} stroke={W(0.3)} strokeWidth={2} strokeDasharray="6 8" opacity={rp(T, b.alive + 0.3, 0.4)} />
    {/* small past losses: tiny coral notches on the path behind */}
    {Array.from({ length: 6 }, (_, k) => { const x = 220 + k * 30 + (k > 2 ? 80 : 0); return <rect key={k} x={x} y={TY + 4} width={12} height={18} rx={2} fill={NEG} opacity={0.75 * rp(T, b.alive + 0.1 * k, 0.3)} />; })}
    {big > 0 && <g><Glow d={rampD} c={POS} sw={3} e={big} />
      {[0, 1, 2].map((k) => { const ph = ((T - b.big) * 0.8 + k / 3) % 1; return <circle key={k} cx={1720} cy={TY - 380} r={40 + ph * 130} fill="none" stroke={POS} strokeOpacity={0.35 * (1 - ph) * big} strokeWidth={2} />; })}</g>}
    {/* the account dot (with its 2 % slice) */}
    <g transform={`translate(${dx},${dy - 34})`} opacity={rp(T, b.alive, 0.4)}>
      <circle r={30} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
      <path d={wedge(0, 0, 30, A0, A2 + 0.08)} fill={C.peach} />
      <TickRing x={0} y={0} r={44} t={T} n={36} major={6} c={POS} o={0.7} spin={30} />
      {[0, 1].map((k) => { const ph = ((T - b.alive) * 1.2 + k / 2) % 1; return <circle key={k} r={44 + ph * 50} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.5} />; })}
    </g>
    <g transform={`translate(${up > 0 ? 1180 : dx},${TY - 150})`}><Pop T={T} at={b.game} x={0} y={0} o={1 - rp(T, b.up - 0.1, 0.3)}><OPill x={0} y={0} s="still in the game" c={POS} size={30} /></Pop></g>
    <Hits t={T} list={[[b.up, rp2[0], rp2[1] - 34, POS, 240], [b.big, 1720, TY - 380, POS, 200]]} rays />
  </Svg>;
};

// ───────────────────────── human · the heartbeat goes erratic ─────────────────────────
const beat = (u: number) => -0.12 * Math.exp(-Math.pow((u - 0.42) / 0.025, 2)) + Math.exp(-Math.pow((u - 0.5) / 0.014, 2)) - 0.38 * Math.exp(-Math.pow((u - 0.54) / 0.016, 2)) + 0.22 * Math.exp(-Math.pow((u - 0.72) / 0.05, 2));
export const Pulse05: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const Y = 470, A = 150, x0 = 160, x1 = 1760; const draw = rp(T, b.human, 0.9, EZ); const er = rp(T, b.isnt, 0.5, EZ);
  const xe = x0 + (x1 - x0) * draw; const pts: string[] = [];
  for (let x = x0; x <= xe; x += 4) { const u = ((x - x0) / 400 - (T - b.human) * 1.15) % 1; const uu = u < 0 ? u + 1 : u;
    const u2 = ((x - x0) / 190 - (T - b.human) * 2.6) % 1; const v = beat(uu) * (1 - er) + er * (1.2 * beat(u2 < 0 ? u2 + 1 : u2) * (Math.sin(x * 0.031 + T * 3) > 0 ? 1 : -0.7) + 0.08 * Math.sin(x * 0.4 + T * 30));
    pts.push(`${pts.length ? "L" : "M"}${x},${(Y - A * v).toFixed(1)}`); }
  const d = pts.join(" ");
  const bp = er > 0 ? 0.45 : 0.87; const ph = ((T - b.human) / bp) % 1;
  return <Svg>
    <Amb t={T} o={0.6} />
    <line x1={x0} x2={x1} y1={Y} y2={Y} stroke={W(0.12)} strokeWidth={1} />
    {Array.from({ length: 17 }, (_, i) => <line key={i} x1={x0 + i * 100} x2={x0 + i * 100} y1={Y - 190} y2={Y + 190} stroke={W(0.06)} strokeWidth={1} />)}
    {[0, 1, 2].map((k) => { const p = (ph + k / 3) % 1; return <circle key={k} cx={960} cy={Y} r={140 + p * 260} fill="none" stroke={er > 0.5 ? NEG : POS} strokeOpacity={0.3 * (1 - p) * draw} strokeWidth={2} />; })}
    <TickRing x={960} y={Y} r={330} t={T} n={120} major={12} c={er > 0.5 ? NEG : W(0.35)} o={0.45 + 0.25 * er * Math.abs(Math.sin(T * 9))} spin={8 + 40 * er} e={draw} />
    <g opacity={1 - er}><Glow d={d} c={POS} sw={3} /></g>
    {er > 0 && <g opacity={er}><Glow d={d} c={NEG} sw={3} /></g>}
    {draw > 0 && <circle cx={xe} cy={Y} r={8} fill={er > 0.5 ? NEG : POS} />}
    <Hits t={T} list={[[b.easy, 960, Y, POS, 260], [b.isnt, 960, Y, NEG, 380]]} />
  </Svg>;
};

// ───────────────────────── fifth / scream / quit / next ─────────────────────────
const fx = (i: number) => 560 + 160 * i;
export const Fifth05: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const L = (k: number) => b.losing + k * 0.19; const sc = rp(T, b.scream, 0.7, EIO);
  const tx = lerp(960, 250, sc), ty = lerp(300, 260, sc), ts = lerp(1, 0.75, sc);
  const warn = rp(T, b.scream, 0.4) * (1 - rp(T, b.quit, 0.6)); const loud = 1 + rp(T, b.screaming, 0.5);
  const stop = rp(T, b.stop, 0.35, EZ) * (1 - rp(T, b.quit + 0.4, 0.5));
  const qE = rp(T, b.quit, 0.6, EZ); const nE = rp(T, b.next, 0.5, EZ); const rise = rp(T, b.nextW, 0.4, EZ); const BH = 360;
  const sweep = rp(T, b.pays, 0.9, EIO); const swx = lerp(1360, 420, sweep);
  const oct = (r: number) => Array.from({ length: 8 }, (_, k) => { const a = (k * 45 + 22.5) * D2R; return `${k ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(" ") + "Z";
  const walkers = 12; const keep = 7;
  return <Svg>
    <Amb t={T} o={0.6} />
    {/* warning rings (scream) */}
    {warn > 0 && <g>{Array.from({ length: 5 }, (_, k) => { const p = (((T - b.scream) * 1.4 * loud) + k / 5) % 1; return <circle key={k} cx={960} cy={470} r={120 + p * 520} fill="none" stroke={NEG} strokeOpacity={0.45 * (1 - p) * warn} strokeWidth={2 + 2 * (1 - p)} />; })}
      <TickRing x={960} y={470} r={400} t={T} n={60} major={3} c={NEG} o={warn * (0.4 + 0.4 * Math.abs(Math.sin(T * 11)))} spin={30} /></g>}
    {dr(`M420,${BY} L1500,${BY}`, rp(T, b.fifth, 0.6, EZ), W(0.4), 1.6)}
    {/* five coral stubs, one per loss */}
    {Array.from({ length: 5 }, (_, k) => { if (T < L(k) - 0.25) return null; const f = rp(T, L(k) - 0.25, 0.25, EIO); const dim = sweep > 0 && fx(k) > swx ? 0.35 : 1;
      return <g key={k} opacity={dim}><rect x={fx(k) - 34} y={BY + (1 - f) * -160} width={68} height={46} rx={4} fill={NEG} />
        {[10, 5].map((g, j) => <rect key={j} x={fx(k) - 34 - g} y={BY - g} width={68 + 2 * g} height={46 + 2 * g} rx={4 + g} fill="none" stroke={NEG} strokeOpacity={(0.06 + 0.06 * j) * f} strokeWidth={2} />)}</g>; })}
    {dr(`M${fx(0) - 40},640 Q${fx(0) - 40},658 ${fx(0) - 20},658 L${fx(2) - 20},658 Q${fx(2)},658 ${fx(2)},676 Q${fx(2)},658 ${fx(2) + 20},658 L${fx(4)},658 Q${fx(4) + 40},658 ${fx(4) + 40},640`, rp(T, b.row, 0.6, EZ) * (1 - qE), NEG, 2.2)}
    {/* tally counter 1 → 5 */}
    <g transform={`translate(${tx},${ty}) scale(${ts})`}>
      {Array.from({ length: 5 }, (_, k) => { const e = rp(T, L(k), 0.2, EZ); return k < 4 ? <g key={k}>{dr(`M${-66 + k * 44},-70 L${-66 + k * 44},70`, e, "#fff", 6)}</g> : <g key={k}>{dr(`M-110,52 L110,-52`, e, NEG, 6)}</g>; })}
      {T >= L(4) && <circle cx={0} cy={0} r={130 + 6 * Math.sin(T * 4)} fill="none" stroke={NEG} strokeOpacity={0.3} strokeWidth={2} />}
    </g>
    {/* stop octagon (no text) */}
    {stop > 0 && <g transform={`translate(960,290) scale(${slamS(T, b.stop)})`} opacity={stop}>
      {[18, 9].map((g, i) => <path key={i} d={oct(120 + g)} fill="none" stroke={NEG} strokeOpacity={0.1 + 0.1 * i} strokeWidth={2} />)}
      <path d={oct(120)} fill="rgba(255,155,143,0.12)" stroke={NEG} strokeWidth={4} />
      <rect x={-60} y={-12} width={120} height={24} rx={6} fill="#fff" />
    </g>}
    {/* quit: walkers on a track peel away; one stays */}
    {qE > 0 && <g opacity={qE}>
      {dr(`M320,790 L1500,790`, qE, W(0.4), 1.6)}
      {Array.from({ length: walkers }, (_, k) => { const R = rng(70 + k); const peel = k === keep ? 0 : rp(T, b.quitW + R() * 0.7, 0.9, EIO); const base = 360 + k * 80 + (T - b.quit) * 30;
        const x = k === keep ? lerp(base, fx(5), rp(T, b.next, 1.2, EIO)) : base - peel * (80 + R() * 160); const y = 790 - 12 - peel * (200 + R() * 220);
        return <circle key={k} cx={x} cy={y} r={k === keep ? 11 : 8} fill={k === keep ? POS : W(0.7)} opacity={k === keep ? 1 : 1 - peel} />; })}
    </g>}
    {/* the next slot rises into a tall mint bar */}
    {nE > 0 && <g>
      <rect x={fx(5) - 40} y={BY - BH - 10} width={80} height={BH + 60} rx={10} fill="none" stroke={POS} strokeWidth={1.8} strokeDasharray="5 7" opacity={nE * (1 - rise)} />
      {rise > 0 && <g>{[16, 8].map((g, j) => <rect key={j} x={fx(5) - 34 - g} y={BY - BH * rise - g} width={68 + 2 * g} height={BH * rise + 2 * g} rx={6 + g} fill="none" stroke={POS} strokeOpacity={0.08 + 0.08 * j} strokeWidth={2} />)}
        <rect x={fx(5) - 34} y={BY - BH * rise} width={68} height={BH * rise} rx={6} fill={POS} /></g>}
      <Rays x={fx(5)} y={BY - BH} t={T} at={b.pays} c={POS} n={16} r0={60} r1={200} />
      {sweep > 0 && sweep < 1 && <line x1={swx} x2={swx} y1={BY - 120} y2={BY + 90} stroke={POS} strokeWidth={3} opacity={0.8} />}
    </g>}
    <Hits t={T} list={[...Array.from({ length: 5 }, (_, k) => [L(k), fx(k), BY + 22, NEG, k === 4 ? 200 : 80] as Hit), [b.stop, 960, 290, NEG, 320], [b.nextW, fx(5), BY - 100, POS, 220], [b.trade2, fx(5), BY - BH, POS, 260], [b.everything, fx(5), BY - BH / 2, POS, 420]]} />
  </Svg>;
};
