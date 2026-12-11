// Story devices for the ORB video: the 5-attack roadmap (chapter marker) and the 4 things on offer.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC } from "../gpt2/hooks";

export const STEPS = ["Reproduce", "Coin flip", "Tight stop", "Two cents", "Survivor"];
const COLS = [TEAL, C.peach, GOLD, NEG, POS];
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.2, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><rect x={-s * 0.42} y={-s * 0.3} width={s * 0.38} height={s * 0.6} rx={4} /><rect x={s * 0.04} y={-s * 0.3} width={s * 0.38} height={s * 0.6} rx={4} /><text x={0} y={s * 0.12} textAnchor="middle" fontSize={s * 0.4} fill="#fff" stroke="none">=</text></g>;
    case 1: return <g {...st}><ellipse rx={s * 0.18} ry={s * 0.38} /><ellipse rx={s * 0.38} ry={s * 0.38} strokeOpacity={0.5} /></g>;
    case 2: return <g {...st}><line x1={-s * 0.45} x2={s * 0.45} y1={s * 0.05} y2={s * 0.05} stroke={NEG} strokeWidth={3} /><path d={`M${-s * 0.45},${-s * 0.3} L${-s * 0.1},0 L${s * 0.45},${-s * 0.4}`} /></g>;
    case 3: return <g {...st}><text y={s * 0.16} textAnchor="middle" fontSize={s * 0.55} fill="#fff" stroke="none">2¢</text></g>;
    default: return <g {...st}><path d={`M${-s * 0.4},${s * 0.3} C${-s * 0.1},${s * 0.2} ${0},${-s * 0.2} ${s * 0.4},${-s * 0.35}`} stroke={POS} strokeWidth={3} /><circle cx={s * 0.4} cy={-s * 0.35} r={5} fill={POS} stroke="none" /></g>;
  }
};
/** Full-screen roadmap: 5 attacks on an arc; `step` (1..5) lights up and the path draws to it. Intro mode: pass `beats`. */
export const Roadmap: React.FC<{ t: number; step: number; beats?: number[] }> = ({ t, step, beats }) => {
  const N = STEPS.length, x0 = 300, x1 = 1620; const P = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), 560 - Math.sin(u * Math.PI) * 170] as const; };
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
        <circle r={R} fill={cur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={cur || intro ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={cur ? 3 : 1.6} />
        <Glyph i={i} s={R * 0.9} o={cur || done || intro ? 1 : 0.5} />
        <text y={R + 46} textAnchor="middle" fill={cur ? "#fff" : C.text2} fontFamily={display} fontSize={cur ? 34 : 26} fontWeight={cur ? 500 : 400}>{s}</text>
        <text y={-R - 22} textAnchor="middle" fill={cur ? COLS[i] : "rgba(255,255,255,0.45)"} fontFamily={display} fontSize={24}>{`Attack ${i + 1}`}</text>
      </g>; })}
  </svg>;
};

/** The four things on offer. `on` = beat times per icon; `check` = beat times for check marks (close); `focus` dims the others. */
export const OFFER = ["The rules", "Coin-flip test", "Two-cent check", "Plug and play"];
export const Offer: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: { const g = rp(t, (on[0] ?? 0) + 0.2, 0.5); return <g>{/* first 5-minute candle, then the breakout */}<line x1={-50} x2={-50} y1={-30} y2={50} stroke={POS} strokeWidth={3} /><rect x={-64} y={-15} width={28} height={50} rx={4} fill={POS} /><line x1={-80} x2={90} y1={-15} y2={-15} stroke="#fff" strokeOpacity={0.5} strokeDasharray="4 6" /><path d={`M-36,-15 L${-36 + 120 * g},${-15 - 50 * g}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>; }
      case 1: { const a = (t * 4) % (Math.PI * 2); return <g>{/* spinning coin */}<ellipse rx={58 * Math.abs(Math.cos(a))} ry={58} fill="none" stroke={C.peach} strokeWidth={4} /><text y={14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40} opacity={Math.abs(Math.cos(a))}>{Math.cos(a) > 0 ? "L" : "S"}</text></g>; }
      case 2: return <g>{/* 2 cents eating a 15-cent risk bar */}<rect x={-80} y={-14} width={160} height={28} rx={8} fill="none" stroke="#fff" strokeWidth={2.5} /><rect x={-80} y={-14} width={43 * rp(t, (on[2] ?? 0) + 0.3, 0.6)} height={28} rx={8} fill={NEG} /><text y={64} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={34}>2¢</text></g>;
      default: { const s = rp(t, (on[3] ?? 0) + 0.25, 0.6); return <g>{/* plug snapping into a socket */}<rect x={18} y={-40} width={52} height={80} rx={14} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={44} cy={-12} r={5} fill="#fff" /><circle cx={44} cy={12} r={5} fill="#fff" />
        <g transform={`translate(${lerp(-60, -6, s)},0)`}><rect x={-56} y={-26} width={44} height={52} rx={10} fill={TEAL} /><line x1={-12} y1={-12} x2={14} y2={-12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><line x1={-12} y1={12} x2={14} y2={12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><path d="M-56,0 C-90,0 -80,40 -110,40" fill="none" stroke={TEAL} strokeWidth={4} /></g>
        {s > 0.98 && <circle cx={44} cy={0} r={60 + 30 * c01((t - (on[3] ?? 0) - 0.85) * 2)} fill="none" stroke={POS} strokeOpacity={1 - c01((t - (on[3] ?? 0) - 0.85) * 2)} strokeWidth={3} />}</g>; }
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {OFFER.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40}) scale(${0.85 + 0.15 * e})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : i === 3 ? TEAL : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 || i === 3 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};
