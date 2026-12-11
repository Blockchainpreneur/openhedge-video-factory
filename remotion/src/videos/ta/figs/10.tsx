// TA v1 · 10_atier — A tier is a WARNING: the short of the gap (Crowd mirror, mint) +1.9 / +0.9 vs random, held in both periods →
// the F-tier trade flipped 180° → holdout timeline 2018–22 | wall | 2023–26 → López de Prado → rank-vs-rank round cloud, ρ = 0.04 (a shrug)
// → top 20 → 4 survive (all fades) → the asterisk → +0.6% after costs, the 20%/yr borrow ring eats the bar → −0.2%; 4% gap short already
// below zero before borrow → a struck printer → a warning triangle.
// Paths, clouds, dot positions and the 4%-gap bar depth are ILLUSTRATIVE (unlabelled); printed numbers = SRC / narration.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, Crowd, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { SRC } from "../data";
import { Strike } from "../../carry2/figs/05";
import { fmt } from "./08";

const Check = ({ x, y, e, s = 1 }: { x: number; y: number; e: number; s?: number }) => e > 0 ? <g transform={`translate(${x},${y}) scale(${s * e})`}><circle r={15} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g> : null;

// ───────── short / g19 / vol / v09 / both · the crowd chases the 8% gap (coral) — its mirror image is the short (mint); right: +1.9 and +0.9
// vs random, a 5× volume spike with a lower close under the chart; both periods ticked under each number.
// b = ["eight", mirror, g19 start, g19 land, vol, "five", "volume", "lower", v09 start, v09 land, "both", "periods"]
export const ShortA: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [p8, mir, g0, g1, vol, five, volw, low, v0, v1, both, per] = b;
  const a = count(t, g0, Math.max(0.3, g1 - g0), SRC.aTier.shortGap8); const v = count(t, v0, Math.max(0.3, v1 - v0), SRC.aTier.shortVol5down);
  const vb = rp(t, vol, 0.5); const sp = rp(t, volw - 0.2, 0.6, EIO);
  const R = rng(55); const bars = Array.from({ length: 30 }, () => 0.15 + R() * 0.2);
  return <Svg>
    <Crowd x={680} y={390} w={1000} h={340} t={t} rush={0} fall={0.3} mir={mir} />
    <Pill x={560} y={250} s="8% gap" bg={GOLD} size={30} o={rp(t, p8, 0.4)} />
    {/* volume strip */}
    <g opacity={vb}>
      <line x1={180} x2={1180} y1={860} y2={860} stroke={W(0.35)} />
      {bars.map((h, i) => { const x = 200 + i * 33; const spike = i === 15; const hh = (spike ? lerp(h, 1, sp) : h) * 110; return <rect key={i} x={x} y={860 - hh} width={14} height={hh} fill="none" stroke={spike ? GOLD : W(0.45)} strokeWidth={spike ? 2.4 : 1.4} />; })}
      <Lb x={200 + 15 * 33 + 7} y={732} s="5×" size={40} c={GOLD} o={rp(t, five, 0.4)} />
      <g opacity={rp(t, low, 0.4)} transform={`translate(${200 + 15 * 33 + 60},790)`}><line x1={0} x2={0} y1={-40} y2={44} stroke={NEG} strokeWidth={2} /><rect x={-10} y={-26} width={20} height={56} fill="none" stroke={NEG} strokeWidth={2.4} /><Lb x={22} y={10} s="lower close" size={26} c={NEG} a="start" /></g>
    </g>
    {/* numbers */}
    <Pill x={1560} y={170} s="vs random" size={28} o={rp(t, g0, 0.4)} />
    <g opacity={rp(t, g0, 0.3)}><Big x={1560} y={350} s={fmt(a, 1)} size={130} c={POS} /><Lb x={1560} y={400} s="short 8% gap" size={30} c="#fff" /></g>
    <g opacity={rp(t, v0, 0.3)}><Big x={1560} y={600} s={fmt(v, 1)} size={130} c={POS} /><Lb x={1560} y={650} s="short 5× volume" size={30} c="#fff" /></g>
    {[[440, 0], [690, 1]].map(([y, k]) => <g key={k} opacity={rp(t, both, 0.4)}>
      <Lb x={1490} y={(y as number) + 18} s="2018–22" size={26} a="end" /><Check x={1515} y={(y as number) + 9} e={rp(t, both + 0.2, 0.4)} s={0.85} />
      <Lb x={1690} y={(y as number) + 18} s="2023–26" size={26} a="end" /><Check x={1715} y={(y as number) + 9} e={rp(t, per, 0.4)} s={0.85} />
    </g>)}
  </Svg>;
};

