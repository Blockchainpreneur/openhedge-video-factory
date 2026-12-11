// BOTS 2.0 — second round: prism family, SUPERINTELLIGENCE. v2 was NOT run: no result, return or win is shown for it.
import React from "react";
import { display } from "../../style/tokens";

const W = 1920, H = 1080;
const SP = ["#38E8FF", "#4CFFB0", "#C8FF4D", "#FFD84D", "#FF9F45", "#B98CFF"];
const SENSES = ["CARRY", "POSITIONING", "VOLATILITY", "FED CALENDAR", "ORDER FLOW", "CRYPTO"];
const rng = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const f1 = (n: number) => n.toFixed(1);

const Defs = () => <defs>
  <filter id="s1" filterUnits="userSpaceOnUse" x="-300" y="-300" width="2520" height="1680"><feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  <filter id="s2" filterUnits="userSpaceOnUse" x="-300" y="-300" width="2520" height="1680"><feGaussianBlur stdDeviation="34" /></filter>
  <linearGradient id="word" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="1880" y2="0"><stop offset="0" stopColor="#7CF3FF" /><stop offset="0.35" stopColor="#8CFFC4" /><stop offset="0.65" stopColor="#F2FF9A" /><stop offset="1" stopColor="#FFC56B" /></linearGradient>
  <radialGradient id="core"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.18" stopColor="#D9FFF0" stopOpacity={0.95} /><stop offset="0.45" stopColor="#35E6A0" stopOpacity={0.45} /><stop offset="1" stopColor="#35E6A0" stopOpacity={0} /></radialGradient>
  <radialGradient id="halo"><stop offset="0" stopColor="#1B7C8C" stopOpacity={0.75} /><stop offset="1" stopColor="#1B7C8C" stopOpacity={0} /></radialGradient>
</defs>;

const Base: React.FC<{ hx: number; hy: number; children: React.ReactNode }> = ({ hx, hy, children }) => <svg width={W} height={H}><Defs />
  <rect width={W} height={H} fill="#03060C" />
  <ellipse cx={hx} cy={hy} rx={1150} ry={780} fill="url(#halo)" />
  {(() => { const r = rng(91); return Array.from({ length: 260 }, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 2.2} fill="#fff" opacity={0.12 + r() * 0.4} />); })()}
  {children}
</svg>;

const Word: React.FC<{ y: number }> = ({ y }) => <g>
  <text x={960} y={y} textAnchor="middle" textLength={1840} lengthAdjust="spacingAndGlyphs" fontFamily={display} fontWeight={900} fontSize={228} fill="#35E6A0" opacity={0.65} filter="url(#s2)">SUPERINTELLIGENCE</text>
  <text x={960} y={y} textAnchor="middle" textLength={1840} lengthAdjust="spacingAndGlyphs" fontFamily={display} fontWeight={900} fontSize={228} fill="url(#word)" stroke="#02040A" strokeWidth={16} style={{ paintOrder: "stroke" }}>SUPERINTELLIGENCE</text>
</g>;

const Tag: React.FC<{ x: number; y: number; s: string; w: number; size?: number; bg?: string }> = ({ x, y, s, w, size = 54, bg = "#fff" }) => <g>
  <rect x={x - w / 2} y={y - size * 0.85} width={w} height={size * 1.7} rx={size * 0.28} fill={bg} stroke="#02040A" strokeWidth={6} />
  <text x={x} y={y + size * 0.36} textAnchor="middle" {...(s.length * size * 0.64 > w - size * 0.7 ? { textLength: w - size * 0.7, lengthAdjust: "spacingAndGlyphs" as const } : {})} fontFamily={display} fontWeight={800} fontSize={size} fill="#03060C">{s}</text>
</g>;

const Beam: React.FC<{ x0: number; y0: number; x1: number; y1: number; c: string; w?: number }> = ({ x0, y0, x1, y1, c, w = 18 }) => <g strokeLinecap="round">
  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={w * 3.4} opacity={0.28} filter="url(#s2)" />
  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={w} filter="url(#s1)" />
  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={w * 0.24} opacity={0.9} />
