// TN1B · 02_bet (26.1 s) — $350M docks as a corner badge + "?" → gear ("how") → one straight line (the simple rule) → grey critic arrows converge
// → Eckhardt photo ("can't be taught" + helix) → Dennis photo ("can be taught", mint) → an arc between them → the arc splits into a balance (the experiment). No coral.
import React from "react";
import { Rays } from "../../orb2/figs/01";
import { Amb, Hits, Hit, Flow, slamS, pk, mv } from "../../tn1/figs/01";
import { Portrait, Tag, QMark } from "../story";
import { Num, Beats } from "./01";
import { Svg, Pill, TickRing, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, LILAC } from "../../bots/motifs";

const gearPath = (r: number, teeth: number, d: number) => { const pts: string[] = []; const n = teeth * 4;
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; const q = i % 4; const rr = q === 1 || q === 2 ? r + d : r; pts.push(`${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`); }
  return pts.join(" ") + "Z"; };
const Gear: React.FC<{ x: number; y: number; r: number; teeth: number; rot: number; e: number; c?: string }> = ({ x, y, r, teeth, rot, e, c = "#fff" }) =>
  <g transform={`translate(${x},${y}) rotate(${rot})`}><Glow d={gearPath(r, teeth, r * 0.16)} c={c} sw={2.4} e={e} />{dr(`M${r * 0.32},0 A${r * 0.32},${r * 0.32} 0 1,1 ${-r * 0.32},0 A${r * 0.32},${r * 0.32} 0 1,1 ${r * 0.32},0`, e, c, 2)}
    {[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * r * 0.32} y1={Math.sin(a) * r * 0.32} x2={Math.cos(a) * r * 0.86} y2={Math.sin(a) * r * 0.86} stroke={c} strokeWidth={1.6} opacity={0.6 * e} />; })}</g>;

/** DNA helix (born with it): two sine strands + rungs, phase t. */
const Helix: React.FC<{ x: number; y: number; h: number; t: number; e: number; c?: string; c2?: string }> = ({ x, y, h, t, e, c = LILAC, c2 = "#fff" }) => {
  const N = 60, A = 46; const s1: string[] = [], s2: string[] = [];
  for (let i = 0; i <= N; i++) { const u = i / N, yy = y - h / 2 + u * h, ph = u * Math.PI * 4 + t * 2.4; s1.push(`${i ? "L" : "M"}${(x + Math.sin(ph) * A).toFixed(1)},${yy.toFixed(1)}`); s2.push(`${i ? "L" : "M"}${(x - Math.sin(ph) * A).toFixed(1)},${yy.toFixed(1)}`); }
  return <g><Glow d={s1.join(" ")} c={c} sw={2.4} e={e} /><Glow d={s2.join(" ")} c={c2} sw={2} e={e} />
    {Array.from({ length: 14 }, (_, k) => { const u = (k + 0.5) / 14, yy = y - h / 2 + u * h, ph = u * Math.PI * 4 + t * 2.4; return <line key={k} x1={x + Math.sin(ph) * A} x2={x - Math.sin(ph) * A} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={1.4} opacity={c01(e * 14 - k)} />; })}</g>;
};

/** Balance (the experiment): fulcrum + beam + two pans with small glyphs (helix left, straight rule right). */
const Balance: React.FC<{ x: number; y: number; t: number; e: number; hit: number }> = ({ x, y, t, e, hit }) => {
  const tilt = 5 * Math.sin(t * 1.3) * (1 - 0.4 * hit); const L = 150;
  const ends = [-1, 1].map((s) => [x + s * L * Math.cos((tilt * Math.PI) / 180), y - 120 + s * L * Math.sin((tilt * Math.PI) / 180)]);
  return <g opacity={c01(e * 2)}>
    {dr(`M${x},${y + 150} L${x},${y - 120} M${x - 80},${y + 150} L${x + 80},${y + 150}`, e, "#fff", 2.6)}
    <path d={`M${x - 14},${y - 120} L${x},${y - 148} L${x + 14},${y - 120} Z`} fill="none" stroke="#fff" strokeWidth={2} opacity={e} />
    <Glow d={`M${ends[0][0]},${ends[0][1]} L${ends[1][0]},${ends[1][1]}`} c={POS} sw={3} e={e} />
    {ends.map(([ex, ey], i) => { const pe = rp(e, 0.4, 0.6); const py = ey + 110;
      return <g key={i} opacity={pe}>
        <line x1={ex} y1={ey} x2={ex - 46} y2={py} stroke={W(0.6)} strokeWidth={1.4} /><line x1={ex} y1={ey} x2={ex + 46} y2={py} stroke={W(0.6)} strokeWidth={1.4} />
        <path d={`M${ex - 56},${py} Q${ex},${py + 40} ${ex + 56},${py}`} fill="none" stroke={i ? POS : LILAC} strokeWidth={2.6} />
        {i === 0 ? <g transform={`translate(${ex},${py - 22}) scale(0.4) translate(${-ex},${-(py - 22)})`}><Helix x={ex} y={py - 22} h={90} t={t} e={1} /></g> : <line x1={ex - 32} x2={ex + 32} y1={py - 18} y2={py - 18} stroke={POS} strokeWidth={3} strokeLinecap="round" />}
        <circle cx={ex} cy={ey} r={5} fill="#fff" />
      </g>; })}
    <circle cx={x} cy={y - 120} r={7} fill={GOLD} />
  </g>;
};

