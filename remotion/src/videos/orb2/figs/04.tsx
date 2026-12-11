// ORB v2 · 04_reproduce — new figures (the rest of the act reuses v1 ../../orb/figs/05).
// guess: two sealed isometric boxes + stopwatch · romantic: a heart typed into one spreadsheet cell (=B2=C2)
// worse: three verified numbers stamped · why: THE QUESTION MARK motif (fork $25,000 → $6.6M | $18,587, pulsing "?"), shared by 05/06.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, Lb, Hero, W, pth, dr, P2 } from "../../orb/figs/07";
import { SRC } from "../data";

const PE = (a: number) => `rgba(242,211,190,${a})`;
const lin = (u: number) => u;

/** A small coral "2¢" coin (the villain). */
export const Cent: React.FC<{ x: number; y: number; r?: number; t: number; s?: string; spin?: number; o?: number }> = ({ x, y, r = 34, t, s = "2¢", spin = 2.2, o = 1 }) => {
  const k = Math.max(0.12, Math.abs(Math.cos(t * spin)));
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <ellipse rx={r * k} ry={r} fill="rgba(255,120,110,0.22)" stroke={NEG} strokeWidth={Math.max(2, r * 0.09)} />
    <ellipse rx={r * 0.78 * k} ry={r * 0.78} fill="none" stroke={NEG} strokeOpacity={0.55} strokeDasharray="3 5" />
    <text y={r * 0.33} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.9} fontWeight={500} transform={`scale(${k},1)`}>{s}</text>
  </g>;
};

// ═════════ THE QUESTION MARK (recurring motif). A fork from $25,000: one branch climbs to $6.6M, the other crashes to $18,587;
// a pulsing "?" sits at the fork. b = [numbers, emphasis]. coins: the two 2¢ coins orbit the fork.
const FORK_O: P2 = [960, 800];
const branch = (side: -1 | 1): P2[] => Array.from({ length: 81 }, (_, i) => { const u = i / 80;
  if (side < 0) return [lerp(FORK_O[0], 400, u), FORK_O[1] - 500 * Math.pow(u, 1.7) - 30 * Math.sin(u * 9) * u * (1 - u)] as P2;
  const up = 470 * Math.sin(Math.min(1, u / 0.62) * Math.PI / 2) - (u > 0.62 ? 390 * Math.pow((u - 0.62) / 0.38, 1.6) : 0);
  return [lerp(FORK_O[0], 1520, u), FORK_O[1] - up - 26 * Math.sin(u * 11) * u * (1 - u)] as P2; });
const BL = branch(-1), BR = branch(1);
export const QMark: React.FC<{ t: number; b?: number[]; coins?: boolean }> = ({ t, b = [0.4, 1.4], coins = false }) => {
  const q = rp(t, 0.05, 0.9, EIO); const br = rp(t, b[0], 1.0, EIO); const em = rp(t, b[1] ?? 99, 0.5);
  const pulse = 1 + (0.05 + 0.05 * em) * Math.max(0, Math.sin(t * 4.4)); const cx = 960, cy = 520;
  const L = BL[80], R = BR[80];
  return <Svg>
    {/* rings radiating from the "?" */}
    {[0, 1, 2].map((k) => { const f = ((t * 0.8 + k / 3) % 1); return <circle key={k} cx={cx} cy={cy - 30} r={170 + 330 * f} fill="none" stroke={PE(0.5)} strokeWidth={2} opacity={q * (1 - f) * 0.7} />; })}
    <circle cx={cx} cy={cy - 30} r={175} fill="none" stroke={W(0.12)} strokeWidth={1.5} strokeDasharray="3 9" opacity={q} transform={`rotate(${t * 20} ${cx} ${cy - 30})`} />
    {/* the fork */}
    <circle cx={FORK_O[0]} cy={FORK_O[1]} r={10} fill="#fff" opacity={br > 0 ? 1 : 0} />
    {br > 0 && <>{dr(pth(BL), br, POS, 5)}{dr(pth(BR), br, NEG, 5)}</>}
    {br > 0.98 && <><circle cx={L[0]} cy={L[1]} r={11} fill={POS} /><circle cx={R[0]} cy={R[1]} r={11} fill={NEG} /></>}
    <Lb x={FORK_O[0] + 26} y={FORK_O[1] + 12} s="$25,000" a="start" size={30} c="#fff" o={br} />
    <Hero x={L[0]} y={L[1] - 44} s="$6.6M" size={104} c={POS} o={rp(t, b[0] + 0.7, 0.4)} />
    <Hero x={R[0]} y={R[1] + 108} s={`$${SRC.ladder[4][1].toLocaleString("en-US")}`} size={96} c={NEG} o={rp(t, b[0] + 0.8, 0.4)} />
    <Lb x={R[0] + 70} y={R[1] - 150} s={`−${Math.abs(SRC.dd2c)}%`} size={34} c={NEG} o={rp(t, b[0] + 1.0, 0.4)} />
    {coins && [0, 1].map((k) => { const a = t * 1.3 + k * Math.PI; return <Cent key={k} x={cx + Math.cos(a) * 250} y={cy - 30 + Math.sin(a) * 90} r={30} t={t + k} o={rp(t, 0.5 + k * 0.15)} />; })}
    {/* the "?" */}
    <g transform={`translate(${cx},${cy}) scale(${pulse * lerp(0.6, 1, q)})`} opacity={q}>
      <text y={0} textAnchor="middle" fill="#fff" stroke={C.peach} strokeWidth={4} strokeOpacity={0.5 + 0.5 * em} paintOrder="stroke" fontFamily={display} fontSize={400} fontWeight={300}>?</text>
    </g>
  </Svg>;
};

