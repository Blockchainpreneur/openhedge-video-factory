// BN v1 · 13_close — part-2 tease figures (thin luminous line art; no CSS filters). Dot fields ILLUSTRATIVE; printed numbers only from the narration (1, 1,000,000, 10).
// The CTA figures themselves are reused from exits1 / carry2 / orb2 / orb (checked: no code, no filter).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, count, fm, TickRing, Pulse, Twins, RandomButton, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

// ═════════ part2 · the part that still bugs me: one real trade vs one random twin, a "?" above.  b = [bugs]
export const StillBugs: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Svg>
  <Twins x={220} y={260} w={1180} h={460} t={t} at={0.4} n={1} />
  <QMark t={t} at={b[0] - 0.2} x={1590} y={360} size={220} fs={false} />
</Svg>;

// ═════════ one · one strategy against one random twin: a mint "1" ring vs the random button.  b = [one, strategy, against, random]
export const OneVsOne: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const e = rp(t, b[0] - 0.15, 0.5);
  return <Svg>
    <g opacity={e}><TickRing x={600} y={440} r={190} t={t} n={72} major={6} c={POS} o={0.5} spin={4} /><circle cx={600} cy={440} r={160} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={2.6} />
      <Big x={600} y={500} s="1" size={170} c={POS} /></g>
    <Pill x={600} y={720} s="strategy" bg={POS} size={32} o={rp(t, b[1])} />
    <Lb x={960} y={460} s="vs" size={56} c="#fff" o={rp(t, b[2])} />
    <g opacity={rp(t, b[2] + 0.1)}><RandomButton x={1320} y={440} r={150} t={t} press={b[3]} /></g>
    <Pill x={1320} y={720} s="random twin" bg={NEG} size={32} o={rp(t, b[3] + 0.2)} />
  </Svg>;
};

// ═════════ million … fight · a million trading bots as a golden-angle sunflower (1,000 dots shown); ten markets around it; each month the worst half dies;
//   every survivor still faces the random twin.  b = { part, million, bots, ten, month, half, dies, survivor, random }
export type BB = { part: number; million: number; bots: number; ten: number; month: number; half: number; dies: number; survivor: number; random: number };
const GA = Math.PI * (3 - Math.sqrt(5)); const NB = 1000;
const BOTS = (() => { const q = rng(1000000); return Array.from({ length: NB }, (_, k) => { const r = 9.2 * Math.sqrt(k + 0.5); const a = k * GA; return { x: Math.cos(a) * r, y: Math.sin(a) * r, die: q() < 0.5, ph: q() * 6 }; }); })();
export const Bots13: React.FC<{ t: number; b: BB }> = ({ t, b }) => {
  const cx = 960, cy = 500; const grow = rp(t, 0.05, 1.6, (x) => x); const ctr = 1 - rp(t, b.ten - 0.2, 0.4);
  const v = count(t, b.part, Math.min(1.1, b.million - b.part - 0.05), 1_000_000);
  const half = rp(t, b.half - 0.1, 0.4); const dies = rp(t, b.dies - 0.1, 0.7, EIO); const sv = rp(t, b.survivor - 0.1, 0.6); const tw = rp(t, b.random - 0.2, 0.5);
  const mo = rp(t, b.month - 0.1, 0.5); const hand = t > b.month ? ((t - b.month) / 1.6) * Math.PI * 2 : 0;
  return <Svg>
    {mo > 0 && <g opacity={mo * (1 - 0.6 * sv)}><TickRing x={cx} y={cy} r={325} t={0} n={12} major={1} c={GOLD} e={mo} spin={0} />
      <line x1={cx} y1={cy} x2={cx + Math.sin(hand) * 320} y2={cy - Math.cos(hand) * 320} stroke={GOLD} strokeOpacity={0.55} strokeWidth={2} /></g>}
    {BOTS.map((d, k) => { const e = c01(grow * NB * 1.05 - k); if (e <= 0) return null; const dead = d.die ? half : 0; const gone = d.die ? dies : 0;
      const col = dead > 0.5 ? NEG : sv > 0 && !d.die ? POS : W(0.75); const x = cx + d.x, y = cy + d.y + gone * 30;
      return <g key={k} opacity={e * (1 - 0.94 * gone)}><circle cx={x} cy={y} r={3.2 * (1 - 0.4 * gone)} fill={col} />
        {!d.die && tw > 0 && k % 3 === 0 && <circle cx={x + 7} cy={y - 5} r={2.2} fill={NEG} opacity={tw * (0.6 + 0.4 * Math.sin(t * 5 + d.ph))} />}</g>; })}
    <g opacity={ctr}><rect x={cx - 330} y={60} width={660} height={130} rx={20} fill="rgba(4,9,13,0.7)" />
      <Big x={cx} y={165} s={fm(Math.round(v))} size={110} c="#fff" o={rp(t, b.part - 0.2, 0.3)} /></g>
    <Pill x={cx} y={872} s="trading bots" size={30} o={rp(t, b.bots - 0.1) * (1 - rp(t, b.month - 0.2, 0.3))} />
    {SRC.data.futMarkets.map((m, k) => { const a = (k / 10) * Math.PI * 2 - Math.PI / 2 + Math.PI / 10; const x = cx + Math.cos(a) * 400, y = cy + Math.sin(a) * 330;
      return <Lb key={m} x={x} y={y + 9} s={m} size={26} c={W(0.75)} o={rp(t, b.ten - 0.2 + k * 0.05, 0.3)} />; })}
    <Pill x={cx} y={872} s="worst half dies" bg={NEG} size={30} o={rp(t, b.half - 0.1) * (1 - rp(t, b.survivor - 0.2, 0.3))} />
    {sv > 0 && <g opacity={sv}><RandomButton x={cx} y={cy} r={70} t={t} press={b.random} /></g>}
    <Pill x={cx} y={872} s="vs random twin" bg={NEG} size={30} o={tw} />
  </Svg>;
};

// ═════════ champ · the champion: survivors fade, one gold dot grows, "?" — does something nobody expects.  b = [champion, nobody]
export const Champion: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const g = rp(t, b[0] - 0.1, 0.7, EIO);
  return <Svg>
    {BOTS.filter((d) => !d.die).map((d, k) => <circle key={k} cx={cx + d.x * lerp(1, 1.25, g)} cy={cy + d.y * lerp(1, 1.25, g)} r={2.6} fill={POS} opacity={0.6 - 0.4 * g} />)}
    {g > 0 && <g><TickRing x={cx} y={cy} r={90 + 40 * g} t={t} n={60} major={5} c={GOLD} e={g} spin={6} />
      <circle cx={cx} cy={cy} r={60 * g} fill="rgba(4,9,13,0.85)" />
      <Glow d={`M${cx - 22 * g},${cy} A${22 * g},${22 * g} 0 1 1 ${cx + 22 * g},${cy} A${22 * g},${22 * g} 0 1 1 ${cx - 22 * g},${cy}`} c={GOLD} sw={3} />
      <circle cx={cx} cy={cy} r={14 * g} fill={GOLD} /><Pulse x={cx} y={cy} t={t} at={b[0] - 0.1} c={GOLD} r={24} /></g>}
    <Pill x={cx} y={760} s="champion" bg={GOLD} size={32} o={rp(t, b[0])} />
    <text x={cx + 230} y={cy - 80} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={200} fontWeight={300} opacity={rp(t, b[1] - 0.1)}>?</text>
  </Svg>;
};
