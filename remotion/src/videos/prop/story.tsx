// Story devices shared by all PROP v1 acts: the TEST LADDER ("TEST k OF 5"), the 4 promises and the "?" motif ("?" → "!" in the finale at `answer`).
// Orchestrator-owned: do not edit from an act agent.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, EZ, Tag } from "../gpt2/hooks";
import { TESTS, PROMISES } from "./data";
import { W, Glow, Reset, Coin } from "./motifs";
export { QMark } from "../bots/story"; // "?" motif: <QMark t at bang fs x y size />  (bang = local s when it morphs into "!")

/** The ladder: 5 nodes on a gently rising arc, labels under each, header "TEST k OF 5". step = current test (1..5; 0 = intro with none lit);
 *  beats = local times at which each node appears (intro, act 02); done nodes are mint, the current one pulses peach. y = baseline (keep ≤ 760). */
export const Tests5: React.FC<{ t: number; step?: number; beats?: number[]; y?: number; o?: number; header?: boolean }> = ({ t, step = 0, beats, y = 560, o = 1, header = true }) => {
  const xs = [360, 660, 960, 1260, 1560]; const yy = (i: number) => y - i * 40;
  const e = (i: number) => (beats ? rp(t, beats[i] ?? 0, 0.5) : 1);
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {header && step > 0 && <text x={960} y={250} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44} fontWeight={300} letterSpacing="0.18em" opacity={rp(t, 0, 0.5)}>{`TEST ${step} OF 5`}</text>}
    <path d={`M${xs[0]},${yy(0)} ${xs.map((x, i) => `L${x},${yy(i)}`).join(" ")}`} fill="none" stroke={W(0.25)} strokeWidth={1.5} strokeDasharray="3 8" />
    {TESTS.map((s, i) => { const k = e(i); const cur = step === i + 1; const done = step > i + 1; const col = cur ? C.peach : done ? POS : W(0.75); const pr = cur ? 1 + 0.08 * Math.sin(t * 4) : 1;
      return <g key={s} opacity={k * (step > 0 && !cur && !done ? 0.45 : 1)} transform={`translate(${xs[i]},${yy(i) + (1 - k) * 30})`}>
        <circle r={46 * pr} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={cur ? 3 : 1.8} />
        {cur && <circle r={70 + 10 * Math.sin(t * 3)} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={1.5} />}
        <text y={14} textAnchor="middle" fill={col} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        <text y={100} textAnchor="middle" fill={col} fontFamily={display} fontSize={32}>{s}</text>
      </g>; })}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times per icon; `check` = check-mark beats (finale); `focus` dims the others. */
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: { const pts = Array.from({ length: 41 }, (_, k) => { const u = k / 40; return `${k ? "L" : "M"}${-80 + u * 160},${Math.sin(u * 13 + t * 2) * 34 * (0.4 + u)}`; }).join(" "); return <g><path d={pts} fill="none" stroke={POS} strokeWidth={2.6} /></g>; }
      case 1: return <Reset x={0} y={-6} t={t} s={0.72} />;
      case 2: return <g><path d="M-70,30 L-40,-10 L-10,10 L20,-30 L50,-20 L70,-60" fill="none" stroke={POS} strokeWidth={2.8} strokeLinejoin="round" /><circle cx={70} cy={-60} r={7} fill={POS} /></g>;
      default: return <g><rect x={-34} y={-46} width={68} height={56} rx={12} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-14} x2={-14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><line x1={14} x2={14} y1={10} y2={44} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><path d="M0,-46 V-78" stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>;
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {PROMISES.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};
export { c01, lerp, EZ, GOLD, Tag, Glow, Coin, NEG };