</g>;

const Prism: React.FC<{ cx: number; cy: number; s: number }> = ({ cx, cy, s }) => { const tri = (k: number) => `M${cx},${cy - s * 0.62 * k} L${cx - s * 0.56 * k},${cy + s * 0.34 * k} L${cx + s * 0.56 * k},${cy + s * 0.34 * k} Z`;
  return <g strokeLinejoin="round">
    <path d={tri(1.08)} fill="none" stroke="#4CFFB0" strokeWidth={30} opacity={0.5} filter="url(#s2)" />
    <path d={tri(1)} fill="rgba(6,20,30,0.9)" stroke="#fff" strokeWidth={9} filter="url(#s1)" />
    <path d={`M${cx},${cy - s * 0.62} L${cx},${cy} L${cx - s * 0.56},${cy + s * 0.34} M${cx},${cy} L${cx + s * 0.56},${cy + s * 0.34}`} stroke="#9FE9FF" strokeWidth={3} opacity={0.55} fill="none" />
    <circle cx={cx} cy={cy} r={s * 0.3} fill="url(#core)" />
  </g>; };

// 1 — prism explosion: one thin "price" beam in, six huge colour beams out.
const S1 = () => { const px = 620, py = 440; const ys = [70, 195, 320, 445, 570, 695];
  return <Base hx={700} hy={420}>
    <Beam x0={-40} y0={600} x1={px - 120} y1={py + 20} c="#FFFFFF" w={14} />
    {ys.map((y, i) => <Beam key={i} x0={px + 110} y0={py} x1={1400} y1={y} c={SP[i]} w={20} />)}
    <Prism cx={px} cy={py} s={560} />
    {ys.map((y, i) => <Tag key={i} x={1640} y={y} s={SENSES[i]} w={470} size={52} bg={SP[i]} />)}
    <Tag x={190} y={700} s="PRICE" w={270} size={58} />
    <Word y={990} />
  </Base>; };

// 2 — the eye: a giant iris made of the six senses.
const S2 = () => { const cx = 960, cy = 640;
  const eye = (k: number) => `M${cx - 760 * k},${cy} Q${cx},${cy - 560 * k} ${cx + 760 * k},${cy} Q${cx},${cy + 560 * k} ${cx - 760 * k},${cy} Z`;
  return <Base hx={960} hy={640}>
    <path d={eye(1)} fill="none" stroke="#4CFFB0" strokeWidth={40} opacity={0.45} filter="url(#s2)" />
    <clipPath id="lid"><path d={eye(1)} /></clipPath>
    <g clipPath="url(#lid)"><path d={eye(1)} fill="#06131D" />
      {Array.from({ length: 360 }, (_, i) => { const a = (i / 360) * Math.PI * 2; const c = SP[Math.floor(i / 60)]; const r1 = 265 - ((i * 7) % 11) * 8;
        return <line key={i} x1={cx + Math.cos(a) * 100} y1={cy + Math.sin(a) * 100} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={c} strokeWidth={4} opacity={0.95} />; })}
      <circle cx={cx} cy={cy} r={275} fill="none" stroke="#fff" strokeWidth={5} filter="url(#s1)" />
      <circle cx={cx} cy={cy} r={112} fill="#010308" />
      <circle cx={cx} cy={cy} r={62} fill="url(#core)" />
      <circle cx={cx - 70} cy={cy - 90} r={34} fill="#fff" />
    </g>
    <path d={eye(1)} fill="none" stroke="#fff" strokeWidth={9} filter="url(#s1)" />
    <Word y={250} />
    <Tag x={285} y={950} s="THE DESIGN" w={470} size={60} bg="#4CFFB0" />
    <Tag x={1610} y={950} s="6 NEW SENSES" w={490} size={60} />
  </Base>; };

