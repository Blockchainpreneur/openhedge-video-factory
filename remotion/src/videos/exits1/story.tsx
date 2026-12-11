// Story devices shared by all EXITS v1 acts: the 5-question roadmap, the 4 promises and the "?" motif (the death-cross ring "?" → "!" in the finale).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";

export const QUESTIONS = ["Beat random?", "Trust the test?", "Fair test", "Which kind?", "Why?"];
const COLS = [C.peach, TEAL, LILAC, GOLD, NEG];

/** Small glyph per question (pure geometry). */
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><rect x={-s * 0.36} y={-s * 0.36} width={s * 0.72} height={s * 0.72} rx={s * 0.12} stroke={C.peach} />{[[-1, -1], [1, 1], [0, 0], [1, -1], [-1, 1]].map(([a, b], k) => <circle key={k} cx={a * s * 0.18} cy={b * s * 0.18} r={4.5} fill="#fff" stroke="none" />)}</g>;
    case 1: return <g {...st} transform="rotate(-35)"><rect x={-s * 0.42} y={-s * 0.16} width={s * 0.84} height={s * 0.32} rx={s * 0.16} stroke={TEAL} /><line x1={0} x2={0} y1={-s * 0.16} y2={s * 0.16} stroke={TEAL} /></g>;
    case 2: return <g {...st}><circle r={s * 0.4} stroke={LILAC} /><path d={`M0,${-s * 0.4} A${s * 0.4},${s * 0.4} 0 1 1 ${s * 0.4 * Math.sin(0.53 * 2 * Math.PI)},${-s * 0.4 * Math.cos(0.53 * 2 * Math.PI)}`} stroke="#fff" strokeWidth={4} /><text y={s * 0.1} textAnchor="middle" fill="#fff" stroke="none" fontFamily={display} fontSize={s * 0.26} fontWeight={300}>53%</text></g>;
    case 3: return <g {...st}><path d={`M${-s * 0.45},${s * 0.05} Q${-s * 0.15},${-s * 0.5} ${s * 0.15},${-s * 0.2}`} stroke={POS} strokeWidth={3} /><path d={`M${-s * 0.15},${-s * 0.05} Q${s * 0.15},${s * 0.5} ${s * 0.45},${s * 0.2}`} stroke={NEG} strokeWidth={3} /></g>;
    default: return <g {...st}><path d={Array.from({ length: 41 }, (_, k) => { const x = -s * 0.45 + (k / 40) * s * 0.9; return `${k ? "L" : "M"}${x},${-Math.sin((k / 40) * Math.PI * 2) * s * 0.25}`; }).join(" ")} stroke={GOLD} strokeWidth={3} /><text y={s * 0.48} textAnchor="middle" fill="#fff" stroke="none" fontFamily={display} fontSize={s * 0.2} fontWeight={300}>1990</text></g>;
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
export const PROMISES = ["The fair test", "The placebo", "The survivor", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{Array.from({ length: 9 }, (_, k) => <line key={k} x1={-88 + k * 22} x2={-88 + k * 22} y1={-34} y2={-6} stroke="#fff" strokeWidth={2.5} />)}{Array.from({ length: 9 }, (_, k) => <line key={k} x1={-88 + ((k * 4) % 9) * 22} x2={-88 + ((k * 4) % 9) * 22} y1={10} y2={38} stroke={C.peach} strokeWidth={2.5} />)}<path d="M-60,-48 Q0,-88 60,-48" fill="none" stroke={C.peach} strokeWidth={2} /></g>;
      case 1: return <g transform="rotate(-35)"><rect x={-70} y={-26} width={140} height={52} rx={26} fill="none" stroke={TEAL} strokeWidth={3} /><line x1={0} x2={0} y1={-26} y2={26} stroke={TEAL} strokeWidth={3} /><text y={92} transform="rotate(35)" textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30} fontWeight={300}>= 0</text></g>;
      case 2: return <g><path d={Array.from({ length: 41 }, (_, k) => { const x = -90 + k * 4.5; const z = (x + 10) / 38; return `${k ? "L" : "M"}${x},${40 - Math.exp(-z * z / 2) * 90}`; }).join(" ")} fill="none" stroke={POS} strokeWidth={3} /><circle cx={-10} cy={-50} r={8} fill={POS} /><path d="M-10,-66 V-96" stroke={POS} strokeWidth={2} strokeDasharray="3 5" /></g>;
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