// ───────── f / flip · the F-tier trade (crowd + coral give-back), "F tier" pill; on "flipped" the whole figure rotates 180° and the pill turns "A tier".
// b = ["F", flipped]
export const FlipF: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [f, fl] = b; const k = rp(t, fl, 0.9, EIO);
  return <Svg>
    <g transform={`translate(960,470) rotate(${180 * k}) translate(-960,-470)`}><Crowd x={960} y={470} w={1100} h={360} t={t + 1.5} rush={0} fall={0.2} /></g>
    {[0, 1, 2].map((q) => { const ph = ((t - fl) * 0.6 + q / 3) % 1; return k > 0 ? <circle key={q} cx={960} cy={470} r={200 + ph * 260} fill="none" stroke={POS} strokeOpacity={0.3 * (1 - ph) * k} strokeWidth={1.6} /> : null; })}
    <Pill x={960} y={170} s="F tier" bg={NEG} size={34} o={rp(t, f, 0.4) * (1 - k)} />
    <Pill x={960} y={170} s="A tier" bg={POS} size={34} o={k} />
  </Svg>;
};

// ───────── kill / disc / hold · the holdout: a 2018–2026 timeline; a wall rises at 2023 on "kills"; the discovery half (gold) fills with signal
// dots, the best lit; the unseen half (mint) behind a hatch curtain; on "check" the best dots cross the wall.
// b = ["kills", disc, "twenty-two", "best", hold, "twenty-six", "never", "check"]
const TX0 = 260, TX1 = 1660, TY = 640; const tx = (y: number) => lerp(TX0, TX1, (y - 2018) / 8.8); const WX = tx(2023);
const SIG = (() => { const r = rng(42); return Array.from({ length: 60 }, () => [lerp(TX0 + 30, WX - 30, r()), lerp(300, 580, r()), r()] as const); })();
export const Holdout: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [kills, disc, d22, best, hold, d26, never, check] = b; const ax = rp(t, 0, 0.8, EIO); const wl = rp(t, kills, 0.6, EIO);
  const dc = rp(t, disc, 0.6); const hd = rp(t, hold, 0.6); const cur = rp(t, never, 0.6) * (1 - rp(t, check, 0.6)); const ck = rp(t, check, 0.9, EIO);
  const top = new Set([3, 11, 17, 25, 38, 44]);
  return <Svg>
    <line x1={TX0} x2={lerp(TX0, TX1, ax)} y1={TY} y2={TY} stroke={W(0.6)} strokeWidth={1.5} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} opacity={c01(ax * 9 - i)}><line x1={tx(2018 + i)} x2={tx(2018 + i)} y1={TY - 10} y2={TY + 10} stroke={W(0.6)} />
      <Lb x={tx(2018 + i)} y={TY + 46} s={`${2018 + i}`} size={26} o={(i === 0 || i === 4 || i === 5 || i === 8) ? 1 : 0.45} /></g>)}
    {/* wall */}
    <g opacity={wl}><line x1={WX - 5} x2={WX - 5} y1={TY} y2={lerp(TY, 240, wl)} stroke="#fff" strokeWidth={2.4} /><line x1={WX + 5} x2={WX + 5} y1={TY} y2={lerp(TY, 240, wl)} stroke="#fff" strokeWidth={2.4} />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={WX - 5} x2={WX + 5} y1={TY - i * 40} y2={TY - i * 40 - 20} stroke={W(0.6)} opacity={wl * 40 * 10 > i * 40 ? 1 : 0} />)}</g>
    {/* discovery half */}
    {dc > 0 && <g>
      <line x1={TX0} x2={lerp(TX0, WX - 12, dc)} y1={TY} y2={TY} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <Lb x={(TX0 + WX) / 2} y={TY + 100} s="2018–22" size={36} c={GOLD} o={rp(t, d22, 0.4)} />
      <Pill x={(TX0 + WX) / 2} y={220} s="find" bg={GOLD} size={30} o={rp(t, disc + 0.8, 0.4)} />
      {SIG.map(([x, y, ph], i) => { const a = rp(t, disc + 0.2 + ph * 1.5, 0.3); const tp = top.has(i); const lit = tp ? rp(t, best, 0.4) : 0;
        const cx = tp ? lerp(x, x + (WX - x) + 120 + (i % 3) * 60, ck) : x;
        return a > 0 ? <g key={i} opacity={a}>{lit > 0 && <circle cx={cx} cy={y} r={14} fill="none" stroke={GOLD} strokeOpacity={0.35 * lit} strokeWidth={5} />}<circle cx={cx} cy={y} r={tp ? 6 : 4} fill={lit > 0 ? GOLD : W(0.5)} /></g> : null; })}
    </g>}
    {/* unseen half */}
    {hd > 0 && <g>
      <line x1={WX + 12} x2={lerp(WX + 12, TX1, hd)} y1={TY} y2={TY} stroke={POS} strokeWidth={5} strokeLinecap="round" />
      <Lb x={(WX + TX1) / 2} y={TY + 100} s="2023–26" size={36} c={POS} o={rp(t, d26, 0.4)} />
      <Pill x={(WX + TX1) / 2} y={220} s="never seen" bg={POS} size={30} o={rp(t, never, 0.4)} />
      {cur > 0 && Array.from({ length: 22 }, (_, i) => <line key={i} x1={WX + 20 + i * 30} x2={WX + 20 + i * 30 + 60} y1={600} y2={280} stroke={W(0.18)} strokeWidth={1.4} opacity={cur} />)}
      {ck > 0 && <g transform={`translate(${(WX + TX1) / 2},440) scale(${ck})`}><circle r={60} fill="none" stroke={POS} strokeWidth={2.4} /><path d="M-22,0 L-6,16 L24,-16" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" /></g>}
    </g>}
  </Svg>;
};

