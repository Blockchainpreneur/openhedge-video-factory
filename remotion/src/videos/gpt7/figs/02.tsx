// GPT v7 · 02_language figures: the VC joke ($20,000,000 term sheet next to an empty "product" box), the LinkedIn joke (≈7 years → "15 yrs" stamp), the roadmap hit.
import React from "react";
import { Svg, L, Hero, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { GOLD } from "../../gpt2/hooks";
import { BACK } from "../../carry2/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";

// ── vc / noprod · a term sheet (lines, hockey stick, signature) → "$20,000,000" stamps on "twenty"; on "no product" an empty dashed box (∅) beside it.
export const VCSheet: React.FC<{ t: number; bMoney: number; bNo: number }> = ({ t, bMoney, bNo }) => {
  const dx = 200, dy = 200, dw = 380, dh = 580; const doc = rp(t, 0, 0.45, BACK); const hs = rp(t, 0.35, 1.0, EIO); const sig = rp(t, 1.3, 0.9, EIO); const m = rp(t, bMoney, 0.4, BACK); const no = rp(t, bNo, 0.45, BACK);
  const hock = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [dx + 50 + u * (dw - 100), dy + 330 - (0.08 * u + Math.pow(u, 5) * 0.92) * 210] as const; }).filter((_, i) => i / 40 <= hs);
  const sg = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [dx + 60 + u * 240, dy + dh - 70 - Math.sin(u * 17) * 16 * (1 - u * 0.4) - u * 10] as const; }).filter((_, i) => i / 59 <= sig);
  const bx = 1430, by = 300, bw = 320, bh = 320;
  return <Svg>
    <g opacity={doc} transform={`translate(${dx + dw / 2},${dy + dh / 2}) scale(${lerp(0.8, 1, doc)}) rotate(${-3 + 3 * doc}) translate(${-dx - dw / 2},${-dy - dh / 2})`}>
      <path d={`M${dx},${dy} h${dw - 70} l70,70 v${dh - 70} h${-dw} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${dx + dw - 70},${dy} v70 h70`} fill="none" stroke="#fff" strokeWidth={2} />
      {[0, 1, 2].map((k) => <rect key={k} x={dx + 50} y={dy + 50 + k * 26} width={[200, 150, 230][k]} height={9} rx={4.5} fill={W55} />)}
      <line x1={dx + 50} x2={dx + dw - 50} y1={dy + 330} y2={dy + 330} stroke={W30} /><line x1={dx + 50} x2={dx + 50} y1={dy + 330} y2={dy + 110} stroke={W30} />
      {hock.length > 1 && <path d={hock.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />}
      {[0, 1, 2, 3].map((k) => <rect key={k} x={dx + 50} y={dy + 370 + k * 26} width={[260, 220, 250, 180][k]} height={8} rx={4} fill={W15} />)}
      <line x1={dx + 50} x2={dx + dw - 50} y1={dy + dh - 50} y2={dy + dh - 50} stroke={W55} />
      {sg.length > 1 && <path d={sg.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" />}
    </g>
    <g opacity={m} transform={`translate(660,500) scale(${lerp(1.5, 1, m)})`}>
      <text x={0} y={0} fill={GOLD} fontFamily={display} fontWeight={300} fontSize={120} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>$20,000,000</text>
    </g>
    <Rings x={1000} y={460} t={t} at={bMoney} c={GOLD} R={420} n={3} />
    <Rays x={1000} y={460} t={t} at={bMoney} c={GOLD} n={20} r0={380} r1={160} />
    <g opacity={no}>
      <path d={`M${660 + 700},${560} C${1400},${600} ${1400},${640} ${bx - 10},${by + bh / 2 + 60}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeDasharray="5 8" />
      <rect x={bx} y={by + 90} width={bw} height={bh} rx={22} fill="none" stroke="#fff" strokeWidth={3.5} strokeDasharray="14 12" strokeDashoffset={-t * 30} />
      <g transform={`translate(${bx + bw / 2},${by + 90 + bh / 2}) scale(${lerp(0.6, 1, no) * (1 + 0.04 * Math.sin(t * 5))})`}>
        <circle r={70} fill="none" stroke={NEG} strokeWidth={6} /><line x1={-80} y1={80} x2={80} y2={-80} stroke={NEG} strokeWidth={6} strokeLinecap="round" />
      </g>
      <Tag x={bx + bw / 2} y={by + 90 + bh + 56} s="product" size={30} />
    </g>
  </Svg>;
};

// ── linkedin · the ≈7-year week grid (1 cell = 1 week) inflates to 15 rows; "15 yrs" stamp lands on "years". No logo (none available): a white pill.
export const LinkedIn15: React.FC<{ t: number; bFif: number; bStamp: number }> = ({ t, bFif, bStamp }) => {
  const cs = 26, gx = (1920 - 52 * cs) / 2, gy = 300; const inf = rp(t, bFif, 0.6, EIO); const rows = 7 + Math.floor(8 * inf + 1e-6); const st = rp(t, bStamp, 0.35, BACK); const pill = rp(t, 0.1, 0.4);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < 15; r++) for (let c = 0; c < 52; c++) { const real = r < 7; if (!real && r >= rows) continue; const e = real ? 1 : c01((inf * 8 - (r - 7)) * 1.5);
    cells.push(<rect key={`${r}-${c}`} x={gx + c * cs} y={gy + r * cs} width={cs - 5} height={cs - 5} rx={4} fill={real ? C.peach : "none"} stroke={real ? "none" : NEG} strokeOpacity={0.7} strokeDasharray={real ? undefined : "3 3"} opacity={real ? 0.85 : e} />); }
  const sx = 1220, sy = 560;
  return <Svg>
    <Tag x={gx + 90} y={200} s="LinkedIn" size={30} o={pill} />
    <g opacity={1 - 0.0 * inf}><Hero x={gx + 220} y={226} s="≈ 7 years" size={70} c={C.peach} />
      {inf > 0 && <line x1={gx + 210} x2={lerp(gx + 210, gx + 540, inf)} y1={206} y2={206} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}</g>
    {cells}
    <L x={gx - 16} y={gy + 7 * cs - 6} s="7" a="end" size={28} c="#fff" />
    <L x={gx - 16} y={gy + 15 * cs - 6} s="15" a="end" size={28} c={NEG} o={inf} />
    <g opacity={st} transform={`translate(${sx},${sy}) rotate(-12) scale(${lerp(2.2, 1, st)})`}>
      <rect x={-230} y={-90} width={460} height={170} rx={24} fill="rgba(4,9,13,0.55)" stroke={NEG} strokeWidth={8} />
      <rect x={-214} y={-74} width={428} height={138} rx={16} fill="none" stroke={NEG} strokeWidth={2.5} />
      <text x={0} y={36} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={500} fontSize={104} letterSpacing="-0.03em">15 yrs</text>
    </g>
    <Rings x={sx} y={sy} t={t} at={bStamp} c={NEG} R={300} n={2} />
  </Svg>;
};

// ── road · overlay hit for the roadmap intro: rings burst + a big "5" that lands on "five" and fades as Q1 appears.
export const RoadHit: React.FC<{ t: number; bFive: number; bOut: number }> = ({ t, bFive, bOut }) => {
  const f = rp(t, bFive, 0.35, BACK) * (1 - rp(t, bOut, 0.4));
  return <Svg>
    <Rings x={960} y={480} t={t} at={0} c={C.peach} R={620} n={4} />
    <Rays x={960} y={480} t={t} at={0} c={C.peach} n={22} r0={120} r1={300} />
    <g opacity={f} transform={`translate(960,250) scale(${lerp(1.6, 1, c01(f * 1.2))})`}><text textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={170} letterSpacing="-0.04em">5</text></g>
  </Svg>;
};
void POS; void W15;
