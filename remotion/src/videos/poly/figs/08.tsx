// POLY v1 · 08_oil — testing suspect 1 (information): top wallets' ≥ $50K Middle-East bets while oil trades (149 bets) → did oil move the bet's way?
// 49 / 52 / 54 % (to scale vs a dashed 50 % coin-flip line) → coin flip → oil ≠ Polymarket; fake volume: self-trades inside one transaction = 0.5 %
// of all volume (lower bound; one person, many wallets); suspect 1 struck, suspect 2 = speed, ONE gold wallet, "?".
// Every printed number is SRC (oilBets, oilMinK, oil[], washPct). Price paths are unknown → dashed neutral. No CSS/SVG filters.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, SRC, Pulse, Link, DelayClock, GA, arc } from "../motifs";
import { QMark } from "../story";
import { XStrike } from "../../exits1/figs/10";

const br = (t: number, k = 0, a = 0.035) => 1 + a * Math.sin(t * 2.2 + k);

/** crosshair "war market" ring (same geometry as the Promises4 "war bets" icon). */
export const WarNode: React.FC<{ x: number; y: number; r: number; t: number; e?: number; c?: string }> = ({ x, y, r, t, e = 1, c = NEG }) =>
  <g opacity={e} transform={`translate(${x},${y}) scale(${br(t)})`}>
    <circle r={r} fill="none" stroke={c} strokeWidth={2.5} />
    <circle r={r + 10} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={10} />
    <circle r={r * 0.54} fill="none" stroke={c} strokeOpacity={0.6} strokeWidth={1.5} />
    <line x1={-r * 1.25} x2={r * 1.25} y1={0} y2={0} stroke={c} strokeWidth={1.5} />
    <line y1={-r * 1.25} y2={r * 1.25} x1={0} x2={0} stroke={c} strokeWidth={1.5} />
    <circle r={7} fill="#fff" />
  </g>;

/** suspect header (dim): "SUSPECT 1" + "they know something" pill. */
const Suspect1Head: React.FC<{ t: number; o?: number }> = ({ t, o = 0.6 }) => <g opacity={o * rp(t, 0, 0.4)}>
  <Lb x={960} y={92} s="SUSPECT 1" size={28} c={W(0.75)} />
  <Pill x={960} y={146} s="they know something" size={30} />
</g>;

// ── test / top / me · top wallets (gold lattice) send ≥ $50K bets (Links with packets) into a Middle-East market node.  b = [top, fifty, middle]
export const BetsME: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [top, fifty, mid] = b; const gx = 400, gy = 470, mx = 1380, my = 450; const eT = rp(t, top, 0.5); const eF = rp(t, fifty, 0.5, EZ); const eM = rp(t, mid, 0.5);
  const nodes = Array.from({ length: 16 }, (_, i) => { const r = 44 * Math.sqrt(i + 0.6), a = i * GA + t * 0.06; return [gx + Math.cos(a) * r, gy + Math.sin(a) * r] as const; });
  const src = [1, 4, 7, 10, 13];
  return <Svg>
    <Suspect1Head t={t} />
    <TickRing x={gx} y={gy} r={215} t={t} n={90} major={9} c={W(0.4)} o={0.6} e={rp(t, 0, 0.8)} />
    {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={eT > 0.5 ? GOLD : "#fff"} opacity={rp(t, 0.05 + i * 0.04, 0.3) * (0.75 + 0.25 * Math.sin(t * 3 + i))} />)}
    <g opacity={eT}><Lb x={gx} y={740} s="top wallets" size={34} c={GOLD} /></g>
    {src.map((k, j) => <Link key={k} x1={nodes[k][0]} y1={nodes[k][1]} x2={mx - 130} y2={my + (j - 2) * 30} t={t} at={fifty + j * 0.14} d={0.6} c={POS} bend={0.1 + j * 0.02} />)}
    <g opacity={eF}><Big x={890} y={290} s={`≥ $${SRC.oilMinK}K`} size={100} c={POS} /><Lb x={890} y={340} s="per bet" size={30} c={W(0.8)} /></g>
    <WarNode x={mx} y={my} r={115} t={t} e={0.35 + 0.65 * eM} />
    <TickRing x={mx} y={my} r={175} t={t} n={60} major={5} c={NEG} o={0.5 * eM} e={eM} spin={-5} />
    <g opacity={eM}><Pill x={mx} y={700} s="Middle East market" size={34} /></g>
    <Pulse x={mx} y={my} t={t} at={mid} c={NEG} R={200} n={2} />
  </Svg>;
};

