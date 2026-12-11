// Story devices shared by all TA v1 acts: the tier-list ladder (F → C → B → A → S, "tier k of 5"), the 4 promises and the "?" motif
// (the empty S-tier slot "?" → "!" in the finale at `answer`).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";

/** Tiers top→bottom as drawn. Narration climbs bottom-up: F (step 1) → C (2) → B (3) → A (4) → S (5). */
export const TIERS = ["S", "A", "B", "C", "F"] as const;
export const TIER_COL: Record<string, string> = { S: GOLD, A: POS, B: TEAL, C: LILAC, F: NEG };
const STEP_OF: Record<string, number> = { F: 1, C: 2, B: 3, A: 4, S: 5 };

/** Full-screen tier list: 5 thin outlined rows (S top … F bottom), letter in a ring at the left, a faint "?" waiting in the empty S row.
 *  `step` (1..5, F=1) lights the current tier (draws a sweep along its row); lower tiers get a small check (already ranked).
 *  Intro mode: pass `beats` = local seconds for F, C, B, A, S (narration order) and the rows appear one by one on them.
 *  `children` render on top (e.g. act-specific items placed inside a row: row centre y = TIER_Y[i]). */
export const TIER_Y = [250, 390, 530, 670, 810];
export const TierStack: React.FC<{ t: number; step?: number; beats?: number[]; children?: React.ReactNode; o?: number }> = ({ t, step = 0, beats, children, o = 1 }) => {
  const x0 = 360, x1 = 1640, hh = 104; const intro = !!beats;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {TIERS.map((L, i) => { const s = STEP_OF[L]; const y = TIER_Y[i]; const col = TIER_COL[L];
      const appear = intro ? rp(t, beats![s - 1] ?? 0, 0.45) : rp(t, 0.05 + (4 - i) * 0.06, 0.4);
      const cur = intro ? (t >= (beats![s - 1] ?? 0) && t < (beats![s] ?? 1e9)) : s === step; const done = !intro && s < step;
      const sweep = cur ? rp(t, intro ? beats![s - 1] ?? 0 : 0.3, 0.8, EZ) : 0;
      return <g key={L} opacity={appear} transform={`translate(0,${(1 - appear) * 24})`}>
        <rect x={x0} y={y - hh / 2} width={x1 - x0} height={hh} rx={hh / 2} fill={cur ? "rgba(255,255,255,0.04)" : "rgba(4,9,13,0.45)"} stroke={cur ? col : "rgba(255,255,255,0.18)"} strokeWidth={cur ? 2.4 : 1.3} />
        {cur && <line x1={x0 + 130} x2={lerp(x0 + 130, x1 - 60, sweep)} y1={y + hh / 2 - 10} y2={y + hh / 2 - 10} stroke={col} strokeWidth={2} strokeLinecap="round" opacity={0.8} />}
        <circle cx={x0 + 62} cy={y} r={40} fill="none" stroke={col} strokeOpacity={cur ? 1 : 0.5} strokeWidth={cur ? 2.6 : 1.5} />
        {cur && <circle cx={x0 + 62} cy={y} r={52 + 5 * Math.sin(t * 3)} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={1.5} />}
        <text x={x0 + 62} y={y + 17} textAnchor="middle" fill={cur ? col : "rgba(255,255,255,0.7)"} fontFamily={display} fontSize={50} fontWeight={cur ? 500 : 300}>{L}</text>
        {L === "S" && <text x={(x0 + x1) / 2 + 60} y={y + 24} textAnchor="middle" fill={C.peach} fillOpacity={0.55 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={70} fontWeight={300}>?</text>}
        {done && <g transform={`translate(${x1 - 56},${y})`}><circle r={17} fill={POS} /><path d="M-7,0 L-2,6 L8,-6" fill="none" stroke="#0A0A0A" strokeWidth={3.2} strokeLinecap="round" /></g>}
      </g>; })}
    {!intro && step > 0 && <text x={960} y={128} textAnchor="middle" fill="rgba(255,255,255,0.75)" fontFamily={display} fontSize={30} letterSpacing="0.08em">{`TIER ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times for each icon; `check` = beat times for check marks (finale). `focus` dims the others. */
export const PROMISES = ["The tier list", "The cheat test", "The survivor", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{["S", "A", "B", "C", "F"].map((L, k) => <g key={L}><rect x={-80} y={-62 + k * 26} width={160} height={18} rx={9} fill="none" stroke={TIER_COL[L]} strokeWidth={2} /><text x={-66} y={-48 + k * 26} fill="#fff" fontFamily={display} fontSize={14} textAnchor="middle">{L}</text></g>)}</g>;
      case 1: return <g><circle cx={-12} cy={-10} r={46} fill="none" stroke={TEAL} strokeWidth={3} /><line x1={22} y1={24} x2={60} y2={62} stroke={TEAL} strokeWidth={5} strokeLinecap="round" /><path d="M-40,-10 L-20,-10 L-12,-30 L-2,12 L6,-10 L18,-10" fill="none" stroke="#fff" strokeWidth={2} /><line x1={-12} x2={-12} y1={-56} y2={36} stroke={NEG} strokeWidth={2} strokeDasharray="3 5" /></g>;
      case 2: return <g><path d={Array.from({ length: 41 }, (_, k) => { const x = -90 + k * 4.5; return `${k ? "L" : "M"}${x},${(k < 20 ? 10 : -30) - Math.sin(k / 40 * Math.PI) * 10}`; }).join(" ")} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={2.5} /><path d={Array.from({ length: 41 }, (_, k) => { const x = -90 + k * 4.5; return `${k ? "L" : "M"}${x},${(k < 20 ? 30 : 70) + Math.sin(k / 40 * Math.PI) * 10}`; }).join(" ")} fill="none" stroke={POS} strokeWidth={3} /></g>;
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

/** The recurring "?" motif (the empty S-tier slot). Use at act ends as an overlay or full-screen.
 *  x,y = centre; size = glyph height. `bang` (local s) morphs it into "!" (finale only). `fs` = render as its own full-screen svg. */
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
