// Story devices for the cash-and-carry video: the 6-step roadmap (chapter marker) and the 4 promises.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC } from "../gpt2/hooks";

export const STEPS = ["The problem", "The machine", "The trade", "The test", "The result", "The catch"];
const COLS = [NEG, TEAL, C.peach, LILAC, POS, GOLD];

/** Small glyph per step (pure geometry). */
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><circle r={s * 0.4} /><line x1={-s * 0.28} y1={-s * 0.28} x2={s * 0.28} y2={s * 0.28} /><line x1={s * 0.28} y1={-s * 0.28} x2={-s * 0.28} y2={s * 0.28} /></g>;
    case 1: return <g {...st}><path d={`M${-s * 0.5},0 ${Array.from({ length: 9 }, (_, k) => `L${-s * 0.5 + (k + 1) * s * 0.11},${(k % 2 ? 1 : -1) * s * 0.18}`).join(" ")}`} /><circle cx={-s * 0.5} cy={0} r={4} fill="#fff" /><circle cx={s * 0.5} cy={0} r={4} fill="#fff" /></g>;
    case 2: return <g {...st}><line x1={-s * 0.45} y1={0} x2={s * 0.45} y2={0} /><path d={`M${-s * 0.3},${-s * 0.05} v${-s * 0.3}`} stroke={POS} strokeWidth={4} /><path d={`M${s * 0.3},${s * 0.05} v${s * 0.3}`} stroke={NEG} strokeWidth={4} /><circle r={5} fill="#fff" /></g>;
    case 3: return <g {...st}>{[0, 1, 2, 3].map((k) => <line key={k} x1={-s * 0.42} x2={s * 0.42} y1={-s * 0.3 + k * s * 0.2} y2={-s * 0.3 + k * s * 0.2} strokeOpacity={0.7} />)}<rect x={-s * 0.42} y={-s * 0.38} width={s * 0.84} height={s * 0.76} rx={6} /></g>;
    case 4: return <g {...st}><path d={`M${-s * 0.45},${s * 0.3} C${-s * 0.2},${s * 0.25} ${-s * 0.1},${-s * 0.25} ${s * 0.1},${-s * 0.28} L${s * 0.45},${-s * 0.32}`} stroke={POS} strokeWidth={3} /></g>;
    default: return <g {...st}><rect x={-s * 0.4} y={-s * 0.1} width={s * 0.28} height={s * 0.4} fill={POS} stroke="none" /><rect x={s * 0.12} y={-s * 0.3} width={s * 0.28} height={s * 0.6} fill="rgba(255,255,255,0.75)" stroke="none" /></g>;
  }
};

/** Full-screen roadmap: 6 nodes on an arc; `step` (1..6) lights up and the path draws to it. `all` = intro mode (nodes appear one by one on beats). */
export const Roadmap: React.FC<{ t: number; step: number; beats?: number[] }> = ({ t, step, beats }) => {
  const N = 6, x0 = 260, x1 = 1660; const P = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), 560 - Math.sin(u * Math.PI) * 170] as const; };
  const intro = !!beats; const reach = intro ? (step - 1) : lerp(Math.max(0, step - 2), step - 1, rp(t, 0.1, 0.9));
  const pts = Array.from({ length: 61 }, (_, k) => { const u = k / 60; return [lerp(x0, x1, u), 560 - Math.sin(u * Math.PI) * 170] as const; });
  const drawU = c01(reach / (N - 1));
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <path d={pts.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeDasharray="4 10" />
    <path d={pts.filter((_, k) => k / 60 <= drawU + 1e-6).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    {STEPS.map((s, i) => { const [x, y] = P(i); const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.05, 0.4); const cur = i === step - 1; const done = i < step - 1;
      const g = cur ? rp(t, intro ? beats![i] ?? 0 : 0.5, 0.5) : 0; const R = 54 + g * 22;
      return <g key={s} opacity={appear} transform={`translate(${x},${y + (1 - appear) * 30})`}>
        {cur && <circle r={R + 22 + 8 * Math.sin(t * 3)} fill="none" stroke={COLS[i]} strokeOpacity={0.35} strokeWidth={2} />}
        <circle r={R} fill={cur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={cur ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={cur ? 3 : 1.6} />
        <Glyph i={i} s={R * 0.9} o={cur || done || intro ? 1 : 0.5} />
        <text y={R + 46} textAnchor="middle" fill={cur ? "#fff" : C.text2} fontFamily={display} fontSize={cur ? 34 : 26} fontWeight={cur ? 500 : 400}>{s}</text>
        <text y={-R - 22} textAnchor="middle" fill={cur ? COLS[i] : "rgba(255,255,255,0.45)"} fontFamily={display} fontSize={24}>{i + 1}</text>
      </g>; })}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times for each icon; `check` = beat times for check marks (close). */
export const PROMISES = ["The edge that survives", "Price stops mattering", "7 years, every fee", "The one-number check"];
export const Promises: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><circle cx={-62} r={30} fill="none" stroke={NEG} strokeWidth={2.5} /><circle cx={62} r={30} fill="none" stroke={POS} strokeWidth={2.5} /><path d={`M-28,0 L28,0`} stroke={GOLD} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 30} /><path d="M20,-8 L30,0 L20,8" fill="none" stroke={GOLD} strokeWidth={3} /><text y={70} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={30}>$ / 8h</text></g>;
      case 1: return <g><line x1={-80} x2={80} y1={0} y2={0} stroke="#fff" strokeWidth={2} transform={`rotate(${Math.sin(t * 2) * 3})`} /><text x={-50} y={-22} textAnchor="middle" fill={POS} fontFamily={display} fontSize={38} fontWeight={300}>+1</text><text x={50} y={-22} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={38} fontWeight={300}>−1</text><path d="M-14,30 L0,8 L14,30 Z" fill="#fff" /><text y={78} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34} fontWeight={300}>Δ = 0</text></g>;
      case 2: return <g><path d="M-85,45 C-50,40 -40,-20 -10,-30 L85,-45" fill="none" stroke={POS} strokeWidth={3.5} /><text x={0} y={80} textAnchor="middle" fill={POS} fontFamily={display} fontSize={38} fontWeight={300}>$1 → $1.875</text></g>;
      default: return <g><rect x={-62} y={-5} width={44} height={55} rx={4} fill={GOLD} /><rect x={18} y={-40} width={44} height={90} rx={4} fill="rgba(255,255,255,0.8)" /><text x={-40} y={-18} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={22}>rent</text><text x={40} y={-52} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={22}>T-bill</text></g>;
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
