// BOTS v3 · 06_data — Rung 4: fresh data. AQR public data (recomputed by us, gross of costs, proxies): carry Sharpe 0.57 → −0.11, time-series momentum 1.12 → 0.32.
// Only numbers: AQR (data.ts) + the spoken ones. All timing props are act-local seconds RELATIVE to the spec start.
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, Glow, dr, count, Swarm, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { EstimateTag } from "../story";
import { AQR, SENSES } from "../data";

const pop = (t: number, a: number, d = 0.4) => 0.72 + 0.28 * rp(t, a, d);
const ping = (t: number, a: number, x: number, y: number, R: number, col: string, n = 2) => <g>{Array.from({ length: n }, (_, k) => { const e = rp(t, a + k * 0.18, 0.7); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={R * (0.3 + e)} fill="none" stroke={col} strokeWidth={2.4} opacity={1 - e} /> : null; })}</g>;
const Drift: React.FC<{ t: number; n?: number; seed?: number; o?: number }> = ({ t, n = 22, seed = 3, o = 0.35 }) => {
  const R = rng(seed); return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = 80 + R() * 1760, y = 120 + R() * 780, sp = 6 + R() * 14, ph = R() * 6; return <circle key={i} cx={x + 14 * Math.sin(t * 0.7 + ph)} cy={120 + (((y - 120) - t * sp) % 780 + 780) % 780} r={1.6 + R() * 2} fill={W(0.5)} />; })}</g>; };
const money = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;

// ── glyphs (centered at 0,0; ~±70 px) ───────────────────────────────────────────────────────────────
export const CarryGlyph: React.FC<{ t: number; col?: string; s?: number; hi?: number }> = ({ t, col = TEAL, s = 1, hi = 0 }) => <g transform={`scale(${s})`}>
  {[0, 1, 2].map((k) => <path key={k} d={`M-70,${40 - k * 34} C-30,${40 - k * 34 - 6 - k * 10} 20,${40 - k * 34 - 26 - k * 12} 70,${40 - k * 34 - 36 - k * 14}`} fill="none" stroke={k === 2 ? GOLD : col} strokeWidth={k === 2 ? 3.4 + 2 * hi : 2.4} strokeOpacity={k === 2 ? 1 : 0.7} />)}
  {Array.from({ length: 4 }, (_, i) => { const ph = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={-70 + ph * 140} cy={40 - 68 - 36 * ph * 0.7 - 20 * Math.sin(ph * 3)} r={4.5} fill={GOLD} opacity={0.4 + 0.6 * hi} />; })}</g>;
