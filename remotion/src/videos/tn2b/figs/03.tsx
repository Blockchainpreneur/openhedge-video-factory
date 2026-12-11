// TN2b · 03_oil — "the story he tells". Numbers ONLY: $12, $10, $8, $5 (spoken buys), −$37.63 (WTI May 2020 · settled 20 Apr 2020), "April 2020".
// Coral NEG only for the plunge. Scene adds +50 px in y: every figure here is laid out in Scene coords; PhotoDisc (HTML) uses absolute coords.
import React from "react";
import { Scene, Lb, Big, Pill, W, path, count, TickRing, QMark, Glow, MINUS, shake, PhotoDisc } from "../kit";
import { rp, lerp, c01, rng, EZ, EIO, GOLD } from "../../gpt2/hooks";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, Lock } from "../../tn2/figs/03";
import { SRC } from "../data";

type B = Record<string, number>;
const PEACH = C.peach;
const D = (d: number) => Math.max(0.05, d);
export const burst = (t: number, at: number, x: number, y: number, c: string, R = 220, n = 3) => (t >= at && t < at + 0.95 ? <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={n} /> : null);
const O = (t: number, at: number, d = 0.3) => rp(t, at, d);

// ───────── line-art pieces ─────────
export const Barrel: React.FC<{ x: number; y: number; s?: number; c?: string; t: number; e?: number }> = ({ x, y, s = 1, c = "#fff", t, e = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 2)}>
    <ellipse cy={-92} rx={74} ry={20} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3.4} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    <path d="M-74,-92 C-96,-40 -96,40 -74,92 M74,-92 C96,-40 96,40 74,92" fill="none" stroke={c} strokeWidth={3.4} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    <path d="M-74,92 A74,20 0 0 0 74,92" fill="none" stroke={c} strokeWidth={3.4} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {[-48, 0, 48].map((v, i) => <path key={v} d={`M${-86 + Math.abs(v) * 0.05},${v} Q0,${v + 20} ${86 - Math.abs(v) * 0.05},${v}`} fill="none" stroke={c} strokeWidth={2.4} strokeOpacity={0.7} pathLength={1} strokeDasharray={`${c01(e * 1.4 - 0.1 * i)} 1`} />)}
    <circle cy={-92} r={5} fill={c} opacity={0.6 + 0.4 * Math.sin(t * 3)} />
  </g>;
/** a small rule glyph (0 stop line, 1 averaging-down dots, 2 size bars, 3 ruler) */
export const RuleGlyph: React.FC<{ i: number; c?: string }> = ({ i, c = "#fff" }) => {
  switch (i) {
    case 0: return <g><line x1={-62} x2={62} y1={34} y2={34} stroke={PEACH} strokeWidth={7} strokeLinecap="round" /><Arrow x0={0} y0={-48} x1={0} y1={20} e={1} c={c} sw={4} head={14} /></g>;
    case 1: return <g>{[[-48, -44], [-16, -8], [16, 28], [48, 60]].map((p, k) => <circle key={k} cx={p[0]} cy={p[1] - 8} r={12} fill="none" stroke={POS} strokeWidth={3.4} />)}</g>;
    case 2: return <g>{[0, 1, 2].map((k) => <rect key={k} x={-54 + k * 38} y={30 - k * 26} width={32} height={20 + k * 26} rx={4} fill="none" stroke={c} strokeWidth={3.2} />)}</g>;
    default: return <g><line x1={-60} x2={60} y1={0} y2={0} stroke={c} strokeWidth={4} />{Array.from({ length: 9 }, (_, k) => <line key={k} x1={-56 + k * 14} x2={-56 + k * 14} y1={0} y2={k % 2 ? 14 : 28} stroke={c} strokeWidth={3} />)}</g>;
  }
};
const Blk: React.FC<{ x: number; y: number; c: string; e?: number; w?: number; h?: number; o?: number }> = ({ x, y, c, e = 1, w = 120, h = 54, o = 1 }) => e <= 0 ? null :
  <g opacity={c01(e * 3) * o} transform={`translate(${x},${y - (1 - c01(e)) * 60})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill={c} fillOpacity={0.24} stroke={c} strokeWidth={3.2} /><rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} rx={13} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={2} /></g>;
const BuyMark: React.FC<{ x: number; y: number; t: number; at: number; r?: number }> = ({ x, y, t, at, r = 24 }) => { const k = rp(t, at, 0.35, EZ); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${(0.6 + 0.4 * k) * slamS(t, at)})`} opacity={k}><circle r={r} fill="rgba(4,9,13,0.85)" stroke={POS} strokeWidth={3.6} /><path d={`M0,${-r * 0.5} L${r * 0.5},${r * 0.35} L${-r * 0.5},${r * 0.35} Z`} fill={POS} /><circle r={r + 8 + 3 * Math.sin(t * 4 + x)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.6} /></g>; };
const Stars: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 18, o = 1 }) => { const R = rng(303); return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = 180 + R() * 1560, y = 40 + R() * 200; return <circle key={i} cx={x} cy={y} r={1.6 + R() * 2} fill="#fff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * (1 + R()) + i))} />; })}</g>; };
/** wiggly polyline between two points (deterministic) */
const seg = (a: readonly [number, number], b: readonly [number, number], n: number, amp: number, ph: number) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const w = i === 0 || i === n ? 0 : amp * Math.sin(u * 9 + ph) * Math.sin(u * Math.PI); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + w] as const; });
const part = (pts: readonly (readonly [number, number])[], e: number) => pts.slice(0, Math.max(2, Math.round(pts.length * c01(e))));

