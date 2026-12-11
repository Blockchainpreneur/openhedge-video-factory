// LEGENDS v1 · 09_bridge — mid CTA + copy 4 (faster). 1 legend = a bet on a person; no rules = a bet on an old receipt; OpenHedge (logo ALONE,
// drawn by the act) receives 100 abstract dots (top 100 hedge funds) → filter → convex payoff → plug; "not affiliated". Then: the 45-day delay,
// the impossible quarter-end cheat (+0.9%/yr), "a late copy of an average idea", GameStop 9.9× callback, and the field converging (consensus?).
// No fund logos, no legend photos, no labelled legends anywhere from bridge to r.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, Strike } from "../../exits1/figs/01";
import { Padlock } from "../../bots/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, Legends25, Coin, Receipt } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Node, PopG, ov } from "./07";

// ── bridge · one node (a legend, abstract) → a coin (a bet); "1 legend" on "legend", "a bet" on "bet", "on a person" on "person".
export const Bet09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const s = ov(t, 0.1, 0.6); const lk = rp(t, b[1] - 0.2, 0.6, EIO);
  return <Svg>
    <TickRing x={960} y={470} r={360} t={t} n={90} major={9} o={0.25} />
    <g transform={`translate(640,470) scale(${s}) translate(-640,-470)`}><Node t={t} x={640} y={470} r={70} c={C.peach} /></g>
    <PopG t={t} at={b[0]} x={640} y={630}><Lb x={640} y={640} s="1 legend" size={40} c="#fff" /></PopG>
    {dr("M720,470 L1180,470", lk, W(0.6), 1.6, { strokeDasharray: "4 7" })}
    {t > b[1] - 0.3 && <Coin t={t} x={1280} y={470} r={100} e={rp(t, b[1] - 0.3, 0.4)} />}
    <PopG t={t} at={b[1]} x={1280} y={640}><Pill x={1280} y={640} s="a bet" bg={NEG} size={36} /></PopG>
    <PopG t={t} at={b[2]} x={960} y={820}><Pill x={960} y={820} s="on a person" size={36} /></PopG>
  </Svg>;
};

// ── memo · "without rules" (a rule lattice struck) → "an old receipt" (receipt ageing on its 45-day clock).
export const OldBet09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const st = rp(t, b[0], 0.35, EIO); const age = rp(t, b[1] - 0.6, 1.6, EIO);
  return <Svg>
    <g opacity={lerp(1, 0.45, st)}>{[0, 1, 2, 3].map((k) => <g key={k}>{dr(`M${360},${360 + k * 70} L${760},${360 + k * 70}`, rp(t, 0.1 + k * 0.12, 0.5, EIO), POS, 2.2)}
      <circle cx={360 + ((t * 80 + k * 90) % 400)} cy={360 + k * 70} r={5} fill={POS} /></g>)}</g>
    <Lb x={560} y={310} s="rules" size={36} c={POS} o={rp(t, 0.2, 0.4)} />
    <Strike x0={330} y0={600} x1={790} y1={300} e={st} c={NEG} sw={6} />
    <g transform={`translate(0,${Math.sin(t * 1.4) * 6})`}><Receipt t={t} x={1260} y={460} s={1} e={rp(t, 0.3, 0.8)} clock={age} c={lerp(1, 0.6, age) > 0.8 ? "#fff" : C.peach} /></g>
    <PopG t={t} at={b[2]} x={1260} y={760}><Pill x={1260} y={760} s="an old receipt" bg={C.peach} size={36} /></PopG>
    <Lb x={960} y={470} s="→" size={70} c={W(0.5)} o={rp(t, b[1], 0.4)} />
  </Svg>;
};

// ── oh · the agent: an orbit ring with a travelling dot around the (HTML) OpenHedge logo at (960,400); "founder" pill on "founded";
// one abstract node appears on "follow" and is struck on "legend".
export const Agent09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const a = t * 1.4; const one = rp(t, b[1], 0.4); const st = rp(t, b[2], 0.3, EIO);
  return <Svg>
    <TickRing x={960} y={400} r={250} t={t} n={96} major={8} o={0.5} e={rp(t, 0, 0.9)} />
    <circle cx={960} cy={400} r={200} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="2 8" />
    {[0, 1, 2].map((k) => <circle key={k} cx={960 + Math.cos(a + k * 2.09) * 200} cy={400 + Math.sin(a + k * 2.09) * 200} r={7} fill={POS} />)}
    <PopG t={t} at={b[0]} x={960} y={760}><Pill x={960} y={760} s="the company I founded" size={34} /></PopG>
    {one > 0 && <g opacity={one * lerp(1, 0.5, st)}><Node t={t} x={1500} y={400} r={46} c={C.peach} /><Lb x={1500} y={510} s="one legend" size={30} c={W(0.75)} /></g>}
    <Strike x0={1430} y0={470} x1={1570} y1={330} e={st} c={NEG} sw={6} />
  </Svg>;
};

