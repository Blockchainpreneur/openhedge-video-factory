// BOTS v3 · 02_setup (46.7 s) — what the bots are: rules (4-slot DNA ring) · evolution (die → kids → "evolution") · 2020→2025 · 37,000,000 born ·
// vault Dec 2025 · nine tiles open → "?" unseen · "the experiment's numbers" · EMPTY dashed estimate frame + ESTIMATE tag · judged on months already over · 1 · 100 · ALL ?
// Only numbers of data.ts (REAL.bots, REAL.evolved, REAL.frozen, REAL.unseen) and the narration. No estimate values drawn.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam } from "../../exits1/figs/01";
import { Padlock } from "../../bots/figs/01";
import { QMark, EstimateTag } from "../story";
import { Svg, Lb, Big, Pill, TickRing, Glow, dr, count, W, rp, lerp, c01, rng, EZ, EIO, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { Sw, PX, N, FL, pk, slamS, Stream, Pills3, St } from "./01";
import { REAL } from "../data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const bg = "rgba(4,9,13,0.6)";

// ── r / what / rules-word · a bot glyph draws; "magic" struck; "AI" struck; "RULES" lands.
export const Intro: React.FC<{ t: number; b: { what: number; these: number; bots: number; are: number; magic: number; notAI: number; ai: number; rules: number } }> = ({ t, b }) => {
  const e = rp(t, 0, 1.4, EIO); const blink = (t % 2.2) > 2.05 ? 0.1 : 1;
  const body = "M-90,-50 Q-90,-70 -70,-70 L70,-70 Q90,-70 90,-50 L90,60 Q90,80 70,80 L-70,80 Q-90,80 -90,60 Z";
  const card = (y: number, at: number, strikeAt: number, label: string, glyph: React.ReactNode) => { const a = rp(t, at, 0.4, EZ); const s = rp(t, strikeAt, 0.3, EIO);
    return <g opacity={a} transform={`translate(1160,${y}) scale(${0.9 + 0.1 * a})`}>
      <rect x={-250} y={-62} width={500} height={124} rx={62} fill={bg} stroke={W(0.4)} strokeWidth={1.8} strokeOpacity={1 - 0.6 * s} />
      <g opacity={1 - 0.6 * s}>{glyph}<Lb x={label.length > 8 ? 40 : 50} y={label.length > 8 ? 12 : 14} s={label} size={label.length > 8 ? 34 : 46} c="#fff" /></g>
      <line x1={-230} y1={0} x2={lerp(-230, 230, s)} y2={0} stroke={C.peach} strokeWidth={7} strokeLinecap="round" />
      {t >= strikeAt && <Rings x={0} y={0} t={t} at={strikeAt} c={C.peach} R={200} n={2} />}
    </g>; };
  const star = (cx: number, cy: number, r: number) => `M${cx},${cy - r} L${cx + r * 0.22},${cy - r * 0.22} L${cx + r},${cy} L${cx + r * 0.22},${cy + r * 0.22} L${cx},${cy + r} L${cx - r * 0.22},${cy + r * 0.22} L${cx - r},${cy} L${cx - r * 0.22},${cy - r * 0.22} Z`;
  const nodes: [number, number][] = [[-170, 0], [-140, -28], [-110, 22], [-84, -14], [-70, 26]];
  const rr = rp(t, b.rules, 0.5, EZ);
  return <Svg>
    <TickRing x={480} y={470} r={200} t={t} n={80} major={8} c={W(0.4)} o={0.7} spin={6} />
    <g transform="translate(480,480) scale(1.5)">
      {dr(body, e, "#fff", 3)}{dr("M0,-70 L0,-112", e, "#fff", 3)}{dr("M-90,-10 L-108,-10 M90,-10 L108,-10", e, "#fff", 3)}
      <circle cx={0} cy={-118} r={7} fill={POS} opacity={e} />
      <g opacity={e * blink}><circle cx={-34} cy={-8} r={13} fill={POS} /><circle cx={34} cy={-8} r={13} fill={POS} /></g>
      {dr("M-38,40 L38,40", e, "#fff", 3)}
      <g opacity={rr}>{[-8, 12, 32].map((y, k) => <line key={k} x1={-30} x2={30 - k * 12} y1={y + 40} y2={y + 40} stroke={POS} strokeWidth={3} />)}</g>
    </g>
    {[b.what, b.these, b.bots, b.are].map((at, k) => t >= at ? <Rings key={k} x={480} y={470} t={t} at={at} c={k % 2 ? "#fff" : POS} R={260 + k * 30} n={2} /> : null)}
    {card(290, b.what, b.magic, "magic", <path d={star(-190, 0, 34)} fill="none" stroke={C.peach} strokeWidth={3} transform={`rotate(${t * 40} -190 0)`} />)}
    {card(470, b.notAI - 0.1, b.ai, "artificial intelligence", <g>{nodes.map(([x, y], k) => <g key={k}>{k > 0 && <line x1={nodes[k - 1][0] - 40} y1={nodes[k - 1][1]} x2={x - 40} y2={y} stroke={LILAC} strokeWidth={2} />}<circle cx={x - 40} cy={y} r={7 + 2 * Math.sin(t * 4 + k)} fill={LILAC} /></g>)}</g>)}
    <g opacity={rr} transform={`translate(1160,740) scale(${t >= b.rules ? slamS(t, b.rules) : 1})`}>
      <Big x={0} y={0} s="RULES" size={160} c={POS} />
      {[-300, 300].map((x, k) => <line key={k} x1={x} x2={x + (k ? 90 : -90)} y1={-50} y2={-50} stroke={POS} strokeWidth={3} strokeDasharray="6 8" strokeDashoffset={-t * 30} />)}
    </g>
    {t >= b.rules && <><Rings x={1160} y={700} t={t} at={b.rules} c={POS} R={420} n={3} /><Rays x={1160} y={700} t={t} at={b.rules} c={POS} n={26} r0={200} r1={130} /></>}
  </Svg>;
};

// ── rules · 4-slot ring (market · condition · direction · hold) lights word by word; price line + candles with "simulated / real prices / fees included".
const PRICE = (() => { const R = rng(77); let v = 0; return Array.from({ length: 70 }, (_, i) => { v += (R() - 0.46) * 22; return [1160 + (i / 69) * 620, 560 - v - i * 0.8] as const; }); })();
export const RuleRing: React.FC<{ t: number; b: { each: number; slots: number[]; sim: number; real: number; fees: number } }> = ({ t, b }) => {
  const cx = 640, cy = 480, r = 230; const ring = rp(t, b.each, 0.8, EIO);
  const names = ["market", "condition", "direction", "hold"];
  const arc = (a0: number, a1: number, rr: number) => `M${cx + Math.cos(a0) * rr},${cy + Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${cx + Math.cos(a1) * rr},${cy + Math.sin(a1) * rr}`;
  const glyph = (k: number, on: number) => {
    const col = on > 0 ? POS : W(0.4);
    if (k === 0) return <g>{[-26, -9, 9, 26].map((x, j) => { const h = 16 + 14 * Math.abs(Math.sin(t * 2 + j * 1.7)) * (on > 0 ? 1 : 0.4); return <g key={j}><line x1={x} x2={x} y1={-h - 8} y2={h + 8} stroke={col} strokeWidth={2} /><rect x={x - 6} y={-h * 0.6} width={12} height={h * 1.2} fill={col} fillOpacity={0.4} stroke={col} strokeWidth={2} /></g>; })}</g>;
    if (k === 1) return <g><path d="M-36,22 L-10,-10 L10,8 L36,-22" fill="none" stroke={col} strokeWidth={3} /><path d="M-36,-18 L-10,6 L10,-12 L36,16" fill="none" stroke={col} strokeOpacity={0.6} strokeWidth={3} strokeDasharray="5 5" /><circle cx={0} cy={-2 + 3 * Math.sin(t * 4)} r={7} fill={col} /></g>;
    if (k === 2) { const up = Math.sin(t * 3) > 0; return <g><path d={up ? "M0,28 L0,-28 M-18,-10 L0,-28 L18,-10" : "M0,-28 L0,28 M-18,10 L0,28 L18,10"} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>; }
    return <g><circle r={30} fill="none" stroke={col} strokeWidth={3} /><line x1={0} y1={0} x2={Math.cos(t * 3) * 22} y2={Math.sin(t * 3) * 22} stroke={col} strokeWidth={3} strokeLinecap="round" /><circle r={4} fill={col} /></g>;
  };
  const draw = rp(t, b.real, 1.0, EIO);
  return <Svg>
    <TickRing x={cx} y={cy} r={r * 0.6} t={t} n={90} major={9} c={W(0.3)} e={ring} spin={-6} />
    {names.map((nm, k) => { const a0 = -Math.PI / 2 + (k / 4) * Math.PI * 2 + 0.07, a1 = -Math.PI / 2 + ((k + 1) / 4) * Math.PI * 2 - 0.07; const am = (a0 + a1) / 2; const on = rp(t, b.slots[k], 0.4);
      const lx = cx + Math.cos(am) * (r + 70), ly = cy + Math.sin(am) * (r + 70);
      return <g key={nm} opacity={c01(ring * 2)}>
        {dr(arc(a0, a1, r), ring, W(0.28), 2)}
        {on > 0 && <Glow d={arc(a0, a1, r)} c={POS} sw={4} e={on} />}
        <g transform={`translate(${cx + Math.cos(am) * r * 0.62},${cy + Math.sin(am) * r * 0.62}) scale(${0.8 + 0.2 * on})`} opacity={0.4 + 0.6 * on}>{glyph(k, on)}</g>
        <g opacity={0.5 + 0.5 * on} transform={`translate(${lx},${ly}) scale(${t >= b.slots[k] ? slamS(t, b.slots[k]) : 1})`}><Pill x={0} y={0} s={nm} size={32} bg={on > 0 ? POS : "rgba(255,255,255,0.55)"} /></g>
        {t >= b.slots[k] && <Rings x={cx + Math.cos(am) * r} y={cy + Math.sin(am) * r} t={t} at={b.slots[k]} c={POS} R={140} n={2} />}
      </g>; })}
    <g transform={`translate(${cx},${cy}) scale(0.8)`} opacity={ring}><rect x={-46} y={-40} width={92} height={80} rx={16} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={-16} cy={-6} r={7} fill={POS} /><circle cx={16} cy={-6} r={7} fill={POS} /><line x1={-18} x2={18} y1={16} y2={16} stroke="#fff" strokeWidth={3} /></g>
    {/* simulated · real prices · fees */}
    <g opacity={rp(t, b.sim - 0.1, 0.4)}>
      <line x1={1140} x2={1800} y1={600} y2={600} stroke={W(0.4)} strokeWidth={1.4} />
      <line x1={1140} x2={1140} y1={600} y2={300} stroke={W(0.3)} strokeWidth={1.4} />
      {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={1140 + (((t * 120 + k * 33) % 660))} cy={600} r={2.4} fill={W(0.5)} />)}
    </g>
    {draw > 0 && <g>
      <path d={PRICE.slice(0, 1 + Math.round(69 * draw)).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} fill="none" stroke="#fff" strokeWidth={3} />
      {(() => { const p = PRICE[Math.round(69 * draw)]; return <circle cx={p[0]} cy={p[1]} r={8} fill={POS} />; })()}
    </g>}
    {t >= b.fees && PRICE.filter((_, i) => i % 5 === 2).map((p, k) => { const a = rp(t, b.fees + k * 0.05, 0.25); return <line key={k} x1={p[0]} x2={p[0]} y1={p[1]} y2={p[1] + 26 * a} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />; })}
    {[[b.sim, "simulated", 690], [b.real, "real prices", 760], [b.fees, "fees included", 830]].map(([at, s, y]) => <g key={s as string} opacity={rp(t, (at as number) - 0.05, 0.25)} transform={`translate(1480,${y}) scale(${t >= (at as number) ? slamS(t, at as number) : 1})`}><Pill x={0} y={0} s={s as string} size={36} /></g>)}
    {[b.sim, b.real, b.fees].map((at, k) => t >= at ? <Rings key={k} x={1480} y={690 + 70 * k} t={t} at={at} c={k === 2 ? C.peach : POS} R={160} n={2} /> : null)}
  </Svg>;
};

