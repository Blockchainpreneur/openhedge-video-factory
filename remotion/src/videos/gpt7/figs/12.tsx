// GPT v7 · 12_close figures (agent gpt7d): the open question, the half-blind GPT, the giant asking "↑↓?" and getting more expensive.
import React from "react";
import { Svg, Hero, W30, rp, lerp, c01, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { smoothPath } from "../../../scenes/common";
import { rng, TEAL } from "../../gpt2/hooks";
import { Coin, BACK } from "../../carry2/figs/01";
import { GiantCube, Rings } from "./01";
import { Pill } from "./10";
import { QMark } from "../story";
import { TICKS } from "../data";

// ── part2 · the question I still can't answer: the giant cube under a pulsing "?".  b = [question]
export const GiantQ: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <>
  <Svg>
    <line x1={420} x2={1500} y1={880} y2={880} stroke={W30} strokeWidth={2} />
    <g opacity={rp(t, 0, 0.5)}><GiantCube fs={false} t={t} x={960} y={880} anchor="bottom" size={40} scale={190} glow={0.3} /></g>
  </Svg>
  <QMark t={t} at={b[0]} x={960} y={250} size={230} />
</>;

// ── blind · half blind: an eye whose lower half is shut; four inputs: prices (lit) and volume, positioning, crowd (struck out).  b = [half, prices, volume, positioning, crowd]
const PRICE = (() => { let c = 0; return TICKS.slice(0, 90).map((k) => (c += k)); })();
export const HalfBlind: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const ex = 1300, ey = 470, ew = 330, eh = 190; const shut = rp(t, b[0], 0.6, EIO); const pr = rp(t, b[1], 0.5, EIO);
  const eye = `M${ex - ew},${ey} Q${ex},${ey - 2 * eh} ${ex + ew},${ey} Q${ex},${ey + 2 * eh} ${ex - ew},${ey} Z`;
  const ins = [{ s: "prices", y: 250, at: b[1], ok: true }, { s: "volume", y: 430, at: b[2], ok: false }, { s: "positioning", y: 610, at: b[3], ok: false }, { s: "crowd", y: 790, at: b[4], ok: false }];
  const mn = Math.min(...PRICE), mx = Math.max(...PRICE);
  return <Svg>
    <defs><clipPath id="g7d-eye"><path d={eye} /></clipPath></defs>
    <path d={eye} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={4} opacity={rp(t, 0, 0.4)} />
    <g clipPath="url(#g7d-eye)">
      <circle cx={ex} cy={ey} r={120} fill={TEAL} fillOpacity={0.25} stroke={TEAL} strokeWidth={4} />
      {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return <line key={k} x1={ex + Math.cos(a) * 60} y1={ey + Math.sin(a) * 60} x2={ex + Math.cos(a) * 116} y2={ey + Math.sin(a) * 116} stroke={TEAL} strokeOpacity={0.6} strokeWidth={2} />; })}
      <circle cx={ex} cy={ey} r={52} fill="#04090D" />
      <rect x={ex - ew - 4} y={lerp(ey + 2 * eh, ey, shut)} width={2 * ew + 8} height={2 * eh + 4} fill="#0B141A" />
      <line x1={ex - ew} x2={ex + ew} y1={lerp(ey + 2 * eh, ey, shut)} y2={lerp(ey + 2 * eh, ey, shut)} stroke="#fff" strokeWidth={4} />
    </g>
    <Hero x={ex} y={ey + 2 * eh + 40} s="½" size={90} a="middle" c={C.peach} o={shut} />
    {ins.map((p, i) => { const e = rp(t, p.at - 0.15, 0.4); const x0 = 300, x1 = ex - ew - 20;
      return <g key={p.s} opacity={e}>
        <path d={`M${x0 + 200},${p.y} C${x0 + 500},${p.y} ${x1 - 200},${ey} ${x1},${ey}`} fill="none" stroke={p.ok ? "#fff" : NEG} strokeWidth={p.ok ? 5 : 3} strokeDasharray={p.ok ? undefined : "8 10"} opacity={p.ok ? 0.9 : 0.6} />
        {p.ok && i === 0 && <path d={smoothPath(PRICE.slice(0, Math.max(2, Math.round(90 * pr))).map((v, k) => [x0 - 180 + k * 4.2, p.y - 40 - ((v - mn) / (mx - mn)) * 120 + 60] as const))} fill="none" stroke={POS} strokeWidth={3} />}
        <Pill x={x0 + 90} y={p.y} s={p.s} bg={p.ok ? "#fff" : NEG} size={32} />
        {!p.ok && <path d={`M${x0 - 10},${p.y + 4} L${x0 + 190},${p.y - 4}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={rp(t, p.at + 0.1, 0.25)} />}
      </g>; })}
  </Svg>;
};

// ── verdict / exp · the giant asks "↑↓?"; then coins rain onto it — or does it just get more expensive?  b = [which, expensive]
export const GiantAsks: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, base = 860; const q = rp(t, b[0], 0.4, BACK); const ex = rp(t, b[1], 0.4); const flip = Math.sin(t * 5) * 18 * q;
  return <Svg>
    <line x1={400} x2={1520} y1={base} y2={base} stroke={W30} strokeWidth={2} />
    <GiantCube fs={false} t={t} x={cx} y={base} anchor="bottom" size={40} scale={190} glow={0.3} />
    <g opacity={rp(t, 0.1)}><Pill x={cx} y={base + 50} s="10× data" bg={TEAL} size={30} /></g>
    <g opacity={q} transform={`translate(${cx},${lerp(230, 190, q)})`}>
      <g transform={`translate(-150,0) rotate(${flip})`}><path d="M0,60 V-60 M-26,-34 L0,-62 L26,-34" fill="none" stroke={POS} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform={`translate(-40,0) rotate(${-flip})`}><path d="M0,-60 V60 M-26,34 L0,62 L26,34" fill="none" stroke={NEG} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
      <text x={60} y={50} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={170}>?</text>
    </g>
    {Array.from({ length: 22 }, (_, k) => { const r = rng(900 + k * 7919); r(); const tt = t - b[1] - k * 0.07; if (tt < 0) return null; const x = cx - 420 + r() * 840; const y = Math.min(base - 30 - r() * 60, -60 + tt * tt * 1600);
      return <Coin key={k} x={x} y={y} r={30} t={t} s="$" size={30} col={NEG} o={c01(2.5 - tt)} />; })}
    <g opacity={ex}><Pill x={1560} y={420} s="more expensive?" bg={NEG} size={36} /></g>
    <Rings x={cx} y={230} t={t} at={b[0]} c={C.peach} R={340} n={2} />
  </Svg>;
};
