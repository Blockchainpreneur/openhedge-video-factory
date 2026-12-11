// Patrick Nill thumbnail options (item kJyooWDFXyk v2). Facts only from its package.md: 12 top-five finishes (never "12 wins"),
// 305.1% = 2026 interim board, one hour a morning, the P and B letters, "casino" (his parents).
import React from "react";
import { AbsoluteFill } from "remotion";
import { display } from "../../style/tokens";
import { Grads, HL, MPill, WPill, Ring, Face } from "./DennisS";

const MINT = "#A6EBC5", GOLD = "#FFCD50";
const FACE = "tn2b/pn_face.jpg", HERO = "tn2b/pn_hero.jpg";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode }> = ({ x, y, s, fill = "#fff", children }) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={s} fill={fill} letterSpacing="-0.03em">{children}</text>;
const Disc: React.FC<{ cx: number; cy: number; r: number; mode?: "duo" | "mono" }> = ({ cx, cy, r, mode = "mono" }) =>
  <Face src={FACE} x={cx - r} y={cy - r} w={r * 2} h={r * 2} mode={mode} pos="50% 50%" m={`radial-gradient(circle ${r - 4}px at 50% 50%, #000 86%, transparent 100%)`} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg width={1920} height={1080}><Grads />{children}</svg></AbsoluteFill>;
const Cup: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={GOLD}>
  <path d="M-30,-40 H30 V-10 C30,14 16,24 6,27 V40 H22 V52 H-22 V40 H-6 V27 C-16,24 -30,14 -30,-10 Z" />
  <path d="M-30,-30 C-52,-30 -52,2 -24,6 M30,-30 C52,-30 52,2 24,6" fill="none" stroke={GOLD} strokeWidth={7} /></g>;

// 1 — two letters
const N1 = () => <><Disc cx={1420} cy={420} r={290} /><Svg>
  <Ring cx={1420} cy={420} R={300} mint={[0, 0.3]} />
  <rect x={1080} y={760} width={290} height={250} rx={30} fill="rgba(4,9,13,0.75)" stroke={GOLD} strokeWidth={6} /><T x={1225} y={955} s={210} fill={GOLD}>P</T>
  <rect x={1470} y={760} width={290} height={250} rx={30} fill="rgba(4,9,13,0.75)" stroke={GOLD} strokeWidth={6} /><T x={1615} y={955} s={210} fill={GOLD}>B</T>
  <HL x={56} y={420} s={220} fill="#fff">JUST TWO</HL>
  <HL x={50} y={680} s={250} fill="url(#mint)">LETTERS.</HL>
  <WPill x={430} y={850} s="TOP 5 · 12 TIMES" size={48} />
</Svg></>;
// 2 — +300%
const N2 = () => <><Face src={HERO} x={920} y={-10} w={1060} h={1100} mode="mono" pos="45% 20%" m="radial-gradient(ellipse 48% 54% at 50% 42%, #000 62%, transparent 100%)" /><Svg>
  <HL x={56} y={300} s={140} fill="#fff">ONE HOUR</HL>
  <HL x={56} y={460} s={140} fill="#fff">A DAY</HL>
  <HL x={36} y={800} s={340} fill="url(#mint)">+305%</HL>
  <WPill x={460} y={950} s="2026 WORLD CUP · INTERIM" size={42} />
</Svg></>;
// 3 — "casino"
const N3 = () => <><Disc cx={1440} cy={460} r={300} /><Svg>
  <Ring cx={1440} cy={460} R={310} />
  {Array.from({ length: 36 }, (_, i) => { const a0 = (i / 36) * 2 * Math.PI, a1 = ((i + 0.8) / 36) * 2 * Math.PI, R = 365; return <path key={i} d={`M${1440 + Math.cos(a0) * R},${460 + Math.sin(a0) * R} A${R},${R} 0 0 1 ${1440 + Math.cos(a1) * R},${460 + Math.sin(a1) * R}`} fill="none" stroke={i % 2 ? "#FF6B6B" : "#fff"} strokeOpacity={0.75} strokeWidth={34} />; })}
  <MPill x={1440} y={975} s="THEN: TOP 5, 12 TIMES" size={48} />
  <HL x={56} y={330} s={130} fill="#fff">THEY SAID IT'S</HL>
  <HL x={50} y={580} s={196} fill="url(#mint)">A CASINO.</HL>
