// LEGENDS v1 · 03_setup — the experiment: 25 named legends (6 spoken get badges), 2 died (†), 983 filings, 218,823 XML lines (angry phone book),
// the rule on a quarter timeline (filed → buy next day → hold → switch; Berkshire Q2 2026 weights), no hindsight (lock on the future), the race vs the
// S&P 500 (no dividends, fair), the catch: 6 wk → 4.5 mo old; Buffett 96; a receipt, not a trade; the 5-copy ladder intro + "?".
import React from "react";
import { PersonBadge } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { MonthRing, Padlock } from "../../bots/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, GOLD, C, growth, Legends25, legendPos, Receipt, RateBars, IndexLine } from "../motifs";
import { Ladder, QMark } from "../story";
import { SRC } from "../data";
import { pop, IDX, NameRing, MiniReceipt } from "./01";
import { BRK_Q2 } from "./02";

const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// ── so · one dot opens into the field; a receipt in the middle; rings on "did".
export const SoDid: React.FC<{ t: number; T: number; bDid: number }> = ({ t, T, bDid }) => <Svg>
  <Legends25 t={T} x={760} y={480} R={250} e={rp(t, 0.2, 1.2, EIO)} />
  <Receipt t={T} x={760} y={480} s={0.4} e={rp(t, 0, 0.8)} />
  <Rings x={760} y={480} t={t} at={bDid} c={C.peach} R={420} n={3} />
  <TickRing x={1560} y={480} r={150} t={T} n={25} major={5} c={W(0.4)} e={rp(t, 0.4, 1)} spin={6} />
</Svg>;

// ── who/names/more · CAMERA ×6: the field with all 25 surnames; "25" counts; each spoken legend lights + a badge on a line; "6 + 19" on "nineteen".
export const NAMED = [["Buffett", "warren-buffett", "Warren Buffett"], ["Burry", "michael-burry", "Michael Burry"], ["Druckenmiller", "stanley-druckenmiller", "Stan Druckenmiller"], ["Soros", "george-soros", "George Soros"], ["Icahn", "carl-icahn", "Carl Icahn"], ["Wood", "cathie-wood", "Cathie Wood"]] as const;
export const Names: React.FC<{ t: number; T: number; b25: number; bNames: number[]; b19: number; bMore: number }> = ({ t, T, b25, bNames, b19, bMore }) => {
  const fx = 720, fy = 480, R = 240; const pos = [[1440, 210], [1710, 210], [1440, 480], [1710, 480], [1440, 750], [1710, 750]];
  const lit = (i: number) => { const k = NAMED.findIndex((n) => IDX(n[0]) === i); if (k >= 0) return rp(t, bNames[k] - 0.1, 0.3); return rp(t, b19 + (i / 25) * 0.6, 0.3) * (1 - rp(t, bMore + 0.4, 0.6)); };
  const v = Math.round(count(t, b25, 0.6, SRC.managers));
  return <>
    <Svg>
      <Legends25 t={T} x={fx} y={fy} R={R} spin={1} e={1} col={(i) => (lit(i) > 0.5 ? C.peach : undefined)} />
      <NameRing t={T} x={fx} y={fy} R={R} spin={1} lit={lit} e={rp(t, 0.2, 1)} />
      {NAMED.map((n, k) => { const p = legendPos(IDX(n[0]), fx, fy, R, T, 1); const e = rp(t, bNames[k] - 0.15, 0.5, EZ);
        return <g key={n[0]}>{dr(`M${p.x},${p.y} L${pos[k][0] - 80},${pos[k][1]}`, e, C.peach, 1.3, { strokeOpacity: 0.55 })}{t >= bNames[k] && <Rings x={p.x} y={p.y} t={t} at={bNames[k]} c={C.peach} R={120} n={2} />}</g>; })}
      <g opacity={1 - rp(t, b19 - 0.15, 0.25)} transform={`translate(${fx},${fy + 45}) scale(${t >= b25 + 0.6 ? 0.9 + 0.1 * slam(t, b25 + 0.6) : 1})`}><Big x={0} y={0} s={`${v}`} size={130} c="#fff" /></g>
      <g style={pop(t, b19 - 0.1)}><Big x={fx} y={fy + 30} s="6 + 19" size={72} c="#fff" /></g>
    </Svg>
    {NAMED.map((n, k) => <PersonBadge key={n[0]} slug={n[1]} name={n[2]} t={t} at={bNames[k] - 0.15} x={pos[k][0]} y={pos[k][1]} r={76} />)}
  </>;
};

