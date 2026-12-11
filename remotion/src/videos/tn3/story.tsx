// Story devices shared by all TN3 v1 acts (orchestrator-owned: act agents import, never edit; copy under a new name for a variant).
// - Blocks4: the original's 4-block route ("BLOCK k OF 4"); step 1..4 lights block k (earlier ones get a check). Used as a ~1.5-2 s chip at the start of acts 03, 04, 05, 08.
// - ChecksRow: the recap (finale) of the four skills the bot claims: reads the market, learns what works, sizes risk, stops itself.
import React from "react";
import { C, display, POS } from "../../style/tokens";
import { rp, GOLD, TEAL, LILAC, EZ } from "../gpt2/hooks";
import { BLOCKS } from "./data";
export { QMark } from "../bots/story";
const W = (a: number) => `rgba(255,255,255,${a})`;
export const BLOCK_COL = [C.peach, POS, GOLD, TEAL] as const;
export const Blocks4: React.FC<{ t: number; step: number; at?: number; o?: number }> = ({ t, step, at = 0, o = 1 }) => {
  const e = rp(t, at, 0.5, EZ);
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }} opacity={o * e}>
    <text x={960} y={150} textAnchor="middle" fill={W(0.78)} fontFamily={display} fontSize={32} letterSpacing="0.1em">{`BLOCK ${step} OF 4`}</text>
    {BLOCKS.map((L, i) => { const k = i + 1; const cur = k === step; const done = k < step; const cx = 300 + i * 440; const col = BLOCK_COL[i]; const a = rp(t, at + 0.1 + i * 0.12, 0.4, EZ);
      return <g key={L} opacity={a} transform={`translate(${cx},${cur ? 520 : 540})`}>
        <circle r={cur ? 110 : 80} fill="rgba(4,9,13,0.5)" stroke={cur ? col : W(0.25)} strokeWidth={cur ? 3 : 1.5} />
        {cur && [0, 1].map((j) => { const ph = ((t * 0.6) + j / 2) % 1; return <circle key={j} r={110 + ph * 50} fill="none" stroke={col} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
        <text y={cur ? 22 : 16} textAnchor="middle" fill={cur ? col : W(0.6)} fontFamily={display} fontWeight={300} fontSize={cur ? 84 : 60}>{k}</text>
        <text y={cur ? 190 : 150} textAnchor="middle" fill={cur ? "#fff" : W(0.62)} fontFamily={display} fontSize={cur ? 40 : 32}>{L}</text>
        {done && <g transform="translate(70,-70)"><circle r={24} fill={POS} /><path d="M-10,1 L-3,8 L11,-8" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};
