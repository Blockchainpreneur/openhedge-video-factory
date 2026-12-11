// TN3 v1 · 03_problems — Block 1 (the limits of manual trading): the edge, too much information (a flood of chart lines/rings),
// emotions (fear / greed / FOMO / revenge orbiting), inconsistency (Mon follow / Tue negotiate / Wed close early),
// "same logic thousands of times" (identical boxes, no counts), memory = an empty slot + "?". No numbers except the problem index 1·2·3.
import React from "react";
import { Lb, Pill, Glow, dr, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, C, display } from "../../bots/motifs";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Scene, Ambient } from "../../bots3/figs/03";
import { Svg } from "../../bots/motifs";
import { Blocks4 } from "../story";
import { burst, slamK, rr, BotG, Thumb } from "./01";

type B = Record<string, number>;
const G = (x: number) => Math.max(0.05, x);

/** problem tracker 1·2·3 (top right). */
const Tracker: React.FC<{ t: number; at: number[]; o?: number }> = ({ t, at, o = 1 }) => <g opacity={o}>
  {[0, 1, 2].map((i) => { const k = rp(t, at[i], 0.3, EZ); const x = 1580 + i * 100, y = 70; const col = [GOLD, C.peach, TEAL][i];
    return <g key={i} transform={`translate(${x},${y}) scale(${k > 0 ? slamK(t, at[i]) : 1})`}>
      <circle r={32} fill={k > 0 ? "rgba(4,9,13,0.7)" : "none"} stroke={k > 0 ? col : W(0.3)} strokeWidth={k > 0 ? 3 : 1.6} />
      {k > 0 && <circle r={40 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={1.4} />}
      <text y={11} textAnchor="middle" fontFamily={display} fontSize={32} fill={k > 0 ? col : W(0.4)}>{i + 1}</text></g>; })}
</g>;

/** line-art trader (head + shoulders). */
const Trader: React.FC<{ t: number; x: number; y: number; s?: number; e?: number; c?: string }> = ({ t, x, y, s = 1, e = 1, c = "#fff" }) =>
  <g transform={`translate(${x},${y + 3 * Math.sin(t * 2)}) scale(${s})`}>
    <Glow d="M0,-130 m-56,0 a56,56 0 1 0 112,0 a56,56 0 1 0 -112,0" c={c} sw={3} e={e} />
    <Glow d="M-120,90 C-120,-20 120,-20 120,90 Z" c={c} sw={3} e={e} />
  </g>;

// ───────── r · BLOCK 1 OF 4 chip ─────────
export const Block03: React.FC<{ t: number }> = ({ t }) => <><Svg><Ambient t={t} seed={51} /><Thumb t={t} x={70} y={70} /></Svg><Blocks4 t={t} step={1} at={0} /></>;

// ───────── manual trading · why do traders lose their edge ─────────
export const Edge03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 430; const N = 24; const pts = Array.from({ length: 30 }, (_, i) => [cx - 420 + i * 29, 790 - 40 * Math.sin(i * 0.55 + t * 0.8) - i * 4] as const);
  return <Scene t={t} seed={52}>
    <Tracker t={t} at={[1e9, 1e9, 1e9]} o={rp(t, b.why, 0.3)} />
    <Trader t={t} x={cx} y={cy + 20} e={rp(t, 0, 0.6, EIO)} />
    {/* the edge: a gold arc of 24 blades around the trader; blades fall away on "lose" */}
    {Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.283 - Math.PI / 2 + t * 0.15; const fall = i % 3 !== 0 ? rp(t, b.lose + (i % 7) * 0.06, 0.7, EIO) : 0; const r0 = 230 + fall * 140;
      return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0 + fall * 80} x2={cx + Math.cos(a) * (r0 + 34)} y2={cy + Math.sin(a) * (r0 + 34) + fall * 80} stroke={GOLD} strokeWidth={6} strokeLinecap="round" opacity={rp(t, 0.1 + i * 0.02, 0.2) * (1 - fall)} />; })}
    <circle cx={cx} cy={cy} r={300} fill="none" stroke={W(0.2)} strokeWidth={1.4} strokeDasharray="4 10" strokeDashoffset={-t * 16} />
    {/* manual chart line under the trader */}
    {dr(`M${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")}`, rp(t, b.trading, 0.8, EIO), W(0.6), 2.4)}
    <g opacity={rp(t, 0, 0.25)}><Pill x={330} y={200} s="manual trading" size={40} /></g>
    <g opacity={rp(t, b.traders, 0.25)}><Lb x={cx} y={cy + 190} s="traders" size={32} c={W(0.7)} /></g>
    {burst(t, b.lose, cx, cy, GOLD, 320, 3)}
    <g opacity={rp(t, b.edge, 0.25)} transform={`translate(1500,760) scale(${slamK(t, b.edge)})`}><Pill x={0} y={0} s="their edge?" size={46} bg={GOLD} /></g>
  </Scene>;
};