// ───────── lopez overlay · ten discovery dots (right side, under the name): most fall and turn coral on "die".  b = [discoveries, die]
export const Discoveries: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dis, die] = b; const d = rp(t, die, 0.9, EIO); const keep = new Set([3, 8]);
  return <Svg>{Array.from({ length: 10 }, (_, i) => { const a = rp(t, dis + i * 0.06, 0.3); const k = keep.has(i); const x = 1120 + i * 56;
    return a > 0 ? <g key={i} opacity={a * (k ? 1 : 1 - 0.6 * d)}><circle cx={x} cy={720 + (k ? 0 : d * d * 90)} r={11} fill={k ? GOLD : d > 0 ? NEG : GOLD} /></g> : null; })}</Svg>;
};

// ───────── guess / corr / shrug · rank in 2018–22 (x) vs rank in 2023–26 (y): a round cloud; "ρ =" waits, 0.04 pops on "four."; the fit line lies
// flat and shrugs.  b = ["first", "second", "correlation", "four.", shrug, "shrug."]
const SX0 = 560, SX1 = 1160, SY0 = 200, SY1 = 800;
const CLOUD = (() => { const r = rng(404); return Array.from({ length: 160 }, () => { const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 250; return [860 + Math.cos(a) * rr, 500 + Math.sin(a) * rr, r()] as const; }); })();
export const RankCloud: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [first, second, cor, four, sh, shw] = b; const ax = rp(t, 0, 0.7, EIO); const fl = rp(t, sh, 0.8, EIO); const wob = rp(t, shw, 0.3) * Math.sin((t - shw) * 6) * 4 * (1 - rp(t, shw + 1.4, 0.5));
  return <Svg>
    <line x1={SX0} x2={lerp(SX0, SX1, ax)} y1={SY1} y2={SY1} stroke={W(0.55)} strokeWidth={1.5} />
    <line x1={SX0} x2={SX0} y1={SY1} y2={lerp(SY1, SY0, ax)} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={(SX0 + SX1) / 2} y={SY1 + 50} s="rank 2018–22" size={30} c={GOLD} o={rp(t, first, 0.4)} />
    <g transform={`translate(${SX0 - 30},${(SY0 + SY1) / 2}) rotate(-90)`}><Lb x={0} y={0} s="rank 2023–26" size={30} c={POS} o={rp(t, second, 0.4)} /></g>
    {CLOUD.map(([x, y, ph], i) => { const a = rp(t, first + ph * 1.2, 0.3); const yy = lerp(500, y, rp(t, second - 0.2, 0.8, EIO)); return a > 0 ? <circle key={i} cx={x} cy={yy} r={4} fill={W(0.7)} opacity={a} /> : null; })}
    {fl > 0 && <g transform={`rotate(${-1.2 + wob} 860 500)`}><Glow d={`M${lerp(860, SX0 + 20, fl)},500 L${lerp(860, SX1 - 20, fl)},500`} c={GOLD} sw={2.4} /></g>}
    <g opacity={rp(t, cor, 0.4)}>
      <Big x={1290} y={545} s="ρ =" size={110} c="#fff" a="start" />
      <Big x={1500} y={545} s={t >= four ? SRC.holdout.corr.toFixed(2) : "?"} size={130} c={t >= four ? GOLD : C.peach} a="start" />
      {t >= four && [0, 1].map((k) => { const ph = ((t - four) * 0.7 + k / 2) % 1; return <circle key={k} cx={1620} cy={500} r={80 + ph * 140} fill="none" stroke={GOLD} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.6} />; })}
    </g>
    <Pill x={1560} y={660} s="a shrug" size={32} o={rp(t, shw, 0.4)} />
  </Svg>;
};

