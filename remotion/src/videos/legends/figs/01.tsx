// LEGENDS v1 · 01_cold — the impossible question. The field of 25 blooms + "25"; 40 quarter ticks sweep "10 years" while filings fan out;
// all 25 links converge (14.7% vs S&P 13.7%); the five best pulled out lose (8.4% vs 11.4%); copy Buffett 11.2% < own Berkshire 12.7%;
// one node glows mint (kept winning) then turns into a dashed empty ring (stopped filing); promises; loop "?".
// Also exports helpers reused by figs/02 and figs/03 (IDX, NameRing, LogoOr, MiniReceipt, Card).
import React from "react";
import { LogoAt, PersonBadge, hasLogo } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { MonthRing } from "../../bots/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, EZ, EIO, POS, NEG, GOLD, C, display, pct, growth, Legends25, legendPos, Receipt, RateBars, IndexLine, Coin } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Easing } from "remotion";

/** Overshoot ease (back-out). */
export const OS = Easing.bezier(0.34, 1.7, 0.64, 1);
/** Staggered spring-like entrance with overshoot + per-element idle breathing (phase from `at`). Use as <g style={pop(t, at)}>. */
export const pop = (t: number, at: number): React.CSSProperties => {
  const e = rp(t, at, 0.55, OS); const s = lerp(0.55, 1, e) * (1 + 0.014 * Math.sin(t * 2.3 + at * 7.1));
  return { opacity: c01(rp(t, at, 0.22)), transform: `scale(${s}) translateY(${(1 - Math.min(1, e)) * 18}px)`, transformBox: "fill-box", transformOrigin: "center" };
};

/** index of a legend in SRC.names (never hard-code). */
export const IDX = (n: string) => { const i = (SRC.names as readonly string[]).indexOf(n); if (i < 0) throw new Error(`legend ${n} missing`); return i; };
export const TOP5 = ["Wood", "Laffont", "Coleman", "Burry", "Mandel"].map(IDX);

/** Radial surname labels (≥ 28 px) around the Legends25 orbit; same geometry as legendPos (pass the same x,y,R,t,spin).
 *  lit(i) 0..1 brightens a label. Left half is flipped so text never reads upside down. */
export const NameRing: React.FC<{ t: number; x: number; y: number; R: number; spin?: number; o?: number; e?: number; lit?: (i: number) => number; size?: number; col?: (i: number) => string | undefined }> =
  ({ t, x, y, R, spin = 2, o = 1, e = 1, lit, size = 28, col }) => <g opacity={o}>
    {SRC.names.map((nm, i) => { const p = legendPos(i, x, y, R, t, spin); const ap = c01(e * 1.6 - (i / 25) * 0.6); if (ap <= 0) return null;
      const rr = R + 40; const lx = x + Math.cos(p.a) * rr, ly = y + Math.sin(p.a) * rr; const flip = Math.cos(p.a) < 0; const deg = (p.a * 180) / Math.PI + (flip ? 180 : 0);
      const L = lit ? lit(i) : 0; const c = col?.(i) ?? (L > 0.5 ? "#fff" : W(0.55));
      return <text key={nm} transform={`translate(${lx},${ly}) rotate(${deg})`} y={size * 0.35} textAnchor={flip ? "end" : "start"} fill={c} opacity={ap * (0.75 + 0.25 * L)} fontFamily={display} fontSize={size} fontWeight={L > 0.5 ? 500 : 400}>{nm}</text>; })}
  </g>;

