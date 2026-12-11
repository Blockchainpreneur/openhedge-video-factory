// POLY v1 · 02_setup — the context compilation (one connected evidence board), the rules, the public chain, the data funnel, the Theo4 check.
// Board: each artifact lands as a HERO card (outlet pill + date + ONE big number + thin-line geometry), then flies into a dock column (dimmed),
// chained by Links; on "who" all five cards orbit a "?" ("winners?" / "follow them?"). Only numbers from context.md (as listed in the BRIEF), SRC or narration.
// Exports SecondClock ("to the second") for the act-11 callback.
import React from "react";
import { C, display } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, SRC, fmtN, Pulse, Link, GA, arc, Strike } from "../motifs";
import { QMark } from "../story";
import { XStrike } from "../../exits1/figs/10";

// ═════════ the evidence board ═════════
const HX = 1200, HY = 470, HW2 = 590, HH2 = 310; // hero card centre / half sizes (x 610..1790, y 160..780)
const DX = 290, DW2 = 220, DH2 = 62; const DY = [150, 300, 450, 600, 750]; // dock column
const OC = { x: 960, y: 470, rx: 600, ry: 320 }; // final orbit around the "?"
type Dock = { pill: string; date: string; num: string; cap: string; c: string };
const DOCK: Dock[] = [
  { pill: "ICE · NYSE", date: "Oct 7, 2025", num: "≤ $2B", cap: "→ Polymarket", c: "#fff" },
  { pill: "Akey et al.", date: "2026", num: "68.8%", cap: "lost money", c: NEG },
  { pill: "LBS · Yale", date: "2026", num: "≈ 3%", cap: "skilled", c: POS },
  { pill: "The Block", date: "Feb 28, 2026", num: "≈ $1M", cap: "fresh wallets", c: "#fff" },
  { pill: "Harvard Law", date: "Mar 25, 2026", num: "$143M", cap: "anomalous", c: NEG },
];
const pw = (s: string, z: number) => s.length * z * 0.56 + z * 1.5; // Tag width
const PillL: React.FC<{ x: number; y: number; s: string; size: number; bg?: string; o?: number }> = ({ x, y, s, size, bg, o }) => <Pill x={x + pw(s, size) / 2} y={y} s={s} size={size} bg={bg} o={o} />;

const Frame: React.FC<{ w2: number; h2: number; c?: string; e?: number }> = ({ w2, h2, c = W(0.5), e = 1 }) => <g>
  <rect x={-w2} y={-h2} width={w2 * 2} height={h2 * 2} rx={18} fill="rgba(4,9,13,0.72)" stroke={c} strokeWidth={1.5} pathLength={1} strokeDasharray={`${e} 1`} />
  {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], k) => <path key={k} d={`M${sx * w2 - sx * 0},${sy * h2 - sy * 34} V${sy * h2} H${sx * w2 - sx * 34}`} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.8 * e} transform={`translate(${-sx * 8},${-sy * 8})`} />)}
</g>;

const DockCard: React.FC<{ d: Dock; o: number }> = ({ d, o }) => <g opacity={o}>
  <Frame w2={DW2} h2={DH2} c={W(0.55)} />
  <PillL x={-DW2 + 18} y={-DH2 + 34} s={d.pill} size={28} />
  <Lb x={DW2 - 18} y={-DH2 + 44} s={d.date} size={28} c={W(0.85)} a="end" />
  <Big x={-DW2 + 18} y={DH2 - 14} s={d.num} size={54} c={d.c} a="start" />
  <Lb x={DW2 - 18} y={DH2 - 20} s={d.cap} size={28} c={W(0.85)} a="end" />
</g>;

// hero contents (local coords: origin = card centre). lt = t − card start; w = word times relative to the card start.
const Hero0: React.FC<{ lt: number; t: number; w: number[] }> = ({ lt, t, w }) => { const [the, exch, up, two, bil, poly] = w;
  const v = count(lt, two, Math.max(0.3, bil + 0.35 - two), 20) / 10; const pp = rp(lt, poly, 0.4);
  return <g>
    <g opacity={rp(lt, the, 0.3)}><PillL x={-HW2 + 36} y={-HH2 + 62} s={lt >= exch ? "ICE · owner of the NYSE" : "ICE"} size={34} /></g>
    <g opacity={rp(lt, 0.1, 0.3)}><Lb x={HW2 - 36} y={-HH2 + 74} s="Oct 7, 2025" size={36} c="#fff" a="end" /></g>
    <g opacity={rp(lt, up, 0.3)}><Lb x={-HW2 + 50} y={-10} s="up to" size={48} c={W(0.8)} a="start" /></g>
    {lt >= two - 0.05 && <Big x={-HW2 + 44} y={190} s={`$${v >= 2 ? "2" : v.toFixed(1)}B`} size={200} a="start" />}
    <Pulse x={-290} y={120} t={lt} at={bil + 0.35} c={W(0.8)} R={260} n={2} />
    <TickRing x={300} y={40} r={170} t={t} n={96} major={8} c={W(0.6)} o={0.7} spin={5} />
    <circle cx={300} cy={40} r={110} fill="none" stroke={pp > 0 ? POS : W(0.3)} strokeWidth={2} strokeDasharray={pp > 0 ? undefined : "3 7"} />
    <Link x1={-60} y1={110} x2={180} y2={60} t={lt} at={poly - 0.25} d={0.4} c={POS} bend={-0.2} />
    <g opacity={pp}><Pill x={300} y={40} s="Polymarket" size={36} /></g>
    <Pulse x={300} y={40} t={lt} at={poly} c={POS} R={240} n={2} />
  </g>; };
