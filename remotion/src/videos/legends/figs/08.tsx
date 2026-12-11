// LEGENDS v1 · 08_hindsight — copy 3, the winners: split the 10 years; top-5 of the first half (table, SRC.top5) → their next five years;
// top-5 copy 8.4% < S&P 11.4% ("a fund run by nobody"); Cathie Wood 7.2× (Feb 2021) → −77%, #1 → #23; rank-vs-rank: r = −0.07 = a coin;
// the exception Burry #4 → #2, last 13F Nov 3, 2025 → dashed node, nothing left to copy.
import React from "react";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, Legends25, legendPos, Coin, IndexLine, Receipt, growth, peakPath } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { IX, Node, PopG } from "./07";

// ── split · 40 quarter ticks = 10 years; "10 years" on "ten"; cut at Aug 2021 on "half" → two halves labelled.
const TX0 = 200, TX1 = 1720, TY = 560; const US = 57 / 119; // Aug 2021 within Nov 2016 – Oct 2026
export const Split08: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.0, EIO); const cut = rp(t, b[1], 0.45, EZ); const xs = lerp(TX0, TX1, US);
  return <Svg>
    <line x1={TX0} x2={lerp(TX0, TX1, e)} y1={TY} y2={TY} stroke={W(0.6)} strokeWidth={2} />
    {Array.from({ length: 41 }, (_, q) => { const x = lerp(TX0, TX1, q / 40); const on = q / 40 <= e; const left = x < xs;
      return <line key={q} x1={x} x2={x} y1={TY - (q % 4 === 0 ? 22 : 12)} y2={TY + (q % 4 === 0 ? 22 : 12)} stroke={cut > 0 ? (left ? POS : C.peach) : "#fff"} strokeOpacity={on ? 0.75 : 0.1} strokeWidth={q % 4 === 0 ? 2 : 1.2} />; })}
    <g opacity={rp(t, b[0] - 0.1, 0.35)}><Big x={960} y={400} s={`${SRC.years} years`} size={120} /></g>
    {cut > 0 && <g opacity={cut}>
      <line x1={xs} x2={xs} y1={TY - 160 * cut} y2={TY + 160 * cut} stroke="#fff" strokeWidth={3} />
      <Rings x={xs} y={TY} t={t} at={b[1]} c="#fff" R={220} n={2} />
      <rect x={TX0} y={TY + 46} width={(xs - TX0 - 20) * cut} height={8} rx={4} fill={POS} opacity={0.5} />
      <rect x={xs + 20} y={TY + 46} width={(TX1 - xs - 20) * cut} height={8} rx={4} fill={C.peach} opacity={0.5} />
      <Lb x={(TX0 + xs) / 2} y={TY + 110} s="Nov 2016 – Aug 2021" size={34} c={POS} />
      <Lb x={(xs + TX1) / 2} y={TY + 110} s="Aug 2021 – Oct 2026" size={34} c={C.peach} />
      <Lb x={(TX0 + xs) / 2} y={TY + 160} s="pick" size={30} c={W(0.6)} /><Lb x={(xs + TX1) / 2} y={TY + 160} s="copy" size={30} c={W(0.6)} />
    </g>}
  </Svg>;
};

