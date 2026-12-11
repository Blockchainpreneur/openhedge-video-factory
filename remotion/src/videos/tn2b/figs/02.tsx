// TN2 v2 · 02_cup — the record (34.9 s). Figures: SRC.contest (since 1983), SRC.topFive (12, "top five" — NEVER wins),
// SRC.board2026 + SRC.boardTitle (305.1%), the spoken round "300%", SRC.day (1 h, "1–2" trades). Schematic zigzag at the end: NO letters yet.
import React from "react";
import { PhotoDisc, Svg, Ambient, Lb, Big, Pill, W, count, TickRing, QMark, slam, shake, Rings, Rays } from "../kit";
import { rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { SRC } from "../data";

type B = Record<string, number>;
const vis = (t: number, a: number, b: number, din = 0.3, dout = 0.35) => rp(t, a, din) * (1 - rp(t, b, dout));
const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => (t >= at && t < at + 1.0 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null);
const ray = (t: number, at: number, x: number, y: number, c: string, r0 = 60, r1 = 160, n = 18) => (t >= at && t < at + 0.7 ? <Rays x={x} y={y} t={t} at={at} c={c} n={n} r0={r0} r1={r1} /> : null);
/** ring burst that starts OUTSIDE a key number (r0) so it never crosses it. */
const halo = (t: number, at: number, x: number, y: number, c: string, r0: number, span = 220, n = 3) => (t >= at && t < at + 1.1 ? <g>{Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + span * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g> : null);
const sp = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 0);
const sp1 = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);
/** corner badge of the hero (HTML). */
const Badge: React.FC<{ t: number; x?: number; y?: number; r?: number }> = ({ t, x = 150, y = 150, r = 72 }) => <PhotoDisc src={SRC.photos.face} t={t} at={-0.6} x={x} y={y} r={r} ring={GOLD} />;

