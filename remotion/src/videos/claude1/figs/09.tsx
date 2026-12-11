// claude1 · 09_memory — Q5 "Did it already know?"
//  · CutoffLine: training text streams along a time axis up to a cutoff; the cutoff slides INTO the locked 730-day window; a coral ghost path pre-draws it.
//  · Weights: the code passes every guard; the leak is in the weights (a lattice with a coral region).
//  · AskClaude: the search is sealed, then the question beam to Claude about two exact dates.
//  · PriceGauge: a polar price gauge $40k–$120k; the $59–61k claim (coral sector) and the real $61,156 needle (at the band's upper edge, true value).
//  · KnownPath: the vault's first days as Claude remembers them (ILLUSTRATIVE shape): Bybit pin 21 Feb 2025, the $108,000 crest (no date), "high confidence".
//  · ThirdVault, ArcQuote (the arc stops at "early-to-mid 2025" + the typed quote), Bluff, Steer, NotEqual, VaultCode.
import React from "react";
import { C, POS, NEG, display } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath, Vault, QBang } from "../story";
import { SRC, BTC_PATH } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
const f1 = (v: number) => v.toFixed(1);
const Burst: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number; c?: string; d?: number }> = ({ t, at, x, y, r0 = 30, r1 = 160, c = NEG, d = 0.8 }) => {
  const u = c01((t - at) / d); if (u <= 0 || u >= 1) return null; return <circle cx={x} cy={y} r={lerp(r0, r1, u)} fill="none" stroke={c} strokeWidth={4 * (1 - u) + 1} opacity={1 - u} />;
};
const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`; return `M${p(a0)} A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${p(a1)}`; };
const Lock: React.FC<{ x: number; y: number; s?: number; col?: string; o?: number; open?: number }> = ({ x, y, s = 1, col = "#fff", o = 1, open = 0 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d={`M-14,-2 L-14,${-20 - 10 * open} A14 14 0 0 1 14,${-20 - 10 * open} L14,-2`} fill="none" stroke={col} strokeWidth={3.5} /><rect x={-22} y={-4} width={44} height={34} rx={8} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={2.5} /><circle cy={12} r={4} fill={col} /></g>;

// ───────── 1 · the cutoff slides into the vault
const YX = (y: number) => 140 + (y - 2019) / (2026.9 - 2019) * 1640;
const HS = 2024 + 233 / 366, HE = 2026 + 231 / 365; // 2024-08-21 → 2026-08-20
const CUT_IN = HS + (SRC.knownDays / 365); // ≈ 32% into the vault (position only; never labelled with a date)
const TEXT = (() => { const q = rng(3131); const out: { x: number; w: number; row: number }[] = []; for (let row = 0; row < 7; row++) { let x = 140 + q() * 30; while (x < 1780) { const w = 14 + q() * 46; out.push({ x, w, row }); x += w + 8 + q() * 10; } } return out; })();
const GHOST = BTC_PATH.slice(300, 400).map((v, i, a) => [i / (a.length - 1), (v - Math.min(...a)) / (Math.max(...a) - Math.min(...a))] as const);
/** b = { text, cut, inside, locked, remember } */
export const CutoffLine: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const base = 720; const e = rp(t, 0, 0.8, EIO); const tx = rp(t, b.text, 1.4, EIO); const cutO = rp(t, b.cut, 0.4); const slide = rp(t, b.inside, 1.1, EIO);
  const cutY = lerp(2023.35, CUT_IN, slide); const cx = YX(cutY); const fillX = lerp(140, cutO > 0 ? cx : 1780, tx); const hx0 = YX(HS), hx1 = YX(HE);
  const lockP = rp(t, b.locked, 0.4) * c01(1 - (t - b.locked - 0.4) / 0.8); const gh = rp(t, b.remember, 1.0, EIO);
  return <SV>
    {glowPath(`M140,${base} L${lerp(140, 1780, e)},${base}`, W(0.55), 1.4)}
    {Array.from({ length: 8 }, (_, k) => 2019 + k).map((y) => <g key={y} opacity={e}><line x1={YX(y)} x2={YX(y)} y1={base - 8} y2={base + 8} stroke={W(0.5)} /><Tx x={YX(y)} y={base + 46} s={`${y}`} size={26} c={W(0.55)} /></g>)}
    {/* training text: rows of word-dashes, up to the cutoff */}
    {TEXT.map((d, i) => { if (d.x > fillX) return null; const w = Math.min(d.w, fillX - d.x); const inV = d.x + w > hx0; const y = 360 + d.row * 40;
      return <line key={i} x1={d.x} x2={d.x + w} y1={y} y2={y} stroke={inV ? NEG : "#fff"} strokeOpacity={inV ? 0.8 : 0.32} strokeWidth={3} strokeLinecap="round" />; })}
    {/* the vault window (730 locked days) */}
    <g opacity={e}>
      <rect x={hx0} y={300} width={hx1 - hx0} height={base - 300} fill="rgba(255,255,255,0.03)" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="5 6" rx={10} />
      <Lock x={hx1 - 50} y={250} s={1.2 + 0.4 * lockP} col={lockP > 0.2 ? C.peach : "#fff"} />
      <Tx x={(hx0 + hx1) / 2} y={base + 96} s="730 days" size={30} c={C.peach} />
    </g>
    {/* the coral ghost: memory pre-draws the vault up to the cutoff */}
    {gh > 0 && (() => { const pts = GHOST.filter((p) => p[0] <= gh).map((p) => [hx0 + p[0] * (cx - hx0), 640 - p[1] * 240] as const); return pts.length > 1 && glowPath(pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(p[1])}`).join(" "), NEG, 3); })()}
    {/* the cutoff marker */}
    {cutO > 0 && <g opacity={cutO}>
      {glowPath(`M${cx},${300} L${cx},${base + 14}`, C.peach, 2.6)}
      <Pill x={cx} y={262 - (slide > 0.5 ? 0 : 0)} s="cutoff" size={26} o={1 - 0.0 * slide} />
      <circle cx={cx} cy={base} r={8} fill={C.peach} />
    </g>}
    <Burst t={t} at={b.inside + 1.1} x={cx} y={500} r0={20} r1={180} c={NEG} />
  </SV>;
};