// ═════════ guess · Two sealed isometric boxes (paper / mine), ribbons and seals; a stopwatch drains; lids start to lift.
const Box: React.FC<{ x: number; y: number; s: number; t: number; lab: string; col: string; lift: number }> = ({ x, y, s, t, lab, col, lift }) => {
  const dx = s * 0.42, dy = -s * 0.3; const ly = -lift * 60;
  const front = `M${x},${y} h${s} v${s} h${-s} Z`; const side = `M${x + s},${y} l${dx},${dy} v${s} l${-dx},${-dy} Z`;
  const top = `M${x},${y + ly} l${dx},${dy} h${s} l${-dx},${-dy} Z`;
  const e = rp(t, 0.05, 0.5);
  return <g opacity={e}>
    <path d={front} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} />
    <path d={side} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth={3} />
    {lift > 0 && <text x={x + s / 2 + dx / 2} y={y - 6} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={90} opacity={lift}>?</text>}
    <path d={top} fill="rgba(255,255,255,0.10)" stroke="#fff" strokeWidth={3} />
    {/* ribbons */}
    <line x1={x + s / 2} x2={x + s / 2} y1={y} y2={y + s} stroke={col} strokeWidth={10} />
    <line x1={x} x2={x + s} y1={y + s / 2} y2={y + s / 2} stroke={col} strokeWidth={10} />
    <line x1={x + s / 2} y1={y + ly} x2={x + s / 2 + dx} y2={y + dy + ly} stroke={col} strokeWidth={8} />
    <line x1={x + s} y1={y + s / 2} x2={x + s + dx} y2={y + s / 2 + dy} stroke={col} strokeWidth={8} />
    <circle cx={x + s / 2} cy={y + s / 2} r={34} fill={NEG} stroke="#fff" strokeWidth={2} />
    <text x={x + s / 2} y={y + s / 2 + 15} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={500}>?</text>
    <Tag x={x + s / 2} y={y + s + 70} s={lab} size={32} bg={col} />
  </g>;
};
export const Sealed: React.FC<{ t: number; labels?: string[]; dur?: number }> = ({ t, labels = ["paper", "mine"], dur = 1.5 }) => {
  const n = labels.length; const s = 280; const gap = 260; const tot = n * s + (n - 1) * gap; const x0 = 960 - tot / 2 - s * 0.21;
  const drain = c01(t / dur); const lift = rp(t, dur - 0.35, 0.4, EIO); const sw = [960, 205]; const R = 64; const a = -Math.PI / 2 + drain * Math.PI * 2;
  return <Svg>
    {labels.map((l, k) => <Box key={l} x={x0 + k * (s + gap)} y={420} s={s} t={t - k * 0.12} lab={l} col={k ? POS : GOLD} lift={lift} />)}
    {/* stopwatch */}
    <g opacity={rp(t, 0.1, 0.4)}>
      <circle cx={sw[0]} cy={sw[1]} r={R} fill="none" stroke={W(0.25)} strokeWidth={10} />
      <path d={`M${sw[0]},${sw[1] - R} A${R},${R} 0 ${drain > 0.5 ? 1 : 0} 1 ${sw[0] + Math.cos(a) * R},${sw[1] + Math.sin(a) * R}`} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
      <line x1={sw[0]} y1={sw[1]} x2={sw[0] + Math.cos(a) * (R - 18)} y2={sw[1] + Math.sin(a) * (R - 18)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <rect x={sw[0] - 12} y={sw[1] - R - 30} width={24} height={16} rx={4} fill="#fff" />
      {Array.from({ length: 12 }, (_, k) => { const b = (k / 12) * Math.PI * 2; return <line key={k} x1={sw[0] + Math.cos(b) * (R + 14)} y1={sw[1] + Math.sin(b) * (R + 14)} x2={sw[0] + Math.cos(b) * (R + 22)} y2={sw[1] + Math.sin(b) * (R + 22)} stroke={W(0.5)} strokeWidth={2} />; })}
    </g>
    <Lb x={960} y={600} s="=" size={130} c={W(0.5)} o={rp(t, 0.3)} />
    <Lb x={960} y={540} s="?" size={60} c={C.peach} o={rp(t, 0.45)} />
  </Svg>;
};

// ═════════ romantic · One spreadsheet cell: the formula =B2=C2 types itself, and the answer in D2 is a beating heart.
const HEART: P2[] = Array.from({ length: 121 }, (_, k) => { const u = (k / 120) * Math.PI * 2; return [16 * Math.sin(u) ** 3, -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u))] as P2; });
export const CellHeart: React.FC<{ t: number }> = ({ t }) => {
  const cols = 6, rows = 4, cw = 230, ch = 100, x0 = 960 - (cols * cw) / 2 + 40, y0 = 360; const e = rp(t, 0.02, 0.5);
  const F = "=B2=C2"; const typed = Math.floor(rp(t, 0.35, 0.8, lin) * F.length + 0.001); const sel = rp(t, 0.25, 0.3);
  const hx = x0 + 3 * cw + cw / 2, hy = y0 + ch + ch / 2 + 4; const hd = rp(t, 1.25, 0.6, EIO); const fill = rp(t, 1.75, 0.35);
  const beat = 1 + 0.12 * Math.max(0, Math.sin((t - 2.0) * 7)) * rp(t, 2.0, 0.2);
  const cell = (i: number, j: number) => [x0 + i * cw, y0 + j * ch] as const;
  const V: [number, number, string, string?][] = [[1, 0, "paper", GOLD], [2, 0, "mine", POS], [0, 1, "win"], [1, 1, `${SRC.paperWin}%`], [2, 1, `${SRC.myWin}%`], [0, 2, "Sharpe"], [1, 2, SRC.paperSharpe.toFixed(2)], [2, 2, SRC.mySharpe.toFixed(2)]];
  return <Svg>
    <g opacity={e}>
      {/* formula bar */}
      <rect x={x0} y={y0 - 140} width={cols * cw} height={74} rx={12} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.5} />
      <Lb x={x0 + 40} y={y0 - 92} s="fx" size={32} c={W(0.6)} a="start" />
      <line x1={x0 + 100} x2={x0 + 100} y1={y0 - 130} y2={y0 - 76} stroke={W(0.25)} />
      <Lb x={x0 + 130} y={y0 - 90} s={F.slice(0, typed)} size={42} c="#fff" a="start" />
      {typed < F.length && Math.floor(t * 3) % 2 === 0 && <rect x={x0 + 130 + typed * 25} y={y0 - 124} width={3} height={42} fill="#fff" />}
      {Array.from({ length: cols + 1 }, (_, i) => <line key={`v${i}`} x1={x0 + i * cw} x2={x0 + i * cw} y1={y0} y2={y0 + rows * ch} stroke={W(0.2)} />)}
      {Array.from({ length: rows + 1 }, (_, j) => <line key={`h${j}`} x1={x0} x2={x0 + cols * cw} y1={y0 + j * ch} y2={y0 + j * ch} stroke={W(0.2)} />)}
      {Array.from({ length: cols }, (_, i) => <Lb key={`c${i}`} x={x0 + i * cw + cw / 2} y={y0 - 18} s={String.fromCharCode(65 + i)} size={26} o={0.55} />)}
      {Array.from({ length: rows }, (_, j) => <Lb key={`r${j}`} x={x0 - 24} y={y0 + j * ch + ch / 2 + 10} s={`${j + 1}`} size={26} a="end" o={0.55} />)}
      {V.map(([i, j, s, col]) => { const [x, y] = cell(i, j); return col ? <Tag key={s} x={x + cw / 2} y={y + ch / 2 + 2} s={s} size={28} bg={col} /> : <Lb key={s + i} x={x + cw / 2} y={y + ch / 2 + 15} s={s} size={i ? 44 : 32} c={i ? "#fff" : C.text2} />; })}
    </g>
    {/* references light up while typing */}
    <rect x={x0 + cw + 4} y={y0 + ch + 4} width={cw - 8} height={ch - 8} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 6" opacity={typed >= 3 ? 1 : 0} />
    <rect x={x0 + 2 * cw + 4} y={y0 + ch + 4} width={cw - 8} height={ch - 8} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="8 6" opacity={typed >= 6 ? 1 : 0} />
    {/* the selected cell D2 */}
    <rect x={x0 + 3 * cw} y={y0 + ch} width={cw} height={ch} fill={PE(0.08)} stroke={C.peach} strokeWidth={5} opacity={sel} />
    <rect x={x0 + 4 * cw - 9} y={y0 + 2 * ch - 9} width={14} height={14} fill={C.peach} opacity={sel} />
    <g transform={`translate(${hx},${hy}) scale(${2.7 * beat})`}>
      <path d={pth(HEART)} fill={NEG} fillOpacity={0.85 * fill} stroke={NEG} strokeWidth={1.8} pathLength={1} strokeDasharray={`${hd} 1`} strokeLinejoin="round" />
    </g>
    {fill > 0 && (() => { const f = c01((t - 2.0) / 0.9); return f > 0 && f < 1 ? <rect x={x0 + 3 * cw - 30 * f} y={y0 + ch - 30 * f} width={cw + 60 * f} height={ch + 60 * f} rx={8} fill="none" stroke={NEG} strokeWidth={3} opacity={1 - f} /> : null; })()}
  </Svg>;
};

