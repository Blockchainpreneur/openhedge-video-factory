// Story devices shared by all WIN90 v1 acts: the 5-round ladder ("ROUND k OF 5"), the 4 promises and the "?" motif ("?" → "!" in 09_finale at `answer`).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";
import { W } from "../wh/motifs";

import { ROUNDS, PROMISES } from "./data";
/** The ladder = 5 rounds as 5 concentric rings (ring k = round k): The math (03), The test (04), The coin (05), Last month (07), The candle (08). */
export const TESTS = ROUNDS;
export const TEST_COL = [GOLD, TEAL, LILAC, C.peach, POS];
/** Full-screen ladder. `step` (1..5) lights test k (earlier tests get a check). Intro mode: pass `beats` (local s for tests 1..5). `children` render on top. */
export const Ladder: React.FC<{ t: number; step?: number; beats?: number[]; children?: React.ReactNode; o?: number }> = ({ t, step = 0, beats, children, o = 1 }) => {
  const intro = !!beats; const cx = 600, cy = 500;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {TESTS.map((L, i) => { const k = i + 1; const col = TEST_COL[i]; const r = 62 + i * 58;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.07, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 250 + i * 125; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.9, EZ) : 0;
      const px = cx + Math.cos(-0.5 + i * 0.35 + t * 0.05) * r, py = cy + Math.sin(-0.5 + i * 0.35 + t * 0.05) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : "rgba(255,255,255,0.22)"} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 60} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : "rgba(255,255,255,0.5)"} />
        <line x1={px} y1={py} x2={1040} y2={ly - 12} stroke={cur ? col : "rgba(255,255,255,0.14)"} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1060} y={ly} fill={cur ? col : "rgba(255,255,255,0.55)"} fontFamily={display} fontSize={30} letterSpacing="0.06em">{`ROUND ${k}`}</text>
        <text x={1210} y={ly} fill={cur ? "#fff" : "rgba(255,255,255,0.6)"} fontFamily={display} fontSize={44} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1060} x2={lerp(1060, 1800, sweep)} y1={ly + 22} y2={ly + 22} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(1020,${ly - 12})`}><circle r={15} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 20} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={110} textAnchor="middle" fill="rgba(255,255,255,0.75)" fontFamily={display} fontSize={30} letterSpacing="0.08em">{`ROUND ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times; `check` = check-mark times (finale); `focus` dims the others. */
export { PROMISES };
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><circle r={58} fill="none" stroke={W(0.3)} strokeWidth={2} /><path d="M0,-58 A58,58 0 1 1 -53.6,-22.4" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" /><line x1={0} y1={-46} x2={0} y2={-72} stroke={GOLD} strokeWidth={3} transform="rotate(300)" /><circle r={5} fill="#fff" /></g>;
      case 1: return <g><circle r={52} fill="none" stroke="#fff" strokeWidth={2.4} /><circle r={40} fill="none" stroke={W(0.4)} strokeWidth={1.5} strokeDasharray="3 5" transform={`rotate(${t * 40})`} /><path d="M-16,-6 A16,16 0 1 1 0,16" fill="none" stroke={LILAC} strokeWidth={3} /><ellipse rx={52 * Math.abs(Math.cos(t * 2))} ry={52} fill="none" stroke={W(0.25)} strokeWidth={1.2} /></g>;
      case 2: return <g><line x1={0} x2={0} y1={-70} y2={66} stroke="#fff" strokeWidth={2.4} /><rect x={-22} y={-30} width={44} height={56} fill="none" stroke={POS} strokeWidth={2.6} /><line x1={-60} x2={60} y1={-52} y2={-52} stroke={POS} strokeWidth={1.6} strokeDasharray="4 5" /><text x={44} y={-58} fill={C.peach} fontFamily={display} fontSize={34}>?</text></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={32}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};

/** The recurring "?" motif (the impossible question: is he better than Renaissance? where does 90% come from?). At every act end (overlay or full-screen ~1–2 s); "!" via `bang` in 09_finale at `answer`. */
export const QMark: React.FC<{ t: number; x?: number; y?: number; size?: number; at?: number; bang?: number; fs?: boolean; color?: string }> = ({ t, x = 960, y = 470, size = 360, at = 0, bang, fs = true, color = C.peach }) => {
  const e = rp(t, at, 0.7, EZ); const b = bang === undefined ? 0 : rp(t, bang, 0.6, EZ); const pulse = 1 + 0.035 * Math.sin((t - at) * 4);
  const ring = (k: number) => { const ph = ((t - at) * 0.6 + k / 3) % 1; return <circle key={k} cx={x} cy={y} r={size * (0.55 + ph * 0.6)} fill="none" stroke={b > 0.5 ? POS : color} strokeOpacity={0.35 * (1 - ph) * e} strokeWidth={2} />; };
  const g = <g>
    {[0, 1, 2].map(ring)}
    <g transform={`translate(${x},${y}) scale(${(0.8 + 0.2 * e) * pulse})`} opacity={e}>
      <text y={size * 0.36} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={size} fill={color} opacity={1 - b} letterSpacing="-0.04em">?</text>
      <text y={size * 0.36} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={size} fill={POS} opacity={b} transform={`scale(${lerp(0.6, 1, b)})`}>!</text>
    </g>
  </g>;
  return fs ? <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{g}</svg> : g;
};
export { NEG };