// ───────── top20 / four / fades · the top 20 of 2018–22 on a ring (gold) → 16 fall away, 4 stay mint; each grows a tiny "fade" glyph
// (the gap step mirrored); pills "gaps" / "volume spikes".  b = ["twenty", "four", "afterwards", "fading", "gaps", "volume"]
export const Top20: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tw, fr, aft, fad, gp, vol] = b; const cx = 960, cy = 470, R = 280; const keep = [2, 8, 13, 17]; const f4 = rp(t, fr, 0.8, EIO); const fd = rp(t, fad, 0.6);
  return <Svg>
    <TickRing x={cx} y={cy} r={R + 60} t={t} n={100} major={5} o={0.3} e={rp(t, 0, 0.8)} spin={2} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    {Array.from({ length: SRC.holdout.top }, (_, i) => { const a = -Math.PI / 2 + (i / 20) * Math.PI * 2; const k = keep.includes(i); const e = rp(t, (tw - 0.5) + i * 0.03, 0.3);
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R + (k ? 0 : f4 * f4 * 260); const col = k && f4 > 0 ? POS : GOLD;
      return e > 0 ? <g key={i} opacity={e * (k ? 1 : 1 - f4)}>
        <circle cx={x} cy={y} r={k ? lerp(10, 16, f4) : 10} fill={col} />
        {k && f4 > 0 && <circle cx={x} cy={y} r={30} fill="none" stroke={POS} strokeOpacity={0.35 * f4} strokeWidth={6} />}
        {k && fd > 0 && <g transform={`translate(${x + Math.cos(a) * 70},${y + Math.sin(a) * 70})`} opacity={fd}>
          <path d="M-30,-14 H-4 L-4,14 H30" fill="none" stroke={POS} strokeWidth={2.6} strokeLinejoin="round" /><path d="M10,4 V22 M4,16 L10,22 L16,16" fill="none" stroke={POS} strokeWidth={2} strokeLinecap="round" /></g>}
      </g> : null; })}
    <Big x={cx} y={cy + 50} s={t >= fr ? `${SRC.holdout.still}` : `${SRC.holdout.top}`} size={150} c={t >= fr ? POS : GOLD} />
    <Lb x={cx} y={cy + 100} s={t >= fr ? `of ${SRC.holdout.top}` : "2018–22"} size={30} c="#fff" />
    <Lb x={cx} y={cy - 110} s="2023–26" size={30} c={POS} o={rp(t, aft, 0.4)} />
    <Pill x={820} y={860} s="gaps" bg={POS} size={32} o={rp(t, gp, 0.4)} />
    <Pill x={1110} y={860} s="volume spikes" bg={POS} size={32} o={rp(t, vol, 0.4)} />
  </Svg>;
};

