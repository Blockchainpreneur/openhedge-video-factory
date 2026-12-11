// YouTube thumbnails (1920×1080 render → 1280×720). One focal contrast, ≤4 big words, high contrast on the brand sky.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Img, staticFile } from "remotion";
import { Bg } from "../../style/Bg";
import { C, display, POS, NEG } from "../../style/tokens";
import { BOT2S } from "./Bot2S";
import { BOT3S } from "./Bot3S";
import { DENNISS } from "./DennisS";
import { QLEARNS } from "./QlearnS";
import { NILLS } from "./NillS";

const T: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: React.ReactNode; ls?: string }> = ({ x, y, s, c = "#fff", w = 800, a = "start", children, ls = "-0.045em" }) =>
  <text x={x} y={y} fontFamily={display} fontSize={s} fontWeight={w} fill={c} textAnchor={a} letterSpacing={ls} style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: s * 0.03 }}>{children}</text>;
const Pill: React.FC<{ x: number; y: number; s: string; bg?: string; fg?: string; size?: number }> = ({ x, y, s, bg = "#fff", fg = "#0A0A0A", size = 46 }) => {
  const w = s.length * size * 0.56 + size * 1.2; return <g><rect x={x} y={y - size * 0.95} width={w} height={size * 1.4} rx={size * 0.7} fill={bg} /><text x={x + w / 2} y={y} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={size} fill={fg}>{s}</text></g>;
};
const Glow = () => <defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>;
const rng = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Bitcoin-like crash path (shape only) from (x0,y0) diving to the -77% floor at yb. */
const crash = (x0: number, x1: number, y0: number, yb: number, seed: number) => { const r = rng(seed); const n = 90; let p = "";
  for (let i = 0; i <= n; i++) { const u = i / n; const base = y0 + (yb - y0) * Math.pow(Math.sin(Math.min(1, u * 1.25) * Math.PI / 2), 1.6) - (u > 0.85 ? (u - 0.85) * 600 : 0); const y = base + (r() - 0.5) * 34; p += `${i ? "L" : "M"}${x0 + (x1 - x0) * u},${y}`; } return p; };

const CarryV1 = () => <svg width={1920} height={1080}><Glow />
  <path d={crash(110, 760, 300, 930, 7)} fill="none" stroke={NEG} strokeWidth={9} filter="url(#g)" />
  <line x1={110} x2={1810} y1={300} y2={300} stroke="rgba(255,255,255,0.25)" strokeWidth={3} strokeDasharray="10 14" />
  <path d="M110,306 L1810,312" stroke={POS} strokeWidth={12} filter="url(#g)" />
  <T x={1000} y={900} s={230} c={NEG} a="middle">−77%</T><Pill x={860} y={1010} s="Bitcoin" bg={NEG} />
  <T x={1800} y={530} s={250} c={POS} a="end">−1.2%</T><Pill x={1440} y={640} s="This trade" bg={POS} />
  <T x={960} y={190} s={120} a="middle">NEVER A LOSING YEAR</T>
</svg>;

const CarryV2 = () => <svg width={1920} height={1080}><Glow />
  <circle cx={480} cy={520} r={290} fill="rgba(242,211,190,0.14)" stroke={C.peach} strokeWidth={10} filter="url(#g)" />
  <circle cx={480} cy={520} r={250} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="6 12" />
  <T x={480} y={590} s={230} a="middle">$1</T>
  <path d="M820,520 L1060,520" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><path d="M1030,470 L1090,520 L1030,570" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
  <T x={1130} y={600} s={230} c={POS}>$1.875</T>
  <T x={960} y={190} s={118} a="middle">7 YEARS. 0 LOSING YEARS.</T>
  <Pill x={1180} y={800} s="while Bitcoin fell 77%" bg={NEG} size={50} />
</svg>;

const candles = (x0: number, n: number, y: number, seed: number, w = 26, gap = 14) => { const r = rng(seed); let v = y; return Array.from({ length: n }, (_, i) => { const o = v; v += (r() - 0.5) * 90; const hi = Math.min(o, v) - r() * 40, lo = Math.max(o, v) + r() * 40; const x = x0 + i * (w + gap); const up = v < o;
  return <g key={i}><line x1={x + w / 2} x2={x + w / 2} y1={hi} y2={lo} stroke={up ? POS : NEG} strokeWidth={4} /><rect x={x} y={Math.min(o, v)} width={w} height={Math.max(6, Math.abs(v - o))} rx={3} fill={up ? POS : NEG} /></g>; }); };

const GptV6 = () => <svg width={1920} height={1080}><Glow />
  <g opacity={0.95}>{candles(90, 20, 640, 3)}</g>
  <rect x={900} y={420} width={110} height={440} rx={14} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="18 14" />
  <T x={955} y={690} s={200} a="middle" c={C.peach}>?</T>
  {Array.from({ length: 5 }, (_, i) => Array.from({ length: 4 }, (_, j) => <circle key={`${i}${j}`} cx={1240 + i * 130} cy={420 + j * 130} r={20} fill={i === 4 ? C.peach : "#fff"} opacity={0.9} />))}
  {Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => Array.from({ length: 4 }, (_, k) => <line key={`${i}${j}${k}`} x1={1240 + i * 130} y1={420 + j * 130} x2={1370 + i * 130} y2={420 + k * 130} stroke="#fff" strokeOpacity={0.18} strokeWidth={2} />)))}
  <T x={960} y={200} s={124} a="middle">I BUILT A MARKET GPT</T>
  <Pill x={1235} y={1000} s="6.4M candles" bg={C.peach} size={50} />
</svg>;

const GptV5 = () => <svg width={1920} height={1080}><Glow />
  {[[300, 560, 50, 3], [1180, 560, 230, 7]].map(([cx, cy, R, n], q) => <g key={q}>{Array.from({ length: n * 3 }, (_, i) => { const a = (i / (n * 3)) * Math.PI * 2; return <g key={i}><line x1={cx} y1={cy} x2={cx + Math.cos(a) * R * 1.6} y2={cy + Math.sin(a) * R * 1.6} stroke={q ? C.peach : "#fff"} strokeOpacity={0.35} strokeWidth={q ? 3 : 2} /><circle cx={cx + Math.cos(a) * R * 1.6} cy={cy + Math.sin(a) * R * 1.6} r={q ? 16 : 8} fill={q ? C.peach : "#fff"} /></g>; })}<circle cx={cx} cy={cy} r={R * 0.55} fill="rgba(4,9,13,0.6)" stroke={q ? C.peach : "#fff"} strokeWidth={6} filter="url(#g)" /></g>)}
  <T x={1180} y={620} s={150} a="middle" c="#fff">190×</T>
  <path d="M440,560 L700,560" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d="M670,525 L715,560 L670,595" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  <T x={960} y={190} s={124} a="middle">AI LEARNED ONE THING</T>
  <g><T x={1640} y={640} s={170} c={POS} a="middle">↑</T><T x={1760} y={640} s={170} c={NEG} a="middle">↓</T><T x={1700} y={830} s={140} c={C.peach} a="middle">?</T></g>
</svg>;


// ORB thumbnails: heavy condensed headline (Anton) left, one huge focal object right (reference: user's winning examples).
const H: React.FC<{ x: number; y: number; s: number; fill: string; children: React.ReactNode; a?: "start" | "middle" | "end" }> = ({ x, y, s, fill, children, a = "start" }) =>
  <text x={x} y={y} fontFamily="Anton" fontSize={s} fill={fill} textAnchor={a} letterSpacing="-0.01em" style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.55)", strokeWidth: s * 0.025 }}>{children}</text>;
const Grads = () => <defs>
  <linearGradient id="mint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9FFF2" /><stop offset="1" stopColor="#4FD08C" /></linearGradient>
  <linearGradient id="coral" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD9D2" /><stop offset="1" stopColor="#FF6A5A" /></linearGradient>
  <radialGradient id="coin" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFE3D6" /><stop offset="0.55" stopColor="#E9876F" /><stop offset="1" stopColor="#7A3426" /></radialGradient>
  <filter id="g2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
</defs>;
const Coin: React.FC<{ cx: number; cy: number; r: number; rot?: number }> = ({ cx, cy, r, rot = 0 }) => <g transform={`rotate(${rot} ${cx} ${cy})`}>
  <ellipse cx={cx + r * 0.06} cy={cy + r * 0.1} rx={r} ry={r} fill="#3A160F" />
  <circle cx={cx} cy={cy} r={r} fill="url(#coin)" filter="url(#g2)" />
  <circle cx={cx} cy={cy} r={r * 0.82} fill="none" stroke="#FFE9E0" strokeOpacity={0.7} strokeWidth={r * 0.04} />
  <text x={cx} y={cy + r * 0.34} textAnchor="middle" fontFamily="Anton" fontSize={r * 0.95} fill="#FFF4EF">2¢</text>
</g>;
const curve = (seed: number) => { const r = rng(seed); let p = ""; for (let i = 0; i <= 120; i++) { const u = i / 120; const x = 1010 + u * 820; const up = 900 - u * 640; const y = u < 0.62 ? up + (r() - 0.5) * 30 : 900 - 0.62 * 640 + Math.pow((u - 0.62) / 0.38, 1.4) * 600 + (r() - 0.5) * 40; p += `${i ? "L" : "M"}${x},${y}`; } return p; };

const OrbV2 = () => <svg width={1920} height={1080}><Glow /><Grads />
  <path d={curve(5).split("L").slice(0, 75).join("L")} fill="none" stroke={POS} strokeWidth={12} filter="url(#g)" />
  <path d={"M" + curve(5).split("L").slice(74).join("L")} fill="none" stroke={NEG} strokeWidth={12} filter="url(#g)" />
  <circle cx={1518} cy={502} r={16} fill="#fff" />
  <H x={1500} y={455} s={110} fill="url(#mint)" a="end">$6.6M</H>
  <H x={1840} y={1010} s={96} fill="url(#coral)" a="end">$18,587</H>
  <Coin cx={1470} cy={700} r={135} rot={-14} /><Coin cx={1700} cy={620} r={115} rot={12} />
  <H x={90} y={400} s={330} fill="#fff">TWO</H>
  <H x={90} y={720} s={330} fill="#fff">CENTS</H>
  <H x={90} y={1000} s={260} fill="url(#coral)">= −96%</H>
</svg>;

const OrbV1 = () => { const cx = 1440, cy = 560; return <svg width={1920} height={1080}><Glow /><Grads />
  <circle cx={cx} cy={cy} r={360} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={3} />
  {Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2; const L = i % 5 ? 16 : 40; return <line key={i} x1={cx + Math.cos(a) * 360} y1={cy + Math.sin(a) * 360} x2={cx + Math.cos(a) * (360 - L)} y2={cy + Math.sin(a) * (360 - L)} stroke="#fff" strokeOpacity={i % 5 ? 0.3 : 0.8} strokeWidth={i % 5 ? 3 : 6} />; })}
  <rect x={cx - 9} y={cy - 320} width={18} height={620} rx={9} fill={POS} />
  <rect x={cx - 95} y={cy - 220} width={190} height={400} rx={18} fill="url(#mint)" filter="url(#g2)" />
  <H x={cx} y={cy + 470} s={92} fill="#fff" a="middle">9:35 AM</H>
  <H x={90} y={380} s={300} fill="#fff">ONE</H>
  <H x={90} y={680} s={300} fill="#fff">TRADE.</H>
  <H x={90} y={960} s={240} fill="url(#mint)">+1,485%?</H>
</svg>; };

const OrbV2b = () => { const r = rng(11); let p = ""; const pts: [number, number][] = [];
  for (let i = 0; i <= 140; i++) { const u = i / 140; const x = 980 + u * 820; const y = 960 - Math.pow(u, 1.9) * 700 + (r() - 0.5) * 26 * (1 - u * 0.5); pts.push([x, y]); p += `${i ? "L" : "M"}${x},${y}`; }
  const [ex, ey] = pts[pts.length - 1];
  return <svg width={1920} height={1080}><Glow /><Grads />
    <path d={p + ` L${ex},1080 L980,1080 Z`} fill="url(#mint)" opacity={0.13} />
    <path d={p} fill="none" stroke={POS} strokeWidth={14} filter="url(#g)" />
    <circle cx={ex} cy={ey} r={60} fill="#fff" opacity={0.12} /><circle cx={ex} cy={ey} r={40} fill="#fff" opacity={0.2} /><circle cx={ex} cy={ey} r={24} fill="#fff" />
    <Coin cx={ex - 120} cy={ey - 70} r={70} rot={-12} />
    <H x={90} y={330} s={300} fill="#fff">$25K</H>
    <H x={90} y={640} s={300} fill="#fff">INTO</H>
    <H x={90} y={990} s={330} fill="url(#mint)">$6.6M</H>
  </svg>; };

const Tag: React.FC<{ x: number; y: number; s: string; rot?: number }> = ({ x, y, s, rot = 0 }) => <g transform={`rotate(${rot} ${x} ${y})`}>
  <path d={`M${x},${y} l60,-70 h300 a24,24 0 0 1 24,24 v92 a24,24 0 0 1 -24,24 h-300 z`} fill="url(#coral)" filter="url(#g2)" />
  <circle cx={x + 62} cy={y} r={14} fill="#3A160F" />
  <text x={x + 230} y={y + 38} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#3A160F">{s}</text>
</g>;
// Scientific line-art thumbs (brand/motion.md v2): thin luminous geometry on the sky, mint/coral accents, white pills, Geist headline.
const HL: React.FC<{ x: number; y: number; s: number; fill: string; children: React.ReactNode }> = ({ x, y, s, fill, children }) =>
  <text x={x} y={y} fontFamily={display} fontSize={s} fontWeight={800} fill={fill} letterSpacing="-0.05em" style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.3)", strokeWidth: s * 0.02 }}>{children}</text>;
const Soft = () => <defs><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>;
const Ticks: React.FC<{ cx: number; cy: number; r: number; n: number; o?: number }> = ({ cx, cy, r, n, o = 1 }) => <g>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const L = i % 10 ? 10 : i % 30 ? 22 : 34;
  return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r - L)} y2={cy + Math.sin(a) * (r - L)} stroke="#fff" strokeOpacity={(i % 10 ? 0.28 : 0.7) * o} strokeWidth={i % 10 ? 1.5 : 2.5} />; })}</g>;
const LPill: React.FC<{ x: number; y: number; s: string; size?: number; fg?: string }> = ({ x, y, s, size = 34, fg = "#0A0A0A" }) => { const w = s.length * size * 0.6 + size * 1.3;
  return <g><rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.4} rx={size * 0.7} fill="#fff" /><text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={size} fill={fg} style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text></g>; };
const Glyph: React.FC<{ x: number; y: number; r: number; g: string; c: string }> = ({ x, y, r, g, c }) => <g>
  <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.5} /><circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={1.5} />
  <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={r * 1.0} fill={c}>{g}</text></g>;
const CarryV3 = () => { const cx = 1350, cy = 470, R = 420; const r = rng(17);
  // illustrative smooth price path p(u) ∈ [-1,1]; long spot = +p, short perp = −p, sum = 0
  const ph = [r() * 6, r() * 6, r() * 6]; const p = (u: number) => 0.55 * Math.sin(u * 5.2 + ph[0]) + 0.3 * Math.sin(u * 11.3 + ph[1]) + 0.15 * Math.sin(u * 23 + ph[2]);
  const x0 = cx - 340, x1 = cx + 340, A = 150; const path = (sg: number) => Array.from({ length: 161 }, (_, i) => { const u = i / 160; return `${i ? "L" : "M"}${(x0 + (x1 - x0) * u).toFixed(1)},${(cy - sg * A * p(u) * Math.sin(Math.PI * u) ** 0.4).toFixed(1)}`; }).join("");
  const wave = Array.from({ length: 721 }, (_, i) => { const a = (i / 720) * Math.PI * 2; const rr = R + 34 + 12 * Math.sin(a * 18); return `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join("") + "Z";
  const on = (a: number, d = 0) => [cx + Math.cos(a) * (R + 34 + d), cy + Math.sin(a) * (R + 34 + d)] as const;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[0.3, 0.45, 0.6, 0.75, 0.9].map((f) => <circle key={f} cx={cx} cy={cy} r={R * f} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.5} />)}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={x0 + i * (x1 - x0) / 12} x2={x0 + i * (x1 - x0) / 12} y1={cy - 6} y2={cy + 6} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />)}
    <path d={wave} fill="none" stroke={POS} strokeOpacity={0.75} strokeWidth={2} filter="url(#soft)" />
    {[-2.3, -1.75, -1.2, -0.65].map((a, i) => { const [x, y] = on(a); return <circle key={i} cx={x} cy={y} r={5} fill={POS} />; })}
    {[-2.3, -1.75, -1.2, -0.65].map((a, i) => { const [xa, ya] = on(a, -40), [xb, yb] = on(a, -110); return <line key={i} x1={xa} y1={ya} x2={xb} y2={yb} stroke={POS} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="3 7" />; })}
    <path d={path(1)} fill="none" stroke={POS} strokeWidth={3} filter="url(#soft)" />
    <path d={path(-1)} fill="none" stroke="#FF6A5A" strokeWidth={3} filter="url(#soft)" />
    <line x1={x0 - 40} x2={x1 + 40} y1={cy} y2={cy} stroke="#fff" strokeWidth={4} filter="url(#soft)" />
    <text x={x0 + 20} y={cy - A - 18} fontFamily={display} fontWeight={500} fontSize={34} fill={POS}>+1 spot</text>
    <text x={x0 + 20} y={cy + A + 30} fontFamily={display} fontWeight={500} fontSize={34} fill="#FF8A7A">−1 perp</text>
    <text x={x1 + 52} y={cy + 12} fontFamily={display} fontWeight={300} fontSize={40} fill="#fff">Δ = 0</text>
    <Glyph x={on(-2.95)[0]} y={on(-2.95)[1]} r={46} g="₿" c="#fff" />
    <Glyph x={on(0.75)[0]} y={on(0.75)[1]} r={42} g="Ξ" c="#fff" />
    <LPill x={cx} y={cy + 300} s="funding +23%/yr" size={38} />
    <HL x={90} y={360} s={210} fill="#fff">THEY</HL>
    <HL x={90} y={590} s={210} fill="#fff">GET</HL>
    <HL x={90} y={820} s={210} fill="url(#mint)">PAID.</HL>
  </svg>; };
const Cube: React.FC<{ x: number; y: number; s: number; c: string; seed: number }> = ({ x, y, s, c, seed }) => { const d = s * 0.42; const r = rng(seed);
  return <g>
    <path d={`M${x},${y} l${d},${-d} h${s} v${s} l${-d},${d} z`} fill={c} opacity={0.07} />
    <rect x={x} y={y} width={s} height={s} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={Math.max(3, s * 0.012)} filter="url(#g)" />
    <path d={`M${x},${y} l${d},${-d} h${s} l${-d},${d} z M${x + s},${y} l${d},${-d} v${s} l${-d},${d} z`} fill="rgba(166,235,197,0.06)" stroke={c} strokeWidth={Math.max(2, s * 0.008)} />
    {Array.from({ length: Math.round(s / 22) }, (_, i) => Array.from({ length: Math.round(s / 60) }, (_, j) => { const cx = x + 12 + j * 60 + r() * 20; const cy = y + 14 + i * 22; return cy < y + s - 10 && cx < x + s - 12 ? <rect key={`${i}${j}`} x={cx} y={cy} width={Math.max(2, s / 140)} height={4 + r() * 9} fill={r() > 0.5 ? POS : NEG} opacity={0.8} /> : null; }))}
  </g>; };
const GptV7 = () => { const cx = 1380, cy = 470, N = 520, Rm = 400, ga = Math.PI * (3 - Math.sqrt(5)); const c = Rm / Math.sqrt(N);
  const P = Array.from({ length: N }, (_, n) => { const rr = c * Math.sqrt(n + 0.5), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / Rm] as const; });
  const links: React.ReactNode[] = []; P.forEach((a, n) => [13, 21, 34].forEach((k) => { if (n - k >= 0) { const b = P[n - k]; links.push(<line key={`${n}-${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={k === 21 ? "#BFF5D6" : "#B9AEFF"} strokeOpacity={0.1 + 0.22 * (1 - a[2])} strokeWidth={1.2} />); } }));
  const r = rng(33); let v = 0; const px = Array.from({ length: 121 }, (_, i) => { const u = i / 120; v += (r() - 0.5) * 22; return [880 + u * 960, 300 + u * 470 + v + 30 * Math.sin(u * 9)] as const; });
  const line = px.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(""); const [ex, ey] = px[px.length - 1];
  const tx = 940, ty = 780;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} cx={cx} cy={cy} r={(Rm + 14) * f} fill="none" stroke="#fff" strokeOpacity={f === 1 ? 0.35 : 0.1} strokeWidth={f === 1 ? 2 : 1.5} />)}
    <Ticks cx={cx} cy={cy} r={Rm + 40} n={120} o={0.8} />
    {links}
    {P.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.6 + 2.2 * (1 - q)} fill={i % 8 ? "#E9FFF2" : POS} opacity={0.55 + 0.45 * (1 - q)} />)}
    <path d={line} fill="none" stroke="#FF6A5A" strokeWidth={3} filter="url(#soft)" />
    <circle cx={ex} cy={ey} r={9} fill="#FF6A5A" />
    <text x={ex - 60} y={ey + 64} textAnchor="end" fontFamily={display} fontWeight={300} fontSize={44} fill="#FF8A7A" style={{ fontVariantNumeric: "tabular-nums" }}>−$37,791</text>
    <LPill x={cx} y={cy + 16} s="190×" size={56} />
    <circle cx={tx} cy={ty} r={30} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />
    {[0, 1, 2, 3, 4].map((k) => { const a = k * ga; return <g key={k}><line x1={tx} y1={ty} x2={tx + Math.cos(a) * 20} y2={ty + Math.sin(a) * 20} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.2} /><circle cx={tx + Math.cos(a) * 20} cy={ty + Math.sin(a) * 20} r={2.5} fill="#E9FFF2" /></g>; })}
    <circle cx={tx} cy={ty} r={3.5} fill="#fff" />
    <text x={tx} y={ty + 70} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={40} fill="#fff">1×</text>
    <HL x={90} y={380} s={175} fill="#fff">BIGGER</HL>
    <HL x={90} y={580} s={175} fill="#fff">=</HL>
    <HL x={90} y={780} s={175} fill="url(#mint)">RICHER?</HL>
  </svg>; };