// ── hund · 100 abstract dots (10×10) = top 100 hedge funds; "100" counts to "hundred"; trades stream into the agent (right).
const LX = 560, LY = 470, LG = 52; const dotP = (i: number) => [LX + (i % 10 - 4.5) * LG, LY + (Math.floor(i / 10) - 4.5) * LG] as const;
const AX = 1450, AY = 470;
export const Hund09: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const n = Math.round(count(t, 0.1, Math.max(0.4, b[0] - 0.1), 100)); const fl = rp(t, b[1], 0.6);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const [x, y] = dotP(i); const on = i < n; const ph = (t * 0.9 + i * 0.137) % 1;
      return <g key={i}>
        <circle cx={x} cy={y} r={on ? 8 : 3} fill="#fff" opacity={on ? 0.55 + 0.35 * Math.sin(t * 2 + i) : 0.15} />
        {fl > 0 && i % 7 === 0 && <circle cx={lerp(x, AX, ph)} cy={lerp(y, AY, ph)} r={3.5} fill={POS} opacity={fl * (1 - ph) * 0.9} />}
      </g>; })}
    {fl > 0 && Array.from({ length: 10 }, (_, k) => { const [x, y] = dotP(k * 11); return <g key={k}>{dr(`M${x},${y} Q${(x + AX) / 2},${(y + AY) / 2 - 80} ${AX},${AY}`, fl, POS, 1, { strokeOpacity: 0.25 })}</g>; })}
    <TickRing x={AX} y={AY} r={130} t={t} n={60} major={6} o={0.6} />
    <circle cx={AX} cy={AY} r={16 + 3 * Math.sin(t * 4)} fill={POS} />
    <Lb x={AX} y={AY + 200} s="agent" size={32} c={POS} />
    <g transform={`translate(${LX},170) scale(${t >= b[0] ? 0.9 + 0.1 * slam(t, b[0]) : 1})`}><Big x={0} y={0} s={`${n}`} size={130} /></g>
    <PopG t={t} at={b[0] - 0.3} x={LX} y={790}><Lb x={LX} y={800} s="top hedge funds" size={34} c="#fff" /></PopG>
  </Svg>;
};

