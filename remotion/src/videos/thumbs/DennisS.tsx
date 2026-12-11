// Dennis / Turtle Traders thumbnail options (item 2ElrQnn2cZE v2). Numbers ONLY from queue/items/2ElrQnn2cZE/v2/numbers.md:
// $1,600 → $350M = the legend (always tagged "THE LEGEND"), 23 recruits, $175M "the story says", 9 × 1% vs +25%, 20-candle breakout, 22 years old.
// House thumbnail language (hfpaper/daytrade/news830): Geist headline left (white + mint), ring geometry right, mint pill; faces stylized like TFace (Trump).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, POS } from "../../style/tokens";

const Grads = () => <defs>
  <linearGradient id="mint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9FFF2" /><stop offset="1" stopColor="#4FD08C" /></linearGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  <radialGradient id="dglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4FD08C" stopOpacity={0.16} /><stop offset="1" stopColor="#4FD08C" stopOpacity={0} /></radialGradient>
</defs>;
const HL: React.FC<{ x: number; y: number; s: number; fill: string; a?: "start" | "middle" | "end"; children: React.ReactNode }> = ({ x, y, s, fill, a = "start", children }) =>
  <text x={x} y={y} textAnchor={a} fontFamily={display} fontSize={s} fontWeight={800} fill={fill} letterSpacing="-0.05em" style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.3)", strokeWidth: s * 0.02 }}>{children}</text>;
const MPill: React.FC<{ x: number; y: number; s: string; size?: number }> = ({ x, y, s, size = 50 }) => { const w = s.length * size * 0.6 + size * 1.5;
  return <g><rect x={x - w / 2} y={y - size * 1.15} width={w} height={size * 1.75} rx={size * 0.88} fill={POS} /><text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={size} fill="#062014">{s}</text></g>; };
const WPill: React.FC<{ x: number; y: number; s: string; size?: number }> = ({ x, y, s, size = 38 }) => { const w = s.length * size * 0.6 + size * 1.3;
  return <g><rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.4} rx={size * 0.7} fill="#fff" /><text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={600} fontSize={size} fill="#0A0A0A">{s}</text></g>; };
const Ring: React.FC<{ cx: number; cy: number; R: number; n?: number; mint?: [number, number] }> = ({ cx, cy, R, n = 100, mint }) => {
  const P = (f: number, r: number) => [cx + Math.sin(f * 2 * Math.PI) * r, cy - Math.cos(f * 2 * Math.PI) * r] as const;
  return <g>
    <circle cx={cx} cy={cy} r={R + 130} fill="url(#dglow)" />
    <circle cx={cx} cy={cy} r={R + 58} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} strokeDasharray="2 10" />
    {Array.from({ length: n }, (_, i) => { const f = i / n; const m = mint && f >= mint[0] && f <= mint[1]; const [x0, y0] = P(f, R + 4), [x1, y1] = P(f, R + (i % 5 ? 16 : 36));
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={m ? "#A6EBC5" : "#fff"} strokeOpacity={m ? 0.95 : i % 5 ? 0.28 : 0.6} strokeWidth={i % 5 ? 2 : 3} />; })}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
  </g>; };