export const TrendGlyph: React.FC<{ t: number; s?: number; hi?: number }> = ({ t, s = 1, hi = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-72,30 L-30,-6 L-6,14 L36,-34 L70,-64" fill="none" stroke={POS} strokeWidth={3.4} strokeLinejoin="round" />
  <path d="M46,-66 L72,-66 L72,-40" fill="none" stroke={POS} strokeWidth={3.4} />
  <path d="M-72,-60 L-34,-30 L-12,-48 L30,6 L70,40" fill="none" stroke={C.peach} strokeWidth={3.4} strokeLinejoin="round" strokeOpacity={0.5 + 0.5 * hi} strokeDasharray="7 6" strokeDashoffset={-t * 20} />
  <path d="M46,42 L72,42 L72,16" fill="none" stroke={C.peach} strokeWidth={3.4} /></g>;
const SenseGlyph: React.FC<{ k: number; t: number; hi: number }> = ({ k, t, hi }) => {
  const col = [TEAL, LILAC, GOLD, C.peach, POS, "#fff"][k];
  switch (k) {
    case 0: return <CarryGlyph t={t} col={col} s={0.85} hi={hi} />;
    case 1: return <g><path d="M-62,0 A62,62 0 0 1 62,0" fill="none" stroke={col} strokeWidth={4} transform={`translate(0,${-10 - 5 * Math.sin(t * 2)})`} /><path d="M-62,0 A62,62 0 0 0 62,0" fill="none" stroke={C.peach} strokeWidth={4} transform={`translate(0,${10 + 5 * Math.sin(t * 2)})`} /></g>;
    case 2: return <g>{[1, 0.7, 0.42].map((a, i) => <path key={i} d={Array.from({ length: 41 }, (_, j) => { const x = -70 + j * 3.5; return `${j ? "L" : "M"}${x},${-Math.sin(j / 40 * 6.283 * 2 + t * 2 + i) * 46 * a * Math.sin((j / 40) * 3.14)}`; }).join(" ")} fill="none" stroke={col} strokeWidth={3 - i * 0.4} strokeOpacity={1 - i * 0.2} />)}</g>;
    case 3: return <g><circle r={62} fill="none" stroke={col} strokeWidth={2.6} />{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.283 - 1.57; return <line key={i} x1={Math.cos(a) * 52} y1={Math.sin(a) * 52} x2={Math.cos(a) * 72} y2={Math.sin(a) * 72} stroke={col} strokeWidth={i === Math.floor(t * 1.6) % 8 ? 7 : 3} />; })}<circle r={5} fill={col} /></g>;
    case 4: return <g>{Array.from({ length: 6 }, (_, i) => { const w = 30 + 36 * Math.abs(Math.sin(t * 1.7 + i * 1.3)); return <g key={i}><rect x={-w} y={-54 + i * 18} width={w - 4} height={12} fill={POS} fillOpacity={0.55} /><rect x={4} y={-54 + i * 18} width={30 + 36 * Math.abs(Math.cos(t * 1.4 + i)) - 4} height={12} fill={C.peach} fillOpacity={0.55} /></g>; })}<line y1={-60} y2={60} stroke={W(0.6)} strokeWidth={2} /></g>;
    default: return <g>{[[0, 0], [1, 0], [-1, 0], [0.5, 0.87], [-0.5, 0.87], [0.5, -0.87], [-0.5, -0.87]].map(([a, b], i) => { const x = a * 46, y = b * 46 * 1.0; return <path key={i} d={Array.from({ length: 6 }, (_, j) => { const an = (j / 6) * 6.283 + 0.5236; return `${j ? "L" : "M"}${x + Math.cos(an) * 26},${y + Math.sin(an) * 26}`; }).join(" ") + "Z"} fill="none" stroke={col} strokeWidth={i === 0 ? 3.6 : 2} strokeOpacity={i === 0 ? 1 : 0.7} />; })}</g>;
  }
};

// ── why · the swarm chases two patterns; "still pay?". b: bots, chase, patterns, classic, still, pay
export const Why: React.FC<{ t: number; b: { chase: number; patterns: number; classic: number; still: number; pay: number } }> = ({ t, b }) => {
  const gl = (x: number, y: number, k: number, at: number) => { const e = rp(t, at, 0.5); const hi = rp(t, b.classic, 0.5); const q = rp(t, b.still, 0.4);
    return <g key={k}>
      <path d={`M640,470 C900,${k ? 700 : 240} 1000,${y} ${x - 100},${y}`} fill="none" stroke={k ? TEAL : POS} strokeWidth={2.4} strokeDasharray="4 8" strokeDashoffset={-t * 26} opacity={e * 0.8} />
      <g transform={`translate(${x},${y}) scale(${pop(t, at, 0.5) * (1.4 + 0.1 * hi)})`} opacity={e}>
        <circle r={110} fill="rgba(4,9,13,0.55)" stroke={hi > 0 ? GOLD : W(0.4)} strokeWidth={2 + 2 * hi} />
        {k ? <CarryGlyph t={t} hi={hi} /> : <TrendGlyph t={t} hi={hi} />}</g>
      <g opacity={q}><text x={x + 190} y={y + 28} fill={C.peach} fontFamily={display} fontSize={96} fontWeight={300}>?</text></g>
      {ping(t, at, x, y, 180, k ? TEAL : POS, 2)}</g>; };
  return <Svg>
    <Drift t={t} n={18} seed={7} />
    <Swarm x={560} y={470} r={330} n={900} t={t} e={rp(t, 0, 0.6)} />
    <TickRing x={560} y={470} r={365} t={t} n={100} major={10} c={W(0.5)} o={0.5} spin={5} />
    {gl(1280, 285, 0, b.patterns)}{gl(1280, 675, 1, b.patterns + 0.35)}
    <Pill x={560} y={880} s="chase patterns" size={40} o={rp(t, b.chase, 0.4)} />
    <Pill x={1280} y={880} s="classic ones" size={40} bg={GOLD} o={rp(t, b.classic, 0.4)} />
    {ping(t, b.pay, 1280, 480, 330, C.peach, 3)}
    <Pill x={1620} y={480} s="still pay?" size={48} o={rp(t, b.pay - 0.1, 0.3)} />
  </Svg>;
};