// ── filt / asym · the 100 dots fall through a sieve; 6 stay (mint) → a convex payoff (small loss left, long gain right) on "asymmetric"; "hard rules".
export const Filter09: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const sv = rp(t, 0.15, 1.2, EIO); const keep = [7, 19, 33, 48, 61, 86]; const cv = rp(t, b[0] - 0.3, 1.0, EIO);
  const X0 = 1060, X1 = 1760, Y0 = 640; const pay = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const z = u - 0.42; return [lerp(X0, X1, u), Y0 - (z < 0 ? -40 : Math.pow(z / 0.58, 2.2) * 470 - 40 * (1 - Math.min(1, z * 8)))] as const; });
  return <Svg>
    {[0, 1].map((k) => <line key={k} x1={k ? 860 : 160} y1={200} x2={k ? 600 : 420} y2={580} stroke={W(0.5)} strokeWidth={1.6} />)}
    <line x1={140} x2={880} y1={600} y2={600} stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" />
    {Array.from({ length: 100 }, (_, i) => { const [x0, y0] = dotP(i); const k = keep.includes(i); const sx = lerp(x0, 510, 0.0) ; const yy = lerp(y0, 300, 0.4);
      const y = k ? lerp(yy, 560, sv) : yy + sv * sv * 700; const o = k ? 1 : 1 - sv; const x = k ? lerp(sx, 280 + keep.indexOf(i) * 90, sv) : sx;
      return o > 0.01 ? <circle key={i} cx={x} cy={y} r={k ? lerp(6, 12, sv) : 6} fill={k && sv > 0.5 ? POS : "#fff"} opacity={o} /> : null; })}
    {keep.map((_, j) => <circle key={j} cx={280 + j * 90} cy={560} r={20 + 3 * Math.sin(t * 3 + j)} fill="none" stroke={POS} strokeOpacity={0.4 * sv} />)}
    <line x1={X0} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.4)} /><line x1={lerp(X0, X1, 0.42)} x2={lerp(X0, X1, 0.42)} y1={Y0 + 80} y2={140} stroke={W(0.25)} strokeDasharray="3 7" />
    {cv > 0 && <Glow d={path(pay)} c={POS} sw={3} e={cv} />}
    {cv > 0 && dr(`M${280 + 5 * 90},560 Q900,${Y0 + 60} ${X0},${Y0 + 40}`, cv, POS, 1.2, { strokeOpacity: 0.4 })}
    <Lb x={X0 + 40} y={Y0 + 70} s="small loss" size={28} c={W(0.6)} a="start" o={cv} />
    <Lb x={1540} y={260} s="big gain" size={30} c={POS} a="end" o={cv} />
    <PopG t={t} at={b[0]} x={(X0 + X1) / 2} y={820}><Pill x={(X0 + X1) / 2} y={820} s="asymmetric" bg={POS} size={34} /></PopG>
    <PopG t={t} at={b[1]} x={510} y={820}><Pill x={510} y={820} s="hard rules" size={34} /></PopG>
  </Svg>;
};

// ── pub · 100 dots (left) | dashed divider + "≠" | the OpenHedge logo (right, HTML); "not affiliated" on "anything".
export const NotAff09: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const d = rp(t, b[0] - 0.3, 0.6, EIO);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { const [x, y] = dotP(i); return <circle key={i} cx={x - 60 + Math.sin(t + i) * 2} cy={y} r={7} fill="#fff" opacity={0.4 + 0.2 * Math.sin(t * 2 + i * 0.7)} />; })}
    <line x1={1060} x2={1060} y1={470 - 330 * d} y2={470 + 330 * d} stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 8" />
    <PopG t={t} at={b[0]} x={1060} y={470}><circle cx={1060} cy={470} r={44} fill="rgba(4,9,13,0.9)" stroke={NEG} strokeWidth={2.4} /><Lb x={1060} y={488} s="≠" size={56} c={NEG} /></PopG>
    <TickRing x={1450} y={470} r={200} t={t} n={72} major={6} o={0.35} />
    <PopG t={t} at={b[0] + 0.3} x={1060} y={880}><Pill x={1060} y={880} s="not affiliated" size={36} /></PopG>
  </Svg>;
};

