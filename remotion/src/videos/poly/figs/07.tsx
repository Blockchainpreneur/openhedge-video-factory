// POLY v1 · 07_war — TEST 4, suspect 1 (information): every war/strike/ceasefire/regime market that resolved YES (463) → wallets that bought ≥ $10K of YES
// at ≤ 30¢ in the last 48 h before close → 90 bets from 81 wallets; the biggest: "US strikes Iran by Feb 28, 2026?" (YES 22¢ / NO 78¢ → YES pays $1),
// two wallets $103,232 → $726,308 and $100,566 → $711,139 (frame values). "insiders?" — can't tell; nobody accused. Profiles: typical 71 markets, 5 % ≤ 5
// markets (burner), 56 % still profitable without the big bet. A public chain = a confession with a timestamp. "?".
// Every printed number is SRC (war*, iran, typMarkets, burnerPct, burnerMax, stillProfPct). The war-bet wallets are NEVER coral and never "insiders" without "?".
// No CSS/SVG filters.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, SRC, Pulse, Link, YesNo, GA, arc, Strike, fmtN, usd } from "../motifs";
import { QMark } from "../story";
import { XStrike, Check } from "../../exits1/figs/10";
import { WarNode } from "./08";

const br = (t: number, k = 0, a = 0.035) => 1 + a * Math.sin(t * 2.2 + k);
const I = SRC.iran;

// ── suspect 1 · "they know something" (SUSPECT 1) over a crosshair war node with a breathing lattice of bets; "the war bets" on "everybody".
// b = [bets, everybody]
export const WarBets: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, ev] = b; const cx = 960, cy = 480; const eB = rp(t, bt - 0.2, 0.6);
  return <Svg>
    <Lb x={960} y={110} s="SUSPECT 1" size={30} c={W(0.8)} o={rp(t, 0, 0.4)} />
    <Pill x={960} y={170} s="they know something" size={38} o={rp(t, 0.1, 0.4)} />
    <WarNode x={cx} y={cy} r={110} t={t} e={0.3 + 0.7 * eB} />
    {Array.from({ length: 70 }, (_, i) => { const rr = 150 + 26 * Math.sqrt(i + 0.5) * 2.2, a = i * GA + t * 0.05; const x = cx + Math.cos(a) * rr * 1.5, y = cy + Math.sin(a) * rr * 0.62;
      return <circle key={i} cx={x} cy={y} r={3.2} fill="#fff" opacity={(0.35 + 0.65 * eB) * c01(rp(t, i * 0.012, 0.3)) * (0.4 + 0.3 * Math.sin(t * 2.5 + i))} />; })}
    <Pulse x={cx} y={cy} t={t} at={bt} c={NEG} R={330} n={3} />
    <g opacity={rp(t, ev, 0.4)}><Pill x={cx} y={790} s="the war bets" bg={NEG} size={38} /></g>
  </Svg>;
};

// ── wars / n463 (data) · four category pills Link into a dashed ring (war · strike · ceasefire · regime), "ended YES" on "yes",
// then 463 radial markers + the counter start ON the cue and land on "sixty-three".  b = [war, strike, ceasefire, regime, yes, n463 cue, sixty]
export const WarRing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wr, sk, cf, rg, ys, cN, sx] = b; const cx = 960, cy = 460, R = 290; const land = Math.max(0.4, sx + 0.45 - cN);
  const n = Math.round(count(t, cN, land, SRC.warMarkets)); const done = t >= cN + land;
  const cats: [string, number, number, number][] = [["war", wr, 400, 250], ["strike", sk, 1520, 250], ["ceasefire", cf, 400, 680], ["regime", rg, 1520, 680]];
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.3)} strokeDasharray="2 8" />
    <TickRing x={cx} y={cy} r={R - 40} t={t} n={60} major={5} c={W(0.3)} o={0.6} spin={-3} />
    {Array.from({ length: n }, (_, i) => { const a = (i / SRC.warMarkets) * Math.PI * 2 - Math.PI / 2 + t * 0.03; const L = i % 10 === 0 ? 34 : 22;
      return <line key={i} x1={cx + Math.cos(a) * (R + 6)} y1={cy + Math.sin(a) * (R + 6)} x2={cx + Math.cos(a) * (R + 6 + L)} y2={cy + Math.sin(a) * (R + 6 + L)} stroke={NEG} strokeWidth={1.3} opacity={0.85} />; })}
    {cats.map(([s, at, x, y], k) => <g key={s}>
      <g opacity={rp(t, at - 0.1, 0.35)}><Pill x={x} y={y} s={s} size={36} /></g>
      <Link x1={x + (x < cx ? 110 : -110)} y1={y} x2={cx + (x < cx ? -1 : 1) * R * 0.72} y2={cy + (y < cy ? -1 : 1) * R * 0.72} t={t} at={at} d={0.45} c={W(0.6)} o={1 - 0.6 * rp(t, cN, 0.5)} />
    </g>)}
    <g opacity={rp(t, ys - 0.1, 0.4)}><Pill x={cx} y={cy - 110} s="ended YES" bg={POS} size={34} /></g>
    <g opacity={rp(t, cN - 0.1, 0.3)}>
      <Big x={cx} y={cy + 70} s={`${n}`} size={150} c={done ? "#fff" : W(0.85)} />
      <Lb x={cx} y={cy + 130} s="markets" size={36} c="#fff" />
    </g>
    <Pulse x={cx} y={cy} t={t} at={cN + land} c={NEG} R={320} n={2} />
  </Svg>;
};

