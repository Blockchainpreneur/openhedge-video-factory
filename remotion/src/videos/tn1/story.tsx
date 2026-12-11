// Story devices shared by all TN1 acts (orchestrator-owned: act agents import, never edit; copy under a new name for a variant).
// Ladder5 (5 rungs) · Promises4 (cold open / finale checks) · NineOne (nine small coral stops + one tall mint winner: the recurring motif) · Shell (turtle-shell hex lattice, idle motion)
// · TagPill (THE LEGEND SAYS / SOURCE SAYS / DESK CALCULATION / EXAMPLE / SCHEMATIC) · EstimateTag/EstBand/QMark reused from bots3/bots.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";
import { RUNGS } from "./data";
export { QMark } from "../bots/story";
export { EstimateTag, EstBand } from "../bots3/story";

const W = (a: number) => `rgba(255,255,255,${a})`;
export const RUNG_COL = [POS, GOLD, TEAL, LILAC, C.peach];

/** Full-screen ladder of 5 rungs (same design as bots3 Ladder5). `step` 1..5 lights rung k (earlier ones get a check). Intro mode: pass `beats`. */
export const Ladder5: React.FC<{ t: number; step?: number; beats?: number[]; o?: number; children?: React.ReactNode }> = ({ t, step = 0, beats, o = 1, children }) => {
  const intro = !!beats; const cx = 520, cy = 520;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {RUNGS.map((L, i) => { const k = i + 1; const col = RUNG_COL[i]; const r = 70 + i * 62;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.4) : rp(t, 0.04 + i * 0.07, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 250 + i * 130; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.8, EZ) : 0;
      const da = -0.75 + i * 0.3 + t * 0.05 * (i % 2 ? 1 : -1); const px = cx + Math.cos(da) * r, py = cy + Math.sin(da) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : W(0.2)} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.16} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 50} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : W(0.5)} />
        <line x1={px} y1={py} x2={1000} y2={ly - 10} stroke={cur ? col : W(0.12)} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1020} y={ly} fill={cur ? col : W(0.55)} fontFamily={display} fontSize={26} letterSpacing="0.06em">{`RUNG ${k}`}</text>
        <text x={1160} y={ly} fill={cur ? "#fff" : W(0.62)} fontFamily={display} fontSize={42} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1020} x2={lerp(1020, 1820, sweep)} y1={ly + 22} y2={ly + 22} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(984,${ly - 10})`}><circle r={14} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={60} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={80} textAnchor="middle" fill={W(0.78)} fontFamily={display} fontSize={30} letterSpacing="0.08em">{`RUNG ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises. Cold open: cards appear at q3, o1, o2, o3. Finale: checks at p1..p4. */
export const PROMISES_TN = ["The rule", "The stop-loss formula", "Nine losses, one win", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><path d="M-44,30 L-44,-10 L-14,-10 L-14,-34 L16,-34 L16,-50 L44,-50" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /><circle cx={44} cy={-50} r={6} fill={POS} /></g>;
      case 1: return <g><line x1={-46} x2={46} y1={-22} y2={-22} stroke={POS} strokeWidth={2.5} /><line x1={-46} x2={46} y1={26} y2={26} stroke={NEG} strokeWidth={2.5} strokeDasharray="6 5" /><path d="M0,-18 V22" stroke="#fff" strokeWidth={2.5} /><path d="M-8,14 L0,24 L8,14" fill="none" stroke="#fff" strokeWidth={2.5} /></g>;
      case 2: return <g>{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-52 + k * 8} y={14} width={6} height={20} fill={NEG} opacity={0.8} />)}<rect x={26} y={-46} width={12} height={80} fill={POS} /></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES_TN.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : W(0.25)} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};