// ── open / n149 (data) · a 24-tick oil-market clock turns mint on "open"; a Link carries bets into a ring of 149 dots; "149" starts counting ON the cue
// and lands on "forty-nine".  b = [oil, open, n149 cue, forty-nine]
export const OilOpen: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [oil, open, c149, f49] = b; const cx = 500, cy = 450, R = 190; const eo = rp(t, open, 0.5); const land = Math.max(0.4, f49 + 0.45 - c149);
  const n = Math.round(count(t, c149, land, SRC.oilBets)); const rx = 1330, ry = 450, rr = 255; const a = t * 1.1 - Math.PI / 2;
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={t} n={24} major={6} c={eo > 0.5 ? POS : W(0.6)} spin={0} e={rp(t, 0, 0.7)} />
    <circle cx={cx} cy={cy} r={R * 0.68} fill="none" stroke={W(0.25)} strokeDasharray="2 8" />
    {eo > 0 && <Glow d={arc(cx, cy, R - 18, 0, 0.999)} c={POS} sw={2.4} e={eo} o={0.8} />}
    <line x1={cx} y1={cy} x2={cx + Math.cos(a) * R * 0.8} y2={cy + Math.sin(a) * R * 0.8} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={7} fill="#fff" />
    <g opacity={rp(t, oil, 0.4)}><Pill x={cx} y={cy + R + 74} s="oil market" size={34} /></g>
    <g opacity={eo}><Pill x={cx} y={cy - R - 58} s="open" bg={POS} size={36} /></g>
    <Link x1={cx + R + 30} y1={cy} x2={rx - rr - 24} y2={ry} t={t} at={open} d={0.5} c={POS} />
    {Array.from({ length: SRC.oilBets }, (_, i) => { const an = (i / SRC.oilBets) * Math.PI * 2 - Math.PI / 2 + t * 0.04; const on = i < n;
      return <circle key={i} cx={rx + Math.cos(an) * rr} cy={ry + Math.sin(an) * rr} r={on ? 4.2 : 2} fill={on ? "#fff" : W(0.25)} opacity={on ? 0.9 : 0.5} />; })}
    <g opacity={rp(t, c149 - 0.1, 0.3)}>
      <Big x={rx} y={ry + 50} s={`${n}`} size={150} c={t >= c149 + land ? POS : "#fff"} />
      <Lb x={rx} y={ry + 110} s="bets" size={40} c="#fff" />
      <Lb x={rx} y={ry + 160} s={`≥ $${SRC.oilMinK}K`} size={30} c={W(0.6)} />
    </g>
    <Pulse x={rx} y={ry} t={t} at={c149 + land} c={POS} R={260} n={2} />
  </Svg>;
};