// ───────── but · a ring of 24 small gap-up glyphs; on "shorting" short arrows appear round the ring (everyone); on "asterisk" a big six-spoke
// asterisk draws in the centre.  b = ["shorting", "asterisk"]
export const Asterisk: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sh, ast] = b; const cx = 960, cy = 470; const as = rp(t, ast, 0.8, EIO);
  return <Svg>
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2 + t * 0.05; const x = cx + Math.cos(a) * 340, y = cy + Math.sin(a) * 340; const e = rp(t, i * 0.04, 0.4); const s = rp(t, sh + i * 0.04, 0.3);
      return <g key={i} transform={`translate(${x},${y})`} opacity={e}>
        <path d="M-18,8 H-4 V-10 H18" fill="none" stroke={W(0.75)} strokeWidth={2} strokeLinejoin="round" />
        {s > 0 && <path d={`M10,-24 V${-24 + 22 * s} M4,${-30 + 22 * s} L10,${-24 + 22 * s} L16,${-30 + 22 * s}`} fill="none" stroke={NEG} strokeWidth={2.2} strokeLinecap="round" />}
      </g>; })}
    <g transform={`translate(${cx},${cy}) rotate(${t * 8})`}>
      {[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI; const L = 170 * as; return <Glow key={k} d={`M${-Math.cos(a) * L},${-Math.sin(a) * L} L${Math.cos(a) * L},${Math.sin(a) * L}`} c={GOLD} sw={3} />; })}
      {as > 0 && <circle r={190} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={1.5} pathLength={1} strokeDasharray={`${as} 1`} />}
    </g>
  </Svg>;
};