// ── top5 → y114 · ONE table: names land on their cues with first-half bars; "Aug 2021" divider + copy arrows; "?" slots on guess;
// next-five-year bars on y84 with links into the coral 8.4% (top-5 copy) hero; S&P 11.4% line + white value on y114.
const NX = 500, C1 = 540, K1 = 10, C2 = 1300, K2 = 12, RY = 290, RG = 104;
export const Table08: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const rows = SRC.top5; const at = [b.cw, b.pl, b.cc, b.mb, b.sm]; const dv = rp(t, b.aug, 0.6, EZ); const cp = rp(t, b.copy, 0.8, EIO); const gs = rp(t, b.guess, 0.4) * (1 - rp(t, b.y84, 0.3));
  const fill = rp(t, b.y84 - 0.2, 0.9, EZ); const hero = rp(t, b.eight, 0.3); const fly = rp(t, b.eight - 0.3, b.four - b.eight + 0.8, EIO); const spx = rp(t, b.y114, 0.5);
  const HY = 910;
  return <Svg>
    <Lb x={C1 + 200} y={RY - 70} s="Nov 2016 – Aug 2021" size={30} c={POS} o={rp(t, 0, 0.5)} />
    <g opacity={dv}><Lb x={C2 + 200} y={RY - 70} s="Aug 2021 – Oct 2026" size={30} c={C.peach} />
      <line x1={C2 - 60} x2={C2 - 60} y1={RY - 50} y2={RY + RG * 4 + 50} stroke={W(0.5)} strokeWidth={1.5} strokeDasharray="5 7" />
      <Pill x={C2 - 60} y={RY - 120} s="Aug 2021" size={30} /></g>
    <line x1={C1} x2={C1} y1={RY - 40} y2={RY + RG * 4 + 40} stroke={W(0.5)} strokeWidth={1.5} />
    <line x1={C2} x2={C2} y1={RY - 40} y2={RY + RG * 4 + 40} stroke={W(0.5 * dv)} strokeWidth={1.5} />
    {spx > 0 && <g opacity={spx}><line x1={C2 + SRC.top5Spx * K2} x2={C2 + SRC.top5Spx * K2} y1={RY - 40} y2={RY + RG * 4 + 40} stroke={W(0.8)} strokeWidth={2} strokeDasharray="6 8" /></g>}
    {rows.map((r, i) => { const y = RY + i * RG; const e = rp(t, at[i], 0.7, EZ); const L1 = r.a * K1 * e; const L2 = r.b * K2 * fill; const c2 = r.b >= SRC.top5Spx ? POS : NEG;
      const cur = t >= at[i] && (i === 4 || t < at[i + 1]) && t < b.aug; const op = t < b.aug ? (cur ? 1 : 0.6) : 1;
      return <g key={r.n} opacity={c01(e * 3) * op}>
        <Lb x={NX} y={y + 4} s={r.n} size={36} c="#fff" a="end" />
        <Lb x={NX} y={y + 38} s={r.f} size={28} c={W(0.5)} a="end" />
        <rect x={C1} y={y - 18} width={L1} height={36} rx={4} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={2} />
        <Lb x={C1 + L1 + 18} y={y + 16} s={`+${(r.a * e).toFixed(1)}%`} size={46} c={POS} a="start" w={400} />
        {cp > 0 && dr(`M${C1 + r.a * K1 + 175},${y} C${C2 - 160},${y} ${C2 - 160},${y} ${C2 - 10},${y}`, cp, W(0.5), 1.4, { strokeDasharray: "3 6" })}
        {gs > 0 && <Lb x={C2 + 60} y={y + 16} s="?" size={48} c={C.peach} o={gs * (0.7 + 0.3 * Math.sin(t * 5 + i))} />}
        {fill > 0 && <g opacity={c01(fill * 3)}>
          <rect x={L2 < 0 ? C2 + L2 : C2} y={y - 18} width={Math.max(2, Math.abs(L2))} height={36} rx={4} fill={c2} fillOpacity={0.14} stroke={c2} strokeWidth={2} />
          <Lb x={C2 + Math.max(0, L2) + 18} y={y + 16} s={`${r.b < 0 ? "−" : "+"}${Math.abs(r.b * fill).toFixed(1)}%`} size={46} c={c2} a="start" w={400} />
          {fly > 0 && fly < 1 && <circle cx={lerp(C2 + Math.max(0, L2), 700, fly)} cy={lerp(y, HY - 40, fly)} r={6} fill={c2} opacity={1 - fly * 0.5} />}
        </g>}
      </g>; })}
    {/* heroes: top-5 copy 8.4% (coral) < S&P 500 11.4% (white) */}
    <g opacity={hero}><Lb x={560} y={HY} s="Top 5 copied" size={34} c={W(0.85)} a="end" />
      <g transform={`translate(700,${HY + 12}) scale(${t >= b.four ? 0.9 + 0.1 * slam(t, b.four) : 1})`}><Big x={0} y={0} s={`${t >= b.four ? SRC.top5Copy : ((SRC.top5Copy * rp(t, b.eight, b.four - b.eight)).toFixed(1))}%`} size={110} c={NEG} a="start" /></g></g>
    <g opacity={spx}><Lb x={1080} y={HY} s="<" size={80} c={W(0.6)} />
      <Lb x={1250} y={HY} s="S&P 500" size={34} c={W(0.85)} a="end" />
      <Big x={1290} y={HY + 12} s={`${SRC.top5Spx}%`} size={110} c="#fff" a="start" /></g>
    {t >= b.four && <Rings x={820} y={HY - 30} t={t} at={b.four} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── nobody · the index line (THE HERO, 11.4%/yr) above the top-5 copy (coral, 8.4%/yr); "a fund run by nobody" on "nobody".
export const Nobody08: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1500, y = 800; const cp = growth(x0, x1, y, 300, 80); const e = rp(t, 0, b[0], EIO); const k = Math.round(80 * e);
  return <Svg>
    <IndexLine t={t} e={rp(t, 0, 1.2, EIO)} x0={x0} x1={x1} y={y} rise={430} label="S&P 500" end={`${SRC.top5Spx}% / yr`} />
    <path d={path(cp.slice(0, k + 1))} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="10 8" />
    <circle cx={cp[k][0]} cy={cp[k][1]} r={6} fill={NEG} />
    <g opacity={rp(t, b[0] - 0.3, 0.4)}><Lb x={x1 + 24} y={cp[80][1] + 14} s={`${SRC.top5Copy}% / yr`} size={44} c={NEG} a="start" w={400} />
      <Lb x={x1 + 24} y={cp[80][1] + 52} s="top 5 copied" size={28} c={W(0.6)} a="start" /></g>
    {SRC.top5.map((r, i) => <circle key={r.n} cx={x0 + 40 + i * 34} cy={y - 40} r={9} fill="none" stroke={NEG} strokeWidth={2} opacity={rp(t, 0.2 + i * 0.1, 0.4)} />)}
    <g opacity={rp(t, b[1] - 0.1, 0.3)} transform={`translate(760,250) scale(${t >= b[1] ? 0.9 + 0.1 * slam(t, b[1]) : 1})`}><Pill x={0} y={0} s="a fund run by nobody" size={44} /></g>
    {t >= b[1] && <Rings x={x1} y={y - 430} t={t} at={b[1]} c="#fff" R={260} n={3} />}
  </Svg>;
};