const Hero1: React.FC<{ lt: number; t: number; w: number[] }> = ({ lt, t, w }) => { const [yr, study, akey, three, s68, pct, lost] = w;
  const v = count(lt, s68, Math.max(0.3, pct + 0.3 - s68), 688) / 10; const sw = c01(v / SRC.lostPct) * 0.688 * (lt >= s68 ? 1 : 0); const lo = rp(lt, lost, 0.35);
  return <g>
    <g opacity={rp(lt, akey, 0.3)}><PillL x={-HW2 + 36} y={-HH2 + 62} s={lt >= three ? "Akey · Grégoire · Harvie · Martineau" : "Akey et al."} size={30} /></g>
    <g opacity={rp(lt, yr, 0.3)}><Lb x={HW2 - 36} y={-HH2 + 74} s="2026" size={36} c="#fff" a="end" /></g>
    <g opacity={rp(lt, study, 0.4)}>
      <line x1={-HW2 + 40} x2={-HW2 + 40} y1={-180} y2={-92} stroke={W(0.6)} strokeWidth={2} />
      <Lb x={-HW2 + 62} y={-146} s="Who Wins and Who Loses" size={40} c="#fff" a="start" />
      <Lb x={-HW2 + 62} y={-98} s="in Prediction Markets?" size={40} c="#fff" a="start" />
    </g>
    {lt >= s68 - 0.05 && <Big x={-HW2 + 44} y={150} s={`${v.toFixed(1)}%`} size={180} c={NEG} a="start" />}
    <g opacity={lo}><Lb x={-HW2 + 50} y={230} s="of users lost money" size={40} c={NEG} a="start" /></g>
    <circle cx={330} cy={60} r={160} fill="none" stroke={W(0.35)} strokeWidth={1.5} strokeDasharray="3 8" />
    <TickRing x={330} y={60} r={182} t={t} n={100} major={10} c={W(0.55)} o={0.6} spin={0} />
    {sw > 0.002 && <Glow d={arc(330, 60, 160, 0, sw)} c={NEG} sw={4} />}
    <Lb x={330} y={72} s="users" size={30} c={W(0.6)} />
    <Pulse x={330} y={60} t={lt} at={lost} c={NEG} R={220} n={2} />
  </g>; };
const LIT3 = [13, 57, 84];
const Hero2: React.FC<{ lt: number; t: number; w: number[] }> = ({ lt, t, w }) => { const [lon, yale, three, pct, sk] = w;
  const v = Math.round(count(lt, three, Math.max(0.3, pct + 0.3 - three), 3)); const lit = rp(lt, pct + 0.1, 0.4);
  return <g>
    <g opacity={rp(lt, lon, 0.3)}><PillL x={-HW2 + 36} y={-HH2 + 62} s={lt >= yale ? "London Business School · Yale" : "London Business School"} size={34} /></g>
    <g opacity={rp(lt, 0.3, 0.3)}><Lb x={HW2 - 36} y={-HH2 + 74} s="2026" size={36} c="#fff" a="end" /></g>
    {lt >= three - 0.05 && <Big x={-HW2 + 44} y={150} s={`≈ ${v}%`} size={200} c={POS} a="start" />}
    <g opacity={rp(lt, three - 0.2, 0.3)}><Lb x={-HW2 + 50} y={-40} s="of accounts" size={40} c={W(0.8)} a="start" /></g>
    <g opacity={rp(lt, sk, 0.35)}><Lb x={-HW2 + 50} y={230} s="genuinely skilled" size={40} c={POS} a="start" /></g>
    {Array.from({ length: 100 }, (_, i) => { const x = 330 + ((i % 10) - 4.5) * 30, y = 50 + (Math.floor(i / 10) - 4.5) * 30; const on = LIT3.includes(i); const e = rp(lt, 0.2 + i * 0.012, 0.25);
      return <g key={i} opacity={e}>{on && lit > 0 && <circle cx={x} cy={y} r={16 * lit} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={6} />}
        <circle cx={x} cy={y} r={on && lit > 0 ? lerp(5, 9, lit) : 5} fill={on && lit > 0.5 ? POS : W(0.3)} /></g>; })}
    <Lb x={330} y={240} s="100 accounts" size={30} c={W(0.6)} />
    {LIT3.map((i, k) => <Pulse key={i} x={330 + ((i % 10) - 4.5) * 30} y={50 + (Math.floor(i / 10) - 4.5) * 30} t={lt} at={sk + k * 0.1} c={POS} R={90} n={1} />)}
  </g>; };
const Hero3: React.FC<{ lt: number; t: number; w: number[] }> = ({ lt, t, w }) => { const [blk, rep, fresh, about, mil, hrs, strikes] = w;
  const v = rp(lt, about, Math.max(0.3, mil + 0.2 - about), EZ); const st = rp(lt, strikes, 0.35);
  const cx = 330, cy = 60, r = 150;
  return <g>
    <g opacity={rp(lt, blk, 0.3)}><PillL x={-HW2 + 36} y={-HH2 + 62} s="The Block" size={34} /></g>
    <g opacity={rp(lt, 0.05, 0.3)}><Lb x={HW2 - 36} y={-HH2 + 74} s="Feb 28, 2026" size={36} c="#fff" a="end" /></g>
    <g opacity={rp(lt, rep, 0.35)}><PillL x={-HW2 + 36} y={-HH2 + 150} s="US strikes Iran by Feb 28, 2026?" size={30} bg="rgba(255,255,255,0.82)" /></g>
    {lt >= about - 0.05 && <g transform={`translate(${-HW2 + 44},150) scale(${lerp(0.85, 1, v)})`} opacity={c01(v * 2)}><Big x={0} y={0} s="≈ $1M" size={200} a="start" /></g>}
    <g opacity={rp(lt, fresh, 0.35)}><Lb x={-HW2 + 50} y={230} s="fresh wallets" size={40} c={W(0.85)} a="start" /></g>
    <TickRing x={cx} y={cy} r={r} t={t} n={24} major={6} c={W(0.6)} o={0.8 * rp(lt, 0.2, 0.5)} spin={0} />
    <g opacity={rp(lt, hrs, 0.4)}><Lb x={cx} y={cy + r + 52} s="hours before" size={30} c={W(0.7)} /></g>
    {Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 - 0.35 - k * 0.2; const e = rp(lt, fresh + k * 0.08, 0.3); const rr = r - 40;
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      return <g key={k} opacity={e}><circle cx={x} cy={y} r={9} fill={W(0.9)} /><circle cx={x} cy={y} r={9 + 14 * ((lt * 0.9 + k / 6) % 1)} fill="none" stroke="#fff" strokeOpacity={0.4 * (1 - ((lt * 0.9 + k / 6) % 1))} strokeWidth={1.4} /></g>; })}
    <Link x1={cx - 120} y1={cy - 50} x2={70} y2={60} t={lt} at={about - 0.2} d={0.45} c={W(0.8)} bend={0.2} />
    {st > 0 && <g opacity={st}><line x1={cx} x2={cx} y1={cy - r - 18} y2={cy} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy - r} r={10} fill={NEG} /></g>}
    <Pulse x={cx} y={cy - r} t={lt} at={strikes} c={NEG} R={200} n={3} />
  </g>; };
