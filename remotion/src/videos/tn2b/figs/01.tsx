// TN2 v2 · 01_cold — the PERSON first (16.6 s). ONE continuous spec with internal beats (so the photo badge travels, never pops).
// Every event sits on a spoken word (times come from acts/W01 via cues.json words). Only SRC figures: 16 h; labels from SRC.life.
import React from "react";
import { PhotoDisc, NamePlate, Svg, Ambient, Lb, Big, Pill, W, count, TickRing, slam, shake, Rings, Rays } from "../kit";
import { rp, lerp, c01, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { SRC } from "../data";

export type B1 = Record<string, number>;
/** visible window: fades in at a, out at b (b > a). */
const vis = (t: number, a: number, b: number, din = 0.3, dout = 0.35) => rp(t, a, din) * (1 - rp(t, b, dout));
const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => (t >= at && t < at + 1.0 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null);
const ray = (t: number, at: number, x: number, y: number, c: string, r0 = 60, r1 = 160, n = 18) => (t >= at && t < at + 0.7 ? <Rays x={x} y={y} t={t} at={at} c={c} n={n} r0={r0} r1={r1} /> : null);
const sp = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 0);

// ───────── book spines (origin = baseline centre) ─────────
const SPINES = [{ x: -150, h: 360, w: 116 }, { x: 0, h: 300, w: 104 }, { x: 150, h: 410, w: 124 }];
const Books: React.FC<{ t: number; b: B1 }> = ({ t, b }) => {
  const ap = [b.book + 0.05, b.life, b.bound];
  const st = rp(t, b.bound, 1.0, EIO); const rib = rp(t, b.books - 0.05, 0.55, EIO);
  const thread = "M-230,-170 C-190,-230 -120,-110 -75,-170 S20,-120 75,-180 S180,-120 230,-170";
  const u = c01(st);
  return <g>
    <line x1={-300} x2={300} y1={0} y2={0} stroke={W(0.55)} strokeWidth={3} pathLength={1} strokeDasharray={`${rp(t, b.book, 0.5)} 1`} />
    {SPINES.map((s, i) => { const e = rp(t, ap[i], 0.45, EZ); const hh = s.h * e; return <g key={i} opacity={c01(e * 2)}>
      <rect x={s.x - s.w / 2} y={-hh} width={s.w} height={hh} rx={8} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3.4} />
      {e > 0.6 && [36, 64, s.h - 64, s.h - 36].map((y, j) => <line key={j} x1={s.x - s.w / 2} x2={s.x + s.w / 2} y1={-y} y2={-y} stroke={j % 3 ? W(0.45) : GOLD} strokeWidth={j % 3 ? 2 : 3.4} strokeDasharray={j % 3 ? "6 8" : undefined} strokeDashoffset={-t * 10} />)}
      {e > 0.6 && <rect x={s.x - 24} y={-s.h / 2 - 50} width={48} height={100} rx={4} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 6" strokeDashoffset={t * 8} />}
    </g>; })}
    <path d={thread} fill="none" stroke={C.peach} strokeWidth={3.4} strokeLinecap="round" pathLength={1} strokeDasharray={`${st} 1`} />
    {u > 0 && u < 1 && <circle cx={lerp(-230, 230, u)} cy={-170 - 30 * Math.sin(u * 12)} r={9} fill={C.peach} />}
    <path d="M150,-410 C110,-300 200,-200 160,-60 C150,-20 175,10 165,60" fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${rib} 1`} />
    <path d="M150,-410 C110,-300 200,-200 160,-60 C150,-20 175,10 165,60" fill="none" stroke={GOLD} strokeWidth={26} strokeOpacity={0.12} strokeLinecap="round" pathLength={1} strokeDasharray={`${rib} 1`} />
  </g>;
};

// ───────── small-town skyline (baseline y = 760) ─────────
const HOUSES = [{ x: 440, w: 90, h: 100 }, { x: 540, w: 70, h: 130 }, { x: 625, w: 60, h: 200, spire: true }, { x: 700, w: 100, h: 90 }, { x: 815, w: 80, h: 120 }];
const Town: React.FC<{ t: number; b: B1 }> = ({ t, b }) => {
  const by = 760; const e = rp(t, b.business, 1.1, EIO); const lit = rp(t, b.townw, 0.4);
  const d = HOUSES.map((h) => h.spire ? `M${h.x},${by} V${by - h.h * 0.55} L${h.x + h.w / 2},${by - h.h} L${h.x + h.w},${by - h.h * 0.55} V${by}` : `M${h.x},${by} V${by - h.h * 0.7} L${h.x + h.w / 2},${by - h.h} L${h.x + h.w},${by - h.h * 0.7} V${by}`).join(" ");
  return <g>
    <line x1={400} x2={920} y1={by} y2={by} stroke={W(0.5)} strokeWidth={2.4} pathLength={1} strokeDasharray={`${e} 1`} />
    <path d={d} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${e} 1`} />
    {HOUSES.map((h, i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={h.x + h.w * (0.2 + j * 0.38)} y={by - h.h * 0.45} width={h.w * 0.2} height={h.w * 0.2} fill={GOLD} opacity={lit * (0.55 + 0.45 * Math.sin(t * 3 + i * 1.7 + j))} />))}
    {/* pin = Germany */}
    <g opacity={rp(t, b.germany, 0.3)} transform={`translate(880,${618 + 6 * Math.sin(t * 3)}) scale(${sp(t, b.germany) || 1})`}>
      <path d="M0,0 C-26,-30 -26,-62 0,-62 C26,-62 26,-30 0,0 Z" fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={3.4} /><circle cy={-40} r={8} fill={C.peach} />
    </g>
  </g>;
};