/** Logo if present in media.json, else a thin-line name tag (HTML LogoAt sits outside any <Svg>). */
export const LogoOr: React.FC<{ slug: string; name: string; t: number; at?: number; x: number; y: number; h?: number }> = ({ slug, name, t, at = 0, x, y, h = 70 }) => {
  if (hasLogo(slug)) return <LogoAt slug={slug} t={t} at={at} x={x} y={y} h={h} />;
  const e = rp(t, at, 0.6); const sz = Math.max(30, h * 0.5); const w = name.length * sz * 0.56 + 48;
  return <Svg><g opacity={e} transform={`translate(0,${(1 - e) * 16})`}><rect x={x - w / 2} y={y - sz * 0.9} width={w} height={sz * 1.8} rx={sz * 0.9} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={1.6} /><Lb x={x} y={y + sz * 0.36} s={name} size={sz} c="#fff" w={500} /></g></Svg>;
};

/** Thin-line card (paper / news / scorecard): rounded rect, outlet line at top. Children drawn in card-local coords (0,0 = top-left). */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; e?: number; c?: string; o?: number; children?: React.ReactNode; rot?: number }> = ({ x, y, w, h, e = 1, c = "#fff", o = 1, children, rot = 0 }) => {
  const d = `M${x + 18},${y} L${x + w - 18},${y} Q${x + w},${y} ${x + w},${y + 18} L${x + w},${y + h - 18} Q${x + w},${y + h} ${x + w - 18},${y + h} L${x + 18},${y + h} Q${x},${y + h} ${x},${y + h - 18} L${x},${y + 18} Q${x},${y} ${x + 18},${y} Z`;
  return <g opacity={o} transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <path d={d} fill="rgba(4,9,13,0.66)" stroke="none" opacity={c01(e * 2)} />
    <Glow d={d} c={c} sw={1.8} e={e} />
    <g opacity={c01(e * 2 - 0.8)} transform={`translate(${x},${y})`}>{children}</g>
  </g>;
};

/** Small receipt glyph (for particles / stacks): zig-zag bottom rect with 3 rows. */
export const MiniReceipt: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; rot?: number }> = ({ x, y, s = 1, c = "#fff", o = 1, rot = 0 }) =>
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-10,-13 L10,-13 L10,13 L7,16 L3,13 L0,16 L-3,13 L-7,16 L-10,13 Z" fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={1.4} />
    {[-6, -1, 4].map((yy) => <line key={yy} x1={-6} x2={5} y1={yy} y2={yy} stroke={c} strokeOpacity={0.7} strokeWidth={1.2} />)}
  </g>;

// ── q1 · BOOM: the field of 25 legends blooms; links draw into "25" (counts on "twenty-five"); "legends" pill on "famous"; three 13F receipts fan in on "investors".
export const Bloom25: React.FC<{ t: number; T: number; bCnt: number; bFam: number; bInv: number }> = ({ t, T, bCnt, bFam, bInv }) => {
  const v = Math.round(count(t, bCnt, 0.55, SRC.managers)); const landed = t >= bCnt + 0.55; const cx = 1440, cy = 420;
  return <Svg>
    <Rings x={600} y={480} t={t} at={0} c={C.peach} R={520} n={4} /><Rays x={600} y={480} t={t} at={0} c={C.peach} n={25} r0={60} r1={260} />
    <Legends25 t={T} x={600} y={480} R={290} e={rp(t, 0, 1.1, EIO)} lines={{ to: [cx - 170, cy], e: rp(t, bCnt, 0.9, EZ), c: W(0.3) }} />
    <TickRing x={cx} y={cy} r={170} t={T} n={25} major={5} c={W(0.5)} e={rp(t, bCnt, 0.6)} spin={6} />
    <g opacity={rp(t, bCnt - 0.1, 0.25)} transform={`translate(${cx},${cy + 75}) scale(${landed ? 0.88 + 0.12 * slam(t, bCnt + 0.55) : 1})`}><Big x={0} y={0} s={`${v}`} size={210} c={landed ? C.peach : "#fff"} /></g>
    {landed && <Rings x={cx} y={cy} t={t} at={bCnt + 0.55} c={C.peach} R={300} n={3} />}
    <g style={pop(t, bFam)}><Pill x={cx} y={640} s="legends" size={36} /></g>
    {[-1, 0, 1].map((k) => { const e = rp(t, bInv + 0.12 * (k + 1), 0.5, EZ); return e > 0 && <g key={k} transform={`rotate(${k * 9 * e} ${cx} 880)`}><Receipt t={T} x={cx + k * 120 * e} y={800 + (1 - e) * 60} s={0.34} e={e} o={0.85} /></g>; })}
  </Svg>;
};

