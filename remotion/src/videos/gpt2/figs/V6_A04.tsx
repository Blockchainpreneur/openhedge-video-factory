// V6 · 04_rules — re-timed copies of v5 A03 figures that did not fit the shorter v6 slots.
import React from "react";
import { Svg, L, rp, lerp, c01, Tag, EIO, NEG, C, W30, W55 } from "./A01";
const LILAC = "#C9B8F0", TEAL = "#7FD1D9";

// before (2.3 s) — hash commitment of the protocol, sealed before any training (compressed Merkle)
export const MerkleFast: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const leaves: [string, string][] = [["2020 – 24", TEAL], ["2025", LILAC], ["2026", C.peach], ["closed min", "#fff"]];
  const ly = 700, my = 500, ry = 300; const LX = (i: number) => 420 + i * 360; const MX = (j: number) => (LX(2 * j) + LX(2 * j + 1)) / 2; const RX = 960;
  const e1 = rp(t, 0.25, 0.45, EIO), e2 = rp(t, 0.65, 0.45, EIO); const seal = rp(t, b, 0.5);
  const edge = (x0: number, y0: number, x1: number, y1: number, e: number, k: string) => <g key={k}><line x1={x0} y1={y0} x2={lerp(x0, x1, e)} y2={lerp(y0, y1, e)} stroke={W55} strokeWidth={2.5} />{e > 0 && e < 1 && <circle cx={lerp(x0, x1, e)} cy={lerp(y0, y1, e)} r={7} fill="#fff" />}</g>;
  const ty = 860; const TX = (x: number) => 360 + x * 1200;
  return <Svg>
    {leaves.map(([s, col], i) => { const e = rp(t, 0.02 + i * 0.07, 0.3); return <g key={s} opacity={e}><rect x={LX(i) - 90} y={ly - 36} width={180} height={72} rx={36} fill="none" stroke={col} strokeWidth={3} /><L x={LX(i)} y={ly + 10} s={s} size={30} c={col} /></g>; })}
    {[0, 1, 2, 3].map((i) => edge(LX(i), ly - 36, MX(i >> 1), my + 30, e1, `a${i}`))}
    {[0, 1].map((j) => <g key={j} opacity={c01(e1 * 3 - 2)}><circle cx={MX(j)} cy={my} r={30} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.5} /><L x={MX(j)} y={my + 10} s={`h${j + 1}`} size={28} c="#fff" /></g>)}
    {[0, 1].map((j) => edge(MX(j), my - 30, RX, ry + 44, e2, `b${j}`))}
    <g opacity={c01(e2 * 3 - 2)}>
      <circle cx={RX} cy={ry} r={44 + 10 * seal} fill={seal > 0.5 ? C.peach : "rgba(4,9,13,0.6)"} stroke="#fff" strokeWidth={3} />
      <L x={RX} y={ry + 11} s="H" size={36} c={seal > 0.5 ? "#0A0A0A" : "#fff"} w={500} />
      <L x={RX + 80} y={ry + 12} s="H(rules)" a="start" size={36} c="#fff" />
      {seal > 0 && <circle cx={RX} cy={ry} r={54 + 60 * seal} fill="none" stroke={C.peach} strokeWidth={2} opacity={1 - seal} />}
    </g>
    <L x={RX} y={170} s="h = H( h₁ ‖ h₂ )" size={40} c="#fff" o={rp(t, 0.9)} />
    <g opacity={rp(t, b - 0.3)}>
      <line x1={TX(0)} x2={TX(1)} y1={ty} y2={ty} stroke={W55} strokeWidth={2} /><path d={`M${TX(1) - 14},${ty - 9} L${TX(1)},${ty} L${TX(1) - 14},${ty + 9}`} fill="none" stroke={W55} strokeWidth={2} />
      <circle cx={TX(0.12)} cy={ty} r={11} fill={C.peach} /><L x={TX(0.12)} y={ty - 24} s="commit" size={28} c={C.peach} />
      <circle cx={TX(0.55)} cy={ty} r={9} fill="#fff" opacity={0.6} /><L x={TX(0.55)} y={ty - 24} s="train" size={28} />
      <L x={TX(1) + 20} y={ty + 10} s="t" a="start" size={32} c="#fff" />
    </g>
  </Svg>;
};

// why (2.45 s) — the two training windows; the internet LLM's corpus overlaps the test years (compressed Windows)
export const WindowsFast: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 200, X1 = 1720; const y0 = 2014, y1 = 2027; const X = (y: number) => X0 + ((y - y0) / (y1 - y0)) * (X1 - X0); const g = rp(t, 0.05, 0.7, EIO); const g2 = rp(t, 0.45, 0.9, EIO); const ov = rp(t, 1.35, 0.45);
  return <Svg>
    <rect x={X(2025)} y={200} width={X(2026.83) - X(2025)} height={600} fill={NEG} opacity={0.1 + 0.12 * ov} />
    <line x1={X(2025)} x2={X(2025)} y1={200} y2={800} stroke={NEG} strokeOpacity={0.6} strokeDasharray="6 8" />
    <L x={(X(2025) + X(2026.83)) / 2} y={180} s="test years" size={30} c={NEG} />
    <line x1={X0} x2={X1} y1={800} y2={800} stroke={W55} strokeWidth={2} />
    {[2014, 2016, 2018, 2020, 2022, 2024, 2026].map((y) => <g key={y}><line x1={X(y)} x2={X(y)} y1={800} y2={812} stroke={W55} /><L x={X(y)} y={850} s={`${y}`} size={26} /></g>)}
    <rect x={X(2020)} y={360} width={(X(2025) - X(2020)) * g} height={64} rx={14} fill={TEAL} opacity={0.85} />
    <L x={X(2020) - 20} y={402} s="my model" a="end" size={32} c="#fff" />
    <rect x={X(2014)} y={560} width={(X(2026.6) - X(2014)) * g2} height={64} rx={14} fill="#fff" opacity={0.75} />
    <L x={X(2014) + 20} y={540} s="internet LLM" a="start" size={32} c="#fff" o={rp(t, 0.45)} />
    <g opacity={ov}><rect x={X(2025)} y={556} width={X(2026.6) - X(2025)} height={72} rx={14} fill="none" stroke={NEG} strokeWidth={4} /><Tag x={(X(2025) + X(2026.6)) / 2} y={680} s="overlap" bg={NEG} size={32} /></g>
    <g opacity={g}><L x={(X(2020) + X(2025)) / 2} y={460} s="2020 – 2024" size={28} c={TEAL} /></g>
    <line x1={X0} x2={X1} y1={800} y2={800} stroke={W30} />
  </Svg>;
};