const DOTS40 = Array.from({ length: 46 }, (_, i) => { const rr = 26 * Math.sqrt(i + 1.5); const a = i * GA; return [Math.cos(a) * rr, Math.sin(a) * rr, a] as const; });
const Hero4: React.FC<{ lt: number; t: number; w: number[] }> = ({ lt, t, w }) => { const [hv, paper, flags, hund, mil, anom] = w;
  const v = Math.round(count(lt, hund, Math.max(0.3, mil + 0.3 - hund), 143)); const cx = 330, cy = 60; const sw = lt >= flags ? (lt - flags) * 2.4 : -9;
  return <g>
    <g opacity={rp(lt, hv, 0.3)}><PillL x={-HW2 + 36} y={-HH2 + 62} s="Harvard Law School Forum" size={34} /></g>
    <g opacity={rp(lt, 0.05, 0.3)}><Lb x={HW2 - 36} y={-HH2 + 74} s="Mar 25, 2026" size={36} c="#fff" a="end" /></g>
    <g opacity={rp(lt, paper, 0.35)}><Lb x={-HW2 + 50} y={-150} s="Mitts & Ofir" size={44} c="#fff" a="start" /></g>
    {lt >= hund - 0.05 && <Big x={-HW2 + 44} y={150} s={`$${v}M`} size={200} c={NEG} a="start" />}
    <g opacity={rp(lt, anom, 0.35)}><Lb x={-HW2 + 50} y={230} s="anomalous profit" size={40} c={NEG} a="start" /></g>
    {[60, 110, 170].map((rr, k) => <circle key={k} cx={cx} cy={cy} r={rr} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray={k === 2 ? undefined : "2 7"} />)}
    <TickRing x={cx} y={cy} r={182} t={t} n={72} major={6} c={W(0.5)} o={0.6} spin={2} />
    {sw > -1 && <line x1={cx} y1={cy} x2={cx + Math.cos(sw - Math.PI / 2) * 176} y2={cy + Math.sin(sw - Math.PI / 2) * 176} stroke={NEG} strokeWidth={2.4} opacity={0.9} />}
    {DOTS40.map(([x, y, a], i) => { const flag = i % 6 === 2; const ang = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); const hit = flag && sw > -1 && (sw % (Math.PI * 2) > ang || sw > Math.PI * 2);
      return Math.hypot(x, y) < 172 ? <circle key={i} cx={cx + x} cy={cy + y} r={hit ? 7 : 4} fill={hit ? NEG : W(0.55)} opacity={rp(lt, 0.2 + i * 0.015, 0.3)} /> : null; })}
    <Pulse x={-290} y={110} t={lt} at={mil + 0.3} c={NEG} R={240} n={2} />
  </g>; };
const HEROES = [Hero0, Hero1, Hero2, Hero3, Hero4];

/** The whole compilation as ONE spec. A = card start times [ice, akey, lbs, iran, harv]; W = per-card word times (relative to its start);
 *  fin = [now, bought, who, winners, follow-word] (absolute local). */