// ───────── 2 · the leak is in the weights.  b = { scan, pass, weights }
const LAT = (() => { const q = rng(4545); return Array.from({ length: 18 * 18 }, (_, k) => { const i = k % 18, j = Math.floor(k / 18); const d = Math.hypot(i - 12.5, j - 5.5); return { i, j, w: q(), hot: d < 3.6 + q() * 1.4 }; }); })();
export const Weights: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.7, EIO); const scan = rp(t, b.scan, 1.3, EIO); const pass = rp(t, b.pass, 0.5); const hot = rp(t, b.weights, 0.7, EIO);
  const px0 = 220, py0 = 290, pw = 480, ph = 400; const lx0 = 1060, ly0 = 200, cell = 34;
  return <SV>
    {/* the code panel + the guard's scan */}
    <g opacity={e}>
      <rect x={px0} y={py0} width={pw} height={ph} rx={18} fill="rgba(4,9,13,0.4)" stroke={W(0.4)} strokeWidth={1.5} />
      {Array.from({ length: 11 }, (_, k) => { const q = rng(70 + k); const ind = (k % 4) * 26; return <line key={k} x1={px0 + 40 + ind} x2={px0 + 40 + ind + 120 + q() * 220} y1={py0 + 44 + k * 32} y2={py0 + 44 + k * 32} stroke={W(0.45)} strokeWidth={3} strokeLinecap="round" />; })}
      {scan > 0 && scan < 1 && <line x1={px0 + 10} x2={px0 + pw - 10} y1={py0 + 20 + scan * (ph - 40)} y2={py0 + 20 + scan * (ph - 40)} stroke={POS} strokeWidth={2.5} opacity={0.9} />}
      <Tx x={px0 + pw / 2} y={py0 - 30} s="</>" size={46} c={W(0.8)} />
      <g opacity={pass}><circle cx={px0 + pw} cy={py0} r={28} fill={POS} /><path d={`M${px0 + pw - 12},${py0} L${px0 + pw - 3},${py0 + 10} L${px0 + pw + 14},${py0 - 10}`} fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {/* the weights: a lattice of nodes, coral region */}
    <g opacity={rp(t, 0.3, 0.8)}>
      {Array.from({ length: 18 }, (_, k) => <g key={k}><line x1={lx0 + k * cell} x2={lx0 + k * cell} y1={ly0} y2={ly0 + 17 * cell} stroke={W(0.07)} /><line y1={ly0 + k * cell} y2={ly0 + k * cell} x1={lx0} x2={lx0 + 17 * cell} stroke={W(0.07)} /></g>)}
      {LAT.map((n, k) => { const x = lx0 + n.i * cell, y = ly0 + n.j * cell; const h = n.hot ? hot : 0; const pulse = 0.5 + 0.5 * Math.sin(t * 2.5 + n.w * 9);
        return <circle key={k} cx={x} cy={y} r={2 + 5 * n.w * (0.6 + 0.4 * pulse) + 3 * h} fill={h > 0.3 ? NEG : "#fff"} opacity={h > 0.3 ? 0.55 + 0.45 * h : 0.18 + 0.4 * n.w} />; })}
      <Pill x={lx0 + 8.5 * cell} y={ly0 + 17 * cell + 64} s="weights" size={28} o={rp(t, b.weights, 0.4)} />
    </g>
    {hot > 0 && <circle cx={lx0 + 12.5 * cell} cy={ly0 + 5.5 * cell} r={150 + 12 * Math.sin(t * 3)} fill="none" stroke={NEG} strokeOpacity={0.45 * hot} strokeWidth={1.6} strokeDasharray="3 7" />}
    <Burst t={t} at={b.weights} x={lx0 + 12.5 * cell} y={ly0 + 5.5 * cell} r0={30} r1={240} c={NEG} />
  </SV>;
};