// claude_v1: a vault dial of 730 day-ticks (the locked years); the first 32% glow coral = what the model already remembered. Pill = the real day-one price it named.
const ClaudeV1 = () => { const cx = 1380, cy = 480, R = 360; const a0 = -Math.PI / 2; const N = 730; const kn = 0.32;
  const pt = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  const arcD = (r: number, f: number) => `M${pt(a0, r)} A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${pt(a0 + f * Math.PI * 2, r)}`;
  const ga = Math.PI * (3 - Math.sqrt(5)); const seeds = Array.from({ length: 260 }, (_, n) => { const rr = (R * 0.62) * Math.sqrt((n + 0.5) / 260), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / (R * 0.62), a] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[1.22, 1.12].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    {Array.from({ length: N }, (_, i) => { const a = a0 + (i / N) * Math.PI * 2; const k = i / N < kn; const maj = i % 73 === 0; const r0 = R + (maj ? 6 : 14), r1 = R + (maj ? 50 : 32);
      return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={k ? POS : "#fff"} strokeOpacity={k ? 1 : maj ? 0.8 : 0.3} strokeWidth={maj ? 2.6 : 1.2} />; })}
    <path d={arcD(R + 74, kn)} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" filter="url(#soft)" />
    <circle cx={cx} cy={cy - R - 74} r={11} fill={POS} />
    {[0.86, 0.7].map((f, i) => <circle key={f} cx={cx} cy={cy} r={R * f} fill="none" stroke={i ? "#fff" : C.peach} strokeOpacity={i ? 0.3 : 0.7} strokeWidth={i ? 1.5 : 2.5} strokeDasharray={i ? "3 8" : undefined} />)}
    {seeds.map(([x, y, q, a], i) => { const known = ((a % (Math.PI * 2)) + Math.PI * 2.5) % (Math.PI * 2) < kn * Math.PI * 2; return <circle key={i} cx={x} cy={y} r={(known ? 2.6 : 1.8) + 2.6 * (1 - q)} fill={known ? POS : "#E9FFF2"} opacity={known ? 0.95 : 0.3 + 0.45 * (1 - q)} />; })}
    <LPill x={cx} y={cy + 20} s="$61,156" size={64} />
    <text x={cx} y={cy + 110} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={34} fill="#fff" opacity={0.8}>day 1 of 730</text>
    <HL x={90} y={390} s={190} fill="#fff">IT</HL>
    <HL x={90} y={600} s={190} fill="#fff">ALREADY</HL>
    <HL x={90} y={810} s={190} fill="url(#mint)">KNEW?</HL>
  </svg>; };

// exits_v1: a polar histogram of the 152 sell rules (sorted, 81 above zero; illustrative heights) around a golden-angle lattice of random buys; the core = the death cross (50-day gold over 200-day) firing coral. Pill = the sourced number.
const ExitsV1 = () => { const cx = 1430, cy = 515, R = 290; const r = rng(23); const a0 = -Math.PI / 2; const ga = Math.PI * (3 - Math.sqrt(5));
  const neg = 71, pos = 81; const vals = [...Array.from({ length: neg }, (_, i) => -Math.pow((neg - i) / neg, 2.6) * (0.8 + r() * 0.4)), ...Array.from({ length: pos }, (_, i) => Math.pow((i + 1) / pos, 2.6) * (0.8 + r() * 0.4))];
  const pt = (a: number, rr: number) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const;
  const seeds = Array.from({ length: 300 }, (_, n) => { const rr = (R * 0.86) * Math.sqrt((n + 0.5) / 300), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / (R * 0.86)] as const; });
  const fx = (u: number) => cx - 200 + u * 400; const fy = (u: number) => cy + 90 - Math.pow(u, 1.6) * 190 - Math.sin(u * Math.PI * 3) * 14; const fast = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return `${i ? "L" : "M"}${fx(u).toFixed(1)},${fy(u).toFixed(1)}`; }).join("");
  const slow = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return `${i ? "L" : "M"}${fx(u).toFixed(1)},${(cy - 10 + u * 20 - Math.sin(u * Math.PI) * 24).toFixed(1)}`; }).join("");
  const kx = fx(0.86), ky = fy(0.86);
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[1.62, 1.5].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.6} />
    {vals.map((v, i) => { const a = a0 + (i / 152) * Math.PI * 2; const [x1, y1] = pt(a, R + 14); const [x2, y2] = pt(a, R + 14 + Math.abs(v) * 132); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={v >= 0 ? POS : "#fff"} strokeOpacity={v >= 0 ? 0.95 : 0.22} strokeWidth={3.2} strokeLinecap="round" />; })}
    {seeds.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.4 + 1.8 * (1 - q)} fill="#E9FFF2" opacity={0.18 + 0.3 * (1 - q)} />)}
    <path d={slow} fill="none" stroke="#C9C2F2" strokeWidth={3} filter="url(#soft)" />
    <path d={fast} fill="none" stroke={POS} strokeWidth={3.5} filter="url(#soft)" />
    {[70, 46].map((rr, i) => <circle key={rr} cx={kx} cy={ky} r={rr} fill="none" stroke={POS} strokeOpacity={i ? 0.9 : 0.4} strokeWidth={i ? 4 : 2} />)}
    <circle cx={kx} cy={ky} r={9} fill={POS} />
    <LPill x={cx} y={cy + R - 70} s="sell into strength +0.38%" size={44} />
    <HL x={90} y={380} s={180} fill="#fff">BEST</HL>
    <HL x={90} y={590} s={180} fill="#fff">TIME TO</HL>
    <HL x={90} y={800} s={180} fill="url(#mint)">SELL?</HL>
  </svg>; };


// ta_v1 (NO NEGATIVE PACKAGING): the top 20 signals of 2018–2022 as a golden-angle ring of 20 nodes around a faint phyllotaxis of all 362;
// the 4 that were still clearly better than random on 2023–2026 light up mint with luminous rings and converge on the core (illustrative placement). Pill = sourced count.

// ta_v1 (v2, user: "impactante"): a huge golden-angle field of signals (illustrative of 48M), 4 blazing mint survivors with rays; giant "48 MILLION".
const TaV1b = () => { const cx = 1430, cy = 500, R = 450; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1100;
  const pts = Array.from({ length: N }, (_, n) => { const rr = R * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const pick = (deg: number, lo: number) => { let b = lo, bd = 9; for (let n = lo; n < lo + 140; n++) { const a = ((n * ga) % (2 * Math.PI)); const d = Math.abs(Math.atan2(Math.sin(a - deg * Math.PI / 180), Math.cos(a - deg * Math.PI / 180))); if (d < bd) { bd = d; b = n; } } return pts[b]; };
  const lit = [pick(-60, 700), pick(20, 480), pick(150, 820), pick(230, 560)];
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="tav" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.28} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R * 1.05} fill="url(#tav)" />
    {[1.0, 0.75, 0.5, 0.25].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 9" />)}
    {pts.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={2 + 3.2 * (1 - q)} fill="#E9FFF2" opacity={0.18 + 0.5 * (1 - q)} />)}
    {lit.map(([x, y], i) => <g key={i}>
      <line x1={cx} y1={cy} x2={x} y2={y} stroke={POS} strokeWidth={3} strokeOpacity={0.85} filter="url(#soft)" />
      <circle cx={x} cy={y} r={58} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={2} />
      <circle cx={x} cy={y} r={34} fill="none" stroke={POS} strokeWidth={4} filter="url(#soft)" />
      <circle cx={x} cy={y} r={16} fill="#E9FFF2" filter="url(#soft)" />
    </g>)}
    <circle cx={cx} cy={cy} r={12} fill="#fff" />
    <g><rect x={cx - 420} y={cy + R - 50} width={840} height={130} rx={65} fill="url(#mint)" filter="url(#soft)" />
      <text x={cx} y={cy + R + 40} textAnchor="middle" fontFamily="Geist, Inter, sans-serif" fontWeight={800} fontSize={56} fill="#06140D">ONE BEAT 99% OF SIGNALS</text></g>
    <HL x={80} y={250} s={120} fill="#fff">I TESTED</HL>
    <HL x={70} y={640} s={430} fill="url(#mint)">48</HL>
    <HL x={80} y={820} s={175} fill="#fff">MILLION</HL>
    <HL x={80} y={990} s={175} fill="#fff">SIGNALS</HL>
  </svg>; };
const TaV1 = () => { const cx = 1450, cy = 500; const ga = Math.PI * (3 - Math.sqrt(5)); const lit = [2, 7, 12, 17];
  const field = Array.from({ length: 362 }, (_, n) => { const rr = 400 * Math.sqrt((n + 0.5) / 362), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / 400] as const; });
  const top = Array.from({ length: 20 }, (_, i) => { const a = -Math.PI / 2 + (i / 20) * Math.PI * 2; return [cx + Math.cos(a) * 300, cy + Math.sin(a) * 300] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[430, 300, 150].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={rr === 300 ? 0.35 : 0.14} strokeWidth={1.5} strokeDasharray={rr === 300 ? undefined : "2 9"} />)}
    <Ticks cx={cx} cy={cy} r={450} n={120} o={0.5} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.6 + 1.4 * (1 - q)} fill="#E9FFF2" opacity={0.12 + 0.18 * (1 - q)} />)}
    {lit.map((i) => <path key={i} d={`M${top[i][0]},${top[i][1]} L${cx},${cy}`} stroke={POS} strokeOpacity={0.55} strokeWidth={2.5} filter="url(#soft)" />)}
    {top.map(([x, y], i) => lit.includes(i)
      ? <g key={i}>{[34, 22].map((rr, k) => <circle key={rr} cx={x} cy={y} r={rr} fill="none" stroke={POS} strokeOpacity={k ? 0.95 : 0.4} strokeWidth={k ? 3.5 : 2} />)}<circle cx={x} cy={y} r={11} fill={POS} filter="url(#soft)" /></g>
      : <circle key={i} cx={x} cy={y} r={8} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />)}
    {[64, 40].map((rr, k) => <circle key={rr} cx={cx} cy={cy} r={rr} fill={k ? "rgba(79,208,140,0.18)" : "none"} stroke={POS} strokeWidth={k ? 3 : 1.5} strokeOpacity={k ? 1 : 0.5} />)}
    <text x={cx} y={cy + 20} textAnchor="middle" fontFamily={display} fontWeight={500} fontSize={56} fill="#E9FFF2">4</text>
    <LPill x={cx} y={cy + 520} s="4 of the top 20" size={42} />
    <HL x={80} y={460} s={164} fill="#fff">THESE 4</HL>
    <HL x={80} y={650} s={164} fill="url(#mint)">SURVIVED.</HL>
  </svg>; };

// qm_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant raw count "19.6M CANDLES" (19,563,017 daily bars, sourced) on the left;
// right = the 5,398 breakouts as a dense golden-angle field (sampled), with 21 blazing mint survivors (the 21 trades above +50%, sourced count;
// placement illustrative) and the biggest one ringed + called out: "ONE: OVERSTOCK +180%" (sourced: Overstock 2020 +180%).
const QmV1 = () => { const cx = 1520, cy = 450, R = 330; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1100;
  const field = Array.from({ length: N }, (_, n) => { const rr = R * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const hot = Array.from({ length: 21 }, (_, k) => Math.floor(((k * 0.618034 + 0.13) % 1) * (N - 200)) + 150);
  const star = field[hot[7]];
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[R + 60, R + 30].map((rr, k) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={k ? 0.35 : 0.12} strokeWidth={k ? 2 : 1.5} strokeDasharray={k ? undefined : "2 10"} />)}
    <Ticks cx={cx} cy={cy} r={R + 30} n={120} o={0.55} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.6 + 1.4 * (1 - q)} fill="#E9FFF2" opacity={0.14 + 0.22 * (1 - q)} />)}
    {hot.map((h, k) => { const [x, y] = field[h]; return <g key={k}><circle cx={x} cy={y} r={14} fill="none" stroke={POS} strokeOpacity={0.45} strokeWidth={2} /><circle cx={x} cy={y} r={6.5} fill={POS} filter="url(#soft)" /></g>; })}
    {[120, 78, 46].map((rr, k) => <circle key={rr} cx={star[0]} cy={star[1]} r={rr} fill="none" stroke={POS} strokeOpacity={[0.22, 0.5, 0.95][k]} strokeWidth={[1.5, 2.5, 4][k]} />)}
    <circle cx={star[0]} cy={star[1]} r={16} fill={POS} filter="url(#soft)" />
    <g>{(() => { const t = "ONE: OVERSTOCK +180%", size = 52, w = t.length * size * 0.6 + size * 1.3, x = cx, y = cy + R + 150;
      return <><path d={`M${star[0]},${star[1] + 46} L${x},${y - size * 0.95}`} stroke={POS} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="4 8" />
        <rect x={x - w / 2} y={y - size * 0.98} width={w} height={size * 1.45} rx={size * 0.72} fill={POS} />
        <text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={size} fill="#04140C">{t}</text></>; })()}</g>
    <HL x={70} y={560} s={420} fill="url(#mint)">19.6M</HL>
    <HL x={86} y={760} s={170} fill="#fff">CANDLES.</HL>
    <HL x={86} y={930} s={110} fill="#fff" >WHAT'S THE CATCH?</HL>
  </svg>; };

// wh_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "$810M" (the top 100's first half, sourced) + "IN 6 MONTHS."; right: a dense golden-angle
// field of wallets (illustrative of the 44,381) inside a tick ring, a mint orbit of 100 survivors, and ONE blazing outlier (the #1 wallet, +$179.3M, sourced) with rays.
const WhV1 = () => { const cx = 1470, cy = 500, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1300;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 16) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const orbit = Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return [cx + Math.cos(a) * 250, cy + Math.sin(a) * 250] as const; });
  const ox = cx + Math.cos(-0.95) * 250, oy = cy + Math.sin(-0.95) * 250;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="whg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 40, 120].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.2 + 1.5 * (1 - q)} fill="#E9FFF2" opacity={0.08 + 0.2 * (1 - q)} />)}
    <circle cx={cx} cy={cy} r={250} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={1.5} />
    {orbit.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={POS} opacity={0.85} />)}
    <circle cx={ox} cy={oy} r={170} fill="url(#whg)" />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const L = k % 2 ? 70 : 120; return <line key={k} x1={ox + Math.cos(a) * 44} y1={oy + Math.sin(a) * 44} x2={ox + Math.cos(a) * L} y2={oy + Math.sin(a) * L} stroke={POS} strokeOpacity={k % 2 ? 0.35 : 0.7} strokeWidth={2} />; })}
    {[96, 62, 38].map((rr, k) => <circle key={rr} cx={ox} cy={oy} r={rr} fill="none" stroke={POS} strokeOpacity={[0.25, 0.55, 0.95][k]} strokeWidth={[1.5, 2, 4][k]} />)}
    <circle cx={ox} cy={oy} r={18} fill="#E9FFF2" filter="url(#soft)" />
    <g><rect x={cx - 270} y={cy + R + 6} width={540} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 68} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={54} fill="#062014">ONE: +$179.3M</text></g>
    <HL x={70} y={560} s={400} fill="url(#mint)">$810M</HL>
    <HL x={84} y={760} s={150} fill="#fff">IN 6 MONTHS.</HL>
  </svg>; };

// bn_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "33.5%" (his rules, 4-market account 2020–2026, real costs, sourced) + "A YEAR." + the open question;
// right = the random twins as a dense golden-angle field (illustrative) inside a tick ring, a gold 20-day breakout staircase rising through it,
// and ONE blazing mint outlier called out: "ONE: BITCOIN" (sourced: the only market where random entries matched the breakout in < 5% of runs, 4.8%).
const BnV1 = () => { const cx = 1440, cy = 470, R = 390; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1200;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 14) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const r = rng(29); let v = 0; const px = Array.from({ length: 60 }, (_, i) => { v += (i < 18 ? 0 : 1.05) + (r() - 0.5) * 2.2; return v; });
  const X = (i: number) => cx - R * 0.78 + (i / 59) * R * 1.56, Y = (q: number) => cy + R * 0.42 - q * 9.2;
  const hi = px.map((_, i) => Math.max(...px.slice(Math.max(0, i - 12), Math.max(1, i))));
  const line = px.map((q, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(q).toFixed(1)}`).join(" ");
  const stair = hi.map((q, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(q).toFixed(1)} L${X(i + 1).toFixed(1)},${Y(q).toFixed(1)}`).join(" ");
  const ox = cx + R * 0.52, oy = cy - R * 0.5;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="bng" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.26} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 44, R * 0.5].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.3 + 1.5 * (1 - q)} fill={i % 7 === 3 ? NEG : "#E9FFF2"} opacity={(i % 7 === 3 ? 0.35 : 0.1) + 0.2 * (1 - q)} />)}
    <path d={stair} fill="none" stroke="#E9C77B" strokeWidth={2.5} strokeOpacity={0.9} />
    <path d={line} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" filter="url(#soft)" />
    <circle cx={ox} cy={oy} r={170} fill="url(#bng)" />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const L = k % 2 ? 70 : 120; return <line key={k} x1={ox + Math.cos(a) * 44} y1={oy + Math.sin(a) * 44} x2={ox + Math.cos(a) * L} y2={oy + Math.sin(a) * L} stroke={POS} strokeOpacity={k % 2 ? 0.35 : 0.7} strokeWidth={2} />; })}
    {[96, 62, 38].map((rr, k) => <circle key={rr} cx={ox} cy={oy} r={rr} fill="none" stroke={POS} strokeOpacity={[0.25, 0.55, 0.95][k]} strokeWidth={[1.5, 2, 4][k]} />)}
    <circle cx={ox} cy={oy} r={18} fill="#E9FFF2" filter="url(#soft)" />
    <g><rect x={cx - 250} y={cy + R + 10} width={500} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 72} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={54} fill="#062014">ONE: BITCOIN</text></g>
    <HL x={60} y={540} s={400} fill="url(#mint)">33.5%</HL>
    <HL x={76} y={730} s={150} fill="#fff">A YEAR.</HL>
    <HL x={80} y={900} s={110} fill="#fff">SKILL OR LUCK?</HL>
  </svg>; };

// bots_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "8/9" (the evolved population beat its random twin in 8 of the 9 unseen months of 2026, sourced)
// + "MONTHS" / "BEAT LUCK."; right = the population as a dense golden-angle swarm (illustrative of 37M) in a tick ring with a scattered mint elite,
// and ONE blazing mint core called out: "TOP 100: +$13,302" (sourced: top 100 bots, Jan–Sep 2026, vs twins +$1,573).
const BotsV1 = () => { const cx = 1440, cy = 470, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1400; const r = rng(37);
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 16) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R, r()] as const; });
  const ox = cx + R * 0.36, oy = cy - R * 0.34;
  const core = Array.from({ length: 100 }, (_, n) => { const rr = 54 * Math.sqrt((n + 0.5) / 100), a = n * ga; return [ox + Math.cos(a) * rr, oy + Math.sin(a) * rr] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="btg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.3} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 44, R * 0.5].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q, f], i) => { const el = f > 0.9; return <circle key={i} cx={x} cy={y} r={el ? 3.2 : 1.3 + 1.5 * (1 - q)} fill={el ? POS : "#E9FFF2"} opacity={el ? 0.75 : 0.1 + 0.2 * (1 - q)} />; })}
    <circle cx={ox} cy={oy} r={190} fill="url(#btg)" />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const L = k % 2 ? 100 : 150; return <line key={k} x1={ox + Math.cos(a) * 70} y1={oy + Math.sin(a) * 70} x2={ox + Math.cos(a) * L} y2={oy + Math.sin(a) * L} stroke={POS} strokeOpacity={k % 2 ? 0.35 : 0.7} strokeWidth={2} />; })}
    {[120, 88, 66].map((rr, k) => <circle key={rr} cx={ox} cy={oy} r={rr} fill="none" stroke={POS} strokeOpacity={[0.25, 0.55, 0.95][k]} strokeWidth={[1.5, 2, 4][k]} />)}
    {core.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#E9FFF2" />)}
    <circle cx={ox} cy={oy} r={60} fill="none" stroke="#E9FFF2" strokeWidth={2} filter="url(#soft)" />
    <g><rect x={cx - 330} y={cy + R + 10} width={660} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 72} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={54} fill="#062014">TOP 100: +$13,302</text></g>
    <HL x={60} y={560} s={440} fill="url(#mint)">8/9</HL>
    <HL x={76} y={750} s={150} fill="#fff">MONTHS</HL>
    <HL x={80} y={910} s={130} fill="#fff">BEAT LUCK.</HL>
  </svg>; };