export const Board02: React.FC<{ t: number; A: number[]; Wd: number[][]; fin: number[] }> = ({ t, A, Wd, fin }) => {
  const [now, bought, who, win, fol] = fin; const D = [A[1], A[2], A[3], A[4], now];
  const conv = (k: number) => rp(t, who + 0.1 + k * 0.08, 1.0, EIO);
  const orbit = (k: number) => { const a = -Math.PI / 2 + k * (Math.PI * 2 / 5) + 0.04 * Math.sin(t * 0.4); return [OC.x + Math.cos(a) * OC.rx, OC.y + Math.sin(a) * OC.ry] as const; };
  const dockPos = (k: number) => { const u = conv(k); const [ox, oy] = orbit(k); return [lerp(DX, ox, u), lerp(DY[k], oy, u)] as const; };
  const ws = rp(t, now + 0.3, 0.5) * (1 - rp(t, who, 0.4));
  const q = rp(t, who + 0.3, 0.6);
  return <Svg>
    {/* dock chain links (draw as each card docks) */}
    {[0, 1, 2, 3].map((k) => { if (t < D[k + 1]) return null; const [x1, y1] = dockPos(k), [x2, y2] = dockPos(k + 1); const u = conv(k);
      return <Link key={k} x1={x1 + DW2 * (1 - u)} y1={y1} x2={x2 + DW2 * (1 - u)} y2={y2} t={t} at={D[k + 1] + 0.4} d={0.4} c={W(0.55)} bend={lerp(-0.45, 0.15, u)} o={0.8} />; })}
    {/* link from the newest docked card into the current hero */}
    {[1, 2, 3, 4].map((k) => t >= A[k] && t < D[k] + 0.3 ? <Link key={k} x1={DX + DW2} y1={DY[k - 1]} x2={HX - HW2} y2={HY} t={t} at={A[k] + 0.5} d={0.4} c={C.peach} bend={0.1} o={1 - rp(t, D[k], 0.3)} /> : null)}
    {/* the five links into the "?" */}
    {[0, 1, 2, 3, 4].map((k) => { const [x, y] = dockPos(k); return <Link key={`q${k}`} x1={x} y1={y} x2={OC.x} y2={OC.y - 30} t={t} at={who + 0.9 + k * 0.07} d={0.4} c={DOCK[k].c === "#fff" ? W(0.6) : DOCK[k].c} o={0.6} />; })}
    {/* docked cards */}
    {DOCK.map((d, k) => { if (t < D[k]) return null; const u = rp(t, D[k], 0.7, EIO); const [x, y] = dockPos(k); const isIce = k === 0 && t > now && t < who + 0.5;
      const o = u * (isIce ? lerp(0.5, 1, rp(t, now, 0.4)) : conv(k) > 0 ? lerp(0.5, 0.85, conv(k)) : 0.5);
      return <g key={k} transform={`translate(${x},${y})`}><DockCard d={d} o={o} /></g>; })}
    {/* hero cards: slide in from the right; fly + shrink into the dock */}
    {HEROES.map((H, k) => { if (t < A[k] - 0.05) return null; const inn = rp(t, A[k], 0.6, EZ); const out = rp(t, D[k], 0.7, EIO); if (out >= 1) return null;
      const x = lerp(HX + 280 * (1 - inn), DX, out), y = lerp(HY, DY[k], out), s = lerp(1, DW2 / HW2, out);
      return <g key={k} transform={`translate(${x},${y}) scale(${s})`} opacity={inn * (1 - out)}>
        <Frame w2={HW2} h2={HH2} c={W(0.6)} e={rp(t, A[k], 0.7, EIO)} />
        <H lt={t - A[k]} t={t} w={Wd[k]} />
      </g>; })}
    {/* "Wall Street has bought in": ICE re-lit, Wall Street → Polymarket */}
    {ws > 0 && <g opacity={ws}>
      <Pill x={900} y={470} s="Wall Street" size={44} />
      <Pill x={1520} y={470} s="Polymarket" size={44} />
      <Link x1={1050} y1={470} x2={1370} y2={470} t={t} at={bought - 0.2} d={0.4} c={POS} bend={-0.15} />
      <Link x1={DX + DW2} y1={DY[0]} x2={800} y2={440} t={t} at={now + 0.4} d={0.4} c={W(0.7)} bend={0.1} />
      <Pulse x={1520} y={470} t={t} at={bought} c={POS} R={220} n={2} />
    </g>}
    {q > 0 && <QMark t={t} at={who + 0.3} x={OC.x} y={OC.y - 50} size={240} fs={false} />}
    <g opacity={rp(t, win, 0.3)}><Pill x={720} y={480} s="winners?" size={40} /></g>
    <g opacity={rp(t, fol, 0.3)}><Pill x={1220} y={480} s="follow them?" size={40} bg={POS} /></g>
  </Svg>;
};

// ═════════ rules ═════════
/** A YES / NO token WITHOUT a price (no generic cents are sourced): label only, then "$1" / "$0" when it resolves. */
const Token: React.FC<{ t: number; x: number; y: number; r: number; lab: string; c: string; val?: string; ve?: number; e?: number; o?: number }> = ({ t, x, y, r, lab, c, val, ve = 0, e = 1, o = 1 }) =>
  <g transform={`translate(${x},${y + Math.sin(t * 1.6 + x) * 6}) scale(${lerp(0.7, 1, e)})`} opacity={e * o}>
    <circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    <circle r={r + 12} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={10} />
    {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2 + t * 0.3; return <line key={k} x1={Math.cos(a) * (r - 10)} y1={Math.sin(a) * (r - 10)} x2={Math.cos(a) * (r - 2)} y2={Math.sin(a) * (r - 2)} stroke={c} strokeOpacity={0.5} />; })}
    <text y={val && ve > 0 ? -r * 0.2 : 14} textAnchor="middle" fill={c} fontFamily={display} fontSize={val && ve > 0 ? 40 : 52} letterSpacing="0.08em">{lab}</text>
    {val && ve > 0 && <text y={r * 0.45} textAnchor="middle" fill="#fff" opacity={ve} fontFamily={display} fontSize={78} fontWeight={300}>{val}</text>}
  </g>;

/** how / yes / one / zero · a question node splits into a YES and a NO share (Links); YES → "$1" on "one dollar" ("right"), NO → "$0" on "nothing" ("wrong").
 *  b = [question, yes, no, one, dollar, zero-cue, nothing] (relative to `how`) */
export const Rules02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [qn, yes, no, one, dol, zc, nothing] = b; const yv = rp(t, dol - 0.1, 0.35), nv = rp(t, nothing - 0.1, 0.35);
  return <Svg>
    <TickRing x={960} y={200} r={70} t={t} n={48} major={6} c={W(0.6)} o={rp(t, 0, 0.4)} spin={12} />
    <g opacity={rp(t, 0, 0.3)}><Lb x={960} y={222} s="?" size={64} c={C.peach} /></g>
    <g opacity={rp(t, qn, 0.3)}><Lb x={1060} y={212} s="every question" size={34} c="#fff" a="start" /></g>
    <Link x1={920} y1={260} x2={640} y2={370} t={t} at={yes} d={0.4} c={POS} bend={0.1} />
    <Link x1={1000} y1={260} x2={1280} y2={370} t={t} at={no} d={0.4} c={NEG} bend={-0.1} />
    <Token t={t} x={640} y={520} r={140} lab="YES" c={POS} val="$1" ve={yv} e={rp(t, yes, 0.4, EZ)} o={nv > 0 ? 1 : 1} />
    <Token t={t} x={1280} y={520} r={140} lab="NO" c={NEG} val="$0" ve={nv} e={rp(t, no, 0.4, EZ)} o={1 - 0.45 * nv} />
    <g opacity={rp(t, one, 0.3)}><Pill x={640} y={740} s="right" size={36} bg={POS} /></g>
    <g opacity={rp(t, zc, 0.3)}><Pill x={1280} y={740} s="wrong" size={36} bg={NEG} /></g>
    <Pulse x={640} y={520} t={t} at={dol} c={POS} R={260} n={2} />
    <Pulse x={1280} y={520} t={t} at={nothing} c={NEG} R={200} n={2} />
    <g opacity={yv}><Link x1={790} y1={560} x2={1130} y2={560} t={t} at={nothing + 0.1} d={0.4} c={W(0.5)} bend={0.2} packet={false} /></g>
  </Svg>;
};

