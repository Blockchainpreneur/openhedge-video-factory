// ORB v2 · 05_coin — new figures (the rest of the act reuses v1 ../../orb/figs/06).
// serious: a balance where the teacup outweighs the mathematics (p = 1/70) · today: the coin misses the podium entirely
// danger: a lever whose arm keeps growing past 4× (then the "?" motif from ./04).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, Lb, Hero, W } from "../../orb/figs/07";
import { SRC } from "../data";

const PE = (a: number) => `rgba(242,211,190,${a})`;
const R2 = (v: number) => `+${v.toFixed(2)}R`;

const Coin: React.FC<{ x: number; y: number; r: number; t: number; spin?: number; flat?: number; face?: string }> = ({ x, y, r, t, spin = 4, flat = 0, face }) => {
  const k = lerp(Math.max(0.08, Math.abs(Math.cos(t * spin))), 1, flat); const f = face ?? (Math.cos(t * spin) > 0 ? "L" : "S");
  return <g transform={`translate(${x},${y}) scale(1,${lerp(1, 0.32, flat)})`}>
    <ellipse rx={r * k} ry={r} fill="rgba(242,211,190,0.15)" stroke={C.peach} strokeWidth={4} />
    <ellipse rx={r * 0.8 * k} ry={r * 0.8} fill="none" stroke={C.peach} strokeOpacity={0.5} strokeDasharray="3 6" />
    <text y={r * 0.3} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={r * 0.9} transform={`scale(${k},1)`} opacity={lerp(k, 1, flat)}>{f}</text>
  </g>;
};

// ═════════ serious · A balance: left pan a steaming teacup, right pan the mathematics. The tea wins.  b = [priorities]
const Cup: React.FC<{ t: number }> = ({ t }) => <g>
  <ellipse cx={0} cy={0} rx={120} ry={18} fill="none" stroke="#fff" strokeWidth={3} />
  <path d="M-80,-120 L80,-120 C80,-50 40,-14 0,-14 C-40,-14 -80,-50 -80,-120 Z" fill="rgba(242,211,190,0.18)" stroke="#fff" strokeWidth={3} />
  <ellipse cx={0} cy={-120} rx={80} ry={14} fill="rgba(166,235,197,0.0)" stroke="#fff" strokeWidth={3} />
  <ellipse cx={0} cy={-118} rx={70} ry={10} fill={C.peach} fillOpacity={0.55} />
  <path d="M80,-100 C130,-100 130,-50 70,-45" fill="none" stroke="#fff" strokeWidth={6} />
  {[-30, 0, 30].map((x, k) => <path key={k} d={Array.from({ length: 13 }, (_, i) => { const y = -140 - i * 9; return `${i ? "L" : "M"}${x + 9 * Math.sin(i * 0.7 + t * 5 + k)},${y}`; }).join(" ")} fill="none" stroke={W(0.55)} strokeWidth={3} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 3 + k)} />)}