/** Recurring motif: ten slots; nine small coral stubs (−1% each) then one tall mint bar (+25%). `t0` start, `step` s between stubs. `coral` false = neutral grey stubs (acts 01–02: no coral). Draw inside an <svg>. */
export const NineOne: React.FC<{ x: number; y: number; t: number; t0?: number; step?: number; win?: number; coral?: boolean; w?: number; labels?: boolean; o?: number }> =
  ({ x, y, t, t0 = 0, step = 0.18, win, coral = true, w = 900, labels = true, o = 1 }) => {
  const dx = w / 10, bw = dx * 0.5; const wt = win ?? t0 + 9 * step + 0.3; const sc = 3; // 1% = 3 px ×... stub 1% = 18 px, winner 25% = 450 px? scaled to 300 px
  const hStub = 22, hWin = 300; const ew = rp(t, wt, 0.7, EZ);
  return <g opacity={o}>
    <line x1={x - 20} x2={x + w + 20} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.6} />
    {Array.from({ length: 9 }, (_, k) => { const e = rp(t, t0 + k * step, 0.35, EZ); return <g key={k} opacity={e}>
      <rect x={x + k * dx} y={y} width={bw} height={hStub * e} rx={3} fill={coral ? NEG : W(0.5)} opacity={0.9} />
      {labels && k < 9 && <text x={x + k * dx + bw / 2} y={y + hStub + 34} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={28}>{"−1%"}</text>}
    </g>; })}
    <g opacity={c01(ew * 3)}><rect x={x + 9 * dx} y={y - hWin * ew} width={bw} height={hWin * ew} rx={4} fill={POS} />
      {labels && <text x={x + 9 * dx + bw / 2} y={y - hWin * ew - 22} textAnchor="middle" fill={POS} fontFamily={display} fontSize={56} fontWeight={400}>{"+25%"}</text>}</g>
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x + ((i * 131 + t * 40) % w)} cy={y - 8 - 6 * Math.sin(t * 2 + i)} r={2.2} fill={W(0.3)} />)}
  </g>;
};

/** Turtle-shell hex lattice: idle motion for backgrounds (breathing hex rings with drifting dots). Draw inside an <svg>. */
export const Shell: React.FC<{ x: number; y: number; t: number; r?: number; rings?: number; col?: string; o?: number; e?: number }> = ({ x, y, t, r = 60, rings = 3, col = POS, o = 0.3, e = 1 }) => {
  const hex = (cx: number, cy: number, rr: number) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${k ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(" ") + "Z";
  const cells: [number, number][] = [[0, 0]];
  for (let q = 1; q <= rings; q++) for (let k = 0; k < 6 * q; k++) { const side = Math.floor(k / q), idx = k % q; const a0 = Math.PI / 3 * side, a1 = Math.PI / 3 * (side + 2); cells.push([Math.cos(a0) * q * 1.732 * r * 0.5 + (Math.cos(a1) * idx * 1.732 * r * 0.5), Math.sin(a0) * q * 1.732 * r * 0.5 + (Math.sin(a1) * idx * 1.732 * r * 0.5)]); }
  return <g opacity={o * e} transform={`translate(${x},${y}) rotate(${Math.sin(t * 0.3) * 3})`}>
    {cells.map(([cx, cy], i) => <path key={i} d={hex(cx, cy, r * 0.5 * (0.92 + 0.06 * Math.sin(t * 1.4 + i * 0.7)))} fill="none" stroke={col} strokeWidth={1.4} />)}
  </g>;
};

export type TagKind = "legend" | "source" | "desk" | "example" | "schematic";
const TAG: Record<TagKind, { s: string; col: string }> = {
  legend: { s: "THE LEGEND SAYS", col: GOLD }, source: { s: "SOURCE SAYS", col: TEAL }, desk: { s: "DESK CALCULATION", col: C.peach }, example: { s: "EXAMPLE", col: LILAC }, schematic: { s: "SCHEMATIC", col: W(0.7) },
};
/** Honesty tag pill (outline, breathing dot). Must be visible whenever a claim/estimate/example figure is on screen. Draw inside an <svg>. */
export const TagPill: React.FC<{ x: number; y: number; t: number; kind: TagKind; e?: number; size?: number }> = ({ x, y, t, kind, e = 1, size = 30 }) => {
  const { s, col } = TAG[kind]; const w = s.length * size * 0.66 + size * 1.8, h = size * 1.6;
  return <g transform={`translate(${x},${y}) scale(${0.92 + 0.08 * c01(e * 1.5)})`} opacity={c01(e * 3)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="rgba(4,9,13,0.72)" stroke={col} strokeWidth={2.2} strokeDasharray={kind === "desk" || kind === "example" ? "9 6" : undefined} />
    <circle cx={-w / 2 + h * 0.5} cy={0} r={size * 0.18} fill={col} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
    <text x={size * 0.4} y={size * 0.36} textAnchor="middle" fill={col} fontFamily={display} fontSize={size} letterSpacing="0.1em">{s}</text>
  </g>;
};