// shared bar geometry (to scale: 100 % = 560 px, so the dashed 50 % line sits at y 510)
const BX = [560, 860, 1160], BASE = 790, BH = 560, Y50 = BASE - BH * 0.5;
const BarSet: React.FC<{ t: number; hAt: number[]; land: number[]; o?: number; hi?: number; lineAt?: number }> = ({ t, hAt, land, o = 1, hi = 1, lineAt = -9 }) => <g opacity={o}>
  <line x1={BX[0] - 110} x2={BX[2] + 140} y1={BASE} y2={BASE} stroke={W(0.6)} strokeWidth={1.5} />
  <g opacity={rp(t, lineAt, 0.5)}><line x1={BX[0] - 110} x2={BX[2] + 200} y1={Y50} y2={Y50} stroke={hi > 1 ? "#fff" : W(0.6)} strokeWidth={hi > 1 ? 2.6 : 1.8} strokeDasharray="10 9" strokeDashoffset={-t * 18} />
  <Lb x={BX[2] + 210} y={Y50 + 13} s="50%" size={40} c={hi > 1 ? "#fff" : W(0.8)} a="start" /></g>
  {SRC.oil.map((r, i) => { const e = rp(t, land[i], 0.5, EZ); const v = Math.round(count(t, land[i], 0.5, r.p)); const hh = BH * (r.p / 100) * e; const x = BX[i];
    const col = W(0.9);
    return <g key={r.h}>
      <g opacity={rp(t, hAt[i], 0.35)}><Lb x={x} y={BASE + 50} s={r.h} size={34} c={W(0.85)} /></g>
      {e > 0 && <g>
        <rect x={x - 70} y={BASE - hh} width={140} height={Math.max(1, hh)} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={2.2} />
        <line x1={x - 70} x2={x + 70} y1={BASE - hh} y2={BASE - hh} stroke={col} strokeWidth={3.2} />
        <Lb x={x} y={BASE - hh - 46} s={`${v}%`} size={60} c={col} w={400} />
      </g>}
    </g>; })}
</g>;

// ── q / m10 / h1 / h4 · "did oil move the bet's way?" (bet ↑ mint vs oil ? dashed), then 49 / 52 / 54 % land on their spoken numbers.
// b = [oil, said, ten, forty-nine, hour, fifty-two, four, fifty-four]
export const OilBars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [oilW, said, ten, f49, hr, f52, four, f54] = b; const eO = rp(t, oilW, 0.4); const L = (w: number) => w - 0.25; const cx = 1680, cy = 450, cr = 105; const sx = Math.cos(t * 1.2);
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}>
      <Pill x={300} y={190} s={`${SRC.oilBets} bets`} size={32} />
      <path d="M240,560 V330 M218,356 L240,330 L262,356" fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Lb x={240} y={610} s="bet" size={30} c={POS} />
      <g opacity={eO}><path d="M360,560 V330" fill="none" stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="6 8" strokeDashoffset={-t * 20} />
      <Lb x={360} y={610} s="oil" size={30} c={W(0.85)} /></g>
      <Lb x={360} y={460} s="?" size={60} c={C.peach} o={rp(t, said, 0.4)} />
    </g>
    <BarSet t={t} hAt={[ten - 0.3, hr - 0.4, four - 0.4]} land={[L(f49), L(f52), L(f54)]} lineAt={said} />
    <g opacity={0.45} transform={`translate(${cx},${cy})`}>
      <ellipse rx={cr * Math.abs(sx)} ry={cr} fill="none" stroke={W(0.7)} strokeWidth={2} />
      <ellipse rx={cr * Math.abs(sx) * 0.8} ry={cr * 0.8} fill="none" stroke={W(0.35)} strokeWidth={1.2} />
    </g>
  </Svg>;
};