// ───────── calendar of days, each with a 16-of-24 h arc ─────────
const Calendar: React.FC<{ t: number; b: B1 }> = ({ t, b }) => {
  const x0 = 1130, y0 = 300, cw = 88, ch = 84; const frame = rp(t, b.sixteen - 0.1, 0.4, EZ);
  return <g opacity={frame}>
    <rect x={x0 - 14} y={y0 - 14} width={7 * cw + 28} height={5 * ch + 28} rx={16} fill="rgba(4,9,13,0.4)" stroke={W(0.4)} strokeWidth={2} pathLength={1} strokeDasharray={`${frame} 1`} />
    {Array.from({ length: 35 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7); const cx = x0 + c * cw + cw / 2, cy = y0 + r * ch + ch / 2; const f = rp(t, b.sixteen + 0.05 + i * 0.035, 0.3, EZ); const R = 25;
      const a0 = -Math.PI / 2, a1 = a0 + (16 / 24) * Math.PI * 2 * f; const big = a1 - a0 > Math.PI ? 1 : 0;
      return <g key={i}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeWidth={2} />
        {f > 0.01 && <path d={`M${cx},${cy - R} A${R},${R} 0 ${big} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />}
        {f >= 1 && <circle cx={cx} cy={cy} r={4} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />}
      </g>; })}
    <g opacity={rp(t, b.day, 0.3)}><Lb x={x0 + 3.5 * cw} y={y0 - 36} s="a day, every day" size={32} c={W(0.75)} /></g>
  </g>;
};

// ───────── rising price line (the trader) ─────────
const PRICE = [[240, 700], [340, 660], [420, 690], [520, 600], [600, 630], [700, 540], [780, 575], [880, 470], [960, 500], [1080, 400], [1160, 430], [1280, 330], [1360, 360], [1480, 260], [1560, 285], [1680, 190]] as const;
const Trader: React.FC<{ t: number; b: B1 }> = ({ t, b }) => {
  const m = rp(t, b.become, 0.6, EIO); const dr = rp(t, b.all, 0.35, EZ);
  const pts = PRICE.map(([x, y]) => [x, lerp(540, y, m)] as const);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const end = pts[pts.length - 1];
  return <g>
    <path d={d} fill="none" stroke={POS} strokeWidth={14} strokeOpacity={0.12} strokeLinejoin="round" pathLength={1} strokeDasharray={`${dr} 1`} />
    <path d={d} fill="none" stroke={m > 0.3 ? POS : "#fff"} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${dr} 1`} />
    {m > 0 && Array.from({ length: 5 }, (_, j) => { const u = (t * 0.35 + j / 5) % 1; const k = Math.floor(u * (pts.length - 1)); const f = u * (pts.length - 1) - k; const p = pts[k], q = pts[k + 1];
      return <circle key={j} cx={lerp(p[0], q[0], f)} cy={lerp(p[1], q[1], f)} r={5} fill="#fff" opacity={0.8 * m * Math.sin(u * Math.PI)} />; })}
    <g opacity={m} transform={`translate(${end[0]},${end[1]}) rotate(-50)`}><path d="M-22,-16 L6,0 L-22,16" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    <circle cx={end[0]} cy={end[1]} r={10 + 4 * Math.sin(t * 5)} fill={POS} opacity={m} />
  </g>;
};

// ───────── roulette wheel (casino) ─────────
const Wheel: React.FC<{ t: number; at: number; drop: number; x: number; y: number; r: number }> = ({ t, at, drop, x, y, r }) => {
  const e = rp(t, at, 0.5, EZ); const rot = (t - at) * 70; const N = 18; const dp = rp(t, drop, 0.9, EIO);
  const ba = -(t - at) * 4.2 * (1 - 0.6 * dp); const br = lerp(r * 0.9, r * 0.6, dp);
  return <g opacity={e} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e})`}>
    <circle r={r} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeWidth={3.4} />
    <circle r={r * 1.08} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="3 8" strokeDashoffset={-t * 20} />
    <g transform={`rotate(${rot})`}>
      <circle r={r * 0.72} fill="none" stroke={W(0.7)} strokeWidth={2.4} />
      {Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2; return <g key={i}>
        <line x1={Math.cos(a) * r * 0.72} y1={Math.sin(a) * r * 0.72} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={W(0.55)} strokeWidth={2} />
        <circle cx={Math.cos(a + Math.PI / N) * r * 0.86} cy={Math.sin(a + Math.PI / N) * r * 0.86} r={r * 0.045} fill={i % 2 ? C.peach : "none"} stroke={i % 2 ? "none" : W(0.6)} strokeWidth={1.6} />
      </g>; })}
      <circle r={r * 0.3} fill="none" stroke={GOLD} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 2) * r * 0.3} y2={Math.sin(i * Math.PI / 2) * r * 0.3} stroke={GOLD} strokeWidth={3} />)}
    </g>
    <circle cx={Math.cos(ba) * br} cy={Math.sin(ba) * br} r={r * 0.06} fill="#fff" />
  </g>;
};

// ───────── two dice tumbling (gambling) ─────────
const Die: React.FC<{ t: number; at: number; land: number; x: number; y: number; s: number; pips: number; seed: number }> = ({ t, at, land, x, y, s, pips, seed }) => {
  const e = rp(t, at, 0.3, EZ); const span = Math.max(0.1, land - at); const u = c01((t - at) / span);
  const rot = (1 - u) * (1 - u) * 520 * (seed % 2 ? 1 : -1) + 8 * Math.sin(t * 2 + seed) * u; const hop = -Math.abs(Math.sin(u * Math.PI * 3)) * 120 * (1 - u);
  const P: Record<number, [number, number][]> = { 3: [[-0.25, -0.25], [0, 0], [0.25, 0.25]], 5: [[-0.25, -0.25], [0.25, -0.25], [0, 0], [-0.25, 0.25], [0.25, 0.25]] };
  return <g opacity={e} transform={`translate(${x + (1 - u) * 160 * (seed % 2 ? 1 : -1)},${y + hop}) rotate(${rot})`}>
    <rect x={-s / 2 + 14} y={-s / 2 - 14} width={s} height={s} rx={s * 0.18} fill="none" stroke={W(0.35)} strokeWidth={2} />
    <line x1={-s / 2 + s * 0.1} y1={-s / 2} x2={-s / 2 + 14 + s * 0.1} y2={-s / 2 - 14} stroke={W(0.35)} strokeWidth={2} />
    <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.18} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3.4} />
    {(P[pips] ?? []).map((p, i) => <circle key={i} cx={p[0] * s * 1.3} cy={p[1] * s * 1.3} r={s * 0.07} fill={i === 1 ? GOLD : "#fff"} />)}
  </g>;
};

export const Cold01: React.FC<{ t: number; b: B1 }> = ({ t, b }) => {
  // phases
  const toCorner = rp(t, b.book, 0.7, EIO);
  const townIn = rp(t, b.town, 0.6, EIO);
  const col = rp(t, b.all, 0.45, EIO); // collapse of the town/calendar into the line
  const toMini = rp(t, b.parentsCue, 0.4, EIO); // trader line shrinks to the middle
  // photo travels big → corner badge
  const px = lerp(600, 150, toCorner), py = lerp(450, 150, toCorner), pr = lerp(290, 82, toCorner);
  // books: centre → small "shop" at the left of the skyline
  const bx = lerp(1000, 330, townIn), by = lerp(720, 760, townIn), bs = lerp(1, 0.36, townIn);
  const nameO = 1 - rp(t, b.book, 0.35);
  const sixteen = count(t, b.sixteen, Math.max(0.05, b.hours - b.sixteen), SRC.life.hours);
  const lineO = vis(t, b.all, 99);
  const stampSold = sp(t, b.sold);
  const called = sp(t, b.said); const calledK = t >= b.called ? 0.9 + 0.1 * slam(t, b.called) : 1;
  const sx = shake(t, b.called, 14) + shake(t, b.sold, 10);
  return <>
    <Svg>
      <Ambient t={t} seed={41} />
      {/* beat 1 · who: rings behind the photo */}
      <g opacity={1 - toCorner}>
        <TickRing x={600} y={450} r={380} t={t} n={120} major={10} c={GOLD} o={0.55 * rp(t, 0.05, 0.4)} spin={10} />
        <circle cx={600} cy={450} r={420 + 6 * Math.sin(t * 2.4)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={1.6} strokeDasharray="10 12" strokeDashoffset={-t * 30} />
        {[0, 1, 2].map((j) => { const a = t * 1.5 + j * 2.09; return <circle key={j} cx={600 + Math.cos(a) * 420} cy={450 + Math.sin(a) * 420} r={8} fill={j ? "#fff" : GOLD} opacity={0.85 * rp(t, 0.1, 0.3)} />; })}
        {/* name underline */}
        <line x1={1080} x2={lerp(1080, 1600, rp(t, b.nill, 0.45, EIO))} y1={500} y2={500} stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={rp(t, b.nill, 0.1) * nameO} />
      </g>
      {ray(t, 0.02, 600, 450, GOLD, 300, 140, 24)}
      {burst(t, b.patrick, 1340, 430, "#fff", 300, 3)}
      {burst(t, b.nill, 600, 450, GOLD, 420, 3)}
      {/* role chip under the name (on "is") */}
      <g opacity={rp(t, b.is, 0.3) * nameO}><Lb x={1340} y={580} s={SRC.country} size={40} c={W(0.7)} /></g>

      {/* beat 2 · book (→ small shop in the town) */}
      <g opacity={(1 - col) * (t >= b.book ? 1 : 0)} transform={`translate(${bx},${by}) scale(${bs})`}><Books t={t} b={b} /></g>
      <g opacity={vis(t, b.books, b.family)}><Pill x={1000} y={830} s={SRC.life.job} size={52} /></g>
      {burst(t, b.books, 1150, 500, GOLD, 260, 3)}
      {burst(t, b.bound, 1000, 550, C.peach, 220, 2)}

      {/* beat 3 · town / family / 16 h (collapses into the line on "all") */}
      {ray(t, b.hours, 640, 400, GOLD, 290, 130, 26)}
      {burst(t, b.sold, 1438, 520, C.peach, 260, 3)}
      <g opacity={1 - col} transform={`translate(0,540) scale(1,${1 - 0.97 * col}) translate(0,-540)`}>
        <g opacity={rp(t, b.family, 0.2)} transform={`translate(${960 + shake(t, b.family, 16)},170) scale(${sp(t, b.family)})`}><Pill x={0} y={0} s="FAMILY" size={78} /></g>
        <Town t={t} b={b} />
        <g opacity={rp(t, b.germany, 0.3)}><Pill x={620} y={835} s={SRC.life.town} size={38} /></g>
        <Calendar t={t} b={b} />
        <g opacity={rp(t, b.sixteen, 0.2)} transform={`translate(640,480) scale(${t >= b.hours ? 0.92 + 0.08 * slam(t, b.hours) : 1})`}>
          <Big x={0} y={0} s={`${Math.round(sixteen)} h`} size={230} c={t >= b.hours ? "#fff" : POS} />
        </g>
        <g opacity={stampSold > 0 ? 1 - rp(t, b.all, 0.3) : 0} transform={`translate(1438,520) rotate(-8) scale(${stampSold})`}>
          <rect x={-150} y={-62} width={300} height={124} rx={18} fill="rgba(4,9,13,0.7)" stroke={C.peach} strokeWidth={6} />
          <text y={30} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={84} fill={C.peach} letterSpacing="0.08em">SOLD</text>
        </g>
      </g>
      {burst(t, b.family, 960, 170, "#fff", 260, 3)}
      {burst(t, b.germany, 880, 590, C.peach, 140, 2)}
      {burst(t, b.all, 960, 540, "#fff", 500, 3)}

      {/* beat 4 · the line → rising price → "trader" (shrinks to the middle on "parents") */}
      <g opacity={lineO} transform={`translate(960,520) scale(${lerp(1, 0.3, toMini)}) translate(-960,-${lerp(520, 440, toMini)})`}><Trader t={t} b={b} /></g>
      <g opacity={rp(t, b.trader, 0.2)} transform={`translate(${lerp(1560, 960, toMini)},${lerp(150, 680, toMini)}) scale(${(sp(t, b.trader) || 1) * lerp(1, 0.8, toMini)})`}><Pill x={0} y={0} s="trader" size={58} bg={POS} /></g>
      {burst(t, b.trader, 1680, 240, POS, 300, 3)}
      {burst(t, b.become, 960, 440, POS, 400, 2)}

      {/* beat 5 · parents → casino · friends → gambling */}
      <g opacity={rp(t, b.parents, 0.3)}><Lb x={470} y={290} s="his parents" size={38} c={W(0.7)} /></g>
      <Wheel t={t} at={b.parents + 0.08} drop={b.going} x={470} y={540} r={180} />
      <g opacity={rp(t, b.casino, 0.25) * 0.85} transform={`translate(470,800) scale(${sp(t, b.casino) || 1})`}><Pill x={0} y={0} s="“casino”" size={46} /></g>
      {burst(t, b.casino, 470, 540, C.peach, 260, 3)}{burst(t, b.parents, 470, 540, "#fff", 220, 2)}
      <g opacity={rp(t, b.friends, 0.3)}><Lb x={1450} y={290} s="his friends" size={38} c={W(0.7)} /></g>
      <Die t={t} at={b.friends} land={b.gambling} x={1380} y={540} s={130} pips={5} seed={1} />
      <Die t={t} at={b.friends + 0.12} land={b.gambling + 0.05} x={1540} y={560} s={110} pips={3} seed={2} />
      <g opacity={rp(t, b.gambling, 0.25) * 0.85} transform={`translate(1450,800) scale(${sp(t, b.gambling) || 1})`}><Pill x={0} y={0} s="“gambling”" size={46} /></g>
      {burst(t, b.gambling, 1450, 540, C.peach, 260, 3)}
      <g opacity={called > 0 ? 1 : 0} transform={`translate(${960 + sx},170) rotate(-4) scale(${called * calledK})`}><Pill x={0} y={0} s="CALLED" size={70} /></g>
      {burst(t, b.said, 960, 170, "#fff", 240, 2)}{burst(t, b.called, 960, 170, C.peach, 300, 3)}
      {/* a dashed link: casino ← trader → gambling */}
      {[[700, 1], [1220, -1]].map(([x0, dir], i) => <line key={i} x1={x0} x2={x0 + dir * 60} y1={560} y2={560} stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={-t * 24} opacity={rp(t, i ? b.friends : b.parents, 0.4)} />)}
    </Svg>
    {/* HTML: the real photo + name (photo travels to the corner badge on "For") */}
    <PhotoDisc src={SRC.photos.face} t={t} at={-0.35} x={px} y={py} r={pr} ring={toCorner > 0.5 ? GOLD : C.peach} />
    <div style={{ position: "absolute", inset: 0, opacity: nameO }}><NamePlate t={t} at={0.08} x={1340} y={360} name="PATRICK NILL" size={84} /></div>
  </>;
};