/** none · GLASS CRACK: a thin lever (fulcrum + beam) is struck; "no leverage" on "leverage"; the resolved $1 / $0 shares stay dim at the sides. b = [leverage] */
export const Lever02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lev] = b; const tilt = 0.18 * Math.sin(t * 1.4) * (1 - rp(t, 0.2, 0.4)) + 0.18 * (1 - rp(t, 0.2, 0.4)); const cx = 960, cy = 460;
  const bx = Math.cos(tilt) * 300, by = Math.sin(tilt) * 300;
  return <Svg>
    <Token t={t} x={330} y={470} r={110} lab="YES" c={POS} val="$1" ve={1} o={0.4} />
    <Token t={t} x={1590} y={470} r={110} lab="NO" c={NEG} val="$0" ve={1} o={0.4} />
    <path d={`M${cx - 50},${cy + 110} L${cx},${cy + 20} L${cx + 50},${cy + 110} Z`} fill="none" stroke="#fff" strokeWidth={2.4} />
    <line x1={cx - 200} x2={cx + 200} y1={cy + 112} y2={cy + 112} stroke={W(0.5)} strokeWidth={1.5} />
    <Glow d={`M${cx - bx},${cy + 20 + by} L${cx + bx},${cy + 20 - by}`} c="#fff" sw={2.4} />
    <rect x={cx - bx - 30} y={cy + by - 40} width={60} height={60} rx={6} fill="none" stroke="#fff" strokeWidth={2} transform={`rotate(${(tilt * 180) / Math.PI} ${cx - bx} ${cy + 20 + by})`} />
    <XStrike t={t} at={0.15} x={cx} y={cy + 20} s={150} sw={6} />
    <g opacity={rp(t, lev, 0.3)}><Pill x={cx} y={720} s="no leverage" size={44} /></g>
    <Pulse x={cx} y={cy + 20} t={t} at={0.15} c={NEG} R={280} n={2} />
  </Svg>;
};

// ═════════ the public chain ═════════
/** "to the second" — a 60-tick dial whose white hand STEPS once per second (mint tip), coral flash on each tick. Callback-ready for act 11. */
export const SecondClock: React.FC<{ x: number; y: number; r: number; t: number; e?: number; o?: number; hl?: number }> = ({ x, y, r, t, e = 1, o = 1, hl = 0 }) => {
  const s = Math.floor(t) + rp(t - Math.floor(t), 0, 0.12, EZ); const a = (s / 60) * Math.PI * 2 - Math.PI / 2; const fl = c01(1 - (t - Math.floor(t)) / 0.25);
  return <g opacity={e * o}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={W(0.65)} spin={0} e={e} />
    <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={W(0.2)} strokeWidth={1} strokeDasharray="2 6" />
    <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.86} y2={y + Math.sin(a) * r * 0.86} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
    <circle cx={x + Math.cos(a) * r * 0.86} cy={y + Math.sin(a) * r * 0.86} r={8} fill={POS} />
    <circle cx={x + Math.cos(a) * r * 0.86} cy={y + Math.sin(a) * r * 0.86} r={8 + 16 * (1 - fl)} fill="none" stroke={POS} strokeOpacity={0.6 * fl} strokeWidth={1.5} />
    <circle cx={x} cy={y} r={6} fill="#fff" />
    {hl > 0 && <circle cx={x} cy={y} r={r + 28} fill="none" stroke={POS} strokeOpacity={0.5 * hl} strokeWidth={2} />}
  </g>;
};

/** chain / pub · DATA: a chain of blocks draws on "blockchain"; three orbit rings light on wallet / trade / price; "public" pill; the second clock + "to the second".
 *  b = [blockchain, pub, wallet, trade, price, public, second] (relative to `chain`) */