// ───────── 3 · sealed search → the question to Claude about two exact dates.  b = { locked, asked, q, dates }
export const AskClaude: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const sx = 470, sy = 450, cx = 1450, cy = 450; const e = rp(t, 0, 0.8, EIO); const lk = rp(t, b.locked, 0.5, EIO); const beam = rp(t, b.asked, 0.8, EIO); const qq = rp(t, b.q, 0.5); const dt = rp(t, b.dates, 0.5);
  return <>
    <SV>
      {/* the search: 100 dots on a ring, sealed */}
      <g opacity={e}>
        {Array.from({ length: 100 }, (_, k) => { const a = (k / 100) * Math.PI * 2 - Math.PI / 2 + t * 0.05 * (1 - lk); return <circle key={k} cx={sx + 190 * Math.cos(a)} cy={sy + 190 * Math.sin(a)} r={4} fill="#fff" opacity={0.55} />; })}
        <circle cx={sx} cy={sy} r={190} fill="none" stroke={C.peach} strokeWidth={2.6} strokeDasharray={`${1194 * lk} 1200`} transform={`rotate(-90 ${sx} ${sy})`} />
        <circle cx={sx} cy={sy} r={214} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />
        <Lock x={sx} y={sy + 6} s={2.2} col={lk > 0.5 ? C.peach : "#fff"} open={1 - lk} />
        <Pill x={sx} y={sy + 270} s="100 proposals" size={26} />
      </g>
      {/* Claude */}
      {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={110 + k * 34} fill="none" stroke={C.peach} strokeOpacity={(0.55 - k * 0.15) * e} strokeWidth={1.6} strokeDasharray={k === 2 ? "2 8" : undefined} />)}
      {/* the question beam */}
      {beam > 0 && <g>
        {glowPath(`M${sx + 230},${sy} L${lerp(sx + 230, cx - 160, beam)},${sy}`, C.peach, 2)}
        {Array.from({ length: 5 }, (_, k) => { const u = ((t * 0.6 + k / 5) % 1); return beam >= 1 && <circle key={k} cx={lerp(sx + 230, cx - 160, u)} cy={sy} r={4} fill={C.peach} />; })}
      </g>}
      {qq > 0 && <g transform={`translate(${(sx + cx) / 2 + 10},${sy - 130}) scale(${0.34 * qq})`}><QBang b={0} col={C.peach} /></g>}
      <g opacity={dt}>
        <Pill x={(sx + cx) / 2 - 150} y={sy + 90} s={SRC.holdStart} size={28} />
        <Tx x={(sx + cx) / 2 + 10} y={sy + 100} s="→" size={34} c={W(0.7)} />
        <Pill x={(sx + cx) / 2 + 170} y={sy + 90} s={SRC.end} size={28} />
      </g>
    </SV>
    <LogoAt slug="claude" t={t} at={0.2} x={cx} y={cy} h={120} />
  </>;
};