// ───────── b · problem one: too much information — chart lines, indicator rings, timeframe panels, news pile up ─────────
export const Flood03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 450; const R = rng(77);
  const lines = Array.from({ length: 14 }, (_, i) => { const y0 = 150 + R() * 600, x0 = 120 + R() * 400 + (i % 2) * 1000, ph = R() * 6, amp = 20 + R() * 40; return { d: Array.from({ length: 18 }, (_, k) => `${k ? "L" : "M"}${(x0 + k * 22).toFixed(1)},${(y0 + amp * Math.sin(k * 0.7 + ph)).toFixed(1)}`).join(" "), at: b.one + 0.1 + i * 0.12 }; });
  const rings = Array.from({ length: 12 }, (_, i) => ({ x: 200 + R() * 1520, y: 140 + R() * 640, r: 30 + R() * 40, at: b.dozens + i * 0.07 })).filter((p) => Math.hypot(p.x - cx, p.y - cy) > 250);
  const panels = [0, 1, 2].map((i) => ({ x: 1340 + i * 34, y: 180 + i * 34, at: b.several + i * 0.15 }));
  const news = [0, 1, 2].map((i) => ({ x: 280 + i * 40, y: 450 + i * 30, at: b.news + i * 0.12 }));
  const crowd = rp(t, b.info, G(b.news - b.info + 0.5), (x) => x);
  return <Scene t={t} seed={53}>
    <Tracker t={t} at={[b.one, 1e9, 1e9]} />
    {lines.map((l, i) => <g key={i} opacity={0.65}>{dr(l.d, rp(t, l.at, 0.5, EIO), i % 3 === 0 ? GOLD : W(0.55), 2)}</g>)}
    {rings.map((p, i) => { const e = rp(t, p.at, 0.4, EZ); return e > 0 ? <g key={i} opacity={e}><TickRing x={p.x} y={p.y} r={p.r} t={t} n={24} major={6} c={i % 2 ? TEAL : LILAC} o={0.8} e={e} spin={20 + i * 3} /><path d={`M${p.x - p.r * 0.7},${p.y} Q${p.x - p.r * 0.35},${p.y - p.r * 0.6} ${p.x},${p.y} T${p.x + p.r * 0.7},${p.y}`} fill="none" stroke={i % 2 ? TEAL : LILAC} strokeWidth={2} /></g> : null; })}
    {panels.map((p, i) => { const e = rp(t, p.at, 0.4, EZ); return e > 0 ? <g key={i} opacity={e} transform={`translate(${p.x},${p.y})`}>
      <rect width={300} height={180} rx={14} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, k) => { const h = 30 + ((k * 37 + i * 11) % 60); const up = (k + i) % 3 !== 0; return <rect key={k} x={26 + k * 30} y={90 - h / 2 + 12 * Math.sin(k + i)} width={14} height={h} rx={2} fill="none" stroke={up ? POS : C.peach} strokeWidth={2} />; })}</g> : null; })}
    {news.map((p, i) => { const e = rp(t, p.at, 0.35, EZ); return e > 0 ? <g key={i} opacity={e} transform={`translate(${p.x},${p.y}) rotate(${-6 + i * 5})`}>
      <rect width={250} height={170} rx={12} fill="rgba(4,9,13,0.85)" stroke={C.peach} strokeWidth={2.4} />
      <rect x={20} y={20} width={110} height={34} rx={6} fill={C.peach} fillOpacity={0.5} />{[78, 106, 134].map((y) => <line key={y} x1={20} x2={230} y1={y} y2={y} stroke={W(0.45)} strokeWidth={3} />)}</g> : null; })}
    {/* the small trader in the middle, shrinking as the pile grows */}
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.75)" />
    <Trader t={t} x={cx} y={cy + 30} s={lerp(0.9, 0.6, crowd)} />
    <circle cx={cx} cy={cy} r={180 + 6 * Math.sin(t * (3 + 6 * crowd))} fill="none" stroke={C.peach} strokeOpacity={0.3 + 0.4 * crowd} strokeWidth={2} />
    <g opacity={rp(t, b.info, 0.25)} transform={`translate(${cx},120) scale(${slamK(t, b.info)})`}><Pill x={0} y={0} s="too much information" size={46} bg={GOLD} /></g>
    <g opacity={rp(t, b.indicators, 0.25)}><Pill x={600} y={790} s="indicators" size={36} bg={LILAC} /></g>
    <g opacity={rp(t, b.timeframes, 0.25)}><Pill x={1500} y={480} s="timeframes" size={36} /></g>
    <g opacity={rp(t, b.news, 0.25)}><Pill x={440} y={370} s="news" size={40} bg={C.peach} /></g>
    {burst(t, b.news, 440, 560, C.peach, 50, 2, 160)}{burst(t, b.dozens, cx, cy, W(0.8), 300, 2)}
  </Scene>;
};