// ── aqr · AQR logo + "AQR public data"; a free spreadsheet; two slots (carry, trend). b: aqr, free, data, two
export const AqrIntro: React.FC<{ t: number; b: { aqr: number; large: number; free: number; two: number } }> = ({ t, b }) => {
  const cells = (e: number) => Array.from({ length: 30 }, (_, i) => { const k = rp(t, b.free + i * 0.03, 0.25); return <rect key={i} x={(i % 6) * 62} y={Math.floor(i / 6) * 44} width={52} height={34} rx={5} fill={POS} fillOpacity={0.1 + 0.25 * k} stroke={POS} strokeOpacity={0.4 + 0.5 * k} strokeWidth={1.6} />; });
  const sl = (x: number, k: number) => { const e = rp(t, b.two + k * 0.15, 0.4); return <g key={k} transform={`translate(${x},690) scale(${pop(t, b.two + k * 0.15)})`} opacity={e}><circle r={96} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={3} />{k ? <TrendGlyph t={t} s={0.9} /> : <CarryGlyph t={t} s={0.9} />}</g>; };
  return <>
    <Svg>
      <Drift t={t} n={16} seed={15} />
      <Pill x={960} y={430} s="AQR public data" size={52} o={rp(t, b.aqr, 0.4)} />
      {ping(t, b.aqr, 960, 270, 260, "#fff", 2)}
      <g transform="translate(250,560)" opacity={rp(t, b.free - 0.1, 0.3)}>{cells(1)}<Lb x={186} y={-20} s="free data" size={34} c="#fff" /></g>
      {sl(900, 0)}{sl(1180, 1)}
      <g opacity={rp(t, b.two, 0.3)}><Big x={1500} y={740} s="2" size={150} c={GOLD} /><Lb x={1500} y={800} s="patterns" size={34} c={W(0.8)} /></g>
      <Lb x={900} y={830} s="carry" size={36} c="#fff" o={rp(t, b.two + 0.2, 0.3)} /><Lb x={1180} y={830} s="trend" size={36} c="#fff" o={rp(t, b.two + 0.3, 0.3)} />
    </Svg>
    <LogoAt slug="aqr-capital" t={t} at={b.aqr - 0.05} x={960} y={270} h={150} />
  </>;
};