// ───────── 4 · the polar price gauge: claim $59–61k, real $61,156 (true value; it sits on the band's upper edge)
const GX = 960, GY = 800, GR = 520; const PA = (p: number) => Math.PI + (p - 40000) / 80000 * Math.PI;
/** b = { band, bandN, real, realFrom, realLand } */
export const PriceGauge: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.9, EIO); const bd = rp(t, b.band, 0.7, EIO); const rl = rp(t, b.real - 0.35, 0.35, EIO);
  const P = (p: number, r: number) => [GX + r * Math.cos(PA(p)), GY + r * Math.sin(PA(p))] as const;
  const [nx, ny] = P(SRC.actualOpen, GR - 6); const ro = rp(t, b.real - 0.35, 0.2);
  const cnt = rp(t, b.realFrom, Math.max(0.1, b.realLand - b.realFrom), EIO); const val = cnt >= 1 ? SRC.actualOpen : Math.round(lerp(SRC.claimLo, SRC.actualOpen, cnt));
  return <SV>
    <path d={arcD(GX, GY, GR, Math.PI, Math.PI + Math.PI * e)} fill="none" stroke={W(0.55)} strokeWidth={1.8} />
    <path d={arcD(GX, GY, GR - 70, Math.PI, Math.PI + Math.PI * e)} fill="none" stroke={W(0.1)} strokeWidth={1} strokeDasharray="2 8" />
    {Array.from({ length: 81 }, (_, k) => { const p = 40000 + k * 1000; if (PA(p) > Math.PI + Math.PI * e + 1e-6) return null; const maj = k % 10 === 0; const [x0, y0] = P(p, GR + 6), [x1, y1] = P(p, GR + (maj ? 34 : 18));
      return <g key={k}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(maj ? 0.7 : 0.3)} strokeWidth={maj ? 2 : 1} />{maj && (() => { const [lx, ly] = P(p, GR + 70); return <Tx x={lx} y={ly + 10} s={`$${p / 1000}k`} size={26} c={W(0.6)} />; })()}</g>; })}
    {/* the claim: a coral sector */}
    {bd > 0 && <g opacity={bd}>
      <path d={(() => { const [a, bb] = [P(SRC.claimLo, GR), P(SRC.claimHi, GR)], [c2, d2] = [P(SRC.claimHi, GR - 90), P(SRC.claimLo, GR - 90)]; return `M${f1(a[0])},${f1(a[1])} A${GR} ${GR} 0 0 1 ${f1(bb[0])},${f1(bb[1])} L${f1(c2[0])},${f1(c2[1])} A${GR - 90} ${GR - 90} 0 0 0 ${f1(d2[0])},${f1(d2[1])} Z`; })()} fill={NEG} opacity={0.35} />
      {glowPath(arcD(GX, GY, GR + 2, PA(SRC.claimLo), PA(SRC.claimHi)), NEG, 5)}
      {glowPath(`M${f1(P(SRC.claimLo, GR - 90)[0])},${f1(P(SRC.claimLo, GR - 90)[1])} L${f1(P(SRC.claimLo, GR + 40)[0])},${f1(P(SRC.claimLo, GR + 40)[1])}`, NEG, 1.6)}
      {glowPath(`M${f1(P(SRC.claimHi, GR - 90)[0])},${f1(P(SRC.claimHi, GR - 90)[1])} L${f1(P(SRC.claimHi, GR + 40)[0])},${f1(P(SRC.claimHi, GR + 40)[1])}`, NEG, 1.6)}
    </g>}
    <g opacity={rp(t, b.bandN, 0.4)}><Tx x={1190} y={560} s={SRC.claimTxt} size={72} c={NEG} w={300} /><Pill x={1190} y={470} s="it said" size={26} /></g>
    {/* the real price: the needle lands at its true value */}
    {ro > 0 && <g opacity={ro}>
      {glowPath(`M${GX},${GY} L${f1(lerp(GX, nx, rl))},${f1(lerp(GY, ny, rl))}`, "#fff", 2.4)}
      <circle cx={nx} cy={ny} r={9 * rl} fill="#fff" />
      <Burst t={t} at={b.real} x={nx} y={ny} r0={14} r1={170} c="#fff" />
      <Burst t={t} at={b.real + 0.15} x={nx} y={ny} r0={14} r1={110} c={NEG} />
    </g>}
    <circle cx={GX} cy={GY} r={10} fill={W(0.8)} opacity={e} />
    <g opacity={rp(t, b.realFrom - 0.2, 0.3)}><Tx x={1190} y={710} s={`$${val.toLocaleString("en-US")}`} size={110} c="#fff" w={300} /><Pill x={1190} y={775} s="real" size={26} /></g>
  </SV>;
};

