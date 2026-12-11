// Story devices shared by all BN v1 acts: the five-test ladder ("TEST k OF 5"), the 4 promises and the "?" motif ("skill or luck?" → "!" at `answer` in 12_finale).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, EZ } from "../gpt2/hooks";
import { TickRing } from "./motifs";

/** The five tests as nodes on one orbit (an arc of a large ring with radial ticks). Narration order 1..5. */
export const TESTS = ["Real?", "vs doing nothing", "vs luck", "day trading", "1-hour candles"];
const NODE = (i: number) => { const a = Math.PI * (1.08 + (i / 4) * 0.84); return [960 + Math.cos(a) * 760, 880 + Math.sin(a) * 520] as const; };

/** Full-screen roadmap. `step` (1..5) lights the current test (pulse) with "TEST k OF 5" on top; earlier tests get a check. Intro mode: `beats` = local seconds at which nodes 1..5 appear. */
export const Tests5: React.FC<{ t: number; step?: number; beats?: number[]; o?: number; children?: React.ReactNode }> = ({ t, step = 0, beats, o = 1, children }) => {
  const intro = !!beats;
  const arcE = intro ? rp(t, (beats![0] ?? 0) - 0.4, 0.9) : rp(t, 0, 0.6);
  const a0 = Math.PI * 1.04, a1 = Math.PI * 1.96; const arc = `M${960 + Math.cos(a0) * 760},${880 + Math.sin(a0) * 520} A760,520 0 0 1 ${960 + Math.cos(a1) * 760},${880 + Math.sin(a1) * 520}`;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    <path d={arc} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1.6} strokeDasharray="3 9" pathLength={1} />
    <path d={arc} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={1.4} pathLength={1} strokeDasharray={`${arcE} 1`} />
    {TESTS.map((s, i) => { const [x, y] = NODE(i); const k = i + 1; const ap = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.07, 0.4);
      const cur = intro ? t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9) : k === step; const done = !intro && k < step;
      const col = cur ? GOLD : done ? POS : "rgba(255,255,255,0.7)";
      return <g key={s} opacity={ap} transform={`translate(${x},${y + (1 - ap) * 20})`}>
        {cur && <TickRing x={0} y={0} r={92} t={t} n={48} major={4} c={GOLD} o={0.6} spin={6} />}
        <circle r={66} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={cur ? 2.8 : 1.6} />
        {cur && <circle r={78 + 5 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.5} />}
        <text y={20} textAnchor="middle" fill={col} fontFamily={display} fontSize={56} fontWeight={cur ? 500 : 300}>{k}</text>
        <text y={128} textAnchor="middle" fill={cur ? "#fff" : "rgba(255,255,255,0.72)"} fontFamily={display} fontSize={30}>{s}</text>
        {done && <g transform="translate(48,-48)"><circle r={17} fill={POS} /><path d="M-7,0 L-2,6 L8,-6" fill="none" stroke="#0A0A0A" strokeWidth={3.2} strokeLinecap="round" /></g>}
      </g>; })}
    {!intro && step > 0 && <text x={960} y={120} textAnchor="middle" fill="rgba(255,255,255,0.78)" fontFamily={display} fontSize={30} letterSpacing="0.08em">{`TEST ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times for each icon; `check` = beat times for check marks (finale); `focus` dims the others. */
export const PROMISES = ["The exact rules", "Skill or luck", "The one market", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      // a breakout: a flat channel, then a line breaking up through the gold band
      case 0: return <g><path d="M-90,30 L-50,10 L-20,26 L10,6 L40,-30 L80,-70" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" /><line x1={-95} x2={95} y1={-4} y2={-4} stroke={GOLD} strokeWidth={2} strokeDasharray="5 6" /><circle cx={28} cy={-15} r={9} fill="none" stroke={POS} strokeWidth={3} /></g>;
      // skill or luck: a mint line vs a die face
      case 1: return <g><rect x={-78} y={-40} width={70} height={70} rx={14} fill="none" stroke={NEG} strokeWidth={2.4} />{[[-58, -20], [-28, 10], [-43, -5]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={5.5} fill={NEG} />)}<path d="M10,30 L40,6 L60,14 L88,-36" fill="none" stroke={POS} strokeWidth={3} /><text x={0} y={-56} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={30}>?</text></g>;
      // the one market: a ring of 11 dots, one lit
      case 2: return <g>{Array.from({ length: 11 }, (_, k) => { const a = (k / 11) * Math.PI * 2 - Math.PI / 2; return <circle key={k} cx={Math.cos(a) * 66} cy={Math.sin(a) * 66} r={k === 0 ? 14 : 7} fill={k === 0 ? GOLD : "rgba(255,255,255,0.45)"} />; })}<circle r={30} fill="none" stroke={TEAL} strokeWidth={1.5} strokeDasharray="3 5" /></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};

/** The recurring "?" motif ("skill or luck?"). Use at act ends as an overlay or full-screen. x,y = centre; size = glyph height.
 *  `bang` (local s) morphs it into "!" (12_finale `answer` only). `fs` = render as its own full-screen svg. */
export const QMark: React.FC<{ t: number; x?: number; y?: number; size?: number; at?: number; bang?: number; fs?: boolean; color?: string }> = ({ t, x = 960, y = 470, size = 360, at = 0, bang, fs = true, color = C.peach }) => {
  const e = rp(t, at, 0.7, EZ); const b = bang === undefined ? 0 : rp(t, bang, 0.6, EZ); const pulse = 1 + 0.035 * Math.sin((t - at) * 4);
  const ring = (k: number) => { const ph = ((t - at) * 0.6 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={size * (0.55 + ph * 0.6)} fill="none" stroke={color} strokeOpacity={0.35 * (1 - ph) * e} strokeWidth={2} />; };
  const g = <g>
    {[0, 1, 2].map(ring)}
    <g transform={`translate(${x},${y}) scale(${(0.8 + 0.2 * e) * pulse})`} opacity={e}>
      <text y={size * 0.36} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={size} fill={color} opacity={1 - b} letterSpacing="-0.04em">?</text>
      <text y={size * 0.36} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={size} fill={POS} opacity={b} transform={`scale(${lerp(0.6, 1, b)})`}>!</text>
    </g>
  </g>;
  return fs ? <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{g}</svg> : g;
};

export { c01 };