// ── sharpe · carry & momentum Sharpe bars on ONE zero-line axis (shared scale). Spec starts at "recomputed".
// b: rec, both(recomp), carry, cStart, cLand, nStart, nLand, mom, mStart, mLand, nm0, nm1, sharpe, gross, proxies, both, neg, short, years, dec, dir
export type SB = Record<"rec" | "recBoth" | "carry" | "cStart" | "cLand" | "nStart" | "nLand" | "mom" | "mStart" | "mLand" | "m2Start" | "m2Land" | "sharpe" | "gross" | "proxies" | "both" | "neg" | "short" | "years" | "dec" | "dir" | "end", number>;
export const Sharpe: React.FC<{ t: number; b: SB }> = ({ t, b }) => {
  const y0 = 600, sc = 230, bw = 170; const X = { c0: 340, c1: 640, m0: 1180, m1: 1480 };
  const vals = [
    { x: X.c0, v: count(t, b.cStart, b.cLand - b.cStart, AQR.carry.before), to: AQR.carry.before, at: b.cStart, span: AQR.carry.spanBefore },
    { x: X.c1, v: count(t, b.nStart, b.nLand - b.nStart, AQR.carry.after), to: AQR.carry.after, at: b.nStart, span: AQR.carry.spanAfter },
    { x: X.m0, v: count(t, b.mStart, b.mLand - b.mStart, AQR.tsm.before), to: AQR.tsm.before, at: b.mStart, span: AQR.tsm.spanBefore },
    { x: X.m1, v: count(t, b.m2Start, b.m2Land - b.m2Start, AQR.tsm.after), to: AQR.tsm.after, at: b.m2Start, span: AQR.tsm.spanAfter },
  ];
  const negE = rp(t, b.neg, 0.4); const dec = rp(t, b.dec, 0.3) * (0.5 + 0.5 * Math.sin(t * 9) ** 2); const sh = rp(t, b.short, 0.6, EIO);
  const dir = rp(t, b.dir, 0.5, EIO); const fade = lerp(1, 0.55, dir);
  const both = rp(t, b.both, 0.7, EIO); const mp = (g: number, a: number, b2: number) => lerp(a, b2, g);
  const arrow = (x0: number, x1: number, k: number) => { const ya = y0 - AQR.carry.before * sc - 90, yb = k ? y0 - AQR.tsm.after * sc - 70 : y0 + 90; const yTop = k ? y0 - AQR.tsm.before * sc - 110 : ya - 20;
    const d = `M${x0 + 110},${yTop} C${(x0 + x1) / 2},${yTop - 50} ${(x0 + x1) / 2 - 20},${yb - 40} ${x1 - 50},${yb - (k ? 60 : 120)}`; return <g key={k}>{dr(d, both, C.peach, 6)}{both > 0.95 && <path d={`M${x1 - 80},${yb - (k ? 85 : 140)} L${x1 - 50},${yb - (k ? 60 : 120)} L${x1 - 86},${yb - (k ? 52 : 108)}`} fill="none" stroke={C.peach} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}</g>; };
  const pillsOn = rp(t, b.cStart, 0.4); const grossHi = rp(t, b.gross, 0.4) * (1 - rp(t, b.gross + 1.4, 0.5)); const prHi = rp(t, b.proxies, 0.4) * (1 - rp(t, b.proxies + 1.4, 0.5));
  return <>
    <Svg>
      <Drift t={t} n={16} seed={25} />
      {/* axis */}
      <line x1={160} x2={1620} y1={y0} y2={y0} stroke={W(0.6)} strokeWidth={2} opacity={rp(t, b.carry - 0.2, 0.6)} />
      <Lb x={130} y={y0 + 10} s="0" size={36} c={W(0.7)} a="end" o={rp(t, b.carry, 0.4)} />
      {Array.from({ length: 30 }, (_, i) => <line key={i} x1={170 + i * 48} x2={170 + i * 48} y1={y0 - 5 - 4 * Math.sin(t * 2 + i)} y2={y0 + 5} stroke={W(0.16)} strokeWidth={1.2} />)}
      {/* group titles */}
      <Lb x={490} y={205} s="Carry" size={54} c="#fff" o={rp(t, b.carry, 0.4)} />
      <Lb x={1330} y={205} s="Trend · time-series" size={50} c="#fff" o={rp(t, b.mom, 0.4)} />
      {/* bars */}
      {vals.map((q, i) => { const e = rp(t, q.at - 0.1, 0.4); const h = q.v * sc; const neg = q.to < 0; const isNeg = i === 1; const col = isNeg ? (negE > 0 ? NEG : W(0.85)) : i === 3 ? C.peach : POS;
        const grp = i < 2 ? 1 : 1; const op = (i < 2 ? lerp(1, 0.78, rp(t, b.mom, 0.5)) : 1) * fade;
        return <g key={i} opacity={e * op} transform={`translate(0,0)`}>
          <rect x={q.x - bw / 2} y={neg ? y0 : y0 - h} width={bw} height={Math.abs(h)} fill={col} fillOpacity={0.2} stroke={col} strokeWidth={3} />
          {sh > 0 && <g opacity={sh}><rect x={q.x - bw / 2 - 16} y={y0 - h - 34 - (neg ? 0 : 0)} width={bw + 32} height={68} rx={20} fill={col} fillOpacity={0.12} stroke={col} strokeWidth={2.2} strokeDasharray="7 7" strokeDashoffset={-t * 14} /></g>}
          <text x={q.x} y={neg ? y0 + Math.abs(h) + 70 : y0 - h - 40} textAnchor="middle" fill={isNeg && negE > 0 ? NEG : "#fff"} fontFamily={display} fontSize={78} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }} opacity={1 - 0.5 * dec}>{money(q.v)}</text>
          <Lb x={q.x} y={y0 + (neg ? 0 : 0) + 190} s={q.span} size={30} c={W(0.78)} />
          {t >= (i === 0 ? b.cLand : i === 1 ? b.nLand : i === 2 ? b.mLand : b.m2Land) && ping(t, i === 0 ? b.cLand : i === 1 ? b.nLand : i === 2 ? b.mLand : b.m2Land, q.x, y0 - h / 2, 160, col, 2)}
        </g>; })}
      {/* both faded: two down arrows */}
      {both > 0 && <g opacity={fade}>{arrow(X.c0, X.c1, 0)}{arrow(X.m0, X.m1, 1)}</g>}
      <g opacity={both}><Pill x={960} y={120} s="both faded" size={44} bg={C.peach} /></g>
      {/* header pills */}
      <g opacity={rp(t, b.sharpe, 0.4) * (1 - rp(t, b.both, 0.4))}><Pill x={960} y={120} s="Sharpe = return / risk" size={44} /></g>
      {/* negative */}
      <g opacity={negE} transform={`translate(1010,700) scale(${pop(t, b.neg, 0.4)})`}><Pill x={0} y={0} s="negative = paid to lose" size={34} bg={NEG} /></g>
      {ping(t, b.neg + 0.4, 640, y0 + 20, 150, NEG, 2)}
      {/* short ruler: 6 years */}
      <g opacity={sh} transform="translate(1700,330)"><Pill x={0} y={0} s="short ruler" size={46} bg={GOLD} />
        <line x1={-110} x2={-110 + 220 * sh} y1={64} y2={64} stroke={GOLD} strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => <line key={i} x1={-110 + i * 36.6} x2={-110 + i * 36.6} y1={46} y2={64} stroke={GOLD} strokeWidth={2.4} opacity={rp(t, b.years + i * 0.06, 0.2)} />)}</g>
      {/* direction arrow */}
      <g opacity={dir} transform={`translate(1700,560) rotate(${lerp(-90, 38, EZ(dir))})`}><path d="M-70,0 H64" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><path d="M24,-44 L72,0 L24,44" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>
      <g opacity={dir}><Lb x={1700} y={700} s="direction" size={44} c="#fff" /></g>
      {ping(t, b.dir, 1700, 560, 170, "#fff", 2)}
      {/* return / risk glyph on "sharpe" */}
      <g opacity={rp(t, b.sharpe, 0.4) * (1 - rp(t, b.gross - 0.2, 0.4))} transform="translate(1700,330)"><line x1={-60} x2={60} y1={0} y2={0} stroke="#fff" strokeWidth={4} /><text y={-16} textAnchor="middle" fill={POS} fontFamily={display} fontSize={44}>return</text><text y={52} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44}>risk</text></g>
      {/* pills: from the first value on — recomputed / gross / proxies (+ AQR public data) */}
      <g opacity={rp(t, b.rec, 0.4)} transform={`translate(0,${(1 - rp(t, b.rec, 0.5)) * 20})`}><Pill x={rp(t, b.carry, 0.5) > 0 ? 400 : 960} y={rp(t, b.carry, 0.5) > 0 ? 850 : 470} s="recomputed by us" size={rp(t, b.carry, 0.6) > 0 ? 38 : 70} bg={GOLD} /></g>
      <g opacity={pillsOn * (0.7 + 0.3 * grossHi)} transform={`translate(960,850) scale(${1 + 0.12 * grossHi})`}><Pill x={0} y={0} s="gross of costs" size={38} /></g>
      <g opacity={pillsOn * (0.7 + 0.3 * prHi)} transform={`translate(1330,850) scale(${1 + 0.12 * prHi})`}><Pill x={0} y={0} s="proxies" size={38} /></g>
      <g opacity={pillsOn}><Pill x={1640} y={850} s="AQR public data" size={34} /></g>
      {ping(t, b.rec, 960, 470, 300, GOLD, 2)}
    </Svg>
    <LogoAt slug="aqr-capital" t={t} at={b.carry} x={270} y={150} h={72} />
  </>;
};