// ── q2 · DATA: 40 quarter arcs sweep around the field ("every filing"), receipts fan out of every node; "10 years" in the centre on "ten".
export const Filings40: React.FC<{ t: number; T: number; bFiling: number; bTen: number; bYears: number }> = ({ t, T, bFiling, bTen, bYears }) => {
  const k = SRC.quarters * rp(t, 0, bYears + 0.4, EIO); const fan = rp(t, bFiling - 0.2, 0.4);
  return <Svg>
    <Legends25 t={T} x={960} y={470} R={250} o={0.9} />
    <MonthRing x={960} y={470} r={380} k={k} n={SRC.quarters} c={C.peach} sw={2.2} />
    {fan > 0 && SRC.names.map((_, i) => { const p = legendPos(i, 960, 470, 250, T); return [0, 1].map((j) => { const ph = (t * 0.7 + i * 0.37 + j * 0.5) % 1; const rr = 250 + 30 + ph * 90;
      return <MiniReceipt key={`${i}-${j}`} x={960 + Math.cos(p.a) * rr} y={470 + Math.sin(p.a) * rr} s={0.9} rot={(p.a * 180) / Math.PI + 90} o={fan * (1 - ph) * 0.9} />; }); })}
    <g opacity={rp(t, bTen, 0.3)} transform={`translate(960,515) scale(${t >= bTen ? 0.9 + 0.1 * slam(t, bTen) : 1})`}><Big x={0} y={0} s={`${SRC.years}`} size={140} c="#fff" /></g>
    <g style={pop(t, bYears)}><Lb x={960} y={572} s="years" size={34} c={C.peach} /></g>
    <g opacity={rp(t, 0.3, 0.4) * 0.55}><Big x={1600} y={470} s={`${SRC.quarters}`} size={72} c={C.peach} a="middle" /><Lb x={1600} y={515} s="quarters" size={28} c={W(0.7)} /></g>
    <g opacity={fan}><Pill x={960} y={935} s="every filing" size={32} /></g>
    {t >= bTen && <Rings x={960} y={470} t={t} at={bTen} c={C.peach} R={240} n={2} />}
  </Svg>;
};

// ── q3 · PILL UP: all 25 links converge into one mint dot → bars "All 25 14.7%" vs "S&P 500 13.7%" (dimmed); ↑ pulse on "beat".
export const AllBeat: React.FC<{ t: number; T: number; bAll: number; bBeat: number }> = ({ t, T, bAll, bBeat }) => {
  const conv = rp(t, 0, 0.9, EZ); const dot = rp(t, bAll - 0.2, 0.4);
  return <Svg>
    <Legends25 t={T} x={430} y={480} R={230} o={0.85} lines={{ to: [800, 480], e: conv, c: POS }} />
    <circle cx={800} cy={480} r={14 * dot + 3 * Math.sin(t * 4) * dot} fill={POS} opacity={dot} />
    <Rings x={800} y={480} t={t} at={bAll - 0.2} c={POS} R={200} n={3} />
    <g opacity={dot}>{dr(`M800,480 C860,480 870,420 925,420`, rp(t, bAll, 0.4), POS, 2)}</g>
    <RateBars t={t} x={1060} y={420} gap={150} scale={38} rows={[{ l: "All 25", v: SRC.all25, c: POS }, { l: "S&P 500", v: SRC.spx, c: W(0.85) }]} land={[bAll, bAll + 0.3]} hl={t > bBeat - 0.1 ? 0 : -1} size={60} />
    {t >= bBeat && <Rings x={1060 + SRC.all25 * 38} y={420} t={t} at={bBeat} c={POS} R={160} n={2} />}
    <g style={pop(t, bBeat)}><Lb x={1340} y={700} s={`+${SRC.plusPts.toFixed(1)} pt / yr`} size={40} c={POS} w={500} /><Lb x={1340} y={750} s="beat the market" size={28} c={W(0.6)} /></g>
  </Svg>;
};

