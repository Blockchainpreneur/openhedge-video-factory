// TN1B v2 · 09_finale (22.1 s) — one continuous scene. Four rule cards land on their words with a check ring (r1–r4),
// shrink to a top row; Eckhardt + "born" (point); the 23 dots (21 + 2) light up and outshine him (turtle); a crown fades (disc);
// the 23-dot ring becomes a seal, the four cards lock onto it and the "?" turns into "!" (rules).
// Exports RuleGlyph (the four rule glyphs) for figs/10.
import React from "react";
import { Svg, Lb, Pill, TickRing, dr, Glow, Crown, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display } from "../../bots/motifs";
import { Rays } from "../../orb2/figs/01";
import { Amb, Hits, slamS } from "../../tn1/figs/01";
import { Portrait, QMark } from "../story";
import { B, circ, wedge, OPill, Pop, Check, BigAt } from "./04";

const D2R = Math.PI / 180;
export const RULES = ["Risk a little", "Buy the breakout", "Cut losers fast", "Let winners run"] as const;

/** The four rule glyphs (centred at 0,0, ~200 px wide). e = draw progress. */
export const RuleGlyph: React.FC<{ i: number; e: number; t: number }> = ({ i, e, t }) => {
  switch (i) {
    case 0: return <g>
      {dr(circ(0, 0, 70), e, "#fff", 2.4)}
      <path d={wedge(0, 0, 70, -90 * D2R, -82.8 * D2R)} transform={`translate(${8 * Math.cos(-86.4 * D2R) * e},${8 * Math.sin(-86.4 * D2R) * e})`} fill={C.peach} opacity={c01(e * 2 - 1)} />
      <TickRing x={0} y={0} r={86} t={t} n={50} major={5} c={W(0.4)} o={0.7} spin={6} e={e} /></g>;
    case 1: return <g>
      <Glow d="M-100,-30 L100,-30" c="#fff" sw={3} e={e} />
      {dr("M-100,60 L-70,20 L-50,45 L-25,-20 L0,35 L25,-25 L45,10 L60,-75 L90,-110", e, POS, 3)}
      {e > 0.85 && <path d="M74,-112 L92,-112 L92,-94" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" />}
      {[-25, 25].map((x, k) => <circle key={k} cx={x} cy={-30} r={6} fill="#fff" opacity={c01(e * 2 - 0.6)} />)}</g>;
    case 2: return <g>
      <Glow d="M-100,-30 L100,-30" c={POS} sw={2.6} e={e} />
      {dr("M-100,40 L100,40", e, NEG, 3)}
      <line x1={-100} x2={100} y1={40} y2={40} stroke="rgba(4,9,13,1)" strokeWidth={4} strokeDasharray="8 10" opacity={c01(e * 2 - 1)} />
      {dr("M-40,-30 L-10,0 L20,-10 L50,40", e, "#fff", 3)}
      {e > 0.9 && <g transform="translate(50,40)"><circle r={14} fill="none" stroke={NEG} strokeWidth={3} /><path d="M-8,-8 L8,8 M8,-8 L-8,8" stroke={NEG} strokeWidth={3} /></g>}</g>;
    default: return <g>
      <Glow d="M-110,60 C-40,50 0,0 40,-30 S90,-80 110,-100" c={POS} sw={3.2} e={e} />
      {e > 0.85 && <path d="M88,-104 L112,-102 L108,-78" fill="none" stroke={POS} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />}
      {Array.from({ length: 5 }, (_, k) => { const ph = ((t * 0.5 + k / 5) % 1); return <circle key={k} cx={-110 + 220 * ph} cy={60 - 160 * Math.pow(ph, 1.4)} r={3.5} fill={POS} opacity={e * Math.sin(ph * Math.PI)} />; })}</g>;
  }
};

const XS = [330, 750, 1170, 1590], CY = 470;
const DOTS = Array.from({ length: 23 }, (_, k) => (k / 23) * Math.PI * 2 - Math.PI / 2);
export const Finale09: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const top = rp(T, b.point, 0.9, EIO); const seal = rp(T, b.rules, 1.0, EIO);
  const land = [b.r1, b.r2, b.r3, b.r4], chk = [b.c1, b.c2, b.c3, b.c4];
  const RX = 1350, RY = 500; const rX = lerp(RX, 960, seal), rY = lerp(RY, 470, seal), rR = lerp(210, 235, seal);
  const ecO = rp(T, b.point, 0.6) * lerp(1, 0.38, rp(T, b.otherwise, 0.8, EZ)) * (1 - seal);
  const dotsE = rp(T, b.turtle, 0.9, EZ); const outshine = rp(T, b.otherwise, 0.8, EZ);
  const cardPos = (i: number): [number, number, number] => {
    const a = [XS[i], CY, 1] as const; const t1 = [660 + 200 * i, 150, 0.4] as const; const ang = (-135 + 90 * i) * D2R; const s1 = [960 + 370 * Math.cos(ang), 470 + 370 * Math.sin(ang), 0.42] as const;
    const p = [0, 1, 2].map((k) => lerp(a[k], t1[k], top)); return [0, 1, 2].map((k) => lerp(p[k], s1[k], seal)) as [number, number, number];
  };
  return <Svg>
    <Amb t={T} o={0.6} />
    {/* Dennis taught them: small round portrait over the empty card slots */}
    <g opacity={1 - top}><Portrait who="dennisFace" t={T} at={b.dennis} x={960} y={140} w={120} h={150} tint={C.peach} /></g>
    {/* the four rule cards */}
    {RULES.map((s, i) => { const [x, y, k] = cardPos(i); const ap = rp(T, b.slots + i * 0.12, 0.5, EZ); const g = rp(T, land[i], 0.9, EZ); const lab = 1 - Math.max(top, seal);
      const ck = T >= chk[i]; if (ap <= 0) return null;
      return <g key={s} transform={`translate(${x},${y}) scale(${k * (T >= land[i] && T < land[i] + 0.5 ? slamS(T, land[i]) : 1)})`} opacity={ap}>
        <rect x={-175} y={-210} width={350} height={420} rx={28} fill="rgba(4,9,13,0.62)" stroke={g > 0 ? (ck ? POS : W(0.75)) : W(0.3)} strokeWidth={g > 0 ? 2.4 : 1.6} strokeDasharray={g > 0 ? undefined : "8 8"} />
        {ck && [14, 7].map((gg, j) => <rect key={j} x={-175 - gg} y={-210 - gg} width={350 + 2 * gg} height={420 + 2 * gg} rx={28 + gg} fill="none" stroke={POS} strokeOpacity={0.07 + 0.07 * j} strokeWidth={2} />)}
        <g transform="translate(0,-50)"><RuleGlyph i={i} e={g} t={T} /></g>
        <g opacity={c01(g * 2) * lab}><Lb x={0} y={130} s={s} size={34} c="#fff" w={400} /></g>
        <g transform={`translate(0,${lerp(0, 40, Math.max(top, seal))})`}><Check T={T} at={chk[i]} x={140} y={-180} r={30} /></g>
      </g>; })}
    {/* Eckhardt: born */}
    <g opacity={ecO}><Portrait who="eckhardt" t={T} at={b.point} x={470} y={540} w={300} h={370} name="William Eckhardt" tint={C.peach} /></g>
    {(() => { const e = rp(T, b.born, 0.5) * (1 - rp(T, b.disc, 0.5)) * (1 - seal); if (e <= 0) return null; const st = rp(T, b.otherwise, 0.5, EZ);
      return <g opacity={e}><Pop T={T} at={b.born} x={760} y={380}><Pill x={0} y={0} s="born" size={40} /></Pop>
        {st > 0 && dr("M700,384 L820,370", st, NEG, 4)}
        {/* helix glyph */}
        <g transform="translate(760,520)">{Array.from({ length: 2 }, (_, s) => { const pts = Array.from({ length: 25 }, (_, k) => { const y = -80 + k * (160 / 24); return `${k ? "L" : "M"}${(28 * Math.sin(k * 0.5 + T * 2 + s * Math.PI)).toFixed(1)},${y.toFixed(1)}`; }).join(" ");
          return <g key={s}>{dr(pts, rp(T, b.born, 0.8), s ? GOLD : W(0.7), 2)}</g>; })}
          {Array.from({ length: 7 }, (_, k) => { const y = -72 + k * 24; const a = (k * 24 / (160 / 24)) * 0.5 + T * 2; return <line key={k} x1={28 * Math.sin(a)} x2={28 * Math.sin(a + Math.PI)} y1={y} y2={y} stroke={W(0.35)} strokeWidth={1.5} opacity={rp(T, b.born + 0.3, 0.5)} />; })}</g></g>; })()}
    {/* the 23 dots (21 + 2): light up, outshine, then become the seal */}
    {dotsE > 0 && <g>
      {[0, 1, 2].map((k) => { const ph = ((T - b.turtle) * 0.6 + k / 3) % 1; return <circle key={k} cx={rX} cy={rY} r={rR + 20 + ph * (120 + 200 * outshine)} fill="none" stroke={POS} strokeOpacity={(0.18 + 0.25 * outshine) * (1 - ph) * dotsE} strokeWidth={2} />; })}
      <TickRing x={rX} y={rY} r={rR + 34} t={T} n={92} major={4} c={seal > 0 ? POS : W(0.4)} o={0.55 + 0.4 * seal} spin={seal > 0 ? 3 : -6} e={dotsE} />
      {seal > 0 && <g opacity={seal}>{[12, 6].map((g, j) => <circle key={j} cx={rX} cy={rY} r={rR + g} fill="none" stroke={POS} strokeOpacity={0.08 + 0.08 * j} strokeWidth={2} />)}{dr(circ(rX, rY, rR), seal, POS, 2.6)}</g>}
      {DOTS.map((a, k) => { const e = rp(T, b.turtle + k * 0.035, 0.35, EZ); const lit = rp(T, b.beginners + k * 0.03, 0.3); const col = k >= 21 ? TEAL : POS;
        const x = rX + rR * Math.cos(a + T * 0.05), y = rY + rR * Math.sin(a + T * 0.05);
        return <g key={k} opacity={e}><circle cx={x} cy={y} r={7 + 3 * lit + 3 * outshine} fill={lit > 0 ? col : W(0.55)} />
          {lit > 0 && <circle cx={x} cy={y} r={16 + 8 * outshine + 3 * Math.sin(T * 4 + k)} fill="none" stroke={col} strokeOpacity={0.5 * lit} strokeWidth={1.5} />}</g>; })}
      <Rays x={rX} y={rY} t={T} at={b.otherwise} c={POS} n={23} r0={rR + 40} r1={200} />
      <g opacity={1 - rp(T, b.rules, 0.3)}><BigAt T={T} at={b.turtle} x={rX} y={rY + 50} s="23" size={150} c="#fff" /></g>
    </g>}
    {/* the smartest person in the room: a crown that fades */}
    {(() => { const e = rp(T, b.smartest - 0.3, 0.5, EZ) * (1 - seal); if (e <= 0) return null;
      return <g opacity={lerp(1, 0.25, rp(T, b.room, 0.8, EZ))}><Crown x={890} y={430} t={T} e={e} size={70} fall={b.room} /></g>; })()}
    {/* the seal: "?" → "!" */}
    {seal > 0 && <g opacity={seal}><QMark t={T} x={960} y={470} size={200} at={b.rules + 0.35} bang={b.rulesW} fs={false} /></g>}
    <Hits t={T} list={[[b.r1, XS[0], CY, "#fff", 200], [b.r2, XS[1], CY, "#fff", 200], [b.r3, XS[2], CY, "#fff", 200], [b.r4, XS[3], CY, "#fff", 200], [b.turtle, RX, RY, POS, 300], [b.room, 890, 330, GOLD, 200], [b.rulesW, 960, 470, POS, 420], [b.hurt, 960, 470, POS, 520]]} />
  </Svg>;
};