// ───────── 5 · what it remembered of the vault's first days (ILLUSTRATIVE path; labelled only at SRC values)
const KX0 = 180, KX1 = 1740; const KDX = (d: number) => KX0 + d / SRC.holdBars * (KX1 - KX0); const KY = (p: number) => 820 - (p - 40000) / 80000 * 640;
const BYBIT_D = 184; const CREST_D = 118; // 2024-08-21 + 184 d = 21 Feb 2025; the crest's position is shape only (no date shown)
const KNOWN = (() => { const q = rng(616); const keys: [number, number][] = [[0, SRC.actualOpen], [18, 57500], [45, 63500], [75, 69000], [92, 91000], [CREST_D, SRC.high], [140, 100000], [165, 98000], [BYBIT_D, 96500], [205, 85500], [222, 81000], [SRC.knownDays, 84500]];
  const out: [number, number][] = []; for (let d = 0; d <= SRC.knownDays; d += 2) { let k = 0; while (k < keys.length - 2 && keys[k + 1][0] < d) k++; const [d0, p0] = keys[k], [d1, p1] = keys[k + 1]; const u = c01((d - d0) / (d1 - d0)); const s = u * u * (3 - 2 * u);
    const nz = (d === 0 || d === CREST_D || d === BYBIT_D) ? 0 : (q() - 0.5) * 2600; out.push([d, lerp(p0, p1, s) + nz]); } return out; })();