// Stylized face: grayscale duotone/halftone, screen-blended, soft circular mask (same treatment as TFace).
const Face: React.FC<{ src: string; x: number; y: number; w: number; h: number; mode?: "duo" | "half" | "mono"; tint?: string; m?: string; pos?: string }> = ({ src, x, y, w, h, mode = "duo", tint = "#9FE8C0", m = "radial-gradient(ellipse 48% 50% at 50% 45%, #000 55%, transparent 100%)", pos = "50% 30%" }) =>
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, mixBlendMode: "screen", WebkitMaskImage: m, maskImage: m }}>
    <div style={{ position: "absolute", inset: 0, isolation: "isolate" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: "grayscale(1) contrast(1.3) brightness(1.1)" }} />
      {mode !== "mono" && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      {mode === "half" && <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, transparent 3.2px, #04090D 4.6px)", backgroundSize: "11px 11px" }} />}
    </div>
  </div>;
const DF = "tn1b/people/dennis_face.jpg", DY = "tn1b/people/dennis_young.jpg", EK = "tn1b/people/eckhardt.jpg";

// T1 — the legend: Dennis inside the ring, "$1,600 INTO $350M?"
const T1 = () => { const cx = 1440, cy = 430, R = 300;
  return <><Face src={DF} x={cx - 290} y={cy - 300} w={580} h={600} m="radial-gradient(circle 285px at 50% 50%, #000 82%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads />
      <Ring cx={cx} cy={cy} R={R} mint={[0, 0.22]} />
      <MPill x={cx} y={cy + R + 140} s="THE LEGEND · AGE 22" size={46} />
      <HL x={56} y={430} s={160} fill="#fff">$1,600</HL>
      <HL x={56} y={610} s={160} fill="#fff">INTO</HL>
      <HL x={50} y={850} s={250} fill="url(#mint)">$350M?</HL>
    </svg></AbsoluteFill></>; };

// T2 — 23 beginners: Dennis + a 23-dot lattice (21 white + 2 mint), "23 BEGINNERS. $175M."
const T2 = () => { const cx = 1440, cy = 430, R = 300;
  return <><Face src={DF} x={cx - 260} y={cy - 280} w={520} h={560} m="radial-gradient(circle 255px at 50% 50%, #000 80%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads />
      <Ring cx={cx} cy={cy} R={R} n={92} />
      {Array.from({ length: 23 }, (_, i) => { const a = i * (2 * Math.PI / 23) - Math.PI / 2; const x = cx + Math.cos(a) * (R + 92), y = cy + Math.sin(a) * (R + 92); const m = i >= 21;
        return <circle key={i} cx={x} cy={y} r={m ? 17 : 14} fill={m ? "#A6EBC5" : "#E9FFF2"} opacity={m ? 1 : 0.85} filter="url(#soft)" />; })}
      <MPill x={cx} y={cy + R + 190} s="$175M · THE STORY SAYS" size={44} />
      <HL x={56} y={420} s={300} fill="#fff">23</HL>
      <HL x={50} y={620} s={170} fill="url(#mint)">BEGINNERS.</HL>
      <WPill x={330} y={760} s="THE TURTLE TRADERS" size={42} />
    </svg></AbsoluteFill></>; };

// T3 — the debate: Eckhardt vs Dennis, "CAN TRADING BE TAUGHT?"
const T3 = () => { const y = 140;
  return <><Face src={EK} x={1070} y={y} w={400} h={520} m="radial-gradient(ellipse 46% 48% at 50% 44%, #000 60%, transparent 100%)" tint="#FFD9C8" pos="50% 25%" />
    <Face src={DF} x={1490} y={y} w={400} h={520} m="radial-gradient(ellipse 46% 48% at 50% 46%, #000 60%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads />
      <path d={`M1270,${y + 560} A300,140 0 0 0 1690,${y + 560}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 10" />
      <circle cx={1480} cy={y + 625} r={12} fill="#E9FFF2" filter="url(#soft)" />
      <WPill x={1270} y={y + 640} s="ECKHARDT" size={36} /><WPill x={1690} y={y + 640} s="DENNIS" size={36} />
      <MPill x={1480} y={y + 790} s="23 BEGINNERS TO PROVE IT" size={46} />
      <HL x={56} y={440} s={150} fill="#fff">CAN TRADING</HL>
      <HL x={56} y={630} s={150} fill="#fff">BE</HL>
      <HL x={50} y={840} s={200} fill="url(#mint)">TAUGHT?</HL>
    </svg></AbsoluteFill></>; };

// T4 — the secret: ring of 10 trade slots, 9 small ticks + one mint arc to +25%; "9 SMALL. 1 HUGE."
const T4 = () => { const cx = 1440, cy = 440, R = 300;
  const P = (f: number, r: number) => [cx + Math.sin(f * 2 * Math.PI) * r, cy - Math.cos(f * 2 * Math.PI) * r] as const;
  return <svg width={1920} height={1080}><Grads />
    <Ring cx={cx} cy={cy} R={R} n={100} mint={[0.9, 1]} />
    {Array.from({ length: 9 }, (_, i) => { const [x, y] = P((i + 0.5) / 10, R - 70); return <g key={i}><circle cx={x} cy={y} r={20} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} /><text x={x} y={y + 9} textAnchor="middle" fontFamily={display} fontWeight={700} fontSize={26} fill="#fff" fillOpacity={0.8}>1%</text></g>; })}
    {(() => { const [x0, y0] = P(0.9, R + 70), [x1, y1] = P(1, R + 70); return <path d={`M${x0},${y0} A${R + 70},${R + 70} 0 0 1 ${x1},${y1}`} fill="none" stroke="#A6EBC5" strokeWidth={14} strokeLinecap="round" filter="url(#soft)" />; })()}
    <text x={cx} y={cy + 50} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={150} fill="url(#mint)" letterSpacing="-0.04em">+25%</text>
    <MPill x={cx} y={cy + R + 150} s="9 × 1% vs ONE +25%" size={46} />
    <HL x={56} y={460} s={190} fill="#fff">9 SMALL.</HL>
    <HL x={50} y={700} s={230} fill="url(#mint)">1 HUGE.</HL>
  </svg>; };

// T5 — the wall breaks: wall line with 3 touches, one mint breakout arrow; Dennis badge; "THE WALL BREAKS."
const T5 = () => { const cx = 1440, cy = 470, R = 320; const wy = cy - 60;
  const zig = [[cx - 290, cy + 170], [cx - 200, wy], [cx - 140, cy + 110], [cx - 50, wy], [cx + 10, cy + 130], [cx + 100, wy], [cx + 150, cy + 60]];
  const d = zig.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("");
  return <><Face src={DF} x={60} y={600} w={300} h={330} mode="mono" m="radial-gradient(circle 140px at 50% 48%, #000 80%, transparent 100%)" />
    <AbsoluteFill><svg width={1920} height={1080}><Grads />
      <Ring cx={cx} cy={cy} R={R} n={100} />
      <line x1={cx - 300} x2={cx + 300} y1={wy} y2={wy} stroke="#fff" strokeWidth={5} strokeOpacity={0.8} />
      <path d={d} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} strokeLinejoin="round" />
      {[1, 3, 5].map((k) => <circle key={k} cx={zig[k][0]} cy={wy} r={12} fill="#fff" />)}
      <line x1={cx + 150} y1={cy + 60} x2={cx + 260} y2={cy - 230} stroke="#A6EBC5" strokeWidth={10} strokeLinecap="round" filter="url(#soft)" />
      <path d={`M${cx + 218},${cy - 215} L${cx + 264} ${cy - 240} L${cx + 276},${cy - 188}`} fill="none" stroke="#A6EBC5" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <MPill x={cx} y={cy + R + 150} s="20-CANDLE BREAKOUT" size={46} />
      <HL x={56} y={330} s={200} fill="#fff">THE WALL</HL>
      <HL x={50} y={560} s={230} fill="url(#mint)">BREAKS.</HL>
      <WPill x={520} y={780} s="RICHARD DENNIS" size={40} />
    </svg></AbsoluteFill></>; };

// T6 — big portrait left (young Dennis at the desk), numbers right: "$1,600 → $350M", pill "THE LEGEND · 9 YEARS".
const T6 = () => <><Face src={DY} x={-40} y={-20} w={1000} h={1120} mode="duo" m="radial-gradient(ellipse 48% 52% at 48% 42%, #000 55%, transparent 100%)" pos="50% 20%" />
  <AbsoluteFill><svg width={1920} height={1080}><Grads />
    <HL x={1860} y={380} s={180} fill="#fff" a="end">$1,600</HL>
    <path d="M1460,470 L1780,470 M1730,425 L1790,470 L1730,515" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <HL x={1860} y={760} s={290} fill="url(#mint)" a="end">$350M</HL>
    <MPill x={1500} y={930} s="THE LEGEND · 9 YEARS" size={46} />
  </svg></AbsoluteFill></>;

export const DENNISS: Record<string, React.FC> = { dn_t1: T1, dn_t2: T2, dn_t3: T3, dn_t4: T4, dn_t5: T5, dn_t6: T6 };
export { Grads, HL, MPill, WPill, Ring, Face };