// ───────── first · the story he tells (desk photo + a day tile that cracks + four rule glyphs) ─────────
export const Story: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const TX = 1330, TY = 340; const tile = rp(t, b.day - 0.1, 0.5, EZ); const crack = rp(t, b.changed, 0.4, EIO); const sx = shake(t, b.changed, 10);
  const link = rp(t, b.tells, 0.7, EIO); const lp = [[790, 400], [950, 300], [1080, 360], [TX - 160, TY]] as const;
  return <>
    <Scene t={t} seed={301}>
      <TickRing x={560} y={420} r={262} t={t} n={96} major={8} c={GOLD} o={0.45 * O(t, 0.2, 0.6)} spin={6} />
      {[0, 1, 2].map((j) => { const a = t * 1.1 + j * 2.09; return <circle key={j} cx={560 + Math.cos(a) * 262} cy={420 + Math.sin(a) * 262} r={7} fill={GOLD} opacity={0.8 * O(t, 0.4, 0.4)} />; })}
      <path d={path(lp)} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 30} pathLength={1} opacity={link} />
      {link > 0.5 && [0, 1, 2, 3].map((i) => { const u = (t * 0.45 + i / 4) % 1; const k = Math.min(2, Math.floor(u * 3)); const f = u * 3 - k; return <circle key={i} cx={lerp(lp[k][0], lp[k + 1][0], f)} cy={lerp(lp[k][1], lp[k + 1][1], f)} r={5} fill={GOLD} opacity={0.85 * Math.sin(u * Math.PI)} />; })}
      <g transform={`translate(${sx},0)`} opacity={tile}>
        <g transform={`translate(${TX},${TY}) scale(${(0.8 + 0.2 * tile) * slamS(t, b.day)}) rotate(${-3 + 1.2 * Math.sin(t * 1.4)})`}>
          <rect x={-150} y={-170} width={300} height={330} rx={22} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3.2} />
          <rect x={-150} y={-170} width={300} height={72} rx={22} fill={PEACH} fillOpacity={0.85} />
          {[-90, -30, 30, 90].map((x) => <line key={x} x1={x} x2={x} y1={-188} y2={-150} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
          <text y={80} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={170} fill={W(0.9)}>?</text>
          <path d="M-150,-40 L-60,10 L-20,-30 L60,40 L150,10" fill="none" stroke={PEACH} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${crack} 1`} />
        </g>
      </g>
      {burst(t, b.day, TX, TY, "#fff", 240, 2)}{burst(t, b.changed, TX, TY, PEACH, 300, 3)}
      {[0, 1, 2, 3].map((i) => { const at = b.rules + i * 0.12; const k = rp(t, at, 0.35, EZ); const x = 1080 + i * 170, y = 690;
        return <g key={i} opacity={k} transform={`translate(${x},${y + (1 - k) * 40}) scale(${0.62 * slamS(t, at)})`}><circle r={100} fill="rgba(4,9,13,0.6)" stroke={W(0.55)} strokeWidth={3} /><circle r={116} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 9" strokeDashoffset={t * 20 * (i % 2 ? 1 : -1)} /><RuleGlyph i={i} /></g>; })}
      <g opacity={O(t, b.story - 0.05, 0.3)} transform={`translate(560,760) scale(${slamS(t, b.story)})`}><Pill x={0} y={0} s="the story he tells" size={46} /></g>
      {burst(t, b.story, 560, 760, "#fff", 180, 2)}
    </Scene>
    <PhotoDisc src={SRC.photos.desk} t={t} at={0} x={560} y={470} r={200} />
  </>;
};

// ───────── covid → five · barrel, the collapse, $12 hold, ghost column, buys stacking down the ladder ─────────
const YV = (v: number) => 300 + (12 - v) * 46; // $12 → 300 … $5 → 622 (spoken levels only)
const LV = [12, 10, 8, 5] as const;
const PX = [1000, 1100, 1200, 1300];
const SEG0 = (() => { const a = seg([520, 96], [700, 190], 10, 10, 1); const c = seg([700, 190], [900, 300], 12, 14, 2.2); const f = seg([900, 300], [1000, 300], 6, 7, 0.4); return [...a, ...c.slice(1), ...f.slice(1)]; })();
const SEGS = [1, 2, 3].map((k) => seg([PX[k - 1], YV(LV[k - 1])], [PX[k], YV(LV[k])], 8, 9, k));
export const Oil: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ws = [b.buy, b.ten, b.eight, b.five];
  const e0 = rp(t, b.oil - 0.2, D(b.dollars - b.oil + 0.2), EIO);
  const es = [b.ten, b.eight, b.five].map((w) => rp(t, w - 0.45, 0.45, EIO));
  const pts0 = part(SEG0, e0); const tip0 = pts0[pts0.length - 1];
  let tip = tip0; es.forEach((e, i) => { if (e > 0) { const p = part(SEGS[i], e); tip = p[p.length - 1]; } });
  const v = t < b.ten - 0.4 ? count(t, b.twelve, D(b.dollars - b.twelve), 12) : t < b.eight - 0.4 ? count(t, b.ten - 0.4, 0.4, 10, 12) : t < b.five - 0.4 ? count(t, b.eight - 0.4, 0.4, 8, 10) : count(t, b.five - 0.4, 0.4, 5, 8);
  const lands = [b.dollars, b.ten, b.eight, b.five]; const lastLand = lands.filter((x) => t >= x).pop();
  const shrink = rp(t, b.patrick - 0.2, 0.7, EIO); const bx = 250, by = lerp(480, 360, shrink), bs = lerp(1.3, 0.92, shrink);
  const ghost = rp(t, b.years - 0.1, 0.9, EIO); const many = rp(t, b.many, 0.4, EZ);
  const bounce = rp(t, b.bounce - 0.1, 0.8, EIO) * (1 - rp(t, b.ten - 0.6, 0.4));
  const cheap = O(t, b.insanely - 0.05, 0.3) * (1 - rp(t, b.ten - 0.7, 0.4));
  return <>
    <Scene t={t} seed={302}>
      {/* date + barrel */}
      <g opacity={O(t, b.april - 0.05)} transform={`translate(${bx},${by - 230 * bs}) scale(${slamS(t, b.april)})`}><Pill x={0} y={0} s={t >= b.twenty - 0.05 ? "April 2020" : "April"} size={44} /></g>
      {burst(t, b.twenty, bx, by - 230 * bs, "#fff", 170, 2)}
      <g transform={`translate(0,${shake(t, b.oil, 8)})`}><Barrel x={bx} y={by} s={bs * slamS(t, b.oil)} t={t} e={rp(t, 0.02, 0.6, EIO)} /></g>
      <TickRing x={bx} y={by} r={170 * bs} t={t} n={72} major={6} c={W(0.6)} o={0.35 * rp(t, 0.05, 0.5)} spin={10} />
      {burst(t, b.oil, bx, by, "#fff", 200, 2)}
      {Array.from({ length: 6 }, (_, i) => { const u = (t * 0.4 + i / 6) % 1; return <circle key={i} cx={bx + 120 * bs + 60 * u} cy={by - 40 + 140 * u * u} r={3.4} fill="#fff" opacity={0.5 * Math.sin(u * Math.PI) * O(t, 0.6, 0.5)} />; })}
      {/* ghost column: years before (no number) */}
      <g opacity={ghost}>
        <rect x={540} y={lerp(300, 96, ghost)} width={100} height={lerp(0, 204, ghost)} rx={6} fill={GOLD} fillOpacity={0.06 + 0.06 * many} stroke={GOLD} strokeWidth={3} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={650} x2={670} y1={300 - i * 40} y2={300 - i * 40} stroke={GOLD} strokeWidth={2} opacity={0.8 * rp(t, b.many + i * 0.06, 0.2)} />)}
        <Lb x={690} y={120} s="years before" size={34} c={GOLD} a="start" />
      </g>
      {burst(t, b.many, 590, 120, GOLD, 180, 2)}
      {/* level lines + labels (spoken buys) */}
      {LV.map((p, i) => { const at = i === 0 ? b.twelve : [b.ten, b.eight, b.five][i - 1] - 0.5; const k = O(t, at, 0.4); return <g key={p} opacity={k}>
        <line x1={480} x2={1400} y1={YV(p)} y2={YV(p)} stroke={W(0.32)} strokeWidth={1.8} strokeDasharray="4 10" strokeDashoffset={-t * 12} />
        <Lb x={470} y={YV(p) + 13} s={`$${p}`} size={38} c={W(0.75)} a="end" /></g>; })}
      {/* the line */}
      <path d={path(pts0)} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={16} strokeLinejoin="round" />
      <path d={path(pts0)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      {es.map((e, i) => e > 0 ? <path key={i} d={path(part(SEGS[i], e))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" /> : null)}
      {e0 > 0 && <><circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" /><circle cx={tip[0]} cy={tip[1]} r={20 + 5 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /></>}
      {/* hope: it has to bounce */}
      {bounce > 0 && <g opacity={bounce}><path d="M1000,290 C1060,180 1150,140 1250,120" fill="none" stroke={POS} strokeWidth={3.4} strokeDasharray="10 9" strokeDashoffset={-t * 24} pathLength={1} /><Arrow x0={1225} y0={126} x1={1258} y1={118} e={1} c={POS} sw={3.4} head={16} /></g>}
      <g opacity={cheap} transform={`translate(800,440) scale(${slamS(t, b.cheap)})`}><Pill x={0} y={0} s="insanely cheap" size={44} bg={GOLD} /></g>
      {burst(t, b.cheap, 800, 440, GOLD, 200, 2)}
      {/* buys */}
      {PX.map((x, i) => <BuyMark key={i} x={x} y={YV(LV[i])} t={t} at={ws[i]} />)}
      {PX.map((x, i) => <React.Fragment key={i}>{burst(t, ws[i], x, YV(LV[i]), POS, 170, 2)}</React.Fragment>)}
      <g opacity={O(t, b.buy)}><Lb x={1000} y={YV(12) - 46} s="buy" size={34} c={POS} /></g>
      {/* positions stack */}
      {[b.buy, b.more, b.more2, b.again].map((at, i) => <Blk key={i} x={1660} y={780 - i * 70} c={POS} e={rp(t, at, 0.35, EZ)} />)}
      {[b.buy, b.more, b.more2, b.again].map((at, i) => <React.Fragment key={i}>{burst(t, at + 0.2, 1660, 780 - i * 70, POS, 130, 1)}</React.Fragment>)}
      <g opacity={O(t, b.buy, 0.4)}><Lb x={1580} y={794} s="his buys" size={30} c={W(0.6)} a="end" /></g>
      {/* the price counter */}
      <g opacity={O(t, b.twelve - 0.1, 0.25)} transform={`translate(1640,230) scale(${lastLand !== undefined ? slamS(t, lastLand) : 1})`}><Big x={0} y={0} s={`$${Math.round(v)}`} size={150} c={lastLand !== undefined ? "#fff" : W(0.85)} /></g>
      {lands.map((l, i) => <React.Fragment key={i}>{burst(t, l, i === 0 ? 1000 : PX[i], YV(LV[i]), "#fff", 150, 2)}</React.Fragment>)}
      {lastLand !== undefined && <Rays x={1640} y={180} t={t} at={lastLand} c="#fff" n={16} r0={170} r1={90} />}
    </Scene>
    <PhotoDisc src={SRC.photos.face} t={t} at={b.patrick} x={250} y={710} r={105} />
    {t >= b.team && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{[0, 1].map((j) => { const a = t * 1.2 + j * Math.PI; const k = rp(t, b.team, 0.4, EZ); return <g key={j} opacity={k}><circle cx={250 + Math.cos(a) * 150} cy={710 + Math.sin(a) * 150} r={16} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} /><circle cx={250 + Math.cos(a) * 150} cy={710 + Math.sin(a) * 150 - 4} r={5} fill="#fff" /></g>; })}</svg>}
  </>;
};

// ───────── rules · four rules struck out; "deal of a lifetime"; "Right?" ─────────
export const Rules: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [330, 740, 1150, 1560]; const y = 360; const ts = [b.breaking, b.every, b.rule, b.had];
  const deal = rp(t, b.deal, 0.4, EZ); const q = rp(t, b.right, 0.3, EZ);
  return <Scene t={t} seed={303}>
    {xs.map((x, i) => { const e = rp(t, 0.05 + i * 0.1, 0.4, EZ); const s = rp(t, ts[i], 0.25, EIO); const sx = shake(t, ts[i], 8);
      return <g key={i} opacity={e} transform={`translate(${sx},0)`}><circle cx={x} cy={y} r={120} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray={s > 0 ? "6 8" : undefined} />
        <TickRing x={x} y={y} r={142} t={t} n={40} major={5} c={W(0.5)} o={0.3} spin={i % 2 ? 6 : -6} />
        <g transform={`translate(${x},${y})`} opacity={1 - 0.6 * s}><RuleGlyph i={i} /></g>
        <Strike x0={x - 92} y0={y + 92} x1={x + 92} y1={y - 92} e={s} c={PEACH} sw={9} />
        {s > 0 && [0, 1, 2].map((k) => { const a = -0.8 + k * 0.8 + i; const d = 40 * s; return <line key={k} x1={x + Math.cos(a) * (60 + d)} y1={y + Math.sin(a) * (60 + d)} x2={x + Math.cos(a) * (80 + d)} y2={y + Math.sin(a) * (80 + d)} stroke={PEACH} strokeWidth={3} opacity={1 - s * 0.7} />; })}
        {burst(t, ts[i], x, y, PEACH, 170, 2)}</g>; })}
    <g opacity={O(t, b.breaking - 0.1)} transform={`translate(960,120) scale(${slamS(t, b.breaking)})`}><Pill x={0} y={0} s="rules broken" size={54} bg={PEACH} /></g>
    <g opacity={deal} transform={`translate(860,660) scale(${(0.85 + 0.15 * deal) * slamS(t, b.deal)})`}>
      <Pill x={0} y={0} s="deal of a lifetime" size={50} bg={GOLD} />
    </g>
    {t >= b.lifetime && <Rays x={860} y={660} t={t} at={b.lifetime} c={GOLD} n={18} r0={250} r1={120} />}
    {burst(t, b.deal, 860, 660, GOLD, 300, 2)}
    {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + t * 0.8; return <circle key={i} cx={860 + Math.cos(a) * 300} cy={660 + Math.sin(a) * 70} r={4} fill={GOLD} opacity={0.6 * deal} />; })}
    <g opacity={q} transform={`translate(1430,${700}) scale(${(0.7 + 0.3 * q) * slamS(t, b.right)}) rotate(${6 * Math.sin(t * 3)})`}><text y={0} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={230} fill={PEACH}>?</text></g>
    {burst(t, b.right, 1430, 630, PEACH, 220, 3)}
  </Scene>;
};

// ───────── stop · everything freezes; "worst case?" ─────────
export const Stop: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 400; const pz = rp(t, b.stopped - 0.1, 0.35, EZ); const qe = rp(t, b.asked, 0.4, EZ); const dn = rp(t, b.happen - 0.2, 0.9, EIO); const trem = rp(t, b.worst, 0.4) * 3;
  const frozen = seg([1300, 160], [1700, 470], 14, 18, 3); const fr = part(frozen, rp(t, 0, 0.6, EIO));
  return <Scene t={t} seed={304}>
    <g transform={`translate(${Math.sin(t * 40) * trem},${Math.cos(t * 47) * trem * 0.6})`}>
      <circle cx={cx} cy={cy} r={230} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={2.6} />
      <TickRing x={cx} y={cy} r={258} t={t} n={120} major={10} c={GOLD} o={0.45} spin={t < b.stopped ? 10 : 0.6} />
      <g opacity={pz * (1 - qe)} transform={`translate(${cx},${cy}) scale(${slamS(t, b.stopped)})`}><rect x={-70} y={-90} width={46} height={180} rx={14} fill="#fff" /><rect x={24} y={-90} width={46} height={180} rx={14} fill="#fff" /></g>
      <g opacity={qe} transform={`translate(${cx},${cy}) scale(${0.7 + 0.3 * qe})`}><text y={90} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={260} fill={PEACH}>?</text></g>
    </g>
    {burst(t, b.stopped, cx, cy, "#fff", 300, 3)}{burst(t, b.asked, cx, cy, PEACH, 300, 2)}
    {/* frozen price line on the right, dim */}
    <path d={path(fr)} fill="none" stroke={W(0.45)} strokeWidth={3.4} strokeDasharray="3 8" />
    <circle cx={fr[fr.length - 1][0]} cy={fr[fr.length - 1][1]} r={9} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 2))} />
    {/* the four positions, hanging */}
    {[0, 1, 2, 3].map((i) => <Blk key={i} x={300} y={640 - i * 70 + 4 * Math.sin(t * 2 + i)} c={POS} e={1} o={0.75} />)}
    {/* how deep? */}
    {dn > 0 && <g><line x1={cx} x2={cx} y1={cy + 240} y2={cy + 240 + 160 * dn} stroke={PEACH} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 30} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={cx - 18} x2={cx + 18} y1={cy + 262 + i * 28} y2={cy + 262 + i * 28} stroke={PEACH} strokeWidth={2.4} opacity={c01(dn * 6 - i)} />)}
      <Arrow x0={cx} y0={cy + 380} x1={cx} y1={cy + 404} e={dn} c={PEACH} sw={4} head={18} /></g>}
    <g opacity={O(t, b.worst - 0.1)} transform={`translate(1400,700) scale(${slamS(t, b.worst)})`}><Pill x={0} y={0} s="worst case?" size={56} bg={PEACH} /></g>
    {burst(t, b.worst, 1400, 700, PEACH, 220, 2)}
  </Scene>;
};

// ───────── closed · the switch flips off, every position vanishes ─────────
export const Closed: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const off = rp(t, b.closed, 0.35, EIO); const kx = lerp(90, -90, off); const day = rp(t, b.closed, D(b.day - b.closed), EIO);
  return <Scene t={t} seed={305}>
    <g transform="translate(900,400)">
      <rect x={-170} y={-80} width={340} height={160} rx={80} fill={off > 0.5 ? "rgba(255,255,255,0.05)" : POS} fillOpacity={off > 0.5 ? 1 : 0.25} stroke={off > 0.5 ? W(0.8) : POS} strokeWidth={4} />
      <circle cx={kx} cy={0} r={58} fill={off > 0.5 ? "#fff" : POS} />
      <TickRing x={0} y={0} r={240} t={t} n={48} major={4} c={W(0.5)} o={0.4} spin={5} />
      <text x={-110} y={140} textAnchor="middle" fontFamily={display} fontSize={34} fill={W(off > 0.5 ? 0.9 : 0.4)}>off</text>
      <text x={110} y={140} textAnchor="middle" fontFamily={display} fontSize={34} fill={off > 0.5 ? W(0.4) : POS}>on</text>
    </g>
    {burst(t, b.closed, 900, 400, "#fff", 320, 3)}
    {[0, 1, 2, 3].map((i) => { const at = b.everything + i * 0.13; const g = rp(t, at, 0.35, EIO); return <g key={i}>
      <Blk x={300} y={640 - i * 70} c={POS} e={1} o={1 - g} />
      {t >= at && t < at + 0.7 && <Rings x={300} y={640 - i * 70} t={t} at={at} c={POS} R={110} n={1} />}
      {g > 0 && g < 1 && [0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * 6.283 + i; return <circle key={k} cx={300 + Math.cos(a) * 90 * g} cy={640 - i * 70 + Math.sin(a) * 40 * g} r={4} fill={POS} opacity={1 - g} />; })}</g>; })}
    <g transform="translate(1500,400)" opacity={O(t, 0.1, 0.4)}>
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2 - Math.PI / 2; const lit = i / 24 < day; return <line key={i} x1={Math.cos(a) * 120} y1={Math.sin(a) * 120} x2={Math.cos(a) * 150} y2={Math.sin(a) * 150} stroke={lit ? POS : W(0.35)} strokeWidth={lit ? 6 : 3} strokeLinecap="round" />; })}
      <circle r={100} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="4 8" strokeDashoffset={t * 16} />
      <line x1={0} y1={0} x2={Math.cos(day * 6.283 - Math.PI / 2) * 90} y2={Math.sin(day * 6.283 - Math.PI / 2) * 90} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle r={9} fill="#fff" />
    </g>
    {burst(t, b.day, 1500, 400, POS, 240, 3)}
    <g opacity={O(t, b.same - 0.1)} transform={`translate(1100,720) scale(${slamS(t, b.same)})`}><Pill x={0} y={0} s="closed same day" size={52} bg={POS} /></g>
  </Scene>;
};

// ───────── night → nobody · the plunge through $0 to −$37.63 (coral) ─────────
export const Plunge: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const ZY = 300, SCY = 8.2, X0 = 240; const yv = (v: number) => ZY - v * SCY; const LOW = SRC.oil.low;
  const flatE = rp(t, 0.05, D(b.oil - 0.05), EIO);
  const flat = seg([X0, yv(5)], [560, yv(5)], 14, 8, 0.5);
  const uz = 5 / (5 - LOW); // fraction of the drop at $0
  const u = t < b.zero ? lerp(0, uz, rp(t, b.oil, D(b.zero - b.oil), EIO)) : lerp(uz, 1, rp(t, b.zero, D(b.dollars - b.zero), EIO));
  const pl = Array.from({ length: 41 }, (_, i) => { const k = i / 40; return [lerp(560, 1000, k), lerp(yv(5), yv(LOW), k) + (i % 2 ? 6 : -6) * Math.sin(k * Math.PI)] as const; });
  const kp = Math.max(1, Math.round(40 * u)); const tip = pl[kp];
  const v = count(t, b.minus, D(b.dollars - b.minus), Math.abs(LOW)); const landed = t >= b.dollars; const sx = shake(t, b.dollars, 12);
  const pulse = rp(t, b.nobody, 0.4) * (0.5 + 0.5 * Math.sin((t - b.nobody) * 6));
  const area = u > uz ? Math.max(0, tip[1] - ZY) : 0;
  return <Scene t={t} seed={306}>
    <Stars t={t} o={O(t, 0.1, 0.6)} />
    <g transform="translate(330,110)" opacity={O(t, 0.1, 0.5)}><path d="M0,-46 A46,46 0 1 0 40,24 A36,36 0 1 1 0,-46 Z" fill="none" stroke="#fff" strokeWidth={3.2} /><circle r={70 + 4 * Math.sin(t * 2)} fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={2} /></g>
    <g transform={`translate(${sx},0)`}>
      <line x1={X0 - 30} x2={1120} y1={ZY} y2={ZY} stroke={W(0.65)} strokeWidth={2.2} /><line x1={X0 - 30} x2={X0 - 30 + 1150 * rp(t, b.below, 0.5, EIO)} y1={ZY} y2={ZY} stroke="#fff" strokeOpacity={0.25 * (1 - rp(t, b.zero + 0.4, 0.6))} strokeWidth={12} />
      <Lb x={X0 - 44} y={ZY + 12} s="$0" size={38} c={W(0.85)} a="end" />
      <g opacity={O(t, 0.3, 0.4)}><Lb x={400} y={yv(5) - 26} s="$5" size={30} c={W(0.6)} /></g>
      {area > 0 && <rect x={X0 - 30} y={ZY} width={1120 - X0 + 30} height={area} fill={NEG} fillOpacity={0.06 + 0.1 * pulse} />}
      {pulse > 0 && <rect x={X0 - 30} y={ZY} width={1120 - X0 + 30} height={area} fill="none" stroke={NEG} strokeOpacity={0.5 * pulse} strokeWidth={2} strokeDasharray="8 8" />}
      <path d={path(part(flat, flatE))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      {u > 0 && <Glow d={path(pl.slice(0, kp + 1))} c={NEG} sw={4} e={1} />}
      {u > 0 && <><circle cx={tip[0]} cy={tip[1]} r={11} fill={NEG} /><line x1={tip[0] + 44} x2={tip[0] + 44} y1={ZY} y2={tip[1]} stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" opacity={0.7} /></>}
      {u === 0 && flatE > 0 && <circle cx={part(flat, flatE)[part(flat, flatE).length - 1][0]} cy={yv(5)} r={9} fill="#fff" />}
    </g>
    {burst(t, b.zero, 560 + (1000 - 560) * uz, ZY, NEG, 200, 2)}
    {landed && t < b.dollars + 0.95 && <Rings x={tip[0]} y={tip[1]} t={t} at={b.dollars} c={NEG} R={170} n={3} />}
    {burst(t, b.below, 760, ZY, "#fff", 180, 2)}
    <g opacity={O(t, b.minus - 0.1, 0.25)} transform={`translate(1460,470) scale(${slamS(t, b.dollars)})`}><Big x={0} y={0} s={`${MINUS}$${v.toFixed(2)}`} size={156} c={landed ? NEG : W(0.85)} /></g>
    <g opacity={O(t, b.dollars, 0.4)}><Lb x={1460} y={560} s={SRC.oil.lowLabel} size={32} c={W(0.78)} /></g>
    <g opacity={O(t, b.nobody - 0.05)} transform={`translate(560,500) scale(${slamS(t, b.nobody)})`}><Pill x={0} y={0} s="below $0" size={48} bg={NEG} /></g>
    {burst(t, b.possible, 1000, ZY - 37.63 * -SCY, NEG, 140, 3)}
  </Scene>;
};

// ───────── since → ever · the stop line; the nervous hand tries; lock; NEVER; "?" ─────────
export const RuleNever: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const SY = 600; const pr = Array.from({ length: 32 }, (_, i) => [240 + i * 42, 360 + 50 * Math.sin(i * 0.8 + 0.5) + 22 * Math.sin(i * 2.3)] as const);
  const k = Math.max(2, Math.round(32 * rp(t, 0.05, 1.8, EIO))); const tipP = pr[k - 1];
  const sl = rp(t, b.rule - 0.1, 0.6, EIO);
  const grab = rp(t, b.move - 0.3, 0.3, EZ); const drag = rp(t, b.move, D(b.room - b.move), EIO); const snap = rp(t, b.room + 0.3, 0.25, EZ);
  const off = 130 * drag * (1 - snap); const lk = rp(t, b.room + 0.3, 0.4, EZ); const st = rp(t, b.ever, 0.25, EZ); const dim = 1 - 0.55 * st;
  const HX = 900;
  return <>
    <Scene t={t} seed={307}>
      <g opacity={dim}>
        <path d={path(pr.slice(0, k))} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /><circle cx={tipP[0]} cy={tipP[1]} r={9} fill="#fff" />
        <g opacity={sl}><line x1={240} x2={240 + 1320 * sl} y1={SY + off} y2={SY + off} stroke={PEACH} strokeOpacity={0.14} strokeWidth={30} /><line x1={240} x2={240 + 1320 * sl} y1={SY + off} y2={SY + off} stroke={PEACH} strokeWidth={11} strokeLinecap="round" /></g>
        {sl > 0.9 && Array.from({ length: 7 }, (_, i) => { const u = (t * 0.18 + i / 7) % 1; return <circle key={i} cx={240 + u * 1320} cy={SY + off} r={4} fill="#fff" opacity={0.7 * Math.sin(u * Math.PI)} />; })}
        <g opacity={sl}><Lb x={210} y={SY + off + 12} s="stop" size={36} c={PEACH} a="end" /></g>
        {/* the nervous hand */}
        {grab > 0 && snap < 1 && <g opacity={grab * (1 - snap)} transform={`translate(${HX + 6 * Math.sin(t * 30) * drag},${SY + off - 110})`}>
          <circle r={38} fill="rgba(4,9,13,0.85)" stroke={PEACH} strokeWidth={3.6} />
          {[-12, 0, 12].map((x) => <line key={x} x1={x} x2={x} y1={-16} y2={8} stroke={PEACH} strokeWidth={4.4} strokeLinecap="round" />)}
          <Arrow x0={0} y0={44} x1={0} y1={98} e={1} c={PEACH} sw={5} head={16} />
        </g>}
        {drag > 0 && snap < 1 && <line x1={HX} x2={HX} y1={SY} y2={SY + off} stroke={PEACH} strokeWidth={2.4} strokeDasharray="5 6" opacity={0.7} />}
        {lk > 0 && <Lock x={1660} y={SY - 24} s={1.8} c={POS} e={lk} />}
      </g>
      {burst(t, b.rule, 900, SY, PEACH, 260, 2)}
      {t >= b.room + 0.3 && t < b.room + 1.2 && <Rings x={1660} y={SY} t={t} at={b.room + 0.3} c={POS} R={240} n={3} />}
      <g opacity={O(t, b.never - 0.1) * dim} transform={`translate(960,140) scale(${slamS(t, b.never)})`}><Pill x={0} y={0} s="never move the stop" size={50} /></g>
      <g opacity={O(t, b.one - 0.1) * dim}><Pill x={360} y={140} s="one rule" size={44} bg={GOLD} /></g>
      {st > 0 && <g opacity={st} transform={`translate(900,470) rotate(-7) scale(${(0.8 + 0.2 * st) * slamS(t, b.ever)})`}>
        <rect x={-330} y={-120} width={660} height={200} rx={26} fill="rgba(4,9,13,0.8)" stroke={PEACH} strokeWidth={6} />
        <rect x={-346} y={-136} width={692} height={232} rx={32} fill="none" stroke={PEACH} strokeOpacity={0.3} strokeWidth={2.4} />
        <text y={52} textAnchor="middle" fontFamily={display} fontWeight={500} fontSize={160} letterSpacing="0.08em" fill={PEACH}>NEVER</text></g>}
      {burst(t, b.ever, 900, 450, PEACH, 420, 3)}
      <g opacity={O(t, b.ever + 0.15, 0.3)}><QMark t={t} at={b.ever + 0.15} x={1660} y={330} size={210} fs={false} /></g>
    </Scene>
    <PhotoDisc src={SRC.photos.face} t={t} at={b.patrick} x={1700} y={160} r={92} o={1 - rp(t, b.ever, 0.3)} />
  </>;
};
void EZ;