// ── def · carry glyph + trend glyph; the bots' price-trend conditions are cousins of trend. b: carry, paid, hold, side, trend, buying, rising, selling, falling, price, cousins
export const Defs: React.FC<{ t: number; b: Record<"carry" | "paid" | "hold" | "side" | "trend" | "buying" | "rising" | "selling" | "falling" | "price" | "cousins", number> }> = ({ t, b }) => {
  const hc = rp(t, b.paid, 0.5), ht = rp(t, b.rising, 0.5); const cz = rp(t, b.cousins, 0.7, EIO);
  return <Svg>
    <Drift t={t} n={16} seed={35} />
    <g transform={`translate(480,380) scale(${pop(t, b.carry, 0.5) * 2.2})`} opacity={rp(t, b.carry, 0.4)}>
      <circle r={110} fill="rgba(4,9,13,0.5)" stroke={hc > 0 ? GOLD : W(0.35)} strokeWidth={2 / 1.6} /><CarryGlyph t={t} hi={hc} /></g>
    <Lb x={480} y={590} s="Carry" size={64} c="#fff" o={rp(t, b.carry, 0.4)} />
    <Pill x={480} y={690} s="higher-yield side" size={42} bg={GOLD} o={rp(t, b.side - 0.4, 0.4)} />
    <g opacity={rp(t, b.paid, 0.3)}><Lb x={480} y={770} s="paid to hold" size={40} c={GOLD} /></g>
    {ping(t, b.paid, 480, 380, 240, GOLD, 2)}
    <g transform={`translate(1440,380) scale(${pop(t, b.trend, 0.5) * 2.2})`} opacity={rp(t, b.trend, 0.4)}>
      <circle r={110} fill="rgba(4,9,13,0.5)" stroke={ht > 0 ? POS : W(0.35)} strokeWidth={2 / 1.6} /><TrendGlyph t={t} hi={rp(t, b.falling, 0.5)} /></g>
    <Lb x={1440} y={590} s="Trend" size={64} c="#fff" o={rp(t, b.trend, 0.4)} />
    <g opacity={rp(t, b.buying, 0.3)}><Pill x={1290} y={690} s="buy rising" size={40} bg={POS} /></g>
    <g opacity={rp(t, b.selling, 0.3)}><Pill x={1600} y={690} s="sell falling" size={40} bg={C.peach} /></g>
    {ping(t, b.rising, 1500, 330, 200, POS, 2)}{ping(t, b.falling, 1500, 440, 200, C.peach, 2)}
    {/* bots' price-trend conditions → cousins of the trend glyph */}
    <g opacity={rp(t, b.price - 0.2, 0.4)}>
      <Swarm x={700} y={810} r={46} n={80} t={t} />
      <Pill x={1000} y={810} s="bots' price-trend rules" size={34} bg="#fff" />
    </g>
    <path d={`M1100,775 C${1100 + 30 * cz},${775 - 125 * cz} ${1100 + 100 * cz},${775 - 185 * cz} ${lerp(1100, 1284, cz)},${lerp(775, 536, cz)}`} fill="none" stroke="#fff" strokeWidth={3.2} strokeDasharray="4 9" strokeDashoffset={-t * 26} opacity={cz} />
    <g opacity={cz} transform="translate(960,590)"><Pill x={0} y={0} s="cousins" size={50} bg={GOLD} /></g>
    {ping(t, b.cousins, 960, 590, 160, GOLD, 3)}
  </Svg>;
};