// ═════════ worse · "the numbers are real": 24 % · 1.17 · $193,000, each one stamped with a check inside a rotating guilloche seal.
export const Real: React.FC<{ t: number }> = ({ t }) => {
  const items: [string, string][] = [[`${SRC.myWin}%`, "win"], [SRC.mySharpe.toFixed(2), "Sharpe"], [`$${SRC.myTQQQtoFeb23.toLocaleString("en-US")}`, "TQQQ"]];
  return <Svg>
    {items.map(([v, lab], k) => { const x = 380 + k * 580, y = 520; const e = rp(t, k * 0.12, 0.4); const ck = rp(t, 0.35 + k * 0.32, 0.35, EIO);
      return <g key={v} opacity={e}>
        {Array.from({ length: 18 }, (_, j) => { const a = (j / 18) * Math.PI * 2 + t * 0.6 * (k % 2 ? -1 : 1); return <ellipse key={j} cx={x} cy={y - 40} rx={200} ry={60} fill="none" stroke={PE(0.12 + 0.18 * ck)} strokeWidth={1.2} transform={`rotate(${(a * 180) / Math.PI} ${x} ${y - 40})`} />; })}
        <Hero x={x} y={y} s={v} size={k === 2 ? 104 : 130} c="#fff" />
        <Tag x={x} y={y + 120} s={lab} size={30} />
        <g opacity={ck} transform={`translate(${x + 150},${y - 190}) scale(${lerp(1.8, 1, ck)})`}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>; })}
  </Svg>;
};