// ── flip (flip) · the coin flips ON the cue (scaleX = cos), faces ↑ mint / ↓ coral; the 50 % line brightens; "coin flip" pill. b = []
export const CoinFlip: React.FC<{ t: number; b: number[] }> = ({ t }) => {
  const cx = 1665, cy = 430, cr = 135; const ph = t < 1.1 ? t * Math.PI * 5 : 1.1 * Math.PI * 5 + (t - 1.1) * 1.2; const sx = Math.cos(ph); const up = sx >= 0;
  return <Svg>
    <BarSet t={t} hAt={[-9, -9, -9]} land={[-9, -9, -9]} o={0.5} hi={2} lineAt={-9} />
    <g transform={`translate(${cx},${cy}) scale(${Math.max(0.04, Math.abs(sx))},1)`}>
      <circle r={cr} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <circle r={cr + 12} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} />
      {Array.from({ length: 48 }, (_, k) => { const a = (k / 48) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * (cr - 14)} y1={Math.sin(a) * (cr - 14)} x2={Math.cos(a) * (cr - 4)} y2={Math.sin(a) * (cr - 4)} stroke={W(0.5)} />; })}
      <path d={up ? "M0,60 V-60 M-34,-26 L0,-60 L34,-26" : "M0,-60 V60 M-34,26 L0,60 L34,26"} fill="none" stroke={up ? POS : NEG} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <Pulse x={cx} y={cy} t={t} at={0} c={W(0.8)} R={220} n={3} />
    <Pill x={cx} y={cy + cr + 80} s="coin flip" size={40} o={rp(t, 0.25, 0.35)} />
  </Svg>;
};

// ── read · oil ring and Polymarket ring; a Link tries to join them, breaks ("≠" coral) on "doesn't", read struck. b = [doesnt, read, polymarket]
export const NoRead: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dn, rd, pm] = b; const ax = 520, bx = 1400, y = 450, r = 170; const brk = rp(t, dn, 0.4); const R = rng(52);
  const oilPath = Array.from({ length: 61 }, (_, i) => [ax - 120 + i * 4, y + Math.sin(i * 0.31 + t * 0.8) * 26 + (R() - 0.5) * 18] as const);
  const lat = Array.from({ length: 48 }, (_, i) => { const rr = 18 * Math.sqrt(i + 0.5), a = i * GA + t * 0.08; return [bx + Math.cos(a) * rr, y + Math.sin(a) * rr] as const; });
  const gap = lerp(0, 60, brk);
  return <Svg>
    <TickRing x={ax} y={y} r={r} t={t} n={72} major={6} c={W(0.55)} e={rp(t, 0, 0.6)} />
    {dr(path(oilPath), rp(t, 0.1, 0.8), W(0.6), 2, { strokeDasharray: "5 7" })}
    <Pill x={ax} y={y + r + 80} s="oil" size={38} />
    <TickRing x={bx} y={y} r={r} t={t} n={72} major={6} c={W(0.55)} e={rp(t, 0.15, 0.6)} spin={-4} />
    {lat.map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={3.4} fill={i % 3 ? POS : NEG} opacity={0.7} />)}
    <g opacity={rp(t, Math.min(pm, 0.4), 0.4)}><Pill x={bx} y={y + r + 80} s="Polymarket" size={38} /></g>
    <line x1={bx - r - 24} x2={960 + gap} y1={y} y2={y} stroke={W(0.7)} strokeWidth={2} strokeDasharray="4 7" opacity={rp(t, 0.1, 0.5)} />
    <line x1={ax + r + 24} x2={960 - gap} y1={y} y2={y} stroke={W(0.7)} strokeWidth={2} strokeDasharray="4 7" opacity={rp(t, 0.1, 0.5) * (1 - 0.5 * brk)} />
    {brk > 0 && <g opacity={brk} stroke={NEG} strokeWidth={6} strokeLinecap="round">
      <line x1={915} x2={1005} y1={y - 18} y2={y - 18} /><line x1={915} x2={1005} y1={y + 18} y2={y + 18} /><line x1={985} x2={935} y1={y - 55} y2={y + 55} />
    </g>}
    <g opacity={rp(t, rd, 0.4)}><Pill x={960} y={y - 150} s="doesn't read" bg={NEG} size={34} /></g>
    <Pulse x={960} y={y} t={t} at={dn} c={NEG} R={200} n={2} />
  </Svg>;
};

