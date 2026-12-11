// BOTS 3 — thumbnail options. Numbers are the original experiment's (2026, nine unseen months) from numbers_v3.md; no v2/estimate results.
import React from "react";
import { display } from "../../style/tokens";
import { Base, Word, Tag, Beam, SP, rng, W, H } from "./Bot2S";

const Mint = "#4CFFB0";
const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; children: React.ReactNode; w?: number }> = ({ x, y, s, c = "#fff", a = "middle", children, w = 900 }) =>
  <text x={x} y={y} textAnchor={a} fontFamily={display} fontWeight={w} fontSize={s} fill={c} stroke="#02040A" strokeWidth={s * 0.09} style={{ paintOrder: "stroke" }}>{children}</text>;

const hexDots = (cx: number, cy: number, n: number, step: number) => { const pts: [number, number][] = []; const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) { const r = step * Math.sqrt(i + 0.5), a = i * ga; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return pts; };

// 1 — one dim bot vs a glowing hundred.
const T1 = () => { const pts = hexDots(1340, 400, 100, 31);
  return <Base hx={1300} hy={400}>
    <circle cx={1340} cy={400} r={360} fill="url(#core)" opacity={0.55} />
    {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={i % 7 === 0 ? "#fff" : Mint} filter="url(#s1)" />)}
    <circle cx={330} cy={420} r={46} fill="#0B1420" stroke="#8A97A8" strokeWidth={7} />
    <path d="M285,365 L300,342 L318,362 L330,338 L342,362 L360,342 L375,365 Z" fill="none" stroke="#C9D3E0" strokeWidth={7} strokeLinejoin="round" />
    <Txt x={330} y={600} s={170} c="#C9D3E0">1</Txt>
    <path d="M470,420 L700,420 M650,370 L710,420 L650,470" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" filter="url(#s1)" />
        <Tag x={900} y={770} s="100 BOTS · $13,302 vs $1,573" w={1100} size={56} />
    <Word y={990} />
  </Base>; };

// 2 — galaxy of 37 million with the best hundred lit.
const T2 = () => { const cx = 960, cy = 660; const r = rng(4412);
  return <Base hx={960} hy={660}>
    <ellipse cx={cx} cy={cy} rx={800} ry={420} fill="url(#core)" opacity={0.28} />
    {Array.from({ length: 3200 }, (_, i) => { const arm = i % 6; const u = Math.pow(r(), 0.8); const a = (arm / 6) * Math.PI * 2 + u * 5.2 + (r() - 0.5) * 0.42; const rr = 120 + u * 900;
      return <circle key={i} cx={+(cx + Math.cos(a) * rr).toFixed(1)} cy={+(cy + Math.sin(a) * rr * 0.46).toFixed(1)} r={1.6 + (1 - u) * 3.6 * r() + r() * 1.2} fill={SP[arm]} opacity={0.4 + 0.5 * (1 - u)} />; })}
    <circle cx={cx} cy={cy} r={170} fill="#03060C" opacity={0.7} />
    {hexDots(cx, cy, 100, 14).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" filter="url(#s1)" />)}
    <circle cx={cx} cy={cy} r={160} fill="none" stroke={Mint} strokeWidth={6} filter="url(#s1)" />
    <Word y={250} />
    <Tag x={330} y={960} s="37,000,000 BOTS" w={560} size={60} />
    <Tag x={1470} y={800} s="THE BEST 100" w={500} size={60} bg={Mint} />
  </Base>; };

// 3 — the three real 2026 bars (heights proportional to the sourced dollars).
const T3 = () => { const base = 850, k = 400 / 13302;
  const bars = [{ x: 560, v: 5726, t: 93, l: "AVERAGE" }, { x: 960, v: 9435, t: 1853, l: "TOP 1,000" }, { x: 1360, v: 13302, t: 1573, l: "TOP 100" }];
  return <Base hx={960} hy={620}>
    <line x1={380} y1={base} x2={1540} y2={base} stroke="#fff" strokeWidth={4} opacity={0.5} />
    {bars.map((b, i) => <g key={i}>
      <rect x={b.x - 85} y={base - b.v * k} width={170} height={b.v * k} rx={10} fill={Mint} opacity={0.35 + 0.2 * i} filter="url(#s2)" />
      <rect x={b.x - 85} y={base - b.v * k} width={170} height={b.v * k} rx={10} fill={Mint} stroke="#E9FFF2" strokeWidth={6} />
      <rect x={b.x + 98} y={base - b.t * k} width={46} height={Math.max(4, b.t * k)} rx={6} fill="#8A97A8" />
      <Txt x={b.x} y={base - b.v * k - 28} s={i === 2 ? 92 : 66} c={i === 2 ? "#F2FF9A" : "#fff"}>{"$" + b.v.toLocaleString("en-US")}</Txt>
      <Txt x={b.x} y={base + 62} s={46} c="#C9D3E0" w={800}>{b.l}</Txt></g>)}
    <Txt x={1690} y={base - 40} s={40} c="#8A97A8" w={800}>TWINS</Txt>
    <Tag x={960} y={960} s="9 UNSEEN MONTHS · 2026" w={760} size={54} />
    <Word y={250} />
  </Base>; };

// 4 — the crowd: 100 linked bots and one lonely crowned bot.
const T4 = () => { const pts = hexDots(1180, 640, 100, 32);
  const links: React.ReactNode[] = [];
  pts.forEach(([x, y], i) => pts.map(([a, b], j) => [Math.hypot(a - x, b - y), j]).filter(([, j]) => j !== i).sort((p, q) => p[0] - q[0]).slice(0, 3).forEach(([d, j]) => { if (d < 78 && j > i) links.push(<line key={`${i}-${j}`} x1={x} y1={y} x2={pts[j][0]} y2={pts[j][1]} stroke="#7CF3FF" strokeWidth={2.5} opacity={0.7} />); }));
  return <Base hx={1200} hy={640}>
    <circle cx={1180} cy={640} r={400} fill="url(#core)" opacity={0.5} />
    {links}
    {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 6 === 0 ? 12 : 8} fill={i % 6 === 0 ? SP[i % 6] : "#E9FFF8"} filter="url(#s1)" />)}
    <circle cx={330} cy={650} r={52} fill="#0B1420" stroke="#C9D3E0" strokeWidth={8} />
    <path d="M280,590 L296,566 L316,588 L330,562 L344,588 L364,566 L380,590 Z" fill="none" stroke="#FFD84D" strokeWidth={8} strokeLinejoin="round" filter="url(#s1)" />
    <Txt x={330} y={800} s={120} c="#C9D3E0">1</Txt>
    <Tag x={1180} y={960} s="THE CROWD · 100 BOTS" w={720} size={56} bg={Mint} />
    <Word y={250} />
  </Base>; };

