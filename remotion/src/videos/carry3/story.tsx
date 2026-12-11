// Story devices for Carry v3 (shared by every act; do not edit from an act builder):
//  · <Riddle>   — THE MOTIF: the impossible question. Greedy (coral) 23.2 % collected → −15.3 %/yr  ?  Boring (mint) 9.5 %/yr, 8/8 years positive.
//                 A pulsing "?" between them; `bang` (s, act-local) morphs the "?" into a "!" (finale only).
//  · <Roadmap>  — the 6 questions on an arc, with "Question N of 6". Intro mode: pass `beats` (02_setup r1…r6).
//  · <Offer>    — the 4 things on offer: the machine, the autopsy, the one number, plug and play. `on` beats, `check` beats, `focus`.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, EIO } from "../gpt2/hooks";
import { SRC } from "./data";

const pct = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
const SV: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
const Tx: React.FC<{ x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; o?: number }> = ({ x, y, s, size = 30, c = "#fff", a = "middle", w = 400, o = 1 }) =>
  <text x={x} y={y} fill={c} fontFamily={display} fontSize={size} fontWeight={w} textAnchor={a} opacity={o} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>;

// ILLUSTRATIVE sparklines (shape only): the greedy one spikes and bleeds out; the boring one climbs gently and never dips far.
const GREEDY = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return 0.55 + 0.25 * Math.sin(u * 9) * (1 - u) + 0.22 * Math.exp(-(((u - 0.18) / 0.06) ** 2)) - 0.95 * u * u + 0.05 * Math.sin(u * 47); });
const BORING = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return 0.1 + 0.62 * (1 - Math.exp(-u * 2.6)) + 0.012 * Math.sin(u * 40); });
const spark = (v: number[], x0: number, x1: number, yTop: number, yBot: number, upto: number) => { const n = Math.max(2, Math.round(c01(upto) * (v.length - 1)) + 1);
  return v.slice(0, n).map((y, i) => `${i ? "L" : "M"}${lerp(x0, x1, i / (v.length - 1)).toFixed(1)},${lerp(yBot, yTop, y).toFixed(1)}`).join(" "); };