// ── filt / c30 / h48 · three nested filter rings; candidate dots drift inward and most fade at each ring; the pills land on their words.
// b = [wallets, ten, thirty, forty-eight]
export const Filters3: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wl, ten, th, fe] = b; const cx = 700, cy = 460; const RS = [330, 225, 120]; const ats = [ten, th, fe];
  const labs = [`≥ $${SRC.warMinK}K YES`, `≤ ${SRC.warMaxC}¢`, `last ${SRC.warHours} h`]; const cols = [POS, C.peach, GOLD];
  const R = rng(463); const parts = Array.from({ length: 60 }, () => [R() * Math.PI * 2, R(), R()] as const);
  return <Svg>
    {RS.map((r, k) => { const e = rp(t, ats[k] - 0.2, 0.5, EIO); return <g key={k}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.22)} strokeDasharray="2 8" />
      {e > 0 && <Glow d={arc(cx, cy, r, 0, 0.999 * e)} c={cols[k]} sw={2.2} />}
      {k === 2 && <TickRing x={cx} y={cy} r={r - 24} t={t} n={SRC.warHours} major={12} c={GOLD} e={rp(t, fe, 0.6)} spin={0} />}
      <Link x1={cx + r * 0.72} y1={cy - r * 0.69 + k * 40} x2={1220} y2={240 + k * 210} t={t} at={ats[k]} d={0.45} c={cols[k]} />
      <g opacity={rp(t, ats[k], 0.35)}><Pill x={1440} y={240 + k * 210} s={labs[k]} bg={cols[k]} size={44} /></g>
    </g>; })}
    {t > wl - 0.2 && parts.map(([a, u, s], i) => { const life = ((t - wl) * 0.18 + u) % 1; const rr = lerp(420, 0, life); const lvl = rr < RS[2] ? 3 : rr < RS[1] ? 2 : rr < RS[0] ? 1 : 0;
      const pass = lvl === 0 || (s < (lvl === 1 ? 0.55 : lvl === 2 ? 0.3 : 0.14) && t > ats[lvl - 1]) || t < ats[lvl - 1];
      return pass ? <circle key={i} cx={cx + Math.cos(a + life) * rr} cy={cy + Math.sin(a + life) * rr} r={lvl === 3 ? 6 : 4} fill={lvl === 3 ? GOLD : "#fff"} opacity={0.75 * rp(t, wl - 0.2, 0.4)} /> : null; })}
    <g opacity={rp(t, wl, 0.4)}><Lb x={cx} y={cy + RS[0] + 70} s="wallets" size={34} c="#fff" /></g>
  </Svg>;
};