// bots_v2 (sequel "TRADING BOTS 2.0: The BLUEPRINT"; v2 NOT run, so NO result number): headline "6 NEW / SENSES?" (the six data families the blueprint adds);
// right = the v1 population as a golden-angle swarm in a tick ring (illustrative), circled by 6 thin orbit rings, one sense glyph + label each
// (carry, positioning, volatility, Fed calendar, order flow, crypto); pill = a true design count "8 UPGRADES · 22 PAPERS" (context.md: 22 studies cited).
const BotsV2 = () => { const cx = 1505, cy = 450, R = 220; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 900;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 14) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const S = [["CARRY", -90], ["POSITIONING", -30], ["VOLATILITY", 30], ["ORDER FLOW", 90], ["FED CALENDAR", 150], ["CRYPTO", 210]] as const; const OR = 320;
  const glyph = (i: number) => { switch (i) {
    case 0: return <g><path d="M-30,10 Q0,-26 30,10" fill="none" stroke={POS} strokeWidth={4} /><path d="M-30,24 Q0,-6 30,24" fill="none" stroke="#fff" strokeWidth={3} strokeOpacity={0.8} /></g>;
    case 1: return <g><path d="M-26,0 A26,26 0 0 1 26,0" fill="none" stroke={POS} strokeWidth={4} /><path d="M-26,6 A26,26 0 0 0 26,6" fill="none" stroke="#fff" strokeWidth={3} strokeOpacity={0.8} /></g>;
    case 2: return <g><path d="M-32,0 C-20,-28 -10,28 0,0 S20,-28 32,0" fill="none" stroke={POS} strokeWidth={4} /><path d="M-32,-20 H32 M-32,20 H32" stroke="#fff" strokeWidth={2} strokeOpacity={0.5} strokeDasharray="4 5" /></g>;
    case 3: return <g><circle r={26} fill="none" stroke={POS} strokeWidth={4} />{Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 30} y1={Math.sin(a) * 30} x2={Math.cos(a) * 40} y2={Math.sin(a) * 40} stroke="#fff" strokeWidth={3} />; })}</g>;
    case 4: return <g>{[-18, -6, 6, 18].map((y, k) => <g key={k}><line x1={-4} x2={-4 - (30 - Math.abs(y))} y1={y} y2={y} stroke={POS} strokeWidth={4} /><line x1={4} x2={4 + (30 - Math.abs(y)) * 0.8} y1={y} y2={y} stroke="#fff" strokeWidth={4} strokeOpacity={0.8} /></g>)}</g>;
    default: return <g><path d="M0,-30 L26,-15 L26,15 L0,30 L-26,15 L-26,-15 Z" fill="none" stroke={POS} strokeWidth={4} /><path d="M0,-12 L10,-6 L10,6 L0,12 L-10,6 L-10,-6 Z" fill="none" stroke="#fff" strokeWidth={2.5} /></g>;
  } };
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="b2g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={OR + 80} fill="url(#b2g)" />
    {[OR, OR - 60, R + 40].map((rr, k) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={[0.28, 0.12, 0.16][k]} strokeWidth={1.5} strokeDasharray={k === 0 ? undefined : "2 10"} />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.5} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.3 + 1.6 * (1 - q)} fill="#E9FFF2" opacity={0.14 + 0.3 * (1 - q)} />)}
    {S.map(([L, deg], i) => { const a = (deg * Math.PI) / 180; const x = cx + Math.cos(a) * OR, y = cy + Math.sin(a) * OR; const ix = cx + Math.cos(a) * (R + 6), iy = cy + Math.sin(a) * (R + 6);
      const lx = x, ly = deg === -90 ? y - 74 : y + 96;
      return <g key={L}><line x1={ix} y1={iy} x2={x} y2={y} stroke={POS} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="3 6" />
        <circle cx={x} cy={y} r={58} fill="rgba(4,9,13,0.85)" stroke={POS} strokeWidth={3} filter="url(#soft)" />
        <g transform={`translate(${x},${y})`}>{glyph(i === 3 ? 4 : i === 4 ? 3 : i)}</g>
        <text x={lx} y={ly} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={28} fill="#fff" letterSpacing="0.04em">{L}</text></g>; })}
    <g><rect x={cx - 330} y={cy + OR + 150} width={660} height={86} rx={43} fill={POS} /><text x={cx} y={cy + OR + 208} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={50} fill="#062014">8 UPGRADES · 22 PAPERS</text></g>
    <HL x={60} y={500} s={330} fill="#fff">6 NEW</HL>
    <HL x={64} y={760} s={228} fill="url(#mint)">SENSES?</HL>
  </svg>; };

// opt_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "93%" (the 0DTE put spread won 92.9% of 1,951 trading days, sourced) + "WIN RATE." / "WHO PAYS YOU?";
// right = the 1,951 days as a golden-angle field in a tick ring, 92.9% lit mint (the rest dim, no coral), a thin coral toll gate at the core (who is paid),
// pill = the raw count "1,951 DAYS · REAL PRICES" (sourced: Sep 2016 – Oct 2026, real bid/ask every minute).
const OptV1 = () => { const cx = 1440, cy = 460, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1951; const r = rng(41);
  const ord = Array.from({ length: N }, (_, i) => [r(), i] as const).sort((a, b) => a[0] - b[0]); const lose = new Set(ord.slice(0, Math.round(N * 0.071)).map((p) => p[1]));
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 16) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="opg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 44, R * 0.5].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#opg)" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q], i) => lose.has(i) ? <circle key={i} cx={x} cy={y} r={2.2} fill="#fff" opacity={0.12} /> : <circle key={i} cx={x} cy={y} r={3.1 + 1.3 * (1 - q)} fill={POS} opacity={0.62 + 0.38 * (1 - q)} />)}
    <circle cx={cx} cy={cy} r={92} fill="rgba(4,9,13,0.85)" stroke={POS} strokeWidth={3} />
    <g transform={`translate(${cx},${cy + 8})`}><path d="M-44,34 V-26 M44,34 V-26" stroke={NEG} strokeWidth={5} strokeLinecap="round" /><path d="M-44,-6 L56,-30" stroke={NEG} strokeWidth={5} strokeLinecap="round" /><circle cx={-44} cy={-34} r={8} fill={NEG} /><line x1={-62} x2={62} y1={34} y2={34} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /></g>
    <g><rect x={cx - 345} y={cy + R + 14} width={690} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 76} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={52} fill="#062014">1,951 DAYS · REAL PRICES</text></g>
    <HL x={60} y={560} s={440} fill="url(#mint)">93%</HL>
    <HL x={76} y={750} s={150} fill="#fff">WIN RATE.</HL>
    <HL x={80} y={910} s={108} fill="#fff">WHO PAYS YOU?</HL>
  </svg>; };

// hft_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "207×" (≈207 Binance price jumps a day, sourced) + "A DAY." / "FREE MONEY?" (question, the script's own
// "closest thing to free money"); right = a 24-h clock ring with 207 mint jump ticks (count sourced, angles illustrative) around the edge geometry: Binance (gold) step
// jumps first, OKX (white) follows, the mint WINDOW between them; pill "+2.06 bps / TRADE" (sourced: gross per trade at 0 ms delay).
const HftV1 = () => { const cx = 1480, cy = 450, R = 380; const r = rng(207); const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1300;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 20) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const jumps = Array.from({ length: 207 }, () => [r() * Math.PI * 2, r()] as const);
  const x0 = cx - 280, x1 = cx + 280, xj = cx - 70, xf = cx + 50, lo = cy + 95, hi = cy - 95;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="hwg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.28} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 52, R * 0.5].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.5} />
    {jumps.map(([a, q], i) => { const L = 18 + 30 * q; return <line key={i} x1={cx + Math.cos(a) * (R + 8)} y1={cy + Math.sin(a) * (R + 8)} x2={cx + Math.cos(a) * (R + 8 + L)} y2={cy + Math.sin(a) * (R + 8 + L)} stroke={POS} strokeOpacity={0.45 + 0.5 * q} strokeWidth={2.2} />; })}
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.1 + 1.3 * (1 - q)} fill="#E9FFF2" opacity={0.06 + 0.14 * (1 - q)} />)}
    <circle cx={(xj + xf) / 2} cy={cy} r={230} fill="url(#hwg)" />
    <rect x={xj + 6} y={hi} width={xf - xj} height={lo - hi} fill={POS} fillOpacity={0.22} stroke={POS} strokeWidth={2} strokeOpacity={0.8} />
    <path d={`M${x0},${lo} L${xj},${lo} L${xj + 12},${hi} L${x1},${hi}`} fill="none" stroke="#E9C77B" strokeOpacity={0.18} strokeWidth={20} strokeLinejoin="round" />
    <path d={`M${x0},${lo} L${xj},${lo} L${xj + 12},${hi} L${x1},${hi}`} fill="none" stroke="#E9C77B" strokeWidth={6} strokeLinejoin="round" />
    <path d={`M${x0},${lo + 10} L${xf},${lo + 10} L${xf + 16},${hi + 10} L${x1},${hi + 10}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
    <text x={x1 - 4} y={hi - 22} textAnchor="end" fontFamily={display} fontWeight={600} fontSize={36} fill="#E9C77B">Binance</text>
    <text x={x1 - 4} y={hi + 64} textAnchor="end" fontFamily={display} fontWeight={600} fontSize={36} fill="#fff">OKX</text>
    <g><rect x={cx - 320} y={cy + R + 34} width={640} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 96} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={54} fill="#062014">+2.06 bps / TRADE</text></g>
    <HL x={60} y={560} s={400} fill="url(#mint)">207×</HL>
    <HL x={76} y={740} s={150} fill="#fff">A DAY.</HL>
    <HL x={80} y={905} s={126} fill="#fff">FREE MONEY?</HL>
  </svg>; };

// poly_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "72%" = of the active top-100 Polymarket wallets of 2024–25, 72% made money again in 2026 (sourced);
// right = the top 100 on an orbit TO SCALE: 47 mint (made money again), 18 white (still trading), 35 faint (inactive), over a neutral golden-angle wallet field.
const PolyV1 = () => { const cx = 1460, cy = 480, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1300;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 16) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const orbit = Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; return [cx + Math.cos(a) * 280, cy + Math.sin(a) * 280, i] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="pog" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.2} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 40, 150].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={1.2 + 1.4 * (1 - q)} fill="#E9FFF2" opacity={0.06 + 0.16 * (1 - q)} />)}
    <circle cx={cx} cy={cy} r={200} fill="url(#pog)" />
    <path d={`M${cx},${cy - 280} A280,280 0 0 1 ${cx + Math.cos(-Math.PI / 2 + 0.47 * Math.PI * 2) * 280},${cy + Math.sin(-Math.PI / 2 + 0.47 * Math.PI * 2) * 280}`} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={10} />
    {orbit.map(([x, y, i]) => i < 47 ? <circle key={i} cx={x} cy={y} r={7.5} fill={POS} /> : i < 65 ? <circle key={i} cx={x} cy={y} r={5.5} fill="#fff" opacity={0.85} /> : <circle key={i} cx={x} cy={y} r={5} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="2 3" />)}
    {[120, 80].map((rr, k) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke={POS} strokeOpacity={[0.3, 0.7][k]} strokeWidth={[1.5, 3][k]} />)}
    <circle cx={cx} cy={cy} r={16} fill="#E9FFF2" filter="url(#soft)" />
    <g><rect x={cx - 230} y={cy + R + 8} width={460} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 70} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={56} fill="#062014">47 OF 65</text></g>
    <HL x={60} y={560} s={400} fill="url(#mint)">72%</HL>
    <HL x={76} y={740} s={150} fill="#fff">WIN AGAIN.</HL>
    <HL x={80} y={905} s={126} fill="#fff">FOLLOW THEM?</HL>
  </svg>; };

// prop_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "63%" = five coin-flip prop accounts (Topstep rules, $900 swing, real costs), 63% of 1,000 simulated
// 14-year lives ended in profit (sourced). Right = 1,000 lives as a golden-angle field, 630 lit mint, around a thin luminous coin; pill "OF 1,000 LIVES IN PROFIT".
const PropV1 = () => { const cx = 1460, cy = 470, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1000; const r = rng(63);
  const ord = Array.from({ length: N }, (_, i) => [r(), i] as const).sort((a, b) => a[0] - b[0]); const dim = new Set(ord.slice(0, N - 630).map((p) => p[1]));
  const field = Array.from({ length: N }, (_, n) => { const rr = 150 + (R - 170) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="prg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.24} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[R + 44, 120].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#prg)" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {field.map(([x, y, q], i) => dim.has(i) ? <circle key={i} cx={x} cy={y} r={2.4} fill="#fff" opacity={0.14} /> : <circle key={i} cx={x} cy={y} r={3.6 + 1.2 * (1 - q)} fill={POS} opacity={0.7 + 0.3 * (1 - q)} />)}
    <ellipse cx={cx} cy={cy} rx={62} ry={112} fill="rgba(4,9,13,0.85)" stroke="#E9C77B" strokeOpacity={0.2} strokeWidth={16} />
    <ellipse cx={cx} cy={cy} rx={62} ry={112} fill="none" stroke="#E9C77B" strokeWidth={4} />
    <ellipse cx={cx} cy={cy} rx={46} ry={86} fill="none" stroke="#E9C77B" strokeOpacity={0.55} strokeWidth={2} />
    <text x={cx} y={cy + 26} textAnchor="middle" fontFamily={display} fontWeight={400} fontSize={72} fill="#E9C77B" transform={`translate(${cx * 0.35},0) scale(0.65,1)`}>H</text>
    <g><rect x={cx - 360} y={cy + R + 24} width={720} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 86} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={52} fill="#062014">OF 1,000 LIVES IN PROFIT</text></g>
    <HL x={60} y={560} s={440} fill="url(#mint)">63%</HL>
    <HL x={76} y={750} s={150} fill="#fff">ZERO EDGE.</HL>
    <HL x={80} y={910} s={126} fill="#fff">HOW?</HL>
  </svg>; };

// knew_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "41 HOURS" = Polymarket priced the Feb 2026 Iran strike while oil futures were closed for 41 hours (sourced);
// right = the week as a ring: mint outer ring = Polymarket (always open), white inner arc = futures open, coral wedge = the 41 closed hours from Sat 1:10 am to the Sunday open; pill 35% → 98% in 50 min (sourced).
const KnewV1 = () => { const cx = 1440, cy = 470, R = 380; const f = (h: number) => -Math.PI / 2 + (h / 168) * Math.PI * 2;
  const P = (h: number, r: number) => [cx + Math.cos(f(h)) * r, cy + Math.sin(f(h)) * r] as const;
  const A = (h0: number, h1: number, r: number) => { const [x0, y0] = P(h0, r), [x1, y1] = P(h1, r); return `M${x0},${y0} A${r},${r} 0 ${h1 - h0 > 84 ? 1 : 0} 1 ${x1},${y1}`; };
  const ri = 290, fri = 4 * 24 + 17, sat = 5 * 24 + 1 + 10 / 60, sun = 6 * 24 + 18;
  const W = (h0: number, h1: number, r: number) => { const [x0, y0] = P(h0, r), [x1, y1] = P(h1, r); return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1} Z`; };
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]; const hand = P(sat, ri);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="kng" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.2} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 130} fill="url(#kng)" />
    <circle cx={cx} cy={cy} r={R + 40} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <Ticks cx={cx} cy={cy} r={R + 24} n={168} o={0.5} />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#4FD08C" strokeOpacity={0.2} strokeWidth={18} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#A6EBC5" strokeWidth={5} filter="url(#soft)" />
    {[0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = P(k * 28 + 6, R); return <circle key={k} cx={x} cy={y} r={9} fill="#E9FFF2" />; })}
    <path d={A(0.01, fri, ri)} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={3} />
    <path d={A(sun, 167.99, ri)} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={3} />
    <path d={W(fri, sat, ri)} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeOpacity={0.35} strokeWidth={1.5} />
    <path d={W(sat, sun, ri)} fill={NEG} fillOpacity={0.22} stroke={NEG} strokeWidth={3} />
    <path d={A(sat, sun, ri)} fill="none" stroke={NEG} strokeWidth={7} strokeDasharray="14 10" />
    {days.map((d, i) => { const [x, y] = P((i + 0.5) * 24, R - 52); return <text key={d} x={x} y={y + 12} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={34} fill={i >= 5 ? "#F2D3BE" : "rgba(255,255,255,0.55)"}>{d}</text>; })}
    <line x1={cx} y1={cy} x2={hand[0]} y2={hand[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={hand[0]} cy={hand[1]} r={16} fill="#fff" filter="url(#soft)" /><circle cx={cx} cy={cy} r={12} fill="#fff" />
    <g><rect x={cx - 330} y={cy + R + 40} width={660} height={96} rx={48} fill={POS} /><text x={cx} y={cy + R + 104} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={56} fill="#062014">35% → 98% IN 50 MIN</text></g>
    <HL x={50} y={490} s={460} fill="url(#mint)">41</HL>
    <HL x={70} y={680} s={150} fill="url(#mint)">HOURS</HL>
    <HL x={76} y={830} s={140} fill="#fff">EARLY.</HL>
    <HL x={80} y={975} s={112} fill="#fff">TRADE IT?</HL>
  </svg>; };

// prop options A–E (user 2026-11-29 asked for thumbnail alternatives; all numbers from queue/items/Y8Y_fjHFJoM/numbers.md)
const MPill: React.FC<{ x: number; y: number; s: string; size?: number }> = ({ x, y, s, size = 50 }) => { const w = s.length * size * 0.6 + size * 1.5;
  return <g><rect x={x - w / 2} y={y - size * 1.15} width={w} height={size * 1.75} rx={size * 0.88} fill={POS} /><text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={size} fill="#062014">{s}</text></g>; };
const PropA = () => { const cx = 1440, cy = 470, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 60; const r = rng(87);
  const ord = Array.from({ length: N }, (_, i) => [r(), i] as const).sort((a, b) => a[0] - b[0]); const dim = new Set(ord.slice(0, N - 52).map((p) => p[1]));
  const pts = Array.from({ length: N }, (_, n) => { const rr = R * 0.88 * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {[R * 0.66, R * 0.33].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    {pts.map(([x, y], i) => dim.has(i) ? <circle key={i} cx={x} cy={y} r={14} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2.5} /> : <g key={i}><circle cx={x} cy={y} r={32} fill={POS} opacity={0.16} /><circle cx={x} cy={y} r={15} fill={POS} filter="url(#soft)" /></g>)}
    <MPill x={cx} y={cy + R + 84} s="NASDAQ · 60 COIN FLIPS" size={44} />
    <HL x={60} y={560} s={440} fill="url(#mint)">87%</HL>
    <HL x={76} y={745} s={112} fill="#fff">OF COIN FLIPS</HL>
    <HL x={80} y={880} s={112} fill="url(#mint)">MADE MONEY</HL>
  </svg>; };
const PropB = () => { const cx = 1440, cy = 470;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[1, 2, 3, 4, 5].map((k) => <circle key={k} cx={cx} cy={cy} r={170 + k * 58} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 10" />)}
    {Array.from({ length: 44 }, (_, i) => { const a = i * 0.97 + 0.3; const d = 250 + ((i * 53) % 280); const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; const ry = 7 + 15 * Math.abs(Math.cos(i * 1.7));
      return <ellipse key={i} cx={x} cy={y} rx={17} ry={ry} fill="none" stroke={POS} strokeWidth={3.5} opacity={0.95 - (d - 250) / 420} filter="url(#soft)" />; })}
    <circle cx={cx} cy={cy} r={200} fill="rgba(4,9,13,0.75)" />
    <circle cx={cx} cy={cy} r={200} fill="none" stroke="#E9C77B" strokeOpacity={0.25} strokeWidth={22} />
    <circle cx={cx} cy={cy} r={200} fill="none" stroke="#E9C77B" strokeWidth={6} filter="url(#soft)" />
    <circle cx={cx} cy={cy} r={158} fill="none" stroke="#E9C77B" strokeOpacity={0.55} strokeWidth={3} />
    <text x={cx} y={cy + 72} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={210} fill="#E9C77B">$</text>
    <MPill x={cx} y={cy + 400} s="63% OF 1,000 LIVES IN PROFIT" size={46} />
    <HL x={60} y={400} s={230} fill="#fff">A COIN</HL>
    <HL x={60} y={630} s={230} fill="#fff">GOT</HL>
    <HL x={56} y={900} s={290} fill="url(#mint)">PAID.</HL>
  </svg>; };
const PropC = () => { const r = rng(21); const x0 = 1010, x1 = 1850, yc = 480; const P = 100, S = 46; const SHOW = 64;
  const paths = Array.from({ length: P }, () => { let y = 0; const q = [0]; for (let i = 0; i < S; i++) { y += (r() - 0.5) * 68; q.push(y); } return q; });
  const ends = paths.map((p) => p[S]).slice().sort((a, b) => a - b); const thr = (ends[36] + ends[37]) / 2; const sy = (v: number) => yc - v * 1.1;
  const d = (p: number[]) => p.map((v, i) => `${i ? "L" : "M"}${(x0 + (i / S) * (x1 - x0)).toFixed(1)},${sy(v).toFixed(1)}`).join("");
  return <svg width={1920} height={1080}><Grads /><Soft />
    {paths.filter((p) => p[S] <= thr).slice(0, 24).map((p, i) => <path key={i} d={d(p)} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={2} />)}
    {paths.filter((p) => p[S] > thr).slice(0, 40).map((p, i) => <path key={i} d={d(p)} fill="none" stroke={POS} strokeOpacity={0.85} strokeWidth={3.5} filter="url(#soft)" />)}
    <line x1={x0} y1={sy(thr)} x2={x1} y2={sy(thr)} stroke="#E9C77B" strokeWidth={3} strokeDasharray="14 12" />
    <circle cx={x0} cy={yc} r={14} fill="#fff" /><circle cx={x0} cy={yc} r={34} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    <LPill x={1700} y={sy(thr) + 74} s="PAYOUT LINE" size={38} />
    <MPill x={1395} y={985} s="63 OF 100 LIVES GET PAID" size={44} />
    <HL x={60} y={410} s={180} fill="#fff">RANDOM</HL>
    <HL x={60} y={610} s={180} fill="#fff">TRADERS</HL>
    <HL x={60} y={820} s={160} fill="url(#mint)">GET PAID.</HL>
  </svg>; };
const PropD = () => { const ax0 = 980, ax1 = 1850, ay0 = 880, kx = 1320, ky = 760, ex = 1800, ey = 250;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 9 * 14 }, (_, i) => <circle key={i} cx={ax0 + 40 + (i % 14) * 62} cy={ay0 - 40 - Math.floor(i / 14) * 78} r={2.4} fill="#fff" opacity={0.14} />)}
    <line x1={ax0} y1={ay0} x2={ax1} y2={ay0} stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />
    <line x1={ax0} y1={ay0} x2={ax0} y2={170} stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />
    <line x1={ax0 + 36} y1={ky} x2={kx} y2={ky} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    <line x1={kx} y1={ky} x2={ex} y2={ey} stroke={POS} strokeWidth={9} strokeLinecap="round" filter="url(#soft)" />
    <line x1={kx} y1={ky} x2={kx} y2={ay0} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 10" />
    <circle cx={kx} cy={ky} r={15} fill="#fff" /><circle cx={kx} cy={ky} r={36} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <circle cx={ex} cy={ey} r={20} fill="#E9FFF2" filter="url(#soft)" />{[48, 80].map((rr) => <circle key={rr} cx={ex} cy={ey} r={rr} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={2} />)}
    <LPill x={1150} y={ky - 40} s="$49 / MONTH" size={40} />
    <MPill x={1560} y={190} s="PAYOUTS UP TO $2,000" size={46} />
    <HL x={60} y={400} s={170} fill="#fff">THE PROP</HL>
    <HL x={60} y={575} s={170} fill="#fff">FIRM</HL>
    <HL x={56} y={840} s={250} fill="url(#mint)">TRICK.</HL>
  </svg>; };
const PropE = () => { const cx = 1440;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={330} r={270} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={330} r={176} fill="rgba(4,9,13,0.8)" /><circle cx={cx} cy={330} r={176} fill="none" stroke="#E9C77B" strokeOpacity={0.25} strokeWidth={20} />
    <circle cx={cx} cy={330} r={176} fill="none" stroke="#E9C77B" strokeWidth={6} filter="url(#soft)" /><circle cx={cx} cy={330} r={138} fill="none" stroke="#E9C77B" strokeOpacity={0.55} strokeWidth={3} />
    <text x={cx} y={376} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={118} fill="#E9C77B">63%</text>
    <line x1={cx} y1={532} x2={cx} y2={610} stroke={POS} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" /><path d={`M${cx - 20},560 L${cx},532 L${cx + 20},560`} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={cx - 130 + (i % 3) * 130} cy={680 + Math.floor(i / 3) * 110} r={40} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} />)}
    <LPill x={cx} y={1010} s="9 MIXED IN 1 ACCOUNT" size={38} />
    <HL x={60} y={400} s={230} fill="#fff">A COIN</HL>
    <HL x={60} y={640} s={230} fill="url(#mint)">BEATS</HL>
    <HL x={64} y={820} s={118} fill="#fff">9 STRATEGIES.</HL>
  </svg>; };

// poly options T1–T5 (user 2026-11-29 asked for alternatives; numbers from queue/items/ltRhScHzdB4/numbers.md)
const PolyT1 = () => { const x1 = 1150, y1 = 800, x2 = 1700, y2 = 290;
  const path = `M${x1},${y1} C${x1 + 20},${y1 - 360} ${x2 - 420},${y2 + 40} ${x2},${y2}`;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 10 * 14 }, (_, i) => <circle key={i} cx={1000 + (i % 14) * 64} cy={170 + Math.floor(i / 14) * 78} r={2.4} fill="#fff" opacity={0.13} />)}
    <path d={path} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={26} strokeLinecap="round" />
    <path d={path} fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" filter="url(#soft)" />
    <path d={path} fill="none" stroke="#E9FFF2" strokeWidth={3} strokeDasharray="2 16" strokeLinecap="round" />
    <circle cx={x1} cy={y1} r={26} fill="#fff" /><circle cx={x1} cy={y1} r={52} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    <LPill x={x1} y={y1 + 112} s="$103K" size={44} />
    <circle cx={x2} cy={y2} r={42} fill="#E9FFF2" filter="url(#soft)" />{[84, 130, 180].map((rr, i) => <circle key={rr} cx={x2} cy={y2} r={rr} fill="none" stroke={POS} strokeOpacity={0.5 - i * 0.14} strokeWidth={2} />)}
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <line key={i} x1={x2 + Math.cos(a) * 60} y1={y2 + Math.sin(a) * 60} x2={x2 + Math.cos(a) * 200} y2={y2 + Math.sin(a) * 200} stroke={POS} strokeOpacity={0.4} strokeWidth={2.5} />; })}
    <MPill x={1610} y={1012} s="ONE POLYMARKET WALLET" size={42} />
    <HL x={60} y={500} s={270} fill="url(#mint)">$726K</HL>
    <HL x={64} y={690} s={125} fill="#fff">FROM $103K.</HL>
    <HL x={64} y={830} s={125} fill="url(#mint)">ONE BET.</HL>
  </svg>; };
