// Story devices shared by all HFPAPER v1 acts: the 5-question ladder ("QUESTION k OF 5"), the 4 promises, and the "?" motif ("?" → "!" in 12_finale at `ans2`).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";
import { QUESTIONS, PROMISES } from "./data";
const W2 = (a: number) => `rgba(255,255,255,${a})`;
export { QMark } from "../knew/story";
export const TEST_COL = [LILAC, GOLD, TEAL, POS, C.peach];
/** Full-screen ladder: 5 concentric rings (ring k = question k): Why lend (03) · One real deal (04) · Every deal (05–06) · Which fall hardest (07–08) · Can you copy it (09, 11).
 *  `step` (1..5) lights question k (earlier ones get a check). Intro mode: pass `beats` (local s for q1..q5). `children` render on top. */
export const Ladder: React.FC<{ t: number; step?: number; beats?: number[]; children?: React.ReactNode; o?: number }> = ({ t, step = 0, beats, children, o = 1 }) => {
  const intro = !!beats; const cx = 560, cy = 500;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {QUESTIONS.map((L, i) => { const k = i + 1; const col = TEST_COL[i]; const r = 70 + i * 66;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.07, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 230 + i * 130; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.9, EZ) : 0;
      const px = cx + Math.cos(-0.5 + i * 0.35 + t * 0.05) * r, py = cy + Math.sin(-0.5 + i * 0.35 + t * 0.05) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : "rgba(255,255,255,0.22)"} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 60} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : "rgba(255,255,255,0.5)"} />
        <line x1={px} y1={py} x2={980} y2={ly - 12} stroke={cur ? col : "rgba(255,255,255,0.14)"} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1000} y={ly} fill={cur ? col : "rgba(255,255,255,0.55)"} fontFamily={display} fontSize={30} letterSpacing="0.06em">{`Q${k}`}</text>
        <text x={1080} y={ly} fill={cur ? "#fff" : "rgba(255,255,255,0.6)"} fontFamily={display} fontSize={44} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1000} x2={lerp(1000, 1800, sweep)} y1={ly + 22} y2={ly + 22} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(960,${ly - 12})`}><circle r={15} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={100} textAnchor="middle" fill="rgba(255,255,255,0.75)" fontFamily={display} fontSize={30} letterSpacing="0.08em">{`QUESTION ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises as geometric icons: The trick (+25% either way) · 915 trades · Two clues (cash ring + calendar) · Plug and play.
 *  `on` = beat times; `check` = check-mark times (finale); `focus` dims the others. Same layout as knew (xs 330/750/1170/1590, y 470). */
export { PROMISES };
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><path d="M-40,10 L-14,-30 L-14,30" fill="none" stroke={POS} strokeWidth={2.6} strokeLinejoin="round" /><path d="M14,-30 L14,30 L40,-10" fill="none" stroke={POS} strokeWidth={2.6} strokeLinejoin="round" /><circle r={58 + 3 * Math.sin(t * 3)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="2 6" /><text y={86} textAnchor="middle" fill={POS} fontFamily={display} fontSize={28}>+25% · +25%</text></g>;
      case 1: return <g>{Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2 + t * 0.4; return <line key={k} x1={Math.cos(a) * 34} y1={Math.sin(a) * 34} x2={Math.cos(a) * (46 + (k % 3) * 6)} y2={Math.sin(a) * (46 + (k % 3) * 6)} stroke={GOLD} strokeWidth={1.6} />; })}<text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34}>915</text></g>;
      case 2: return <g><circle cx={-26} r={30} fill="none" stroke={TEAL} strokeWidth={2.4} /><path d={`M-26,0 L${-26 + 22 * Math.cos(t * 2)},${22 * Math.sin(t * 2)}`} stroke={TEAL} strokeWidth={2.4} strokeLinecap="round" /><rect x={8} y={-30} width={52} height={56} rx={6} fill="none" stroke={LILAC} strokeWidth={2.4} /><line x1={8} x2={60} y1={-14} y2={-14} stroke={LILAC} strokeWidth={2} /><circle cx={34} cy={6} r={6} fill={LILAC} /></g>;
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