export const Bet02: React.FC<{ t: number; B: Beats }> = ({ t, B }) => {
  // ── $350M: from the act-01 position (centre, 210 px) to a top-right badge; fades when Eckhardt arrives
  const d1 = rp(t, 0.05, 0.9, EIO); const NP = mv([1110, 545, 1], [1480, 112, 64 / 210], d1); const badgeO = 1 - rp(t, B.eck, 0.5);
  // ── "?" → gear → line
  const qO = rp(t, B.crazy1, 0.3) * (1 - rp(t, B.method, 0.4));
  const gE = rp(t, B.method, 0.9, EZ); const gO = rp(t, B.method, 0.3) * (1 - rp(t, B.simple, 0.5)); const gk = t >= B.how ? slamS(t, B.how) : 1;
  const lineE = rp(t, B.simple, B.simpleW - B.simple + 0.2, EIO); const kink = rp(t, B.strange, 0.4, EZ);
  const lineO = rp(t, B.simple, 0.2) * (1 - rp(t, B.eck, 0.5));
  const shake = t >= B.crit && t < B.crit + 0.5 ? Math.sin((t - B.crit) * 60) * 10 * (1 - (t - B.crit) / 0.5) : 0;
  const LY = 540 + shake * 0.6;
  const linePath = `M260,${LY} L${lerp(960, 900, kink)},${LY} L${lerp(960, 960, kink)},${LY - 60 * kink} L1660,${LY - 60 * kink}`;
  // critics: grey arrows from a far ring converging on the line
  const R = rng(91); const crit = Array.from({ length: 30 }, (_, i) => { const a = R() * Math.PI * 2; const tx = 300 + R() * 1320; return { a, tx, d: R() * 0.5, side: Math.sin(a) > 0 ? 1 : -1 }; });
  const ce = (d: number) => rp(t, B.mock + 1.3 + d, B.crit - B.mock - 1.3, EIO);
  // ── portraits
  const eckO = 1; const ecx = 500, dnx = 1420, py = 450;
  const heO = rp(t, B.eck2, 0.6) * (1 - rp(t, B.dis, 0.5));
  const arcE = rp(t, B.disW, 0.8, EIO); const split = rp(t, B.bet, 0.7, EIO);
  const balE = rp(t, B.settled, 1.0, EZ);
  const hits: Hit[] = [
    [B.crazy1, 960, 470, W(0.7), 300], [B.part1, 960, 470, C2, 360],
    [B.crazy2, 960, 470, W(0.6), 280], [B.how, 960, 470, "#fff", 420],
    [B.simpleW, 960, 540, POS, 360], [B.strange, 930, 510, W(0.8), 300],
    [B.others, 960, 540, W(0.5), 300], [B.crit, 960, 540, "#fff", 520], [B.him, 960, 540, W(0.6), 380], [B.forIt, 960, 540, W(0.5), 300],
    [B.eck, ecx, py, C2, 360], [B.william, ecx, py, "#fff", 380], [B.brilliant, ecx + 255, py - 215, GOLD, 160], [B.disagreed1, 1380, 450, W(0.7), 260],
    [B.eck2, ecx, py, C2, 360], [B.cant, ecx, 120, "#fff", 300], [B.bornW, 860, 450, LILAC, 300], [B.not, 860, 450, W(0.6), 260],
    [B.dis, dnx, py, C2, 380], [B.disW, 960, 300, POS, 300], [B.teach, dnx, 120, POS, 300], [B.anyone, dnx, py, POS, 420],
    [B.bet, 960, 330, "#fff", 300], [B.settled, 960, 450, GOLD, 300], [B.exper, 960, 450, POS, 460],
  ];
  return <Svg>
    <Amb t={t} o={0.5} sx={960} sy={500} />
    <Hits t={t} list={hits} />
    {/* $350M badge + legend tag */}
    <g opacity={badgeO}>
      <Num x={NP[0]} y={NP[1]} s={NP[2]} size={210} str="$350,000,000" c={GOLD} w={400} />
      <Tag x={lerp(1110, 1480, d1)} y={lerp(258, 176, d1)} t={t} kind="legend" at={-1} size={lerp(28, 26, d1)} />
    </g>
    {/* "?" */}
    {t < B.eck + 0.5 && <TickRing x={960} y={500} r={430} t={t} n={140} major={14} c={W(0.3)} o={0.55 * (1 - rp(t, B.eck, 0.5))} e={rp(t, 0.6, 1.4, EIO)} spin={-4} />}
    {qO > 0 && <QMark t={t} x={960} y={480} size={320} at={B.crazy1} fs={false} />}
    {/* gear: "how" */}
    {gO > 0 && <g opacity={gO} transform={`translate(960,480) scale(${gk}) translate(-960,-480)`}>
      <Gear x={900} y={500} r={150} teeth={12} rot={t * 30} e={gE} />
      <Gear x={1102} y={358} r={82} teeth={7} rot={-t * 55 + 12} e={rp(t, B.method + 0.25, 0.8, EZ)} c={POS} />
      <Gear x={730} y={330} r={62} teeth={6} rot={-t * 70} e={rp(t, B.crazy2, 0.8, EZ)} c={W(0.6)} />
      <TickRing x={960} y={480} r={300} t={t} n={90} major={9} c={W(0.35)} o={0.6} e={gE} spin={-6} />
      <g transform={`translate(960,820) scale(${t >= B.how ? slamS(t, B.how) : 0.9})`} opacity={rp(t, B.how - 0.05, 0.2)}><Pill x={0} y={0} s="how" size={40} /></g>
    </g>}
    {t >= B.how && t < B.how + 0.7 && <Rays x={960} y={480} t={t} at={B.how} c="#fff" n={16} r0={200} r1={200} />}
    {/* the simple rule: one straight line (+ one strange step) */}
    {lineO > 0 && <g opacity={lineO}>
      <Glow d={linePath} c={POS} sw={3} e={lineE} />
      <circle cx={260} cy={LY} r={8} fill={POS} opacity={lineE > 0 ? 1 : 0} />
      {lineE > 0.98 && <circle cx={1660} cy={LY - 60 * kink} r={8} fill={POS} />}
      {[0, 1, 2].map((k) => { const u = ((t * 0.35 + k / 3) % 1); const x = lerp(260, 1660, u); const y = x < 930 ? LY : LY - 60 * kink; return <circle key={k} cx={x} cy={y} r={5} fill="#fff" opacity={lineE > 0.98 ? Math.sin(u * Math.PI) : 0} />; })}
      <g transform={`translate(960,410) scale(${t >= B.simpleW ? slamS(t, B.simpleW) : 0.9})`} opacity={rp(t, B.simpleW - 0.05, 0.2)}><Pill x={0} y={0} s="simple" size={40} /></g>
      <g transform={`translate(960,${700}) scale(${t >= B.strange ? slamS(t, B.strange) : 0.9})`} opacity={rp(t, B.strange - 0.05, 0.2)}><Pill x={0} y={0} s="strange" size={40} bg={LILAC} /></g>
      {/* critics */}
      {crit.map((k, i) => { const e = ce(k.d * 0.4); if (e <= 0) return null; const ty = LY - (k.tx > 930 ? 60 * kink : 0) + k.side * 70; const fx = 960 + Math.cos(k.a) * 1100, fy = 520 + Math.sin(k.a) * 700;
        const x = lerp(fx, k.tx, e), y = lerp(fy, ty, e); const ang = Math.atan2(ty - fy, k.tx - fx) * 180 / Math.PI; const hitd = t >= B.crit;
        return <g key={i} transform={`translate(${x},${y}) rotate(${ang})`} opacity={0.75 * c01(e * 3)}>
          {i % 3 ? <><line x1={-26} x2={0} y1={0} y2={0} stroke={W(0.6)} strokeWidth={2} /><path d="M-10,-7 L0,0 L-10,7" fill="none" stroke={W(0.6)} strokeWidth={2} /></>
            : <g transform={`rotate(${-ang})`}><line x1={-9} x2={9} y1={-9} y2={9} stroke={W(hitd ? 0.8 : 0.55)} strokeWidth={2.4} /><line x1={-9} x2={9} y1={9} y2={-9} stroke={W(hitd ? 0.8 : 0.55)} strokeWidth={2.4} /></g>}
        </g>; })}
      <g opacity={rp(t, B.others, 0.3)}><Pill x={960} y={250} s="other traders" size={34} bg={W(0.85)} /></g>
    </g>}
    {/* the rule icon that Eckhardt disagrees with */}
    {(() => { const o = rp(t, B.eck + 0.4, 0.4) * (1 - rp(t, B.eck2, 0.4)); if (o <= 0) return null; const x = 1380, y = 450; const sl = rp(t, B.disagreed1, 0.35, EZ);
      return <g opacity={o}><circle cx={x} cy={y} r={120} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.5} />
        <TickRing x={x} y={y} r={136} t={t} n={48} major={6} c={POS} o={0.5} spin={10} />
        <line x1={x - 70} x2={x + 70} y1={y} y2={y} stroke={POS} strokeWidth={3} strokeLinecap="round" />
        {sl > 0 && <line x1={x - 90} y1={y + 90} x2={lerp(x - 90, x + 90, sl)} y2={lerp(y + 90, y - 90, sl)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />}</g>; })()}
    {/* "brilliant": small spark next to Eckhardt */}
    {t >= B.brilliant && t < B.eck2 + 0.4 && <g opacity={rp(t, B.brilliant, 0.3) * (1 - rp(t, B.eck2, 0.4))} transform={`translate(${ecx + 255},${py - 215}) rotate(${t * 40})`}>
      {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; const L = k % 2 ? 18 : 34; return <line key={k} x1={Math.cos(a) * 8} y1={Math.sin(a) * 8} x2={Math.cos(a) * L} y2={Math.sin(a) * L} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" />; })}</g>}
    {/* Eckhardt */}
    <g opacity={eckO}><Portrait who="eckhardt" t={t} at={B.eck} x={ecx} y={py} w={400} h={500} name="William Eckhardt" role="Dennis's partner" tint={LILAC} zoom={0.07} /></g>
    <g transform={`translate(${ecx},118) scale(${t >= B.cant ? slamS(t, B.cant) : 0.9})`} opacity={rp(t, B.cant - 0.05, 0.2)}><Pill x={0} y={0} s="can't be taught" size={38} /></g>
    {heO > 0 && <g opacity={heO}><Helix x={850} y={450} h={380} t={t} e={rp(t, B.eck2, 1.2, EZ)} />
      <TickRing x={850} y={450} r={96 * (1 + 0.25 * pk(t, B.bornW, 0.5))} t={t} n={36} major={6} c={LILAC} o={0.4 + 0.5 * pk(t, B.bornW, 0.6)} spin={20} /></g>}
    {/* Dennis */}
    <Portrait who="dennisFace" t={t} at={B.dis} x={dnx} y={py} w={400} h={500} name="Richard Dennis" tint={POS} zoom={0.07} />
    <g transform={`translate(${dnx},118) scale(${t >= B.teach ? slamS(t, B.teach) : 0.9})`} opacity={rp(t, B.teach - 0.05, 0.2)}><Pill x={0} y={0} s="can be taught" size={38} bg={POS} /></g>
    {/* the arc between them, then the split into the balance */}
    {arcE > 0 && <g opacity={1 - split}>
      <Glow d="M725,300 Q960,150 1195,300" c={W(0.9)} sw={2.4} e={arcE} />
      <Flow t={t} a={[725, 300]} b={[1195, 300]} t0={B.disW} t1={B.bet} c={POS} n={8} lift={150} />
      <Flow t={t} a={[1195, 300]} b={[725, 300]} t0={B.disW + 0.4} t1={B.bet} c={LILAC} n={8} lift={150} />
    </g>}
    {split > 0 && <g opacity={1 - balE}>
      <Glow d={`M725,300 Q960,${lerp(150, 120, split)} 1195,300`} c={POS} sw={2.2} e={1} o={1 - split * 0.5} />
      <Glow d={`M725,300 Q960,${lerp(150, 520, split)} 1195,300`} c={LILAC} sw={2.2} e={1} o={1 - split * 0.5} />
    </g>}
    {balE > 0 && <><TickRing x={960} y={450} r={200} t={t} n={72} major={9} c={W(0.35)} o={0.6} e={balE} spin={-5} />
      <Balance x={960} y={480} t={t} e={balE} hit={pk(t, B.exper, 0.6)} /></>}
  </Svg>;
};
const C2 = "#F2D3BE";
void lerp; void EZ;