const PolyT2 = () => { const cx = 1440, cy = 480, R = 370; const r = rng(154); const ga = Math.PI * (3 - Math.sqrt(5));
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 40} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 150 }, (_, i) => { const a = (i / 150) * Math.PI * 2 - Math.PI / 2; const h = 30 + Math.pow(r(), 2.2) * 105 + 28 * Math.sin(i / 9); const x1 = cx + Math.cos(a) * (R + 12), y1 = cy + Math.sin(a) * (R + 12), x2 = cx + Math.cos(a) * (R + 12 + h), y2 = cy + Math.sin(a) * (R + 12 + h);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={POS} strokeOpacity={0.9} strokeWidth={3.4} strokeLinecap="round" />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.5} />
    {Array.from({ length: 1400 }, (_, n) => { const rr = (R - 24) * Math.sqrt((n + 0.5) / 1400), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.2 + 1.6 * (1 - rr / R)} fill={POS} opacity={0.18 + 0.5 * (1 - rr / R)} />; })}
    <circle cx={cx} cy={cy} r={22} fill="#E9FFF2" filter="url(#soft)" /><circle cx={cx} cy={cy} r={58} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2.5} />
    <MPill x={cx} y={cy + R + 140} s="SWISSTONY · #2 ALL-TIME" size={46} />
    <HL x={56} y={500} s={250} fill="url(#mint)">$15.4M</HL>
    <HL x={64} y={690} s={150} fill="#fff">IN 2026.</HL>
    <HL x={64} y={850} s={125} fill="url(#mint)">ONE WALLET.</HL>
  </svg>; };
const PolyT3 = () => { const cx = 1440, cy = 480, R = 340; const ang = (t: number) => -Math.PI / 2 + (t / 60) * Math.PI * 2; const px = (t: number, rr: number) => [cx + Math.cos(ang(t)) * rr, cy + Math.sin(ang(t)) * rr] as const;
  const arc = Array.from({ length: 41 }, (_, i) => px((i / 40) * 10, R - 14)); const d = arc.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");
  const tip = px(10, R - 14);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 60} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.42} strokeWidth={2} />
    {Array.from({ length: 60 }, (_, i) => { const L = i % 5 ? 14 : 30; const [x1, y1] = px(i, R), [x2, y2] = px(i, R - L); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity={i % 5 ? 0.3 : 0.75} strokeWidth={i % 5 ? 2 : 3.5} />; })}
    <path d={d} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={34} strokeLinecap="round" /><path d={d} fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" filter="url(#soft)" />
    <line x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cx={cx} cy={cy} r={16} fill="#fff" />
    <circle cx={tip[0]} cy={tip[1]} r={20} fill="#E9FFF2" filter="url(#soft)" />
    <text x={cx} y={cy + 190} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={150} fill="#E9C77B">10s</text>
    <LPill x={cx} y={cy + R + 120} s="10 SECONDS LATE · BEST CASE" size={42} />
    <HL x={56} y={520} s={300} fill="url(#mint)">$1.5M</HL>
    <HL x={64} y={690} s={150} fill="#fff">COPYING</HL>
    <HL x={64} y={840} s={150} fill="url(#mint)">A WHALE.</HL>
  </svg>; };
const PolyT4 = () => { const cx = 1440, cy = 470, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1900; const r = rng(75);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="plg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 110} fill="url(#plg)" /><circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {Array.from({ length: N }, (_, n) => { const rr = (R - 14) * Math.sqrt((n + 0.5) / N), a = n * ga; const hot = r() < 0.09; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={hot ? 5.2 : 2.6} fill={hot ? "#E9FFF2" : POS} opacity={hot ? 0.95 : 0.3 + 0.35 * (1 - rr / R)} />; })}
    <MPill x={cx} y={cy + R + 96} s="2.76M WALLETS · 459M FILLS" size={44} />
    <HL x={50} y={580} s={400} fill="url(#mint)">$75B</HL>
    <HL x={64} y={745} s={150} fill="#fff">OF BETS</HL>
    <HL x={64} y={895} s={150} fill="url(#mint)">ANALYZED.</HL>
  </svg>; };
const PolyT5 = () => { const cx = 1440, cy = 470, R = 400; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 65;
  const pts = Array.from({ length: N }, (_, n) => { const rr = 70 + (R - 100) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {[R * 0.66, R * 0.33].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    {pts.map(([x, y], i) => i < 47 ? <g key={i}><circle cx={x} cy={y} r={30} fill={POS} opacity={0.16} /><circle cx={x} cy={y} r={14} fill={POS} filter="url(#soft)" /></g> : <circle key={i} cx={x} cy={y} r={13} fill="none" stroke="#fff" strokeOpacity={0.32} strokeWidth={2.5} />)}
    <circle cx={cx} cy={cy} r={20} fill="#E9FFF2" filter="url(#soft)" />
    <MPill x={cx} y={cy + R + 96} s="47 OF 65 WON AGAIN" size={46} />
    <HL x={56} y={560} s={440} fill="url(#mint)">72%</HL>
    <HL x={64} y={725} s={125} fill="#fff">OF THE BEST</HL>
    <HL x={64} y={865} s={125} fill="url(#mint)">WIN AGAIN.</HL>
  </svg>; };

// bots options T1–T5 (user 2026-11-30: title stays "I Bred 37 MILLION Trading Bots", thumbnail redone, clickbait; numbers from queue/items/Fluh6dX61qc/numbers.md)
const BotsT1 = () => { const base = 860, h1 = 540, h2 = Math.max(9, Math.round(540 * 93 / 5726));
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 9 * 14 }, (_, i) => <circle key={i} cx={1010 + (i % 14) * 62} cy={170 + Math.floor(i / 14) * 78} r={2.4} fill="#fff" opacity={0.12} />)}
    <line x1={1000} y1={base} x2={1840} y2={base} stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />
    <rect x={1150} y={base - h1} width={220} height={h1} rx={10} fill={POS} opacity={0.18} /><rect x={1150} y={base - h1} width={220} height={h1} rx={10} fill="none" stroke={POS} strokeWidth={5} filter="url(#soft)" />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={1160} y1={base - 20 - i * 38} x2={1360} y2={base - 20 - i * 38} stroke={POS} strokeOpacity={0.35} strokeWidth={2} />)}
    <rect x={1560} y={base - h2} width={220} height={h2} rx={4} fill="#fff" opacity={0.9} />
    <circle cx={1260} cy={base - h1} r={16} fill="#E9FFF2" filter="url(#soft)" />{[44, 76].map((rr) => <circle key={rr} cx={1260} cy={base - h1} r={rr} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} />)}
    <LPill x={1260} y={base + 80} s="AVERAGE BOT" size={36} /><LPill x={1670} y={base + 80} s="RANDOM TWIN" size={36} />
    <MPill x={1420} y={1030} s="UNSEEN 2026 · 9 MONTHS" size={38} />
    <HL x={56} y={480} s={250} fill="url(#mint)">$5,726</HL>
    <HL x={64} y={655} s={150} fill="#fff">VS $93.</HL>
    <HL x={64} y={810} s={125} fill="url(#mint)">RANDOM BOTS.</HL>
  </svg>; };
const BotsT2 = () => { const gx = 1060, gy = 170, sp = 74;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="btg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={gx + 4.5 * sp} cy={gy + 4.5 * sp} rx={520} ry={470} fill="url(#btg)" />
    {Array.from({ length: 100 }, (_, i) => { const x = gx + (i % 10) * sp, y = gy + Math.floor(i / 10) * sp; const top = i === 0;
      return <g key={i}><circle cx={x} cy={y} r={top ? 30 : 24} fill={POS} opacity={top ? 0.3 : 0.14} /><circle cx={x} cy={y} r={top ? 18 : 12} fill={top ? "#E9FFF2" : POS} filter="url(#soft)" /></g>; })}
    <MPill x={1430} y={1000} s="VS $1,573 · RANDOM TWINS" size={42} />
    <HL x={50} y={470} s={230} fill="url(#mint)">$13,302</HL>
    <HL x={64} y={655} s={170} fill="#fff">TOP 100</HL>
    <HL x={64} y={825} s={170} fill="url(#mint)">BOTS.</HL>
  </svg>; };
const BotsT3 = () => { const ox = 1020, oy = 560, ex = 1740;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 9 * 13 }, (_, i) => <circle key={i} cx={ox + (i % 13) * 62} cy={170 + Math.floor(i / 13) * 88} r={2.4} fill="#fff" opacity={0.12} />)}
    <line x1={ox} y1={oy} x2={1840} y2={oy} stroke="#fff" strokeOpacity={0.3} strokeWidth={2} strokeDasharray="8 10" />
    <path d={`M${ox},${oy} C${ox + 260},${oy - 20} ${ex - 380},${oy - 140} ${ex},${oy - 270}`} fill="none" stroke={POS} strokeWidth={9} strokeLinecap="round" filter="url(#soft)" />
    <path d={`M${ox},${oy} C${ox + 260},${oy + 10} ${ex - 380},${oy + 60} ${ex},${oy + 110}`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" />
    <line x1={ex + 60} y1={oy - 270} x2={ex + 60} y2={oy + 110} stroke="#E9C77B" strokeWidth={4} strokeDasharray="4 10" />
    {[oy - 270, oy + 110].map((y) => <line key={y} x1={ex + 40} y1={y} x2={ex + 80} y2={y} stroke="#E9C77B" strokeWidth={4} />)}
    <circle cx={ex} cy={oy - 270} r={20} fill="#E9FFF2" filter="url(#soft)" /><circle cx={ex} cy={oy + 110} r={14} fill="#fff" /><circle cx={ox} cy={oy} r={14} fill="#fff" />
    <LPill x={1320} y={310} s="EVOLVED +$239/MO" size={38} /><LPill x={1320} y={820} s="RANDOM −$128/MO" size={38} />
    <MPill x={1430} y={1000} s="≈ 1 IN 50 IT'S LUCK" size={42} />
    <HL x={56} y={500} s={300} fill="url(#mint)">+$368</HL>
    <HL x={64} y={665} s={150} fill="#fff">A MONTH</HL>
    <HL x={64} y={815} s={150} fill="url(#mint)">OF TIMING.</HL>
  </svg>; };
const BotsT4 = () => { const segs: [number, number, number, number, number, boolean][] = []; const lin = [1, 0, 1, 1, 0, 1, 0]; const rr = rng(2022);
  const grow = (x: number, y: number, a: number, len: number, d: number, on: boolean) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; segs.push([x, y, x2, y2, d, on]); if (d >= 7) return;
    [0, 1].forEach((k) => { const na = a + (k ? 1 : -1) * (0.30 + rr() * 0.16); grow(x2, y2, na, len * 0.8, d + 1, on && lin[d] === k); }); };
  grow(1420, 900, -Math.PI / 2, 170, 0, true);
  return <svg width={1920} height={1080}><Grads /><Soft />
    {segs.map(([x1, y1, x2, y2, d, on], i) => !on && <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity={0.12 + (d / 7) * 0.2} strokeWidth={Math.max(1.4, 4.2 - d * 0.5)} strokeLinecap="round" />)}
    {segs.map(([x1, y1, x2, y2, d, on], i) => on && <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={POS} strokeWidth={Math.max(3, 9 - d)} strokeLinecap="round" filter={d > 0 ? "url(#soft)" : undefined} />)}
    {segs.filter((s) => s[4] === 7).map((s, i) => <circle key={i} cx={s[2]} cy={s[3]} r={s[5] ? 12 : 3.2} fill={s[5] ? "#E9FFF2" : "#fff"} opacity={s[5] ? 1 : 0.4} filter={s[5] ? "url(#soft)" : undefined} />)}
    <circle cx={1420} cy={900} r={14} fill="#fff" />
    <MPill x={1430} y={1030} s="AVERAGE BOT · 2022" size={40} />
    <HL x={50} y={450} s={200} fill="url(#mint)">+$10,521</HL>
    <HL x={64} y={640} s={170} fill="#fff">PER BOT.</HL>
    <HL x={64} y={810} s={170} fill="url(#mint)">ONE YEAR.</HL>
  </svg>; };