// ── unl / before · a 0¢ → $1 price arc with the unlikely band (≤ 30¢, no exact price), a big-money ring in it; a timeline to "close" with the 48 h
// bracket and the bet tick; YES flashes at the close on "happened".  b = [money, unlikely, shortly, happened]
export const Unlikely: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mn, un, sh, hp] = b; const gx = 500, gy = 600, gr = 280; const eM = rp(t, mn, 0.4, EZ); const tx0 = 1000, tx1 = 1740, ty = 600, wx = 1660, bx = 1280;
  const P = (f: number, r = gr) => [gx + Math.cos(Math.PI + f * Math.PI) * r, gy + Math.sin(Math.PI + f * Math.PI) * r] as const;
  const band = (() => { const a = P(0, gr), b2 = P(SRC.warMaxC / 100, gr); return `M${a[0]},${a[1]} A${gr},${gr} 0 0 1 ${b2[0]},${b2[1]}`; })();
  const [dx, dy] = P(0.15, gr);
  const eB = rp(t, sh, 0.5);
  return <Svg>
    <path d={`M${gx - gr},${gy} A${gr},${gr} 0 0 1 ${gx + gr},${gy}`} fill="none" stroke={W(0.45)} strokeWidth={2} />
    {Array.from({ length: 21 }, (_, k) => { const [x1, y1] = P(k / 20, gr - 10), [x2, y2] = P(k / 20, gr + (k % 5 ? 4 : 14)); return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.5)} strokeWidth={k % 5 ? 1 : 1.6} />; })}
    <Glow d={band} c={NEG} sw={5} e={rp(t, 0.1, 0.6)} />
    <Lb x={gx - gr} y={gy + 50} s="0¢" size={30} c={W(0.8)} />
    <Lb x={gx + gr} y={gy + 50} s="$1" size={30} c={W(0.8)} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={P(0.15, gr + 70)[0] - 30} y={P(0.15, gr + 70)[1]} s={`≤ ${SRC.warMaxC}¢`} size={34} c={NEG} /></g>
    <g opacity={eM}><circle cx={dx} cy={dy} r={14 + 6 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeWidth={2.6} /><circle cx={dx} cy={dy} r={7} fill="#fff" /></g>
    <g opacity={eM}><Lb x={gx} y={gy - 120} s="big money" size={36} c="#fff" /></g>
    <g opacity={rp(t, un, 0.4)}><Pill x={gx} y={gy - 30} s="unlikely" bg={NEG} size={36} /></g>
    <line x1={tx0} x2={tx1} y1={ty} y2={ty} stroke={W(0.55)} strokeWidth={1.5} />
    <line x1={wx} x2={wx} y1={ty + 20} y2={ty - 300} stroke={C.peach} strokeWidth={3} />
    <Lb x={wx} y={ty + 56} s="close" size={30} c={C.peach} />
    <path d={`M${bx},${ty + 90} V${ty + 104} H${wx} V${ty + 90}`} fill="none" stroke={GOLD} strokeWidth={2} opacity={rp(t, 0.3, 0.4)} />
    <Lb x={(bx + wx) / 2} y={ty + 150} s={`${SRC.warHours} h`} size={34} c={GOLD} o={rp(t, 0.3, 0.4)} />
    <g opacity={eB}><line x1={1560} x2={1560} y1={ty} y2={ty - 120} stroke="#fff" strokeWidth={2.4} /><circle cx={1560} cy={ty - 120} r={10} fill="#fff" /></g>
    <Link x1={dx + 30} y1={dy} x2={1550} y2={ty - 130} t={t} at={sh} d={0.5} c={W(0.7)} bend={-0.28} />
    {rp(t, hp, 0.3) > 0 && <g opacity={rp(t, hp, 0.3)}><Pill x={wx} y={ty - 350} s="YES" bg={POS} size={40} /></g>}
    <Pulse x={wx} y={ty - 150} t={t} at={hp} c={POS} R={200} n={2} />
  </Svg>;
};

// ── n90 / w81 · 90 bet dots (lattice) → Link (no bet↔wallet mapping) → 81 wallet nodes on a ring; both counts land on their spoken numbers.
// b = [ninety, eighty-one]
export const Bets90: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ni, ei] = b; const lx = 520, ly = 420, rx = 1360, ry = 430, rr = 240;
  const n9 = Math.round(count(t, 0, Math.max(0.35, ni + 0.4), SRC.warBets)); const n8 = Math.round(count(t, ei - 0.5, 0.9, SRC.warWallets)); const e8 = rp(t, ei - 0.5, 0.4);
  return <Svg>
    {Array.from({ length: n9 }, (_, i) => { const r = 19 * Math.sqrt(i + 0.5), a = i * GA + t * 0.05; return <circle key={i} cx={lx + Math.cos(a) * r} cy={ly + Math.sin(a) * r} r={5} fill="#fff" opacity={0.85} />; })}
    <TickRing x={lx} y={ly} r={210} t={t} n={SRC.warBets} major={10} c={W(0.4)} o={0.6} />
    <Big x={lx} y={780} s={`${n9}`} size={110} /><Lb x={lx + 110} y={780} s="bets" size={40} c="#fff" a="start" />
    <Link x1={lx + 240} y1={ly} x2={rx - rr - 30} y2={ry} t={t} at={ei - 0.6} d={0.5} c={W(0.7)} />
    <g opacity={e8}>
      {Array.from({ length: n8 }, (_, i) => { const a = (i / SRC.warWallets) * Math.PI * 2 - Math.PI / 2 - t * 0.04; return <circle key={i} cx={rx + Math.cos(a) * rr} cy={ry + Math.sin(a) * rr} r={8} fill="none" stroke={GOLD} strokeWidth={2} />; })}
      <Big x={rx} y={ry + 50} s={`${n8}`} size={140} c={GOLD} />
      <Lb x={rx} y={ry + 110} s="wallets" size={40} c="#fff" />
    </g>
    <Pulse x={rx} y={ry} t={t} at={ei + 0.4} c={GOLD} R={260} n={2} />
  </Svg>;
};