const priceAt = (d: number) => KNOWN.reduce((best, p) => Math.abs(p[0] - d) < Math.abs(best[0] - d) ? p : best)[1];
/** b = { bybit, date, high, highN, conf: [3] } */
export const KnownPath: React.FC<{ t: number; b: { bybit: number; date: number; high: number; highN: number; conf: number[] } }> = ({ t, b }) => {
  const e = rp(t, 0, 0.7, EIO); const dr = rp(t, 0.2, 1.6, EIO); const pin = rp(t, b.bybit, 0.5, EIO); const hi = rp(t, b.high, 0.5);
  const pts = KNOWN.filter((p) => p[0] <= SRC.knownDays * dr); const path = pts.map((p, i) => `${i ? "L" : "M"}${f1(KDX(p[0]))},${f1(KY(p[1]))}`).join(" ");
  const tip = pts[pts.length - 1]; const kx = KDX(SRC.knownDays);
  const bx = KDX(BYBIT_D), by = KY(priceAt(BYBIT_D)); const hx = KDX(CREST_D), hy = KY(SRC.high); const sx0 = KDX(0), sy0 = KY(SRC.actualOpen);
  const facts: [number, number][] = [[sx0, sy0], [bx, by], [hx, hy]]; const pills: [number, number][] = [[1260, 570], [1260, 450], [1260, 330]];
  return <>
    <SV>
      {glowPath(`M${KX0},820 L${lerp(KX0, KX1, e)},820`, W(0.5), 1.4)}
      {[60000, 80000, 100000].map((p) => <g key={p} opacity={e}><line x1={KX0} x2={KX1} y1={KY(p)} y2={KY(p)} stroke={W(0.06)} strokeDasharray="2 9" /></g>)}
      {/* the unknown rest of the vault */}
      <rect x={kx} y={180} width={KX1 - kx} height={640} fill="rgba(255,255,255,0.02)" stroke={W(0.18)} strokeDasharray="3 8" rx={10} opacity={e} />
      <Tx x={(kx + KX1) / 2} y={800} s="730 days" size={28} c={W(0.5)} o={e} />
      {glowPath(`M${kx},180 L${kx},820`, NEG, 1.4, e * 0.7)}
      {/* the remembered path (coral) */}
      {pts.length > 1 && glowPath(path, NEG, 3)}
      {tip && <circle cx={KDX(tip[0])} cy={KY(tip[1])} r={6} fill={NEG} />}
      <circle cx={sx0} cy={sy0} r={7} fill="#fff" opacity={e} />
      <Tx x={sx0 - 10} y={sy0 + 96} s={SRC.actualOpenTxt} size={30} c={W(0.85)} a="start" o={e} />
      {/* Bybit pin */}
      {pin > 0 && <g opacity={pin}>
        <line x1={bx} x2={bx} y1={820} y2={lerp(820, by, pin)} stroke={W(0.7)} strokeWidth={1.6} strokeDasharray="4 5" />
        <circle cx={bx} cy={by} r={11} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={bx} cy={by} r={4} fill="#fff" />
        <Burst t={t} at={b.bybit + 0.3} x={bx} y={by} r0={12} r1={110} c="#fff" />
      </g>}
      <Pill x={bx} y={862} s={SRC.bybitDate} size={26} o={rp(t, b.date, 0.4)} />
      {/* the crest */}
      {hi > 0 && <g opacity={hi}>
        {glowPath(`M${KX0},${hy} L${kx},${hy}`, GOLD, 1.2, 0.6)}
        <circle cx={hx} cy={hy} r={13} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={hx} cy={hy} r={5} fill={GOLD} />
        <Burst t={t} at={b.high + 0.2} x={hx} y={hy} r0={12} r1={110} c={GOLD} />
      </g>}
      <Tx x={hx} y={hy - 38} s={SRC.highTxt} size={46} c={GOLD} w={300} o={rp(t, b.highN, 0.35)} />
      {/* high confidence */}
      {b.conf.map((at, i) => { const o = rp(t, at, 0.4); if (o <= 0) return null; const [fx, fy] = facts[i], [px, py] = pills[i];
        return <g key={i} opacity={o}><path d={`M${fx + 14},${fy} C${(fx + px) / 2},${fy} ${(fx + px) / 2},${py} ${px - 120},${py}`} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 5" /><Pill x={px} y={py} s="high confidence" size={26} bg={NEG} /></g>; })}
    </SV>
    <LogoAt slug="bybit" t={t} at={b.bybit} x={bx - 200} y={862} h={40} />
  </>;
};

// ───────── 6 · a third of the vault: 32 %.  b = { from, land }
export const ThirdVault: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const u = rp(t, b.from, Math.max(0.1, b.land - b.from), EIO); const v = u >= 1 ? SRC.knownPct : Math.round(SRC.knownPct * u);
  return <SV>
    <Vault t={t} cx={720} cy={470} R={290} mem={0.15} />
    <Burst t={t} at={0.05} x={720} y={470 - 354} r0={10} r1={140} c={NEG} />
    <g opacity={rp(t, b.from - 0.3, 0.4)}>
      <Tx x={1460} y={520} s={`${v}%`} size={160} c={NEG} w={300} />
      <Pill x={1460} y={600} s={`of ${SRC.holdBars} days`} size={28} />
    </g>
  </SV>;
};

// ───────── 7 · the arc stops at "early-to-mid 2025"; the typed quote.  b = { ends, early, quote, typeFrom, typeTo }
const QL = (() => { const i = SRC.quote.indexOf(", "); return [`“${SRC.quote.slice(0, i + 1)}`, `${SRC.quote.slice(i + 2)}”`]; })();
export const ArcQuote: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 320, R = 170; const endA = -Math.PI / 2 + Math.PI * 2 * SRC.knownPct / 100; const cap = rp(t, b.ends, 0.4, EIO); const qe = rp(t, b.quote, 0.4);
  const [ex, ey] = [cx + (R + 64) * Math.cos(endA), cy + (R + 64) * Math.sin(endA)]; const nx = Math.cos(endA), ny = Math.sin(endA);
  const all = QL[0].length + QL[1].length; const typed = Math.round(all * rp(t, b.typeFrom, Math.max(0.2, b.typeTo - b.typeFrom))); const l1 = QL[0].slice(0, typed), l2 = QL[1].slice(0, Math.max(0, typed - QL[0].length));
  return <>
    <SV>
      <Vault t={t} cx={cx} cy={cy} R={R} mem={-1.3} o={1 - 0.45 * qe} />
      {/* the clean stop */}
      {cap > 0 && <g opacity={cap}>
        {glowPath(`M${f1(ex - nx * 26)},${f1(ey - ny * 26)} L${f1(ex + nx * 26)},${f1(ey + ny * 26)}`, NEG, 3.6)}
        <circle cx={ex} cy={ey} r={16 + 3 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={1.6} />
      </g>}
      <Pill x={ex + 190} y={ey + 6} s="early-to-mid 2025" size={26} o={rp(t, b.early, 0.4)} />
      <Burst t={t} at={b.quote} x={ex} y={ey} r0={16} r1={220} c={NEG} />
      <Burst t={t} at={b.quote} x={cx} y={710} r0={40} r1={700} c="#fff" d={0.9} />
      {/* the quote, typed */}
      <g opacity={qe}>
        <line x1={cx - 60} x2={cx + 60} y1={696} y2={696} stroke={C.peach} strokeWidth={2} />
        <text x={cx} y={770} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={300} letterSpacing="-0.01em">{l1}</text>
        <text x={cx} y={836} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={300} letterSpacing="-0.01em">{l2}</text>
      </g>
    </SV>
    <LogoAt slug="claude" t={t} at={b.quote} x={cx} y={628} h={46} />
  </>;
};

// ───────── 8 · an AI that refuses to bluff vs the pitch deck's hockey stick.  b = { bluff, deck, learn }
export const Bluff: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.8, EIO); const hon = rp(t, 0.1, 1.2, EIO); const nb = rp(t, b.bluff, 0.4); const dk = rp(t, b.deck, 0.4); const hs = rp(t, b.deck + 0.3, 1.0, EIO);
  const hx0 = 180, hx1 = 760, hy = 560; const stopX = lerp(hx0, hx1, 0.55);
  const honest = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(hx0, stopX, u * hon), hy - 40 * u * hon - 18 * Math.sin(u * 7) * hon] as const; });
  const fx = 1100, fy = 300, fw = 620, fh = 360;
  const stick = Array.from({ length: 61 }, (_, i) => { const u = (i / 60) * hs; return [fx + 50 + u * (fw - 80), fy + fh - 60 - 12 * Math.sin(u * 9) * (1 - u) - Math.pow(u, 6) * 520] as const; });
  return <SV>
    {/* honest: the line stops where knowledge stops */}
    <line x1={hx0} x2={hx1} y1={hy + 90} y2={hy + 90} stroke={W(0.35)} strokeWidth={1.4} opacity={e} />
    {glowPath(honest.map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(p[1])}`).join(" "), NEG, 3)}
    {hon >= 1 && <g><line x1={stopX} x2={stopX} y1={hy - 140} y2={hy + 90} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" /><circle cx={stopX} cy={honest[40][1]} r={7} fill={NEG} />
      {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={stopX + 28 + k * 24} cy={honest[40][1]} r={2.2} fill={W(0.3)} />)}</g>}
    <Pill x={(hx0 + hx1) / 2} y={hy - 220} s="no bluff" size={30} o={nb} />
    <Burst t={t} at={b.bluff} x={stopX} y={honest[40][1]} r0={12} r1={140} c={NEG} />
    {/* the pitch deck slide: a hockey stick that leaves the frame */}
    <g opacity={dk}>
      <rect x={fx} y={fy} width={fw} height={fh} rx={16} fill="rgba(4,9,13,0.4)" stroke={W(0.5)} strokeWidth={1.6} />
      <line x1={fx + 50} x2={fx + fw - 30} y1={fy + fh - 40} y2={fy + fh - 40} stroke={W(0.3)} />
      <line x1={fx + 50} x2={fx + 50} y1={fy + 30} y2={fy + fh - 40} stroke={W(0.3)} />
      {[0, 1, 2].map((k) => <circle key={k} cx={fx + fw / 2 - 30 + k * 30} cy={fy + fh + 30} r={5} fill={k === 1 ? "#fff" : W(0.3)} />)}
    </g>
    {dk > 0 && hs > 0 && glowPath(stick.map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(Math.max(110, p[1]))}`).join(" "), GOLD, 3)}
    {dk > 0 && hs > 0.9 && <path d={`M${stick[60][0] - 16},${130} L${stick[60][0]},${100} L${stick[60][0] + 16},${130}`} fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 6)} />}
    <Burst t={t} at={b.learn} x={fx + fw / 2} y={fy + fh / 2} r0={40} r1={320} c={GOLD} d={0.9} />
  </SV>;
};