const BotsT5 = () => { const cx = 1440, cy = 500, R = 340; const days = ["M", "T", "W", "T", "F", "S", "S"]; const a = (i: number) => -Math.PI / 2 + (i / 7) * Math.PI * 2; const pt = (i: number, rr: number) => [cx + Math.cos(i * Math.PI * 2 / 7 - Math.PI / 2) * rr, cy + Math.sin(i * Math.PI * 2 / 7 - Math.PI / 2) * rr] as const;
  const arc = (i: number, rr: number) => { const a0 = a(i) + 0.08, a1 = a(i + 1) - 0.08; const [x0, y0] = [cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr], [x1, y1] = [cx + Math.cos(a1) * rr, cy + Math.sin(a1) * rr]; return `M${x0.toFixed(1)},${y0.toFixed(1)} A${rr},${rr} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 70} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R - 70} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {days.map((d, i) => i === 3 ? <g key={i}><path d={arc(i, R)} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} strokeLinecap="round" strokeDasharray="4 22" /></g> : <g key={i}><path d={arc(i, R)} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={40} strokeLinecap="round" /><path d={arc(i, R)} fill="none" stroke={POS} strokeWidth={14} strokeLinecap="round" filter="url(#soft)" /></g>)}
    {days.map((d, i) => { const [x, y] = pt(i + 0.5, R - 105); return <text key={i} x={x} y={y + 20} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={i === 3 ? 72 : 56} fill={i === 3 ? "#fff" : POS}>{d}</text>; })}
    {(() => { const [mx, my] = pt(3.5, R); return <g stroke="#fff" strokeWidth={9} strokeLinecap="round"><line x1={mx - 34} y1={my - 34} x2={mx + 34} y2={my + 34} /><line x1={mx - 34} y1={my + 34} x2={mx + 34} y2={my - 34} /></g>; })()}
    <circle cx={cx} cy={cy} r={20} fill="#E9FFF2" filter="url(#soft)" />
    <MPill x={cx} y={1000} s="THE RULE A BOT EVOLVED" size={44} />
    <HL x={56} y={430} s={240} fill="url(#mint)">NEVER</HL>
    <HL x={64} y={630} s={170} fill="#fff">TRADE ON</HL>
    <HL x={64} y={810} s={170} fill="#fff">THURSDAY.</HL>
  </svg>; };

// legends_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "10.6×" (copying Michael Burry's 13Fs, Q3 2016 – Q2 2026, turned $1 into 10.6×, sourced; S&P 3.1×)
// + "YOUR MONEY." / "WHO IS HE?"; right = the 25 legends as 25 tick-rings on one orbit (24 dim) around a phyllotaxis field of the 200 random luck-test copies,
// ONE mint ring breaking out of its (dashed) orbit slot, mint pill "ONE KEPT WINNING" (sourced: the only legend top in both halves).
const LegendsV1 = () => { const cx = 1460, cy = 470, R = 320; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 200;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 110) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R] as const; });
  const hi = 3; const ang = (i: number) => -Math.PI / 2 + (i / 25) * Math.PI * 2; const pos = (i: number, r = R) => [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r] as const;
  const [sx, sy] = pos(hi); const [ox, oy] = pos(hi, R + 120);
  return <svg width={1920} height={1080}><Grads />
    {[R + 60, R - 100].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R - 110} n={120} o={0.5} />
    {field.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={2 + 1.6 * (1 - q)} fill="#E9FFF2" opacity={0.14 + 0.22 * (1 - q)} />)}
    {Array.from({ length: 25 }, (_, i) => { const [x, y] = pos(i); if (i === hi) return <circle key={i} cx={x} cy={y} r={18} fill="none" stroke={POS} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="4 6" />;
      return <g key={i}><circle cx={x} cy={y} r={18} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} /><circle cx={x} cy={y} r={4} fill="#fff" opacity={0.5} /></g>; })}
    <line x1={cx} y1={cy} x2={ox} y2={oy} stroke={POS} strokeWidth={3} strokeOpacity={0.85} />
    {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const L = k % 2 ? 74 : 96; return <line key={k} x1={ox + Math.cos(a) * 58} y1={oy + Math.sin(a) * 58} x2={ox + Math.cos(a) * L} y2={oy + Math.sin(a) * L} stroke={POS} strokeOpacity={k % 2 ? 0.45 : 0.85} strokeWidth={2.5} />; })}
    {[52, 38].map((rr, k) => <circle key={rr} cx={ox} cy={oy} r={rr} fill={k === 1 ? "rgba(4,9,13,0.85)" : "none"} stroke={POS} strokeOpacity={[0.55, 1][k]} strokeWidth={[2, 5][k]} />)}
    <circle cx={ox} cy={oy} r={13} fill="#E9FFF2" />
    <circle cx={cx} cy={cy} r={10} fill={POS} />
    <g><rect x={cx - 300} y={cy + R + 70} width={600} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 132} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={52} fill="#062014">ONE KEPT WINNING</text></g>
    <HL x={56} y={560} s={400} fill="url(#mint)">10.6×</HL>
    <HL x={72} y={750} s={150} fill="#fff">YOUR MONEY.</HL>
    <HL x={76} y={910} s={130} fill="#fff">WHO IS HE?</HL>
  </svg>; };

// trump_v1 (NO NEGATIVE PACKAGING + IMPACT PSYCHOLOGY): giant "+$41,575" = 1 Nasdaq future bought at the Apr 9, 2025 9:37 am post, held to the close (source numbers.md);
// right = a dense phyllotaxis field of posts with ONE blazing mint post + rings, pill "APR 9 · 9:37 AM" (sourced). Title carries "12,045"; headline does not repeat it.
const TrumpV1 = () => { const cx = 1470, cy = 290, R = 240; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 700; const hx = cx + 120, hy = cy - 90;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="tpg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.28} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={hx} cy={hy} r={260} fill="url(#tpg)" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R + 18} n={120} o={0.45} />
    {Array.from({ length: N }, (_, n) => { const rr = (R - 14) * Math.sqrt((n + 0.5) / N), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={3.2} fill="#fff" opacity={0.18 + 0.22 * (1 - rr / R)} />; })}
    {[46, 84, 130].map((rr, i) => <circle key={rr} cx={hx} cy={hy} r={rr} fill="none" stroke="#A6EBC5" strokeOpacity={0.75 - i * 0.22} strokeWidth={3 - i * 0.6} />)}
    <circle cx={hx} cy={hy} r={24} fill="#E9FFF2" filter="url(#soft)" />
    <line x1={hx} y1={hy} x2={hx + 200} y2={hy - 150} stroke="#A6EBC5" strokeWidth={2.5} strokeDasharray="4 8" />
    <MPill x={1470} y={cy + R + 80} s="APR 9 · 9:37 AM" size={46} />
    <HL x={70} y={250} s={150} fill="#fff">ONE POST.</HL>
    <HL x={74} y={400} s={118} fill="#fff">ONE AFTERNOON.</HL>
    <HL x={40} y={990} s={420} fill="url(#mint)">+$41,575</HL>
  </svg>; };

// knew options T1–T6 (user 2026-12-02: asked for 6 title+thumbnail options; all numbers from queue/items/n5W1iyacCNg/numbers.md)
const KnewT1 = () => { const cx = 1440, cy = 470, R = 390; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 529;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="kg1" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.26} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#kg1)" /><circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {Array.from({ length: N }, (_, n) => { const rr = (R - 18) * Math.sqrt((n + 0.5) / N), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={4.4 - 1.6 * (rr / R)} fill={POS} opacity={0.35 + 0.6 * (1 - rr / R)} />; })}
    <circle cx={cx} cy={cy} r={26} fill="#E9FFF2" filter="url(#soft)" />{[64, 100].map((rr, i) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.5 - i * 0.2} strokeWidth={2.5} />)}
    <MPill x={cx} y={cy + R + 96} s="US STRIKES IRAN?" size={50} />
    <HL x={56} y={500} s={300} fill="url(#mint)">$529M</HL>
    <HL x={64} y={670} s={140} fill="#fff">ON ONE</HL>
    <HL x={64} y={820} s={140} fill="url(#mint)">QUESTION.</HL>
  </svg>; };
const KnewT2 = () => { const px = [1010, 1130, 1610], py = [659, 355, 224]; const d = `M${px[0]},${py[0]} C${px[0] + 60},${py[0] - 40} ${px[1] - 80},${py[1] + 30} ${px[1]},${py[1]} S${px[2] - 200},${py[2] + 10} ${px[2]},${py[2]} L1850,${py[2]}`;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 8 * 14 }, (_, i) => <circle key={i} cx={1000 + (i % 14) * 64} cy={170 + Math.floor(i / 14) * 96} r={2.4} fill="#fff" opacity={0.12} />)}
    <line x1={1000} y1={900} x2={1850} y2={900} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} /><line x1={1000} y1={900} x2={1000} y2={170} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} />
    <rect x={1660} y={170} width={190} height={730} fill="#E9C77B" opacity={0.12} /><line x1={1660} y1={170} x2={1660} y2={900} stroke="#E9C77B" strokeWidth={3} strokeDasharray="10 10" />
    <path d={d} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={26} strokeLinecap="round" /><path d={d} fill="none" stroke={POS} strokeWidth={9} strokeLinecap="round" filter="url(#soft)" />
    {px.map((x, i) => <circle key={i} cx={x} cy={py[i]} r={i === 2 ? 20 : 14} fill={i === 2 ? "#E9FFF2" : "#fff"} filter={i === 2 ? "url(#soft)" : undefined} />)}
    <LPill x={px[0] + 20} y={py[0] + 80} s="35%" size={42} /><LPill x={px[1] - 90} y={py[1] + 10} s="79%" size={42} /><LPill x={px[2] - 10} y={py[2] - 46} s="98%" size={46} />
    <LPill x={1755} y={560} s="OIL" size={40} /><LPill x={1755} y={618} s="CLOSED" size={40} /><LPill x={1755} y={676} s="41 H" size={40} />
    <MPill x={1390} y={1010} s="SATURDAY 1:10 AM" size={40} />
    <HL x={50} y={480} s={440} fill="url(#mint)">98%</HL>
    <HL x={64} y={650} s={150} fill="#fff">IN 50 MIN.</HL>
    <HL x={64} y={790} s={105} fill="url(#mint)">OIL WAS CLOSED.</HL>
  </svg>; };
const KnewT3 = () => { const cx = 1440, cy = 480, R = 330;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 70} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" /><circle cx={cx} cy={cy} r={R - 80} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: 20 }, (_, i) => { const a = -Math.PI / 2 + (i / 20) * Math.PI * 2; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; return <g key={i}><circle cx={x} cy={y} r={44} fill={POS} opacity={0.2} /><circle cx={x} cy={y} r={26} fill={POS} filter="url(#soft)" /><path d={`M${x - 11},${y + 1} L${x - 3},${y + 10} L${x + 12},${y - 9}`} fill="none" stroke="#062014" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
    <text x={cx} y={cy + 28} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={90} fill="#fff">FED</text>
    <MPill x={cx} y={1000} s="THE DAY-BEFORE FAVORITE WON" size={42} />
    <HL x={56} y={480} s={300} fill="url(#mint)">20/20</HL>
    <HL x={64} y={650} s={125} fill="#fff">FED MEETINGS</HL>
    <HL x={64} y={810} s={150} fill="url(#mint)">CALLED.</HL>
  </svg>; };
const KnewT4 = () => { const cx = 1440, cy = 480, R = 380; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 59;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
    {[R * 0.66, R * 0.33].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />)}
    {Array.from({ length: N }, (_, n) => { const rr = 60 + (R - 90) * Math.sqrt((n + 0.5) / N), a = n * ga; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; return <g key={n}><circle cx={x} cy={y} r={30} fill={POS} opacity={0.14} /><circle cx={x} cy={y} r={13} fill={POS} filter="url(#soft)" /></g>; })}
    <circle cx={cx} cy={cy} r={20} fill="#E9FFF2" filter="url(#soft)" />
    <MPill x={cx} y={cy + R + 104} s="ONLY 1% OF RANDOM RUNS MATCHED" size={40} />
    <HL x={50} y={480} s={230} fill="url(#mint)">+$8,875</HL>
    <HL x={64} y={650} s={120} fill="#fff">IN 59 TRADES.</HL>
    <HL x={64} y={790} s={120} fill="url(#mint)">AFTER COSTS.</HL>
  </svg>; };
const KnewT5 = () => { const cx = 1440, cy = 480, R = 340; const a = (i: number, n: number) => -Math.PI / 2 + (i / n) * Math.PI * 2;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 80} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" /><circle cx={cx} cy={cy} r={R - 90} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R - 90} n={84} o={0.5} />
    {Array.from({ length: 18 }, (_, i) => { const x = cx + Math.cos(a(i, 18)) * R, y = cy + Math.sin(a(i, 18)) * R; return i < 16 ? <g key={i}><circle cx={x} cy={y} r={40} fill={POS} opacity={0.2} /><circle cx={x} cy={y} r={22} fill={POS} filter="url(#soft)" /></g> : <circle key={i} cx={x} cy={y} r={20} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} strokeDasharray="4 6" />; })}
    <circle cx={cx} cy={cy} r={20} fill="#E9FFF2" filter="url(#soft)" />
    <MPill x={cx} y={1000} s="OIL OPENED THE ODDS' WAY" size={44} />
    <HL x={56} y={480} s={300} fill="url(#mint)">16/18</HL>
    <HL x={64} y={650} s={150} fill="#fff">WEEKENDS</HL>
    <HL x={64} y={810} s={150} fill="url(#mint)">CALLED.</HL>
  </svg>; };
const KnewT6 = () => { const x0 = 1010, noon = 1010, four = 1416, six10 = 1640, yo = 330;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 8 * 13 }, (_, i) => <circle key={i} cx={1000 + (i % 13) * 66} cy={170 + Math.floor(i / 13) * 96} r={2.4} fill="#fff" opacity={0.12} />)}
    <line x1={1000} y1={880} x2={1850} y2={880} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} />
    <path d={`M${noon},${yo} C${noon + 140},${yo + 10} ${four - 160},${yo + 220} ${four},${yo + 270}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <circle cx={four} cy={yo + 270} r={14} fill="#fff" /><LPill x={four - 40} y={yo + 350} s="OIL −8.6%" size={44} />
    <path d={`M${noon},720 L${six10 - 24},720 C${six10 - 4},720 ${six10 - 6},420 ${six10 + 20},410 L1850,410`} fill="none" stroke={POS} strokeWidth={9} strokeLinecap="round" filter="url(#soft)" />
    <rect x={noon} y={690} width={six10 - noon - 40} height={60} rx={10} fill={POS} opacity={0.12} /><LPill x={1230} y={780} s="ODDS 8–30%" size={40} />
    <circle cx={six10 + 20} cy={410} r={18} fill="#E9FFF2" filter="url(#soft)" /><LPill x={six10 + 130} y={380} s="81%" size={46} />
    <line x1={noon} y1={930} x2={six10 + 20} y2={930} stroke="#E9C77B" strokeWidth={4} /><line x1={noon} y1={910} x2={noon} y2={950} stroke="#E9C77B" strokeWidth={4} /><line x1={six10 + 20} y1={910} x2={six10 + 20} y2={950} stroke="#E9C77B" strokeWidth={4} />
    <MPill x={1330} y={1026} s="6 HOURS" size={38} />
    <HL x={50} y={470} s={215} fill="url(#mint)">6 HOURS</HL>
    <HL x={64} y={650} s={170} fill="#fff">EARLIER.</HL>
    <HL x={64} y={790} s={100} fill="url(#mint)">THAN POLYMARKET.</HL>
  </svg>; };

// congress v1 (queue/items/aMEXxja3LwU/numbers.md): 31.5%/yr = copying Pelosi's disclosed buys after they went public (portfolio, frame); $250K+ buys beat the S&P (+4.9%, +4.1% after disclosure).
// Field = disclosed trades (drawing count, unlabelled), ring = the 45-day disclosure clock, the few blazing mint dots = the big filings. No portrait, no name.
const CongressV1 = () => { const cx = 1450, cy = 455, R = 330; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1100;
  const field = Array.from({ length: N }, (_, n) => { const rr = (R - 70) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R, n] as const; });
  const big = (n: number) => n > 60 && (n * 7919) % 61 === 0;
  const P = (i: number, r: number) => [cx + Math.cos(-Math.PI / 2 + (i / 45) * Math.PI * 2) * r, cy + Math.sin(-Math.PI / 2 + (i / 45) * Math.PI * 2) * r] as const;
  const [px, py] = P(29, R);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="cgg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#cgg)" />
    <circle cx={cx} cy={cy} r={R + 56} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 45 }, (_, i) => { const [x0, y0] = P(i, R + 4), [x1, y1] = P(i, R + (i % 5 ? 20 : 38)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={i % 5 ? 0.35 : 0.7} strokeWidth={i % 5 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <path d={`M${P(0, R)[0]},${P(0, R)[1]} A${R},${R} 0 1 1 ${px},${py}`} fill="none" stroke="#A6EBC5" strokeWidth={5} filter="url(#soft)" />
    {field.map(([x, y, q, n]) => big(n) ? null : <circle key={n} cx={x} cy={y} r={2 + 1.5 * (1 - q)} fill="#E9FFF2" opacity={0.12 + 0.22 * (1 - q)} />)}
    {field.filter(([, , , n]) => big(n)).map(([x, y, , n]) => <g key={n}><circle cx={x} cy={y} r={26} fill="#4FD08C" opacity={0.16} /><circle cx={x} cy={y} r={11} fill="#E9FFF2" filter="url(#soft)" /><circle cx={x} cy={y} r={18} fill="none" stroke={POS} strokeWidth={2.5} /></g>)}
    <circle cx={P(0, R)[0]} cy={P(0, R)[1]} r={14} fill={POS} /><circle cx={px} cy={py} r={16} fill="#fff" filter="url(#soft)" />
    <g><rect x={cx - 400} y={cy + R + 72} width={800} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 134} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={50} fill="#062014">$250K+ BUYS BEAT THE S&amp;P</text></g>
    <HL x={52} y={540} s={400} fill="url(#mint)">31.5%</HL>
    <HL x={68} y={720} s={150} fill="#fff">A YEAR.</HL>
    <HL x={72} y={880} s={136} fill="#fff">COPY HER?</HL>
  </svg>; };

// win90 v1 (queue/items/snZ89tkMFoA/numbers.md): random entries with the same +5/−25 bracket won 83.0% of 200,000 trades — the win rate comes from geometry, "for free".
// Ring = win-rate dial (100 ticks), mint arc to 83%, field = 600 entries with exactly 83% lit mint; small bracket glyph (+5 mint / −25 white, to scale). No handle, no name.
const Win90V1 = () => { const cx = 1440, cy = 450, R = 330; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 600; const K = Math.round(0.83 * N);
  const win = (n: number) => Math.floor((n + 1) * K / N) > Math.floor(n * K / N);
  const P = (f: number, r: number) => [cx + Math.sin(f * 2 * Math.PI) * r, cy - Math.cos(f * 2 * Math.PI) * r] as const;
  const [ex, ey] = P(0.83, R * 0.86);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="w9g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#w9g)" />
    <circle cx={cx} cy={cy} r={R + 56} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 100 }, (_, i) => { const [x0, y0] = P(i / 100, R + 4), [x1, y1] = P(i / 100, R + (i % 10 ? 18 : 36)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i < 83 ? "#A6EBC5" : "#fff"} strokeOpacity={i < 83 ? 0.8 : 0.3} strokeWidth={i % 10 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <path d={`M${cx},${cy - R * 0.86} A${R * 0.86},${R * 0.86} 0 1 1 ${ex},${ey}`} fill="none" stroke="#A6EBC5" strokeWidth={6} filter="url(#soft)" />
    {Array.from({ length: N }, (_, n) => { const rr = (R - 90) * Math.sqrt((n + 0.5) / N), a = n * ga; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      return win(n) ? <circle key={n} cx={x} cy={y} r={5.5} fill="#A6EBC5" opacity={0.85} /> : <circle key={n} cx={x} cy={y} r={3.5} fill="#fff" opacity={0.25} />; })}
    <circle cx={ex} cy={ey} r={16} fill="#E9FFF2" filter="url(#soft)" />
    <g transform="translate(1000,160)"><line x1={0} x2={120} y1={60} y2={60} stroke="#fff" strokeWidth={3} /><rect x={0} y={30} width={120} height={30} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={2.5} /><rect x={0} y={60} width={120} height={150} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 6" /></g>
    <g><rect x={cx - 380} y={cy + R + 72} width={760} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 134} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={48} fill="#062014">RANDOM ENTRIES · 83.0%</text></g>
    <HL x={52} y={560} s={420} fill="url(#mint)">83%</HL>
    <HL x={68} y={760} s={170} fill="#fff">FOR FREE?</HL>
  </svg>; };

// aisystem v1 (queue/items/wed-hztsQlQ/numbers.md): one question ("up or down in the next hour?"), 765 inputs = 69 Nasdaq + 660 other markets + 17 mood + 19 volatility, 6 models.
// Ring = the next hour (60 minute ticks), field = the 765 inputs as a phyllotaxis lattice coloured by group (to scale), needle split UP (mint) / DOWN (white dashed). Title carries "23 MILLION Candles".
const AisystemV1 = () => { const cx = 1490, cy = 430, R = 300; const ga = Math.PI * (3 - Math.sqrt(5)); const G = [[69, "#F2C46D"], [660, "#7FD1D9"], [17, "#C9B8F0"], [19, "#FFB59A"]] as const;
  const col = (n: number) => { let k = n; for (const [c, cc] of G) { if (k < c) return cc; k -= c; } return "#fff"; };
  const P = (m: number, r: number) => [cx + Math.sin((m / 60) * 2 * Math.PI) * r, cy - Math.cos((m / 60) * 2 * Math.PI) * r] as const;
  const [ux, uy] = P(52, R * 0.9), [dx, dy] = P(8, R * 0.9);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="aisg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.15} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 130} fill="url(#aisg)" />
    <circle cx={cx} cy={cy} r={R + 58} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 60 }, (_, i) => { const [x0, y0] = P(i, R + 4), [x1, y1] = P(i, R + (i % 5 ? 18 : 38)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={i % 5 ? 0.3 : 0.6} strokeWidth={i % 5 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: 765 }, (_, n) => { const rr = (R - 40) * Math.sqrt((n + 0.5) / 765), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={3.6} fill={col(n)} opacity={0.8} />; })}
    <line x1={cx} y1={cy} x2={ux} y2={uy} stroke="#A6EBC5" strokeWidth={7} strokeLinecap="round" filter="url(#soft)" />
    <line x1={cx} y1={cy} x2={dx} y2={dy} stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" strokeDasharray="10 10" />
    <circle cx={ux} cy={uy} r={18} fill="#E9FFF2" filter="url(#soft)" /><circle cx={cx} cy={cy} r={14} fill="#F2C46D" />
    <g><rect x={cx - 360} y={cy + R + 76} width={720} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 138} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={48} fill="#062014">765 INPUTS · 6 MODELS</text></g>
    <HL x={52} y={470} s={150} fill="#fff">NEXT HOUR:</HL>
    <HL x={52} y={680} s={150} fill="url(#mint)">UP OR</HL>
    <HL x={52} y={880} s={150} fill="url(#mint)">DOWN?</HL>
  </svg>; };