// ── q4 · PILL DOWN: the five best are pulled out of the field, feed a coral copy line that ends "8.4%" under the S&P 500 line "11.4%".
export const Top5Lost: React.FC<{ t: number; T: number; bFive: number; bBest: number; bLost: number }> = ({ t, T, bFive, bBest, bLost }) => {
  const pull = rp(t, bFive - 0.15, 0.6, EZ); const cp = growth(800, 1600, 840, 250); const ce = rp(t, bLost - 0.55, 0.75, EIO); const tip = cp[Math.round((cp.length - 1) * ce)];
  return <>
    <Svg>
      <Legends25 t={T} x={360} y={470} R={220} o={0.45} col={(i) => (TOP5.includes(i) ? "rgba(0,0,0,0)" : undefined)} />
      {TOP5.map((i, k) => { const p = legendPos(i, 360, 470, 220, T); const tx = 690, ty = 560 + k * 62; const x = lerp(p.x, tx, pull), y = lerp(p.y, ty, pull);
        return <g key={i}>{pull > 0.05 && dr(`M${p.x},${p.y} L${x},${y}`, 1, W(0.25), 1, { strokeDasharray: "3 6" })}
          <circle cx={x} cy={y} r={20} fill="rgba(4,9,13,0.8)" stroke={t > bLost ? NEG : GOLD} strokeWidth={2.4} /><circle cx={x} cy={y} r={4} fill={t > bLost ? NEG : GOLD} />
          {dr(`M${tx + 22},${ty} L800,840`, rp(t, bLost - 0.6, 0.4), NEG, 1.2, { strokeOpacity: 0.6 })}</g>; })}
      <g style={pop(t, bBest)}><Pill x={690} y={490} s="5 best" size={32} /></g>
      <IndexLine t={T} e={rp(t, 0.1, 1.1, EIO)} x0={800} x1={1600} y={840} rise={380} end={pct(SRC.top5Spx)} />
      <Glow d={path(cp)} c={NEG} sw={2.6} e={ce} />
      {ce > 0 && <circle cx={tip[0]} cy={tip[1]} r={7} fill={NEG} />}
      <g style={pop(t, bLost)}>{dr(`M${cp[cp.length - 1][0] - 10},${cp[cp.length - 1][1] - 14} Q1460,420 1250,350`, rp(t, bLost, 0.4), NEG, 1.4, { strokeDasharray: "4 7" })}</g>
      <g opacity={rp(t, bLost, 0.25)} transform={`translate(1060,330) scale(${t >= bLost ? 0.88 + 0.12 * slam(t, bLost) : 1})`}><Big x={0} y={0} s={pct(SRC.top5Copy)} size={150} c={NEG} /></g>
      <g style={pop(t, bLost)}><Lb x={1060} y={390} s="5 best, copied" size={30} c={W(0.75)} /></g>
      {t >= bLost && <Rings x={tip[0]} y={tip[1]} t={t} at={bLost} c={NEG} R={200} n={2} />}
    </Svg>
  </>;
};