// ── wood · ARK copy: rises to 7.2× by Feb 2021 (peakPath), falls −77% from the top (solid to the trough, then dashed = not labelled);
// halves split at Aug 2021; "#1" (first half) and "#23" (second half) badges; "not a dip" on "dip".
const WX0 = 640, WX1 = 1760, WB = 800, WPK = 520, WPU = 51 / 119, WTU = 73 / 119;
const WPATH = (() => { const xt = lerp(WX0, WX1, WTU); return peakPath(WX0, xt, WB, WPK, WPU / WTU, WPK * (1 + SRC.woodDD / 100), 90); })();
const WTAIL = (() => { const xt = lerp(WX0, WX1, WTU); return Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [lerp(xt, WX1, u), WB - WPK * 0.23 - 50 * u] as const; }); })();
const Rank = ({ x, y, s, c, e }: { x: number; y: number; s: string; c: string; e: number }) => e <= 0 ? null : <g opacity={e} transform={`translate(${x},${y}) scale(${lerp(1.3, 1, e)})`}>
  <circle r={74} fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={3} /><circle r={86} fill="none" stroke={c} strokeOpacity={0.35} strokeDasharray="2 6" />
  <Lb x={0} y={20} s={s} size={60} c={c} w={400} /></g>;
export const Wood08: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const up = rp(t, b.x72, b.seven - b.x72 + 0.3, EIO); const dn = rp(t, b.m77, b.ss - b.m77 + 0.2, EIO); const xs = lerp(WX0, WX1, US);
  const ki = Math.round(lerp(0, 90 * WPU / WTU, up) + (90 - 90 * WPU / WTU) * dn); const pk = WPATH[Math.round(90 * WPU / WTU)]; const tr = WPATH[90];
  const dd = rp(t, b.ss, 0.5, EZ);
  return <Svg>
    <line x1={WX0 - 20} x2={WX1 + 20} y1={WB} y2={WB} stroke={W(0.35)} strokeWidth={1.4} />
    <line x1={xs} x2={xs} y1={200} y2={WB + 20} stroke={W(0.35)} strokeDasharray="5 7" />
    <Lb x={xs + 12} y={WB + 50} s="Aug 2021" size={28} c={W(0.6)} a="start" />
    <Lb x={WX0} y={WB + 50} s="Nov 2016" size={28} c={W(0.45)} />
    <Glow d={path(WPATH.slice(0, ki + 1))} c={GOLD} sw={2.6} />
    {ki > 0 && <circle cx={WPATH[ki][0]} cy={WPATH[ki][1]} r={7} fill={GOLD} />}
    {dn >= 1 && <path d={path(WTAIL)} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 8" opacity={rp(t, b.ss + 0.4, 0.6)} />}
    <g opacity={rp(t, b.seven, 0.3)}><Big x={pk[0]} y={pk[1] - 30} s={`${SRC.woodPeakX}×`} size={100} c={GOLD} />
      <circle cx={pk[0]} cy={pk[1]} r={12} fill="none" stroke={GOLD} strokeWidth={2.4} /></g>
    <g opacity={rp(t, b.feb, 0.3)}><line x1={pk[0]} x2={pk[0]} y1={pk[1] + 14} y2={WB} stroke={GOLD} strokeOpacity={0.4} strokeDasharray="3 6" /><Lb x={pk[0] - 10} y={WB + 50} s={SRC.woodPeak} size={30} c={GOLD} a="end" /></g>
    {dd > 0 && <g opacity={dd}>
      <path d={`M${tr[0] + 30},${pk[1]} L${tr[0] + 50},${pk[1]} L${tr[0] + 50},${tr[1]} L${tr[0] + 30},${tr[1]}`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <line x1={pk[0] + 14} x2={tr[0] + 30} y1={pk[1]} y2={pk[1]} stroke={NEG} strokeOpacity={0.4} strokeDasharray="3 6" />
      <Big x={tr[0] + 80} y={(pk[1] + tr[1]) / 2 + 30} s={`${SRC.woodDD}%`.replace("-", "−")} size={100} c={NEG} a="start" />
      <Lb x={tr[0] + 84} y={(pk[1] + tr[1]) / 2 + 76} s="from the top" size={30} c={W(0.7)} a="start" /></g>}
    <Rank x={820} y={200} s={`#${SRC.woodRank[0]}`} c={POS} e={rp(t, b.one, 0.4, EZ)} />
    <Lb x={820} y={320} s="of 25 · 1st half" size={28} c={W(0.65)} o={rp(t, b.one, 0.4)} />
    <Rank x={1600} y={200} s={`#${SRC.woodRank[1]}`} c={NEG} e={rp(t, b.n23, 0.4, EZ)} />
    <Lb x={1600} y={320} s="2nd half" size={28} c={W(0.65)} o={rp(t, b.n23, 0.4)} />
    {t >= b.n23 && dr(`M900,200 Q1210,40 1520,200`, rp(t, b.n23, 0.5, EIO), W(0.5), 1.6, { strokeDasharray: "4 6" })}
    <PopG t={t} at={b.dip} x={1400} y={900}><Pill x={1400} y={900} s="not a dip" bg={NEG} size={34} /></PopG>
    {t >= b.n23 && <Rings x={1600} y={200} t={t} at={b.n23} c={NEG} R={220} n={2} />}
  </Svg>;
};

// ── cor → exc · rank vs rank: neutral dashed cloud (positions NOT sourced), Wood (1, 23) coral, Burry (4, 2) mint from `exc`;
// r = −0.07 on "minus"; "≈ 0" on zero; coin linked on coin.
const SX0 = 360, SY0 = 230, SS = 580; const sp = (r1: number, r2: number) => [SX0 + ((r1 - 1) / 24) * SS, SY0 + ((r2 - 1) / 24) * SS] as const;
const CLOUD = (() => { const R = rng(77); return Array.from({ length: 23 }, () => sp(1 + R() * 24, 1 + R() * 24)); })();
export const Scatter08: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.9, EIO); const rv = rp(t, b.minus, 0.35); const zero = rp(t, b.zero, 0.4); const coin = rp(t, b.coin, 0.5); const ex = rp(t, b.exc, 0.5);
  const [wx, wy] = sp(SRC.woodRank[0], SRC.woodRank[1]); const [bx, by] = sp(SRC.burryRank[0], SRC.burryRank[1]);
  return <Svg>
    <rect x={SX0 - 30} y={SY0 - 30} width={SS + 60} height={SS + 60} fill="none" stroke={W(0.3)} strokeWidth={1.4} opacity={e} />
    {[1, 25].map((r) => <g key={r} opacity={e}><Lb x={sp(r, 1)[0]} y={SY0 + SS + 76} s={`${r}`} size={30} c={W(0.6)} /><Lb x={SX0 - 56} y={sp(1, r)[1] + 10} s={`${r}`} size={30} c={W(0.6)} a="end" /></g>)}
    <Lb x={SX0 + SS / 2} y={SY0 + SS + 80} s="1st-half rank" size={30} c={W(0.8)} o={e} />
    <g transform={`translate(${SX0 - 110},${SY0 + SS / 2}) rotate(-90)`}><Lb x={0} y={0} s="2nd-half rank" size={30} c={W(0.8)} o={e} /></g>
    {CLOUD.map(([x, y], i) => <circle key={i} cx={x + Math.sin(t + i) * 2} cy={y + Math.cos(t * 0.8 + i) * 2} r={9} fill="none" stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 3" opacity={c01(e * 2 - i * 0.03) * lerp(1, 0.35, ex)} />)}
    <g opacity={c01(e * 2 - 0.6) * lerp(1, 0.4, ex)}><circle cx={wx} cy={wy} r={12} fill={NEG} /><Lb x={wx + 24} y={wy + 10} s="Wood" size={30} c={NEG} a="start" /></g>
    {ex > 0 && <g opacity={ex}><circle cx={bx} cy={by} r={14} fill={POS} /><Rings x={bx} y={by} t={t} at={b.exc} c={POS} R={160} n={2} />
      {[0, 1].map((j) => { const ph = ((t - b.exc) * 0.7 + j / 2) % 1; return <circle key={j} cx={bx} cy={by} r={20 + ph * 40} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ph)} strokeWidth={1.5} />; })}
      <Lb x={bx + 30} y={by + 10} s="Burry" size={34} c={POS} a="start" /></g>}
    <g opacity={rv * lerp(1, 0.4, ex)} transform={`translate(1430,450) scale(${t >= b.minus ? 0.9 + 0.1 * slam(t, b.minus) : 1})`}>
      <Lb x={0} y={-150} s="rank correlation" size={30} c={W(0.7)} />
      <Big x={0} y={0} s={`−${Math.abs(SRC.rankCorr).toFixed(2)}`} size={150} c={C.peach} /></g>
    {zero > 0 && <g opacity={zero * lerp(1, 0.4, ex)}><Pill x={1430} y={540} s="≈ 0" size={40} /></g>}
    {coin > 0 && <g opacity={lerp(1, 0.35, ex)}>{dr("M1430,570 L1430,650", coin, W(0.5), 1.6, { strokeDasharray: "3 5" })}<Lb x={1530} y={790} s="=" size={70} c={W(0.6)} o={coin} />
      <Coin t={t} x={1430} y={770} r={84} e={coin} /></g>}
  </Svg>;
};