// hfpaper v1 (queue/items/neyeNYXYVBk/numbers.md): the paper's worked example — $1,000 converts 20% below the $12.50 price → 100 shares at $10 → +25% whether the stock
// goes up or down; the test: $10,000 → $18,372 (1% per trade, 915 trades). Ring = the conversion: 100 share dots (phyllotaxis), mint 20% arc = the discount; two mirrored
// mint branches (glyph shapes, not data) both landing on +25%. Title carries "Hedge Funds Win EITHER WAY"; headline does not repeat it.
const HfpaperV1 = () => { const cx = 1440, cy = 420, R = 290; const ga = Math.PI * (3 - Math.sqrt(5));
  const P = (f: number, r: number) => [cx + Math.sin(f * 2 * Math.PI) * r, cy - Math.cos(f * 2 * Math.PI) * r] as const;
  const [ax, ay] = P(-0.2, R + 62);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="hfpg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 130} fill="url(#hfpg)" />
    <circle cx={cx} cy={cy} r={R + 58} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 100 }, (_, i) => { const [x0, y0] = P(i / 100, R + 4), [x1, y1] = P(i / 100, R + (i % 5 ? 16 : 36)); const m = i > 80 || i === 0; return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={m ? "#A6EBC5" : "#fff"} strokeOpacity={m ? 0.95 : i % 5 ? 0.28 : 0.6} strokeWidth={i % 5 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <path d={`M${ax},${ay} A${R + 62},${R + 62} 0 0 1 ${cx},${cy - R - 62}`} fill="none" stroke="#A6EBC5" strokeWidth={8} filter="url(#soft)" />
    {Array.from({ length: 100 }, (_, n) => { const rr = (R - 60) * Math.sqrt((n + 0.5) / 100), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={6} fill="#fff" opacity={0.75} />; })}
    <path d={`M${cx - 250},${cy} C${cx - 120},${cy} ${cx - 40},${cy - 150} ${cx + 210},${cy - 190}`} fill="none" stroke="#A6EBC5" strokeWidth={7} strokeLinecap="round" filter="url(#soft)" />
    <path d={`M${cx - 250},${cy} C${cx - 120},${cy} ${cx - 40},${cy + 150} ${cx + 210},${cy + 190}`} fill="none" stroke="#A6EBC5" strokeWidth={7} strokeLinecap="round" filter="url(#soft)" />
    <circle cx={cx - 250} cy={cy} r={14} fill="#F2C46D" />
    {[-190, 190].map((d, i) => <g key={i}><circle cx={cx + 210} cy={cy + d} r={16} fill="#E9FFF2" filter="url(#soft)" /><text x={cx + 240} y={cy + d + 18} fontFamily={display} fontWeight={700} fontSize={56} fill="#A6EBC5">+25%</text></g>)}
    <g><rect x={cx - 330} y={cy + R + 76} width={660} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 138} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={48} fill="#062014">+25% UP OR DOWN</text></g>
    <HL x={56} y={470} s={170} fill="#fff">$10K INTO</HL>
    <HL x={52} y={800} s={330} fill="url(#mint)">$18K</HL>
  </svg>; };

// daytrade v1 (queue/items/8wJQrfn_otM/numbers.md): 9 strategies × 1,000 settings; the survivor = the 30-min opening range breakout on Nasdaq futures, +$96,825 on one contract (2020–2026).
// Ring = the trading day 9:30→4:00 (390 minute ticks, majors every 30 min), mint arc = the first 30 minutes; the rectangle (box) with dashed extensions + mint breakout arrow (glyph, not data);
// 9 small rings = the 9 strategies, one mint. Title carries "3.58 MILLION Day Trades"; headline does not repeat it.
const DaytradeV1 = () => { const cx = 1440, cy = 440, R = 320;
  const P = (m: number, r: number) => [cx + Math.sin((m / 390) * 2 * Math.PI) * r, cy - Math.cos((m / 390) * 2 * Math.PI) * r] as const;
  const [ax, ay] = P(30, R * 0.86);
  const bx = cx - 170, bw = 150, by = cy - 40, bh = 120;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="dtg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 130} fill="url(#dtg)" />
    <circle cx={cx} cy={cy} r={R + 58} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 78 }, (_, i) => { const m = i * 5; const [x0, y0] = P(m, R + 4), [x1, y1] = P(m, R + (m % 30 ? 16 : 38)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={m < 30 ? "#A6EBC5" : "#fff"} strokeOpacity={m < 30 ? 0.9 : m % 30 ? 0.28 : 0.6} strokeWidth={m % 30 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <path d={`M${cx},${cy - R * 0.86} A${R * 0.86},${R * 0.86} 0 0 1 ${ax},${ay}`} fill="none" stroke="#A6EBC5" strokeWidth={8} filter="url(#soft)" />
    {[by, by + bh].map((y, i) => <line key={i} x1={bx + bw} x2={cx + 230} y1={y} y2={y} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} strokeDasharray="10 10" />)}
    <rect x={bx} y={by} width={bw} height={bh} fill={POS} fillOpacity={0.14} stroke="#fff" strokeWidth={5} />
    <line x1={bx + bw + 40} y1={by} x2={cx + 200} y2={by - 170} stroke="#A6EBC5" strokeWidth={9} strokeLinecap="round" filter="url(#soft)" />
    <path d={`M${cx + 160},${by - 168} L${cx + 204},${by - 176} L${cx + 190},${by - 132}`} fill="none" stroke="#A6EBC5" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={bx + bw + 40} cy={by} r={12} fill="#E9FFF2" filter="url(#soft)" />
    {Array.from({ length: 9 }, (_, i) => { const x = cx - 240 + i * 60, y = cy + 205; const hi = i === 8; return <circle key={i} cx={x} cy={y} r={hi ? 20 : 15} fill={hi ? "#A6EBC5" : "none"} stroke={hi ? "#A6EBC5" : "#fff"} strokeOpacity={hi ? 1 : 0.4} strokeWidth={2.5} />; })}
    <g><rect x={cx - 360} y={cy + R + 76} width={720} height={92} rx={46} fill={POS} /><text x={cx} y={cy + R + 138} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={48} fill="#062014">+$96,825 · 1 CONTRACT</text></g>
    <HL x={56} y={560} s={210} fill="#fff">IT'S A</HL>
    <HL x={52} y={770} s={160} fill="url(#mint)">RECTANGLE.</HL>
  </svg>; };

// news830 v1 (queue/items/LteukeidgbQ/numbers.md): jobs-report fade (8:30 release, enter 8:35 against the first 5 min, exit 9:30), 1 Nasdaq contract, 75 reports: +$22,795;
// only 2 of 10,000 random 8:30 baskets did as well (= beat 9,998). Ring = the 8:00–10:00 market clock (120 minute ticks), GOLD 8:30 release, mint hold arc 8:35→9:30,
// field = 75 jobs reports (count only, unlabelled). Title carries "17 Hours"; headline does not repeat it.
const News830V1 = () => { const cx = 1570, cy = 430, R = 280; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 75;
  const P = (m: number, r: number) => [cx + Math.sin((m / 120) * 2 * Math.PI) * r, cy - Math.cos((m / 120) * 2 * Math.PI) * r] as const;
  const [ax, ay] = P(35, R * 0.86), [bx, by] = P(90, R * 0.86);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="n83g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#n83g)" />
    <circle cx={cx} cy={cy} r={R + 56} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 120 }, (_, i) => { const [x0, y0] = P(i, R + 4), [x1, y1] = P(i, R + (i % 15 ? 16 : 36)); const on = i >= 35 && i <= 90; return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? "#A6EBC5" : "#fff"} strokeOpacity={on ? 0.85 : 0.3} strokeWidth={i % 15 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <path d={`M${ax},${ay} A${R * 0.86},${R * 0.86} 0 0 1 ${bx},${by}`} fill="none" stroke="#A6EBC5" strokeWidth={7} filter="url(#soft)" />
    {(() => { const [g0, g1] = P(30, R - 10), [g2, g3] = P(30, R + 60); return <><line x1={g0} y1={g1} x2={g2} y2={g3} stroke="#F2C46D" strokeWidth={5} strokeLinecap="round" /><circle cx={g2} cy={g3} r={12} fill="#F2C46D" /></>; })()}
    {(() => { const [g2, g3] = P(90, R + 60); return <circle cx={g2} cy={g3} r={14} fill={POS} />; })()}
    {Array.from({ length: N }, (_, n) => { const rr = (R - 110) * Math.sqrt((n + 0.5) / N), a = n * ga; return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={7} fill="#A6EBC5" opacity={0.75} />; })}
    <circle cx={bx} cy={by} r={18} fill="#E9FFF2" filter="url(#soft)" />
    <g><rect x={1880 - 860} y={cy + R + 80} width={860} height={92} rx={46} fill={POS} /><text x={1880 - 430} y={cy + R + 142} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={48} fill="#062014">BEAT 9,998 OF 10,000 RANDOM</text></g>
    <HL x={46} y={520} s={250} fill="url(#mint)">+$22,795</HL>
    <HL x={68} y={760} s={190} fill="#fff">AT 8:30?</HL>
  </svg>; };

// trump options T1–T6 (user 2026-12-02: "pon la cara de trump de forma aesthetic y dame las 6 opciones"; numbers from queue/items/rp3Jz_8EdXw/numbers.md).
// Face = official 2025 White House portrait (Daniel Torok, public domain, Wikimedia Commons) → public/trump/portrait_2025.jpg, stylized only (duotone / halftone / line screen / mono), blended with screen + radial fade.
const TFace: React.FC<{ x: number; y: number; h: number; mode: "duo" | "half" | "line" | "mono"; tint?: string; m?: string; o?: number }> = ({ x, y, h, mode, tint = "#9FE8C0", m = "radial-gradient(ellipse 46% 50% at 50% 40%, #000 52%, transparent 100%)", o = 1 }) =>
  <div style={{ position: "absolute", left: x, top: y, width: h * 0.8, height: h, mixBlendMode: "screen", opacity: o, WebkitMaskImage: m, maskImage: m }}>
    <div style={{ position: "absolute", inset: 0, isolation: "isolate" }}>
      <Img src={staticFile("trump/portrait_2025.jpg")} style={{ width: "100%", height: "100%", filter: mode === "mono" ? "grayscale(1) contrast(1.35) brightness(1.02)" : "grayscale(1) contrast(1.3) brightness(1.08)" }} />
      {mode !== "mono" && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      {mode === "half" && <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, transparent 3.2px, #04090D 4.6px)", backgroundSize: "11px 11px" }} />}
      {mode === "line" && <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, #04090D 0px, #04090D 3px, transparent 3px, transparent 8px)" }} />}
    </div>
  </div>;
const TrumpT1 = () => { const pts = [[960, 930], [1040, 950], [1120, 925], [1200, 940], [1290, 900], [1380, 880], [1470, 845], [1560, 800], [1650, 790], [1740, 745], [1860, 700]];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("");
  return <><TFace x={860} y={-110} h={1300} mode="duo" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
      <path d={d} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={22} strokeLinejoin="round" /><path d={d} fill="none" stroke="#A6EBC5" strokeWidth={6} strokeLinejoin="round" filter="url(#soft)" />
      <circle cx={960} cy={930} r={13} fill="#fff" /><circle cx={1860} cy={700} r={17} fill="#E9FFF2" filter="url(#soft)" />
      <HL x={64} y={360} s={170} fill="#fff">9:37 AM.</HL>
      <HL x={50} y={590} s={215} fill="url(#mint)">+$41,575</HL>
      <MPill x={420} y={760} s="ONE AFTERNOON" size={50} />
    </svg></AbsoluteFill></>; };
const TrumpT2 = () => { const cx = 1430, cy = 470, R = 420; const at = (deg: number, r = R) => [cx + Math.cos(deg * Math.PI / 180) * r, cy + Math.sin(deg * Math.PI / 180) * r] as const;
  const [ax, ay] = at(-140), [bx, by] = at(40);
  return <><TFace x={990} y={-60} h={1100} mode="half" m="radial-gradient(circle 400px at 50% 44%, #000 70%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
      <circle cx={cx} cy={cy} r={R + 46} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /><Ticks cx={cx} cy={cy} r={R} n={120} o={0.55} />
      {[[ax, ay], [bx, by]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={34} fill={POS} opacity={0.18} /><circle cx={x} cy={y} r={13} fill="#E9FFF2" filter="url(#soft)" /></g>)}
      <LPill x={ax - 40} y={ay - 44} s="TARIFF" size={40} /><LPill x={bx + 20} y={by + 80} s="CHINA" size={40} />
      <HL x={50} y={500} s={360} fill="url(#mint)">7–9×</HL>
      <HL x={64} y={660} s={118} fill="#fff">MORE</HL>
      <HL x={64} y={800} s={118} fill="url(#mint)">EXTREMES.</HL>
      <MPill x={420} y={960} s="VS A RANDOM MINUTE" size={42} />
    </svg></AbsoluteFill></>; };
const TrumpT3 = () => { const cx = 1400, cy = 470, R = 440;
  return <><TFace x={930} y={-80} h={1150} mode="line" m="radial-gradient(circle 410px at 50% 44%, #000 68%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
      <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={1.5} />
      {Array.from({ length: 48 }, (_, i) => { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; const up = (i * 37) % 48 < 37;
        return up ? <g key={i}><circle cx={x} cy={y} r={20} fill={POS} opacity={0.18} /><circle cx={x} cy={y} r={9} fill={POS} filter="url(#soft)" /></g> : <circle key={i} cx={x} cy={y} r={8} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />; })}
      <HL x={50} y={480} s={270} fill="url(#mint)">+1.14%</HL>
      <HL x={64} y={650} s={140} fill="#fff">5 DAYS</HL>
      <HL x={64} y={790} s={140} fill="url(#mint)">LATER.</HL>
      <MPill x={400} y={950} s="AVG OF 48 DIPS" size={48} />
    </svg></AbsoluteFill></>; };
const TrumpT4 = () => { const x0 = 1010, base = 950; const r = rng(41);
  const cs = Array.from({ length: 16 }, (_, i) => { if (i === 11) return { o: base - 120, c: base - 60, big: 0 }; if (i === 12) return { o: base - 70, c: base - 330, big: 1 }; const lv = i < 11 ? base - 120 : base - 330 - (i - 12) * 18; const o = lv + (r() - 0.5) * 36; return { o, c: o + (r() - 0.5) * 70, big: 0 }; });
  return <><TFace x={-40} y={-80} h={1160} mode="mono" m="radial-gradient(ellipse 46% 50% at 50% 40%, #000 50%, transparent 100%)" o={0.92} />
    <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
      <line x1={x0} y1={base + 40} x2={1860} y2={base + 40} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
      {cs.map((k, i) => { const x = x0 + i * 52; const top = Math.min(k.o, k.c), h = Math.max(6, Math.abs(k.o - k.c));
        return <g key={i}><line x1={x + 15} x2={x + 15} y1={top - 14} y2={top + h + 14} stroke={k.big ? POS : "#fff"} strokeOpacity={k.big ? 1 : 0.5} strokeWidth={3} /><rect x={x} y={top} width={30} height={h} rx={3} fill={k.big ? POS : "#fff"} opacity={k.big ? 1 : 0.42} filter={k.big ? "url(#soft)" : undefined} /></g>; })}
      <LPill x={x0 + 12 * 52 + 15} y={base + 100} s="1:18 PM" size={36} />
      <HL x={1000} y={290} s={175} fill="#fff">90-DAY</HL>
      <HL x={1000} y={450} s={175} fill="url(#mint)">PAUSE.</HL>
      <MPill x={1290} y={580} s="+3.5% · FIRST 5 MIN" size={46} />
    </svg></AbsoluteFill></>; };
const TrumpT5 = () => <><TFace x={900} y={-90} h={1300} mode="duo" o={0.85} m="radial-gradient(ellipse 44% 48% at 52% 40%, #000 45%, transparent 100%)" />
  <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
    <rect x={50} y={120} width={980} height={760} rx={36} fill="rgba(4,9,13,0.72)" stroke="#fff" strokeOpacity={0.28} strokeWidth={2} />
    <circle cx={120} cy={200} r={28} fill="none" stroke={POS} strokeWidth={3} /><text x={170} y={213} fontFamily={display} fontWeight={600} fontSize={38} fill="#fff" opacity={0.75}>@realDonaldTrump</text>
    <HL x={96} y={410} s={150} fill="#fff">“THIS IS A</HL>
    <HL x={96} y={570} s={150} fill="#fff">GREAT TIME</HL>
    <HL x={96} y={730} s={150} fill="url(#mint)">TO BUY!!!”</HL>
    <text x={100} y={830} fontFamily={display} fontWeight={700} fontSize={44} fill="#fff" opacity={0.7}>DJT</text>
    <MPill x={540} y={985} s="APR 9, 2025 · 9:37 AM" size={46} />
  </svg></AbsoluteFill></>;
const TrumpT6 = () => { const mk = ["NQ", "ES", "DOW", "RTY", "OIL", "GOLD", "EUR", "10Y", "30Y", "YEN"]; const x0 = 1080, x1 = 1850, y0 = 700, dy = 36;
  const wave = (k: number) => { const r = rng(7 + k * 13); let p = ""; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; const amp = i > 24 && i < 40 ? 16 : 5; p += `${i ? "L" : "M"}${x.toFixed(1)},${(y0 + k * dy + (r() - 0.5) * amp * 2).toFixed(1)}`; } return p; };
  return <><TFace x={1000} y={-110} h={1000} mode="duo" m="radial-gradient(ellipse 46% 44% at 50% 40%, #000 52%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads /><Soft />
      <rect x={x0 - 90} y={y0 - 30} width={x1 - x0 + 110} height={dy * 10 + 24} rx={20} fill="rgba(4,9,13,0.6)" />
      {mk.map((s, k) => { const flat = k >= 7; const y = y0 + k * dy;
        return <g key={s}><text x={x0 - 18} y={y + 9} textAnchor="end" fontFamily={display} fontWeight={700} fontSize={24} fill={flat ? POS : "#fff"} opacity={flat ? 1 : 0.55}>{s}</text>
          {flat ? <g><line x1={x0} y1={y} x2={x1} y2={y} stroke={POS} strokeOpacity={0.3} strokeWidth={12} strokeLinecap="round" /><line x1={x0} y1={y} x2={x1} y2={y} stroke="#C8F5DC" strokeWidth={4} strokeLinecap="round" /></g> : <path d={wave(k)} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />}</g>; })}
      <HL x={50} y={470} s={380} fill="url(#mint)">0.00</HL>
      <HL x={64} y={640} s={130} fill="#fff">BONDS &amp; YEN</HL>
      <HL x={64} y={790} s={118} fill="url(#mint)">DON'T FLINCH.</HL>
    </svg></AbsoluteFill></>; };

// aisystem options (queue/items/wed-hztsQlQ/numbers.md): 765 inputs (V1), 23M minute candles, 10 markets, 6 models, 1-line rule, 10,000 coin traders, 1,254 trades;
// V2 (retrospective): 264 buys / 0 sells, 15 quarters (9 traded, 6 in cash), sat out the Apr–Jun 2025 tariff crash, skipped 10:01. No AI position plotted on any distribution.
const AiT1 = () => { const cx = 1400, cy = 520, R = 360; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 765; const r = rng(765);
  const pts = Array.from({ length: N }, (_, n) => { const rr = R * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr] as const; });
  const rays: React.ReactNode[] = []; for (let i = 0; i < 56; i++) { const a = (i / 56) * Math.PI * 2 + 0.03; for (let k = 0; k < 11; k++) { const d = 440 + k * 46; const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; if (x < 800 || y < -40 || y > 1120) continue; const w = 11 - k * 0.6, h = 16 + r() * 22; const up = r() > 0.4;
    rays.push(<g key={`${i}-${k}`} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} opacity={0.95 - k * 0.08}><line x1={x} y1={y - h * 0.9} x2={x} y2={y + h * 0.9} stroke={up ? "#A6EBC5" : "#fff"} strokeWidth={1.5} /><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={2} fill={up ? POS : "none"} stroke={up ? "none" : "#fff"} strokeOpacity={0.7} strokeWidth={1.5} /></g>); } }
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="aicore" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#E9FFF2" stopOpacity={1} /><stop offset="0.25" stopColor="#4FD08C" stopOpacity={0.55} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient>
      <radialGradient id="aihalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stopColor="#4FD08C" stopOpacity={0.12} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {rays}
    <circle cx={cx} cy={cy} r={R + 110} fill="url(#aihalo)" />
    <circle cx={cx} cy={cy} r={R + 70} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 10" />
    <Ticks cx={cx} cy={cy} r={R + 46} n={180} o={0.8} />
    <circle cx={cx} cy={cy} r={R + 14} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    {pts.map(([x, y, rr], n) => [21, 34].map((s) => n + s < N ? <line key={`${n}-${s}`} x1={x} y1={y} x2={pts[n + s][0]} y2={pts[n + s][1]} stroke="#A6EBC5" strokeOpacity={0.08 + 0.3 * (1 - rr / R)} strokeWidth={1.2} /> : null))}
    {pts.map(([x, y, rr], n) => <circle key={n} cx={x} cy={y} r={2.2 + 2 * (1 - rr / R)} fill={rr < R * 0.45 ? "#E9FFF2" : "#fff"} opacity={0.45 + 0.5 * (1 - rr / R)} />)}
    <circle cx={cx} cy={cy} r={170} fill="url(#aicore)" />
    <circle cx={cx} cy={cy} r={16} fill="#fff" filter="url(#soft)" />
    <HL x={56} y={440} s={300} fill="url(#mint)">765</HL>
    <HL x={64} y={610} s={150} fill="#fff">INPUTS.</HL>
    <MPill x={360} y={790} s="23M CANDLES · 6 MODELS" size={40} />
  </svg>; };
const AiT2 = () => { const cx = 1430, cy = 500; const r = rng(23); const cs: React.ReactNode[] = []; const guides: string[] = [];
  for (let arm = 0; arm < 4; arm++) { let g = ""; for (let i = 0; i <= 90; i++) { const t = i / 90; const rad = 30 + 600 * Math.pow(t, 1.25); const a = arm * Math.PI / 2 + t * 3.4 * Math.PI; const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad; g += `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
      if (i % 2 || x < 790) continue; const w = 3 + 24 * t, h = w * (1.3 + r() * 1.4); const up = r() > 0.42; const deg = (a * 180) / Math.PI;
      cs.push(<g key={`${arm}-${i}`} transform={`rotate(${deg} ${x} ${y})`} opacity={0.35 + 0.65 * (1 - t * 0.5)}><line x1={x} y1={y - h * 0.85} x2={x} y2={y + h * 0.85} stroke={up ? "#A6EBC5" : "#fff"} strokeWidth={1.5 + t} /><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={2} fill={up ? POS : "rgba(4,9,13,0.6)"} stroke={up ? "none" : "#fff"} strokeOpacity={0.75} strokeWidth={1.5} /></g>); }
    guides.push(g); }
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="vcore" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#E9FFF2" /><stop offset="0.3" stopColor="#4FD08C" stopOpacity={0.5} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {[200, 360, 520].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.5} strokeDasharray="2 9" />)}
    {guides.map((g, i) => <path key={i} d={g} fill="none" stroke="#A6EBC5" strokeOpacity={0.22} strokeWidth={2} />)}
    {cs}
    <circle cx={cx} cy={cy} r={130} fill="url(#vcore)" /><circle cx={cx} cy={cy} r={13} fill="#fff" filter="url(#soft)" />
    <HL x={60} y={330} s={120} fill="#fff">NEXT HOUR:</HL>
    <HL x={52} y={540} s={200} fill="url(#mint)">UP OR</HL>
    <HL x={52} y={740} s={200} fill="url(#mint)">DOWN?</HL>
    <MPill x={380} y={905} s="10 MARKETS · EVERY MINUTE" size={38} />
  </svg>; };
const AiT3 = () => { const L = [14, 18, 18, 14, 1]; const xs = [1060, 1250, 1440, 1630, 1820]; const y0 = 110, y1 = 650;
  const nodes = L.map((n, li) => Array.from({ length: n }, (_, i) => [xs[li], n === 1 ? (y0 + y1) / 2 : y0 + (i / (n - 1)) * (y1 - y0)] as const));
  return <svg width={1920} height={1080}><Grads /><Soft />
    {nodes.slice(0, -1).map((layer, li) => layer.map(([x, y], i) => nodes[li + 1].map(([x2, y2], j) => <line key={`${li}-${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#fff" strokeOpacity={0.1} strokeWidth={1.2} />)))}
    {nodes.map((layer, li) => layer.map(([x, y], i) => li === 4 ? <g key={`n${li}-${i}`}><circle cx={x} cy={y} r={34} fill={POS} opacity={0.2} /><circle cx={x} cy={y} r={15} fill="#E9FFF2" filter="url(#soft)" /></g> : <circle key={`n${li}-${i}`} cx={x} cy={y} r={7} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeOpacity={0.8} strokeWidth={2} />))}
    <rect x={960} y={720} width={930} height={150} rx={28} fill="rgba(4,9,13,0.78)" stroke="#fff" strokeOpacity={0.2} strokeWidth={2} />
    <line x1={1000} y1={835} x2={1850} y2={835} stroke={POS} strokeOpacity={0.35} strokeWidth={24} strokeLinecap="round" />
    <rect x={1000} y={830} width={850} height={10} rx={5} fill="#E9FFF2" />
    <text x={1000} y={782} fontFamily="monospace" fontWeight={700} fontSize={34} fill="#fff" opacity={0.8}>if first_30_min &gt; 0: buy()</text>
    <HL x={50} y={470} s={330} fill="url(#mint)">765</HL>
    <HL x={64} y={700} s={230} fill="#fff">vs 1</HL>
    <MPill x={240} y={890} s="WHO WINS?" size={52} />
  </svg>; };
const AiT4 = () => { const cx = 1440, cy = 500, R = 380; const ang = (m: number) => -Math.PI / 2 + (m / 390) * Math.PI * 2; const P = (m: number, rr: number) => [cx + Math.cos(ang(m)) * rr, cy + Math.sin(ang(m)) * rr] as const;
  const slots = [31, 91, 151, 211, 271]; const hrs: [number, string][] = [[30, "10"], [90, "11"], [150, "12"], [210, "1"], [270, "2"], [330, "3"], [0, "9:30"], [390 - 0.001, ""]];
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 60} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    {Array.from({ length: 78 }, (_, i) => { const m = i * 5; const maj = m % 30 === 0; const [x0, y0] = P(m, R), [x1, y1] = P(m, R - (maj ? 34 : 12)); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={maj ? 0.7 : 0.3} strokeWidth={maj ? 3 : 1.5} />; })}
    {hrs.filter(([, s]) => s).map(([m, s]) => { const [x, y] = P(m, R - 78); return <text key={s} x={x} y={y + 12} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={32} fill="#fff" opacity={0.6}>{s}</text>; })}
    {[R * 0.55, R * 0.3].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} />)}
    {slots.map((m, i) => { const [x, y] = P(m, R + 4); if (i === 0) return <circle key={m} cx={x} cy={y} r={20} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="4 6" />;
      return <g key={m}><line x1={cx} y1={cy} x2={x} y2={y} stroke="#A6EBC5" strokeOpacity={0.7} strokeWidth={4} filter="url(#soft)" /><circle cx={x} cy={y} r={44} fill={POS} opacity={0.18} /><circle cx={x} cy={y} r={20} fill="#E9FFF2" filter="url(#soft)" /></g>; })}
    <circle cx={cx} cy={cy} r={16} fill="#E9FFF2" filter="url(#soft)" />
    <HL x={56} y={420} s={170} fill="#fff">IT KNEW</HL>
    <HL x={50} y={660} s={250} fill="url(#mint)">WHEN.</HL>
    <MPill x={360} y={850} s="SAT OUT THE TARIFF CRASH" size={38} />
  </svg>; };
const AiT5 = () => { const n = 110, x0 = 985, dx = 8, base = 930, sg = 17; const w = Array.from({ length: n }, (_, i) => Math.exp(-0.5 * ((i - n / 2) / sg) ** 2)); const sw = w.reduce((a, b) => a + b, 0);
  const h = w.map((v) => Math.floor((v / sw) * 10000)); let rem = 10000 - h.reduce((a, b) => a + b, 0); for (let i = 0; rem > 0; i++, rem--) h[Math.floor(n / 2) + (i % 20) - 10]++;
  const dots: React.ReactNode[] = []; h.forEach((c, i) => { for (let k = 0; k < c; k++) { const top = k > c - 6; dots.push(<circle key={`${i}-${k}`} cx={x0 + i * dx} cy={base - k * 3} r={1.8} fill={top ? "#E9FFF2" : k % 7 === 0 ? POS : "#fff"} opacity={top ? 1 : 0.42} />); } });
  return <svg width={1920} height={1080}><Grads /><Soft />
    <line x1={x0 - 30} y1={base + 18} x2={x0 + n * dx + 20} y2={base + 18} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={x0 + i * 80} y1={base + 18} x2={x0 + i * 80} y2={base + 34} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />)}
    {dots}
    <LPill x={x0 + (n / 2) * dx} y={base + 96} s="10,000 RANDOM TRADERS" size={34} />
    <HL x={56} y={460} s={230} fill="#fff">SKILL</HL>
    <HL x={56} y={660} s={170} fill="url(#mint)">OR LUCK?</HL>
    <MPill x={330} y={850} s="1,254 TRADES TESTED" size={40} />
  </svg>; };
const AiT6 = () => { const cx = 1470, cy = 470, R = 340; const ga = Math.PI * (3 - Math.sqrt(5)); const cash = [1, 4, 6, 9, 11, 13];
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 80} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
    {Array.from({ length: 264 }, (_, k) => { const rr = 235 * Math.sqrt((k + 0.5) / 264), a = k * ga; return <circle key={k} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={5} fill={POS} opacity={0.55 + 0.45 * (1 - rr / 235)} />; })}
    {Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + (i / 15) * Math.PI * 2; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; return cash.includes(i)
      ? <circle key={i} cx={x} cy={y} r={30} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} strokeDasharray="5 6" />
      : <g key={i}><circle cx={x} cy={y} r={46} fill={POS} opacity={0.18} /><circle cx={x} cy={y} r={26} fill="#E9FFF2" filter="url(#soft)" /></g>; })}
    <HL x={56} y={420} s={150} fill="#fff">264 BUYS.</HL>
    <HL x={50} y={640} s={190} fill="url(#mint)">0 SELLS.</HL>
    <MPill x={330} y={830} s="6 QUARTERS IN CASH" size={42} />
  </svg>; };