// ── sus → imp · one timeline: quarter end ("Q end") → 45-day clock → filing day (receipt) where the copy buys; "45 days" on "forty-five-day";
// exp: a coral dashed "kill everything?" drop; cheat: the buy dot jumps back to the quarter end on "end"; "held" ring; imp: padlock + "impossible".
const QX = 520, FX = 1240, TY = 600;
export const Delay09: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const ck = rp(t, b.ff - 0.8, 1.5, EIO); const kill = rp(t, b.kill - 0.2, 0.8, EIO) * (1 - rp(t, b.cheat, 0.5)); const jump = rp(t, b.end - 0.2, 0.7, EIO); const imp = rp(t, b.imp, 0.4, EZ);
  const bx = lerp(FX, QX, jump); const arcH = Math.sin(jump * Math.PI) * 160;
  return <Svg>
    <line x1={260} x2={1700} y1={TY} y2={TY} stroke={W(0.5)} strokeWidth={1.6} />
    {Array.from({ length: 46 }, (_, d) => { const x = lerp(QX, FX, d / 45); return <line key={d} x1={x} x2={x} y1={TY - (d % 15 === 0 ? 18 : 8)} y2={TY + (d % 15 === 0 ? 18 : 8)} stroke={d / 45 <= ck ? C.peach : W(0.2)} strokeWidth={d % 15 === 0 ? 2 : 1} />; })}
    <line x1={QX} x2={QX} y1={TY - 60} y2={TY + 60} stroke="#fff" strokeWidth={3} /><Lb x={QX} y={TY + 100} s="quarter end" size={30} c="#fff" />
    <Lb x={FX} y={TY + 100} s="filing day" size={30} c={C.peach} o={rp(t, 0.4, 0.4)} />
    <Receipt t={t} x={FX + 220} y={TY - 220} s={0.55} e={rp(t, 0.2, 0.8)} clock={ck} c={C.peach} />
    {dr(`M${QX},${TY - 40} Q${(QX + FX) / 2},${TY - 120} ${FX},${TY - 40}`, ck, C.peach, 1.6, { strokeDasharray: "4 6" })}
    <g opacity={lerp(1, 0.35, rp(t, b.cheat, 0.5))} transform={`translate(${(QX + FX) / 2},${TY - 180}) scale(${t >= b.ff ? 0.9 + 0.1 * slam(t, b.ff) : 0})`}><Big x={0} y={0} s={`${SRC.fileDays} days`} size={96} c={C.peach} /></g>
    {/* the copy's buy dot */}
    <circle cx={bx} cy={TY - arcH} r={14} fill={POS} /><Rings x={QX} y={TY} t={t} at={b.end + 0.5} c={POS} R={180} n={2} />
    {kill > 0 && <g opacity={kill}>{dr(`M${FX + 60},${TY + 30} C${FX + 160},${TY + 60} ${FX + 220},${TY + 200} ${FX + 300},${TY + 260}`, kill, NEG, 2.4, { strokeDasharray: "8 7" })}
      <Lb x={FX + 330} y={TY + 280} s="kill everything?" size={36} c={NEG} a="start" /></g>}
    <PopG t={t} at={b.cheat} x={QX} y={170}><Pill x={QX} y={170} s="I cheated" bg={GOLD} size={36} /></PopG>
    <PopG t={t} at={b.held} x={QX} y={TY - 120}><Lb x={QX} y={TY - 110} s="funds held" size={32} c={POS} /></PopG>
    {imp > 0 && <g><Padlock x={QX} y={TY - 260} s={0.9} c={NEG} o={imp} /><Rings x={QX} y={TY - 220} t={t} at={b.imp} c={NEG} R={220} n={2} /></g>}
    <PopG t={t} at={b.imp} x={QX} y={TY + 180}><Pill x={QX} y={TY + 180} s="impossible" bg={NEG} size={36} /></PopG>
  </Svg>;
};

// ── p09 / real / not · the field dim; a typical node links into the +0.9% / yr counter (counts "zero" → "nine"); "real money"; "not the problem".
export const Gain09: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const v = count(t, b[0], b[1] - b[0], SRC.delayGain); const nt = rp(t, b[3], 0.5);
  return <Svg>
    <Legends25 t={t} x={1380} y={470} R={260} node={14} o={0.5} lines={{ to: [760, 450], e: rp(t, 0.2, 1.2, EIO), c: POS }} />
    <ellipse cx={760} cy={440} rx={330} ry={150} fill="rgba(4,9,13,0.85)" />
    <g transform={`translate(760,500) scale(${t >= b[1] ? 0.9 + 0.1 * slam(t, b[1]) : ov(t, 0.1, 0.6)})`} opacity={lerp(1, 0.55, nt)}>
      <Big x={0} y={0} s={`+${v.toFixed(1)}%`} size={180} c={POS} /></g>
    <Lb x={760} y={570} s="per year · typical legend" size={30} c={W(0.75)} o={rp(t, b[1], 0.4)} />
    {t >= b[1] && <Rings x={760} y={440} t={t} at={b[1]} c={POS} R={280} n={3} />}
    <PopG t={t} at={b[2]} x={560} y={720}><Pill x={560} y={720} s="real money" bg={POS} size={36} /></PopG>
    <PopG t={t} at={b[3]} x={960} y={720}><Pill x={960} y={720} s="not the problem" bg={NEG} size={36} /></PopG>
  </Svg>;
};