// ── six · six sense glyphs around the swarm; each lands on its word. b: six, senses, w[6]
export const Six: React.FC<{ t: number; b: { six: number; senses: number; w: number[] } }> = ({ t, b }) => {
  const P: [number, number][] = [[300, 270], [1620, 270], [300, 510], [1620, 510], [300, 750], [1620, 750]];
  return <Svg>
    <Drift t={t} n={16} seed={41} />
    <Swarm x={960} y={500} r={200} n={500} t={t} />
    <TickRing x={960} y={500} r={232} t={t} n={72} major={6} c={W(0.5)} o={0.55} spin={6} />
    <g opacity={rp(t, b.six - 0.1, 0.4)} transform={`translate(960,150) scale(${pop(t, b.six, 0.4)})`}><Pill x={0} y={0} s="6 new data senses" size={46} /></g>
    {P.map(([x, y], k) => { const at = b.w[k] - 0.15; const e = rp(t, at, 0.5); const hi = 1 - rp(t, at + 0.9, 0.7);
      return <g key={k}>
        <path d={`M960,500 L${lerp(960, x, e)},${lerp(500, y, e)}`} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="3 8" strokeDashoffset={-t * 22 * (x < 960 ? -1 : 1)} opacity={0.8} />
        {e > 0 && <circle cx={lerp(960, x, (t * 0.8 + k * 0.3) % 1)} cy={lerp(500, y, (t * 0.8 + k * 0.3) % 1)} r={5} fill={GOLD} />}
        <g transform={`translate(${x},${y}) scale(${(0.7 + 0.3 * e) * (1 + 0.1 * hi)})`} opacity={e}>
          <circle r={86} fill="rgba(4,9,13,0.6)" stroke={hi > 0.1 ? GOLD : W(0.5)} strokeWidth={2.4 + 2 * hi} />
          <SenseGlyph k={k} t={t} hi={hi} /></g>
        <Lb x={x} y={y + 132} s={SENSES[k]} size={38} c="#fff" o={e} />
        {ping(t, at, x, y, 150, GOLD, 2)}
      </g>; })}
  </Svg>;
};