// ── iran · the market title pill, YES 22¢ / NO 78¢ tokens; "the biggest" bet lit gold in the 90 lattice Links into YES; a Feb 28 date ring.
// b = [us, iran, february]
export const IranCard: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [us, ir, fb] = b; const eY = rp(t, ir - 0.4, 0.5); const lx = 250, ly = 480; const dx = 1650, dy = 480; const eD = rp(t, fb, 0.6);
  return <Svg>
    <g opacity={rp(t, us - 0.2, 0.4)}><Pill x={960} y={180} s={I.title} size={40} /></g>
    <YesNo t={t} x={960} y={480} yes={I.yesC} no={I.noC} r={115} e={eY} />
    {Array.from({ length: SRC.warBets }, (_, i) => { const r = 11 * Math.sqrt(i + 0.5), a = i * GA + t * 0.05; return <circle key={i} cx={lx + Math.cos(a) * r} cy={ly + Math.sin(a) * r} r={i === 0 ? 9 : 3} fill={i === 0 ? GOLD : W(0.5)} opacity={i === 0 ? 1 : 0.6} />; })}
    <Lb x={lx} y={ly + 160} s="the biggest" size={32} c={GOLD} o={rp(t, 0, 0.4)} />
    <Link x1={lx + 20} y1={ly} x2={960 - 155 - 130} y2={480} t={t} at={0.2} d={0.5} c={GOLD} />
    <g opacity={eD}>
      <TickRing x={dx} y={dy} r={110} t={t} n={28} major={7} c={GOLD} e={eD} spin={0} />
      <Big x={dx} y={dy + 20} s="Feb 28" size={52} c={GOLD} />
      <Lb x={dx} y={dy + 60} s="2026" size={30} c={W(0.8)} />
    </g>
  </Svg>;
};

// ── two / back (cash) · YES resolves to $1 ON the cue; two gold wallets: in $103,232 / $100,566 (on "hundred") → back $726,308 / $711,139 racing from
// the cue to "hundred" (seven hundred …) and hold ≥ 1 s.  b = [hundred, back cue, seven-hundred]
export const IranWin: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hu, bk, th] = b; const land = Math.max(0.5, th + 0.15 - bk); const eI = rp(t, hu - 0.2, 0.4); const res = rp(t, bk, 0.5);
  const rows = I.bets.map((r, k) => ({ ...r, y: 600 + k * 170 }));
  return <Svg>
    <YesNo t={t} x={960} y={250} yes={I.yesC} no={I.noC} r={90} res={res} />
    <Pulse x={960 - 90 * 1.35} y={250} t={t} at={bk} c={POS} R={200} n={2} />
    <g opacity={rp(t, 0, 0.4)}><Lb x={300} y={480} s="2 wallets" size={34} c={GOLD} /></g>
    <g opacity={eI}><Lb x={700} y={480} s="in" size={30} c={W(0.75)} /></g>
    <g opacity={rp(t, bk, 0.4)}><Lb x={1400} y={480} s="back" size={30} c={POS} /></g>
    {rows.map((r, k) => { const v = count(t, bk, land, r.out, r.inn); const done = t >= bk + land; return <g key={k}>
      <circle cx={300} cy={r.y - 18} r={18 + 3 * Math.sin(t * 3 + k)} fill="none" stroke={GOLD} strokeWidth={2.6} /><circle cx={300} cy={r.y - 18} r={7} fill={GOLD} />
      <g opacity={eI}><Lb x={700} y={r.y} s={usd(r.inn)} size={56} c="#fff" w={300} /></g>
      <Link x1={900} y1={r.y - 18} x2={1180} y2={r.y - 18} t={t} at={bk} d={0.4} c={POS} />
      <g opacity={rp(t, bk, 0.3)}><Lb x={1400} y={r.y + 6} s={usd(v)} size={done ? 76 : 70} c={POS} w={400} /></g>
    </g>; })}
    <Pulse x={1400} y={620} t={t} at={bk + land} c={POS} R={260} n={2} />
  </Svg>;
};

/** a chain of thin ledger blocks with Link packets between them. */
const Chain: React.FC<{ t: number; x0: number; x1: number; y: number; n: number; e?: number; c?: string; o?: number }> = ({ t, x0, x1, y, n, e = 1, c = W(0.75), o = 1 }) => {
  const xs = Array.from({ length: n }, (_, k) => lerp(x0, x1, k / (n - 1)));
  return <g opacity={o}>{xs.map((x, k) => { const ek = c01(e * n - k); return <g key={k} opacity={ek}>
    <rect x={x - 70} y={y - 50} width={140} height={100} rx={14} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2} />
    {[0, 1, 2].map((r) => <line key={r} x1={x - 48} x2={x + (r === 2 ? 10 : 48)} y1={y - 22 + r * 22} y2={y - 22 + r * 22} stroke={W(0.4)} strokeWidth={1.4} />)}
    {k < n - 1 && <><line x1={x + 70} x2={xs[k + 1] - 70} y1={y} y2={y} stroke={c} strokeWidth={1.6} strokeDasharray="4 6" />
      <circle cx={lerp(x + 70, xs[k + 1] - 70, (t * 0.8 + k * 0.3) % 1)} cy={y} r={4.5} fill={c} /></>}
  </g>; })}</g>;
};