</Svg></>;
// 4 — 12 times, trophies
const N4 = () => <><Disc cx={1440} cy={330} r={250} /><Svg>
  <Ring cx={1440} cy={330} R={258} />
  {[3, 4, 5].map((n, row) => Array.from({ length: n }, (_, i) => <Cup key={`${row}-${i}`} x={1440 + (i - (n - 1) / 2) * 150} y={710 + row * 135} s={1.15} />))}
  <HL x={50} y={500} s={430} fill="url(#mint)">12×</HL>
  <HL x={56} y={720} s={190} fill="#fff">TOP FIVE.</HL>
  <WPill x={480} y={880} s="WORLD CUP TRADING" size={48} />
</Svg></>;
// 5 — bookbinder to champion board
const N5 = () => <><Disc cx={420} cy={720} r={260} /><Svg>
  <Ring cx={420} cy={720} R={268} mint={[0, 0.5]} />
  {["305.1%", "156.5%", "108.8%", "92.6%", "74.7%"].map((v, i) => <g key={v}>
    <rect x={1000} y={450 + i * 112} width={850} height={94} rx={22} fill={i ? "rgba(4,9,13,0.55)" : "rgba(255,205,80,0.22)"} stroke={i ? "rgba(255,255,255,0.25)" : GOLD} strokeWidth={i ? 2 : 6} />
    <T x={1070} y={518 + i * 112} s={58} fill={i ? "#fff" : GOLD}>{i + 1}</T>
    <T x={1680} y={518 + i * 112} s={64} fill={i ? "#fff" : GOLD}>{v}</T>
    <rect x={1150} y={485 + i * 112} width={[340, 230, 190, 170, 150][i]} height={24} rx={12} fill={i ? "rgba(255,255,255,0.28)" : GOLD} /></g>)}
  <HL x={56} y={200} s={150} fill="#fff">A BOOKBINDER</HL>
  <HL x={50} y={370} s={170} fill="url(#mint)">LEADS THEM ALL.</HL>
  <MPill x={1425} y={1045} s="2026 · INTERIM" size={34} />
</Svg></>;
// 6 — the box
const N6 = () => { const top = 380, bot = 700; return <><Disc cx={330} cy={820} r={200} /><Svg>
  <rect x={950} y={top} width={720} height={bot - top} rx={14} fill="rgba(255,205,80,0.1)" stroke={GOLD} strokeWidth={6} strokeDasharray="22 16" />
  <path d={`M900,900 L1000,${top} L1100,${bot} L1220,${top} L1340,${bot} L1460,${top} L1560,${bot} L1620,810 L1690,640 L1840,190`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
  <path d="M1760,225 L1845,180 L1862,275" fill="none" stroke={MINT} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" filter="url(#soft)" />
  {[1000, 1220, 1460].map((x, i) => <g key={x}><circle cx={x} cy={top} r={40} fill={MINT} /><T x={x} y={top + 17} s={50} fill="#062014">{i + 1}</T></g>)}
  <MPill x={1310} y={990} s="HIS FAVORITE TRADE" size={48} />
  <HL x={56} y={270} s={170} fill="#fff">WAIT FOR</HL>
  <HL x={50} y={475} s={170} fill="url(#mint)">THE FAKE.</HL>
</Svg></>; };

export const NILLS: Record<string, React.FC> = { pn_t1: N1, pn_t2: N2, pn_t3: N3, pn_t4: N4, pn_t5: N5, pn_t6: N6 };