// 3 — the mind: six beams feed a glowing brain-like network.
const S3 = () => { const cx = 960, cy = 665; const r = rng(3701);
  const nodes: [number, number][] = [];
  while (nodes.length < 190) { const x = r() * 2 - 1, y = r() * 2 - 1; const side = x < 0 ? -0.42 : 0.42; const d = Math.min(Math.hypot((x - side) / 0.62, y / 0.9), Math.hypot(x / 0.75, (y + 0.12) / 0.95)); if (d < 1 && Math.abs(x) > 0.045) nodes.push([cx + x * 400, cy + y * 285]); }
  const links: React.ReactNode[] = [];
  nodes.forEach(([x, y], i) => nodes.map(([a, b], j) => [Math.hypot(a - x, b - y), j]).filter(([, j]) => j !== i).sort((p, q) => p[0] - q[0]).slice(0, 4).forEach(([d, j]) => { if (d < 150 && j > i) links.push(<line key={`${i}-${j}`} x1={x} y1={y} x2={nodes[j][0]} y2={nodes[j][1]} stroke="#7CF3FF" strokeWidth={2.5} opacity={0.6} />); }));
  const src: [number, number, number, number][] = [[250, 420, 600, 540], [250, 640, 560, 665], [250, 860, 600, 800], [1670, 420, 1320, 540], [1670, 640, 1360, 665], [1670, 860, 1320, 800]];
  return <Base hx={960} hy={665}>
    <ellipse cx={cx} cy={cy} rx={520} ry={400} fill="url(#core)" opacity={0.38} />
    {src.map(([x0, y0, x1, y1], i) => <Beam key={i} x0={x0} y0={y0} x1={x1} y1={y1} c={SP[i]} w={16} />)}
    {[-1, 1].map((k) => { const d = `M${cx + k * 14},${cy - 285} C${cx + k * 130},${cy - 345} ${cx + k * 250},${cy - 300} ${cx + k * 275},${cy - 225} C${cx + k * 390},${cy - 220} ${cx + k * 450},${cy - 110} ${cx + k * 405},${cy - 30} C${cx + k * 470},${cy + 60} ${cx + k * 420},${cy + 180} ${cx + k * 315},${cy + 185} C${cx + k * 300},${cy + 275} ${cx + k * 170},${cy + 315} ${cx + k * 100},${cy + 255} C${cx + k * 70},${cy + 295} ${cx + k * 20},${cy + 285} ${cx + k * 14},${cy + 240} Z`;
      return <g key={k}><path d={d} fill="none" stroke="#4CFFB0" strokeWidth={34} opacity={0.55} filter="url(#s2)" /><path d={d} fill="rgba(5,28,36,0.78)" stroke="#fff" strokeWidth={9} strokeLinejoin="round" filter="url(#s1)" /></g>; })}
    {links}
    {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 15 : 7} fill={i % 9 === 0 ? SP[i % 6] : "#E9FFF8"} filter="url(#s1)" />)}
    <circle cx={cx} cy={cy} r={150} fill="url(#core)" />
    {src.map(([x0, y0], i) => <Tag key={i} x={x0 - 5} y={y0} s={SENSES[i]} w={430} size={50} bg={SP[i]} />)}
    <Word y={250} />
    <Tag x={960} y={1010} s="37,000,000 BOTS → 1 MIND?" w={830} size={52} />
  </Base>; };

// 4 — reverse prism: six beams in, one blinding beam out.
const S4 = () => { const px = 900, py = 430; const ys = [55, 185, 315, 445, 575, 705];
  return <Base hx={1250} hy={430}>
    {ys.map((y, i) => <Beam key={i} x0={-60} y0={y} x1={px - 110} y1={py} c={SP[i]} w={22} />)}
    <Beam x0={px + 110} y0={py} x1={1990} y1={py} c="#BFFFE6" w={86} />
    <circle cx={1560} cy={py} r={430} fill="url(#core)" />
    {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const r1 = i % 2 ? 300 : 420; return <line key={i} x1={1560 + Math.cos(a) * 150} y1={py + Math.sin(a) * 150} x2={1560 + Math.cos(a) * r1} y2={py + Math.sin(a) * r1} stroke="#fff" strokeWidth={i % 2 ? 3 : 6} opacity={0.65} />; })}
    <Prism cx={px} cy={py} s={540} />
    <circle cx={1560} cy={py} r={128} fill="#fff" filter="url(#s1)" />
    <text x={1560} y={py + 62} textAnchor="middle" fontFamily={display} fontWeight={900} fontSize={180} fill="#03060C">?</text>
    <Tag x={1520} y={735} s="6 SIGNALS → 1" w={620} size={64} />
    <Word y={990} />
  </Base>; };