// daytrade options DayT1–T6 (user 2026-12-04 asked for 6 title+thumb combos; numbers only from remotion/src/videos/daytrade/data.ts / queue/items/8wJQrfn_otM/numbers.md).
const DayT1 = () => { const tk = ["NQ", "ES", "YM", "RTY", "ZN", "ZB", "CL", "GC", "6E", "6J"]; const x0 = 1040, y0 = 190, dx = 84, dy = 74, lr = 6;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="d1g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.45} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {tk.map((t, j) => <text key={t} x={x0 + j * dx} y={y0 - 50} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={24} fill="#fff" opacity={j ? 0.45 : 0.95}>{t}</text>)}
    {Array.from({ length: 9 }, (_, i) => tk.map((_, j) => { const x = x0 + j * dx, y = y0 + i * dy; const hit = i === lr && j === 0; return hit ? null : <rect key={`${i}-${j}`} x={x - 24} y={y - 24} width={48} height={48} rx={8} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={2} />; }))}
    <circle cx={x0} cy={y0 + lr * dy} r={150} fill="url(#d1g)" />
    <line x1={x0 + 40} y1={y0 + lr * dy} x2={x0 + 9 * dx + 30} y2={y0 + lr * dy} stroke="#A6EBC5" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 10" />
    <rect x={x0 - 30} y={y0 + lr * dy - 30} width={60} height={60} rx={10} fill={POS} stroke="#E9FFF2" strokeWidth={4} filter="url(#soft)" />
    <MPill x={1418} y={900} s="+$96,825 · NASDAQ" size={46} />
    <HL x={56} y={480} s={330} fill="url(#mint)">ONE</HL>
    <HL x={60} y={670} s={170} fill="#fff">MADE IT.</HL>
  </svg>; };
const DayT2 = () => { const bx = 1000, bw = 190, by = 600, bh = 130; const r = rng(94);
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[200, 330, 460, 590, 720].map((y) => <line key={y} x1={980} x2={1880} y1={y} y2={y} stroke="#fff" strokeOpacity={0.07} strokeWidth={1.5} />)}
    {Array.from({ length: 7 }, (_, i) => { const x = bx + 18 + i * 26, o = by + 20 + r() * (bh - 50), c = by + 20 + r() * (bh - 50); const up = c < o; return <g key={i}><line x1={x} x2={x} y1={Math.min(o, c) - 12} y2={Math.max(o, c) + 12} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.5} /><rect x={x - 7} y={Math.min(o, c)} width={14} height={Math.max(6, Math.abs(o - c))} fill={up ? POS : "none"} stroke="#fff" strokeOpacity={up ? 0 : 0.6} strokeWidth={1.5} /></g>; })}
    {[by, by + bh].map((y, i) => <line key={i} x1={bx + bw} x2={1860} y1={y} y2={y} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="10 10" />)}
    <rect x={bx} y={by} width={bw} height={bh} fill={POS} fillOpacity={0.12} stroke="#fff" strokeWidth={5} />
    <path d={`M${bx + bw},${by} C${bx + bw + 160},${by - 30} ${1600},${360} ${1800},${150}`} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={30} strokeLinecap="round" filter="url(#soft)" />
    <path d={`M${bx + bw},${by} C${bx + bw + 160},${by - 30} ${1600},${360} ${1800},${150}`} fill="none" stroke="#E9FFF2" strokeWidth={9} strokeLinecap="round" />
    <path d="M1748,142 L1806,144 L1794,200" fill="none" stroke="#E9FFF2" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={bx + bw} cy={by} r={13} fill="#E9FFF2" filter="url(#soft)" />
    <line x1={980} x2={1880} y1={800} y2={800} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    {[[bx, "9:30"], [bx + bw, "10:00"], [1860, "4:00"]].map(([x, s]) => <g key={s as string}><line x1={x as number} x2={x as number} y1={800} y2={815} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} /><text x={x as number} y={852} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={30} fill="#fff" opacity={0.65}>{s}</text></g>)}
    <MPill x={1430} y={960} s="APRIL 9, 2025" size={46} />
    <HL x={56} y={450} s={190} fill="#fff">TARIFFS</HL>
    <HL x={52} y={660} s={190} fill="url(#mint)">PAUSED.</HL>
  </svg>; };
const DayT3 = () => { const cx = 1450, cy = 470, R = 330;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="d3g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.3} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 10" />
    <Ticks cx={cx} cy={cy} r={R + 70} n={180} o={0.5} />
    {Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2 + Math.PI / 8; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; return <g key={i}><line x1={cx + Math.cos(a) * 190} y1={cy + Math.sin(a) * 190} x2={cx + Math.cos(a) * (R - 64)} y2={cy + Math.sin(a) * (R - 64)} stroke="#fff" strokeOpacity={0.15} strokeWidth={1.5} /><circle cx={x} cy={y} r={52} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} strokeDasharray="5 7" /></g>; })}
    <circle cx={cx} cy={cy} r={260} fill="url(#d3g)" />
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={5} filter="url(#soft)" />
    <rect x={cx - 80} y={cy - 50} width={160} height={100} fill={POS} fillOpacity={0.18} stroke="#E9FFF2" strokeWidth={5} />
    <line x1={cx + 80} y1={cy - 50} x2={cx + 135} y2={cy - 105} stroke="#E9FFF2" strokeWidth={7} strokeLinecap="round" />
    <HL x={56} y={380} s={200} fill="#fff">NOT AI.</HL>
    <HL x={56} y={560} s={150} fill="url(#mint)">NOT AN</HL>
    <HL x={56} y={710} s={150} fill="url(#mint)">INDICATOR.</HL>
    <MPill x={400} y={880} s="6.6M MINUTE BARS · 10 MARKETS" size={36} />
  </svg>; };
const DayT4 = () => { const ax0 = 300, ax1 = 1620, y = 820, bx = 300, bw = 210, by = 640, bh = 120;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="d4g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.22} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={960} cy={300} rx={900} ry={260} fill="url(#d4g)" />
    <text x={960} y={370} textAnchor="middle" fontFamily={display} fontSize={300} fontWeight={800} fill="url(#mint)" letterSpacing="-0.05em" style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.3)", strokeWidth: 6 }}>+$96,825</text>
    <text x={960} y={480} textAnchor="middle" fontFamily={display} fontSize={64} fontWeight={700} fill="#fff" letterSpacing="0.02em">NASDAQ FUTURES · 2020–2026</text>
    {Array.from({ length: 79 }, (_, i) => { const x = ax0 + (i / 78) * (ax1 - ax0); const maj = i % 6 === 0; return <line key={i} x1={x} x2={x} y1={y} y2={y + (maj ? 26 : 12)} stroke="#fff" strokeOpacity={maj ? 0.6 : 0.3} strokeWidth={maj ? 2.5 : 1.5} />; })}
    <line x1={ax0} x2={ax1} y1={y} y2={y} stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    {[by, by + bh].map((yy, i) => <line key={i} x1={bx + bw} x2={ax1} y1={yy} y2={yy} stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="10 10" />)}
    <rect x={bx} y={by} width={bw} height={bh} fill={POS} fillOpacity={0.14} stroke="#fff" strokeWidth={5} />
    <path d={`M${bx + bw + 30},${by} C${bx + bw + 400},${by - 20} ${1300},${by - 40} ${1600},${by - 120}`} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={26} strokeLinecap="round" filter="url(#soft)" /><path d={`M${bx + bw + 30},${by} C${bx + bw + 400},${by - 20} ${1300},${by - 40} ${1600},${by - 120}`} fill="none" stroke="#E9FFF2" strokeWidth={8} strokeLinecap="round" /><path d={`M${1548},${by - 128} L${1604},${by - 122} L${1580},${by - 72}`} fill="none" stroke="#E9FFF2" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={bx + bw + 30} cy={by} r={11} fill="#E9FFF2" />
    {[[ax0, "9:30"], [bx + bw, "10:00"], [ax1, "4:00"]].map(([x, s]) => <text key={s as string} x={x as number} y={y + 70} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={34} fill="#fff" opacity={0.7}>{s}</text>)}
  </svg>; };
const DayT5 = () => { const cx = 1450, cy = 470, w0 = 200, h0 = 130;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[4, 3, 2, 1].map((k) => { const w = w0 + (k - 1) * 150, h = h0 + (k - 1) * 120; return <g key={k}><rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={6} fill="none" stroke={k === 1 ? "#fff" : "#A6EBC5"} strokeOpacity={k === 1 ? 1 : 0.75 - k * 0.12} strokeWidth={k === 1 ? 5 : 2.5} strokeDasharray={k === 1 ? undefined : "8 9"} />
      <text x={cx + w / 2 - 12} y={cy + h / 2 - 14} textAnchor="end" fontFamily={display} fontWeight={700} fontSize={30} fill="#A6EBC5" opacity={k === 1 ? 0 : 0.9}>{k}×</text></g>; })}
    <rect x={cx - w0 / 2} y={cy - h0 / 2} width={w0} height={h0} fill={POS} fillOpacity={0.16} />
    <path d={`M${cx + w0 / 2},${cy - h0 / 2} L${1860},${120}`} stroke={POS} strokeOpacity={0.3} strokeWidth={28} strokeLinecap="round" filter="url(#soft)" />
    <path d={`M${cx + w0 / 2},${cy - h0 / 2} L${1860},${120}`} stroke="#E9FFF2" strokeWidth={9} strokeLinecap="round" />
    <path d="M1800,118 L1862,118 L1858,180" fill="none" stroke="#E9FFF2" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={cx + w0 / 2} cy={cy - h0 / 2} r={13} fill="#E9FFF2" filter="url(#soft)" />
    <HL x={40} y={500} s={420} fill="url(#mint)">4×</HL>
    <HL x={60} y={660} s={110} fill="#fff">THE SLIPPAGE.</HL>
    <MPill x={290} y={850} s="STILL ALIVE" size={54} />
  </svg>; };
const DayT6 = () => { const cx = 1450, cy = 560, R = 360; const P = (m: number, r: number) => [cx + Math.sin((m / 390) * 2 * Math.PI) * r, cy - Math.cos((m / 390) * 2 * Math.PI) * r] as const;
  const [ex, ey] = P(30, R - 20);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 60} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: 360 }, (_, i) => { const m = 30 + i; const [x, y] = P(m, R - 40 - (i % 3) * 14); return <circle key={i} cx={x} cy={y} r={2.2} fill="#fff" opacity={0.35} />; })}
    <path d={`M${cx},${cy} L${cx},${cy - R + 20} A${R - 20},${R - 20} 0 0 1 ${ex},${ey} Z`} fill={POS} fillOpacity={0.35} stroke="#E9FFF2" strokeWidth={4} filter="url(#soft)" />
    {Array.from({ length: 31 }, (_, m) => { const [x0, y0] = P(m, R + 4), [x1, y1] = P(m, R + 30); return <line key={m} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#A6EBC5" strokeWidth={2.5} />; })}
    {(() => { const [x, y] = P(0, R + 60), [x2, y2] = P(30, R + 70); return <><text x={x - 20} y={y + 10} textAnchor="end" fontFamily={display} fontWeight={600} fontSize={34} fill="#fff" opacity={0.75}>9:30</text><text x={x2 + 20} y={y2 + 12} textAnchor="start" fontFamily={display} fontWeight={600} fontSize={34} fill="#A6EBC5">10:00</text></>; })()}
    <circle cx={cx} cy={cy} r={14} fill="#E9FFF2" filter="url(#soft)" />
    <HL x={56} y={460} s={300} fill="#fff">WAIT.</HL>
    <HL x={60} y={630} s={130} fill="url(#mint)">30 MINUTES.</HL>
    <MPill x={360} y={820} s="2 NUMBERS · 0 INDICATORS" size={38} />
  </svg>; };

// hfpaper options PaperT1–T6 (user 2026-12-04; numbers only from remotion/src/videos/hfpaper/data.ts SRC/EXT; DONT_PRINT respected; no "death"; no minus signs; no series drawn).
const PaperT1 = () => { const cx = 1440, cy = 450, ga = Math.PI * (3 - Math.sqrt(5)); const N = 75, Rm = 330; const extra = new Set<number>(); const r = rng(75); while (extra.size < 15) extra.add(Math.floor(r() * N));
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={Rm + 70} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <Ticks cx={cx} cy={cy} r={Rm + 48} n={150} o={0.6} />
    <circle cx={cx} cy={cy} r={Rm + 8} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: N }, (_, n) => { const rr = (Rm - 40) * Math.sqrt((n + 0.5) / N), a = n * ga; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; const m = extra.has(n);
      return m ? <g key={n}><circle cx={x} cy={y} r={30} fill={POS} opacity={0.2} /><circle cx={x} cy={y} r={17} fill="#E9FFF2" filter="url(#soft)" /></g> : <circle key={n} cx={x} cy={y} r={15} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.5} />; })}
    <HL x={50} y={440} s={360} fill="#fff">$6M</HL>
    <HL x={60} y={620} s={140} fill="url(#mint)">BUYS $7.5M</HL>
    <MPill x={380} y={810} s="80% OF THE LOWEST CLOSE" size={38} />
  </svg>; };
const PaperT2 = () => { const ox = 1020, oy = 760, ex = 1760, sy = 230, py = 600;
  return <svg width={1920} height={1080}><Grads /><Soft />
    {[180, 340, 500, 660, 820].map((rr) => <path key={rr} d={`M${ox + rr},${oy} A${rr},${rr} 0 0 0 ${ox + rr * Math.cos(-1.2)},${oy + rr * Math.sin(-1.2)}`} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.5} strokeDasharray="2 9" />)}
    <line x1={ox} y1={oy} x2={ex} y2={py} stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeDasharray="12 12" />
    <line x1={ox} y1={oy} x2={ex} y2={sy} stroke={POS} strokeOpacity={0.3} strokeWidth={26} strokeLinecap="round" filter="url(#soft)" />
    <line x1={ox} y1={oy} x2={ex} y2={sy} stroke="#E9FFF2" strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />
    <circle cx={ox} cy={oy} r={14} fill="#F2C46D" />
    <circle cx={ex} cy={py} r={14} fill="#fff" />
    <circle cx={ex} cy={sy} r={22} fill="#E9FFF2" filter="url(#soft)" />
    <LPill x={ox + 20} y={oy + 90} s="$10,000" size={36} />
    <MPill x={ex - 60} y={sy - 60} s="$18,372" size={56} />
    <LPill x={ex - 60} y={py + 80} s="S&P $11,519" size={36} />
    <HL x={56} y={450} s={320} fill="#fff">$10K</HL>
    <HL x={60} y={620} s={140} fill="url(#mint)">VS THE S&amp;P</HL>
    <MPill x={330} y={800} s="915 TRADES · 2 YEARS" size={40} />
  </svg>; };
const PaperT3 = () => { const px = 1110, py = 80, pw = 660, ph = 860; const r = rng(487);
  const rows = Array.from({ length: 22 }, (_, i) => i);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <g transform={`rotate(4 ${px + pw / 2} ${py + ph / 2})`}>
      <rect x={px + 18} y={py + 22} width={pw} height={ph} rx={10} fill="#000" opacity={0.35} />
      <rect x={px} y={py} width={pw} height={ph} rx={10} fill="#F4F6F2" />
      <rect x={px + 90} y={py + 70} width={480} height={22} rx={6} fill="#1A2420" opacity={0.85} />
      <rect x={px + 150} y={py + 108} width={360} height={22} rx={6} fill="#1A2420" opacity={0.85} />
      <text x={px + pw / 2} y={py + 180} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={26} fill="#1A2420" opacity={0.7}>HILLION &amp; VERMAELEN · INSEAD</text>
      {rows.map((i) => { const y = py + 240 + i * 27; const w = 520 - (i % 5 === 4 ? 200 : r() * 40); return i === 8 ? null : <rect key={i} x={px + 70} y={y} width={w} height={11} rx={5} fill="#1A2420" opacity={0.28} />; })}
      <rect x={px + 50} y={py + 240 + 8 * 27 - 34} width={560} height={66} rx={8} fill={POS} />
      <text x={px + 330} y={py + 240 + 8 * 27 + 13} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={40} fill="#062014">in 85% of the cases</text>
    </g>
    <HL x={50} y={470} s={380} fill="url(#mint)">85%</HL>
    <HL x={60} y={620} s={130} fill="#fff">IN A BULL</HL>
    <HL x={60} y={760} s={130} fill="#fff">MARKET.</HL>
    <MPill x={300} y={920} s="487 DEALS STUDIED" size={40} />
  </svg>; };
const PaperT4 = () => { const cx = 1450, cy = 470, R = 400, N = 915, ga = Math.PI * (3 - Math.sqrt(5)); const K = Math.round(0.63 * N); const r = rng(915);
  const idx = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } const win = new Set(idx.slice(0, K));
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 50} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const m = i < 63; return <line key={i} x1={cx + Math.cos(a) * (R + 10)} y1={cy + Math.sin(a) * (R + 10)} x2={cx + Math.cos(a) * (R + (i % 5 ? 24 : 38))} y2={cy + Math.sin(a) * (R + (i % 5 ? 24 : 38))} stroke={m ? "#A6EBC5" : "#fff"} strokeOpacity={m ? 0.95 : 0.3} strokeWidth={i % 5 ? 2 : 3} />; })}
    {Array.from({ length: N }, (_, n) => { const rr = (R - 10) * Math.sqrt((n + 0.5) / N), a = n * ga; const w = win.has(n); return <circle key={n} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={w ? 6 : 4.5} fill={w ? POS : "none"} stroke={w ? "none" : "#fff"} strokeOpacity={0.45} strokeWidth={1.5} />; })}
    <HL x={44} y={480} s={400} fill="url(#mint)">+7%</HL>
    <HL x={60} y={650} s={170} fill="#fff">A TRADE.</HL>
    <MPill x={380} y={830} s="63% WINNERS · AFTER COSTS" size={38} />
  </svg>; };