// 5 — 8 of 9 months ahead of the twin.
const T5 = () => { const gx = 1180, gy = 300, s = 150;
  return <Base hx={1300} hy={500}>
    <Txt x={420} y={560} s={400} c={Mint} a="middle">8</Txt>
    <Txt x={420} y={700} s={150} c="#fff">OF 9</Txt>
    {Array.from({ length: 9 }, (_, i) => { const x = gx + (i % 3) * (s + 24), y = gy + Math.floor(i / 3) * (s + 24); const off = i === 5;
      return off ? <rect key={i} x={x} y={y} width={s} height={s} rx={22} fill="none" stroke="#8A97A8" strokeWidth={6} strokeDasharray="14 12" />
        : <g key={i}><rect x={x} y={y} width={s} height={s} rx={22} fill={Mint} opacity={0.4} filter="url(#s2)" /><rect x={x} y={y} width={s} height={s} rx={22} fill={Mint} stroke="#E9FFF2" strokeWidth={6} /><path d={`M${x + 42},${y + 78} L${x + 68},${y + 106} L${x + 112},${y + 48}`} fill="none" stroke="#03060C" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
    <Tag x={420} y={755} s="MONTHS AHEAD OF THE TWIN" w={820} size={46} />
    <Word y={990} />
  </Base>; };

// 6 — big evolved orb vs a tiny twin: $5,726 vs $93.
const T6 = () => { const bx = 1240, by = 470;
  return <Base hx={1240} hy={470}>
    <circle cx={bx} cy={by} r={420} fill="url(#core)" opacity={0.6} />
    {[320, 280, 240, 200, 160].map((rr, k) => <circle key={rr} cx={bx} cy={by} r={rr} fill={k === 4 ? "#06131D" : "none"} stroke={SP[k]} strokeWidth={9} strokeDasharray={k % 2 ? "26 14" : undefined} filter="url(#s1)" />)}
    <Txt x={bx} y={by + 28} s={110} c="#fff">$5,726</Txt>
    <circle cx={330} cy={560} r={34} fill="#0B1420" stroke="#8A97A8" strokeWidth={7} />
    <Txt x={330} y={680} s={80} c="#AEB9C8">$93</Txt>
    <Txt x={330} y={400} s={54} c="#AEB9C8" w={800}>RANDOM TWIN</Txt>
    <Tag x={420} y={765} s="9 UNSEEN MONTHS" w={560} size={50} />
    <Word y={990} />
  </Base>; };

export const BOT3S: Record<string, React.FC> = { b3s_t1: T1, b3s_t2: T2, b3s_t3: T3, b3s_t4: T4, b3s_t5: T5, b3s_t6: T6 };