// 5 — 2 senses vs 8: a tiny dim bot against a giant spectrum mind.
const S5 = () => { const bx = 1370, by = 440;
  return <Base hx={1370} hy={440}>
    <circle cx={330} cy={470} r={105} fill="#0B1420" stroke="#8A97A8" strokeWidth={6} />
    <circle cx={330} cy={470} r={26} fill="#8A97A8" />
    <Beam x0={205} y0={470} x1={90} y1={470} c="#8A97A8" w={8} /><Beam x0={455} y0={470} x1={570} y1={470} c="#8A97A8" w={8} />
    <text x={330} y={300} textAnchor="middle" fontFamily={display} fontWeight={900} fontSize={130} fill="#AEB9C8">2</text>
    <text x={330} y={680} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={58} fill="#AEB9C8">SENSES</text>
    <path d="M630,470 L790,470 M735,405 L800,470 L735,535" fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" filter="url(#s1)" />
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; const c = [...SP, "#fff", "#fff"][i]; return <g key={i}><Beam x0={bx + Math.cos(a) * 200} y0={by + Math.sin(a) * 200} x1={bx + Math.cos(a) * 520} y1={by + Math.sin(a) * 420} c={c} w={22} /></g>; })}
    <circle cx={bx} cy={by} r={380} fill="url(#core)" />
    {[300, 262, 226].map((rr, k) => <circle key={rr} cx={bx} cy={by} r={rr} fill={k === 2 ? "#06131D" : "none"} stroke={SP[k]} strokeWidth={9} strokeDasharray={k === 1 ? "26 14" : undefined} filter="url(#s1)" />)}
    <text x={bx} y={by + 70} textAnchor="middle" fontFamily={display} fontWeight={900} fontSize={300} fill="#fff" filter="url(#s1)">8</text>
    <text x={bx} y={by + 150} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={58} fill="#8CFFC4">SENSES</text>
    <Tag x={330} y={745} s="THE BLUEPRINT" w={520} size={56} />
    <Word y={990} />
  </Base>; };

// 6 — vortex: millions of points spiralling into one core.
const S6 = () => { const cx = 960, cy = 650; const r = rng(881);
  return <Base hx={960} hy={650}>
    <ellipse cx={cx} cy={cy} rx={780} ry={420} fill="url(#core)" opacity={0.3} />
    {Array.from({ length: 3600 }, (_, i) => { const arm = i % 6; const u = Math.pow(r(), 0.8); const a = (arm / 6) * Math.PI * 2 + u * 5.2 + (r() - 0.5) * 0.42; const rr = 90 + u * 940;
      return <circle key={i} cx={+f1(cx + Math.cos(a) * rr)} cy={+f1(cy + Math.sin(a) * rr * 0.46)} r={1.6 + (1 - u) * 4.2 * r() + r() * 1.4} fill={r() < 0.14 ? "#fff" : SP[arm]} opacity={0.55 + 0.45 * (1 - u)} />; })}
    <circle cx={cx} cy={cy} r={300} fill="url(#core)" />
    <g transform={`translate(0 0)`}><Prism cx={cx} cy={cy + 20} s={460} /></g>
    <Word y={250} />
    <Tag x={330} y={950} s="37,000,000 BOTS" w={560} size={60} />
    <Tag x={1590} y={950} s="THE BLUEPRINT" w={520} size={60} bg="#4CFFB0" />
  </Base>; };

export const BOT2S: Record<string, React.FC> = { b2s_t1: S1, b2s_t2: S2, b2s_t3: S3, b2s_t4: S4, b2s_t5: S5, b2s_t6: S6 };

export { Defs, Base, Word, Tag, Beam, SP, rng, W, H };