// ── ins / cant / nobody · "insiders?" over the chain; a lens sweeps the blocks with a "?" inside; "only the blockchain".  b = [cant, anybody, blockchain]
export const Insiders: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ct, an, bc] = b; const y = 520; const lx = lerp(400, 1520, 0.5 + 0.5 * Math.sin((t - ct) * 0.7 - Math.PI / 2)); const eL = rp(t, ct, 0.5);
  return <Svg>
    <g opacity={rp(t, 0, 0.35)}><Pill x={960} y={190} s="insiders?" size={52} /></g>
    {[700, 1220].map((x, k) => <g key={k} opacity={rp(t, 0.2, 0.4)}><circle cx={x} cy={190} r={18 + 3 * Math.sin(t * 3 + k)} fill="none" stroke={W(0.8)} strokeWidth={2.4} /><circle cx={x} cy={190} r={6} fill="#fff" /></g>)}
    <Chain t={t} x0={330} x1={1590} y={y} n={6} e={rp(t, 0, 1.0)} c={rp(t, bc, 0.4) > 0.5 ? "#fff" : W(0.7)} />
    {eL > 0 && <g opacity={eL}>
      <circle cx={lx} cy={y} r={120} fill="none" stroke={C.peach} strokeWidth={3} /><circle cx={lx} cy={y} r={132} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeWidth={10} />
      <line x1={lx + 85} y1={y + 85} x2={lx + 160} y2={y + 160} stroke={C.peach} strokeWidth={6} strokeLinecap="round" />
      <Lb x={lx} y={y + 32} s="?" size={96} c={C.peach} />
    </g>}
    <g opacity={rp(t, an, 0.4)}><Lb x={960} y={300} s="can't tell" size={36} c="#fff" /></g>
    <g opacity={rp(t, bc, 0.4)}><Pill x={960} y={760} s="only the blockchain" size={38} /></g>
  </Svg>;
};

// ── acc · 81 neutral wallet nodes on a ring (no colour, no marks), "nobody accused" in the centre.  b = [accused]
export const NobodyAcc: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ac] = b; const cx = 960, cy = 450, r = 300;
  return <Svg>
    {Array.from({ length: SRC.warWallets }, (_, i) => { const a = (i / SRC.warWallets) * Math.PI * 2 - Math.PI / 2 + t * 0.03; const e = rp(t, i * 0.008, 0.3);
      return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={8} fill="none" stroke={W(0.75)} strokeWidth={1.8} opacity={e} />; })}
    <TickRing x={cx} y={cy} r={r - 50} t={t} n={SRC.warWallets} major={9} c={W(0.3)} o={0.6} spin={-2} />
    <Pill x={cx} y={cy + 10} s="nobody accused" size={52} o={rp(t, 0.1, 0.4)} />
    <Lb x={cx} y={cy + 95} s={`${SRC.warWallets} wallets`} size={32} c={W(0.7)} o={rp(t, 0.4, 0.4)} />
    <Pulse x={cx} y={cy} t={t} at={ac} c={W(0.6)} R={340} n={2} />
  </Svg>;
};

// ── look / m71 · a lens Links one wallet out of the ring into a profile: 71 market dots orbit it, "71" counts from "typical" to "seventy-one".
// b = [look, typical, seventy-one, markets]
export const Profile71: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lk, ty, sv, mk] = b; const sx = 330, sy = 450, px = 1150, py = 450, pr = 280; const land = Math.max(0.4, sv + 0.4 - ty); const n = Math.round(count(t, ty, land, SRC.typMarkets));
  return <Svg>
    {Array.from({ length: SRC.warWallets }, (_, i) => { const a = (i / SRC.warWallets) * Math.PI * 2 + t * 0.03; return <circle key={i} cx={sx + Math.cos(a) * 160} cy={sy + Math.sin(a) * 160} r={4} fill="none" stroke={W(0.5)} strokeWidth={1.4} />; })}
    <circle cx={sx + 160} cy={sy} r={22} fill="none" stroke={C.peach} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <Link x1={sx + 185} y1={sy} x2={px - pr - 40} y2={py} t={t} at={0.2} d={0.6} c={C.peach} />
    <g opacity={rp(t, 0.5, 0.5)}><circle cx={px} cy={py} r={pr - 70} fill="none" stroke={W(0.25)} strokeDasharray="2 8" /></g>
    {Array.from({ length: n }, (_, i) => { const a = (i / SRC.typMarkets) * Math.PI * 2 - Math.PI / 2 + t * 0.05; return <circle key={i} cx={px + Math.cos(a) * pr} cy={py + Math.sin(a) * pr} r={6} fill="#fff" opacity={0.85} />; })}
    <g opacity={rp(t, lk - 0.3, 0.4)}><Pill x={px} y={110} s="typical wallet" size={34} /></g>
    {t >= ty - 0.1 && <Big x={px} y={py + 50} s={`${n}`} size={150} c={t >= ty + land ? "#fff" : W(0.85)} />}
    <g opacity={rp(t, mk - 0.2, 0.4)}><Lb x={px} y={py + 110} s="markets" size={40} c="#fff" /></g>
    <Pulse x={px} y={py} t={t} at={ty + land} c={W(0.7)} R={300} n={2} />
  </Svg>;
};

