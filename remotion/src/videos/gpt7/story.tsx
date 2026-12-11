// Story devices shared by all v7 acts: the 5-question roadmap, the 4 promises and the "?" motif (doubt = the hero).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";

export const QUESTIONS = ["Genius?", "Bigger = smarter?", "What it learned", "The discovery", "Real money"];
const COLS = [C.peach, TEAL, LILAC, GOLD, NEG];

/** Small glyph per question (pure geometry). */
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><path d={`M${-s * 0.4},${s * 0.3} L${-s * 0.1},${-s * 0.05} L${s * 0.1},${s * 0.1} L${s * 0.42},${-s * 0.38}`} stroke={GOLD} strokeWidth={3} /><circle cx={s * 0.42} cy={-s * 0.38} r={5} fill={GOLD} stroke="none" /></g>;
    case 1: return <g {...st}>{[0.16, 0.26, 0.38, 0.52].map((r, k) => <rect key={k} x={-s * 0.5 + k * s * 0.08} y={s * 0.4 - r * s * 1.3} width={r * s * 0.9} height={r * s * 1.3} rx={3} transform={`translate(${k * s * 0.12},0)`} />)}</g>;
    case 2: return <g {...st}><path d={Array.from({ length: 31 }, (_, k) => { const x = -s * 0.5 + (k / 30) * s; const a = 0.15 + 0.35 * Math.abs(Math.sin(k * 0.55)); return `${k ? "L" : "M"}${x},${(k % 2 ? -1 : 1) * a * s * 0.6}`; }).join(" ")} stroke={TEAL} strokeWidth={2.4} /></g>;
    case 3: return <g {...st}>{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={-s * 0.45 + k * s * 0.18} cy={(k % 2 ? -1 : 1) * s * 0.16} r={5} fill="#fff" stroke="none" />)}<path d={[0, 1, 2, 3, 4, 5].map((k) => `${k ? "L" : "M"}${-s * 0.45 + k * s * 0.18},${(k % 2 ? -1 : 1) * s * 0.16}`).join(" ")} /></g>;
    default: return <g {...st}><text y={s * 0.18} textAnchor="middle" fill="#fff" stroke="none" fontFamily={display} fontSize={s * 0.62} fontWeight={300}>$</text><circle r={s * 0.42} stroke={NEG} /></g>;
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
export const PROMISES = ["How GPT reads a chart", "Can / can't predict", "The 10-second test", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={-80 + k * 42} y={-20} width={32} height={40} rx={8} fill="none" stroke="#fff" strokeWidth={2} />)}<path d="M-80,-60 Q0,-120 80,-60" fill="none" stroke={C.peach} strokeWidth={2.5} /></g>;
      case 1: return <g><path d={Array.from({ length: 41 }, (_, k) => { const x = -90 + k * 4.5; const z = x / 40; return `${k ? "L" : "M"}${x},${30 - Math.exp(-z * z / 2) * 80}`; }).join(" ")} fill="none" stroke={TEAL} strokeWidth={3} /><line x1={-90} x2={90} y1={30} y2={30} stroke="rgba(255,255,255,0.4)" /><text y={74} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30}>↑↓ ?</text></g>;
      case 2: return <g><circle r={62} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={0} y1={0} x2={0} y2={-48} stroke={C.peach} strokeWidth={4} strokeLinecap="round" transform={`rotate(${(t * 90) % 360})`} /><text y={10} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30} fontWeight={300}>10s</text></g>;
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
