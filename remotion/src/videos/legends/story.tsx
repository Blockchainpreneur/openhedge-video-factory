// Story devices shared by all LEGENDS v1 acts: the 5-copy ladder ("COPY k OF 5"), the 4 promises and the "?" motif ("?" → "!" in the finale at `answer`).
// Orchestrator-owned: do not edit from an act agent (copy into your figs file under a new name if you need a variant).
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";
import { QMark } from "../bots/story";
export { QMark };

/** The ladder = 5 ways to copy, drawn as 5 concentric rings around a "?". */
export const COPIES = ["Copy them all", "Copy the greatest", "Copy the winners", "Copy faster", "Copy the crowd"] as const;
export const COPY_COL = [TEAL, GOLD, POS, LILAC, C.peach];
/** Full-screen ladder. `step` (1..5) lights copy k (earlier ones get a check). Intro mode: pass `beats` (local s for copies 1..5). */
export const Ladder: React.FC<{ t: number; step?: number; beats?: number[]; children?: React.ReactNode; o?: number }> = ({ t, step = 0, beats, children, o = 1 }) => {
  const intro = !!beats; const cx = 560, cy = 500;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {COPIES.map((L, i) => { const k = i + 1; const col = COPY_COL[i]; const r = 70 + i * 66;
      const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.07, 0.4);
      const cur = intro ? (t >= (beats![i] ?? 0) && t < (beats![i + 1] ?? 1e9)) : k === step; const done = !intro && k < step;
      const ly = 270 + i * 118; const sweep = cur ? rp(t, intro ? beats![i] ?? 0 : 0.3, 0.9, EZ) : 0;
      const da = -0.55 + i * 0.33 + t * 0.03; const px = cx + Math.cos(da) * r, py = cy + Math.sin(da) * r;
      return <g key={L} opacity={appear}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cur ? col : "rgba(255,255,255,0.22)"} strokeWidth={cur ? 2.6 : 1.2} strokeDasharray={cur ? undefined : "2 7"} />
        {cur && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={14} />}
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 60} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <circle cx={px} cy={py} r={cur ? 9 : 5} fill={cur || done ? col : "rgba(255,255,255,0.5)"} />
        <line x1={px} y1={py} x2={1010} y2={ly - 12} stroke={cur ? col : "rgba(255,255,255,0.14)"} strokeWidth={1.2} strokeDasharray="2 6" />
        <text x={1030} y={ly} fill={cur ? col : "rgba(255,255,255,0.55)"} fontFamily={display} fontSize={28} letterSpacing="0.06em">{`COPY ${k}`}</text>
        <text x={1190} y={ly} fill={cur ? "#fff" : "rgba(255,255,255,0.6)"} fontFamily={display} fontSize={46} fontWeight={cur ? 400 : 300}>{L}</text>
        {cur && <line x1={1030} x2={lerp(1030, 1800, sweep)} y1={ly + 24} y2={ly + 24} stroke={col} strokeWidth={2} strokeLinecap="round" />}
        {done && <g transform={`translate(992,${ly - 12})`}><circle r={15} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
      </g>; })}
    <text x={cx} y={cy + 22} textAnchor="middle" fill={C.peach} fillOpacity={0.6 + 0.2 * Math.sin(t * 2.4)} fontFamily={display} fontSize={64} fontWeight={300}>?</text>
    {!intro && step > 0 && <text x={960} y={110} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontFamily={display} fontSize={32} letterSpacing="0.08em">{`COPY ${step} OF 5`}</text>}
    {children}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times for each icon; `check` = beat times for check marks (finale). `focus` dims the others. */
export const PROMISES = ["The luck test", "The fee trap", "One kept winning", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    const s = Math.max(0.08, Math.abs(Math.cos(t * 2.2)));
    switch (i) {
      case 0: return <g transform={`scale(${s},1)`}><circle r={52} fill="none" stroke={NEG} strokeWidth={2.5} /><circle r={40} fill="none" stroke={NEG} strokeWidth={1.2} strokeDasharray="2 5" /><text y={14} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={40} fontWeight={300}>H</text></g>;
      case 1: return <g><circle r={50} fill="none" stroke={GOLD} strokeWidth={2.5} />{Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 42} y1={Math.sin(a) * 42} x2={Math.cos(a) * 50} y2={Math.sin(a) * 50} stroke={GOLD} strokeWidth={1.5} />; })}<text y={14} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={36}>2%</text></g>;
      case 2: return <g>{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + t * 0.4; return <circle key={k} cx={Math.cos(a) * 62} cy={Math.sin(a) * 62} r={5} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />; })}<circle r={20} fill="none" stroke={POS} strokeWidth={3} /><circle r={7} fill={POS} /><circle r={32 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.5} /></g>;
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
export { c01 };