// ── p5 / burn · the 71 ring (dim) next to a 100-dot ring with 5 coral (to scale), "5%" lands on "percent", "≤ 5 markets", "burner".
// b = [percent, fewer, burner]
export const Burner: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pc, fw, bn] = b; const ax = 420, ay = 450, rx = 1280, ry = 450, rr = 250; const e5 = rp(t, pc - 0.2, 0.5);
  return <Svg>
    <g opacity={0.45}>
      {Array.from({ length: SRC.typMarkets }, (_, i) => { const a = (i / SRC.typMarkets) * Math.PI * 2 - Math.PI / 2 + t * 0.05; return <circle key={i} cx={ax + Math.cos(a) * 170} cy={ay + Math.sin(a) * 170} r={4.5} fill="#fff" />; })}
      <Big x={ax} y={ay + 30} s={`${SRC.typMarkets}`} size={90} /><Lb x={ax} y={ay + 80} s="typical" size={30} c="#fff" />
    </g>
    {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 - Math.PI / 2; const hot = i < SRC.burnerPct;
      return <circle key={i} cx={rx + Math.cos(a) * rr} cy={ry + Math.sin(a) * rr} r={hot ? 9 : 5} fill={hot && e5 > 0.5 ? C.peach : W(0.55)} opacity={rp(t, i * 0.004, 0.3)} />; })}
    <g opacity={e5}><Big x={rx} y={ry + 50} s={`${SRC.burnerPct}%`} size={140} c={C.peach} /></g>
    <g opacity={rp(t, fw, 0.4)}><Lb x={rx} y={ry + 110} s={`≤ ${SRC.burnerMax} markets`} size={36} c="#fff" /></g>
    <g opacity={rp(t, bn, 0.4)}><Pill x={rx} y={ry + rr + 80} s="burner?" bg={C.peach} size={36} /></g>
    <Pulse x={rx + Math.cos(-Math.PI / 2 + 0.15) * rr} y={ry + Math.sin(-Math.PI / 2 + 0.15) * rr} t={t} at={pc} c={C.peach} R={120} n={2} />
  </Svg>;
};

// ── p56 · the one big bet (gold dot) is struck out on "bet"; a ring arc sweeps to 56 % mint (rest dashed neutral), "56%" lands on "fifty-six".
// b = [bet, fifty-six, profitable]
export const P56: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, fs, pf] = b; const cx = 1220, cy = 450, r = 250; const sw = rp(t, fs - 0.6, 0.9, EIO); const v = Math.round(count(t, fs - 0.6, 0.9, SRC.stillProfPct));
  return <Svg>
    <g opacity={rp(t, 0, 0.4) * (1 - 0.5 * rp(t, bt + 0.4, 0.5))}>
      <circle cx={430} cy={450} r={60} fill="none" stroke={GOLD} strokeWidth={3} /><circle cx={430} cy={450} r={18} fill={GOLD} />
      <Lb x={430} y={580} s="the big bet" size={34} c={GOLD} />
    </g>
    <XStrike t={t} at={bt} x={430} y={450} s={70} />
    <Link x1={520} y1={450} x2={cx - r - 30} y2={cy} t={t} at={bt + 0.2} d={0.5} c={W(0.6)} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={2} strokeDasharray="3 8" />
    <TickRing x={cx} y={cy} r={r + 26} t={t} n={100} major={10} c={W(0.35)} o={0.6} spin={0} />
    {sw > 0 && <Glow d={arc(cx, cy, r, 0, (SRC.stillProfPct / 100) * sw)} c={POS} sw={5} />}
    {t >= fs - 0.6 && <Big x={cx} y={cy + 50} s={`${v}%`} size={140} c={POS} />}
    <g opacity={rp(t, pf - 0.2, 0.4)}><Lb x={cx} y={cy + 110} s="still profitable" size={36} c="#fff" /></g>
    <Pulse x={cx} y={cy} t={t} at={fs + 0.3} c={POS} R={280} n={2} />
  </Svg>;
};

