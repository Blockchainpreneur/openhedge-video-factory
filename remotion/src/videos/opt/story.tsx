// Story devices shared by all OPT v1 acts: the TIER BOARD (the ladder: 8 strategies dropped into 5 tiers, "STRATEGY k OF 8"),
// the 4 promises and the "?" motif ("?" → "!" in the finale at `answer`). Orchestrator-owned: do not edit from an act agent.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, EZ, Tag } from "../gpt2/hooks";
import { TIERS } from "./data";
import { TollGate, W, Glow } from "./motifs";
export { QMark } from "../bots/story"; // "?" motif: <QMark t at bang fs x y size />  (bang = local s when it morphs into "!")

export const TIER_COL = [POS, "#CDEBB4", GOLD, "#FFBFA3", NEG];
/** Canonical chips (≤ 4 words, numbers from SRC). index → tier. Acts reveal them by index; never invent other chips. */
export const CHIPS: { s: string; tier: number }[] = [
  { s: "far-out call 10.6%", tier: 0 },        // 0  (03)
  { s: "classic call 6.0%", tier: 1 },         // 1  (03)
  { s: "QYLD 8.6%", tier: 1 },                 // 2  (03)
  { s: "cash-secured put 7.2%", tier: 1 },     // 3  (04)
  { s: "the wheel", tier: 1 },                 // 4  (04)
  { s: "protective put 7.9%", tier: 1 },       // 5  (05)
  { s: "iron condor 0.9%", tier: 2 },          // 6  (05)
  { s: "butterfly −2.2%", tier: 2 },           // 7  (05)
  { s: "0DTE spread −$19,942", tier: 3 },      // 8  (07)
  { s: "0DTE condor −$37,465", tier: 3 },      // 9  (07)
  { s: "Fed straddle −$11,729", tier: 3 },     // 10 (08)
  { s: "naked straddle −$30,372", tier: 4 },   // 11 (08 bottom tier)
  { s: "SVXY −83%", tier: 4 },                 // 12 (08)
];
export const STRATS = ["Covered calls", "Cash-secured puts", "The wheel", "Protective puts", "Iron condor", "0DTE", "Fed straddle", "Short volatility"] as const;

/** Full-screen tier board (the ladder). 5 rails (tier 0 = top, mint → tier 4 = bottom, coral).
 *  show = chip indices already on the board; land = [chipIndex, localTime][] chips that drop in now; step (1..8) prints "STRATEGY k OF 8 · <name>";
 *  hl = tier to highlight; beats = intro mode (tier k appears at beats[k]); hero = draw the "doing nothing 11.3%" mint line above the top rail. */
export const Board: React.FC<{ t: number; show?: number[]; land?: [number, number][]; step?: number; hl?: number; beats?: number[]; hero?: number; o?: number; children?: React.ReactNode }> =
  ({ t, show = [], land = [], step, hl = -1, beats, hero = -1, o = 1, children }) => {
  const y0 = 250, gap = 140, xL = 110, xR = 700, xEnd = 1830;
  const landAt = new Map(land); const vis = CHIPS.map((c, i) => ({ ...c, i, at: show.includes(i) ? -1 : landAt.has(i) ? landAt.get(i)! : null })).filter((c) => c.at !== null);
  const cursor = [0, 0, 0, 0, 0], row = [0, 0, 0, 0, 0]; const CS = 26;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o}>
    {step !== undefined && <g opacity={rp(t, 0, 0.5)}>
      <text x={960} y={118} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={30} letterSpacing="0.08em">{`STRATEGY ${step} OF 8`}</text>
      <text x={960} y={172} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={300}>{STRATS[step - 1]}</text></g>}
    {hero >= 0 && <g opacity={rp(t, hero, 0.6)}><Glow d={`M${xR},${y0 - 66} C${xR + 400},${y0 - 70} ${xEnd - 400},${y0 - 92} ${xEnd},${y0 - 104}`} c={POS} sw={2.4} e={rp(t, hero, 1.2, EZ)} />
      <text x={xEnd} y={y0 - 120} textAnchor="end" fill={POS} fontFamily={display} fontSize={28}>doing nothing · 11.3% / yr</text></g>}
    {TIERS.map((L, k) => { const y = y0 + k * gap; const col = TIER_COL[k]; const a = beats ? rp(t, beats[k] ?? 0, 0.5) : rp(t, 0.05 + k * 0.06, 0.45); const on = k === hl;
      return <g key={L} opacity={a * (hl >= 0 && !on ? 0.55 : 1)}>
        <circle cx={xL} cy={y} r={on ? 11 : 7} fill={col} />
        {on && [0, 1].map((j) => { const ph = (t * 0.6 + j / 2) % 1; return <circle key={j} cx={xL} cy={y} r={11 + ph * 30} fill="none" stroke={col} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.5} />; })}
        <text x={xL + 30} y={y + 10} fill={on ? "#fff" : col} fontFamily={display} fontSize={30} fontWeight={on ? 400 : 300}>{L}</text>
        <line x1={xR} x2={lerp(xR, xEnd, a)} y1={y} y2={y} stroke={col} strokeOpacity={on ? 0.9 : 0.45} strokeWidth={on ? 2.4 : 1.4} strokeDasharray={on ? undefined : "2 7"} />
      </g>; })}
    {vis.map((c) => { const k = c.tier; const wC = c.s.length * CS * 0.56 + CS * 1.5; if (cursor[k] + wC > xEnd - xR - 40 && row[k] === 0) { row[k] = 1; cursor[k] = 0; }
      const y = y0 + k * gap + row[k] * 54; const x = xR + 40 + cursor[k] + wC / 2; cursor[k] += wC + 16;
      const e = c.at! < 0 ? 1 : rp(t, c.at!, 0.55, EZ); const fresh = c.at! >= 0 ? c01(1 - (t - c.at!) / 1.6) : 0;
      return <g key={c.i} opacity={c01(e * 2)} transform={`translate(0,${(1 - e) * -70})`}>
        {fresh > 0 && <rect x={x - wC / 2 - 8} y={y - 30} width={wC + 16} height={60} rx={30} fill="none" stroke={TIER_COL[k]} strokeOpacity={fresh} strokeWidth={2} />}
        <Tag x={x} y={y} s={c.s} size={CS} />
      </g>; })}
    {children}
  </svg>;
};

/** The four promises as geometric icons. `on` = beat times per icon; `check` = check-mark beats (finale); `focus` dims the others. */
export const PROMISES = ["Almost ties doing nothing", "The 93% trap", "Who took the money", "Plug and play"];
export const Promises4: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g><path d="M-80,40 C-30,30 30,0 80,-50" fill="none" stroke={POS} strokeWidth={2.8} /><path d="M-80,44 C-30,36 30,10 80,-36" fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="7 6" /></g>;
      case 1: { const a0 = -Math.PI / 2, a1 = a0 + 0.929 * Math.PI * 2; const arc = (s: number, e: number) => `M${Math.cos(s) * 52},${Math.sin(s) * 52} A52,52 0 ${e - s > Math.PI ? 1 : 0} 1 ${Math.cos(e) * 52},${Math.sin(e) * 52}`;
        return <g><path d={arc(a0, a1)} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" /><path d={arc(a1 + 0.08, a0 + Math.PI * 2 - 0.02)} fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" /><text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>93%</text></g>; }
      case 2: return <TollGate x={0} y={0} s={0.55} t={t} />;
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