// ═════════ year / old · globe with orbiting icon nodes + "since 1983" ═════════
const ICON = (k: number, s: number) => {
  switch (k % 5) {
    case 0: return <g>{[-0.4, 0, 0.4].map((x, i) => <rect key={i} x={x * s - s * 0.1} y={-s * (0.2 + 0.18 * i)} width={s * 0.2} height={s * (0.2 + 0.18 * i) + s * 0.3} fill="none" stroke="#fff" strokeWidth={2} />)}</g>;
    case 1: return <path d={`M${-s * 0.5},${s * 0.3} L${-s * 0.15},${-s * 0.05} L${s * 0.1},${s * 0.15} L${s * 0.5},${-s * 0.35}`} fill="none" stroke={POS} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />;
    case 2: return <g><circle r={s * 0.42} fill="none" stroke="#fff" strokeWidth={2} /><path d={`M0,0 V${-s * 0.3} M0,0 L${s * 0.22},${s * 0.1}`} stroke="#fff" strokeWidth={2.2} strokeLinecap="round" /></g>;
    case 3: return <path d={`M${-s * 0.3},${-s * 0.4} H${s * 0.3} V${-s * 0.2} C${s * 0.3},${s * 0.1} ${-s * 0.3},${s * 0.1} ${-s * 0.3},${-s * 0.2} Z M0,${s * 0.02} V${s * 0.25} M${-s * 0.2},${s * 0.35} H${s * 0.2}`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />;
    default: return <g><line x1={0} x2={0} y1={-s * 0.45} y2={s * 0.45} stroke="#fff" strokeWidth={2} /><rect x={-s * 0.14} y={-s * 0.25} width={s * 0.28} height={s * 0.4} fill={POS} fillOpacity={0.5} stroke={POS} strokeWidth={2} /></g>;
  }
};
export const Globe02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 680, cy = 450, r = 225; const ge = rp(t, 0, 0.7, EIO);
  const merid = Array.from({ length: 6 }, (_, k) => { const ph = (k / 6) * Math.PI + t * 0.45; return Math.abs(Math.cos(ph)) * r; });
  const lats = [-0.62, -0.3, 0, 0.3, 0.62];
  const orbit = (rx: number, ry: number, rot: number, a: number) => { const x = Math.cos(a) * rx, y = Math.sin(a) * ry; const c = Math.cos(rot), s = Math.sin(rot); return [cx + x * c - y * s, cy + x * s + y * c] as const; };
  const yr = count(t, b.oldest, Math.max(0.05, b.famous - b.oldest), SRC.contest.since, 1900);
  const landed = t >= b.famous; const pin = [742, 392] as const;
  return <>
    <Svg>
      <Ambient t={t} seed={51} />
      {/* back half of orbit 1 */}
      <ellipse cx={cx} cy={cy} rx={350} ry={120} transform={`rotate(-14 ${cx} ${cy})`} fill="none" stroke={W(0.35)} strokeWidth={1.8} strokeDasharray="6 10" strokeDashoffset={-t * 24} opacity={rp(t, b.later, 0.4)} />
      <ellipse cx={cx} cy={cy} rx={300} ry={330} transform={`rotate(24 ${cx} ${cy})`} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.6} strokeDasharray="4 10" strokeDashoffset={t * 20} opacity={rp(t, b.trading, 0.5)} />
      {/* globe */}
      <circle cx={cx} cy={cy} r={r} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeWidth={3.2} pathLength={1} strokeDasharray={`${ge} 1`} />
      <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke={POS} strokeWidth={14} strokeOpacity={0.08} />
      <g opacity={rp(t, 0.15, 0.5)}>
        {merid.map((rx, k) => <ellipse key={k} cx={cx} cy={cy} rx={Math.max(1, rx)} ry={r} fill="none" stroke={W(0.4)} strokeWidth={1.6} />)}
        {lats.map((l, k) => <ellipse key={k} cx={cx} cy={cy + l * r} rx={r * Math.sqrt(1 - l * l)} ry={r * Math.sqrt(1 - l * l) * 0.12} fill="none" stroke={W(0.3)} strokeWidth={1.4} />)}
      </g>
      <TickRing x={cx} y={cy} r={292} t={t} n={120} major={10} c={GOLD} e={rp(t, b.old, 0.9, EIO)} o={0.7} spin={6} />
      {/* pin (Germany) + name chip */}
      <g opacity={rp(t, b.name, 0.25)} transform={`translate(${pin[0]},${pin[1]}) scale(${sp1(t, b.name)})`}><path d="M0,0 C-20,-24 -20,-50 0,-50 C20,-50 20,-24 0,0 Z" fill={GOLD} fillOpacity={0.25} stroke={GOLD} strokeWidth={3} /><circle cy={-32} r={6} fill={GOLD} /></g>
      <line x1={pin[0]} y1={pin[1] + 6} x2={pin[0]} y2={lerp(pin[1] + 6, 760, rp(t, b.name, 0.4, EIO))} stroke={GOLD} strokeWidth={2.2} strokeDasharray="5 7" strokeDashoffset={-t * 20} opacity={rp(t, b.name, 0.2)} />
      <g opacity={rp(t, b.name, 0.25)}><Pill x={pin[0]} y={800} s={SRC.name} size={38} /></g>
      {/* orbit nodes (front) */}
      {Array.from({ length: 5 }, (_, i) => { const [x, y] = orbit(350, 120, -14 * Math.PI / 180, t * 0.55 + (i / 5) * Math.PI * 2); const e = rp(t, b.leaderboard + i * 0.08, 0.3, EZ);
        return <g key={i} opacity={e} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * e})`}><circle r={30} fill="rgba(4,9,13,0.85)" stroke={i === 3 ? GOLD : W(0.7)} strokeWidth={2.4} />{ICON(i, 34)}</g>; })}
      {Array.from({ length: 4 }, (_, i) => { const [x, y] = orbit(300, 330, 24 * Math.PI / 180, -t * 0.4 + (i / 4) * Math.PI * 2); return <circle key={i} cx={x} cy={y} r={8} fill={GOLD} opacity={rp(t, b.competition + i * 0.06, 0.3)} />; })}
      {burst(t, 0.02, cx, cy, POS, 320, 3)}{burst(t, b.leaderboard, cx, cy, "#fff", 380, 2)}{burst(t, b.planet, cx, cy, GOLD, 420, 3)}
      {ray(t, b.planet, cx, cy, GOLD, 240, 160, 24)}
      {/* right column: since 1983 + Robbins */}
      <g opacity={rp(t, b.oldest, 0.25)}><Lb x={1400} y={330} s="since" size={46} c={W(0.75)} /></g>
      <g opacity={rp(t, b.oldest, 0.2)} transform={`translate(1400,540) scale(${landed ? 0.92 + 0.08 * slam(t, b.famous) : 1})`}><Big x={0} y={0} s={String(Math.round(yr))} size={210} c={landed ? "#fff" : GOLD} /></g>
      {halo(t, b.famous, 1400, 470, GOLD, 290)}
      <g opacity={rp(t, b.robbins, 0.25)} transform={`translate(1400,660) scale(${sp1(t, b.robbins)})`}><Pill x={0} y={0} s={SRC.contest.short} size={42} bg={GOLD} /></g>
      <g opacity={rp(t, b.world, 0.25)} transform={`translate(960,120) scale(${sp1(t, b.world)})`}><Pill x={0} y={0} s={SRC.contest.name} size={46} /></g>
      
      <g opacity={rp(t, b.competition, 0.3) * 0.8}><Lb x={1400} y={790} s="oldest · most famous" size={32} c={W(0.7)} /></g>
    </Svg>
  </>;
};

// ═════════ left · the photo rides the leaderboard line, the board scrolls by — he never leaves ═════════
export const Left02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const y = 450; const ln = rp(t, 0.05, 0.6, EIO); const off = (t * 260) % 240;
  return <>
    <Svg>
      <Ambient t={t} seed={52} />
      {[-2, -1, 1, 2].map((k) => <g key={k} opacity={0.35 * rp(t, 0.05 + Math.abs(k) * 0.08, 0.3)}>
        {Array.from({ length: 8 }, (_, i) => { const x = 760 + i * 240 - off; return x > 700 && x < 1800 ? <rect key={i} x={x} y={y + k * 92 - 26} width={200} height={52} rx={26} fill="none" stroke="#fff" strokeWidth={2} /> : null; })}
      </g>)}
      <line x1={140} x2={lerp(140, 1780, ln)} y1={y} y2={y} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      <line x1={140} x2={lerp(140, 1780, ln)} y1={y} y2={y} stroke={GOLD} strokeWidth={18} strokeOpacity={0.12} />
      {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.5 + i / 6) % 1; return <circle key={i} cx={lerp(700, 1780, u)} cy={y} r={5} fill="#fff" opacity={0.8 * Math.sin(u * Math.PI) * ln} />; })}
      <g opacity={rp(t, b.never, 0.25)} transform={`translate(1240,${y}) scale(${sp1(t, b.never)})`}><Pill x={0} y={0} s="on the board" size={50} bg={GOLD} /></g>
      {/* a lock on the line at "left" */}
      <g opacity={rp(t, b.left, 0.25)} transform={`translate(1640,${y - 2}) scale(${sp1(t, b.left)})`}><rect x={-30} y={-6} width={60} height={46} rx={9} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={3.4} /><path d="M-16,-6 V-26 a16,16 0 0 1 32,0 V-6" fill="none" stroke="#fff" strokeWidth={3.4} /><circle cy={16} r={5} fill={GOLD} /></g>
      {burst(t, b.never, 560, y, GOLD, 320, 3)}{burst(t, b.left, 1640, y, "#fff", 200, 2)}
    </Svg>
    <PhotoDisc src={SRC.photos.face} t={t} at={-0.3} x={560} y={y} r={150} ring={GOLD} />
  </>;
};

// ═════════ twelve · 12 trophies stack (5-4-3), "12×" + "TOP 5" ═════════
const TROPHY = "M-30,-100 H30 V-82 C30,-52 15,-42 0,-40 C-15,-42 -30,-52 -30,-82 Z M-30,-92 C-50,-92 -50,-60 -22,-56 M30,-92 C50,-92 50,-60 22,-56 M0,-40 V-18 M-24,-18 H24 V0 H-24 Z";
export const Twelve02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rows = [5, 4, 3]; const slots: [number, number][] = []; rows.forEach((n, r) => { for (let i = 0; i < n; i++) slots.push([620 + (i - (n - 1) / 2) * 118, 780 - r * 128]); });
  const at = slots.map((_, i) => b.five - 0.2 + i * 0.08); const lit = slots.filter((_, i) => t >= at[i]).length;
  return <>
    <Svg>
      <Ambient t={t} seed={53} />
      <line x1={300} x2={940} y1={784} y2={784} stroke={W(0.5)} strokeWidth={2.4} pathLength={1} strokeDasharray={`${rp(t, 0, 0.4)} 1`} />
      {slots.map(([x, y], i) => { const e = rp(t, at[i], 0.22, EZ); if (e <= 0) return null; return <g key={i} transform={`translate(${x},${y - 70 * (1 - e)}) scale(1.05)`} opacity={c01(e * 1.5)}>
        <path d={TROPHY} fill={GOLD} fillOpacity={0.12 + 0.06 * Math.sin(t * 3 + i)} stroke={GOLD} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        {e < 1 && <circle cy={-60} r={30 + 50 * e} fill="none" stroke={GOLD} strokeOpacity={0.6 * (1 - e)} strokeWidth={2} />}
      </g>; })}
      {/* small tally under the pyramid */}
      <g opacity={rp(t, b.five, 0.3) * 0.8}><Lb x={620} y={850} s={`${lit} / ${SRC.topFive}`} size={34} c={W(0.7)} /></g>
      <TickRing x={1380} y={520} r={290} t={t} n={120} major={10} c={GOLD} e={rp(t, b.twelve - 0.1, 0.5, EIO)} o={0.6} spin={12} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2 + t * 0.2; const k = rp(t, at[i], 0.2); return <circle key={i} cx={1380 + Math.cos(a) * 320} cy={520 + Math.sin(a) * 320} r={7} fill={GOLD} opacity={k} />; })}
      <g opacity={rp(t, b.twelve, 0.15)} transform={`translate(1380,620) scale(${sp(t, b.twelve)})`}><Big x={0} y={0} s={`${SRC.topFive}×`} size={300} c="#fff" /></g>
      <g opacity={rp(t, 0, 0.2)} transform={`translate(1380,160) scale(${sp1(t, 0.02)})`}><Pill x={0} y={0} s="TOP 5" size={60} bg={GOLD} /></g>
      {burst(t, 0.02, 1380, 160, GOLD, 220, 2)}{burst(t, b.five, 620, 600, GOLD, 360, 3)}
      {halo(t, b.twelve, 1380, 520, "#fff", 300)}{ray(t, b.twelve, 1380, 520, GOLD, 300, 140, 24)}{halo(t, b.times, 1380, 520, GOLD, 320)}
      <g opacity={rp(t, b.times, 0.25)}><Lb x={1380} y={760} s="top five · 12 times" size={36} c={W(0.75)} /></g>
    </Svg>
    <Badge t={t} />
  </>;
};

// ═════════ now · the 2026 board (interim): 5 rows, Nill 305.1% (holds) ═════════
export const Board02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const rows = SRC.board2026; const sc = 2.6; const x0 = 640; const rowY = (i: number) => 340 + i * 104;
  const v = count(t, b.hit, Math.max(0.05, b.place - b.hit), rows[0].pct); const landed = t >= b.place;
  const up = rp(t, b.up, 0.5, EIO);
  return <>
    <Svg>
      <Ambient t={t} seed={54} />
      <rect x={100} y={240} width={1720} height={560} rx={22} fill="rgba(4,9,13,0.35)" stroke={W(0.3)} strokeWidth={2} pathLength={1} strokeDasharray={`${rp(t, 0, 0.6, EIO)} 1`} />
      <g opacity={rp(t, 0.05, 0.3)}><Lb x={960} y={208} s={SRC.boardTitle} size={36} c={W(0.85)} /></g>
      <line x1={x0} x2={x0} y1={290} y2={770} stroke={W(0.25)} strokeWidth={1.6} />
      {rows.map((r, i) => { const e = rp(t, 0.1 + i * 0.12, 0.35, EZ); const hero = i === 0; const bw = hero ? sc * v : sc * r.pct * e; const y = rowY(i);
        return <g key={i} opacity={hero ? c01(e * 2) : e * 0.45}>
          {hero && <rect x={112} y={y - 44} width={1696} height={88} rx={16} fill={GOLD} fillOpacity={0.08 + 0.03 * Math.sin(t * 3)} stroke={GOLD} strokeWidth={2.6} />}
          <circle cx={170} cy={y} r={27} fill="none" stroke={hero ? GOLD : W(0.7)} strokeWidth={2.6} /><Lb x={170} y={y + 11} s={String(r.rank)} size={32} c={hero ? GOLD : "#fff"} />
          <Lb x={228} y={y + 12} s={r.name} size={hero ? 38 : 34} c="#fff" a="start" w={hero ? 500 : 400} />
          <rect x={x0} y={y - 22} width={Math.max(2, bw)} height={44} rx={6} fill={hero ? POS : "#fff"} fillOpacity={hero ? 0.3 : 0.2} stroke={hero ? POS : "#fff"} strokeWidth={hero ? 3.2 : 2} />
          {!hero && <Lb x={x0 + Math.max(2, bw) + 16} y={y + 11} s={`${r.pct}%`} size={32} c="#fff" a="start" />}
          <Lb x={1770} y={y + 11} s={r.cc} size={30} c={hero ? GOLD : "#fff"} />
        </g>; })}
      {Array.from({ length: 5 }, (_, j) => { const u = (t * 0.6 + j / 5) % 1; const bw = sc * v; return bw > 30 ? <circle key={j} cx={x0 + u * bw} cy={rowY(0) + 10 * Math.sin(j * 2 + t * 3)} r={4} fill="#fff" opacity={0.7 * Math.sin(u * Math.PI)} /> : null; })}
      <g transform={`translate(${x0 + sc * v + 24},${rowY(0) + 26}) scale(${landed ? 0.92 + 0.08 * slam(t, b.place) : 1})`} opacity={rp(t, b.hit - 0.1, 0.25)}><Big x={0} y={0} s={`${v.toFixed(1)}%`} size={76} c={landed ? "#fff" : POS} a="start" /></g>
      {halo(t, b.place, x0 + sc * rows[0].pct + 150, rowY(0), GOLD, 160, 120)}
      {burst(t, b.first, 170, rowY(0), GOLD, 160, 3)}
      {/* hand-off: on "up" a mint arrow lifts off the bar */}
      {up > 0 && <g opacity={up * (1 - rp(t, b.up + 0.7, 0.3))}><path d={`M${x0 + sc * rows[0].pct - 40},${rowY(0) - 30} L${x0 + sc * rows[0].pct - 40},${rowY(0) - 30 - 220 * up}`} stroke={POS} strokeWidth={6} strokeLinecap="round" /><path d={`M${x0 + sc * rows[0].pct - 62},${rowY(0) - 8 - 220 * up} L${x0 + sc * rows[0].pct - 40},${rowY(0) - 34 - 220 * up} L${x0 + sc * rows[0].pct - 18},${rowY(0) - 8 - 220 * up}`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {/* the "12×" flew here from the trophies */}
      <g transform={`translate(1660,110) scale(${sp1(t, 0.02)})`}><Pill x={0} y={0} s={`TOP 5 · ${SRC.topFive}×`} size={38} bg={GOLD} /></g>
    </Svg>
    <Badge t={t} y={120} x={150} r={66} />
  </>;
};

// ═════════ pct / heard · giant "300%" (spoken round number) + three 100% laps, slams again on "Yes." ═════════
export const Pct02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960; const sx = shake(t, b.yes, 26) + shake(t, b.three2, 12);
  const k = (t >= b.yes ? 0.9 + 0.1 * slam(t, b.yes) : sp(t, b.three)) * (1 + 0.012 * Math.sin(t * 3));
  const laps = [b.three, b.hundred, b.percent]; const laps2 = [b.three2, b.hundred2, b.percent2];
  return <Svg>
    <Ambient t={t} seed={55} />
    <TickRing x={cx} y={455} r={470} t={t} n={180} major={15} c={POS} o={0.45 * rp(t, 0, 0.4)} spin={t >= b.yes ? 20 : 8} />
    <circle cx={cx} cy={455} r={420 + 8 * Math.sin(t * 2)} fill="none" stroke={W(0.25)} strokeWidth={1.6} strokeDasharray="8 12" strokeDashoffset={-t * 30} />
    {[0, 1, 2, 3].map((j) => { const a = t * (t >= b.yes ? 2.4 : 1.2) + j * 1.571; return <circle key={j} cx={cx + Math.cos(a) * 470} cy={455 + Math.sin(a) * 470} r={8} fill={j % 2 ? GOLD : POS} />; })}
    <g opacity={rp(t, 0, 0.25) * 0.8}><Lb x={cx} y={250} s="around" size={50} c={W(0.75)} /></g>
    <g transform={`translate(${cx + sx},620) scale(${k})`} opacity={t >= b.three ? 1 : 0}><Big x={0} y={0} s={`${SRC.spokenPct}%`} size={400} c={POS} /></g>
    {laps.map((a, i) => { const e = rp(t, a, 0.35, EIO); const e2 = rp(t, laps2[i], 0.35, EIO); const x = cx - 110 + i * 110; const y = 790;
      return <g key={i}>
        <circle cx={x} cy={y} r={34} fill="none" stroke={W(0.3)} strokeWidth={3} />
        <circle cx={x} cy={y} r={34} fill="none" stroke={t >= laps2[i] ? GOLD : POS} strokeWidth={6} pathLength={1} strokeDasharray={`${t >= laps2[i] ? e2 : e} 1`} transform={`rotate(-90 ${x} ${y})`} strokeLinecap="round" />
        <circle cx={x} cy={y} r={8} fill={t >= laps2[i] ? GOLD : POS} opacity={e} />
      </g>; })}
    {halo(t, b.three, cx, 470, POS, 440)}{ray(t, b.three, cx, 470, POS, 450, 160, 28)}
    {halo(t, b.yes, cx, 470, "#fff", 440, 260)}{ray(t, b.yes, cx, 470, GOLD, 450, 180, 32)}{halo(t, b.yes + 0.25, cx, 470, GOLD, 440, 220)}
    {halo(t, b.three2, cx, 470, POS, 440, 200, 2)}{halo(t, b.percent2, cx, 470, GOLD, 440, 200, 2)}
  </Svg>;
};

// ═════════ hour / phone / done · 24-tick day ring, ONE morning hour lit, "1 h"; phone + 1–2 trades + trip arc; ring closes ✓ ═════════
export const Hour02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 600, cy = 450, r = 240; const H = 7; const a0 = -Math.PI / 2 + ((H + 0.5) / 24) * Math.PI * 2; const hit = rp(t, b.hour, 0.3, EZ);
  const fast = rp(t, b.expects, 0.2) * (1 - rp(t, b.one, 0.3)); const swp = -Math.PI / 2 + t * (1.2 + 6 * fast);
  const dimRest = rp(t, b.enough, 0.5); const close = rp(t, b.then, 1.0, EIO); const over = rp(t, b.over, 0.35, EZ);
  const ph = rp(t, b.phone, 0.45, EZ); const phoneO = ph * (1 - rp(t, b.over, 0.3)); const buzz = t >= b.phonew && t < b.phonew + 0.4 ? Math.sin((t - b.phonew) * 80) * 6 : 0;
  const trip = rp(t, b.sometimes, 0.7, EIO); const plane = rp(t, b.trip, 1.0, EIO);
  const arc = (u: number) => { const p0 = [1180, 740], p1 = [1300, 80], p2 = [1720, 120], p3 = [1760, 700]; const v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]] as const; };
  const pa = arc(plane);
  const wedge = (ri: number, ro: number, a: number, w: number) => `M${cx + Math.cos(a - w) * ri},${cy + Math.sin(a - w) * ri} A${ri},${ri} 0 0 1 ${cx + Math.cos(a + w) * ri},${cy + Math.sin(a + w) * ri} L${cx + Math.cos(a + w) * ro},${cy + Math.sin(a + w) * ro} A${ro},${ro} 0 0 0 ${cx + Math.cos(a - w) * ro},${cy + Math.sin(a - w) * ro} Z`;
  return <>
    <Svg>
      <Ambient t={t} seed={56} />
      <circle cx={cx} cy={cy} r={r} fill="rgba(4,9,13,0.35)" stroke={W(0.3)} strokeWidth={2} pathLength={1} strokeDasharray={`${rp(t, 0, 0.5, EIO)} 1`} />
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2 - Math.PI / 2; const e = rp(t, 0.02 + i * 0.015, 0.2); const on = i === H; const ro = r + 16, ri = r - (i % 6 === 0 ? 34 : 20);
        return <line key={i} x1={cx + Math.cos(a) * ri} y1={cy + Math.sin(a) * ri} x2={cx + Math.cos(a) * ro} y2={cy + Math.sin(a) * ro} stroke={on && hit > 0 ? GOLD : "#fff"} strokeOpacity={on && hit > 0 ? 1 : 0.55 * (1 - 0.6 * dimRest)} strokeWidth={on && hit > 0 ? 7 : 3} opacity={e} strokeLinecap="round" />; })}
      <path d={wedge(r - 46, r + 16, a0, 0.13)} fill={GOLD} fillOpacity={0.55 * hit} />
      {/* the rest of the day closes as one dim arc on "then" */}
      <circle cx={cx} cy={cy} r={r + 34} fill="none" stroke={W(0.6)} strokeWidth={4} pathLength={1} strokeDasharray={`${close} 1`} transform={`rotate(${(a0 + 0.13) * 180 / Math.PI} ${cx} ${cy})`} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + Math.cos(swp) * (r - 60)} y2={cy + Math.sin(swp) * (r - 60)} stroke={POS} strokeWidth={3} strokeLinecap="round" opacity={0.6 * (1 - rp(t, b.one, 0.3))} />
      {/* sunrise at the lit hour (morning) */}
      <g opacity={rp(t, b.morning, 0.3)} transform={`translate(${cx + Math.cos(a0) * (r + 90)},${cy + Math.sin(a0) * (r + 90)})`}>
        <path d="M-34,0 A34,34 0 0 1 34,0" fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3} /><line x1={-50} x2={50} y1={0} y2={0} stroke={GOLD} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((i) => { const a = Math.PI + (i + 0.5) * (Math.PI / 5); const l = 10 + 4 * Math.sin(t * 5 + i); return <line key={i} x1={Math.cos(a) * 44} y1={Math.sin(a) * 44} x2={Math.cos(a) * (44 + l)} y2={Math.sin(a) * (44 + l)} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />; })}
      </g>
      <g opacity={rp(t, b.one, 0.15)} transform={`translate(${cx},${cy + 62}) scale(${sp(t, b.one)})`}><Big x={0} y={0} s={`${SRC.day.hours} h`} size={180} c="#fff" /></g>
      {halo(t, b.one, cx, cy, "#fff", 140, 200, 2)}{burst(t, b.hour, cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, GOLD, 220, 3)}{halo(t, b.enough, cx, cy, GOLD, 260)}
      <g opacity={rp(t, b.morning, 0.3)}><Pill x={cx} y={790} s="morning" size={44} bg={GOLD} /></g>
      {/* "nobody expects": a ring of small question dots spins round the day */}
      <g opacity={vis(t, b.nobody, b.one)}>{Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + t * 0.9; return <text key={i} x={cx + Math.cos(a) * (r + 80)} y={cy + Math.sin(a) * (r + 80) + 12} textAnchor="middle" fontFamily={display} fontSize={34} fill={C.peach} opacity={0.75}>?</text>; })}</g>
      {/* phone */}
      <g opacity={phoneO} transform={`translate(${1400 + buzz},${450 + 40 * (1 - ph)})`}>
        <rect x={-130} y={-230} width={260} height={460} rx={36} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.4} />
        <rect x={-108} y={-190} width={216} height={370} rx={12} fill="none" stroke={W(0.3)} strokeWidth={1.6} />
        <line x1={-30} x2={30} y1={-212} y2={-212} stroke={W(0.6)} strokeWidth={3} strokeLinecap="round" />
        <path d="M-90,120 L-50,60 L-20,90 L20,10 L50,40 L90,-60" fill="none" stroke={W(0.55)} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, b.phone, 0.6)} 1`} />
        {[[b.phone, -20, 90], [b.two, 50, 40]].map(([at, x, y], i) => { const e = rp(t, at, 0.3, EZ); return <g key={i} opacity={e}><circle cx={x} cy={y} r={14 * e} fill={POS} /><circle cx={x} cy={y} r={14 + 26 * e} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - e) + 0.15} strokeWidth={2} /></g>; })}
      </g>
      <g opacity={rp(t, b.trades, 0.25) * (1 - rp(t, b.over, 0.3))}><Pill x={1400} y={790} s={`${SRC.day.trades} trades`} size={44} /></g>
      {/* trip: dashed travel arc + a plane dot */}
      <g opacity={trip * (1 - rp(t, b.over, 0.3))}>
        <path d="M1180,740 C1300,80 1720,120 1760,700" fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="8 10" strokeDashoffset={-t * 30} pathLength={1} />
        {t >= b.trip && <g transform={`translate(${pa[0]},${pa[1]})`}><circle r={11} fill={GOLD} /><circle r={24} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} /></g>}
      </g>
      {/* done: ✓ where the phone was */}
      <g opacity={over} transform={`translate(1400,430) scale(${sp(t, b.over) || 1})`}>
        <circle r={150} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={4} />
        <path d="M-66,4 L-18,52 L72,-52" fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, b.over + 0.1, 0.35, EIO)} 1`} />
      </g>
      <g opacity={rp(t, b.day, 0.3) * 0.8}><Lb x={1400} y={680} s="day over" size={40} c={W(0.8)} /></g>
      {burst(t, b.over, 1400, 430, POS, 300, 3)}{burst(t, b.phone, 1380, 540, POS, 200, 2)}{burst(t, b.two, 1450, 490, POS, 200, 2)}{halo(t, b.then, cx, cy, "#fff", 280, 200, 2)}
    </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - rp(t, b.phone, 0.3) }}><PhotoDisc src={SRC.photos.face} t={t} at={b.says - 0.1} x={1400} y={420} r={130} ring={GOLD} /></div>
  </>;
};

// ═════════ two / see · two blank letter tiles "?" + "simple"; the zigzag (push → sideways in GOLD boxes) under an opening eye; ends on "?" ═════════
const ZIG = [[260, 760], [320, 690], [380, 750], [440, 690], [500, 750], [560, 690], [620, 730], [760, 520], [900, 360], [960, 430], [1020, 360], [1080, 430], [1140, 360], [1200, 430], [1260, 360], [1320, 420]] as const;
export const Two02: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const N = 22; const col = rp(t, b.starts, 0.4, EIO);
  const up = rp(t, b.see0, 0.6, EIO); // tiles lift to the top
  const tile = (x0: number, at: number, i: number) => { const e = rp(t, at, 0.35, EZ); if (e <= 0) return null; const x = lerp(x0, 960 + (i ? 1 : -1) * 90, up), y = lerp(380, 150, up), s = lerp(1, 0.42, up);
    return <g key={i} transform={`translate(${x},${y}) scale(${s * (t >= at ? 0.9 + 0.1 * slam(t, at) : 1)})`} opacity={c01(e * 2)}>
      <rect x={-130} y={-160} width={260} height={320} rx={22} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={4} />
      <rect x={-130} y={-160} width={260} height={320} rx={22} fill="none" stroke={i ? C.peach : "#fff"} strokeWidth={16} strokeOpacity={0.1} />
      <text y={70} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={200} fill={i ? C.peach : "#fff"} opacity={0.85}>?</text>
    </g>; };
  const zd = rp(t, b.see0 + 0.05, 1.1, EIO); const zk = Math.max(2, Math.round(ZIG.length * zd)); const zp = ZIG.slice(0, zk).map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1] + 5 * Math.sin(t * 2 + i)}`).join(" ");
  const box1 = rp(t, b.them1, 0.35, EZ), box2 = rp(t, b.cant, 0.35, EZ); const eye = rp(t, b.seew, 0.6, EIO);
  const blink = t >= b.unsee && t < b.unsee + 0.3 ? Math.sin(((t - b.unsee) / 0.3) * Math.PI) : 0; const eo = eye * (1 - blink);
  const dimZ = 1 - 0.55 * rp(t, b.them2, 0.4); const q = b.them2;
  return <Svg>
    <Ambient t={t} seed={57} />
    {/* the "whole strategy": a busy network that collapses on "starts" */}
    <g opacity={rp(t, 0, 0.3) * (1 - col)}>
      {Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 + t * 0.5; const R = 300 * (1 - 0.9 * col); const q2 = ((i + 7) % N) / N * Math.PI * 2 + t * 0.5; const lk = rp(t, b.strategy, 0.5);
        return <g key={i}><line x1={960 + Math.cos(a) * R} y1={430 + Math.sin(a) * R} x2={lerp(960 + Math.cos(a) * R, 960 + Math.cos(q2) * R, lk)} y2={lerp(430 + Math.sin(a) * R, 430 + Math.sin(q2) * R, lk)} stroke={POS} strokeOpacity={0.3} strokeWidth={1.4} /><circle cx={960 + Math.cos(a) * R} cy={430 + Math.sin(a) * R} r={6} fill="#fff" opacity={0.8} /></g>; })}
      <circle cx={960} cy={430} r={300} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="8 10" strokeDashoffset={-t * 20} />
    </g>
    {burst(t, b.starts + 0.3, 960, 430, POS, 300, 3)}
    {tile(760, b.two, 0)}{tile(1160, b.letters, 1)}
    {burst(t, b.two, 760, 380, "#fff", 260, 2)}{burst(t, b.letters, 1160, 380, C.peach, 260, 2)}
    <g opacity={vis(t, b.letters + 0.25, b.see0)} transform={`translate(960,690) scale(${sp1(t, b.letters + 0.25)})`}><Pill x={0} y={0} s="simple" size={52} bg={GOLD} /></g>
    {/* the zigzag: sideways (box) → push up → sideways (box) */}
    <g opacity={rp(t, b.see0, 0.3) * dimZ}>
      <g opacity={box1}><rect x={240} y={665} width={410} height={115} rx={8} fill={GOLD} fillOpacity={0.06} stroke={GOLD} strokeWidth={3} strokeDasharray="14 9" strokeDashoffset={-t * 18} /></g>
      <g opacity={box2}><rect x={880} y={335} width={470} height={120} rx={8} fill={GOLD} fillOpacity={0.06} stroke={GOLD} strokeWidth={3} strokeDasharray="14 9" strokeDashoffset={-t * 18} /></g>
      <path d={zp} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />
      <path d={zp} fill="none" stroke={POS} strokeWidth={14} strokeOpacity={0.1} strokeLinejoin="round" />
      {zd > 0 && zd < 1 && <circle cx={ZIG[zk - 1][0]} cy={ZIG[zk - 1][1]} r={9} fill={GOLD} />}
    </g>
    {burst(t, b.them1, 445, 720, GOLD, 240, 2)}{burst(t, b.cant, 1115, 395, GOLD, 260, 2)}
    {/* the eye opening over it */}
    <g opacity={eo * (1 - 0.5 * rp(t, b.them2, 0.4))}>
      <path d={`M180,560 Q960,${560 - 420 * eo} 1740,560 Q960,${560 + 420 * eo} 180,560 Z`} fill="none" stroke={W(0.6)} strokeWidth={3} />
      <circle cx={960} cy={560} r={170 * eo} fill="none" stroke={C.peach} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={t * 24} />
    </g>
    {burst(t, b.seew, 960, 560, "#fff", 500, 2)}{burst(t, b.unsee, 960, 560, C.peach, 420, 3)}
    <QMark t={t} at={q} x={960} y={560} size={300} fs={false} />
    {burst(t, q, 960, 560, C.peach, 380, 3)}
  </Svg>;
};