/** all volume as a fine tick ring (no value except the sourced 0.5 % sliver when `sliver`). */
const VolRing: React.FC<{ x: number; y: number; r: number; t: number; e?: number; o?: number; sliver?: number }> = ({ x, y, r, t, e = 1, o = 1, sliver = 0 }) => <g opacity={o}>
  <TickRing x={x} y={y} r={r} t={t} n={200} major={20} c={W(0.5)} e={e} spin={2} />
  <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={W(0.18)} strokeDasharray="2 7" />
  {sliver > 0 && <>
    <path d={arc(x, y, r - 22, 0, SRC.washPct / 100)} fill="none" stroke={NEG} strokeWidth={26 * sliver} />
    <line x1={x} y1={y - r + 36} x2={x} y2={y - r - 50} stroke={NEG} strokeWidth={2} opacity={sliver} />
  </>}
</g>;

// ── fake · a play-glyph ("every crypto video") Links into the all-volume ring; "fake volume" pill on "fake".  b = [crypto, fake, volume]
export const FakeVol: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cr, fk, vol] = b; const px = 430, py = 450, vx = 1240, vy = 450, vr = 250;
  return <Svg>
    <g opacity={rp(t, cr - 0.3, 0.5)} transform={`translate(${px},${py}) scale(${br(t)})`}>
      <rect x={-130} y={-90} width={260} height={180} rx={36} fill="none" stroke="#fff" strokeWidth={2.6} />
      <path d="M-28,-44 L52,0 L-28,44 Z" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    </g>
    <g opacity={rp(t, cr, 0.4)}><Pill x={px} y={py + 160} s="every crypto video" size={32} /></g>
    <VolRing x={vx} y={vy} r={vr} t={t} e={rp(t, 0, 1.2, EIO)} />
    <Link x1={px + 150} y1={py} x2={vx - vr - 30} y2={vy} t={t} at={cr + 0.2} d={0.5} c={W(0.7)} />
    <g opacity={rp(t, fk, 0.4)}><Pill x={vx} y={vy + 14} s="fake volume" bg={NEG} size={40} /></g>
    <g opacity={rp(t, vol, 0.4)}><Lb x={vx} y={vy + vr + 76} s="all volume" size={32} c={W(0.8)} /></g>
    <Pulse x={vx} y={vy} t={t} at={fk} c={NEG} R={240} n={2} />
  </Svg>;
};

// ── self · wallet A buys from wallet A (mint upper arc) and sells back (coral lower arc), packets loop; a dashed tx frame + "same transaction".
// b = [themselves, inside, transaction]
export const SelfTrade: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [th, ins, tx] = b; const ax = 640, bx = 1180, y = 450; const e1 = rp(t, 0.1, 0.6, EIO), e2 = rp(t, th - 0.2, 0.6, EIO); const fr = rp(t, ins, 0.6, EIO);
  const up = `M${ax + 70},${y - 20} Q${(ax + bx) / 2},${y - 230} ${bx - 70},${y - 20}`, dn = `M${bx - 70},${y + 20} Q${(ax + bx) / 2},${y + 230} ${ax + 70},${y + 20}`;
  const q = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, u: number) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const ph = (t * 0.7) % 1; const [p1x, p1y] = q(ax + 70, y - 20, (ax + bx) / 2, y - 230, bx - 70, y - 20, ph); const [p2x, p2y] = q(bx - 70, y + 20, (ax + bx) / 2, y + 230, ax + 70, y + 20, ph);
  const node = (x: number) => <g transform={`translate(${x},${y}) scale(${br(t, x)})`}><circle r={64} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.6} /><text y={20} textAnchor="middle" fill="#fff" fontSize={56} fontWeight={300} fontFamily="Geist, sans-serif">A</text></g>;
  return <Svg>
    {fr > 0 && <rect x={ax - 140} y={y - 270} width={(bx - ax) + 280} height={540} rx={60} fill="none" stroke={W(0.55)} strokeWidth={2} strokeDasharray="8 10" pathLength={1} opacity={fr} />}
    <Glow d={up} c={POS} sw={2.6} e={e1} />
    <Glow d={dn} c={NEG} sw={2.6} e={e2} />
    {e1 >= 1 && <circle cx={p1x} cy={p1y} r={7} fill={POS} />}
    {e2 >= 1 && <circle cx={p2x} cy={p2y} r={7} fill={NEG} />}
    <g opacity={e1}><Lb x={(ax + bx) / 2} y={y - 160} s="buy" size={32} c={POS} /></g>
    <g opacity={e2}><Lb x={(ax + bx) / 2} y={y + 186} s="sell" size={32} c={NEG} /></g>
    {node(ax)}{node(bx)}
    <g opacity={rp(t, tx, 0.4)}><Pill x={(ax + bx) / 2} y={y + 330} s="same transaction" size={36} /></g>
    <VolRing x={1640} y={260} r={110} t={t} o={0.5} />
    <Link x1={bx + 150} y1={y - 60} x2={1560} y2={330} t={t} at={tx} d={0.4} c={NEG} />
  </Svg>;
};