// ── die / kids / nat · the swarm: worst fade coral (die) → elite breed children with mutation sparks (kids) → evolution cycles (nat).
const EL = FL.map((f, i) => [f, i] as const).filter(([f]) => f > 0.9).map(([, i]) => i).slice(0, 45);
const DEAD = FL.map((f, i) => [f, i] as const).filter(([f]) => f < 0.5).map(([, i]) => i);
const CH = Array.from({ length: 90 }, (_, j) => ({ par: EL[j % EL.length], tgt: DEAD[(j * 5 + 3) % DEAD.length], hue: j % 2 ? LILAC : C.peach }));
const TGT = new Map<number, number>(); CH.forEach((c, j) => { if (!TGT.has(c.tgt)) TGT.set(c.tgt, j); });
export const Evolve: React.FC<{ t: number; b: { month: number; worst: number; died: number; best: number; kids: number; mut: number; evo: number; minus: number; pat: number } }> = ({ t, b }) => {
  const cx = 640, cy = 500, r = 330; const dieAmt = rp(t, b.month, 1.5, EIO) * 0.5; const k0 = b.best + 0.1;
  const tb = (j: number) => k0 + j * 0.021; const evo = rp(t, b.evo, 2.2, EIO);
  const st: St = (i, q, f) => {
    let col: string = W(0.85), op = 0.3 + 0.4 * (1 - q), k = 1;
    if (f < dieAmt && t < k0) { col = NEG; k = 1.9; op = 0.95 * (1 - c01((dieAmt - f) * 3)) + 0.25; if (t > b.died) op *= 1 - 0.7 * rp(t, b.died, 0.6); }
    const cj = TGT.get(i);
    if (f < 0.5 && t >= k0) { op = cj !== undefined && t >= tb(cj) + 0.5 ? 0 : f < dieAmt ? 0.12 : op; }
    if (f > 0.9) { if (t >= b.best) { col = POS; op = 1; k = 1.9 + 0.3 * Math.sin(t * 6 + i); } }
    if (f > 0.9 - 0.45 * evo && t >= b.evo) { col = POS; op = 0.95; k = Math.max(k, 1.35); }
    return [col, op, k] as const;
  };
  const arc = (a0: number, a1: number, rr: number) => `M${cx + Math.cos(a0) * rr},${cy + Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${cx + Math.cos(a1) * rr},${cy + Math.sin(a1) * rr}`;
  const ev = rp(t, b.evo, 0.6); const ang = t * 1.6;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 40} t={t} n={110} major={11} c={t < b.best ? W(0.35) : POS} o={0.6} spin={5} />
    <Sw x={cx} y={cy} r={r} t={t} st={st} />
    {/* children flying from elite parent to a vacated slot, with mutation sparks */}
    {CH.map((c, j) => { const s = (t - tb(j)) / 0.5; if (s < 0 || t < k0) return null; const [px, py] = PX(c.par, cx, cy, r, t); const [qx, qy] = PX(c.tgt, cx, cy, r, t); const u = c01(s); const e2 = u * u * (3 - 2 * u);
      const x = lerp(px, qx, e2), y = lerp(py, qy, e2) - 40 * Math.sin(u * Math.PI);
      return <g key={j}><circle cx={x} cy={y} r={u < 1 ? 5 : 4} fill={u < 1 ? c.hue : POS} opacity={0.95} />
        {u >= 1 && s < 1.3 && <g>{[0, 1, 2, 3, 4, 5].map((q) => { const a = (q / 6) * Math.PI * 2 + j; const L = 6 + 22 * (s - 1) / 0.3; return <line key={q} x1={qx + Math.cos(a) * 8} y1={qy + Math.sin(a) * 8} x2={qx + Math.cos(a) * (8 + L)} y2={qy + Math.sin(a) * (8 + L)} stroke={c.hue} strokeWidth={2} opacity={1 - (s - 1) / 0.3} />; })}</g>}
        {u >= 1 && s >= 1.3 && <circle cx={qx} cy={qy} r={4.2} fill={POS} opacity={0.95} />}</g>; })}
    {/* month pulses */}
    {[0, 1, 2].map((k) => t >= b.month + k * 0.5 && t < b.died ? <Rings key={k} x={cx} y={cy} t={t} at={b.month + k * 0.5} c={NEG} R={380} n={1} /> : null)}
    {Array.from({ length: 8 }, (_, k) => t >= k0 + k * 0.25 && t < b.evo ? <Rings key={k} x={cx} y={cy} t={t} at={k0 + k * 0.25} c={POS} R={400} n={1} /> : null)}
    {/* evolution loop arrow */}
    <g opacity={ev}><path d={arc(ang, ang + 4.4, r + 90)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${cx + Math.cos(ang + 4.4) * (r + 90)},${cy + Math.sin(ang + 4.4) * (r + 90)} l${Math.cos(ang + 4.4 + 2.2) * 30},${Math.sin(ang + 4.4 + 2.2) * 30} M${cx + Math.cos(ang + 4.4) * (r + 90)},${cy + Math.sin(ang + 4.4) * (r + 90)} l${Math.cos(ang + 4.4 + 0.9) * 30},${Math.sin(ang + 4.4 + 0.9) * 30}`} stroke={POS} strokeWidth={5} strokeLinecap="round" /></g>
    {/* right panel */}
    {(() => { const px = 1500; const f = 1 - rp(t, b.evo - 0.1, 0.3);
      return <g>
        <g opacity={rp(t, b.month - 0.1, 0.3) * f}><Pill x={px} y={250} s="every month" size={36} />
          {Array.from({ length: 12 }, (_, k) => { const on = ((t * 5) | 0) % 12 === k; return <rect key={k} x={px - 150 + k * 25} y={300} width={20} height={30} rx={4} fill={POS} fillOpacity={on ? 0.9 : 0.15} stroke={POS} strokeWidth={1.4} />; })}</g>
        <g opacity={rp(t, b.worst - 0.05, 0.3) * f} transform={`translate(${px},420) scale(${t >= b.worst ? slamS(t, b.worst) : 1})`}><Pill x={0} y={0} s="worst die" size={44} bg={NEG} /></g>
        <g opacity={rp(t, b.best - 0.05, 0.3) * f} transform={`translate(${px},540) scale(${t >= b.best ? slamS(t, b.best) : 1})`}><Pill x={0} y={0} s="best breed" size={44} bg={POS} /></g>
        <g opacity={rp(t, b.mut - 0.05, 0.3) * f} transform={`translate(${px},660) scale(${t >= b.mut ? slamS(t, b.mut) : 1})`}><Pill x={0} y={0} s="random mutations" size={38} bg={LILAC} /></g>
        {t >= b.worst && t < b.evo && <Rings x={px} y={420} t={t} at={b.worst} c={NEG} R={180} n={2} />}
        {t >= b.best && t < b.evo && <Rings x={px} y={540} t={t} at={b.best} c={POS} R={180} n={2} />}
        {t >= b.mut && t < b.evo && <Rings x={px} y={660} t={t} at={b.mut} c={LILAC} R={180} n={2} />}
        <g opacity={ev} transform={`translate(${px},430) scale(${t >= b.evo ? slamS(t, b.evo) : 1})`}><Big x={0} y={0} s="evolution" size={110} c={POS} /></g>
        <g opacity={rp(t, b.minus, 0.3)}>
          <g transform={`translate(${px - 150},640)`}><path d="M-34,-50 L34,-50 L34,-40 L6,0 L34,40 L34,50 L-34,50 L-34,40 L-6,0 L-34,-40 Z" fill="none" stroke="#fff" strokeWidth={3.5} />
            <path d="M-6,30 L6,30 L0,14 Z" fill="#fff" opacity={0.7} />{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={Math.sin(t * 2 + k) * 2} cy={-20 + ((t * 40 + k * 14) % 56) - 0} r={2.4} fill="#fff" opacity={0.7} />)}
            <line x1={-60} y1={-60} x2={lerp(-60, 60, rp(t, b.pat, 0.35, EIO))} y2={lerp(-60, 60, rp(t, b.pat, 0.35, EIO))} stroke={C.peach} strokeWidth={7} strokeLinecap="round" /></g>
          <Lb x={px + 40} y={656} s="− patience" size={52} c="#fff" />
        </g>
      </g>; })()}
  </Svg>;
};

// ── six · timeline 2020 → 2025: six generations (mini swarms getting greener), a cursor sweeping.
export const Years: React.FC<{ t: number; b: { ran: number; from: number; to: number } }> = ({ t, b }) => {
  const x0 = 330, dx = 252, y = 470; const sweep = rp(t, b.from - 0.1, b.to - b.from + 0.25, EIO);
  return <Svg>
    <line x1={x0 - 120} x2={rp(t, 0, 0.6, EZ) * (1660 - x0 + 120) + x0 - 120} y1={y + 150} y2={y + 150} stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 72 }, (_, k) => { const x = x0 - 80 + (k / 71) * (1590 - x0 + 160); const on = (x - (x0 - 80)) / (1590 - x0 + 160) <= sweep; return <line key={k} x1={x} x2={x} y1={y + 150 - (k % 12 === 0 ? 20 : 9)} y2={y + 150 + (k % 12 === 0 ? 20 : 9)} stroke={on ? POS : W(0.3)} strokeWidth={on ? 2 : 1.2} />; })}
    {Array.from({ length: 6 }, (_, k) => { const at = lerp(b.from, b.to, k / 5); const a = rp(t, at - 0.05, 0.35, EZ); const x = x0 + k * dx; const share = 0.08 + k * 0.17;
      const st: St = (_i, q, f) => f > 1 - share ? [POS, 0.95, 1.5] as const : [W(0.85), 0.3 + 0.4 * (1 - q), 1] as const;
      return <g key={k} opacity={a}>
        <Sw x={x} y={y} r={190} e={0.14} t={t + k * 3} st={st} o={0.95} spin={6} />
        <circle cx={x} cy={y} r={92} fill="none" stroke={k === 5 ? POS : W(0.35)} strokeWidth={k === 5 ? 3 : 1.4} strokeDasharray="3 8" />
        <g transform={`translate(${x},${y + 215}) scale(${t >= at ? slamS(t, at) : 1})`}><Lb x={0} y={0} s={String(2020 + k)} size={44} c={k === 5 ? POS : "#fff"} /></g>
        {t >= at && <Rings x={x} y={y} t={t} at={at} c={POS} R={170} n={2} />}
        <line x1={x} x2={x} y1={y + 100} y2={y + 150} stroke={W(0.3)} strokeDasharray="2 6" />
      </g>; })}
    <g opacity={rp(t, b.ran, 0.3)}><Pill x={960} y={170} s={`evolved ${REAL.evolved}`} size={44} /></g>
    <g transform={`translate(${lerp(x0 - 80, 1590 + 80, sweep)},${y + 150})`}><path d="M0,-26 L14,0 L0,26 L-14,0 Z" fill={POS} /><circle r={26 + 6 * Math.sin(t * 8)} fill="none" stroke={POS} strokeOpacity={0.5} /></g>
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={x0 - 120 + (((t * 380 + k * 120) % 1900))} cy={y + 150} r={3} fill={POS} opacity={0.5} />)}
  </Svg>;
};

// ── born · swarm blooms with birth flashes; 37,000,000 lands on "million" and holds.
export const Born: React.FC<{ t: number; b: { cnt: number; land: number; bots: number; born: number } }> = ({ t, b }) => {
  const v = count(t, b.cnt, b.land - b.cnt, REAL.bots); const landed = t >= b.land; const R = rng(Math.floor(t * 12) + 5);
  const st: St = (i, q) => [W(0.85), 0.35 + 0.45 * (1 - q), 1 + (pk(t, b.born, 0.5) * 0.9)] as const;
  return <Svg>
    <TickRing x={560} y={470} r={380} t={t} n={100} major={10} c={POS} o={0.5} spin={5} />
    <Sw x={560} y={470} r={330} t={t} e={rp(t, 0, b.land - b.cnt + 0.4, EIO)} st={st} />
    {Array.from({ length: 5 }, (_, k) => { const i = Math.floor(R() * N * rp(t, 0, 1, EIO)); const [x, y] = PX(i, 560, 470, 330, t); const ph = (t * 12) % 1; return <circle key={k} cx={x} cy={y} r={6 + 22 * ph} fill="none" stroke={POS} strokeWidth={2.4} opacity={1 - ph} />; })}
    <g opacity={rp(t, b.cnt - 0.05, 0.2)} transform={`translate(1370,490) scale(${landed ? slamS(t, b.land) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={140} c={landed ? POS : "#fff"} /></g>
    <g opacity={rp(t, b.bots, 0.3)}><Pill x={1370} y={600} s="bots" size={44} /></g>
    {t >= b.land && <><Rings x={560} y={470} t={t} at={b.land} c={POS} R={520} n={4} /><Rays x={560} y={470} t={t} at={b.land} c={POS} n={24} r0={330} r1={160} /></>}
    {t >= b.born && <><Rings x={560} y={470} t={t} at={b.born} c="#fff" R={560} n={3} /><Rays x={560} y={470} t={t} at={b.born} c="#fff" n={32} r0={340} r1={200} /></>}
    <g opacity={rp(t, b.born - 0.1, 0.3)}><Pill x={1370} y={720} s="born" size={50} bg={POS} /></g>
  </Svg>;
};

// ── vault · the swarm freezes (teal, stops turning), a tick ring closes, the padlock shuts, "Dec 2025".
export const Vault: React.FC<{ t: number; b: { exp: number; froze: number; dec: number; yr: number } }> = ({ t, b }) => {
  const fz = rp(t, b.froze, 0.5, EZ); const lk = rp(t, b.froze, 0.45, EIO);
  const st: St = (_i, q, f) => fz > 0.5 ? [TEAL, 0.55 + 0.35 * (1 - q), 1] as const : [W(0.85), 0.3 + 0.4 * (1 - q), 1] as const;
  return <Svg>
    <Sw x={560} y={470} r={330} t={fz > 0.5 ? b.froze : t} st={st} spin={fz > 0.5 ? 0 : 1.2} />
    <TickRing x={560} y={470} r={385} t={t} n={120} major={10} c={TEAL} o={0.8} e={fz} spin={fz > 0.9 ? 0 : 4} />
    {Array.from({ length: 24 }, (_, k) => { const R = rng(k + 1); const x = 200 + R() * 720; const y = ((t * (30 + R() * 30) + R() * 900) % 900) + 40; return fz > 0.3 ? <g key={k} opacity={0.5 * fz}><line x1={x - 5} x2={x + 5} y1={y} y2={y} stroke={TEAL} /><line x1={x} x2={x} y1={y - 5} y2={y + 5} stroke={TEAL} /></g> : null; })}
    <g transform="translate(1300,390) scale(1.9)"><Padlock x={0} y={0} s={1} open={1 - lk} c={fz > 0.5 ? TEAL : "#fff"} /></g>
    <g opacity={rp(t, b.exp - 0.05, 0.3)}><Pill x={1300} y={150} s="the experiment" size={38} /></g>
    <g opacity={rp(t, b.dec - 0.05, 0.25)} transform={`translate(1300,700) scale(${t >= b.dec ? slamS(t, b.dec) : 1})`}><Big x={0} y={0} s={REAL.frozen} size={130} c={t >= b.yr ? TEAL : "#fff"} /></g>
    {t >= b.froze && <><Rings x={560} y={470} t={t} at={b.froze} c={TEAL} R={500} n={4} /><Rings x={1300} y={420} t={t} at={b.froze + 0.3} c={TEAL} R={260} n={3} /></>}
        {t >= b.yr && <Rays x={1300} y={690} t={t} at={b.yr} c={TEAL} n={22} r0={160} r1={110} />}
  </Svg>;
};

// ── nine + unseen · nine tiles open one by one (Jan–Sep 2026), then every tile shows "?" (no bot had seen).
export const NineQ: React.FC<{ t: number; b: { let: number; nine: number; unseen: number; seen: number } }> = ({ t, b }) => {
  const tx = (i: number) => 960 + (i - 4) * 175; const op = (i: number) => b.let + i * 0.2; const st: St = (_i, q) => [TEAL, 0.5 + 0.35 * (1 - q), 1] as const;
  return <Svg>
    <Sw x={960} y={190} r={125} t={0} spin={0} st={st} />
    <TickRing x={960} y={190} r={150} t={t} n={60} major={6} c={TEAL} o={0.7} spin={3} />
    {MONTHS.map((m, i) => {
      const o = rp(t, op(i), 0.35, EIO); const q = rp(t, b.unseen + i * 0.14, 0.3, EZ); const x = tx(i); const flap = Math.abs(1 - 2 * Math.min(1, o * 1.0)) ; const sw = pk(t, b.unseen + i * 0.14, 0.5);
      return <g key={m} transform={`translate(${x},520)`}>
        <rect x={-74} y={-92} width={148} height={184} rx={18} fill={POS} fillOpacity={0.06 + 0.12 * o} stroke={q > 0.5 ? C.peach : o > 0.5 ? POS : W(0.5)} strokeWidth={2.6 + 2 * sw} strokeDasharray={q > 0.5 ? "9 7" : undefined} />
        <g opacity={o}><Lb x={0} y={-30} s={m} size={44} c="#fff" /><rect x={-50} y={-6} width={100} height={4} fill={POS} opacity={0.6} /></g>
        <g opacity={q} transform={`translate(0,40) scale(${0.7 + 0.3 * q + 0.3 * sw})`}><text textAnchor="middle" y={44} fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300}>?</text></g>
        {o < 1 && <g transform={`scale(${flap},1)`}><rect x={-74} y={-92} width={148} height={184} rx={18} fill="rgba(4,9,13,0.8)" stroke={W(0.6)} strokeWidth={2} /><line x1={-60} y1={-70} x2={60} y2={70} stroke={W(0.2)} /><line x1={60} y1={-70} x2={-60} y2={70} stroke={W(0.2)} /></g>}
        {t >= op(i) && t < op(i) + 1 && <Rings x={0} y={0} t={t} at={op(i)} c={POS} R={150} n={1} />}
        <Stream t={t} a={[960 - x, -330]} b={[0, -96]} t0={op(i) - 0.35} t1={op(i) + 0.05} c={TEAL} n={4} dur={0.4} lift={0} />
      </g>; })}
    <g opacity={rp(t, b.nine - 0.05, 0.3)} transform={`translate(960,720) scale(${t >= b.nine ? slamS(t, b.nine) : 1})`}><Pill x={0} y={0} s={REAL.unseen} size={50} /></g>
    <g opacity={rp(t, b.unseen - 0.05, 0.3)} transform={`translate(960,840) scale(${t >= b.unseen ? slamS(t, b.unseen) : 1})`}><Pill x={0} y={0} s="unseen" size={50} bg={C.peach} /></g>
    {t >= b.unseen && <Rings x={960} y={840} t={t} at={b.unseen} c={C.peach} R={300} n={2} />}
    {t >= b.seen && <Rings x={960} y={520} t={t} at={b.seen} c={C.peach} R={760} n={3} />}
  </Svg>;
};

// ── mine · source-tag glyph with "the experiment's numbers"; "mine" struck out.
export const Mine: React.FC<{ t: number; b: { these: number; numbers: number; not: number; mine: number } }> = ({ t, b }) => {
  const e = rp(t, 0, 0.9, EIO); const s = rp(t, b.mine - 0.05, 0.3, EIO); const tag = "M-150,-70 L90,-70 L170,0 L90,70 L-150,70 Z";
  return <Svg>
    <TickRing x={960} y={470} r={260} t={t} n={90} major={9} c={W(0.4)} o={0.6} spin={6} />
    <g transform="translate(960,470) scale(1.35)">{dr(tag, e, "#fff", 3.5)}<circle cx={128} cy={0} r={13} fill="none" stroke="#fff" strokeWidth={3} opacity={e} />
      <g opacity={e}>{[-10, 10, 30].map((y, k) => <line key={k} x1={-110} x2={-30 + k * -10} y1={y - 10} y2={y - 10} stroke={POS} strokeWidth={4} strokeLinecap="round" />)}</g>
      <path d="M170,0 Q220,10 230,60" fill="none" stroke={W(0.6)} strokeWidth={2.5} strokeDasharray="3 7" strokeDashoffset={-t * 20} opacity={e} /></g>
    <g opacity={rp(t, b.these, 0.3)}>
      {[0, 1, 2].map((k) => <rect key={k} x={290 + k * 44} y={560 - [90, 140, 190][k]} width={28} height={[90, 140, 190][k]} fill="none" stroke={POS} strokeWidth={2.4} />)}
      <line x1={270} x2={440} y1={560} y2={560} stroke={W(0.5)} strokeWidth={1.6} />
      <Stream t={t} a={[440, 470]} b={[760, 470]} t0={b.numbers - 0.2} t1={b.mine + 0.8} c={POS} n={8} lift={50} />
    </g>
    <g opacity={rp(t, b.not - 0.1, 0.3) * (1 - 0.55 * s)} transform="translate(1540,470)">
      <circle r={110} fill="none" stroke={W(0.55)} strokeWidth={2.2} strokeDasharray="8 8" strokeDashoffset={t * 15} /><Lb x={0} y={16} s="mine" size={54} c="#fff" />
      <line x1={-95} y1={-60} x2={lerp(-95, 95, s)} y2={lerp(-60, 60, s)} stroke={C.peach} strokeWidth={8} strokeLinecap="round" /></g>
    {t >= b.mine && <Rings x={1540} y={470} t={t} at={b.mine} c={C.peach} R={240} n={2} />}
    <g opacity={rp(t, b.these - 0.05, 0.3)} transform={`translate(960,780) scale(${t >= b.these ? slamS(t, b.these) : 1})`}><Pill x={0} y={0} s="the experiment's numbers" size={46} /></g>
    {t >= b.numbers && <Rings x={960} y={470} t={t} at={b.numbers} c={POS} R={330} n={2} />}
  </Svg>;
};

// ── mine2 · "later, in estimates, and labelled": a timeline into the future; an EMPTY dashed band frame (no numbers) + the ESTIMATE tag.
export const Mine2: React.FC<{ t: number; b: { mine: number; later: number; est: number; lab: number } }> = ({ t, b }) => {
  const ar = rp(t, b.later, 0.7, EIO); const fr = rp(t, b.est - 0.1, 0.6, EZ);
  return <Svg>
    <line x1={200} x2={1700} y1={430} y2={430} stroke={W(0.35)} strokeWidth={1.8} />
    {Array.from({ length: 30 }, (_, k) => <line key={k} x1={200 + k * 50} x2={200 + k * 50} y1={420 + 3 * Math.sin(t * 2 + k)} y2={440} stroke={W(0.25)} />)}
    <g transform="translate(380,430)"><circle r={16} fill="#fff" /><circle r={30 + 6 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /><Lb x={0} y={-56} s="mine" size={36} c="#fff" /></g>
    <path d="M440,430 L1700,430 M1670,408 L1700,430 L1670,452" fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 30} pathLength={1} opacity={ar} />
    <g opacity={rp(t, b.later - 0.05, 0.3)} transform={`translate(700,350) scale(${t >= b.later ? slamS(t, b.later) : 1})`}><Pill x={0} y={0} s="later" size={40} /></g>
    {t >= b.later && <Rings x={700} y={350} t={t} at={b.later} c={C.peach} R={200} n={2} />}
    {/* empty estimate frame */}
    <g opacity={fr} transform={`translate(1180,620)`}>
      <line x1={-340} x2={340} y1={80} y2={80} stroke={W(0.45)} strokeWidth={1.6} />
      {Array.from({ length: 14 }, (_, k) => <line key={k} x1={-340 + k * 52} x2={-340 + k * 52} y1={72 + 4 * Math.sin(t * 2 + k)} y2={88} stroke={W(0.3)} strokeWidth={1.4} />)}
      <rect x={-300} y={-42} width={600} height={84} rx={42} fill={C.peach} fillOpacity={0.08 + 0.04 * Math.sin(t * 2.4)} stroke={C.peach} strokeWidth={3} strokeDasharray="14 9" strokeDashoffset={-t * 18} />
      <rect x={-60} y={-22} width={120} height={44} rx={22} fill="none" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="5 7" />
    </g>
    <EstimateTag x={1180} y={780} t={t} e={rp(t, b.est - 0.05, 0.4)} size={40} />
    {t >= b.est && <Rings x={1180} y={620} t={t} at={b.est} c={C.peach} R={380} n={2} />}
    <g opacity={rp(t, b.lab - 0.05, 0.3)} transform={`translate(1180,885) scale(${t >= b.lab ? slamS(t, b.lab) : 1})`}><Pill x={0} y={0} s="labelled" size={38} /></g>
    {t >= b.lab && <Rings x={1180} y={780} t={t} at={b.lab} c={C.peach} R={260} n={3} />}
  </Svg>;
};

// ── ask · timeline: evolved years · frozen Dec 2025 · nine unseen months; a judge marker slides to the nine months ("already over").
export const Ask: React.FC<{ t: number; b: { only: number; judged: number; fairly: number; months: number; seen: number } }> = ({ t, b }) => {
  const y = 520; const mk = rp(t, 0.1, b.judged + 0.4, EIO); const mx = lerp(200, 1270, mk) ; const sweep = rp(t, b.judged + 0.3, 1.6, EIO);
  const tx = (i: number) => 880 + i * 100; const mxx = mk < 1 ? mx : lerp(1270, 1790, sweep);
  return <Svg>
    <line x1={200} x2={1790} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.8} />
    {Array.from({ length: 72 }, (_, k) => { const x = 200 + (k / 71) * 540; return <line key={k} x1={x} x2={x} y1={y - (k % 12 ? 8 : 20)} y2={y + (k % 12 ? 8 : 20)} stroke={mxx > x ? C.peach : POS} strokeOpacity={mxx > x && t > b.only ? 0.4 : 0.8} strokeWidth={1.6} />; })}
    <g opacity={rp(t, 0.1, 0.3)}><Lb x={470} y={y + 90} s="evolved here" size={34} c={W(0.8)} /></g>
    <g transform="translate(790,520)"><Padlock x={0} y={-30} s={0.5} open={0} c={TEAL} /></g>
    {MONTHS.map((m, i) => { const lit = rp(t, b.judged + 0.3 + (i / 9) * 1.6, 0.3); return <g key={m} transform={`translate(${tx(i) + 80},${y})`}>
      <rect x={-38} y={-52} width={76} height={104} rx={12} fill={POS} fillOpacity={0.05 + 0.3 * lit} stroke={lit > 0.5 ? POS : W(0.5)} strokeWidth={2 + lit} strokeDasharray={lit > 0.5 ? undefined : "6 5"} />
      <Lb x={0} y={10} s={lit > 0.5 ? m : "?"} size={lit > 0.5 ? 30 : 56} c={lit > 0.5 ? "#fff" : C.peach} />
      {lit > 0 && lit < 1 && <Rings x={0} y={0} t={t} at={b.judged + 0.3 + (i / 9) * 1.6} c={POS} R={90} n={1} />}
    </g>; })}
    <g opacity={rp(t, b.judged, 0.3)}><Lb x={1275} y={y + 110} s="unseen months" size={34} c={W(0.8)} /></g>
    {/* judge marker */}
    <g transform={`translate(${mxx},${y})`}>
      <path d="M0,-20 L16,0 L0,20 L-16,0 Z" fill="#fff" /><circle r={28 + 7 * Math.sin(t * 7)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      <line x1={0} x2={0} y1={-26} y2={-150} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} strokeDasharray="4 6" />
    </g>
    <g transform={`translate(${mxx},${y - 190})`} opacity={rp(t, 0.1, 0.3)}><Pill x={0} y={0} s="judge" size={38} /></g>
    <g opacity={rp(t, b.judged - 0.05, 0.3)} transform={`translate(1270,${y - 300}) scale(${t >= b.judged ? slamS(t, b.judged) : 1})`}><Pill x={0} y={0} s="judged here" size={44} bg={POS} /></g>
    <g opacity={rp(t, b.months - 0.05, 0.3)} transform={`translate(1270,${y + 190}) scale(${t >= b.months ? slamS(t, b.months) : 1})`}><Pill x={0} y={0} s="months already over" size={40} /></g>
    {t >= b.months && <Rings x={1270} y={y} t={t} at={b.months} c={POS} R={420} n={3} />}
    {t >= b.only && <Rings x={480} y={y} t={t} at={b.only} c={C.peach} R={240} n={2} />}
    {t >= b.seen && <Rays x={1270} y={y} t={t} at={b.seen} c={POS} n={26} r0={380} r1={140} />}
  </Svg>;
};