</g>;
export const Priorities: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const px = 960, py = 420, arm = 470; const tip = rp(t, b[0], 0.9, EIO); const wob = Math.sin(t * 6) * 2 * (1 - rp(t, 0.2, 1.2));
  const ang = (-14 * tip + wob) * (Math.PI / 180); const end = (s: number) => [px + s * arm * Math.cos(ang), py + s * arm * Math.sin(ang)] as const;
  const [lx, ly] = end(-1), [rx, ry] = end(1); const drop = 190;
  return <Svg>
    {/* stand */}
    <path d={`M${px},${py} L${px - 90},${830} L${px + 90},${830} Z`} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={3} />
    <line x1={px - 200} x2={px + 200} y1={830} y2={830} stroke={W(0.5)} strokeWidth={3} />
    {/* angle gauge */}
    <path d={`M${px + 150},${py} A150,150 0 0 0 ${px + 150 * Math.cos(ang)},${py + 150 * Math.sin(ang)}`} fill="none" stroke={C.peach} strokeWidth={3} opacity={tip} />
    <line x1={px} x2={px + 220} y1={py} y2={py} stroke={W(0.3)} strokeDasharray="4 6" opacity={tip} />
    {/* beam */}
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <circle cx={px} cy={py} r={16} fill={C.peach} />
    {/* hanging pans */}
    {[[lx, ly], [rx, ry]].map(([x, y], k) => <g key={k}>
      <line x1={x} y1={y} x2={x - 110} y2={y + drop} stroke={W(0.5)} strokeWidth={2} /><line x1={x} y1={y} x2={x + 110} y2={y + drop} stroke={W(0.5)} strokeWidth={2} />
      <path d={`M${x - 140},${y + drop} Q${x},${y + drop + 70} ${x + 140},${y + drop}`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    </g>)}
    <g transform={`translate(${lx},${ly + drop - 4}) scale(0.82)`}><Cup t={t} /></g>
    <g opacity={rp(t, 0.15, 0.4)}>
      <Lb x={rx} y={ry + drop - 120} s="C(8,4) = 70" size={34} c={C.text2} />
      <Hero x={rx} y={ry + drop - 22} s="p = 1/70" size={72} c="#fff" />
    </g>
    <Tag x={lx} y={ly + drop + 110} s="tea" size={30} bg={C.peach} o={rp(t, 0.3)} />
    <Tag x={rx} y={ry + drop + 110} s="math" size={30} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ today · The podium: the first candle on #1 (+0.16R), #2 and #3 empty, the coin flat on the floor (+0.03R) under a tiny rain cloud.
// b = [humiliated, felt bad]
export const Podium: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const base = 800; const blocks: [number, number, string][] = [[700, 610, "2"], [880, 500, "1"], [1060, 650, "3"]]; const bw = 180;
  const roll = rp(t, 0.2, 1.1, EIO); const fall = rp(t, b[0], 0.45, EIO); const sad = rp(t, b[1], 0.6);
  const cx = lerp(1840, 1450, roll), cr = 70; const cy = lerp(base - cr, base - cr * 0.32, fall);
  return <Svg>
    <line x1={360} x2={1700} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2} />
    {blocks.map(([x, top, n], k) => { const e = rp(t, k * 0.1, 0.5, EIO); const h = (base - top) * e; const first = n === "1";
      return <g key={n}>
        <rect x={x} y={base - h} width={bw} height={h} fill={first ? "rgba(233,199,123,0.18)" : "rgba(255,255,255,0.03)"} stroke={first ? GOLD : W(0.35)} strokeWidth={first ? 3 : 2} strokeDasharray={first ? undefined : "8 8"} />
        <Hero x={x + bw / 2} y={base - h + 110} s={n} size={96} c={first ? GOLD : W(0.35)} o={e} />
      </g>; })}
    {/* the winner: the first 5-minute candle */}
    {(() => { const e = rp(t, 0.4, 0.5); const x = 970, top = 500; return <g opacity={e} transform={`translate(0,${(1 - e) * -40})`}>
      <line x1={x} x2={x} y1={top - 200} y2={top - 10} stroke={POS} strokeWidth={4} />
      <rect x={x - 32} y={top - 170} width={64} height={130} rx={6} fill={POS} />
      <path d={`M${x - 40},${top - 240} L${x - 40},${top - 270} L${x - 20},${top - 252} L${x},${top - 282} L${x + 20},${top - 252} L${x + 40},${top - 270} L${x + 40},${top - 240} Z`} fill={GOLD} />
      <Tag x={x + 190} y={top - 120} s={R2(SRC.realR)} size={34} bg={POS} />
    </g>; })()}
    {/* the coin */}
    <Coin x={cx} y={cy} r={cr} t={t * (1 - roll) + 0.6} spin={9} flat={fall} />
    <Tag x={1450} y={base + 70} s={R2(SRC.coinR)} size={30} o={fall} />
    {/* a tiny rain cloud over it */}
    <g opacity={sad} transform={`translate(1450,${560 + (1 - sad) * 30})`}>
      {[[-40, 0, 38], [0, -18, 48], [44, 2, 36]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="rgba(255,255,255,0.14)" stroke={W(0.6)} strokeWidth={2} />)}
      {Array.from({ length: 6 }, (_, k) => { const ph = ((t * 2.2 + k * 0.37) % 1); const x = -60 + k * 24; return <line key={k} x1={x} x2={x - 6} y1={40 + ph * 120} y2={60 + ph * 120} stroke={W(0.6)} strokeWidth={3} strokeLinecap="round" opacity={1 - ph} />; })}
    </g>
  </Svg>;
};

// ═════════ danger · A lever: the edge sits on the short arm; the long arm keeps growing (1× … 4× … ?) and the tip sweeps an arc.
export const Lever: React.FC<{ t: number }> = ({ t }) => {
  const fx = 620, fy = 640; const g = rp(t, 0.15, 2.0, (u) => u); const len = lerp(320, 1150, g); const ang = (lerp(6, -16, g) * Math.PI) / 180;
  const P = (s: number) => [fx + s * Math.cos(ang), fy + s * Math.sin(ang)] as const; const [lx, ly] = P(-200), [tx, ty] = P(len); const unit = 230;
  return <Svg>
    <path d={`M${fx},${fy} L${fx - 70},${fy + 170} L${fx + 70},${fy + 170} Z`} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={3} />
    <line x1={fx - 320} x2={fx + 1240} y1={fy + 170} y2={fy + 170} stroke={W(0.4)} strokeWidth={2} />
    {/* swept arc of the tip */}
    <path d={`M${fx + len},${fy} A${len},${len} 0 0 0 ${tx},${ty}`} fill="none" stroke={PE(0.5)} strokeWidth={2} strokeDasharray="4 8" />
    <line x1={lx} y1={ly} x2={tx} y2={ty} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    {[1, 2, 3, 4].map((m) => { const s = m * unit; if (s > len) return null; const [x, y] = P(s); const hot = m === SRC.maxLev;
      return <g key={m}><line x1={x} y1={y - 22} x2={x} y2={y + 22} stroke={hot ? NEG : W(0.7)} strokeWidth={hot ? 4 : 2} /><Lb x={x} y={y - 40} s={`${m}×`} size={30} c={hot ? NEG : "#fff"} /></g>; })}
    {len > SRC.maxLev * unit + 20 && <path d={`M${P(SRC.maxLev * unit)[0]},${P(SRC.maxLev * unit)[1]} L${tx},${ty}`} stroke={NEG} strokeWidth={9} strokeLinecap="round" />}
    <circle cx={fx} cy={fy} r={14} fill={C.peach} />
    {/* the edge: a small block on the short arm */}
    <g transform={`translate(${lx},${ly}) rotate(${(ang * 180) / Math.PI})`}><rect x={-46} y={-80} width={92} height={74} rx={8} fill={POS} fillOpacity={0.85} /></g>
    <Lb x={lx} y={ly - 110} s={R2(SRC.realR)} size={34} c={POS} />
    {/* the tip: a growing stake */}
    <circle cx={tx} cy={ty} r={lerp(14, 46, g)} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={3} />
    <Hero x={tx + 10} y={ty - 70} s="?" size={lerp(60, 140, g)} c="#fff" o={rp(t, 1.2, 0.5)} />
  </Svg>;
};