// ── p05 · the all-volume ring with the TO-SCALE 0.5 % coral sliver at 12 o'clock; "0.5%" lands on "percent", Link from the number to the sliver.
// b = [percent, volume]
export const Wash05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pc, vol] = b; const vx = 1240, vy = 470, vr = 270; const v = count(t, 0.1, Math.max(0.3, pc - 0.1), SRC.washPct * 10) / 10; const sl = rp(t, 0.2, 0.6);
  return <Svg>
    <VolRing x={vx} y={vy} r={vr} t={t} sliver={sl} />
    <Pulse x={vx} y={vy - vr + 22} t={t} at={pc} c={NEG} R={120} n={3} />
    <Big x={520} y={500} s={`${v.toFixed(1)}%`} size={160} c={NEG} />
    <g opacity={rp(t, vol - 0.2, 0.4)}><Lb x={520} y={570} s="of all volume" size={36} c="#fff" /></g>
    <g opacity={rp(t, 0.3, 0.4)}><Pill x={520} y={300} s="self-trades" size={32} /></g>
    <Link x1={700} y1={380} x2={vx - 18} y2={vy - vr - 60} t={t} at={pc} d={0.5} c={NEG} bend={-0.12} />
  </Svg>;
};

// ── low / many · "≥ 0.5%" + "lower bound" on a dashed upward axis (above = unknown); one person node → many wallet nodes (Links).
// b = [lower, one, many]
export const LowerBound: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lw, one, many] = b; const px = 1260, py = 470; const eP = rp(t, one - 0.1, 0.5);
  const W5 = Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k - 2.5) * 0.52; return [px + Math.cos(a) * 300, py + 40 + Math.sin(a) * 300 + 300] as const; });
  return <Svg>
    <line x1={420} x2={420} y1={760} y2={lerp(760, 180, rp(t, 0, 0.8, EIO))} stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 8" strokeDashoffset={-t * 20} />
    <path d="M400,206 L420,180 L440,206" fill="none" stroke={W(0.5)} strokeWidth={2} />
    <line x1={400} x2={440} y1={700} y2={700} stroke={NEG} strokeWidth={3} />
    <Big x={470} y={720} s="≥ 0.5%" size={100} c={NEG} a="start" />
    <Lb x={470} y={330} s="?" size={80} c={C.peach} a="start" o={rp(t, lw, 0.4)} />
    <g opacity={rp(t, lw, 0.4)}><Pill x={620} y={790} s="lower bound" size={34} /></g>
    <g opacity={eP} transform={`translate(${px},${py - 120}) scale(${br(t)})`}>
      <circle r={40} fill="none" stroke="#fff" strokeWidth={2.6} />
      <path d="M-70,120 Q-70,56 0,56 Q70,56 70,120" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
    </g>
    <g opacity={eP}><Lb x={px} y={py - 210} s="1 person" size={32} c="#fff" /></g>
    {W5.map(([x, y], k) => { const e = rp(t, many + k * 0.1, 0.4); return <g key={k}>
      <Link x1={px} y1={py + 10} x2={x} y2={y - 34} t={t} at={many + k * 0.1} d={0.4} c={W(0.6)} />
      <g opacity={e}><circle cx={x} cy={y} r={28} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={x} cy={y} r={6} fill={GOLD} /></g>
    </g>; })}
    <g opacity={rp(t, many + 0.5, 0.4)}><Lb x={px} y={860} s="many wallets" size={32} c={GOLD} /></g>
  </Svg>;
};