// ───────── cost … g4 · the asterisk itself. Left: a "vs random" zero line with the 8%-gap short bar: +0.6% after costs (per trade, 2 weeks).
// Right: free → struck; everyone rushes to short (coral swarm onto the stock); the borrow-fee ring: 20%/yr (the arc fills 20%, a dashed "or more" tail);
// m02: crash flash, coral bites travel from the ring into the bar, which sinks to −0.2% (coral). g4: a second bar (4% gap) already below zero, "before borrow".
// b = [costs, land 0.6, "trade", "two", short, "free", "gapped", "everybody", fee, "borrow", "twenty", "year", "more", m02, "turns", "two.", g4, "before"]
const BZ = 560, KB = 380; // zero line y, px per 1%
export const Borrow: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cst, l06, trd, two, shw, free, gap, evb, fee, brw, tw, yr, more, m02, turns, l02, g4, bef] = b;
  const ax = rp(t, 0, 0.6, EIO); const v = t < turns ? count(t, l06 - 1.0, 1.0, SRC.costs.afterCosts) : count(t, turns, Math.max(0.3, l02 - turns), SRC.costs.afterBorrow, SRC.costs.afterCosts);
  const hgt = v * KB; const col = v < 0 ? NEG : POS; const rx = 1340, ry = 430, rr = 200;
  const ring = rp(t, fee, 0.6); const arc = rp(t, tw, Math.max(0.3, yr - tw), EIO) * 0.2; const mr = rp(t, more, 0.6); const cr = rp(t, m02, 0.2) * (1 - rp(t, m02 + 0.3, 0.9));
  const bite = rp(t, m02 + 0.2, Math.max(0.6, l02 - m02 - 0.2)); const g4e = rp(t, g4, 0.6, EIO); const dimR = 1 - 0.6 * rp(t, g4, 0.6);
  const ev = rp(t, evb - 1.2, 1.6, EIO); const R = rng(8);
  const sw = Array.from({ length: 40 }, () => ({ a: R() * Math.PI * 2, d: 260 + R() * 260, ph: R() * 6 }));
  return <Svg>
    {/* left: bars vs random */}
    <line x1={300} x2={lerp(300, 980, ax)} y1={BZ} y2={BZ} stroke={POS} strokeOpacity={0.7} strokeWidth={1.6} />
    <Lb x={285} y={BZ + 9} s="0" size={28} a="end" c={POS} o={ax} />
    <g opacity={rp(t, cst, 0.4)}>
      <rect x={600} y={hgt >= 0 ? BZ - hgt : BZ} width={110} height={Math.max(2, Math.abs(hgt))} rx={6} fill={col} fillOpacity={0.12} stroke={col} strokeWidth={2.6} />
      {[0, 1].map((k) => <line key={k} x1={600 + k * 110} x2={600 + k * 110} y1={BZ + 12} y2={BZ + 30} stroke={NEG} strokeWidth={3} opacity={rp(t, cst + 0.2 + k * 0.2, 0.3)} />)}
      <Lb x={655} y={BZ + 220} s="8% gap" size={30} c="#fff" />
      <Big x={560} y={380} s={fmt(v, 1)} size={110} c={col} a="end" />
      <Lb x={560} y={430} s="per trade" size={28} c="#fff" a="end" o={rp(t, trd, 0.4)} />
      <g transform="translate(440,500)" opacity={rp(t, two, 0.4)}>{Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 34} y2={Math.sin(a) * 34} stroke={W(0.8)} strokeWidth={2} />; })}<Lb x={-48} y={10} s="2 weeks" size={26} a="end" /></g>
    </g>
    {/* bites from the ring into the bar */}
    {bite > 0 && bite < 1 && Array.from({ length: 8 }, (_, k) => { const u = (bite * 2 + k / 8) % 1; const x = lerp(rx - rr, 655, u), y = lerp(ry, BZ - hgt, u) - Math.sin(u * Math.PI) * 120; return <circle key={k} cx={x} cy={y} r={6} fill={NEG} opacity={Math.sin(u * Math.PI)} />; })}
    {/* g4 · second bar below zero (no number) */}
    {g4e > 0 && <g opacity={g4e}>
      <rect x={790} y={BZ} width={110} height={lerp(2, 52, g4e)} rx={6} fill={NEG} fillOpacity={0.12} stroke={NEG} strokeWidth={2.6} />
      <Lb x={845} y={BZ + 220} s="4% gap" size={30} c="#fff" />
      <Pill x={845} y={BZ + 120} s="before borrow" bg={NEG} size={28} o={rp(t, bef, 0.4)} />
    </g>}
    {/* right: free struck → everyone shorts → borrow ring */}
    <g opacity={dimR}>
      <g opacity={rp(t, shw, 0.4) * (1 - ring)}><Pill x={rx} y={ry} s="free" size={40} /><Strike t={t} at={free} x={rx} y={ry} s={70} /></g>
      {ev > 0 && sw.map((s, i) => { const k = rp(t, evb - 1.2 + (i / 40) * 1.4, 0.9, EIO); const d = lerp(s.d, rr + 20, k); return <circle key={i} cx={rx + Math.cos(s.a + t * 0.2) * d} cy={ry + Math.sin(s.a + t * 0.2) * d} r={3.4} fill={NEG} opacity={0.4 + 0.6 * k} />; })}
      <Pill x={rx} y={ry - rr - 70} s="8% gap" bg={GOLD} size={28} o={rp(t, gap, 0.4)} />
      {ring > 0 && <g opacity={ring}>
        <TickRing x={rx} y={ry} r={rr} t={t} n={100} major={10} c={W(0.6)} o={0.6} spin={0} />
        <circle cx={rx} cy={ry} r={rr - 24} fill="none" stroke={NEG} strokeWidth={10} strokeOpacity={0.9} pathLength={1} strokeDasharray={`${arc} 1`} transform={`rotate(-90 ${rx} ${ry})`} />
        {mr > 0 && <circle cx={rx} cy={ry} r={rr - 24} fill="none" stroke={NEG} strokeWidth={4} strokeOpacity={0.45} pathLength={1} strokeDasharray={`0 0.2 ${(0.1 * mr).toFixed(3)} 1`} transform={`rotate(-90 ${rx} ${ry})`} />}
        {cr > 0 && <circle cx={rx} cy={ry} r={rr + 40 * cr} fill="none" stroke={NEG} strokeWidth={4} opacity={cr} />}
        <Big x={rx} y={ry + 40} s={t >= tw ? `${Math.round(count(t, tw, Math.max(0.3, yr - tw - 0.2), SRC.costs.borrowPct))}%` : ""} size={110} c={NEG} />
        <Lb x={rx} y={ry + 90} s="a year" size={30} c="#fff" o={rp(t, yr, 0.4)} />
        <Pill x={rx} y={ry + rr + 70} s="borrow fee" bg={NEG} size={30} o={rp(t, brw, 0.4)} />
      </g>}
    </g>
    {cr > 0 && <rect x={0} y={0} width={1920} height={1080} fill={NEG} opacity={0.05 * cr} />}
  </Svg>;
};