// ── bur → only · Burry: field with his node mint; "#4" on "four" → "#2" on "two"; "kept winning" on "winning".
export const Burry08: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const i = IX("Burry"); const FX = 1340, FY = 480, FR = 290; const p = legendPos(i, FX, FY, FR, t);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={FR} hl={i} dim={0.3} col={(k) => (k === i ? POS : undefined)} />
    {dr(`M560,380 Q${(560 + p.x) / 2},${p.y - 60} ${p.x},${p.y}`, rp(t, 0.2, 0.9, EIO), POS, 1.6, { strokeOpacity: 0.7 })}
    <circle cx={FX} cy={FY} r={200} fill="rgba(4,9,13,0.85)" />
    <PopG t={t} at={b[0]} x={FX - 110} y={FY + 40}><Big x={FX - 110} y={FY + 40} s={`#${SRC.burryRank[0]}`} size={110} c={W(0.75)} /></PopG>
    {t >= b[1] && <><Lb x={FX} y={FY + 24} s="→" size={50} c={POS} /><Big x={FX + 110} y={FY + 40} s={`#${SRC.burryRank[1]}`} size={110} c={POS} /><Rings x={FX} y={FY} t={t} at={b[1]} c={POS} R={260} n={3} /></>}
    <Lb x={FX - 110} y={FY + 90} s="1st half" size={28} c={W(0.6)} o={rp(t, b[0], 0.3)} />
    <Lb x={FX + 110} y={FY + 90} s="2nd half" size={28} c={POS} o={rp(t, b[1], 0.3)} />
    <PopG t={t} at={b[2]} x={400} y={720}><Pill x={400} y={720} s="kept winning" bg={POS} size={36} /></PopG>
  </Svg>;
};