// ───────── c · problem two: emotions — fear / greed / FOMO / revenge orbit the trader ─────────
const Fear: React.FC<{ t: number }> = ({ t }) => <path d={`M-40,0 ${Array.from({ length: 9 }, (_, k) => `L${-40 + k * 10},${(k % 2 ? -1 : 1) * (14 + 6 * Math.sin(t * 20 + k))}`).join(" ")}`} fill="none" stroke={LILAC} strokeWidth={4} strokeLinejoin="round" />;
const Greed: React.FC<{ t: number }> = ({ t }) => <g>{[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={22 - k * 18 - (k === 2 ? 3 * Math.abs(Math.sin(t * 3)) : 0)} rx={30} ry={10} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={3.5} />)}</g>;
const Fomo: React.FC<{ t: number }> = ({ t }) => { const u = (t * 0.9) % 1; return <g><path d="M-30,30 L30,-30 M6,-30 H30 V-6" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /><circle cx={lerp(-30, 40, u)} cy={lerp(30, -40, u)} r={5} fill={POS} opacity={1 - u} /></g>; };
const Revenge: React.FC<{ t: number }> = ({ t }) => <path d="M8,-40 L-18,4 H4 L-8,40 L22,-8 H0 Z" fill={C.peach} fillOpacity={0.4 + 0.3 * Math.sin(t * 8)} stroke={C.peach} strokeWidth={3.5} strokeLinejoin="round" />;
const EMO = [{ s: "fear", I: Fear, c: LILAC }, { s: "greed", I: Greed, c: GOLD }, { s: "FOMO", I: Fomo, c: POS }, { s: "revenge", I: Revenge, c: C.peach }];
export const Emotions03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 430; const at = [b.fear, b.greed, b.fomo, b.revenge]; const lit = at.filter((a) => t >= a).length;
  return <Scene t={t} seed={54}>
    <Tracker t={t} at={[-1, b.two, 1e9]} />
    <Trader t={t} x={cx} y={cy + 40} s={0.8} e={rp(t, 0, 0.5, EIO)} />
    {/* heartbeat ring: quickens with every emotion */}
    {[0, 1].map((j) => { const ph = ((t * (0.6 + 0.35 * lit)) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={150 + ph * 90} fill="none" stroke={C.peach} strokeOpacity={0.4 * (1 - ph) * rp(t, b.emotions, 0.4)} strokeWidth={2} />; })}
    <ellipse cx={cx} cy={cy} rx={520} ry={235} fill="none" stroke={W(0.2)} strokeWidth={1.6} strokeDasharray="5 10" strokeDashoffset={-t * 20} opacity={rp(t, 0.2, 0.5)} />
    {EMO.map((k, i) => { const e = rp(t, at[i], 0.35, EZ); if (e <= 0) return null; const a = -Math.PI / 2 + i * Math.PI / 2 + t * 0.08 + Math.PI / 4; const x = cx + Math.cos(a) * 520, y = cy + Math.sin(a) * 235;
      return <g key={i} opacity={e}>
        <line x1={cx} y1={cy} x2={lerp(cx, x, 0.75)} y2={lerp(cy, y, 0.75)} stroke={k.c} strokeOpacity={0.25} strokeWidth={1.6} strokeDasharray="4 8" strokeDashoffset={-t * 30} />
        <g transform={`translate(${x},${y}) scale(${slamK(t, at[i])})`}><circle r={62} fill="rgba(4,9,13,0.75)" stroke={k.c} strokeWidth={3} /><k.I t={t} /></g>
        <Pill x={x} y={y + 102} s={k.s} size={36} bg={k.c} />
        {burst(t, at[i], x, y, k.c, 160, 2)}</g>; })}
    <g opacity={rp(t, b.emotions, 0.25)} transform={`translate(${cx},90) scale(${slamK(t, b.emotions)})`}><Pill x={0} y={0} s="emotions" size={46} bg={C.peach} /></g>
  </Scene>;
};

