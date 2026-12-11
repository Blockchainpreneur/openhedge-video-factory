// TRUMP v1 · 13_close — new native figures for the part-2 tease (filter-free). NO names, NO photos, NO numbers: abstract nodes, a blank disclosure form (dashed rows),
// a copy ledger, and a schematic two-lane race (order only). No code anywhere.
import React from "react";
import { Svg, Lb, Pill, TickRing, W, rp, lerp, c01, EIO, GOLD, Pulse, Link, POS, C } from "../motifs";
import { QMark } from "../story";
import { back } from "../../knew/figs/01";

const Pop: React.FC<{ x: number; y: number; t: number; at: number; d?: number; o?: number; children: React.ReactNode }> = ({ x, y, t, at, d = 0.45, o = 1, children }) => {
  const s = back(t, at, d); if (s <= 0.001 || o <= 0.001) return null;
  return <g opacity={c01((t - at) / 0.12) * o} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
};
const PPill: React.FC<{ x: number; y: number; s: string; t: number; at: number; bg?: string; size?: number; o?: number }> = ({ x, y, s, t, at, bg, size, o = 1 }) =>
  <Pop x={x} y={y} t={t} at={at} o={o}><Pill x={x} y={y} s={s} bg={bg} size={size} /></Pop>;

const NODES = Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.15 + 0.7 * (i / 8)); return { x: 430 + Math.cos(a) * 230 * (i % 2 ? 0.7 : 1), y: 560 - Math.sin(a) * 200 * (i % 2 ? 0.7 : 1), ph: i * 0.7 }; });
const ROWS = 8;

/** cong → disc → copy · the people who don't post (abstract nodes; a blank post card struck) → they trade (gold chevrons) → a blank disclosure form slides in (paper_slide at b[3])
 *  → its rows are copied one by one into a ledger (from b[5]). b = [post, they, trade, disc, disclosed, copy, one, one2] */