export const Chain02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bc, pub, wal, trd, prc, pb, sec] = b; const ox = 760, oy = 545; const R3 = [110, 190, 270]; const on = [wal, trd, prc]; const LB = ["wallet", "trade", "price"];
  const ch = rp(t, 0, Math.max(0.6, bc), EIO);
  return <Svg>
    {Array.from({ length: 7 }, (_, k) => { const x = 330 + k * 200, y = 150; const e = c01(ch * 7 - k);
      return <g key={k} opacity={e}>
        <rect x={x - 36} y={y - 36} width={72} height={72} rx={8} fill="none" stroke={k === 6 ? POS : W(0.75)} strokeWidth={2} />
        {[0, 1, 2].map((j) => <line key={j} x1={x - 20} x2={x + 20} y1={y - 14 + j * 14} y2={y - 14 + j * 14} stroke={W(0.4)} strokeWidth={1.2} />)}
        {k < 6 && <g opacity={c01(ch * 7 - k - 0.5)}><ellipse cx={x + 82} cy={y} rx={30} ry={11} fill="none" stroke={W(0.55)} strokeWidth={1.6} /><ellipse cx={x + 118} cy={y} rx={30} ry={11} fill="none" stroke={W(0.55)} strokeWidth={1.6} /></g>}
      </g>; })}
    <g opacity={rp(t, bc, 0.3)}><Lb x={1660} y={160} s="blockchain" size={32} c={POS} a="start" /></g>
    {ch >= 1 && <circle cx={330 + ((t * 300) % 1200)} cy={150} r={5} fill={POS} />}
    {R3.map((r, k) => { const e = rp(t, on[k], 0.5, EIO); const lit = e > 0;
      return <g key={k}>
        <circle cx={ox} cy={oy} r={r} fill="none" stroke={lit ? "#fff" : W(0.22)} strokeOpacity={lit ? 0.75 : 1} strokeWidth={lit ? 1.8 : 1.2} strokeDasharray={lit ? undefined : "2 7"} opacity={rp(t, pub - 0.6, 0.5)} />
        {lit && Array.from({ length: 4 + k * 3 }, (_, j) => { const a = (j / (4 + k * 3)) * Math.PI * 2 + t * (0.6 - k * 0.15) * (k % 2 ? -1 : 1); return <circle key={j} cx={ox + Math.cos(a) * r} cy={oy + Math.sin(a) * r} r={4.5} fill={k === 2 ? POS : "#fff"} opacity={e} />; })}
        <g opacity={e}><Pill x={ox} y={oy - r} s={LB[k]} size={30} /></g>
        <Pulse x={ox} y={oy} t={t} at={on[k]} c={W(0.6)} R={r} n={1} />
      </g>; })}
    <g opacity={rp(t, pb, 0.3)}><Pill x={ox} y={oy} s="public" size={44} bg={POS} /></g>
    <SecondClock x={1460} y={oy} r={170} t={t} e={rp(t, pub, 0.6)} hl={rp(t, sec, 0.4)} />
    <Link x1={ox + 280} y1={oy} x2={1270} y2={oy} t={t} at={pb} d={0.4} c={POS} bend={0.1} />
    <g opacity={rp(t, sec, 0.3)}><Pill x={1460} y={oy + 250} s="to the second" size={36} /></g>
  </Svg>;
};

/** lap · Wall Street needs a subpoena (document + seal); here a laptop (screen streaming rows); "no social life" struck.
 *  b = [street, subpoena, here, laptop, social] */
export const Lap02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [st, sub, here, lap, soc] = b; const dx = 480, dy = 470; const lp = rp(t, lap - 0.2, 0.6, EIO); const seal = rp(t, sub, 0.4, EZ);
  const lx = 1440, ly = 430;
  return <Svg>
    <g opacity={rp(t, st, 0.3)}><Pill x={dx} y={220} s="Wall Street" size={40} /></g>
    <g opacity={rp(t, 0, 0.4)}>
      <path d={`M${dx - 120},${dy - 160} H${dx + 80} L${dx + 120},${dy - 120} V${dy + 160} H${dx - 120} Z`} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} />
      <path d={`M${dx + 80},${dy - 160} V${dy - 120} H${dx + 120}`} fill="none" stroke="#fff" strokeWidth={1.5} />
      {Array.from({ length: 8 }, (_, k) => <line key={k} x1={dx - 90} x2={dx + (k % 3 === 2 ? 20 : 80)} y1={dy - 110 + k * 30} y2={dy - 110 + k * 30} stroke={W(0.45)} strokeWidth={1.5} />)}
    </g>
    {seal > 0 && <g transform={`translate(${dx + 60},${dy + 110}) scale(${lerp(1.6, 1, seal)})`} opacity={seal}>
      <circle r={42} fill="none" stroke={GOLD} strokeWidth={2.6} /><TickRing x={0} y={0} r={30} t={t} n={24} major={3} c={GOLD} spin={0} /></g>}
    <g opacity={rp(t, sub, 0.3)}><Pill x={dx} y={720} s="subpoena" size={40} bg={GOLD} /></g>
    <Link x1={dx + 140} y1={dy} x2={lx - 230} y2={ly + 20} t={t} at={here} d={0.5} c={POS} bend={-0.12} />
    <g opacity={rp(t, here, 0.3)}><Lb x={(dx + lx) / 2} y={dy - 90} s="here" size={40} c={POS} /></g>
    {dr(`M${lx - 210},${ly + 130} V${ly - 130} H${lx + 210} V${ly + 130} Z`, lp, "#fff", 2.4)}
    {dr(`M${lx - 250},${ly + 150} H${lx + 250} L${lx + 220},${ly + 130} H${lx - 220} Z`, lp, "#fff", 2)}
    {lp >= 1 && Array.from({ length: 7 }, (_, k) => { const ph = (t * 0.8 + k / 7) % 1; const y = ly + 110 - ph * 220; const w = 60 + ((k * 53) % 200);
      return <g key={k} opacity={Math.sin(ph * Math.PI)}><circle cx={lx - 180} cy={y} r={3.5} fill={POS} /><line x1={lx - 165} x2={lx - 165 + w} y1={y} y2={y} stroke={POS} strokeOpacity={0.7} strokeWidth={2} /></g>; })}
    <g opacity={rp(t, lap, 0.3)}><Pill x={lx} y={660} s="laptop" size={40} bg={POS} /></g>
    <g opacity={rp(t, soc, 0.3)}><Pill x={lx} y={760} s="social life" size={32} bg={W(0.75)} /></g>
    <Strike x={lx} y={760} w={240} t={t} at={soc + 0.35} />
  </Svg>;
};