// ── hook · nine tiles, "?" over the swarm, pills 1 · 100 · ALL light in turn.
export const Hook: React.FC<{ t: number; b: { nine: number; one: number; q: number; how: number; many: number; bots: number; fol: number } }> = ({ t, b }) => {
  const cx = 960, cy = 560, r = 290; const allE = rp(t, b.bots, 0.9, EIO) * 1.2;
  const st: St = (i, q) => {
    let col: string = W(0.85), op = 0.3 + 0.4 * (1 - q), k = 1;
    if (q < allE) { col = POS; op = 0.9; k = 1.25; }
    if (i % 9 === 4 && t >= b.many + (i / N) * 0.3) { col = q < allE ? POS : "#fff"; op = 1; k = 1.9; }
    if (i === 160 && t >= b.how) { col = "#fff"; op = 1; k = 3.6; }
    return [col, op, k] as const;
  };
  return <Svg>
    <Sw x={cx} y={cy} r={r} t={t} e={rp(t, 0, 0.8, EIO)} o={0.5} st={st} />
    <TickRing x={cx} y={cy} r={r + 40} t={t} n={110} major={11} c={W(0.35)} o={0.6} spin={5} />
    {MONTHS.map((m, i) => { const a = rp(t, b.nine + i * 0.07, 0.3, EZ); return <g key={m} opacity={a} transform={`translate(${tx9(i)},170) scale(${0.7 + 0.3 * a})`}>
      <rect x={-48} y={-38} width={96} height={76} rx={12} fill={POS} fillOpacity={0.12 + 0.3 * pk(t, b.nine + i * 0.07, 0.5)} stroke={POS} strokeWidth={2.2} /><Lb x={0} y={10} s={m} size={30} c="#fff" /></g>; })}
    <g opacity={rp(t, b.nine, 0.3)}><Lb x={960} y={260} s={REAL.unseen} size={32} c={W(0.75)} /></g>
    <QMark t={t} x={cx} y={cy - 40} size={320} at={b.q} fs={false} />
    <Pills3 t={t} at={[b.how, b.many, b.bots]} cx={960} y={870} gap={300} size={58} labels={false} lit={2} litAt={b.fol} />
    {t >= b.fol && <Rings x={cx} y={cy} t={t} at={b.fol} c={POS} R={560} n={3} />}
    {t >= b.nine && <Rings x={cx} y={cy} t={t} at={b.nine} c="#fff" R={520} n={2} />}
  </Svg>;
};
const tx9 = (i: number) => 960 + (i - 4) * 120;
void slam;