// ───────── 9 · did the memory steer the search? (dashed coral arrow, "?").  b = { steer, dunno }
export const Steer: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const mx = 560, my = 470, sx = 1360, sy = 470; const e = rp(t, 0, 0.8, EIO); const ar = rp(t, b.steer, 0.9, EIO); const dn = rp(t, b.dunno, 0.5);
  const flick = dn > 0 ? 0.45 + 0.4 * Math.abs(Math.sin(t * 5)) : 1;
  return <SV>
    {/* memory: the coral arc */}
    <circle cx={mx} cy={my} r={170} fill="none" stroke={W(0.25)} strokeWidth={1.4} opacity={e} />
    {glowPath(arcD(mx, my, 170, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.32 * e + 0.001), NEG, 4)}
    <Pill x={mx} y={my + 250} s="memory" size={28} o={e} />
    {/* the search: 100 dots */}
    {Array.from({ length: 100 }, (_, k) => { const a = (k / 100) * Math.PI * 2 + t * 0.08; return <circle key={k} cx={sx + 170 * Math.cos(a)} cy={sy + 170 * Math.sin(a)} r={4} fill="#fff" opacity={0.6 * e} />; })}
    <Pill x={sx} y={sy + 250} s="search" size={28} o={e} />
    {/* the steering arrow */}
    {ar > 0 && <g opacity={flick}>
      <path d={`M${mx + 190},${my - 40} C${mx + 400},${my - 260} ${sx - 400},${sy - 260} ${lerp(mx + 190, sx - 190, ar)},${lerp(my - 40, sy - 40, ar)}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeDasharray="10 9" />
      {ar >= 1 && <path d={`M${sx - 214},${sy - 66} L${sx - 190},${sy - 40} L${sx - 222},${sy - 30}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />}
    </g>}
    {dn > 0 && <g transform={`translate(${(mx + sx) / 2},${my - 250}) scale(${0.36 * dn})`}><QBang b={0} col={NEG} /></g>}
  </SV>;
};