const PaperT5 = () => { const x0 = 1000, x1 = 1860, cy = 500, A = 210; const f = (u: number) => Math.sin(u * Math.PI * 3.2 + 0.4) * (0.75 + 0.25 * Math.cos(u * 5));
  let pw = "", pm = ""; for (let i = 0; i <= 160; i++) { const u = i / 160, x = x0 + u * (x1 - x0), v = f(u) * A; pw += `${i ? "L" : "M"}${x.toFixed(1)},${(cy + v).toFixed(1)}`; pm += `${i ? "L" : "M"}${x.toFixed(1)},${(cy - v).toFixed(1)}`; }
  const troughs = Array.from({ length: 161 }, (_, i) => i / 160).filter((u, i, a) => i > 0 && i < 160 && f(u) > f(a[i - 1]) && f(u) > f(a[i + 1]));
  return <svg width={1920} height={1080}><Grads /><Soft />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={x0 + i * 78} x2={x0 + i * 78} y1={220} y2={780} stroke="#fff" strokeOpacity={0.06} strokeWidth={1.5} />)}
    <line x1={x0 - 20} x2={x1 + 20} y1={cy} y2={cy} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 8" />
    <path d={pw} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} />
    <path d={pm} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={22} filter="url(#soft)" />
    <path d={pm} fill="none" stroke="#E9FFF2" strokeWidth={5} />
    {troughs.map((u) => { const x = x0 + u * (x1 - x0); return <g key={u}><line x1={x} x2={x} y1={cy + f(u) * A} y2={cy - f(u) * A} stroke="#A6EBC5" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="3 6" /><circle cx={x} cy={cy + f(u) * A} r={9} fill="#fff" /><circle cx={x} cy={cy - f(u) * A} r={15} fill="#E9FFF2" filter="url(#soft)" /></g>; })}
    <LPill x={1150} y={870} s="S&P 500" size={32} />
    <MPill x={1560} y={875} s="THE MIRROR" size={40} />
    <HL x={56} y={420} s={160} fill="#fff">S&amp;P DIPS.</HL>
    <HL x={50} y={640} s={230} fill="url(#mint)">+0.49%</HL>
    <MPill x={340} y={820} s="AVERAGE DAY · BACKTEST" size={36} />
  </svg>; };
const PaperT6 = () => { const gx = 1060, gy = 200, sx = 112, sy = 112; const hit = 22; const first = 1;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="p6g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.4} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    {["M", "T", "W", "T", "F", "S", "S"].map((d, j) => <text key={j} x={gx + j * sx} y={gy - 40} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={28} fill="#fff" opacity={0.5}>{d}</text>)}
    {Array.from({ length: 35 }, (_, k) => { const day = k - first + 1; const i = Math.floor(k / 7), j = k % 7; const x = gx + j * sx, y = gy + i * sy + 20; if (day < 1 || day > 31) return null; const h = day === hit;
      return h ? <g key={k}><circle cx={x} cy={y} r={160} fill="url(#p6g)" /><circle cx={x} cy={y} r={50} fill="none" stroke="#E9FFF2" strokeWidth={6} filter="url(#soft)" /><text x={x} y={y + 16} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={44} fill="#E9FFF2">?</text></g>
        : <g key={k}><rect x={x - 42} y={y - 42} width={84} height={84} rx={14} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={2} /><text x={x} y={y + 10} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={28} fill="#fff" opacity={0.4}>{day}</text></g>; })}
    <HL x={56} y={430} s={150} fill="#fff">IT'S ON A</HL>
    <HL x={56} y={600} s={150} fill="url(#mint)">CALENDAR.</HL>
    <MPill x={380} y={790} s="SEC FILINGS · 4,212 DEALS" size={38} />
  </svg>; };

// bots2 options (v2 NOT run: v2 only as dashed/empty schematics; numbers = v1 tagged V1, or cited study tagged with its source).
const Bot2T1 = () => { const cx = 1440, cy = 470, R = 360; const d2r = Math.PI / 180;
  const arc = (a0: number, a1: number, r: number) => `M${cx + Math.cos(a0 * d2r) * r},${cy + Math.sin(a0 * d2r) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1 * d2r) * r},${cy + Math.sin(a1 * d2r) * r}`;
  const lit = [3, 4]; const lab: Record<number, string> = { 3: "PRICE", 4: "CLOCK" };
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="b2t1g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.28} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={R + 120} fill="url(#b2t1g)" />
    <circle cx={cx} cy={cy} r={R + 70} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: 8 }, (_, i) => { const a0 = -90 + i * 45 + 4, a1 = a0 + 37; const am = (a0 + a1) / 2;
      return lit.includes(i) ? <g key={i}><path d={arc(a0, a1, R)} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={56} strokeLinecap="round" /><path d={arc(a0, a1, R)} fill="none" stroke="#E9FFF2" strokeWidth={16} strokeLinecap="round" filter="url(#soft)" />
        <text x={cx + Math.cos(am * d2r) * (R + 88)} y={cy + Math.sin(am * d2r) * (R + 88) + 14} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={40} fill="#fff" letterSpacing="0.04em">{lab[i]}</text></g>
        : <path key={i} d={arc(a0, a1, R)} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={10} strokeLinecap="round" strokeDasharray="3 16" />; })}
    {Array.from({ length: 180 }, (_, k) => { const a = (k / 180) * Math.PI * 2; const r0 = 118, r1 = R - 50 - (k % 3) * 28; return <line key={k} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={k % 4 ? "#fff" : POS} strokeOpacity={k % 4 ? 0.16 : 0.5} strokeWidth={1.5} />; })}
    <circle cx={cx} cy={cy} r={R - 34} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    <circle cx={cx} cy={cy} r={110} fill="#04090D" stroke="#E9FFF2" strokeWidth={4} filter="url(#soft)" />
    <circle cx={cx - 34} cy={cy - 36} r={20} fill="#fff" opacity={0.9} />
    <HL x={56} y={420} s={170} fill="#fff">THEY SAW</HL>
    <HL x={52} y={640} s={200} fill="url(#mint)">2 THINGS.</HL>
    <MPill x={400} y={830} s="+ 6 NEW SENSES" size={50} />
  </svg>; };
const Bot2T2 = () => { const cx = 1430, cy = 480, R = 320; const d2r = Math.PI / 180;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <rect x={960} y={60} width={930} height={900} rx={18} fill="rgba(8,30,44,0.55)" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
    {Array.from({ length: 31 }, (_, i) => <line key={`v${i}`} x1={960 + i * 30} y1={60} x2={960 + i * 30} y2={960} stroke="#fff" strokeOpacity={i % 5 ? 0.05 : 0.13} strokeWidth={1} />)}
    {Array.from({ length: 30 }, (_, i) => <line key={`h${i}`} x1={960} y1={60 + i * 30} x2={1890} y2={60 + i * 30} stroke="#fff" strokeOpacity={i % 5 ? 0.05 : 0.13} strokeWidth={1} />)}
    <line x1={cx - R - 60} y1={cy} x2={cx + R + 60} y2={cy} stroke="#fff" strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="30 8 4 8" />
    <line x1={cx} y1={cy - R - 60} x2={cx} y2={cy + R + 60} stroke="#fff" strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="30 8 4 8" />
    {[R, R * 0.72, R * 0.44].map((rr, k) => <circle key={rr} cx={cx} cy={cy} r={rr} fill="none" stroke={k ? "#fff" : "#E9FFF2"} strokeOpacity={k ? 0.5 : 0.95} strokeWidth={k ? 2 : 3} strokeDasharray={k === 1 ? "10 8" : undefined} />)}
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.6} />
    {Array.from({ length: 8 }, (_, i) => { const a = (-90 + 22.5 + i * 45) * d2r; const x0 = cx + Math.cos(a) * R * 0.72, y0 = cy + Math.sin(a) * R * 0.72; const x1 = cx + Math.cos(a) * (R + 70), y1 = cy + Math.sin(a) * (R + 70);
      return <g key={i}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={POS} strokeOpacity={0.8} strokeWidth={2} /><circle cx={x0} cy={y0} r={7} fill={POS} />
        <circle cx={x1} cy={y1} r={36} fill="#04090D" stroke={POS} strokeWidth={3} filter="url(#soft)" /><text x={x1} y={y1 + 15} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={42} fill="#E9FFF2">{i + 1}</text></g>; })}
    <circle cx={cx} cy={cy} r={14} fill="#E9FFF2" filter="url(#soft)" />
    <rect x={1620} y={880} width={250} height={60} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />
    <text x={1745} y={920} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={26} fill="#fff" opacity={0.8} letterSpacing="0.08em">DESIGN ONLY</text>
    <HL x={40} y={600} s={520} fill="url(#mint)">8</HL>
    <HL x={56} y={760} s={150} fill="#fff">UPGRADES.</HL>
    <MPill x={350} y={920} s="FROM 22 PAPERS" size={48} />
  </svg>; };
const Bot2T3 = () => { const px = 1200, py = 520, s = 360; const A = [px, py - s * 0.62], B = [px - s * 0.54, py + s * 0.31], Cc = [px + s * 0.54, py + s * 0.31];
  const inn = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; const out = [(A[0] + Cc[0]) / 2 + 6, (A[1] + Cc[1]) / 2];
  const L = ["CARRY", "POSITIONING", "VOLATILITY", "FED CALENDAR", "ORDER FLOW", "CRYPTO"]; const ys = [150, 290, 430, 570, 710, 850];
  return <svg width={1920} height={1080}><Grads /><Soft />
    <line x1={960} y1={inn[1] + 150} x2={inn[0]} y2={inn[1]} stroke="#fff" strokeOpacity={0.3} strokeWidth={22} strokeLinecap="round" />
    <line x1={960} y1={inn[1] + 150} x2={inn[0]} y2={inn[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" filter="url(#soft)" />
    {ys.map((y, i) => { const ex = 1880, ey = y; const t = 0.36; const lx = out[0] + (ex - out[0]) * t, ly = out[1] + (ey - out[1]) * t;
      return <g key={i}><path d={`M${out[0]},${out[1]} L${ex},${ey}`} stroke={POS} strokeOpacity={0.25} strokeWidth={18} strokeLinecap="round" />
        <path d={`M${out[0]},${out[1]} L${ex},${ey}`} stroke={i % 2 ? "#A6EBC5" : "#E9FFF2"} strokeWidth={4} strokeLinecap="round" filter="url(#soft)" />
        <text x={lx + 10} y={ly - 18} fontFamily={display} fontWeight={700} fontSize={30} fill="#fff" letterSpacing="0.04em" transform={`rotate(${(Math.atan2(ey - out[1], ex - out[0]) * 180) / Math.PI} ${lx + 10} ${ly - 18})`}>{L[i]}</text></g>; })}
    <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${Cc[0]},${Cc[1]} Z`} fill="rgba(4,9,13,0.85)" stroke="#E9FFF2" strokeWidth={4} strokeLinejoin="round" filter="url(#soft)" />
    {[0.75, 0.5].map((k) => <path key={k} d={`M${px},${py - s * 0.62 * k} L${px - s * 0.54 * k},${py + s * 0.31 * k} L${px + s * 0.54 * k},${py + s * 0.31 * k} Z`} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={1.5} strokeDasharray="3 7" transform={`translate(0 ${(1 - k) * s * 0.0})`} />)}
    <HL x={56} y={430} s={190} fill="#fff">BEYOND</HL>
    <HL x={52} y={650} s={220} fill="url(#mint)">PRICE.</HL>
    <MPill x={360} y={840} s="CARRY · FED · FLOW" size={44} />
  </svg>; };
const Bot2T4 = () => { const cx = 1440, cy = 480; const N = 137; const turns = 3.6; const r0 = 50, r1 = 400;
  const P = (i: number) => { const u = i / (N - 1); const a = -Math.PI / 2 + u * turns * Math.PI * 2; const r = r0 + (r1 - r0) * u; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, a] as const; };
  let path = ""; for (let i = 0; i <= 400; i++) { const u = i / 400; const a = -Math.PI / 2 + u * turns * Math.PI * 2; const r = r0 + (r1 - r0) * u; path += `${i ? "L" : "M"}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`; }
  const [ex, ey] = P(N - 1);
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={r1 + 50} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    <path d={path} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={14} />
    <path d={path} fill="none" stroke="#E9FFF2" strokeOpacity={0.8} strokeWidth={2.5} />
    {Array.from({ length: N }, (_, i) => { const [x, y, a] = P(i); const yr = 1880 + i; const dec = yr % 10 === 0; const L = dec ? 26 : 12;
      return <line key={i} x1={x - Math.cos(a) * L} y1={y - Math.sin(a) * L} x2={x + Math.cos(a) * L} y2={y + Math.sin(a) * L} stroke={dec ? POS : "#fff"} strokeOpacity={dec ? 0.95 : 0.45} strokeWidth={dec ? 3.5 : 1.8} />; })}
    <circle cx={cx} cy={cy - r0} r={10} fill="#fff" />
    <text x={cx} y={cy + 14} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={36} fill="#fff" opacity={0.85}>1880</text>
    <circle cx={ex} cy={ey} r={46} fill={POS} opacity={0.22} /><circle cx={ex} cy={ey} r={18} fill="#E9FFF2" filter="url(#soft)" />
    <text x={ex + 40} y={ey - 34} fontFamily={display} fontWeight={700} fontSize={40} fill="#fff">2016</text>
    <HL x={40} y={560} s={420} fill="url(#mint)">137</HL>
    <HL x={60} y={740} s={170} fill="#fff">YEARS.</HL>
    <MPill x={380} y={910} s="AQR STUDY · 67 MARKETS" size={40} />
  </svg>; };
const Bot2T5 = () => { const big = 330, small = Math.round(330 * Math.sqrt(93 / 5726)); const bx = 1360, by = 470, sx = 1740, sy = 760;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <defs><radialGradient id="b2t5g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.35} /><stop offset="0.7" stopColor="#4FD08C" stopOpacity={0.12} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient></defs>
    <circle cx={bx} cy={by} r={big + 110} fill="url(#b2t5g)" />
    <Ticks cx={bx} cy={by} r={big + 40} n={120} o={0.6} />
    {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={bx} cy={by} r={big * (k + 1) / 16} fill="none" stroke={k === 15 ? "#E9FFF2" : POS} strokeOpacity={k === 15 ? 1 : 0.25 + 0.03 * k} strokeWidth={k === 15 ? 4 : 1.8} filter={k === 15 ? "url(#soft)" : undefined} />)}
    <text x={bx} y={by + 22} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={56} fill="#fff" letterSpacing="0.04em">EVOLVED</text>
    <circle cx={sx} cy={sy} r={small} fill="none" stroke="#fff" strokeWidth={3} />
    <circle cx={sx} cy={sy} r={small * 0.5} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.5} />
    <text x={sx} y={sy + small + 52} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={32} fill="#fff" opacity={0.85}>RANDOM TWIN</text>
        <HL x={50} y={460} s={240} fill="url(#mint)">$5,726</HL>
    <HL x={60} y={640} s={170} fill="#fff">vs $93</HL>
    <MPill x={380} y={830} s="V1 · 9 UNSEEN MONTHS" size={42} />
  </svg>; };
const Bot2T6 = () => { const cx = 1440, cy = 560, R = 340; const ga = Math.PI * (3 - Math.sqrt(5)); const N = 1300; const r = rng(137);
  const pts = Array.from({ length: N }, (_, n) => { const rr = (R - 12) * Math.sqrt((n + 0.5) / N), a = n * ga; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, rr / R, r()] as const; });
  const pick = pts.reduce((b, p, i) => Math.hypot(p[0] - cx - 110, p[1] - cy - 90) < Math.hypot(pts[b][0] - cx - 110, pts[b][1] - cy - 90) ? i : b, 0);
  const [hx, hy] = pts[pick]; const kx = hx, ky = hy - 190, w = 210, h = 120;
  const crown = `M${kx - w / 2},${ky + h / 2} L${kx - w / 2},${ky - h / 2} L${kx - w / 4},${ky} L${kx},${ky - h * 0.75} L${kx + w / 4},${ky} L${kx + w / 2},${ky - h / 2} L${kx + w / 2},${ky + h / 2} Z`;
  return <svg width={1920} height={1080}><Grads /><Soft />
    <circle cx={cx} cy={cy} r={R + 50} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="2 10" />
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    <Ticks cx={cx} cy={cy} r={R} n={120} o={0.5} />
    {pts.map(([x, y, q], i) => i === pick ? null : <circle key={i} cx={x} cy={y} r={1.4 + 1.4 * (1 - q)} fill="#E9FFF2" opacity={0.14 + 0.28 * (1 - q)} />)}
    {[70, 46, 26].map((rr, k) => <circle key={rr} cx={hx} cy={hy} r={rr} fill="none" stroke={POS} strokeOpacity={[0.35, 0.6, 1][k]} strokeWidth={[1.5, 2.5, 4][k]} />)}
    <circle cx={hx} cy={hy} r={10} fill="#E9FFF2" filter="url(#soft)" />
    <line x1={hx} y1={hy - 72} x2={hx} y2={ky + h / 2 + 8} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="3 7" />
    <path d={crown} fill="rgba(4,9,13,0.6)" stroke="#E9FFF2" strokeWidth={5} strokeLinejoin="round" filter="url(#soft)" />
    {[-w / 2, 0, w / 2].map((dx, k) => <circle key={k} cx={kx + dx} cy={k === 1 ? ky - h * 0.75 : ky - h / 2} r={11} fill={POS} />)}
    <HL x={56} y={420} s={150} fill="#fff">WHO GETS</HL>
    <HL x={50} y={600} s={150} fill="url(#mint)">THE CROWN?</HL>
    <MPill x={330} y={790} s="1 OF 37,000,000" size={48} />
  </svg>; };

const bot2s = (v: string) => { const K = BOT2S[v] ?? BOT3S[v] ?? DENNISS[v] ?? QLEARNS[v] ?? NILLS[v]; return K ? <AbsoluteFill><K /></AbsoluteFill> : null; };

export const Thumb: React.FC<{ v: string }> = ({ v }) => <AbsoluteFill style={{ background: "#04090D" }}>
  <Bg mode="mixHorizon" />
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(4,9,13,0.55) 0%, rgba(4,9,13,0.25) 60%, rgba(4,9,13,0) 100%)" }} />
  {bot2s(v) ?? <AbsoluteFill>{v === "b2_t1" ? <Bot2T1 /> : v === "b2_t2" ? <Bot2T2 /> : v === "b2_t3" ? <Bot2T3 /> : v === "b2_t4" ? <Bot2T4 /> : v === "b2_t5" ? <Bot2T5 /> : v === "b2_t6" ? <Bot2T6 /> : v === "day_t1" ? <DayT1 /> : v === "day_t2" ? <DayT2 /> : v === "day_t3" ? <DayT3 /> : v === "day_t4" ? <DayT4 /> : v === "day_t5" ? <DayT5 /> : v === "day_t6" ? <DayT6 /> : v === "paper_t1" ? <PaperT1 /> : v === "paper_t2" ? <PaperT2 /> : v === "paper_t3" ? <PaperT3 /> : v === "paper_t4" ? <PaperT4 /> : v === "paper_t5" ? <PaperT5 /> : v === "paper_t6" ? <PaperT6 /> : v === "ai_t1" ? <AiT1 /> : v === "ai_t2" ? <AiT2 /> : v === "ai_t3" ? <AiT3 /> : v === "ai_t4" ? <AiT4 /> : v === "ai_t5" ? <AiT5 /> : v === "ai_t6" ? <AiT6 /> : v === "trump_t1" ? <TrumpT1 /> : v === "trump_t2" ? <TrumpT2 /> : v === "trump_t3" ? <TrumpT3 /> : v === "trump_t4" ? <TrumpT4 /> : v === "trump_t5" ? <TrumpT5 /> : v === "trump_t6" ? <TrumpT6 /> : v === "congress_v1" ? <CongressV1 /> : v === "aisystem_v1" ? <AisystemV1 /> : v === "hfpaper_v1" ? <HfpaperV1 /> : v === "news830_v1" ? <News830V1 /> : v === "daytrade_v1" ? <DaytradeV1 /> : v === "win90_v1" ? <Win90V1 /> : v === "trump_v1" ? <TrumpV1 /> : v === "knew_t1" ? <KnewT1 /> : v === "knew_t2" ? <KnewT2 /> : v === "knew_t3" ? <KnewT3 /> : v === "knew_t4" ? <KnewT4 /> : v === "knew_t5" ? <KnewT5 /> : v === "knew_t6" ? <KnewT6 /> : v === "bots_t1" ? <BotsT1 /> : v === "bots_t2" ? <BotsT2 /> : v === "bots_t3" ? <BotsT3 /> : v === "bots_t4" ? <BotsT4 /> : v === "bots_t5" ? <BotsT5 /> : v === "poly_t1" ? <PolyT1 /> : v === "poly_t2" ? <PolyT2 /> : v === "poly_t3" ? <PolyT3 /> : v === "poly_t4" ? <PolyT4 /> : v === "poly_t5" ? <PolyT5 /> : v === "prop_a" ? <PropA /> : v === "prop_b" ? <PropB /> : v === "prop_c" ? <PropC /> : v === "prop_d" ? <PropD /> : v === "prop_e" ? <PropE /> : v === "knew_v1" ? <KnewV1 /> : v === "prop_v1" ? <PropV1 /> : v === "poly_v1" ? <PolyV1 /> : v === "hft_v1" ? <HftV1 /> : v === "legends_v1" ? <LegendsV1 /> : v === "opt_v1" ? <OptV1 /> :v === "bots_v2" ? <BotsV2 /> :v === "bots_v1" ? <BotsV1 /> :v === "bn_v1" ? <BnV1 /> : v === "wh_v1" ? <WhV1 /> : v === "qm_v1" ? <QmV1 /> : v === "ta_v1" ? <TaV1b /> : v === "exits_v1" ? <ExitsV1 /> : v === "claude_v1" ? <ClaudeV1 /> : v === "carry_v3" ? <CarryV3 /> : v === "gpt_v7" ? <GptV7 /> : v === "orb_v2b" ? <OrbV2b /> : v === "orb_v2" ? <OrbV2 /> : v === "orb_v1" ? <OrbV1 /> : v === "carry_v1" ? <CarryV1 /> : v === "carry_v2" ? <CarryV2 /> : v === "gpt_v6" ? <GptV6 /> : <GptV5 />}</AbsoluteFill>}
</AbsoluteFill>;
