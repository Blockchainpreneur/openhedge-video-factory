// gpt7 · 06_results — new figures (agent gpt7b).
import React from "react";
import { C, POS, NEG, display } from "../../../style/tokens";
import { rp, lerp, c01, fmt, Tag, EIO, EZ, LILAC, TEAL, GOLD } from "../../gpt2/hooks";
import { SRC } from "../data";
import { L, Big, P, arc, wedge, W } from "../../gpt2/figs/A05";
import { GiantCube7b, HitBurst } from "./04";
import { Svg7 } from "./05";
import { QMark } from "../story";

// open / tie — the vault dial spins open (fast), then on "tie" (HARD HIT) the two error rings coincide: tiny 3.8644 vs counting 3.8647
export const VaultTie7: React.FC<{ t: number; tie: number }> = ({ t, tie: b }) => {
  const cx = 660, cy = 480, R = 250; const spin = (1 - rp(t, 0, 1.1, EIO)) * Math.PI * 3; const open = rp(t, 0.3, 0.9, EIO); const tie = rp(t, b, 0.5, EIO);
  const r1 = R * (SRC.tiny / 3.9), r2 = R * (SRC.counting / 3.9);
  return <Svg7>
    <g transform={`rotate(${(spin * 180) / Math.PI} ${cx} ${cy})`} opacity={1 - tie * 0.75}>
      {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2; const [x1, y1] = P(a, R + 40, cx, cy), [x2, y2] = P(a, R + (i % 10 ? 52 : 70), cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(i % 10 ? 0.3 : 0.8)} strokeWidth={i % 10 ? 1.2 : 2.5} />; })}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const [x, y] = P(a, R + 100, cx, cy); return <L key={i} x={x} y={y + 9} s={String(i * 10)} size={24} />; })}
    </g>
    <path d={`M${cx},${cy - R - 34} l-14,-26 l28,0 Z`} fill={C.peach} />
    <path d={arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + open * Math.PI * 2 - 0.001)} fill="none" stroke={C.peach} strokeWidth={14} opacity={1 - tie * 0.6} />
    <Big x={cx} y={cy + 40} s="2026" size={120} a="middle" c={C.peach} o={rp(t, 0.2) * (1 - rp(t, b, 0.15))} />
    <g opacity={tie}><circle cx={cx} cy={cy} r={r2} fill="none" stroke={W(0.95)} strokeWidth={6} /><circle cx={cx} cy={cy} r={r1} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="10 8" />
      <L x={cx} y={cy - 10} s="H" c="#fff" size={60} /><L x={cx} y={cy + 40} s="bits / min" size={26} /></g>
    <g opacity={tie}><Tag x={1200} y={300} s="tiny AI" bg={TEAL} size={28} /><Big x={1290} y={330} s={fmt(SRC.tiny, 4)} o={rp(t, b + 0.05, 0.35)} size={110} c={TEAL} />
      <Tag x={1200} y={520} s="count" size={28} /><Big x={1290} y={550} s={fmt(SRC.counting, 4)} o={rp(t, b + 0.25, 0.35)} size={110} /></g>
    <L x={1290} y={680} s="Δ = 0.0003" c={C.peach} size={44} a="start" o={rp(t, b + 0.9)} />
    {t >= b && <HitBurst t={t - b} x={cx} y={cy} col={TEAL} r={R} />}
  </Svg7>;
};