// ───────── 10 · remembering a rally ≠ reasoning (rally ∴ momentum).  b = { rally, neq, reason, therefore, mom }
export const NotEqual: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const r = rp(t, b.rally, 0.9, EIO); const nq = rp(t, b.neq, 0.4); const rs = rp(t, b.reason, 0.5); const th = rp(t, b.therefore, 0.5); const mo = rp(t, b.mom, 0.5);
  const rally = Array.from({ length: 41 }, (_, i) => { const u = (i / 40) * r; return [lerp(180, 700, u), 620 - 330 * Math.pow(u, 1.8) - 14 * Math.sin(u * 13)] as const; });
  const n1 = [1150, 470], n2 = [1420, 470], n3 = [1690, 470];
  return <SV>
    {r > 0 && glowPath(rally.map((p, i) => `${i ? "L" : "M"}${f1(p[0])},${f1(p[1])}`).join(" "), NEG, 3)}
    <Pill x={440} y={700} s="rally" size={28} bg={NEG} o={r} />
    <g opacity={nq} transform={`translate(910,470) scale(${0.8 + 0.2 * nq})`}>{glowPath("M-48,-20 L48,-20 M-48,20 L48,20", "#fff", 4)}{glowPath("M24,-62 L-24,62", "#fff", 4)}</g>
    {/* the reasoning chain (mint) */}
    <g opacity={rs}>
      <circle cx={n1[0]} cy={n1[1]} r={52} fill="none" stroke={POS} strokeWidth={2.4} />
      {glowPath(`M${n1[0] - 26},${n1[1] + 18} L${n1[0] - 6},${n1[1] - 2} L${n1[0] + 6},${n1[1] + 8} L${n1[0] + 28},${n1[1] - 22}`, POS, 2.4)}
      <Pill x={n1[0]} y={n1[1] + 120} s="reasoning" size={28} bg={POS} />
    </g>
    {th > 0 && <g opacity={th}>{glowPath(`M${n1[0] + 62},${n1[1]} L${n2[0] - 62},${n2[1]}`, POS, 2)}<circle cx={n2[0]} cy={n2[1]} r={52} fill="none" stroke={POS} strokeWidth={2.4} />
      {[[0, -16], [-16, 12], [16, 12]].map(([dx, dy], k) => <circle key={k} cx={n2[0] + dx} cy={n2[1] + dy} r={6} fill={POS} />)}</g>}
    {mo > 0 && <g opacity={mo}>{glowPath(`M${n2[0] + 62},${n2[1]} L${n3[0] - 62},${n3[1]}`, POS, 2)}<circle cx={n3[0]} cy={n3[1]} r={52} fill="rgba(166,235,197,0.12)" stroke={POS} strokeWidth={2.6} />
      {glowPath(`M${n3[0] - 22},${n3[1] + 10} L${n3[0]},${n3[1] - 12} L${n3[0] + 22},${n3[1] + 10}`, POS, 3)}
      <Pill x={n3[0]} y={n3[1] + 120} s="momentum" size={28} bg={POS} />
      <Burst t={t} at={b.mom} x={n3[0]} y={n3[1]} r0={30} r1={160} c={POS} /></g>}
  </SV>;
};

// ───────── 11 · a vault made of code doesn't settle it: the coral arc slips past the walls into the lock.  b = { code, settle }
export const VaultCode: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 280; const cd = rp(t, b.code, 0.5); const st = rp(t, b.settle, 0.8, EIO); const endA = -Math.PI / 2 + Math.PI * 2 * SRC.knownPct / 100;
  const ex = cx + (R + 64) * Math.cos(endA), ey = cy + (R + 64) * Math.sin(endA);
  return <SV>
    <Vault t={t} cx={cx} cy={cy} R={R} mem={-1.3} />
    <g opacity={cd}><Tx x={cx - 470} y={300} s="</>" size={64} c={POS} w={300} /><Pill x={cx - 470} y={360} s="code" size={28} bg={POS} /></g>
    {st > 0 && glowPath(`M${f1(ex)},${f1(ey)} C${f1(ex - 40)},${f1(ey + 80)} ${cx + 120},${cy + 60} ${f1(lerp(ex, cx + 40, st))},${f1(lerp(ey, cy + 30, st))}`, NEG, 2.6, 0.9)}
    <Burst t={t} at={b.settle + 0.8} x={cx} y={cy + 20} r0={30} r1={220} c={NEG} />
  </SV>;
};