/** THE MOTIF. Lands in ~0.5 s. `bang` (act-local s) turns the "?" into a "!" with a flash (finale). `k`=0.0–1.0 dims it for overlays. */
export const Riddle: React.FC<{ t: number; bang?: number; k?: number }> = ({ t, bang, k = 1 }) => {
  const e = rp(t, 0, 0.5); const sl = rp(t, 0.05, 0.9, EIO); const nl = rp(t, 0.2, 0.45); const beat = (t * 1.1) % 1; const pulse = 1 + 0.05 * Math.sin(t * 6.3);
  const b = bang === undefined ? 0 : rp(t, bang, 0.35); const flash = bang === undefined ? 0 : c01(1 - (t - bang) / 0.8) * (t >= bang ? 1 : 0);
  return <SV><g opacity={k}>
    <defs><filter id="rd-g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    {/* left: the greedy one (coral) */}
    <path d={spark(GREEDY, 170, 690, 200, 380, sl)} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" filter="url(#rd-g)" />
    <g opacity={nl}>
      <Tx x={430} y={520} s={`${SRC.gFunding.toFixed(1)}%`} size={112} c={NEG} w={300} />
      <Tx x={430} y={572} s="rent collected / yr" size={26} c="rgba(255,255,255,0.6)" />
      <Tx x={430} y={660} s={`${pct(SRC.gNet)} / yr`} size={64} c={NEG} w={500} />
    </g>
    {/* right: the boring one (mint) */}
    <path d={spark(BORING, 1230, 1750, 200, 380, sl)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" filter="url(#rd-g)" />
    <g opacity={nl}>
      <Tx x={1490} y={520} s={`${SRC.cagr.toFixed(1)}%`} size={112} c={POS} w={300} />
      <Tx x={1490} y={572} s="made / yr" size={26} c="rgba(255,255,255,0.6)" />
      <g transform="translate(1490,640)">{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-148 + i * 38} y={-14 - 26 * rp(t, 0.35 + i * 0.05, 0.3)} width={26} height={26 * rp(t, 0.35 + i * 0.05, 0.3) + 0.01} rx={4} fill={POS} />)}</g>
      <Tx x={1490} y={690} s="8 / 8 years positive" size={26} c="rgba(255,255,255,0.6)" />
    </g>
    {/* the "?" → "!" */}
    <circle cx={960} cy={470} r={150 + 230 * beat} fill="none" stroke={b > 0.5 ? GOLD : C.peach} strokeWidth={3} opacity={(1 - beat) * 0.45 * e} />
    <g filter="url(#rd-g)" transform={`translate(960,470) scale(${Math.max(0.01, e) * pulse})`}>
      <text x={0} y={170} textAnchor="middle" fill={C.peach} fillOpacity={0.15 * (1 - b)} stroke={C.peach} strokeWidth={6} strokeOpacity={1 - b} fontFamily={display} fontWeight={300} fontSize={500}>?</text>
      {b > 0 && <text x={0} y={170} textAnchor="middle" fill={GOLD} fillOpacity={0.25 * b} stroke={GOLD} strokeWidth={7} strokeOpacity={b} fontFamily={display} fontWeight={400} fontSize={500} transform={`scale(${0.6 + 0.4 * b})`}>!</text>}
    </g>
    {flash > 0 && <circle cx={960} cy={470} r={200 + 700 * (1 - flash)} fill={GOLD} opacity={0.25 * flash} />}
    <line x1={720} x2={800} y1={470} y2={470} stroke="rgba(255,255,255,0.45)" strokeWidth={2} strokeDasharray="5 7" opacity={nl} />
    <line x1={1120} x2={1200} y1={470} y2={470} stroke="rgba(255,255,255,0.45)" strokeWidth={2} strokeDasharray="5 7" opacity={nl} />
  </g></SV>;
};

export const STEPS = ["Who pays?", "Hedge it", "Get greedy", "Strip the greed", "Vs. doing nothing", "What kills it?"];
const COLS = [GOLD, TEAL, NEG, POS, C.peach, "#C9B8F0"];
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.4, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><circle r={s * 0.4} />{[0, 1, 2].map((k) => { const a = -Math.PI / 2 + k * (Math.PI * 2 / 3); return <line key={k} x1={Math.cos(a) * s * 0.28} y1={Math.sin(a) * s * 0.28} x2={Math.cos(a) * s * 0.4} y2={Math.sin(a) * s * 0.4} strokeWidth={4} />; })}<line x1={0} y1={0} x2={0} y2={-s * 0.26} /><text y={s * 0.2} textAnchor="middle" fontSize={s * 0.22} fill="#fff" stroke="none">8h</text></g>;
    case 1: return <g {...st}><rect x={-s * 0.36} y={-s * 0.34} width={s * 0.26} height={s * 0.34} rx={4} fill={POS} stroke="none" /><rect x={s * 0.1} y={0} width={s * 0.26} height={s * 0.34} rx={4} fill={NEG} stroke="none" /><line x1={-s * 0.45} x2={s * 0.45} y1={0} y2={0} /></g>;
    case 2: return <g {...st}><path d={`M${-s * 0.42},${s * 0.1} L${-s * 0.2},${-s * 0.32} L${0},${-s * 0.05} L${s * 0.12},${-s * 0.2} L${s * 0.42},${s * 0.36}`} stroke={NEG} strokeWidth={4} /></g>;
    case 3: return <g {...st}><path d={`M${-s * 0.42},${s * 0.2} C${-s * 0.1},${s * 0.05} ${s * 0.1},${-s * 0.15} ${s * 0.42},${-s * 0.25}`} stroke={POS} strokeWidth={4} /><circle cx={s * 0.42} cy={-s * 0.25} r={5} fill={POS} stroke="none" /></g>;
    case 4: return <g {...st}><rect x={-s * 0.34} y={-s * 0.24} width={s * 0.68} height={s * 0.48} rx={6} /><text y={s * 0.12} textAnchor="middle" fontSize={s * 0.32} fill="#fff" stroke="none">%</text></g>;
    default: return <g {...st}><path d={Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + k * Math.PI / 3; return `${k ? "L" : "M"}${Math.cos(a) * s * 0.38},${Math.sin(a) * s * 0.38}`; }).join(" ") + "Z"} /><path d={`M${-s * 0.05},${-s * 0.38} L${s * 0.06},${-s * 0.08} L${-s * 0.06},${s * 0.08} L${s * 0.05},${s * 0.38}`} stroke={NEG} strokeWidth={3} /></g>;
  }
};
/** Full-screen roadmap: 6 questions on an arc; `step` (1..6) lights up and the path draws to it, with "Question N of 6". Intro mode: pass `beats`. */
export const Roadmap: React.FC<{ t: number; step: number; beats?: number[] }> = ({ t, step, beats }) => {
  const N = STEPS.length, x0 = 230, x1 = 1690; const yy = (u: number) => 600 - Math.sin(u * Math.PI) * 190; const Pt = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), yy(u)] as const; };
  const intro = !!beats; const reach = intro ? (step - 1) : lerp(Math.max(0, step - 2), step - 1, rp(t, 0.1, 0.9));
  const pts = Array.from({ length: 61 }, (_, k) => { const u = k / 60; return [lerp(x0, x1, u), yy(u)] as const; }); const drawU = c01(reach / (N - 1));
  const ce = intro ? 1 : rp(t, 0.15, 0.5);
  return <SV>
    <path d={pts.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeDasharray="4 10" />
    <path d={pts.filter((_, k) => k / 60 <= drawU + 1e-6).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    {!intro && <g opacity={ce} transform={`translate(960,${190 - 20 * (1 - ce)})`}><Tx x={0} y={0} s={`Question ${step} of ${N}`} size={46} c={COLS[step - 1]} w={500} /></g>}
    {STEPS.map((s, i) => { const [x, y] = Pt(i); const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.05, 0.4); const cur = i === step - 1; const done = i < step - 1;
      const g = cur ? rp(t, intro ? beats![i] ?? 0 : 0.5, 0.5) : 0; const R = 50 + g * 22;
      return <g key={s} opacity={appear} transform={`translate(${x},${y + (1 - appear) * 30})`}>
        {cur && <circle r={R + 22 + 8 * Math.sin(t * 3)} fill="none" stroke={COLS[i]} strokeOpacity={0.35} strokeWidth={2} />}
        <circle r={R} fill={cur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={cur || intro ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={cur ? 3 : 1.6} />
        <Glyph i={i} s={R * 0.95} o={cur || done || intro ? 1 : 0.5} />
        <Tx x={0} y={R + 46} s={s} size={cur ? 32 : 25} c={cur ? "#fff" : "rgba(255,255,255,0.7)"} w={cur ? 500 : 400} />
        <Tx x={0} y={-R - 22} s={`Q${i + 1}`} size={24} c={cur ? COLS[i] : "rgba(255,255,255,0.45)"} />
      </g>; })}
  </SV>;
};

/** The four things on offer. `on` = beat times per icon; `check` = beat times for check marks (finale recap); `focus` dims the others. */
export const OFFER = ["The machine", "The autopsy", "The one number", "Plug and play"];
export const Offer: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: { const g = rp(t, (on[0] ?? 0) + 0.15, 0.6); return <g>{/* +1 coins / −1 perp → 0 */}<rect x={-62} y={-60 * g} width={44} height={60 * g + 0.01} rx={6} fill={POS} /><rect x={18} y={0} width={44} height={60 * g + 0.01} rx={6} fill={NEG} /><line x1={-80} x2={80} y1={0} y2={0} stroke="#fff" strokeWidth={3} /><text y={-74} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={26} opacity={g}>Δ = 0</text></g>; }
      case 1: { const g = rp(t, (on[1] ?? 0) + 0.15, 0.7, EIO); const pts = [[-80, 10], [-50, -50], [-25, -20], [0, -40], [30, 20], [80, 60]]; const n = Math.max(2, Math.round(g * (pts.length - 1)) + 1);
        return <g>{/* the greedy line, under the magnifier */}<path d={pts.slice(0, n).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" /><g opacity={g}><circle cx={18} cy={-6} r={40} fill="none" stroke="#fff" strokeWidth={3} /><line x1={46} y1={22} x2={74} y2={50} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g></g>; }
      case 2: { const g = rp(t, (on[2] ?? 0) + 0.2, 0.8, EIO); const a = Math.PI * (1.05 + 0.6 * g + 0.04 * Math.sin(t * 5)); return <g>{/* gauge: rent vs the T-bill line */}<path d="M-80,30 A80 80 0 0 1 80,30" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={10} strokeLinecap="round" /><line x1={18} y1={-58} x2={30} y2={-82} stroke={GOLD} strokeWidth={5} /><line x1={0} y1={30} x2={Math.cos(a) * 70} y2={30 + Math.sin(a) * 70} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cy={30} r={8} fill="#fff" /></g>; }
      default: { const s = rp(t, (on[3] ?? 0) + 0.25, 0.6); return <g>{/* plug snapping into a socket */}<rect x={18} y={-40} width={52} height={80} rx={14} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={44} cy={-12} r={5} fill="#fff" /><circle cx={44} cy={12} r={5} fill="#fff" />
        <g transform={`translate(${lerp(-60, -6, s)},0)`}><rect x={-56} y={-26} width={44} height={52} rx={10} fill={TEAL} /><line x1={-12} y1={-12} x2={14} y2={-12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><line x1={-12} y1={12} x2={14} y2={12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><path d="M-56,0 C-90,0 -80,40 -110,40" fill="none" stroke={TEAL} strokeWidth={4} /></g>
        {s > 0.98 && <circle cx={44} cy={0} r={60 + 30 * c01((t - (on[3] ?? 0) - 0.85) * 2)} fill="none" stroke={POS} strokeOpacity={1 - c01((t - (on[3] ?? 0) - 0.85) * 2)} strokeWidth={3} />}</g>; }
    }
  };
  return <SV>
    {OFFER.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40}) scale(${0.85 + 0.15 * e})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : i === 3 ? TEAL : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 || i === 3 ? 3 : 1.5} />
        <Tx x={0} y={-160} s={`${i + 1}`} size={40} c={C.peach} w={300} />
        {icon(i)}
        <Tx x={0} y={190} s={p} size={28} />
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </SV>;
};