// ── died/beat · Munger + Simons nodes go dashed, "† 2"; on "beat": Munger 6.0%/yr above Klarman 5.0% and Soros 4.8% (SRC).
export const Died: React.FC<{ t: number; T: number; bDied: number; bBeat: number }> = ({ t, T, bDied, bBeat }) => {
  const fx = 520, fy = 480, R = 230; const mi = IDX("Munger"), si = IDX("Simons"); const gone = t >= bDied - 0.1 ? [mi, si] : [];
  const badges: [number, string, string, number][] = [[mi, "charlie-munger", "Charlie Munger", 1180], [si, "jim-simons", "Jim Simons", 1500]];
  return <>
    <Svg>
      <Legends25 t={T} x={fx} y={fy} R={R} spin={1} gone={gone} dim={0.5} col={(i) => (i === mi || i === si ? (gone.length ? W(0.9) : C.peach) : W(0.45))} />
      <NameRing t={T} x={fx} y={fy} R={R} spin={1} o={0.8} lit={(i) => (i === mi || i === si ? 1 : 0)} col={(i) => (i === mi || i === si ? "#fff" : W(0.3))} />
      {badges.map(([i, , , bx], k) => { const p = legendPos(i, fx, fy, R, T, 1); return <g key={i}>{dr(`M${p.x},${p.y} Q${(p.x + bx) / 2},${120 + k * 40} ${bx - 90},250`, rp(t, 0.1 + k * 0.15, 0.6), W(0.4), 1.3, { strokeDasharray: "3 6" })}{t >= bDied && <Rings x={p.x} y={p.y} t={t} at={bDied} c="#fff" R={110} n={2} />}</g>; })}
      <g opacity={rp(t, bDied - 0.1, 0.3)} transform={`translate(${fx},${fy + 40}) scale(${t >= bDied ? 0.9 + 0.1 * slam(t, bDied) : 1})`}><Big x={0} y={0} s={`† ${SRC.died}`} size={120} c="#fff" /></g>
      <g style={pop(t, bBeat - 0.2)}>
        <RateBars t={t} x={1260} y={600} gap={100} scale={60} rows={[{ l: "Munger †", v: SRC.munger, c: C.peach }, { l: "Klarman", v: SRC.klarman, c: W(0.7) }, { l: "Soros", v: SRC.soros, c: W(0.7) }]} land={[bBeat - 0.2, bBeat + 0.05, bBeat + 0.2]} hl={0} size={50} />
        <Lb x={1500} y={930} s="% a year" size={28} c={W(0.6)} />
      </g>
    </Svg>
    {badges.map(([, slug, name, bx], k) => <PersonBadge key={slug} slug={slug} name={name} t={t} at={0.1 + k * 0.15} x={bx} y={250} r={90} />)}
  </>;
};