// ── hook · an empty dashed frame ("what would they add?") + ESTIMATE tag (no numbers). b: what, add, est
export const AddFrame: React.FC<{ t: number; b: { what: number; add: number; est: number } }> = ({ t, b }) => {
  const e = rp(t, 0.05, 0.6, EIO);
  return <Svg>
    <Drift t={t} n={16} seed={45} />
    {SENSES.map((s, k) => { const a = (k / 6) * 6.283 + t * 0.4; const r = 470; return <g key={k} opacity={0.6 * e}><circle cx={960 + Math.cos(a) * r} cy={470 + Math.sin(a) * 250} r={12 + 3 * Math.sin(t * 3 + k)} fill={GOLD} /><line x1={960 + Math.cos(a) * r} y1={470 + Math.sin(a) * 250} x2={960} y2={470} stroke={GOLD} strokeOpacity={0.25} strokeWidth={1.4} strokeDasharray="3 8" /></g>; })}
    <rect x={560} y={330} width={800} height={280} rx={140} fill={C.peach} fillOpacity={0.07 + 0.04 * Math.sin(t * 3)} stroke={C.peach} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 18} opacity={e} />
    <text x={960} y={520} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={150} fontWeight={300} opacity={e * (0.7 + 0.3 * Math.sin(t * 4))}>?</text>
    <EstimateTag x={960} y={250} t={t} e={rp(t, b.what - 0.05, 0.4)} size={44} />
    {ping(t, b.est, 960, 470, 380, C.peach, 2)}
  </Svg>;
};
