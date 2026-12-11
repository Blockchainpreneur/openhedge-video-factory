// PROP v1 · 09_firms — Test 5: the four futures prop firms, same coin accounts, same costs.
// Printed numbers (all SRC.firms / SRC.oneRule / SRC.topstep or spoken): $50K · $49 / mo · $170 / mo · $490 · +$887 · −$12,072 · −$5,464 (3 accounts)
// · −$19,495 · −$66,267 · −$59 · −$173 · $2,100 buffer · $119 one-time · −$1,235. Paths, bells, resets and ad frames are illustrative geometry.
// Firms appear ONLY as white text pills (no logos, never as a recommendation).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, W, rp, lerp, c01, rng, EIO, GOLD, POS, NEG, C, display, money, PropPath, Reset, Coin, Bells, Link, TickRing } from "../motifs";
import { QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const F = SRC.firms, OR = SRC.oneRule;
export const FIRMS = ["Topstep", "Apex Trader Funding", "MyFundedFutures", "Take Profit Trader"] as const;
const FX = [330, 750, 1170, 1590];
/** scale-pop on a hit: 1 before `at`, overshoots then settles (0.4 s). */
export const pop = (t: number, at: number, k = 0.35) => (t < at ? 1 : 1 + k * Math.pow(1 - rp(t, at, 0.4, EIO), 2));
const Sc: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; o?: number }> = ({ x, y, s, children, o = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
/** camera-shutter hit: four corner brackets snap in around a box + a white flash. */
const Shutter: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number }> = ({ t, at, x, y, w, h }) => {
  if (t < at || t > at + 1.2) return null; const u = rp(t, at, 0.25, EIO); const k = lerp(1.5, 1, u); const fade = 1 - rp(t, at + 0.5, 0.6);
  const W2 = (w / 2) * k, H2 = (h / 2) * k, L = 26;
  const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => <path key={i} d={`M${x + sx * W2},${y + sy * H2 - sy * L} V${y + sy * H2} H${x + sx * W2 - sx * L}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />);
  return <g opacity={fade}>{cs}<rect x={x - W2} y={y - H2} width={W2 * 2} height={H2 * 2} rx={14} fill="#fff" opacity={0.25 * (1 - rp(t, at, 0.3))} /></g>;
};
/** strike line through a pill / label (draws on at `at`). */
const Strike: React.FC<{ t: number; at: number; x: number; y: number; w: number; c?: string }> = ({ t, at, x, y, w, c = NEG }) => {
  const e = rp(t, at, 0.3, EIO); return e > 0 ? <line x1={x - w / 2} y1={y} x2={x - w / 2 + w * e} y2={y} stroke={c} strokeWidth={5} strokeLinecap="round" /> : null; };

// ── s5 · TEST 5 OF 5 lights (Tests5 is its own svg; placed by the act) + coin and reset as the two motifs, ring burst on node 5.
export const S5Bits: React.FC<{ t: number }> = ({ t }) => <Svg>
  <Rings x={1560} y={400} t={t} at={0.05} c={C.peach} R={300} n={3} />
  <Coin x={760} y={830} t={t} r={52} e={rp(t, 0.2, 0.5)} />
  <Link t={t} a={[830, 830]} b={[1090, 830]} e={rp(t, 0.4, 0.5)} curve={-30} />
  <Reset x={1160} y={830} t={t} s={0.7} e={rp(t, 0.5, 0.6)} />
</Svg>;

// ── three…same · four firms as white pills; a ruled card each ("published rules"); pricing; then all four linked into one "same …" node.
//    b = [three, apex, mff, tpt, rules, fifty, onetime, attempt, monthly, k170, hundred, same, same, same, same]
export const Firms09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const appear = [0, b[1], b[2], b[3]]; const sameK = b.slice(11).filter((x) => t >= x).length; const sameE = rp(t, b[11], 0.6);
  const SAME = ["same data", "same strategies", "same costs", "same risk"];
  const cardE = (i: number) => rp(t, b[4] + i * 0.15, 0.6, EIO);
  return <Svg>
    <g opacity={rp(t, b[5] - 0.1, 0.4) * (1 - 0.5 * sameE)}><Big x={960} y={190} s="$50K" size={96} /><Lb x={1110} y={185} s="account" size={32} a="start" c={W(0.75)} /></g>
    <Lb x={960} y={190} s="+ 3 firms" size={40} c={C.peach} o={rp(t, b[0], 0.4) * (1 - rp(t, b[5] - 0.3, 0.3))} />
    {FIRMS.map((f, i) => { const e = i === 0 ? 1 : rp(t, appear[i], 0.35); const dim = sameE > 0 ? 0.8 : 1;
      return <g key={f}>
        {i > 0 && <rect x={FX[i] - 170} y={272} width={340} height={56} rx={28} fill="none" stroke={W(0.35)} strokeDasharray="6 8" strokeWidth={1.5} opacity={rp(t, b[0], 0.4) * (1 - e)} />}
        <Sc x={FX[i]} y={300} s={i === 0 ? 1 : pop(t, appear[i])} o={e * dim}><Pill x={FX[i]} y={300} s={f} size={f.length > 16 ? 28 : 30} /></Sc>
        {i > 0 && <Shutter t={t} at={appear[i]} x={FX[i]} y={300} w={360} h={80} />}
        <g opacity={cardE(i) * (1 - 0.55 * sameE)}>
          <Link t={t} a={[FX[i], 330]} b={[FX[i], 370]} e={cardE(i)} />
          <rect x={FX[i] - 165} y={375} width={330} height={300} rx={22} fill="rgba(4,9,13,0.55)" stroke={W(0.3)} strokeWidth={1.4} />
          {[0, 1, 2].map((k) => <line key={k} x1={FX[i] - 130} x2={FX[i] - 130 + 260 * rp(t, b[4] + 0.3 + k * 0.15, 0.5)} y1={405 + k * 18} y2={405 + k * 18} stroke={W(0.3)} strokeWidth={2} />)}
        </g>
      </g>; })}
    {/* pricing per card: Topstep monthly, Apex / MFF one-time per attempt, TPT monthly */}
    {[0, 1, 2, 3].map((i) => { const at = i === 0 ? b[8] - 0.3 : i === 3 ? b[9] : b[6]; const e = rp(t, at, 0.5); const ee = Math.max(e, i === 0 ? rp(t, b[6], 0.5) * 0.6 : 0);
      return <g key={i} opacity={ee * (1 - 0.45 * sameE)}><Reset x={FX[i]} y={530} t={t} s={0.9} e={ee} spin={i === 0 || i === 3 ? 30 : 80} /></g>; })}
    <g opacity={1 - 0.45 * sameE}>
      <Sc x={FX[0]} y={636} s={pop(t, b[8])}><Pill x={FX[0]} y={636} s={`$${SRC.topstep.monthly} / mo`} size={30} o={Math.max(rp(t, b[6], 0.4) * 0.6, rp(t, b[8] - 0.2, 0.3))} /></Sc>
      {[1, 2].map((i) => <g key={i}><Sc x={FX[i]} y={636} s={pop(t, b[6] + 0.2 * (i - 1))}><Pill x={FX[i]} y={636} s="one-time fee" size={30} o={rp(t, b[6] + 0.2 * (i - 1), 0.35)} /></Sc>
        <Lb x={FX[i]} y={720} s="per attempt" size={30} c={W(0.8)} o={rp(t, b[7], 0.35)} /></g>)}
      <Sc x={FX[3]} y={636} s={pop(t, b[10], 0.5)}><Pill x={FX[3]} y={636} s={`$${F.tptMonthly} / mo`} size={30} o={rp(t, b[10] - 0.1, 0.3)} /></Sc>
      {t >= b[10] && <Rings x={FX[3]} y={530} t={t} at={b[10]} c={NEG} R={220} n={2} />}
    </g>
    {/* same data · strategies · costs · risk: all four cards link into one node */}
    {FX.map((x, i) => <Link key={i} t={t} a={[x, 680]} b={[960, 820]} e={rp(t, b[11] + i * 0.08, 0.6)} curve={(i - 1.5) * 18} c={W(0.6)} />)}
    {sameK > 0 && <Sc x={960} y={830} s={pop(t, b[10 + sameK], 0.3)}><Pill x={960} y={830} s={SAME[sameK - 1]} size={40} /></Sc>}
    {sameK > 0 && <Rings x={960} y={830} t={t} at={b[10 + sameK]} c="#fff" R={200} n={2} />}
  </Svg>;
};

// ── mixworse · STAMP: the narrow (losing) mix bell + a seal "worse"; each firm pill gets a coral ↓ on "all four".  b = [worse, all, four]
export const Mix09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const s = t < 0.02 ? 1.6 : lerp(1.6, 1, rp(t, 0, 0.3, EIO)); const sx = shake(t, 0.25, 12);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Bells t={t} x={620} y={760} w={820} h={330} mu={-0.5} narrow={rp(t, 0, 0.9, EIO)} col={NEG} e={rp(t, 0, 0.5)} />
      <Pill x={620} y={835} s="mixed · 1 account" size={30} o={rp(t, 0.3, 0.4)} />
    </g>
    <g opacity={rp(t, 0, 0.15)} transform={`translate(1380,560) scale(${s}) rotate(-8)`}>
      <circle r={175} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={4} /><circle r={150} fill="none" stroke={NEG} strokeWidth={1.5} strokeDasharray="4 6" />
      <text y={26} textAnchor="middle" fill={NEG} fontSize={62} fontWeight={300} fontFamily={display} letterSpacing="0.04em">WORSE</text>
    </g>
    <Rings x={1380} y={560} t={t} at={0.2} c={NEG} R={330} n={3} />
    <Lb x={1380} y={800} s="at all 4" size={40} c="#fff" o={rp(t, b[1] - 0.1, 0.35)} />
    {FIRMS.map((f, i) => { const at = b[1] + i * ((b[2] - b[1] + 0.3) / 4); const e = rp(t, at, 0.3);
      return <g key={f}><Pill x={FX[i]} y={180} s={f} size={f.length > 16 ? 28 : 30} o={0.55 + 0.45 * e} />
        <g opacity={e} transform={`translate(${FX[i]},${250 + 18 * (1 - e)})`}><path d="M0,-18 V18 M-14,4 L0,18 L14,4" fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
  </Svg>;
};

// ── coin5 · five coin accounts (coin + tiny prop path each) → links converge into "median / yr".  b = [five, median]
export const Coins09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [360, 660, 960, 1260, 1560];
  return <Svg>
    {xs.map((x, i) => { const e = rp(t, i * 0.12, 0.5); return <g key={i}>
      <Coin x={x} y={300} t={t + i * 0.37} r={62} e={e} />
      <PropPath t={t} x={x} y={530} w={230} h={190} vol={1.5} seed={11 + i} e={rp(t, 0.3 + i * 0.1, 2.6)} o={e} walls={0.8} steps={90} />
      <Link t={t} a={[x, 640]} b={[960, 790]} e={rp(t, b[1] - 0.2 + i * 0.06, 0.6)} curve={(i - 2) * 14} c={W(0.55)} />
    </g>; })}
    <Pill x={960} y={150} s="5 coin accounts" size={36} o={rp(t, b[0] - 0.1, 0.35)} />
    <Sc x={960} y={810} s={pop(t, b[1] + 0.3)}><Pill x={960} y={810} s="median / yr" size={40} o={rp(t, b[1], 0.35)} /></Sc>
  </Svg>;
};

// ── the median-per-year bars (same px/$ scale everywhere so −$66,267 is huge).
const ZY = 230, KPX = 540 / Math.abs(F.apexList);
const BX = [260, 610, 960, 1310, 1660];
const VALS = [F.topstep, F.apexDisc, F.mffDisc, F.tpt, F.apexList];
const fmtV = (v: number) => money(v, "+");
const barH = (v: number) => Math.max(10, Math.abs(v) * KPX);
/** ts…list · four firm columns; each bar drops on its cue, the counter runs from "minus"/"plus" and lands on the last spoken word.
 *  land[i] = [cue, countFrom, countTo]; extra pills: Apex "usual discount", MFF "3 accounts · max", TPT "$170 / mo". */
export const Bars09: React.FC<{ t: number; land: number[][]; disc: number; three: number }> = ({ t, land, disc, three }) => {
  const cur = land.reduce((k, l, i) => (t >= l[0] ? i : k), 0); const ZB = 300; const L = land[cur]; const hv = VALS[cur]; const hc = hv >= 0 ? POS : NEG;
  const hn = Math.round(count(t, L[1], L[2] - L[1], Math.abs(hv))); const he = rp(t, L[0], 0.5, EIO);
  const extra = cur === 1 ? { s: "usual discount", at: disc } : cur === 2 ? { s: `${F.mffAccounts} accounts · max`, at: three } : cur === 3 ? { s: `$${F.tptMonthly} / mo`, at: L[0] + 0.4 } : null;
  const barEnd = (i: number) => ZB + (VALS[i] >= 0 ? 0 : barH(VALS[i]));
  return <Svg>
    {/* the five coins as header, linking down to the active column */}
    {[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={860 + i * 50} y={90} t={t + i * 0.4} r={20} />)}
    <Link t={t} a={[960, 120]} b={[BX[cur], 215]} e={1} curve={-40} c={W(0.45)} dots={3} />
    <line x1={110} x2={1810} y1={ZB} y2={ZB} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={100} y={ZB + 10} s="$0" size={28} a="end" c={W(0.6)} />
    {[0, 1, 2, 3].map((i) => { const l = land[i]; const e = rp(t, l[0], 0.55, EIO); const v = VALS[i]; const h = barH(v) * e; const act = i === cur; const c = v >= 0 ? POS : NEG;
      return <g key={i} opacity={t >= l[0] - 0.05 ? (act ? 1 : 0.5) : 0}>
        <Pill x={BX[i]} y={240} s={FIRMS[i]} size={FIRMS[i].length > 16 ? 28 : 30} />
        <rect x={BX[i] - 70} y={v >= 0 ? ZB - h : ZB} width={140} height={h} fill={c} fillOpacity={0.18} stroke={c} strokeWidth={act ? 3 : 2} />
        {!act && <Big x={BX[i]} y={barEnd(i) + 60} s={fmtV(v)} size={46} c={c} />}
      </g>; })}
    {/* hero counter for the active firm, linked from its bar */}
    <Link t={t} a={[BX[cur], barEnd(cur) + 14]} b={[960, 620]} e={rp(t, L[0] + 0.2, 0.5)} c={hc} curve={cur < 2 ? 40 : -40} dots={5} />
    <Lb x={960} y={660} s={`${FIRMS[cur]} · median / yr`} size={34} c={W(0.85)} o={he} />
    <Sc x={960} y={740} s={pop(t, L[2], 0.25)}><Big x={960} y={790} s={t >= L[1] - 0.1 ? (hv >= 0 ? money(hn, "+") : money(-hn)) : ""} size={140} c={hc} /></Sc>
    {t >= L[2] && <Rings x={960} y={740} t={t} at={L[2]} c={hc} R={420} n={2} />}
    {extra && <Pill x={960} y={870} s={extra.s} size={32} o={rp(t, extra.at - 0.1, 0.35)} />}
    {/* the fifth column waits, dashed */}
    <rect x={BX[4] - 70} y={ZB} width={140} height={150} fill="none" stroke={W(0.3)} strokeDasharray="6 8" strokeWidth={1.5} opacity={0.6} />
    <Lb x={BX[4]} y={ZB + 100} s="?" size={60} c={W(0.4)} />
  </Svg>;
};

// ── list…attempts · push onto Apex at list price: ranking on the left (dim), the huge bar + $490 reset; it fills with resets ("new attempts").
//    b = [four(price), k66, sixty-seven, year, buying]
export const List09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = 1100, H = barH(F.apexList); const e = rp(t, b[1], 1.2, EIO); const h = H * e; const sx = shake(t, b[1], 22) + shake(t, b[2], 12);
  const n = Math.round(count(t, b[1], b[2] - b[1], Math.abs(F.apexList))); const att = c01((t - b[4] + 0.6) / 2.2);
  const rows = [0, 1, 2, 3];
  return <Svg>
    <g opacity={0.5}>{rows.map((i) => { const v = VALS[i]; const y = 330 + i * 110;
      return <g key={i}><Lb x={120} y={y} s={FIRMS[i]} size={30} a="start" c={W(0.85)} /><Big x={800} y={y + 6} s={fmtV(v)} size={48} a="end" c={v >= 0 ? POS : NEG} /></g>; })}</g>
    <Lb x={120} y={240} s="median / yr" size={30} a="start" c={W(0.6)} />
    <g transform={`translate(${sx},0)`}>
      <line x1={900} x2={1820} y1={ZY} y2={ZY} stroke={W(0.55)} strokeWidth={1.5} />
      <Pill x={X} y={170} s="Apex · list price" size={30} />
      <rect x={X - 80} y={ZY} width={160} height={Math.max(2, h)} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, k) => { const ek = c01(att * 10 - k); return ek > 0 ? <Reset key={k} x={X} y={ZY + 30 + k * 51} t={t + k * 0.3} s={0.32} e={ek} spin={90} /> : null; })}
      <Rings x={X} y={ZY + H} t={t} at={b[1]} c={NEG} R={420} n={3} />
      <Rings x={1530} y={560} t={t} at={b[2]} c={NEG} R={360} n={2} />
      <Sc x={1530} y={540} s={pop(t, b[2], 0.3)}><Big x={1530} y={580} s={t >= b[1] - 0.05 ? money(-n) : ""} size={120} c={NEG} /></Sc>
      <Lb x={1530} y={650} s="/ yr" size={36} c={W(0.8)} o={rp(t, b[3] - 0.1, 0.3)} />
    </g>
    <Reset x={1530} y={300} t={t} s={1} e={rp(t, 0, 0.6)} label={`$${F.apexListFee} / attempt`} />
    {t >= b[0] && <Rings x={1530} y={300} t={t} at={b[0]} c={NEG} R={200} n={2} />}
    <Link t={t} a={[1460, 330]} b={[X + 90, ZY + 40]} e={rp(t, b[4] - 0.4, 0.5)} curve={40} c={NEG} />
    <Pill x={1530} y={760} s="new attempts" bg={NEG} size={34} o={rp(t, b[4] - 0.1, 0.35)} />
  </Svg>;
};

// ── customer · POP: you → firm, money flows one way along the link; "trader" struck → "customer · with a chart".  b = [trader, customer, chart]
export const Customer09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const chartPts = Array.from({ length: 30 }, (_, i) => [1300 + i * 14, 470 - Math.sin(i * 0.7) * 30 - i * 2] as const);
  return <Svg>
    <Sc x={420} y={470} s={pop(t, 0, 0.3)}><circle cx={420} cy={470} r={110} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} /><Lb x={420} y={482} s="you" size={40} c="#fff" /></Sc>
    <circle cx={1500} cy={470} r={150} fill="rgba(4,9,13,0.6)" stroke={W(0.4)} strokeWidth={1.5} />
    <Lb x={1500} y={680} s="prop firm" size={32} c={W(0.8)} />
    <Link t={t} a={[540, 470]} b={[1340, 470]} e={rp(t, 0, 0.5)} c={NEG} dots={7} curve={-60} />
    {[0, 1, 2].map((k) => <Reset key={k} x={760 + k * 200} y={300} t={t + k * 0.5} s={0.55} e={rp(t, 0.1 + k * 0.15, 0.5)} />)}
    <g opacity={rp(t, b[2] - 0.1, 0.4)}><path d={path(chartPts)} fill="none" stroke={POS} strokeWidth={2.4} /></g>
    <Sc x={420} y={720} s={pop(t, 0)}><Pill x={420} y={720} s="trader" size={40} o={rp(t, 0, 0.3) * (1 - 0.5 * rp(t, b[1], 0.3))} /></Sc>
    <Strike t={t} at={b[0]} x={420} y={720} w={190} />
    <Sc x={960} y={800} s={pop(t, b[1], 0.4)}><Pill x={960} y={800} s="customer" bg={NEG} size={48} o={rp(t, b[1] - 0.1, 0.3)} /></Sc>
    <Lb x={1500} y={760} s="with a chart" size={32} c={W(0.85)} o={rp(t, b[2] - 0.1, 0.3)} />
  </Svg>;
};

// ── whyts · why does Topstep come out on top? its +$887 value, its $49 / mo reset, a "?" beside it.  b = [top]
export const WhyTs09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Pill x={700} y={260} s="Topstep" size={40} o={rp(t, 0, 0.3)} />
  <Big x={700} y={500} s={money(F.topstep, "+")} size={140} c={POS} o={rp(t, 0.1, 0.3)} />
  <Lb x={700} y={570} s="/ yr · 5 coin accounts" size={32} c={W(0.75)} o={rp(t, 0.3, 0.3)} />
  <Reset x={700} y={720} t={t} s={0.8} e={rp(t, 0.4, 0.6)} spin={30} />
  <Pill x={860} y={720} s={`$${SRC.topstep.monthly} / mo`} size={30} o={rp(t, 0.6, 0.3)} />
  <Link t={t} a={[1000, 460]} b={[1250, 440]} e={rp(t, 0.6, 0.5)} curve={-30} />
  <QMark t={t} x={1420} y={430} size={260} at={0.4} fs={false} />
  <Rings x={1420} y={430} t={t} at={b[0]} c={C.peach} R={300} n={2} />
</Svg>;

// ── onerule…k1235 · one coin account; three rows, each one changed rule (pill) linked to its bar (leftwards from $0) and value.
//    b = [asis, k59, fiftynine-land, break, buffer, k173, land173, barely, fee119, struck49, onetime-pill, k1235, land1235]
const RY = [400, 570, 740], ZX = 1440, KR = 640 / Math.abs(OR.withOneTimeFee);
export const OneRule09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const scan = rp(t, 0, 1.6, EIO); const rows = [
    { at: b[0], k: b[1], land: b[2], v: OR.asIs }, { at: b[4], k: b[5], land: b[6], v: OR.withBuffer }, { at: b[8], k: b[11], land: b[12], v: OR.withOneTimeFee }];
  const cur = rows.reduce((k, r, i) => (t >= r.at ? i : k), -1); const sx = shake(t, b[11], 18);
  return <Svg>
    {/* data scan sweeping the three rows */}
    {scan < 1 && <line x1={100} x2={1820} y1={lerp(300, 840, scan)} y2={lerp(300, 840, scan)} stroke={C.peach} strokeWidth={2} opacity={0.6 * (1 - scan)} />}
    <Coin x={200} y={170} t={t} r={46} />
    <PropPath t={t} x={560} y={175} w={480} h={150} vol={1.3} seed={21} e={rp(t, 0, 3)} walls={0.6} steps={120} o={0.8} />
    <Pill x={1300} y={170} s="change 1 rule" size={36} o={rp(t, 0.6, 0.35)} />
    <line x1={ZX} x2={ZX} y1={320} y2={820} stroke={W(0.55)} strokeWidth={1.5} opacity={rp(t, 0.3, 0.4)} />
    <Lb x={ZX} y={300} s="$0" size={28} c={W(0.6)} o={rp(t, 0.3, 0.4)} />
    {rows.map((r, i) => { if (t < r.at - 0.05) return null; const act = i === cur; const e = rp(t, r.k, 0.6, EIO); const w = Math.max(6, Math.abs(r.v) * KR) * e; const y = RY[i];
      const n = Math.round(count(t, r.k, Math.max(0.5, r.land - r.k), Math.abs(r.v)));
      return <g key={i} opacity={act ? 1 : 0.5}>
        <Link t={t} a={[480, y]} b={[ZX - w - 14, y]} e={rp(t, r.at + 0.2, 0.6)} c={W(0.45)} dots={3} />
        <rect x={ZX - w} y={y - 34} width={w} height={68} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={act ? 3 : 2} />
        <Sc x={ZX + 50} y={y} s={pop(t, r.land, 0.25)}><Big x={ZX + 40} y={y + 22} s={t >= r.k - 0.05 ? money(-n) : ""} size={act ? 64 : 52} c={NEG} a="start" /></Sc>
        {act && <Rings x={ZX - w} y={y} t={t} at={r.k} c={NEG} R={i === 2 ? 320 : 160} n={i === 2 ? 3 : 2} />}
      </g>; })}
    {/* rule pills */}
    <Sc x={300} y={RY[0]} s={pop(t, b[0])}><Pill x={300} y={RY[0]} s="as is" size={34} o={rp(t, b[0] - 0.1, 0.3) * (cur === 0 ? 1 : 0.5)} /></Sc>
    <Pill x={ZX - 280} y={RY[0] - 70} s="≈ break even" size={30} o={rp(t, b[3] - 0.1, 0.3) * (cur === 0 ? 1 : 0.5)} />
    <Sc x={300} y={RY[1]} s={pop(t, b[4])}><Pill x={300} y={RY[1]} s={`$${F.buffer.toLocaleString("en-US")} buffer`} size={34} o={rp(t, b[4] - 0.1, 0.3) * (cur === 1 ? 1 : 0.5)} /></Sc>
    <g opacity={rp(t, b[7] - 0.1, 0.4) * (cur === 1 ? 1 : 0.4)}>
      <path d={`M${ZX - 60},${RY[0] + 40} V${RY[1] - 40}`} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="4 6" />
      <Pill x={ZX - 330} y={(RY[0] + RY[1]) / 2 + 4} s="barely moves" size={30} />
    </g>
    <g transform={`translate(${sx},0)`}>
      <Pill x={300} y={RY[2]} s={`$${SRC.topstep.monthly} / mo`} size={34} o={rp(t, b[8] - 0.1, 0.3) * (1 - 0.6 * rp(t, b[10], 0.3))} />
      <Strike t={t} at={b[9]} x={300} y={RY[2]} w={210} />
      <Sc x={300} y={RY[2] + 70} s={pop(t, b[10], 0.4)}><Pill x={300} y={RY[2] + 70} s={`$${OR.oneTimeFee} one-time`} bg={GOLD} size={34} o={rp(t, b[10] - 0.1, 0.3)} /></Sc>
      <Reset x={110} y={RY[2] + 30} t={t} s={0.5} e={rp(t, b[8], 0.5)} />
    </g>
  </Svg>;
};

// ── fail / buy · a wild path at real risk: resets every few days; on "buy" the resets multiply along the bottom.  b = [fail, few, buy, lot]
export const Attempts09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const k = Math.floor(c01((t - b[2] + 0.2) / 2) * 12 + 1e-6);
  return <Svg>
    <PropPath t={t} x={960} y={420} w={1400} h={420} vol={2.3} seed={9} trail e={rp(t, 0, 3.2)} tgt="target" lim="limit" steps={300} />
    <Pill x={960} y={150} s="fail every few days" bg={NEG} size={36} o={rp(t, b[0] - 0.1, 0.3)} />
    {Array.from({ length: k }, (_, i) => <Reset key={i} x={300 + i * 120} y={790} t={t + i * 0.2} s={0.42} e={rp(t, b[2] - 0.2 + i * (2 / 12), 0.3)} spin={90} />)}
    <Link t={t} a={[960, 640]} b={[960, 735]} e={rp(t, b[2] - 0.2, 0.4)} c={NEG} />
    <Pill x={960} y={880} s="a lot of attempts" size={32} o={rp(t, b[3] - 0.1, 0.3)} />
  </Svg>;
};

// ── price · VERDICT: a beam tips toward the huge reset (next attempt) vs the small payout pill; ">" on "matters".  b = [matters, payout]
export const Price09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tilt = lerp(0, -9, rp(t, 0, 0.5, EIO)) + Math.sin(t * 1.6) * 0.6; const s = lerp(0.6, 1.9, rp(t, 0, 0.5, EIO));
  return <Svg>
    <g transform={`rotate(${-tilt} 960 640)`}>
      <line x1={420} x2={1500} y1={640} y2={640} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Reset x={560} y={640 - 60 * s - 10} t={t} s={s} />
      <circle cx={1360} cy={605} r={30} fill="none" stroke={POS} strokeWidth={2.5} />
      <Pill x={1360} y={530} s="payout" bg={POS} size={32} o={rp(t, b[1] - 0.6, 0.3)} />
    </g>
    <path d="M960,640 L920,720 H1000 Z" fill="none" stroke={W(0.7)} strokeWidth={2} />
    <Rings x={560} y={470} t={t} at={0} c={NEG} R={380} n={3} />
    <Lb x={560} y={800} s="price of next attempt" size={34} c="#fff" o={rp(t, 0.2, 0.4)} />
    <Sc x={960} y={360} s={pop(t, b[0], 0.5)}><Big x={960} y={400} s=">" size={150} c={C.peach} o={rp(t, b[0] - 0.1, 0.25)} /></Sc>
  </Svg>;
};

// ── ads / reset · the ad frame shows the payout (mint); the second ad frame is empty: the reset price, never shown (dashed, reverse spin).
//    b = [shows, reset, shown, price]
export const Ads09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const r = rp(t, b[1], 0.5, EIO);
  const Frame = (x: number, o: number, dash: boolean) => <g opacity={o}>
    <rect x={x - 330} y={250} width={660} height={460} rx={26} fill="rgba(4,9,13,0.55)" stroke={dash ? W(0.45) : "#fff"} strokeWidth={dash ? 1.6 : 2} strokeDasharray={dash ? "10 10" : undefined} />
    <rect x={x - 310} y={270} width={74} height={40} rx={8} fill="none" stroke={W(0.7)} strokeWidth={1.5} /><Lb x={x - 273} y={299} s="AD" size={28} c={W(0.85)} />
  </g>;
  return <Svg>
    {Frame(560, rp(t, 0, 0.4), false)}
    <Sc x={560} y={470} s={pop(t, b[0], 0.3)}><Pill x={560} y={470} s="PAYOUT" bg={POS} size={56} o={rp(t, 0.2, 0.3)} /></Sc>
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = (k / 6) * Math.PI * 2 + t * 0.6; return <circle key={k} cx={560 + Math.cos(a) * 230} cy={470 + Math.sin(a) * 150} r={7} fill={POS} opacity={0.7 * rp(t, 0.3, 0.4)} />; })}
    <Lb x={560} y={650} s="every ad" size={32} c={W(0.8)} o={rp(t, 0.1, 0.3)} />
    {Frame(1360, r, true)}
    <g opacity={r * 0.75}><Reset x={1360} y={450} t={t} s={1.1} e={r} spin={-140} /></g>
    <Lb x={1360} y={630} s="reset price" size={34} c="#fff" o={rp(t, b[3] - 0.1, 0.3)} />
    <Sc x={1360} y={800} s={pop(t, b[2], 0.4)}><Pill x={1360} y={800} s="never shown" bg={NEG} size={36} o={rp(t, b[2] - 0.1, 0.3)} /></Sc>
    <Link t={t} a={[900, 470]} b={[1020, 470]} e={r} c={W(0.5)} />
  </Svg>;
};

// ── fair · neutral: four firm pills, a ruled card "rules as published" with checks; prices flicker ("prices change").
//    b = [judgment, recommendation, public, written, change]
export const Fair09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const items = [{ s: "not a judgment", at: b[0] }, { s: "not a recommendation", at: b[1] }, { s: "rules as published", at: b[3] }, { s: "prices change", at: b[4] }];
  const ch = rp(t, b[4], 0.4); const PR = [`$${SRC.topstep.monthly} / mo`, "one-time fee", "one-time fee", `$${F.tptMonthly} / mo`];
  return <Svg>
    {FIRMS.map((f, i) => <g key={f} opacity={rp(t, i * 0.1, 0.4)}>
      <Pill x={FX[i]} y={190} s={f} size={f.length > 16 ? 28 : 30} />
      <g transform={`translate(0,${ch * Math.sin(t * 7 + i) * 6})`} opacity={0.55 + 0.45 * ch * (0.5 + 0.5 * Math.sin(t * 5 + i * 1.7))}>
        <Lb x={FX[i]} y={262} s={PR[i]} size={30} c={W(0.85)} /></g>
      <Link t={t} a={[FX[i], 290]} b={[960, 370]} e={rp(t, b[2] - 0.2 + i * 0.08, 0.5)} c={W(0.45)} curve={(i - 1.5) * 12} dots={3} />
    </g>)}
    <rect x={560} y={380} width={800} height={430} rx={26} fill="rgba(4,9,13,0.55)" stroke={W(0.3)} strokeWidth={1.4} opacity={rp(t, 0.2, 0.4)} />
    {items.map((it, i) => { const e = rp(t, it.at - 0.1, 0.35); const y = 470 + i * 100;
      return <g key={i} opacity={0.25 + 0.75 * e}>
        <circle cx={640} cy={y - 10} r={24} fill={e > 0.5 ? W(0.95) : "none"} stroke="#fff" strokeWidth={2} />
        {e > 0.5 && <path d={`M628,${y - 10} L637,${y - 1} L653,${y - 20}`} fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
        <Lb x={690} y={y} s={it.s} size={36} a="start" c="#fff" />
      </g>; })}
    <Reset x={1500} y={740} t={t} s={0.55} e={ch} spin={20} />
  </Svg>;
};

// ── hook · "but one real strategy did hold up": one mint path climbing (illustrative), a "?" at the end.  b = [strategy, hold]
export const Hook09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const R = rng(17); let v = 0; const pts = Array.from({ length: 90 }, (_, i) => { v += (R() - 0.42) * 14; return [260 + i * 11, 660 - v - i * 2.4] as const; });
  return <Svg>
    <Coin x={250} y={300} t={t} r={44} o={0.45} />
    <Glow d={path(pts)} c={POS} sw={2.6} e={rp(t, 0, 2.2, EIO)} />
    <Pill x={760} y={820} s="1 real strategy" size={36} o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={760} y={880 - 160} s="held up" bg={POS} size={34} o={rp(t, b[1] - 0.1, 0.3)} />
    <QMark t={t} x={1500} y={400} size={280} at={0.6} fs={false} />
  </Svg>;
};