// consult2 — "not artificial intelligence": the net glyph is struck; "a consultant": a briefcase and the 2×2 matrix, billed by the hour
export const Consultant: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const st = rp(t, b[0], 0.4, EIO); const cs = rp(t, b[1], 0.6, EIO);
  const nodes = [[-90, -80], [-90, 0], [-90, 80], [0, -110], [0, -36], [0, 36], [0, 110], [90, -40], [90, 40]] as const; const ed: [number, number][] = [];
  for (let i = 0; i < 3; i++) for (let j = 3; j < 7; j++) ed.push([i, j]); for (let j = 3; j < 7; j++) for (let k = 7; k < 9; k++) ed.push([j, k]);
  const bx = 1080, by = 530, S = 260; const dotE = rp(t, b[1] + 0.5, 0.8, EIO);
  return <Svg7>
    <g transform="translate(440,470) scale(1.5)" opacity={lerp(1, 0.35, cs)}>
      {ed.map(([a, c], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[c][0]} y2={nodes[c][1]} stroke={W(0.4)} strokeWidth={1.4} opacity={rp(t, 0.02 * i, 0.3)} />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={C.peach} opacity={rp(t, 0.05 * i, 0.3)} />)}
      <line x1={-150} y1={150} x2={150} y2={-150} stroke={NEG} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${st} 1`} />
    </g>
    <L x={440} y={800} s="AI" size={40} c={NEG} o={st} />
    <g opacity={cs}>
      {/* the 2×2 */}
      <line x1={bx} x2={bx + 2 * S} y1={by} y2={by} stroke="#fff" strokeWidth={3} pathLength={1} strokeDasharray={`${cs} 1`} />
      <line x1={bx + S} x2={bx + S} y1={by - S} y2={by + S} stroke="#fff" strokeWidth={3} pathLength={1} strokeDasharray={`${cs} 1`} />
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j], k) => <rect key={k} x={bx + i * S + 10} y={by - S + j * S + 10} width={S - 20} height={S - 20} rx={14} fill={k === 1 ? GOLD : "#fff"} fillOpacity={k === 1 ? 0.18 * dotE : 0.04} />)}
      <circle cx={lerp(bx + 60, bx + 1.5 * S, dotE)} cy={lerp(by + S - 60, by - 0.5 * S, dotE)} r={18} fill={GOLD} />
      {/* briefcase */}
      <g transform={`translate(${bx + S},${by - S - 85})`}><rect x={-70} y={-40} width={140} height={90} rx={12} fill="none" stroke={GOLD} strokeWidth={4} /><path d="M-28,-40 v-18 h56 v18" fill="none" stroke={GOLD} strokeWidth={4} /><line x1={-70} x2={70} y1={0} y2={0} stroke={GOLD} strokeWidth={2} /></g>
      <Tag x={bx + S} y={by + S + 60} s="$ / hour" size={30} bg={GOLD} o={rp(t, b[1] + 0.9)} />
    </g>
  </Svg7>;
};

// ceo — "the fix is more compute": a chip grid quadruples on each beat (1 → 4 → 16 → 64)
export const ComputeGrid: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const lvl = [0, ...b].filter((x) => t >= x).length - 1; const k = Math.pow(2, Math.max(0, lvl)); const e = rp(t, [0, ...b][Math.max(0, lvl)], 0.45, EZ); const S = 560, x0 = 420, y0 = 190;
  const cell = S / k; const prev = lvl > 0 ? Math.pow(2, lvl - 1) : 1;
  return <Svg7>
    {Array.from({ length: k * k }, (_, i) => { const r = Math.floor(i / k), c = i % k; const isOld = r < prev && c < prev && lvl > 0 ? 1 : 0; const o = isOld ? 1 : e; const pad = Math.max(2, cell * 0.08);
      return <g key={i} opacity={o}><rect x={x0 + c * cell + pad} y={y0 + r * cell + pad} width={cell - 2 * pad} height={cell - 2 * pad} rx={Math.max(2, cell * 0.1)} fill={GOLD} fillOpacity={0.15} stroke={GOLD} strokeWidth={cell > 60 ? 3 : 1.5} />
        {cell > 60 && <rect x={x0 + c * cell + cell * 0.32} y={y0 + r * cell + cell * 0.32} width={cell * 0.36} height={cell * 0.36} rx={4} fill={GOLD} fillOpacity={0.5} />}</g>; })}
    <rect x={x0 - 14} y={y0 - 14} width={S + 28} height={S + 28} rx={18} fill="none" stroke={W(0.3)} strokeWidth={2} />
    <Big x={1180} y={460} s={`${k * k}×`} size={180} c={GOLD} />
    <L x={1190} y={530} s="compute" a="start" size={34} c="#fff" />
    <g opacity={rp(t, b[2], 0.4)}><path d="M1600,560 L1600,260 M1560,310 L1600,260 L1640,310" fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>
  </Svg7>;
};

// uncle — the casino: a roulette wheel whose pockets read "more"; the hub says compute; the ball lands on coral
export const Roulette7: React.FC<{ t: number; land: number }> = ({ t, land }) => {
  const cx = 760, cy = 500, R = 330, n = 18; const e = c01(t / land); const ease = 1 - Math.pow(1 - e, 3); const wa = ease * Math.PI * 5 + (t > land ? (t - land) * 0.15 : 0);
  const pk = 4; const pocket = (i: number) => -Math.PI / 2 + ((i + 0.5) / n) * Math.PI * 2; const ballA = wa + pocket(pk) - Math.pow(1 - e, 2) * Math.PI * 9; const ballR = lerp(R - 18, R - 70, ease);
  const [bxx, byy] = P(ballA, ballR, cx, cy); const hit = t >= land;
  return <Svg7>
    <circle cx={cx} cy={cy} r={R + 24} fill="none" stroke={W(0.5)} strokeWidth={3} />
    <g transform={`rotate(${(wa * 180) / Math.PI} ${cx} ${cy})`}>
      {Array.from({ length: n }, (_, i) => { const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / n; const col = i === 0 ? POS : i % 2 ? NEG : "#fff"; const lit = hit && i === pk;
        const [tx, ty] = P((a0 + a1) / 2, R - 120, cx, cy); const deg = (((a0 + a1) / 2) * 180) / Math.PI + 90;
        return <g key={i}><path d={wedge(cx, cy, R, a0, a1)} fill={col} fillOpacity={lit ? 0.75 : i % 2 ? 0.28 : 0.08} stroke={W(0.35)} strokeWidth={1.2} />
          {i % 3 === 1 && <text x={tx} y={ty} transform={`rotate(${deg} ${tx} ${ty})`} textAnchor="middle" fontFamily={display} fontSize={26} fill="#fff" opacity={0.85}>more</text>}</g>; })}
      <circle cx={cx} cy={cy} r={R - 170} fill="rgba(4,9,13,0.75)" stroke={GOLD} strokeWidth={3} />
      {Array.from({ length: 4 }, (_, i) => { const a = (i / 4) * Math.PI * 2; const [x1, y1] = P(a, 30, cx, cy), [x2, y2] = P(a, R - 175, cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD} strokeWidth={3} />; })}
    </g>
    <circle cx={cx} cy={cy} r={70} fill="rgba(4,9,13,0.9)" stroke={GOLD} strokeWidth={3} />
    <L x={cx} y={cy + 10} s="compute" size={26} c={GOLD} />
    <circle cx={bxx} cy={byy} r={14} fill="#fff" />
    {hit && <HitBurst t={t - land} x={bxx} y={byy} col={NEG} r={60} />}
  </Svg7>;
};

// remember — the class: three classmates in a row; the giant sits in the corner and gets the cone on "worst"
export const Dunce: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const gy = 790; const cls = [[300, 34, TEAL], [500, 62, LILAC], [800, 110, C.peach]] as const; const ga = 190, gx = 1450; const cap = rp(t, b[1], 0.55, EZ); const glow = rp(t, b[0], 0.3) * (1 - rp(t, b[0] + 0.6, 0.6));
  const top = gy - 2 * ga; const capY = lerp(top - 420, top - 4, cap);
  return <Svg7>
    <line x1={160} x2={1760} y1={gy + 2} y2={gy + 2} stroke={W(0.3)} strokeWidth={2} />
    {cls.map(([x, a, col], i) => <GiantCube7b key={i} t={t} x={x} y={gy - a} a={a} n={2 + i} col={col} draw={rp(t, 0.05 + i * 0.12, 0.5, EIO)} o={lerp(1, 0.55, rp(t, b[2], 0.6))} />)}
    <GiantCube7b t={t} x={gx} y={gy - ga} a={ga * (1 + 0.04 * glow)} n={6} draw={rp(t, 0.1, 0.7, EIO)} />
    {/* the cone: a striped isosceles triangle dropping onto the giant's top vertex */}
    <g opacity={cap} transform={`translate(${gx},${capY}) rotate(${lerp(-18, -8, cap)})`}>
      <path d="M-70,0 L0,-230 L70,0 Z" fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
      {[0.3, 0.55, 0.8].map((f, i) => <line key={i} x1={-70 * f} x2={70 * f} y1={-230 * (1 - f)} y2={-230 * (1 - f)} stroke={NEG} strokeWidth={3} />)}
      <circle cy={-236} r={10} fill={NEG} />
    </g>
    {t >= b[1] + 0.45 && <HitBurst t={t - b[1] - 0.45} x={gx} y={top} col={NEG} r={80} />}
  </Svg7>;
};

// but — "that 1.6%": a thick mint ring with 1.6% at its heart; on "made of" it splits into two unknown parts; the "?" takes over
export const Ring16: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 760, cy = 480, R = 300; const d = rp(t, 0.05, 0.9, EIO); const num = rp(t, b[0], 0.4); const sp = rp(t, b[1], 0.7, EIO); const gap = 0.12 * sp; const cut = 0.55;
  const A = (f: number) => -Math.PI / 2 + f * Math.PI * 2;
  return <Svg7>
    <path d={arc(cx, cy, R, A(0) + gap, A(d * (sp > 0 ? cut : 1)) - (sp > 0 ? gap : 0.0001))} fill="none" stroke={sp > 0 ? TEAL : POS} strokeWidth={54} strokeLinecap="butt" />
    {sp > 0 && <path d={arc(cx, cy, R + 40 * sp, A(cut) + gap, A(1) - gap)} fill="none" stroke={LILAC} strokeWidth={54} />}
    <Big x={cx} y={cy + 50} s="1.6%" size={150} a="middle" c={POS} o={num} />
    <QMark t={t} at={b[2]} x={1480} y={470} size={320} fs={false} />
  </Svg7>;
};