// ── deg · a wallet node in its 71-tick ring; pills "regular" · "active" · "slightly degenerate" land on their words; one gold dot pops with ✓ on "right".
// b = [regular, active, slightly, big, right]
export const Degen: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rg, ac, sl, bg, rt] = b; const cx = 960, cy = 450; const eG = rp(t, bg - 0.2, 0.5, EZ);
  return <Svg>
    <circle cx={cx} cy={cy} r={80} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} /><circle cx={cx} cy={cy} r={12} fill="#fff" />
    <TickRing x={cx} y={cy} r={150} t={t} n={SRC.typMarkets} major={71} c={W(0.5)} o={0.8} />
    {([["regular", rg, 480, 270], ["active", ac, 1440, 270], ["slightly degenerate", sl, 960, 780]] as [string, number, number, number][]).map(([s, at, x, y]) => <g key={s}>
      <Link x1={cx + (x - cx) * 0.22} y1={cy + (y - cy) * 0.36} x2={x + (x < cx ? 60 : x > cx ? -60 : 0)} y2={y + (y < cy ? 34 : -34)} t={t} at={at - 0.1} d={0.4} c={W(0.5)} packet={false} />
      <g opacity={rp(t, at - 0.1, 0.35)}><Pill x={x} y={y} s={s} size={40} /></g>
    </g>)}
    <g opacity={eG} transform={`translate(${lerp(cx, 1420, eG)},${lerp(cy, 560, eG)})`}><circle r={26} fill="none" stroke={GOLD} strokeWidth={3} /><circle r={10} fill={GOLD} /></g>
    <Check e={rp(t, rt, 0.4, EZ)} x={1480} y={510} r={30} />
    <g opacity={rp(t, rt, 0.4)}><Lb x={1420} y={640} s="one big one" size={32} c={GOLD} /></g>
  </Svg>;
};

// ── conf · a "classified" document glyph (a generic node, no wallet of this act) Links into a public chain watched by many eyes (dots); "worst place".
// b = [classified, public, worst]
export const Confess: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cl, pb, ws] = b; const dx = 360, dy = 450; const eC = rp(t, cl - 0.3, 0.5); const eP = rp(t, pb, 0.6);
  return <Svg>
    <g opacity={eC} transform={`translate(${dx},${dy}) scale(${br(t)})`}>
      <rect x={-90} y={-120} width={180} height={240} rx={14} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} />
      {[0, 1, 2, 3].map((r) => <line key={r} x1={-60} x2={60} y1={-60 + r * 34} y2={-60 + r * 34} stroke={W(0.4)} strokeWidth={1.4} />)}
      <line x1={-70} y1={70} x2={70} y2={-90} stroke={C.peach} strokeWidth={2} opacity={0.6} />
    </g>
    <g opacity={eC}><Pill x={dx} y={dy + 190} s="classified" size={36} /></g>
    <Chain t={t} x0={880} x1={1640} y={450} n={4} e={rp(t, 0.3, 0.8)} />
    <Link x1={dx + 110} y1={dy} x2={810} y2={450} t={t} at={pb - 0.2} d={0.5} c={W(0.7)} />
    {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2 + t * 0.12; const x = 1260 + Math.cos(a) * 470, y = 450 + Math.sin(a) * 230;
      return <circle key={i} cx={x} cy={y} r={3.5} fill="#fff" opacity={eP * (0.4 + 0.4 * Math.sin(t * 3 + i))} />; })}
    <g opacity={eP}><Pill x={1260} y={160} s="public" size={38} /></g>
    <g opacity={rp(t, ws, 0.4)}><Pill x={1260} y={760} s="worst place" bg={NEG} size={38} /></g>
    <Pulse x={1260} y={450} t={t} at={ws} c={NEG} R={300} n={2} />
  </Svg>;
};

/** small ticking dial (a timestamp without invented digits). */
const Dial: React.FC<{ x: number; y: number; r: number; t: number; c?: string }> = ({ x, y, r, t, c = "#fff" }) => { const a = t * 6 - Math.PI / 2, a2 = t * 0.5 - Math.PI / 2;
  return <g>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={c} spin={0} />
    <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.85} y2={y + Math.sin(a) * r * 0.85} stroke={NEG} strokeWidth={2.2} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(a2) * r * 0.55} y2={y + Math.sin(a2) * r * 0.55} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill={c} />
  </g>; };