// ═════════ the data funnel ═════════
const FN = { x0: 140, x1: 560, y0: 180, yf: 390, y1: 640 };
const fx = (rel: number, y: number) => { const u = c01((y - FN.y0) / (FN.y1 - FN.y0)); const half = lerp((FN.x1 - FN.x0) / 2, 26, u); return (FN.x0 + FN.x1) / 2 + rel * half; };
const DROPS = (() => { const R = rng(4528); return Array.from({ length: 46 }, (_, k) => ({ rel: (R() - 0.5) * 1.7, ph: R(), rej: R() < 0.4, sp: 0.35 + R() * 0.2, k })); })();
/** dl → n276 · markets rain into a funnel; filter "≥ $250K volume" rejects the small ones; four counters land on their spoken words
 *  (45,283 markets · $75.3B of bets · 459,461,522 fills · 2,764,117 wallets), each value FLIES into a growing wallet lattice.
 *  b = [pulled, decided, least, thousand, n45, eighty-three, b75, billion, f459, million, n276, two, million2] (relative to dl) */
export const Funnel02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pull, dec, least, thou, n45, e83, b75, bil, f459, fmil, n276, two, wmil] = b;
  const rows = [
    { y: 250, s: (v: number) => fmtN(v), to: SRC.markets, st: n45 - 0.1, land: e83 + 0.35, lab: "markets", c: "#fff" },
    { y: 420, s: (v: number) => `$${v.toFixed(1)}B`, to: SRC.betsB, st: b75, land: bil + 0.3, lab: "of bets", c: "#fff" },
    { y: 590, s: (v: number) => fmtN(v), to: SRC.fills, st: f459, land: fmil + 0.25, lab: "fills", c: "#fff" },
    { y: 760, s: (v: number) => fmtN(v), to: SRC.wallets, st: Math.min(two - 0.2, n276 + 0.3), land: wmil + 0.3, lab: "wallets", c: GOLD },
  ];
  const filt = rp(t, least, 0.35); const rejOn = t >= thou; const landed = rows.filter((r) => t >= r.land + 0.7).length;
  const rev = lerp(0.3, 1, c01(rows.reduce((a, r) => a + rp(t, r.land + 0.5, 0.6, EIO), 0) / 4));
  const LX = 1590, LY = 475, cols = 18, rw = 22, nR = 26; const top = LY - (nR * rw) / 2;
  return <Svg>
    {/* funnel */}
    <g opacity={rp(t, 0, 0.5)}>
      <path d={`M${FN.x0},${FN.y0} L${(FN.x0 + FN.x1) / 2 - 26},${FN.y1} V${FN.y1 + 60}`} fill="none" stroke="#fff" strokeWidth={2} />
      <path d={`M${FN.x1},${FN.y0} L${(FN.x0 + FN.x1) / 2 + 26},${FN.y1} V${FN.y1 + 60}`} fill="none" stroke="#fff" strokeWidth={2} />
    </g>
    {DROPS.map((d) => { const ph = (t * d.sp + d.ph) % 1; const y = FN.y0 - 30 + ph * (FN.y1 + 90 - FN.y0); if (t < pull + d.ph * 0.8) return null;
      const out = rejOn && d.rej && y > FN.yf; const x = out ? fx(d.rel, FN.yf) + Math.sign(d.rel || 1) * (y - FN.yf) * 1.2 : fx(d.rel * 0.92, y);
      return <circle key={d.k} cx={x} cy={out ? FN.yf + (y - FN.yf) * 0.4 : y} r={out ? 3 : 4} fill={out ? W(0.3) : "#fff"} opacity={out ? Math.max(0, 1 - (y - FN.yf) / 180) : 0.85} />; })}
    <g opacity={rp(t, dec, 0.3)}><Lb x={(FN.x0 + FN.x1) / 2} y={100} s="decided markets" size={32} c="#fff" /></g>
    {filt > 0 && <g opacity={filt}><line x1={FN.x0 + 30} x2={FN.x1 - 30} y1={FN.yf} y2={FN.yf} stroke={C.peach} strokeWidth={2} strokeDasharray="6 6" />
      <Pill x={(FN.x0 + FN.x1) / 2} y={FN.yf} s="≥ $250K volume" size={30} bg={C.peach} /></g>}
    <Pulse x={(FN.x0 + FN.x1) / 2} y={FN.yf} t={t} at={thou} c={C.peach} R={180} n={2} />
    {/* counters */}
    {rows.map((r, k) => { if (t < r.st - 0.05) return null; const v = count(t, r.st, Math.max(0.3, r.land - r.st), r.to); const done = t >= r.land; const fl = rp(t, r.land + 0.1, 0.6, EIO);
      return <g key={k}>
        <Link x1={(FN.x0 + FN.x1) / 2} y1={FN.y1 + 60} x2={630} y2={r.y - 30} t={t} at={r.st} d={0.35} c={W(0.45)} bend={0.15} o={0.7} />
        <Big x={650} y={r.y} s={r.s(v)} size={100} c={done ? r.c : W(0.85)} a="start" />
        <Lb x={656} y={r.y + 44} s={r.lab} size={30} c={W(0.75)} a="start" />
        <Pulse x={900} y={r.y - 34} t={t} at={r.land} c={r.c} R={180} n={2} />
        {fl > 0 && fl < 1 && <Big x={lerp(1330, LX, fl)} y={lerp(r.y - 30, LY, fl) - Math.sin(fl * Math.PI) * 80} s={r.s(r.to)} size={lerp(56, 30, fl)} c={r.c} o={1 - fl * 0.6} />}
      </g>; })}
    {/* growing wallet lattice */}
    <defs><clipPath id="poly02lat"><rect x={LX - 240} y={top - 20} width={480} height={(nR * rw + 30) * rev} /></clipPath></defs>
    <rect x={LX - 215} y={top - 16} width={430} height={nR * rw + 10} rx={10} fill="none" stroke={W(0.25)} strokeDasharray="3 8" />
    <g clipPath="url(#poly02lat)">{Array.from({ length: cols * nR }, (_, i) => { const x = LX + ((i % cols) - (cols - 1) / 2) * rw, y = top + Math.floor(i / cols) * rw + 6;
      return <circle key={i} cx={x} cy={y} r={3.2} fill={landed >= 4 && i === 0 ? GOLD : "#fff"} opacity={0.6 + 0.25 * Math.sin(t * 2 + i)} />; })}</g>
    <Pulse x={LX} y={LY} t={t} at={rows[3].land + 0.6} c={GOLD} R={300} n={2} />
  </Svg>;
};