// 983 dots (golden-angle), one per filing — module scope.
const GA = Math.PI * (3 - Math.sqrt(5));
const PH983 = Array.from({ length: SRC.filings }, (_, i) => { const r = 250 * Math.sqrt((i + 0.5) / SRC.filings); const a = i * GA; return [Math.cos(a) * r, Math.sin(a) * r] as const; });
// ── files · COUNTER: 983 filing dots fill a golden-angle disc in step with "983" (lands on "eighty-three"); links from the field.
export const Files983: React.FC<{ t: number; T: number; bLand: number; bFil: number }> = ({ t, T, bLand, bFil }) => {
  const v = count(t, 0, bLand + 0.3, SRC.filings); const n = Math.round(v); const landed = t >= bLand + 0.3;
  return <Svg>
    <Legends25 t={T} x={330} y={480} R={180} o={0.5} lines={{ to: [740, 480], e: rp(t, 0, 0.8, EZ), c: W(0.3) }} />
    <g transform={`translate(1000,480) rotate(${t * 3})`}>{PH983.slice(0, n).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={3.2} fill={i > n - 25 ? "#fff" : C.peach} opacity={0.85} />)}</g>
    <TickRing x={1000} y={480} r={275} t={T} n={40} major={4} c={W(0.35)} spin={-3} />
    <g transform={`translate(1580,540) scale(${landed ? 0.9 + 0.1 * slam(t, bLand + 0.3) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={170} c={landed ? C.peach : "#fff"} /></g>
    <g style={pop(t, bFil)}><Pill x={1580} y={640} s="filings" size={36} /></g>
    {landed && <Rings x={1000} y={480} t={t} at={bLand + 0.3} c={C.peach} R={320} n={2} />}
  </Svg>;
};

// XML lattice rows (deterministic).
const XR = (() => { const R = rng(823); return Array.from({ length: 40 }, () => { const ind = Math.floor(R() * 4); return { ind, segs: Array.from({ length: 1 + Math.floor(R() * 4) }, () => 20 + R() * 90) }; }); })();
const Xml: React.FC<{ t: number; x: number; y: number; w: number; h: number; speed?: number; o?: number; c?: string }> = ({ t, x, y, w, h, speed = 60, o = 1, c = W(0.6) }) => {
  const rowH = 26; const off = (t * speed) % rowH; const n = Math.ceil(h / rowH) + 1;
  return <g opacity={o}>{Array.from({ length: n }, (_, k) => { const yy = y + h - (k * rowH + off); const row = XR[(k + Math.floor((t * speed) / rowH)) % XR.length]; const fade = c01(Math.min(yy - y, y + h - yy) / 80);
    let cx = x + row.ind * 26; return <g key={k} opacity={fade}><path d={`M${cx},${yy - 7} l-8,7 l8,7`} fill="none" stroke={C.peach} strokeWidth={1.4} />
      {row.segs.map((s, j) => { const x0 = cx + 14; cx += s + 14; return x0 + s < x + w ? <line key={j} x1={x0} x2={x0 + s} y1={yy} y2={yy} stroke={c} strokeWidth={2} strokeLinecap="round" /> : null; })}</g>; })}</g>;
};
// ── lines · TICK-ROLL: scrolling XML lattice; "218,823" counts and lands on "twenty-three" (holds); "lines" pill; "XML" on "XML".
export const Lines218: React.FC<{ t: number; bLand: number; bLines: number; bXml: number }> = ({ t, bLand, bLines, bXml }) => {
  const v = count(t, 0, bLand + 0.35, SRC.lines); const landed = t >= bLand + 0.35;
  return <Svg>
    <rect x={150} y={130} width={760} height={760} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.3)} strokeWidth={1.4} />
    <Xml t={t} x={190} y={150} w={690} h={720} speed={lerp(40, 260, rp(t, 0, bLand, EIO))} />
    {dr("M910,500 C1000,500 1050,500 1130,500", rp(t, 0.2, 0.6), C.peach, 1.4, { strokeDasharray: "3 6" })}
    <g transform={`translate(1490,550) scale(${landed ? 0.9 + 0.1 * slam(t, bLand + 0.35) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={140} c={landed ? C.peach : "#fff"} /></g>
    <g style={pop(t, bLines)}><Pill x={1490} y={650} s="lines" size={36} /></g>
    <g style={pop(t, bXml)}><Big x={1490} y={340} s="</>" size={110} c={W(0.85)} /><Lb x={1490} y={390} s="government XML" size={30} c={W(0.7)} /></g>
    {landed && <Rings x={1490} y={500} t={t} at={bLand + 0.35} c={C.peach} R={300} n={2} />}
  </Svg>;
};

// ── xml · the "phone book that's angry with you": stacked page outline, coral zigzag anger marks shaking on "angry"; the count stays.
export const PhoneBook: React.FC<{ t: number; bPhone: number; bAngry: number }> = ({ t, bPhone, bAngry }) => {
  const sx = t > bAngry ? Math.sin(t * 40) * 5 : 0; const ang = rp(t, bAngry, 0.3);
  return <Svg>
    <Xml t={t} x={190} y={150} w={690} h={720} speed={60} o={0.25} />
    <g transform={`translate(${1100 + sx},500)`} opacity={rp(t, bPhone - 0.3, 0.4)}>
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-230 + k * 4},${-150 + k * 34} L${230 - k * 2},${-150 + k * 34}`} stroke={W(0.35)} strokeWidth={1.2} />)}
      <rect x={-240} y={-200} width={480} height={340} rx={16} fill="none" stroke="#fff" strokeWidth={2.4} />
      <rect x={-240} y={140} width={480} height={36} rx={8} fill="none" stroke="#fff" strokeWidth={2} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={240} y={-180 + k * 52} width={18} height={40} rx={4} fill="none" stroke={W(0.7)} strokeWidth={1.4} />)}
      {[[-280, -230, -0.6], [280, -240, 0.6], [0, -280, 0]].map(([x, y, r], k) => <g key={k} opacity={ang} transform={`translate(${x},${y}) rotate(${(r as number) * 50})`}><path d="M-30,0 l10,-16 l10,16 l10,-16 l10,16 l10,-16 l10,16" fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></g>)}
    </g>
    <g style={pop(t, bPhone)}><Pill x={1100} y={790} s="phone book" size={34} /></g>
    <g opacity={0.5}><Lb x={1700} y={140} s={fmtN(SRC.lines)} size={44} c={C.peach} a="end" /><Lb x={1700} y={180} s="lines" size={28} c={W(0.6)} a="end" /></g>
  </Svg>;
};

// ── rule/hold/nohind · one quarter timeline. Quarter end → filed (≤ 45 days) → buy next day → hold → next filing → switch; future locked.
const AX = 820, X_Q = 220, X_F = 520, X_B = 600, X_F2 = 1180, X_B2 = 1240, X_NOW = 1300;
const Timeline: React.FC<{ t: number; T: number; ax?: number; f1?: number; buy?: number; hold?: number; f2?: number; sw?: number; lock?: number; known?: number; o?: number }> =
  ({ t, T, ax = 1, f1 = 99, buy = 99, hold = 99, f2 = 99, sw = 99, lock = 99, known = 99, o = 1 }) => {
  const d1 = rp(t, f1, 0.5, EZ), b1 = rp(t, buy, 0.4), h = rp(t, hold, Math.max(0.4, f2 - hold + 0.3), EIO), d2 = rp(t, f2, 0.5, EZ), s2 = rp(t, sw, 0.5), lk = rp(t, lock, 0.5), kn = rp(t, known, 0.5);
  return <g opacity={o}>
    <line x1={140} x2={lerp(140, lk > 0 ? X_NOW : 1780, ax)} y1={AX} y2={AX} stroke={W(lerp(0.6, 0.95, kn))} strokeWidth={lerp(1.6, 2.6, kn)} />
    {lk > 0 && <line x1={X_NOW} x2={1780} y1={AX} y2={AX} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 10" opacity={lk} />}
    {[X_Q, 820, 1420].map((x) => <g key={x}><line x1={x} x2={x} y1={AX - 14} y2={AX + 14} stroke={W(0.7)} strokeWidth={1.6} /></g>)}
    <Lb x={X_Q} y={AX + 50} s="quarter end" size={28} c={W(0.65)} />
    <g opacity={d1}>{dr(`M${X_Q},${AX - 40} L${X_F},${AX - 40}`, d1, C.peach, 1.4)}<Lb x={(X_Q + X_F) / 2} y={AX - 54} s="≤ 45 days" size={28} c={C.peach} />
      <Receipt t={T} x={X_F} y={lerp(380, 640, d1)} s={0.5} /><circle cx={X_F} cy={AX} r={7} fill="#fff" /><Lb x={X_F - 10} y={AX + 50} s="filed" size={28} c="#fff" a="end" /></g>
    {b1 > 0 && <g opacity={b1}><circle cx={X_B} cy={AX} r={10} fill={POS} /><Rings x={X_B} y={AX} t={t} at={buy} c={POS} R={90} n={2} /><Lb x={X_B + 10} y={AX + 50} s="buy, next day" size={28} c={POS} a="start" /></g>}
    {h > 0 && <rect x={X_B} y={AX - 12} width={(X_F2 - X_B) * h} height={24} rx={12} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={1.6} />}
    {h > 0.3 && <Lb x={(X_B + X_F2) / 2} y={AX + 90} s="hold" size={34} c={POS} />}
    {d2 > 0 && <g opacity={d2}><Receipt t={T} x={X_F2} y={lerp(380, 640, d2)} s={0.5} /><circle cx={X_F2} cy={AX} r={7} fill="#fff" /></g>}
    {s2 > 0 && <g opacity={s2}><path d={`M${X_F2 + 10},${AX - 30} A40,40 0 1 1 ${X_B2 + 30},${AX - 30}`} fill="none" stroke={GOLD} strokeWidth={2.6} /><path d={`M${X_B2 + 30},${AX - 30} l-4,-16 m4,16 l-16,-4`} stroke={GOLD} strokeWidth={2.6} fill="none" /><Lb x={X_B2 + 30} y={AX + 50} s="switch" size={30} c={GOLD} a="start" />
      <rect x={X_B2} y={AX - 12} width={(X_NOW - X_B2) * s2} height={24} rx={12} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={1.4} /></g>}
  </g>;
};
const Weights: React.FC<{ t: number; at: number; hl: number; o?: number; x?: number; y?: number }> = ({ t, at, hl, o = 1, x = 1250, y = 190 }) => <g opacity={o}>
  <g style={pop(t, at - 0.2)}><Lb x={x - 30} y={y - 60} s="Berkshire · Q2 2026" size={30} c={C.peach} a="end" /></g>
  {BRK_Q2.map(([n, v], i) => { const e = rp(t, at + i * 0.08, 0.6, EZ); const yy = y + i * 64; const L = v * 6 * e;
    return <g key={n} opacity={c01(e * 3)}><Lb x={x - 24} y={yy + 10} s={n} size={30} c={W(0.85)} a="end" />
      <rect x={x} y={yy - 16} width={L} height={32} rx={4} fill={GOLD} fillOpacity={0.12 + 0.12 * hl} stroke={GOLD} strokeWidth={1.6 + hl} />
      <Lb x={x + L + 16} y={yy + 15} s={`$${v.toFixed(1)}B`} size={44} c="#fff" a="start" /></g>; })}
</g>;
export const RuleBuy: React.FC<{ t: number; T: number; bDay: number; bFiling: number; bPublic: number; bBuy: number; bRep: number; bW: number }> = ({ t, T, bDay, bFiling, bPublic, bBuy, bRep, bW }) => <Svg>
  <Timeline t={t} T={T} ax={rp(t, 0, 0.8, EIO)} f1={bFiling - 0.3} buy={bBuy} />
  <g opacity={rp(t, bDay, 0.3) * (1 - rp(t, bRep, 0.3))}><Pill x={960} y={200} s="the day after" size={36} /></g>
  {t >= bPublic && <Rings x={X_F} y={640} t={t} at={bPublic} c="#fff" R={180} n={2} />}
  {BRK_Q2.map((_, i) => dr(`M${X_F + 70},${600 + i * 8} C${800},${600} ${900},${190 + i * 64} ${1030},${190 + i * 64}`, rp(t, bRep - 0.3 + i * 0.05, 0.6), W(0.25), 1.1, { key: i }))}
  <Weights t={t} at={bRep} hl={rp(t, bW, 0.3)} />
  <g style={pop(t, bW)}><Pill x={1450} y={680} s="same weights" size={34} /></g>
</Svg>;
export const HoldSwitch: React.FC<{ t: number; T: number; bHold: number; bNext: number; bSw: number }> = ({ t, T, bHold, bNext, bSw }) => <Svg>
  <Timeline t={t} T={T} f1={-9} buy={-9} hold={bHold - 0.1} f2={bNext} sw={bSw} />
  <Weights t={t} at={-9} hl={0} o={lerp(1, 0.3, rp(t, 0, 0.5))} />
  <g style={pop(t, bHold)}><Pill x={960} y={200} s="hold until next filing" size={34} /></g>
</Svg>;
export const NoHind: React.FC<{ t: number; T: number; bHind: number; bKnown: number; bDay: number }> = ({ t, T, bHind, bKnown, bDay }) => <Svg>
  <Timeline t={t} T={T} f1={-9} buy={-9} hold={-9} f2={-9} sw={-9} lock={0.1} known={bKnown} />
  <Weights t={t} at={-9} hl={0} o={0.3} />
  <g style={pop(t, 0.1)}><rect x={X_NOW} y={500} width={480} height={290} rx={16} fill="none" stroke={W(0.3)} strokeDasharray="4 10" /><Padlock x={1540} y={600} s={1.1} c={NEG} />
    <Lb x={1540} y={760} s="future" size={30} c={W(0.6)} /></g>
  <g style={pop(t, bHind)}><Big x={960} y={330} s="no hindsight" size={96} c="#fff" /></g>
  {t >= bHind && <Rings x={1540} y={640} t={t} at={bHind} c={NEG} R={220} n={2} />}
  <g style={pop(t, bDay - 0.2)}><line x1={X_NOW} x2={X_NOW} y1={460} y2={AX + 30} stroke="#fff" strokeWidth={2} /><Pill x={X_NOW} y={430} s="that day" size={30} /></g>
</Svg>;

// ── bench · the copy (dashed, unknown) races the S&P 500 line; field links into the copy start; "no dividends" pill; "=" on "fair".
export const Bench: React.FC<{ t: number; T: number; bRace: number; bSpx: number; bWithout: number; bFair: number }> = ({ t, T, bRace, bSpx, bWithout, bFair }) => {
  const e = rp(t, bRace, Math.max(1.2, bFair - bRace), EIO); const cp = growth(320, 1480, 820, 400, 80); const k = Math.max(1, Math.round(80 * e)); const tip = cp[k];
  return <Svg>
    <Legends25 t={T} x={330} y={300} R={150} o={0.45} node={14} lines={{ to: [320, 820], e: rp(t, 0, 0.8, EZ), c: W(0.25) }} />
    <IndexLine t={T} e={rp(t, bSpx - 0.4, Math.max(1.2, bFair - bSpx + 0.4), EIO)} x0={320} x1={1480} y={820} rise={430} />
    <Glow d={path(cp)} c={C.peach} sw={2.4} e={e} o={0.9} />
    <path d={path(cp)} fill="none" stroke="#04090D" strokeWidth={3} strokeDasharray="6 10" pathLength={1} opacity={0} />
    {e > 0 && <circle cx={tip[0]} cy={tip[1]} r={7} fill={C.peach} />}
    <g style={pop(t, bRace)}><Lb x={tip[0] + 20} y={tip[1] + 44} s="copy" size={32} c={C.peach} a="start" /></g>
    <g style={pop(t, bWithout)}><Pill x={960} y={180} s="both: no dividends" size={36} /></g>
    <g opacity={rp(t, bFair, 0.25)} transform={`translate(1700,470) scale(${t >= bFair ? 0.9 + 0.1 * slam(t, bFair) : 1})`}><Big x={0} y={0} s="=" size={150} c={POS} /><Lb x={0} y={60} s="fair" size={36} c={POS} /></g>
    {t >= bFair && <Rings x={1700} y={430} t={t} at={bFair} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── age · ONE CATCH: the receipt ages on a 26-week dial: trade at 0, "6 wk" lands on "weeks", arc sweeps to "4.5 mo" on "months".
const wA = (w: number) => -Math.PI / 2 + (w / 26) * Math.PI * 2;
export const Age: React.FC<{ t: number; T: number; bCatch: number; bRead: number; bTrade: number; bWeeks: number; bFour: number; bMonths: number }> = ({ t, T, bCatch, bRead, bTrade, bWeeks, bFour, bMonths }) => {
  const cx = 1240, cy = 480, r = 260; const s1 = rp(t, bTrade, bWeeks - bTrade + 0.2, EIO); const s2 = rp(t, bFour - 0.1, bMonths - bFour + 0.3, EIO);
  const arc = (w0: number, w1: number) => { const a0 = wA(w0), a1 = wA(w1); return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${w1 - w0 > 13 ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
  const stale = rp(t, bMonths, 0.5);
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={bCatch} c={NEG} R={380} n={2} />
    <g style={pop(t, 0)}><TickRing x={cx} y={cy} r={r} t={0} n={26} major={13} c={W(0.5)} spin={0} /></g>
    {s1 > 0 && <Glow d={arc(0, Math.max(0.01, 6 * s1))} c={C.peach} sw={3} />}
    {s2 > 0 && <Glow d={arc(6, 6 + 13.5 * s2)} c={NEG} sw={3} />}
    <g style={pop(t, bTrade - 0.1)}><circle cx={cx} cy={cy - r} r={10} fill={POS} /><Lb x={cx} y={cy - r - 30} s="trade" size={30} c={POS} /></g>
    <g style={pop(t, bWeeks)}><Big x={cx} y={cy - 10} s="6 wk" size={100} c={C.peach} /></g>
    <g opacity={rp(t, bMonths - 0.1, 0.3)} transform={`translate(${cx},${cy + 110}) scale(${t >= bMonths ? 0.9 + 0.1 * slam(t, bMonths) : 1})`}><Big x={0} y={0} s="4.5 mo" size={100} c={NEG} /></g>
    <g opacity={rp(t, bFour, 0.3) * 0.7}><Lb x={cx} y={cy + 20} s="to" size={30} c={W(0.7)} /></g>
    <Receipt t={T} x={420} y={480} s={0.85} c={stale > 0.5 ? NEG : "#fff"} e={rp(t, 0, 0.6)} />
    {dr(`M${560},${420} C${760},${300} ${880},${300} ${cx - r - 20},${cy - 40}`, rp(t, bRead, 0.5), W(0.4), 1.4, { strokeDasharray: "3 6" })}
    <g style={pop(t, bRead)}><Pill x={420} y={720} s="you read it" size={30} /></g>
    <g style={pop(t, bMonths + 0.2)}><Lb x={420} y={800} s="old" size={40} c={NEG} /></g>
  </Svg>;
};

// ── buf/sched · Buffett badge; a 96-tick life ring counts to "96" (on "ninety-six"); a magnifier on the last tick shows a 4.5-month wedge of one year.
export const Buf96: React.FC<{ t: number; b96: number; bSched: number; bFour: number; bMonths: number; bMean: number }> = ({ t, b96, bSched, bFour, bMonths, bMean }) => {
  const cx = 1180, cy = 500, r = 250; const v = count(t, 0, b96 + 0.3, SRC.buffettAge); const n = Math.round(v); const landed = t >= b96 + 0.3;
  const la = -Math.PI / 2 + (95.5 / 96) * Math.PI * 2; const lx = cx + Math.cos(la) * r, ly = cy + Math.sin(la) * r; const mx = 1600, my = 230;
  const mg = rp(t, bSched - 0.2, 0.6, EZ); const wedge = rp(t, bFour, bMonths - bFour + 0.3, EIO);
  return <>
    <Svg>
      {Array.from({ length: 96 }, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 96) * Math.PI * 2; const on = i < n; const L = i % 10 === 9 ? 22 : 12;
        return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + L)} y2={cy + Math.sin(a) * (r + L)} stroke={on ? C.peach : W(0.2)} strokeWidth={on ? 2.2 : 1.2} />; })}
      <circle cx={cx} cy={cy} r={r - 14} fill="none" stroke={W(0.2)} strokeWidth={1.2} strokeDasharray="2 8" />
      <g opacity={1 - 0.5 * mg} transform={`translate(${cx},${cy + 50}) scale(${landed ? 0.9 + 0.1 * slam(t, b96 + 0.3) : 1})`}><Big x={0} y={0} s={`${n}`} size={170} c={landed ? C.peach : "#fff"} /></g>
      <g opacity={rp(t, b96, 0.3) * (1 - 0.5 * mg)}><Lb x={cx} y={cy + 110} s="years" size={36} c={W(0.8)} /></g>
      {mg > 0 && <g opacity={mg}>
        {dr(`M${lx},${ly} L${mx - 110},${my + 40}`, mg, W(0.5), 1.4)}
        <circle cx={lx} cy={ly} r={18} fill="none" stroke="#fff" strokeWidth={2} />
        <circle cx={mx} cy={my} r={120} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
        <MonthRing x={mx} y={my} r={84} k={4.5 * wedge} c={NEG} sw={3.4} />
        <Lb x={mx} y={my + 12} s="1 year" size={28} c={W(0.7)} />
      </g>}
      <g opacity={rp(t, bMonths, 0.3)} transform={`translate(${mx},${my + 230}) scale(${t >= bMean ? 1 + 0.06 * Math.sin((t - bMean) * 6) : 1})`}><Big x={0} y={0} s="4.5 mo" size={80} c={NEG} /></g>
    </Svg>
    <PersonBadge slug="warren-buffett" name="Warren Buffett" t={t} at={0} x={420} y={460} r={150} />
  </>;
};

// ── receipt · a trade (price zigzag + buy dot) struck "not"; the 13F receipt gets its stamp "receipt" on "receipt".
const ZZ = (() => { const R = rng(13); return Array.from({ length: 30 }, (_, i) => [260 + i * 18, 520 - i * 4 + (R() - 0.5) * 70] as const); })();
export const NotTrade: React.FC<{ t: number; T: number; bTrade: number; bRec: number }> = ({ t, T, bTrade, bRec }) => <Svg>
  <Legends25 t={T} x={960} y={480} R={420} o={0.22} />
  <g opacity={lerp(1, 0.45, rp(t, bTrade + 0.3, 0.4))}>
    <Glow d={path(ZZ)} c={POS} sw={2.4} e={rp(t, 0, 0.7)} /><circle cx={ZZ[18][0]} cy={ZZ[18][1]} r={10} fill={POS} />
    <Lb x={530} y={700} s="a trade" size={40} c="#fff" />
    <Strike x0={230} y0={640} x1={830} y1={330} e={rp(t, bTrade, 0.35, EIO)} />
  </g>
  {dr("M860,480 C960,420 1050,420 1150,470", rp(t, bTrade + 0.4, 0.6), W(0.4), 1.4, { strokeDasharray: "3 6" })}
  <Receipt t={T} x={1380} y={470} s={1.05} e={rp(t, 0.3, 0.8)} stamp="receipt" stampE={rp(t, bRec - 0.1, 0.35, EZ)} />
  {t >= bRec && <Rings x={1380} y={470} t={t} at={bRec} c={POS} R={300} n={3} />}
  <g style={pop(t, bTrade + 0.5)}><Lb x={1380} y={760} s="a receipt" size={40} c="#fff" /></g>
</Svg>;

// ── lad/l1–l5/lq/catch · the 5-copy ladder intro (field faint behind); "5 ways" before l1; on "only one" ring 5 pulses; "?" on "catch".
export const LadderIntro: React.FC<{ t: number; T: number; beats: number[]; bOne: number; bLot: number; bCatch: number }> = ({ t, T, beats, bOne, bLot, bCatch }) => <>
  <Svg>
    <Legends25 t={T} x={560} y={500} R={430} o={0.22} node={14} />
    <g opacity={rp(t, 0.1, 0.4) * (1 - rp(t, beats[0] - 0.2, 0.3))}><Big x={1400} y={540} s="5 ways" size={140} c="#fff" /><Lb x={1400} y={610} s="to copy them" size={34} c={W(0.7)} /></g>
  </Svg>
  <Ladder t={t} beats={beats}>
    {t >= bOne && <Rings x={560} y={500} t={t} at={bOne} c={C.peach} R={420} n={3} />}
    <g style={pop(t, bOne)}><Pill x={1400} y={880} s="only 1 of 5" size={36} /></g>
    {t >= bLot && <Rings x={560} y={500} t={t} at={bLot} c={POS} R={360} n={2} />}
    {t > bCatch - 0.2 && <QMark t={t} at={bCatch - 0.2} x={1720} y={840} size={150} fs={false} />}
  </Ladder>
</>;
void EZ; void MiniReceipt; void shake; void c01;