// ── old · late copy + average idea = average idea + a timestamp: the receipt gets a "timestamp" stamp on "timestamp".
export const Stamp09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => <Svg>
  <PopG t={t} at={b[0]} x={420} y={330}><Pill x={420} y={330} s="late copy" bg={C.peach} size={36} /></PopG>
  <PopG t={t} at={b[0] + 0.5} x={420} y={430}><Lb x={420} y={445} s="+" size={60} c={W(0.6)} /></PopG>
  <PopG t={t} at={b[1]} x={420} y={530}><Pill x={420} y={530} s="average idea" size={36} /></PopG>
  {dr("M600,430 L1000,450", rp(t, b[1] + 0.3, 0.6, EIO), W(0.5), 1.6, { strokeDasharray: "4 6" })}
  <g transform={`translate(0,${Math.sin(t * 1.3) * 6})`}><Receipt t={t} x={1260} y={450} s={1.1} e={rp(t, 0.1, 0.9)} clock={rp(t, 0.4, 2.5, EIO)} stamp="timestamp" stampE={rp(t, b[2], 0.35, EZ)} /></g>
  {t >= b[2] && <Rings x={1260} y={450} t={t} at={b[2]} c={POS} R={320} n={3} />}
</Svg>;

// ── gme · callback: Q4 sale → Feb filing lag bracket (the copier was late) → "9.9×" (small) on "profit"; "late = profit".
export const Gme09: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.0, EIO); const sp = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const y = u < 0.6 ? 760 - 140 * Math.pow(u / 0.6, 1.8) : u < 0.8 ? lerp(620, 300, Math.pow((u - 0.6) / 0.2, 2)) : lerp(300, 470, Math.pow((u - 0.8) / 0.2, 0.6)); return [lerp(400, 1500, u), y] as const; });
  const lag = rp(t, b[0] - 0.2, 0.8, EIO);
  return <Svg>
    <rect x={400 + 1100 * 0.38} y={260} width={1100 * 0.2} height={520} fill={NEG} fillOpacity={0.06} stroke={NEG} strokeOpacity={0.4} strokeDasharray="3 6" opacity={e} />
    <Lb x={400 + 1100 * 0.48} y={240} s={SRC.gme.soldQ} size={30} c={NEG} o={e} />
    <Glow d={path(sp)} c="#fff" sw={2.4} e={e} />
    {lag > 0 && <g><path d={`M${400 + 1100 * 0.58},820 L${400 + 1100 * 0.58},836 L${lerp(400 + 1100 * 0.58, 1500, lag)},836 L${lerp(400 + 1100 * 0.58, 1500, lag)},820`} fill="none" stroke={C.peach} strokeWidth={2.4} />
      <Lb x={1500} y={880} s={SRC.gme.filedSale} size={30} c={C.peach} o={lag} /><Lb x={1240} y={880} s="late" size={34} c={C.peach} o={lag} /></g>}
    <circle cx={1500} cy={470} r={12} fill={POS} opacity={lag} />
    <PopG t={t} at={b[1]} x={1640} y={400}><Big x={1640} y={420} s={`${SRC.gme.x}×`} size={96} c={POS} /></PopG>
    {t >= b[1] && <Rings x={1500} y={470} t={t} at={b[1]} c={POS} R={240} n={2} />}
    <PopG t={t} at={b[1] + 0.2} x={1640} y={520}><Pill x={1640} y={520} s="the whole profit" bg={POS} size={30} /></PopG>
  </Svg>;
};

// ── hook · forget people and timing: the field's links converge into one centre point (what they all agree on) + "?" on "agree".
export const Hook09: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const st = rp(t, b[0], 0.4, EIO);
  return <Svg>
    <Legends25 t={t} x={960} y={470} R={340} dim={0.5} lines={{ to: [960, 470], e: rp(t, b[1] - 0.3, 1.2, EIO), c: C.peach }} />
    <g opacity={1 - 0.6 * st}><Pill x={300} y={180} s="people" size={32} /><Pill x={300} y={250} s="timing" size={32} /></g>
    <Strike x0={210} y0={215} x1={390} y1={215} e={st} c={NEG} sw={5} />
    <circle cx={960} cy={470} r={22 * rp(t, b[1] + 0.4, 0.4)} fill={C.peach} />
    {t >= b[1] + 0.4 && <Rays x={960} y={470} t={t} at={b[1] + 0.4} c={C.peach} n={18} r0={40} r1={160} />}
    {t > b[2] - 0.1 && <circle cx={960} cy={450} r={110 * rp(t, b[2] - 0.1, 0.4)} fill="rgba(4,9,13,0.85)" />}
    {t > b[2] - 0.1 && <QMark t={t} at={b[2]} x={960} y={450} size={200} fs={false} />}
  </Svg>;
};

void rng; void Rays; void lerp;