// ───────── d-f · problem three: inconsistency — Monday follow / Tuesday negotiate / Wednesday close early ─────────
const DX = [400, 960, 1520], PW = 460, PT = 230, PH = 330;
export const Week03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const days = [{ s: "Monday", at: b.mon, act: b.follow, pill: "follow", c: POS }, { s: "Tuesday", at: b.tue, act: b.negotiate, pill: "negotiate", c: GOLD }, { s: "Wednesday", at: b.wed, act: b.close, pill: "close early", c: C.peach }];
  const strip = rp(t, 0.1, 0.8, EIO);
  return <Scene t={t} seed={55}>
    <Tracker t={t} at={[-1, -1, b.three]} />
    <g opacity={rp(t, b.incons, 0.25)} transform={`translate(960,110) scale(${slamK(t, b.incons)})`}><Pill x={0} y={0} s="inconsistency" size={46} bg={TEAL} /></g>
    <line x1={DX[0] - PW / 2} x2={lerp(DX[0] - PW / 2, DX[2] + PW / 2, strip)} y1={PT + PH + 30} y2={PT + PH + 30} stroke={W(0.35)} strokeWidth={2} />
    {days.map((d, i) => { const x0 = DX[i] - PW / 2; const e = rp(t, d.at, 0.45, EIO); const go = rp(t, d.act, i === 2 ? 0.5 : 1.0, EIO);
      const plan = (u: number) => [x0 + 40 + u * (PW - 80), PT + PH - 50 - u * (PH - 110)] as const;
      const N = 40; const stop = i === 2 ? 0.42 : 1; const trade = Array.from({ length: N + 1 }, (_, k) => { const u = (k / N) * stop; const p = plan(u); const off = i === 1 ? 46 * Math.sin(u * 13) * Math.min(1, u * 3) : 0; return [p[0], p[1] + off] as const; });
      const td = trade.map((p, k) => `${k ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "); const end = trade[N];
      return <g key={i}>
        <rect x={x0} y={PT} width={PW} height={PH} rx={20} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="8 10" strokeDashoffset={-t * 14} opacity={strip * (1 - e)} />
        {e > 0 && <g opacity={e}>
          <rect x={x0} y={PT} width={PW} height={PH} rx={20} fill="rgba(4,9,13,0.55)" stroke={t >= d.at && t < d.act + 1.6 ? d.c : W(0.4)} strokeWidth={2.4} />
          <line x1={plan(0)[0]} y1={plan(0)[1]} x2={plan(1)[0]} y2={plan(1)[1]} stroke={GOLD} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 18} opacity={0.8} />
          <Lb x={plan(1)[0] - 10} y={plan(1)[1] - 18} s="plan" size={28} c={GOLD} a="end" />
          {dr(td, go, d.c, 4)}
          {go > 0 && go < 1 && <circle cx={trade[Math.floor(go * N)][0]} cy={trade[Math.floor(go * N)][1]} r={8} fill={d.c} />}
          {i === 2 && go >= 1 && <g transform={`translate(${end[0]},${end[1]}) scale(${slamK(t, d.act + 0.5)})`}><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke={C.peach} strokeWidth={6} strokeLinecap="round" /></g>}
          {i === 0 && go >= 1 && <g transform={`translate(${plan(1)[0] + 10},${plan(1)[1] + 30})`}><circle r={20} fill={POS} /><path d="M-8,1 L-2,7 L9,-7" fill="none" stroke="#0A0A0A" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></g>}
        </g>}
        <g opacity={e} transform={`translate(${DX[i]},${PT + PH + 85}) scale(${e > 0 ? slamK(t, d.at) : 1})`}><Lb x={0} y={0} s={d.s} size={38} c="#fff" /></g>
        <g opacity={rp(t, d.act, 0.25)} transform={`translate(${DX[i]},${PT + PH + 160}) scale(${slamK(t, d.act)})`}><Pill x={0} y={0} s={d.pill} size={38} bg={d.c} /></g>
        {burst(t, d.act, DX[i], PT + PH / 2, d.c, 200, 2)}
      </g>; })}
    {burst(t, b.early, DX[2], PT + PH / 2, C.peach, 260, 3)}
  </Scene>;
};

// ───────── g · his claim: the bot repeats the same logic thousands of times, without changing a comma ─────────
const Logic: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <rect x={-34} y={-24} width={68} height={48} rx={8} fill="rgba(4,9,13,0.7)" stroke={POS} strokeWidth={2.4} />
  <line x1={-22} x2={6} y1={-10} y2={-10} stroke={W(0.7)} strokeWidth={3} /><line x1={-22} x2={18} y1={0} y2={0} stroke={W(0.5)} strokeWidth={3} /><line x1={-22} x2={-2} y1={10} y2={10} stroke={POS} strokeWidth={3} /></g>;
export const Repeat03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = 360, by = 430; const COLS = 10, ROWS = 7, gx = 820, gy = 200, sx = 96, sy = 76;
  const fill = (k: number) => { if (t < b.repeats) return 0; const slow = Math.min(12, (t - b.repeats) / 0.12); const fast = t >= b.thousands ? (t - b.thousands) / 0.022 : 0; return c01(Math.max(slow, slow + fast) - k); };
  const lock = rp(t, b.comma, 0.35, EZ);
  return <Scene t={t} seed={56}>
    <g opacity={rp(t, 0, 0.25)} transform={`translate(${bx},120) scale(${slamK(t, b.claim)})`}><Pill x={0} y={0} s="his claim" size={42} bg={GOLD} /></g>
    <BotG t={t} x={bx} y={by + 20} s={0.95} e={rp(t, 0, 0.8)} eyes={rp(t, b.bot, 0.3)} chest={<Logic x={0} y={90} s={1.2} />} />
    {Array.from({ length: ROWS * COLS }, (_, k) => fill(k) > 0 ? null : <rect key={`g${k}`} x={gx + (k % COLS) * sx - 34} y={gy + Math.floor(k / COLS) * sy - 24} width={68} height={48} rx={8} fill="none" stroke={W(0.16)} strokeWidth={1.2} strokeDasharray="4 6" opacity={rp(t, 0.2 + (k % COLS) * 0.04, 0.4)} />)}
    {/* conveyor to the grid */}
    <path d={`M${bx + 200},${by} C${bx + 340},${by} ${gx - 200},${by} ${gx - 60},${by}`} fill="none" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * (t >= b.thousands ? 120 : 40)} opacity={rp(t, b.repeats, 0.3)} />
    {Array.from({ length: ROWS * COLS }, (_, k) => { const f = fill(k); if (f <= 0) return null; const r = Math.floor(k / COLS), c = k % COLS; const x = gx + c * sx, y = gy + r * sy;
      return <Logic key={k} x={lerp(bx + 200, x, f)} y={lerp(by, y, f)} s={0.95 + 0.05 * Math.sin(t * 4 + k)} o={c01(f * 2)} />; })}
    <g opacity={rp(t, b.same, 0.25)}><Pill x={gx + 4.5 * sx} y={gy + ROWS * sy + 10} s="same logic" size={40} bg={POS} /></g>
    {burst(t, b.thousands, gx + 4.5 * sx, gy + 3 * sy, POS, 400, 3)}
    <g opacity={rp(t, b.thousands, 0.25)}><Lb x={gx + 4.5 * sx} y={gy - 50} s="thousands of times" size={34} c={W(0.75)} /></g>
    {/* the comma, locked */}
    <g opacity={lock} transform={`translate(${bx},${by + 330}) scale(${slamK(t, b.comma)})`}>
      <text x={-40} y={20} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={140} fill="#fff">,</text>
      <rect x={12} y={-32} width={56} height={44} rx={8} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={3.5} /><path d="M24,-32 V-48 a16,16 0 0 1 32,0 V-32" fill="none" stroke={GOLD} strokeWidth={3.5} /></g>
    {burst(t, b.comma, bx, by + 320, GOLD, 180, 2)}
  </Scene>;
};

// ───────── h-i · repeating needs memory: the bot with an empty slot — where does it keep it? ─────────
export const Memory03: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const bx = 760, by = 430; const slot = rp(t, b.memory - 0.15, 0.4, EZ); const loop = rp(t, b.repeating, 0.7, EIO);
  return <Scene t={t} seed={57}>
    <path d={`M${bx - 230},${by} A230,260 0 1 1 ${bx - 229},${by + 4}`} fill="none" stroke={W(0.4)} strokeWidth={2.4} strokeDasharray="6 10" strokeDashoffset={-t * 30} pathLength={1} opacity={loop} />
    <circle cx={bx + Math.cos(t * 1.6) * 230} cy={by + Math.sin(t * 1.6) * 260} r={8} fill={POS} opacity={loop} />
    <BotG t={t} x={bx} y={by + 20} s={1.05} eyes={1} slot={slot} />
    <g opacity={rp(t, b.repeating, 0.25)}><Pill x={bx} y={90} s="repeating" size={40} bg={POS} /></g>
    {burst(t, b.memory, bx, by + 110, GOLD, 220, 3)}
    <g opacity={rp(t, b.memory, 0.25)} transform={`translate(${bx},${by + 340}) scale(${slamK(t, b.memory)})`}><Pill x={0} y={0} s="memory" size={46} bg={GOLD} /></g>
    <path d={`M${bx + 90},${by + 120} C${bx + 260},${by + 120} 1180,${by} 1260,${by - 10}`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="5 9" strokeDashoffset={-t * 24} opacity={rp(t, b.where, 0.3)} />
    <circle cx={1440} cy={420} r={200} fill="none" stroke={W(0.25)} strokeWidth={2} strokeDasharray="8 12" strokeDashoffset={-t * 20} opacity={rp(t, 0.2, 0.4) * (1 - rp(t, b.where, 0.3))} />
    <TickRing x={1440} y={420} r={230} t={t} n={90} major={9} c={C.peach} o={0.35} e={rp(t, 0.3, 1)} spin={10} />
    <g opacity={rp(t, b.where, 0.3)}><QMark t={t} at={b.where} x={1440} y={420} size={340} fs={false} /></g>
    {burst(t, b.where, 1440, 420, C.peach, 300, 3)}
    <g opacity={rp(t, b.keep, 0.25)}><Pill x={1440} y={760} s="keep it where?" size={44} /></g>
  </Scene>;
};
export { rr };
