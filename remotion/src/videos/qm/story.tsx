// Story devices shared by all QM v1 acts: the 5-question roadmap, the 4 promises and the "?" motif ("?" → "!" in the finale at `answer`).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";

export const QUESTIONS = ["His claim?", "The filter?", "Trust my test?", "Special?", "Like him?"];
const COLS = [C.peach, TEAL, LILAC, GOLD, NEG];

/** Small glyph per question (pure geometry). */
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><circle r={s * 0.4} stroke={C.peach} strokeOpacity={0.5} /><path d={`M0,${-s * 0.4} A${s * 0.4},${s * 0.4} 0 0 1 ${s * 0.4 * Math.sin(0.31 * 2 * Math.PI)},${-s * 0.4 * Math.cos(0.31 * 2 * Math.PI)}`} stroke={POS} strokeWidth={4} /><text y={s * 0.1} textAnchor="middle" fill="#fff" stroke="none" fontFamily={display} fontSize={s * 0.26} fontWeight={300}>31%</text></g>;
    case 1: return <g {...st}><path d={`M${-s * 0.42},${s * 0.25} C${-s * 0.15},${s * 0.1} ${s * 0.05},${-s * 0.05} ${s * 0.42},${-s * 0.3}`} stroke={POS} strokeWidth={3} /><path d={`M${-s * 0.42},${s * 0.32} C${-s * 0.1},${s * 0.22} ${s * 0.1},${s * 0.05} ${s * 0.42},${-s * 0.15}`} stroke={GOLD} strokeWidth={2.2} /></g>;
    case 2: return <g {...st}><circle r={s * 0.42} stroke={TEAL} strokeDasharray="3 5" /><line x1={0} x2={0} y1={-s * 0.3} y2={s * 0.32} /><rect x={-s * 0.08} y={-s * 0.15} width={s * 0.16} height={s * 0.26} rx={2} /><circle cx={0} cy={s * 0.32} r={4} fill={NEG} stroke="none" /></g>;
    case 3: return <g {...st}><circle r={s * 0.38} stroke={LILAC} />{[0, 1].map((k) => <circle key={k} cx={Math.cos(k * Math.PI + 0.6) * s * 0.38} cy={Math.sin(k * Math.PI + 0.6) * s * 0.38} r={7} fill={k ? GOLD : POS} stroke="none" />)}</g>;
    default: return <g {...st}>{[0.42, 0.28, 0.14].map((r, k) => <circle key={k} r={s * r} stroke={k === 2 ? GOLD : "#fff"} strokeOpacity={k === 2 ? 1 : 0.6} />)}<circle r={5} fill={GOLD} stroke="none" /></g>;
  }
};

/** Full-screen roadmap of the 5 questions on an arc. `step` (1..5) lights up and the path draws to it.
 *  Intro mode: pass `beats` (local seconds) and the nodes appear one by one on them. */
export const Roadmap5: React.FC<{ t: number; step: number; beats?: number[] }> = ({ t, step, beats }) => {
  const N = 5, x0 = 300, x1 = 1620; const yA = (u: number) => 560 - Math.sin(u * Math.PI) * 170;
  const P = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), yA(u)] as const; };
  const intro = !!beats; const reach = intro ? Math.max(0, step - 1) : lerp(Math.max(0, step - 2), step - 1, rp(t, 0.1, 0.9));
  const pts = Array.from({ length: 61 }, (_, k) => { const u = k / 60; return [lerp(x0, x1, u), yA(u)] as const; });
  const drawU = c01(reach / (N - 1));
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <path d={pts.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeDasharray="4 10" />
    <path d={pts.filter((_, k) => k / 60 <= drawU + 1e-6).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    {QUESTIONS.map((s, i) => { const [x, y] = P(i); const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.05, 0.4); const cur = intro ? rp(t, beats![i] ?? 0, 0.5) * (t < (beats![i + 1] ?? 1e9) ? 1 : 0) > 0 : i === step - 1; const done = !intro && i < step - 1;
      const g = cur ? rp(t, intro ? beats![i] ?? 0 : 0.5, 0.5) : 0; const R = 58 + g * 22;
      return <g key={s} opacity={appear} transform={`translate(${x},${y + (1 - appear) * 30})`}>
        {cur && <circle r={R + 22 + 8 * Math.sin(t * 3)} fill="none" stroke={COLS[i]} strokeOpacity={0.35} strokeWidth={2} />}
        <circle r={R} fill={cur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={cur ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={cur ? 3 : 1.6} />
        <Glyph i={i} s={R * 0.9} o={cur || done || intro ? 1 : 0.5} />
        {done && <g transform={`translate(${R * 0.72},${-R * 0.72})`}><circle r={15} fill={POS} /><path d="M-6,0 L-1,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
        <text y={R + 48} textAnchor="middle" fill={cur ? "#fff" : C.text2} fontFamily={display} fontSize={cur ? 34 : 26} fontWeight={cur ? 500 : 400}>{s}</text>
        <text y={-R - 24} textAnchor="middle" fill={cur ? COLS[i] : "rgba(255,255,255,0.45)"} fontFamily={display} fontSize={26}>{`Q${i + 1}`}</text>
      </g>; })}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times for each icon; `check` = beat times for check marks (finale). `focus` dims the others. */
export const PROMISES = ["His exact rules", "The bug", "2 rules that help", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{[0, 1, 2, 3, 4].map((k) => <g key={k}><circle cx={-70} cy={-56 + k * 28} r={5} fill={C.peach} /><line x1={-52} x2={60 - (k % 2) * 30} y1={-56 + k * 28} y2={-56 + k * 28} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" /></g>)}</g>;
      case 1: return <g><circle r={70} fill="none" stroke={TEAL} strokeWidth={2} strokeDasharray="3 6" /><line x1={0} x2={0} y1={-54} y2={58} stroke="#fff" strokeWidth={2.5} /><rect x={-12} y={-30} width={24} height={44} rx={3} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cy={58} r={7} fill={NEG} /><line x1={0} y1={0} x2={44} y2={-40} stroke={NEG} strokeWidth={2} /></g>;
      case 2: return <g><path d="M-90,40 C-40,20 0,-10 90,-60" fill="none" stroke={POS} strokeWidth={3} /><path d="M-90,55 C-30,40 10,10 90,-30" fill="none" stroke={GOLD} strokeWidth={2.2} /><circle cx={90} cy={-60} r={8} fill={POS} /></g>;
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

/** The recurring "?" motif (the hero: doubt). Use at act ends as an overlay or full-screen.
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