// ═════════ the Theo4 check ═════════
/** theo / off / bank · the #1 wallet ("Theo4") on Polymarket's leaderboard vs my number, TO SCALE ($22,053,934 vs $22,029,972: almost identical bars),
 *  a 0–1% dial with the needle at 0.1% (lands on "percent"); a thin bank glyph wobbles on "worse"; "my bank" on "bank".
 *  b = [leaderboard, off, my, zero, percent, bankcue, worse, bank] (relative to theo) */
export const Theo02: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lb, off, my, zero, pct, , worse, bank] = b; const base = 770, hM = 400, sc = hM / SRC.theo.pm;
  const bar = (x: number, v: number, e: number, c: string, lab: string, pill: string, pbg?: string) => { const h = v * sc * e;
    return <g opacity={c01(e * 3)}>
      <rect x={x - 60} y={base - h} width={120} height={h} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2.4} />
      <Lb x={x} y={base - h - 22} s={lab} size={46} c={c} w={400} />
      <Pill x={x} y={base + 44} s={pill} size={30} bg={pbg} />
    </g>; };
  const e1 = rp(t, 0.1, 0.7, EZ), e2 = rp(t, my, 0.7, EZ); const pv = count(t, zero, Math.max(0.3, pct + 0.2 - zero), 1) / 10; const dial = rp(t, off - 0.2, 0.6);
  const DXc = 1460, DYc = 560, Rr = 240; const na = Math.PI + (pv / 1) * Math.PI; // 0% at left, 1% at right
  const wob = t >= worse ? Math.sin((t - worse) * 14) * 6 * Math.max(0, 1 - (t - worse) / 1.2) : 0;
  return <Svg>
    <g opacity={rp(t, 0, 0.3)}><Pill x={680} y={150} s="Theo4 · #1" size={40} bg={GOLD} /></g>
    <line x1={360} x2={1000} y1={base} y2={base} stroke={W(0.6)} strokeWidth={1.5} />
    {bar(500, SRC.theo.pm, e1, "#fff", "$22,053,934", "Polymarket")}
    {bar(860, SRC.theo.mine, e2, POS, "$22,029,972", "mine", POS)}
    <g opacity={rp(t, lb, 0.3)}><Lb x={500} y={base + 104} s="leaderboard" size={30} c={W(0.7)} /></g>
    <Link x1={600} y1={180} x2={500} y2={base - hM - 80} t={t} at={0.3} d={0.4} c={GOLD} bend={0.2} o={0.7} />
    <Link x1={760} y1={180} x2={860} y2={base - hM - 80} t={t} at={my} d={0.4} c={GOLD} bend={-0.2} o={0.7} />
    {/* dial 0–1 % */}
    <g opacity={dial}>
      <path d={`M${DXc - Rr},${DYc} A${Rr},${Rr} 0 0 1 ${DXc + Rr},${DYc}`} fill="none" stroke={W(0.6)} strokeWidth={1.8} />
      {Array.from({ length: 11 }, (_, k) => { const a = Math.PI + (k / 10) * Math.PI; const L = k % 5 === 0 ? 22 : 11; return <line key={k} x1={DXc + Math.cos(a) * Rr} y1={DYc + Math.sin(a) * Rr} x2={DXc + Math.cos(a) * (Rr - L)} y2={DYc + Math.sin(a) * (Rr - L)} stroke={W(0.7)} strokeWidth={1.5} />; })}
      <Lb x={DXc - Rr} y={DYc + 44} s="0%" size={30} c={W(0.7)} />
      <Lb x={DXc + Rr} y={DYc + 44} s="1%" size={30} c={W(0.7)} />
      {t >= zero - 0.05 && <Glow d={`M${DXc - Rr},${DYc} A${Rr},${Rr} 0 0 1 ${DXc + Math.cos(na) * Rr},${DYc + Math.sin(na) * Rr}`} c={POS} sw={4} />}
      <line x1={DXc} y1={DYc} x2={DXc + Math.cos(na) * (Rr - 30)} y2={DYc + Math.sin(na) * (Rr - 30)} stroke={POS} strokeWidth={3} strokeLinecap="round" />
      <circle cx={DXc} cy={DYc} r={7} fill="#fff" />
      <Lb x={DXc + 20} y={DYc - 70} s="off by" size={34} c={W(0.8)} />
      {t >= zero - 0.05 && <Big x={DXc - 20} y={DYc + 150} s={`${pv.toFixed(1)}%`} size={120} c={POS} />}
    </g>
    <Link x1={930} y1={base - hM} x2={DXc - Rr - 20} y2={DYc - 40} t={t} at={off} d={0.5} c={POS} bend={-0.15} />
    <Pulse x={DXc - 20} y={DYc + 110} t={t} at={pct + 0.2} c={POS} R={260} n={2} />
    {/* bank glyph */}
    {t >= worse - 0.05 && <g transform={`translate(${1700 + wob},${745}) rotate(${wob * 0.6})`} opacity={rp(t, worse, 0.3)}>
      <path d="M-80,-40 L0,-80 L80,-40 Z" fill="none" stroke={W(0.8)} strokeWidth={2} />
      {[-54, -18, 18, 54].map((x) => <line key={x} x1={x} x2={x} y1={-30} y2={40} stroke={W(0.8)} strokeWidth={2} />)}
      <line x1={-90} x2={90} y1={50} y2={50} stroke={W(0.8)} strokeWidth={2} />
      <circle r={120} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 6" />
    </g>}
    <g opacity={rp(t, bank, 0.25)}><Pill x={1700} y={858} s="my bank" size={32} bg={W(0.8)} /></g>
  </Svg>;
};