// ───────── printer / warn · a printer glyph that is struck from its first frame; on "warning" a gold warning triangle with an "A" draws.  b = [warning]
export const Warn: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wn] = b; const w = rp(t, wn - 0.2, 0.8, EIO);
  return <Svg>
    <g opacity={1 - 0.65 * w} transform={`translate(${lerp(960, 560, w)},470)`}>
      <rect x={-150} y={-40} width={300} height={130} rx={18} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.6} />
      <rect x={-100} y={-140} width={200} height={100} rx={6} fill="none" stroke={W(0.8)} strokeWidth={2.2} />
      <rect x={-100} y={60} width={200} height={110} rx={6} fill="rgba(4,9,13,0.6)" stroke={W(0.8)} strokeWidth={2.2} />
      {[0, 1, 2].map((k) => <line key={k} x1={-70} x2={70 - k * 30} y1={95 + k * 22} y2={95 + k * 22} stroke={W(0.4)} strokeWidth={2} />)}
      <circle cx={110} cy={0} r={8} fill={NEG} />
      <line x1={-190} y1={-170} x2={190} y2={200} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
      <line x1={190} y1={-170} x2={-190} y2={200} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
    </g>
    {w > 0 && <g transform="translate(1260,470)" opacity={w}>
      <Glow d="M0,-200 L210,170 L-210,170 Z" c={GOLD} sw={3} e={w} />
      <text x={0} y={120} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={400} fontSize={190}>A</text>
      <Pill x={0} y={260} s="warning" bg={GOLD} size={34} o={rp(t, wn, 0.4)} />
    </g>}
  </Svg>;
};

export { dr, EZ };
