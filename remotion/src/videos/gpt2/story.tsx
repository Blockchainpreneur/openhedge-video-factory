// Story devices shared by all acts (v6): the 6-step roadmap (chapter marker) and the 4 promises.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC } from "./hooks";

export const STEPS = ["The idea", "The language", "The rules", "The training", "The vault", "The money"];
const COLS = [C.peach, TEAL, LILAC, GOLD, C.peach, NEG];

/** Small glyph per step (pure geometry). */
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}>{[0.3, 0.8, 1, 0.55, 0.25].map((h, k) => <rect key={k} x={-s * 0.5 + k * s * 0.22} y={s * 0.45 - h * s * 0.9} width={s * 0.14} height={h * s * 0.9} rx={2} fill="#fff" stroke="none" />)}</g>;
    case 1: return <g {...st}>{[0, 1, 2].map((k) => <rect key={k} x={-s * 0.55 + k * s * 0.4} y={-s * 0.16} width={s * 0.3} height={s * 0.32} rx={5} />)}</g>;
    case 2: return <g {...st}><rect x={-s * 0.3} y={-s * 0.05} width={s * 0.6} height={s * 0.45} rx={6} fill="#fff" /><path d={`M${-s * 0.18},${-s * 0.05} V${-s * 0.25} A${s * 0.18} ${s * 0.18} 0 0 1 ${s * 0.18},${-s * 0.25} V${-s * 0.05}`} /></g>;
    case 3: return <g {...st}>{[-1, 0, 1].map((a) => [-1, 1].map((b) => <line key={`${a}${b}`} x1={-s * 0.4} y1={a * s * 0.3} x2={s * 0.4} y2={b * s * 0.25} />))}{[-1, 0, 1].map((a) => <circle key={a} cx={-s * 0.4} cy={a * s * 0.3} r={4} fill="#fff" />)}{[-1, 1].map((b) => <circle key={b} cx={s * 0.4} cy={b * s * 0.25} r={4} fill="#fff" />)}</g>;
    case 4: return <g {...st}><circle r={s * 0.42} /><circle r={s * 0.22} />{Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * s * 0.22} y1={Math.sin(a) * s * 0.22} x2={Math.cos(a) * s * 0.42} y2={Math.sin(a) * s * 0.42} />; })}</g>;
    default: return <g {...st}><path d={`M${-s * 0.45},${-s * 0.3} L${-s * 0.1},${-s * 0.05} L${s * 0.1},${-s * 0.2} L${s * 0.45},${s * 0.35}`} stroke={NEG} strokeWidth={3} /><circle cx={s * 0.45} cy={s * 0.35} r={5} fill={NEG} stroke="none" /></g>;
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
export const PROMISES = ["GPT reads a chart", "What it predicts", "The 10-second test", "The price"];
export const Promises: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={-80 + k * 42} y={-20} width={32} height={40} rx={8} fill="none" stroke="#fff" strokeWidth={2} />)}<path d="M-80,-60 Q0,-120 80,-60" fill="none" stroke={C.peach} strokeWidth={2.5} /></g>;
      case 1: return <g><path d={Array.from({ length: 41 }, (_, k) => { const x = -90 + k * 4.5; const z = (x / 40); return `${k ? "L" : "M"}${x},${30 - Math.exp(-z * z / 2) * 80}`; }).join(" ")} fill="none" stroke={TEAL} strokeWidth={3} /><line x1={-90} x2={90} y1={30} y2={30} stroke="rgba(255,255,255,0.4)" /><text y={66} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30}>↑↓ ?</text></g>;
      case 2: return <g><circle r={62} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={0} y1={0} x2={0} y2={-48} stroke={C.peach} strokeWidth={4} strokeLinecap="round" transform={`rotate(${(t * 90) % 360})`} /><text y={10} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30} fontWeight={300}>10s</text></g>;
      default: return <text y={18} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={58} fontWeight={300} letterSpacing="-0.03em">−$52K</text>;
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