export const Cong13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const fx = 1060, fy = 450, fw = 440, fh = 600; const slide = rp(t, b[3] - 0.05, 0.5, EIO); const lx = 1610, lw = 300;
  const rowY = (k: number) => fy - fh / 2 + 130 + k * 56; const trade = t >= b[2] - 0.2;
  return <Svg>
    {/* blank post card (no text), struck on "post" */}
    <Pop x={430} y={210} t={t} at={0.05}>
      <rect x={290} y={160} width={280} height={100} rx={18} fill="rgba(4,9,13,0.55)" stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 6" />
      <rect x={320} y={190} width={160} height={12} rx={6} fill={W(0.3)} /><rect x={320} y={216} width={210} height={10} rx={5} fill={W(0.18)} />
    </Pop>
    {t >= b[0] && <line x1={270} y1={280} x2={lerp(270, 590, rp(t, b[0], 0.3, EIO))} y2={lerp(280, 140, rp(t, b[0], 0.3, EIO))} stroke={C.peach} strokeWidth={6} strokeLinecap="round" />}
    <PPill t={t} at={0.3} x={430} y={760} s="they don't post" size={34} o={1 - rp(t, b[1] - 0.1, 0.3)} />
    <PPill t={t} at={b[1]} x={430} y={760} s="they trade" bg={GOLD} size={38} />
    {/* abstract people = rings (no faces, no names) */}
    {NODES.map((n, i) => { const e = back(t, 0.15 + i * 0.06, 0.4); const yy = n.y + 5 * Math.sin(t * 1.4 + n.ph);
      return <g key={i} opacity={c01(e)}>
        <circle cx={n.x} cy={yy} r={22 * e} fill="rgba(4,9,13,0.6)" stroke={trade ? GOLD : "#fff"} strokeWidth={2.2} />
        {trade && [0, 1].map((k) => { const ph = ((t * 0.8) + k / 2 + i * 0.13) % 1; const tx = lerp(n.x + 30, fx - fw / 2 - 20, ph * slide + ph * 0.25 * (1 - slide)); const up = (i + k) % 2 === 0;
          return <path key={k} d={up ? `M${tx - 9},${yy + 5} L${tx},${yy - 6} L${tx + 9},${yy + 5}` : `M${tx - 9},${yy - 5} L${tx},${yy + 6} L${tx + 9},${yy - 5}`} fill="none" stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" opacity={(1 - ph) * rp(t, b[2] - 0.2, 0.3)} />; })}
      </g>; })}
    {/* the disclosure form: slides up (paper_slide) */}
    {slide > 0 && <g transform={`translate(0,${(1 - slide) * 520}) rotate(${(1 - slide) * -8} ${fx} ${fy})`} opacity={c01(slide * 2)}>
      <rect x={fx - fw / 2} y={fy - fh / 2} width={fw} height={fh} rx={16} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.4} />
      <rect x={fx - fw / 2 + 30} y={fy - fh / 2 + 34} width={220} height={16} rx={8} fill={W(0.6)} />
      <rect x={fx - fw / 2 + 30} y={fy - fh / 2 + 64} width={140} height={10} rx={5} fill={W(0.3)} />
      <circle cx={fx + fw / 2 - 60} cy={fy - fh / 2 + 56} r={30} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="4 5" />
      {Array.from({ length: ROWS }, (_, k) => { const y = rowY(k); const fill = rp(t, b[4] - 0.2 + k * 0.07, 0.3); const sent = rp(t, b[5] + k * 0.22, 0.25);
        return <g key={k}>
          <rect x={fx - fw / 2 + 30} y={y - 14} width={28} height={28} rx={5} fill={sent > 0.5 ? POS : "none"} stroke={sent > 0.5 ? POS : W(0.5)} strokeWidth={1.6} />
          <line x1={fx - fw / 2 + 76} x2={fx - fw / 2 + 76 + 230 * fill} y1={y} y2={y} stroke={W(0.55)} strokeWidth={2} strokeDasharray="5 6" />
          <path d={k % 3 === 1 ? `M${fx + 150},${y + 7} L${fx + 160},${y - 6} L${fx + 170},${y + 7}` : `M${fx + 150},${y - 7} L${fx + 160},${y + 6} L${fx + 170},${y - 7}`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" opacity={fill} />
        </g>; })}
    </g>}
    {t >= b[3] && <Pulse x={fx} y={fy} t={t} at={b[3] + 0.4} c="#fff" R={380} n={2} />}
    <PPill t={t} at={b[4] - 0.1} x={fx} y={820} s="every disclosed trade" size={34} />
    {/* copy ledger: rows fly over one by one */}
    <g opacity={rp(t, b[5] - 0.3, 0.4)}>
      <rect x={lx - lw / 2} y={fy - fh / 2 + 60} width={lw} height={fh - 60} rx={16} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={2} strokeDasharray="7 6" />
      <TickRing x={lx} y={fy - fh / 2 + 20} r={26} t={t} n={24} major={6} c={POS} spin={60} />
    </g>
    {Array.from({ length: ROWS }, (_, k) => { const at = b[5] + k * 0.22; const e = rp(t, at, 0.35, EIO); if (e <= 0) return null; const y = rowY(k);
      const x = lerp(fx + 120, lx - lw / 2 + 30, e);
      return <g key={k}>
        {e < 1 && <rect x={x} y={y - 6} width={90} height={12} rx={6} fill={POS} opacity={0.9} />}
        {e >= 1 && <><line x1={lx - lw / 2 + 30} x2={lx + lw / 2 - 70} y1={y} y2={y} stroke={POS} strokeWidth={2.4} />
          <circle cx={lx + lw / 2 - 40} cy={y} r={10} fill={POS} /></>}
      </g>; })}
    <PPill t={t} at={b[5] - 0.1} x={lx} y={820} s="copied" bg={POS} size={38} o={1 - rp(t, b[6] - 0.1, 0.25)} />
    <PPill t={t} at={b[6] - 0.05} x={lx} y={820} s="one by one" bg={POS} size={38} />
    <Link x1={fx + fw / 2 + 10} y1={fy - 200} x2={lx - lw / 2 - 10} y2={fy - 200} t={t} at={b[5] - 0.2} d={0.35} c={POS} bend={-0.2} />
  </Svg>;
};

/** q · "do lawmakers beat the market?" — the "?" + two schematic lanes racing to a finish line marked "?" (order only, no values, nobody ahead for good).
 *  b = [lawmakers, really, beat, market] */
export const Q13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 420, x1 = 1560, ys = [650, 760]; const run = rp(t, 0.2, 2.2, (u) => u);
  const lead = 30 * Math.sin(t * 3.1);
  return <Svg>
    <QMark t={t} x={960} y={250} size={220} at={0} fs={false} />
    <PPill t={t} at={b[0] - 0.1} x={960} y={500} s="do lawmakers beat the market?" size={40} />
    {ys.map((y, i) => { const px = lerp(x0, x1 - 70, run) + (i ? -lead : lead) * run;
      const col = i ? "#fff" : GOLD;
      return <g key={i} opacity={rp(t, 0.1 + i * 0.15, 0.4)}>
        <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 8" />
        <line x1={x0} x2={px} y1={y} y2={y} stroke={col} strokeWidth={2.6} strokeOpacity={0.8} />
        <circle cx={px} cy={y} r={13} fill={col} />
        <circle cx={px} cy={y} r={26 + 3 * Math.sin(t * 5 + i)} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.5} />
        <Lb x={x0 - 24} y={y + 10} s={i ? "market" : "lawmakers"} size={30} a="end" c={i ? W(0.85) : GOLD} o={rp(t, i ? b[3] - 0.2 : b[0] - 0.1, 0.3)} />
      </g>; })}
    <line x1={x1} x2={x1} y1={600} y2={810} stroke={C.peach} strokeWidth={3} opacity={rp(t, 0.3, 0.4)} />
    <Lb x={x1 + 50} y={725} s="?" size={64} c={C.peach} o={rp(t, b[2] - 0.1, 0.3)} />
    {t >= b[2] && <Pulse x={x1} y={705} t={t} at={b[2]} c={C.peach} R={160} n={2} />}
  </Svg>;
};