/** two suspects around a "?" — S1 "they know something" (left), S2 "they're faster" (right, with the DelayClock). */
// ── left / speed · suspect 1 struck on "doesn't", suspect 2 lit on "two", "speed" mint on "speed".  b = [doesnt, two, speed]
export const Suspects2: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dn, two, sp] = b; const lx = 470, rx = 1450, y = 430; const s1 = 1 - 0.55 * rp(t, dn + 0.3, 0.5); const s2 = rp(t, two, 0.5); const eS = rp(t, sp, 0.4);
  return <Svg>
    <QMark t={t} x={960} y={420} size={220} fs={false} />
    <g opacity={s1}>
      {[0, 1, 2].map((k) => { const ph = (t * 0.5 + k / 3) % 1; return <circle key={k} cx={lx} cy={y} r={40 + ph * 150} fill="none" stroke={W(0.6)} strokeOpacity={0.5 * (1 - ph)} strokeWidth={1.5} />; })}
      <circle cx={lx} cy={y} r={30} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={lx} cy={y} r={6} fill="#fff" />
      <Lb x={lx} y={y - 210} s="SUSPECT 1" size={30} c={W(0.8)} />
      <Pill x={lx} y={y + 230} s="they know something" size={34} />
    </g>
    <XStrike t={t} at={dn} x={lx} y={y + 230} s={60} />
    <Link x1={lx + 190} y1={y} x2={760} y2={y} t={t} at={0.1} d={0.4} c={W(0.4)} packet={false} />
    <Link x1={1160} y1={y} x2={rx - 190} y2={y} t={t} at={two} d={0.4} c={POS} />
    <g opacity={0.35 + 0.65 * s2}>
      <DelayClock x={rx} y={y} r={150} t={t} lag={1 / 60} at={two} d={0.8} />
      <Lb x={rx} y={y - 210} s="SUSPECT 2" size={30} c={s2 > 0.5 ? POS : W(0.8)} />
      <Pill x={rx} y={y + 230} s={eS > 0 ? "speed" : "they're faster"} bg={eS > 0 ? POS : "#fff"} size={eS > 0 ? 44 : 34} />
    </g>
    <Pulse x={rx} y={y} t={t} at={sp} c={POS} R={220} n={2} />
  </Svg>;
};

// ── one · ONE gold wallet appears (gold tick ring + sonar), "speed" stays lit, "?" beside it.  b = [one, wallet]
export const OneWallet: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, wl] = b; const x = 960, y = 420; const e = rp(t, one - 0.2, 0.6, EZ);
  return <Svg>
    <g opacity={0.6}><Pill x={420} y={420} s="speed" bg={POS} size={40} /></g>
    <Link x1={530} y1={420} x2={x - 170} y2={y} t={t} at={0} d={0.5} c={POS} />
    <g opacity={e} transform={`translate(${x},${y}) scale(${lerp(0.6, 1, e) * br(t)})`}>
      <circle r={70} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} /><circle r={14} fill={GOLD} />
    </g>
    <TickRing x={x} y={y} r={130} t={t} n={60} major={5} c={GOLD} e={e} o={0.8} />
    <Pulse x={x} y={y} t={t} at={one} c={GOLD} R={260} n={3} />
    <g opacity={rp(t, wl, 0.4)}><Pill x={x} y={y + 230} s="one wallet" bg={GOLD} size={40} /></g>
    <QMark t={t} x={1480} y={400} size={240} at={wl + 0.2} fs={false} />
  </Svg>;
};