// ── stop / none · last 13F "Nov 3, 2025" receipt (glitch) on "November"; Burry's node → dashed on "stopped"; receipt fades; "?" on none.
export const Stop08: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const i = IX("Burry"); const FX = 1340, FY = 480, FR = 290; const p = legendPos(i, FX, FY, FR, t); const gone = t >= b[1];
  const gl = t >= b[0] && t < b[0] + 0.35 ? Math.sin((t - b[0]) * 90) * 10 : 0; const fade = rp(t, b[1], 0.8);
  return <Svg>
    <Legends25 t={t} x={FX} y={FY} R={FR} hl={i} dim={0.3} col={(k) => (k === i ? (gone ? W(0.6) : POS) : undefined)} gone={gone ? [i] : []} />
    {dr(`M${p.x},${p.y} L560,470`, 1, gone ? W(0.25) : POS, 1.4, { strokeDasharray: "4 6" })}
    <g transform={`translate(${gl},0)`} opacity={lerp(1, 0.35, fade)}>
      <Receipt t={t} x={500} y={470} s={1} e={rp(t, 0, 0.8)} c={gone ? W(0.5) : "#fff"} stamp="last 13F" stampE={rp(t, b[0] + 0.4, 0.4)} />
    </g>
    <PopG t={t} at={b[0]} x={500} y={780}><Big x={500} y={780} s={SRC.burryLast13F} size={72} c={C.peach} /></PopG>
    {gone && <Lb x={p.x + 60} y={p.y - 50} s="no filings since" size={30} c={W(0.75)} a="start" o={fade} />}
    {gone && <Rings x={p.x} y={p.y} t={t} at={b[1]} c={NEG} R={160} n={2} />}
    {t >= b[2] && <QMark t={t} at={b[2]} x={FX} y={FY - 10} size={220} fs={false} />}
  </Svg>;
};

void TickRing; void Node; void lerp;