// ── q5 · VERDICT: Buffett on his node; copy his 13F "11.2%" < own Berkshire stock "12.7%"; "<" slams on "less".
export const CopyVsOwn: React.FC<{ t: number; T: number; bWarren: number; bMade: number; bLess: number; bOwn: number }> = ({ t, T, bWarren, bMade, bLess, bOwn }) => {
  const b = legendPos(IDX("Buffett"), 330, 560, 200, T); const e1 = rp(t, bWarren + 0.2, 0.6, EZ), e2 = rp(t, bOwn - 0.2, 0.6, EZ);
  return <>
    <Svg>
      <Legends25 t={T} x={330} y={560} R={200} o={0.5} hl={IDX("Buffett")} dim={0.6} col={(i) => (i === IDX("Buffett") ? C.peach : undefined)} />
      {dr(`M${b.x + 70},${b.y - 20} Q700,180 900,270`, e1, W(0.5), 1.4, { strokeDasharray: "3 7" })}
      {dr(`M${b.x + 70},${b.y - 40} Q1000,60 1500,240`, e2, W(0.5), 1.4, { strokeDasharray: "3 7" })}
      <Receipt t={T} x={980} y={290} s={0.42} e={rp(t, 0.15, 0.7)} />
      <g opacity={rp(t, bMade, 0.3)} transform={`translate(980,640) scale(${t >= bMade ? 0.9 + 0.1 * slam(t, bMade) : 1})`}><Big x={0} y={0} s={pct(SRC.brkCopy)} size={130} c={NEG} /></g>
      <g style={pop(t, 0.3)}><Lb x={980} y={710} s="copy 13F" size={34} c={W(0.85)} /></g>
      <g opacity={rp(t, bLess, 0.25)} transform={`translate(1290,620) scale(${t >= bLess ? 0.85 + 0.15 * slam(t, bLess) : 1})`}><Big x={0} y={0} s="<" size={150} c="#fff" /></g>
      {t >= bLess && <Rings x={1290} y={580} t={t} at={bLess} c="#fff" R={200} n={2} />}
      <g opacity={rp(t, bOwn, 0.3)} transform={`translate(1600,640) scale(${t >= bOwn ? 0.9 + 0.1 * slam(t, bOwn) : 1})`}><Big x={0} y={0} s={pct(SRC.brkStock)} size={130} c={POS} /></g>
      <g style={pop(t, bOwn)}><Lb x={1600} y={710} s="own the stock" size={34} c={W(0.85)} /></g>
    </Svg>
    <LogoOr slug="berkshire-hathaway" name="Berkshire Hathaway" t={t} at={bOwn - 0.2} x={1600} y={300} h={46} />
    <PersonBadge slug="warren-buffett" name="Warren Buffett" t={t} at={bWarren} x={b.x} y={b.y} r={80} />
  </>;
};

// ── q6 · REVEAL: one node (Burry, unnamed) glows mint inside the field; "1 of 25"; a mint stair climbs out of it on "kept winning".
export const OneWins: React.FC<{ t: number; T: number; bOne: number; bKept: number }> = ({ t, T, bOne, bKept }) => {
  const bi = IDX("Burry"); const p = legendPos(bi, 820, 500, 300, T); const lit = rp(t, bOne - 0.1, 0.4);
  const st = Array.from({ length: 7 }, (_, k) => [p.x + 60 + k * 70, p.y - 10 - k * 22] as const); const stair = st.map((q, k) => `${k ? "L" : "M"}${q[0]},${q[1]} L${q[0] + 70},${q[1]}`).join(" ");
  return <Svg>
    <Legends25 t={T} x={820} y={500} R={300} hl={lit > 0 ? bi : -1} dim={lerp(1, 0.35, lit)} col={(i) => (i === bi && lit > 0 ? POS : undefined)} />
    <Rings x={p.x} y={p.y} t={t} at={bOne - 0.1} c={POS} R={260} n={3} />
    <Glow d={stair} c={POS} sw={2.4} e={rp(t, bKept, 0.8, EIO)} />
    <g opacity={rp(t, bOne, 0.3)} transform={`translate(1560,640) scale(${t >= bOne ? 0.9 + 0.1 * slam(t, bOne) : 1})`}><Big x={0} y={0} s="1" size={210} c={POS} /></g>
    <g style={pop(t, bOne + 0.2)}><Lb x={1560} y={710} s="of 25" size={44} c={W(0.8)} /></g>
    <g style={pop(t, bKept)}><Pill x={1560} y={800} s="kept winning" size={34} /></g>
  </Svg>;
};