// ── stamp (stamp) · a ledger row (wallet · YES · $ · time dial) and a seal ring slams onto the time field ON the cue: "timestamp"; "confession" pill.
// b = [confession, timestamp]
export const Stamp: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cf, ts] = b; const y = 450; const s = t < 0.28 ? lerp(1.8, 1, EIO(c01(t / 0.28))) : 1 + 0.04 * Math.exp(-(t - 0.28) * 6) * Math.sin((t - 0.28) * 30); const sx = 1380;
  const fields: [string, number, number][] = [["wallet", 420, 200], ["YES", 720, 140], ["$", 960, 140]];
  return <Svg>
    <rect x={260} y={y - 90} width={1400} height={180} rx={24} fill="rgba(4,9,13,0.45)" stroke={W(0.6)} strokeWidth={2} />
    {fields.map(([l, x, w]) => <g key={l}>
      <rect x={x - w / 2} y={y - 50} width={w} height={100} rx={14} fill="none" stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="5 7" />
      <Lb x={x} y={y + 14} s={l} size={l === "$" ? 44 : 34} c={l === "YES" ? POS : W(0.8)} />
    </g>)}
    <Dial x={sx} y={y} r={62} t={t + 3} />
    <g opacity={c01(t / 0.12)} transform={`translate(${sx},${y}) scale(${s}) rotate(-8)`}>
      <circle r={170} fill="none" stroke={C.peach} strokeWidth={4} />
      <circle r={150} fill="none" stroke={C.peach} strokeWidth={1.5} strokeDasharray="3 6" />
      {Array.from({ length: 72 }, (_, k) => { const a = (k / 72) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 172} y1={Math.sin(a) * 172} x2={Math.cos(a) * (k % 6 ? 180 : 190)} y2={Math.sin(a) * (k % 6 ? 180 : 190)} stroke={C.peach} strokeWidth={1.4} />; })}
      <text y={-96} textAnchor="middle" fill={C.peach} fontSize={36} fontFamily="Geist, sans-serif" letterSpacing="0.12em">TIMESTAMP</text>
    </g>
    {t > 0.25 && [0, 1].map((k) => { const ph = ((t - 0.25) * 0.8 + k / 2) % 1; return <circle key={k} cx={sx} cy={y} r={190 + ph * 220} fill="none" stroke={C.peach} strokeOpacity={0.4 * (1 - ph)} strokeWidth={2} />; })}
    <g opacity={rp(t, cf - 0.1, 0.4)}><Pill x={760} y={y - 200} s="confession" size={44} /></g>
    <g opacity={rp(t, ts, 0.4)}><Lb x={760} y={y + 190} s="public · forever" size={32} c={W(0.75)} /></g>
  </Svg>;
};

// ── use · "Still." — a timeline: big money just before the "news" wall; mint flash at the news.  b = [big, before, news]
export const BeforeNews: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bg, bf, nw] = b; const tx0 = 260, tx1 = 1700, ty = 600, wx = 1420, bx = 1260; const eB = rp(t, bg - 0.2, 0.5, EZ);
  return <Svg>
    <line x1={tx0} x2={tx1} y1={ty} y2={ty} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: 30 }, (_, k) => <line key={k} x1={lerp(tx0, tx1, k / 29)} x2={lerp(tx0, tx1, k / 29)} y1={ty} y2={ty + (k % 5 ? 10 : 20)} stroke={W(0.4)} />)}
    <line x1={wx} x2={wx} y1={ty + 20} y2={lerp(ty, 240, rp(t, nw - 0.3, 0.5, EIO))} stroke={C.peach} strokeWidth={3} />
    <g opacity={rp(t, nw, 0.4)}><Pill x={wx} y={200} s="the news" bg={C.peach} size={40} /></g>
    <g opacity={eB} transform={`translate(${bx},${ty - 150})`}><circle r={46 * eB} fill="none" stroke="#fff" strokeWidth={3} /><circle r={14} fill="#fff" /></g>
    <line x1={bx} x2={bx} y1={ty} y2={ty - 100} stroke="#fff" strokeWidth={2} opacity={eB} />
    <g opacity={eB}><Pill x={bx - 200} y={ty - 280} s="big money" size={40} /></g>
    <path d={`M${bx},${ty + 70} V${ty + 84} H${wx} V${ty + 70}`} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={rp(t, bf, 0.4)} />
    <Lb x={(bx + wx) / 2} y={ty + 130} s="right before" size={34} c={GOLD} o={rp(t, bf, 0.4)} />
    <Pulse x={wx} y={ty - 150} t={t} at={nw} c={C.peach} R={240} n={2} />
    <Lb x={520} y={ty - 150} s="?" size={120} c={C.peach} o={0.5 * rp(t, 0, 0.5)} />
  </Svg>;
};

// ── trade · "Could you trade it?" — "?" full screen with a "trade it?" pill under it.
export const TradeIt: React.FC<{ t: number }> = ({ t }) => <>
  <QMark t={t} y={430} size={320} />
  <Svg><Pill x={960} y={800} s="trade it?" size={40} o={rp(t, 0.2, 0.4)} /></Svg>
</>;