// ── q7 · CRASH: the mint node collapses into a dashed empty ring (coral); its receipt link breaks and the receipt fades; "?" on "anyone".
export const Stopped: React.FC<{ t: number; T: number; bTell: number; bAny: number; bOwns: number }> = ({ t, T, bTell, bAny, bOwns }) => {
  const bi = IDX("Burry"); const sx = shake(t, 0, 16); const p = legendPos(bi, 820, 500, 300, T); const fade = rp(t, bTell, bOwns - bTell + 0.3, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}><Legends25 t={T} x={820} y={500} R={300} hl={bi} dim={0.35} gone={[bi]} col={(i) => (i === bi ? NEG : undefined)} /></g>
    <Rings x={p.x} y={p.y} t={t} at={0} c={NEG} R={240} n={3} />
    {dr(`M${p.x + 50},${p.y} L1440,360`, 1, W(lerp(0.6, 0.15, fade)), 1.6, { strokeDasharray: `${lerp(30, 4, fade)} ${lerp(4, 22, fade)}` })}
    <Receipt t={T} x={1560} y={420} s={0.62} o={lerp(1, 0.15, fade)} c={lerp(0, 1, fade) > 0.5 ? NEG : "#fff"} />
    {t > bAny - 0.2 && <QMark t={t} at={bAny - 0.2} x={p.x} y={p.y - 6} size={80} fs={false} color={NEG} />}
    <g style={pop(t, 0.25)}><Pill x={1560} y={720} s="stopped filing" size={34} /></g>
  </Svg>;
};

// ── o1 · the four promises; a coral coin flips above promise #1 on "luck".
export const P1Coin: React.FC<{ t: number; bLuck: number }> = ({ t, bLuck }) => <Svg>
  <line x1={330} x2={330 + 1260 * rp(t, 0, 0.9, EIO)} y1={470} y2={470} stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 8" />
  <Coin t={t} x={330} y={150} r={58} e={rp(t, bLuck - 0.2, 0.4)} />
</Svg>;

// ── o2 · the fee flips winning into losing: above promise #2 "14.7%" mint (on "winning") flips to "12.7%" coral (on "losing").
export const FeeFlip: React.FC<{ t: number; bWin: number; bLose: number }> = ({ t, bWin, bLose }) => {
  const fl = rp(t, bLose - 0.25, 0.5, EIO); const sx = Math.max(0.05, Math.abs(Math.cos(fl * Math.PI))); const after = fl > 0.5;
  return <Svg>
    <g opacity={rp(t, bWin - 0.1, 0.3)} transform={`translate(750,215) scale(${sx},1)`}><Big x={0} y={0} s={after ? pct(SRC.after2pct) : pct(SRC.all25)} size={88} c={after ? NEG : POS} /></g>
    <g opacity={rp(t, bWin, 0.3) * 0.7}><Lb x={1020} y={190} s={`S&P ${pct(SRC.spx)}`} size={30} c={W(0.75)} a="start" /></g>
    {t >= bLose && <Rings x={750} y={470} t={t} at={bLose} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── loop · RISER: the field under a big "?" ; links converge into the "?" on "copy".
export const WhoCopy: React.FC<{ t: number; T: number; bWho: number; bCopy: number }> = ({ t, T, bWho, bCopy }) => <Svg>
  <Legends25 t={T} x={960} y={470} R={340} o={0.8} lines={{ to: [960, 470], e: rp(t, bCopy - 0.3, 0.7, EZ) * 0.55, c: C.peach }} />
  {t > bWho - 0.35 && <QMark t={t} at={bWho - 0.35} x={960} y={440} size={300} fs={false} />}
  <Rings x={960} y={470} t={t} at={bCopy} c={C.peach} R={480} n={3} />
</Svg>;
