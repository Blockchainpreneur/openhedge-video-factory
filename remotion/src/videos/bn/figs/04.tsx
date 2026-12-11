// BN v1 · 04_real — Test 1: are his numbers real? Rules → code; the data timeline (futures Jan 2020 → Oct 2026, Bitcoin 2017 →, silver none, his 2015–2019 unchecked);
// costs ($4.50 round trip, 1 tick per fill, rolls); Nasdaq 47 trades, 55.3% winners, PF 1.88 = his portfolio's; Bitcoin 67 vs 66; one account: $100,000 → $684,862,
// 33.5%/yr, max drawdown 27.7%, 2022 the only losing year −16.6%; all checked; "?".
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, Glow, dr, path, fm, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { MoneyRing } from "./01";
import { SRC } from "../data";

const PHI = 2.39996323;
const Check = (p: { x: number; y: number; e: number; s?: number }) => p.e <= 0 ? null : <g transform={`translate(${p.x},${p.y}) scale(${(p.s ?? 1) * p.e})`}>
  <circle r={22} fill={POS} /><path d="M-10,1 L-3,8 L11,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ── code · the five rules (left) become code (right): "</>" draws on "coded", each rule gets a check on "every"; the description frame on "description".
const RULES = ["20-day high", "2 ATR stop", "10-day low", "long only", "2% risk"];
export const Code04: React.FC<{ t: number; bCoded: number; bEvery: number; bDesc: number }> = ({ t, bCoded, bEvery, bDesc }) => {
  const cd = rp(t, bCoded, 0.7); const ds = rp(t, bDesc, 0.6);
  return <Svg>
    {dr("M220,170 H860 V800 H220 Z", ds, W(0.6), 1.8)}
    <g opacity={ds}><Pill x={540} y={170} s="his description" size={28} /></g>
    {RULES.map((r, i) => { const y = 270 + i * 118; const e = rp(t, i * 0.1, 0.4); const ck = rp(t, bEvery + i * 0.22, 0.35);
      return <g key={r} opacity={e}>
        <circle cx={300} cy={y} r={30} fill="none" stroke={i === 1 ? NEG : i === 2 || i === 3 ? POS : GOLD} strokeWidth={2} />
        <Lb x={360} y={y + 10} s={r} size={34} c="#fff" a="start" />
        {ck > 0 && dr(`M800,${y} C1000,${y} 1080,470 1200,470`, ck, POS, 1.4, { strokeDasharray: "3 7", strokeOpacity: 0.6 })}
        <Check x={300} y={y} e={ck} s={1.1} />
      </g>; })}
    <TickRing x={1420} y={470} r={240} t={t} n={100} major={10} o={0.55} e={cd} />
    <g opacity={cd}><text x={1420} y={520} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={150}>{"</>"}</text></g>
    <Rings x={1420} y={470} t={t} at={bCoded} c={POS} R={320} n={3} />
  </Svg>;
};

// ── data / btc / gap / unchk · the data timeline 2015 → 2026 (rows: futures, Bitcoin, silver, his test).
const X = (yr: number) => 440 + ((yr - 2015) / 12) * 1320; const ROWS = [250, 400, 550, 700];
const Hatch = (p: { x0: number; x1: number; y: number; e: number; c?: string }) => p.e <= 0 ? null : <g opacity={p.e}>
  <rect x={p.x0} y={p.y - 22} width={(p.x1 - p.x0) * p.e} height={44} fill="none" stroke={p.c ?? NEG} strokeWidth={1.6} strokeDasharray="5 5" />
  {Array.from({ length: Math.floor(((p.x1 - p.x0) * p.e) / 22) }, (_, k) => <line key={k} x1={p.x0 + k * 22} x2={p.x0 + k * 22 + 22} y1={p.y + 22} y2={p.y - 22} stroke={p.c ?? NEG} strokeOpacity={0.6} strokeWidth={1.4} />)}
</g>;
const Bar = (p: { a: number; b: number; y: number; e: number; c: string }) => p.e <= 0 ? null : <g>
  <Glow d={`M${X(p.a)},${p.y} L${lerp(X(p.a), X(p.b), p.e)},${p.y}`} c={p.c} sw={6} />
  <circle cx={X(p.a)} cy={p.y} r={8} fill={p.c} /><circle cx={lerp(X(p.a), X(p.b), p.e)} cy={p.y} r={8} fill={p.c} /></g>;
export const Timeline04: React.FC<{ t: number; bMin: number; bFut: number; bJan: number; bOct: number; bBtc: number; bBin: number; b17: number; bSil: number; bBefore: number; bHis: number; bFive: number; bUn: number }> =
  ({ t, bMin, bFut, bJan, bOct, bBtc, bBin, b17, bSil, bBefore, bHis, bFive, bUn }) => {
  const fut = rp(t, bJan, Math.max(0.4, bOct - bJan + 0.4), EIO); const btc = rp(t, b17, 0.8, EIO); const his = rp(t, bHis, 0.9, EIO);
  const lab = (i: number, s: string, at: number, c = "#fff") => <g opacity={rp(t, at, 0.4)}><Lb x={400} y={ROWS[i] + 10} s={s} size={32} c={c} a="end" /></g>;
  return <>
    <Svg>
      <line x1={X(2015)} x2={X(2027)} y1={800} y2={800} stroke={W(0.4)} strokeWidth={1.4} />
      {Array.from({ length: 12 }, (_, k) => <g key={k}><line x1={X(2015 + k)} x2={X(2015 + k)} y1={790} y2={810} stroke={W(0.5)} />
        <Lb x={X(2015 + k + 0.5)} y={846} s={`${2015 + k}`} size={26} o={0.75} />
        <line x1={X(2015 + k)} x2={X(2015 + k)} y1={190} y2={780} stroke={W(0.05)} /></g>)}
      <g opacity={rp(t, bMin, 0.4)}><Pill x={960} y={140} s="1-minute data" size={30} /></g>
      {lab(0, "futures", bFut)}
      <Bar a={2020} b={2026.75} y={ROWS[0]} e={fut} c={W(0.92)} />
      <g opacity={rp(t, bJan, 0.4)}><Lb x={X(2020)} y={ROWS[0] - 40} s="Jan 2020" size={28} c={GOLD} /></g>
      <g opacity={rp(t, bOct, 0.4)}><Lb x={X(2026.75)} y={ROWS[0] - 40} s="Oct 2026" size={28} c={GOLD} /></g>
      {lab(1, "Bitcoin", bBtc, "#F7B267")}
      <Bar a={2017} b={2026.75} y={ROWS[1]} e={btc} c="#F7B267" />
      <g opacity={rp(t, b17, 0.4)}><Lb x={X(2017)} y={ROWS[1] - 40} s="2017" size={28} c={GOLD} /></g>
      {lab(2, "silver", bSil, W(0.8))}
      {rp(t, bSil, 0.4) > 0 && <g opacity={rp(t, bSil, 0.4)}><line x1={X(2015)} x2={X(2026.75)} y1={ROWS[2]} y2={ROWS[2]} stroke={W(0.3)} strokeDasharray="3 9" strokeWidth={2} />
        <Pill x={X(2021)} y={ROWS[2]} s="no data" bg={NEG} size={30} /></g>}
      <Hatch x0={X(2015)} x1={X(2020)} y={ROWS[0]} e={rp(t, bBefore, 0.6)} />
      <g opacity={rp(t, bBefore + 0.3, 0.4)}><Lb x={X(2017.5)} y={ROWS[0] + 12} s="none" size={28} c={NEG} /></g>
      {lab(3, "his test", bHis, C.peach)}
      <Bar a={2015} b={2026.75} y={ROWS[3]} e={his} c={C.peach} />
      <Hatch x0={X(2015)} x1={X(2020)} y={ROWS[3]} e={rp(t, bUn, 0.6)} />
      {rp(t, bFive, 0.4) > 0 && <g opacity={rp(t, bFive, 0.4)}>
        <line x1={X(2015)} x2={X(2020)} y1={ROWS[3] + 50} y2={ROWS[3] + 50} stroke={NEG} strokeWidth={2} />
        <line x1={X(2015)} x2={X(2015)} y1={ROWS[3] + 40} y2={ROWS[3] + 60} stroke={NEG} strokeWidth={2} /><line x1={X(2020)} x2={X(2020)} y1={ROWS[3] + 40} y2={ROWS[3] + 60} stroke={NEG} strokeWidth={2} />
        <Lb x={X(2017.5)} y={ROWS[3] - 40} s="5 years" size={28} c={NEG} /></g>}
      <g opacity={rp(t, bUn, 0.4)}><Pill x={X(2017.5)} y={ROWS[3] + 92} s="unchecked" bg={NEG} size={28} /></g>
    </Svg>
    <LogoAt slug="cme-group" t={t} at={bFut} x={1640} y={150} h={44} />
    <LogoAt slug="binance" t={t} at={bBin} x={X(2021.9)} y={ROWS[1] - 48} h={40} />
  </>;
};

// ── costs / roll · three cost glyphs: $4.50 per round trip (a loop arrow), 1 tick of slippage on every fill (a tick ladder), the roll (contract segments with coral jumps).
export const Costs04: React.FC<{ t: number; bFour: number; bRound: number; bTick: number; bFill: number; bRoll: number; bRolling: number }> = ({ t, bFour, bRound, bTick, bFill, bRoll, bRolling }) => {
  const f4 = rp(t, bFour, 0.4); const rd = rp(t, bRound, 0.8, EIO); const tk = rp(t, bTick, 0.5); const fl = rp(t, bFill, 0.6); const ro = rp(t, bRoll, 0.5); const rl = rp(t, bRolling, 0.8);
  const cx1 = 400, cx2 = 960, cx3 = 1520, cy = 430;
  return <Svg>
    {f4 > 0 && <g opacity={f4}>
      <TickRing x={cx1} y={cy} r={190} t={t} n={72} major={6} o={0.5} e={f4} />
      <Big x={cx1} y={cy + 30} s={`$${SRC.data.commission.toFixed(2)}`} size={96} />
      {rd > 0 && <g>{dr(`M${cx1 - 150},${cy - 60} A160,160 0 1 1 ${cx1 - 160},${cy + 10}`, rd, NEG, 2.4)}
        <path d={`M${cx1 - 176},${cy - 10} L${cx1 - 160},${cy + 14} L${cx1 - 140},${cy - 6}`} fill="none" stroke={NEG} strokeWidth={2.4} opacity={c01(rd * 3 - 2)} /></g>}
      <g opacity={rd}><Lb x={cx1} y={cy + 270} s="per round trip" size={30} c={NEG} /></g>
    </g>}
    {tk > 0 && <g opacity={tk}>
      {Array.from({ length: 7 }, (_, k) => <line key={k} x1={cx2 - 120} x2={cx2 + 120} y1={cy - 150 + k * 50} y2={cy - 150 + k * 50} stroke={W(k === 3 ? 0.7 : 0.25)} strokeWidth={k === 3 ? 2 : 1.2} />)}
      <circle cx={cx2 - 40} cy={cy} r={10} fill="none" stroke="#fff" strokeWidth={2.4} />
      <circle cx={cx2 + 40} cy={lerp(cy, cy - 50, rp(t, bTick + 0.2, 0.4))} r={10} fill={NEG} />
      <path d={`M${cx2 + 70},${cy} L${cx2 + 70},${cy - 46}`} stroke={NEG} strokeWidth={2} opacity={rp(t, bTick + 0.4, 0.3)} />
      <Lb x={cx2} y={cy - 190} s="1 tick" size={34} c={NEG} />
      {fl > 0 && [0, 1, 2].map((k) => <g key={k} opacity={fl}><circle cx={cx2 - 60 + k * 60} cy={cy + 200} r={9} fill={NEG} opacity={c01(fl * 3 - k)} /></g>)}
      <g opacity={fl}><Lb x={cx2} y={cy + 270} s="every fill" size={30} c={NEG} /></g>
    </g>}
    {ro > 0 && <g opacity={ro}>
      {[0, 1, 2, 3].map((k) => { const J = 30 * rl; const x0 = cx3 - 200 + k * 100; const y0 = cy + 60 - k * 30 + k * J;
        return <g key={k}><line x1={x0 + 4} x2={x0 + 96} y1={y0} y2={y0 - 30} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
          {k > 0 && rl > 0 && <line x1={x0} x2={x0} y1={y0 - J} y2={y0} stroke={NEG} strokeWidth={3} strokeLinecap="round" />}</g>; })}
      <TickRing x={cx3} y={cy} r={190} t={t} n={72} major={6} o={0.4} />
      <Lb x={cx3} y={cy + 270} s="contract roll" size={30} c={NEG} />
    </g>}
  </Svg>;
};

// ── nq → pf · Nasdaq: 47 trades as a golden-angle dot disc; 26 of them (55.3%) turn mint on "fifty-five"; PF = Σ wins ÷ Σ losses as a mint/coral ring split 1.88 : 1, lands on "eight".
const WIN = (() => { const R = rng(47); const idx = Array.from({ length: 47 }, (_, i) => i).sort(() => R() - 0.5); const s = new Set(idx.slice(0, 26)); return Array.from({ length: 47 }, (_, i) => s.has(i)); })();
export const Nq04: React.FC<{ t: number; b47: number; bWin: number; bPF: number; bLand: number }> = ({ t, b47, bWin, bPF, bLand }) => {
  const cx = 620, cy = 470; const n = Math.round(47 * rp(t, b47 - 0.3, 0.7)); const wn = rp(t, bWin, 0.6); const pf = rp(t, bPF, 0.8, EIO); const frac = SRC.nq.pf / (SRC.nq.pf + 1);
  const pfv = SRC.nq.pf; const R = 290;
  const arc = (a0: number, a1: number) => { const p = (a: number) => `${(cx + Math.cos(a) * R).toFixed(1)},${(cy + Math.sin(a) * R).toFixed(1)}`; return `M${p(a0)} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`; };
  const A0 = -Math.PI / 2;
  return <>
    <Svg>
      <TickRing x={cx} y={cy} r={R + 30} t={t} n={94} major={2} o={0.35} />
      {Array.from({ length: n }, (_, i) => { const r = Math.sqrt(i + 0.5) * 33, a = i * PHI; const isW = WIN[i];
        return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={11} fill={wn > 0 ? (isW ? POS : NEG) : W(0.8)} fillOpacity={wn > 0 ? 0.5 + 0.5 * wn : 0.8} />; })}
      {pf > 0 && <g><Glow d={arc(A0, A0 + Math.PI * 2 * frac * pf)} c={POS} sw={4} />{pf > 0.6 && <Glow d={arc(A0 + Math.PI * 2 * frac + 0.03, A0 + Math.PI * 2 * frac + 0.03 + (Math.PI * 2 * (1 - frac) - 0.06) * c01((pf - 0.6) / 0.4))} c={NEG} sw={4} />}</g>}
      <g opacity={rp(t, b47, 0.3)}><Big x={1400} y={300} s={`${SRC.nq.trades}`} size={110} /><Lb x={1400} y={350} s="trades" size={30} /></g>
      <g opacity={wn}><Big x={1400} y={520} s={`${SRC.nq.win}%`} size={110} c={POS} /><Lb x={1400} y={570} s="winners" size={30} c={POS} /></g>
      <g opacity={pf}><g opacity={rp(t, bLand - 0.6, 0.3)}><Big x={1400} y={740} s={pfv.toFixed(2)} size={110} c={t >= bLand ? GOLD : "#fff"} /></g><Lb x={1400} y={790} s="Σ wins ÷ Σ losses" size={30} /></g>
      <Rings x={1400} y={710} t={t} at={bLand} c={GOLD} R={220} n={2} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={0.25} x={cx} y={110} h={52} />
  </>;
};

// ── same → lol · his whole-portfolio PF = 1.88 = my Nasdaq PF: "=" on "exact", right ring on "whole"; the two rings slide into one on "statistics", gold rings on "humor".
export const Same04: React.FC<{ t: number; bExact: number; bWhole: number; bStat: number; bHumor: number }> = ({ t, bExact, bWhole, bStat, bHumor }) => {
  const m = rp(t, bStat, 1.4, EIO); const lx = lerp(620, 960, m), rx = lerp(1300, 960, m); const wh = rp(t, bWhole, 0.4);
  const ring = (x: number, s: string, c: string, o: number) => <g opacity={o}>
    <TickRing x={x} y={440} r={230} t={t} n={96} major={8} c={c} o={0.5} />
    <circle cx={x} cy={440} r={200} fill="none" stroke={c} strokeWidth={2.4} />
    <Big x={x} y={480} s={SRC.nq.pf.toFixed(2)} size={130} c={c} />
    <Lb x={x} y={x < 960 || m > 0.9 ? 740 : 740} s={s} size={30} c={c} o={1 - m} />
  </g>;
  return <Svg>
    {ring(lx, "Nasdaq · my test", POS, 1)}
    {ring(rx, "his whole portfolio", GOLD, 0.4 + 0.6 * wh)}
    <g opacity={rp(t, bExact, 0.4) * (1 - m)}><Big x={960} y={490} s="=" size={130} c="#fff" /></g>
    <g opacity={m}><Lb x={960} y={760} s="exact match" size={34} c={GOLD} /></g>
    <Rings x={960} y={440} t={t} at={bHumor} c={GOLD} R={360} n={3} />
  </Svg>;
};

// ── bt → his · Bitcoin: my 67 trades (row 1) vs his 66 (row 2); the one extra dot pulses gold "+1".
export const Btc04: React.FC<{ t: number; b67: number; b66: number }> = ({ t, b67, b66 }) => {
  const row = (n: number, y: number, at: number, c: string) => Array.from({ length: n }, (_, i) => { const a = rp(t, at - 0.2 + i * 0.012, 0.25); return a > 0 && <circle key={i} cx={250 + i * 19} cy={y} r={6.5 * a} fill={c} />; });
  const ex = rp(t, b66 + 0.5, 0.4);
  return <>
    <Svg>
      <Lb x={250} y={380} s="my test" size={30} c={POS} a="start" o={rp(t, b67 - 0.2, 0.3)} />
      {row(SRC.btc.trades, 430, b67, POS)}
      <g opacity={rp(t, b67, 0.3)}><Big x={1720} y={465} s={`${SRC.btc.trades}`} size={100} c={POS} /></g>
      <Lb x={250} y={580} s="his test" size={30} c={C.peach} a="start" o={rp(t, b66 - 0.2, 0.3)} />
      {row(SRC.btc.his, 630, b66, C.peach)}
      <g opacity={rp(t, b66, 0.3)}><Big x={1720} y={665} s={`${SRC.btc.his}`} size={100} c={C.peach} /></g>
      {ex > 0 && <g opacity={ex}><circle cx={250 + 66 * 19} cy={430} r={16} fill="none" stroke={GOLD} strokeWidth={2.4} /><Pill x={250 + 66 * 19} y={340} s="+1" bg={GOLD} size={30} />
        <circle cx={250 + 66 * 19} cy={630} r={8} fill="none" stroke={W(0.5)} strokeDasharray="2 3" /></g>}
      <Rings x={250 + 66 * 19} y={430} t={t} at={b66 + 0.5} c={GOLD} R={120} n={2} />
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={0.1} x={960} y={190} h={80} />
  </>;
};

// ── acct · four market rings land on their words and flow into one account ring on "one"; 2% slice on "two".
const MK4 = ["S&P 500", "Nasdaq", "Gold", "Bitcoin"];
export const Acct04: React.FC<{ t: number; on: number[]; bOne: number; bTwo: number }> = ({ t, on, bOne, bTwo }) => {
  const xs = [450, 790, 1130, 1470]; const one = rp(t, bOne, 0.8, EIO); const two = rp(t, bTwo, 0.5); const cx = 960, cy = 640;
  const col = [W(0.9), W(0.9), GOLD, "#F7B267"];
  return <Svg>
    {MK4.map((m, i) => { const e = rp(t, on[i], 0.4); return e > 0 && <g key={m} opacity={e}>
      <circle cx={xs[i]} cy={270} r={100} fill="rgba(4,9,13,0.55)" stroke={col[i]} strokeWidth={2.4} />
      <text x={xs[i]} y={281} textAnchor="middle" fill={col[i]} fontFamily={display} fontSize={32}>{m}</text>
      {one > 0 && dr(`M${xs[i]},370 C${xs[i]},480 ${cx},470 ${cx},${cy - 130}`, one, col[i], 1.8, { strokeDasharray: "4 7" })}
      <Rings x={xs[i]} y={270} t={t} at={on[i]} c={col[i]} R={160} n={2} /></g>; })}
    {one > 0 && <g opacity={one}>
      <TickRing x={cx} y={cy} r={150} t={t} n={100} major={10} o={0.6} />
      <circle cx={cx} cy={cy} r={124} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
      <Lb x={cx} y={cy + 12} s="1 account" size={34} c="#fff" />
    </g>}
    {two > 0 && <g opacity={two}>
      <path d={`M${cx},${cy} L${cx},${cy - 124} A124,124 0 0 1 ${cx + Math.sin(Math.PI * 2 * 0.02) * 124},${cy - Math.cos(Math.PI * 2 * 0.02) * 124} Z`} fill={NEG} fillOpacity={0.4} stroke={NEG} strokeWidth={2} />
      <Pill x={cx + 260} y={cy} s={`${SRC.rules.riskPct}% sizing`} bg={NEG} size={32} /></g>}
  </Svg>;
};

// ── grow → dd · the account curve (illustrative shape) draws while $100,000 counts and lands EXACTLY on $684,862 on "sixty-two"; 33.5%/yr; the underwater curve, min EXACTLY −27.7%.
const NG = 140; const DDS = (() => { const g: [number, number, number][] = [[24, 4, 11], [52, 7, 27.7], [80, 4, 9], [104, 6, 16], [126, 4, 8]];
  return Array.from({ length: NG }, (_, i) => Math.max(0, ...g.map(([c, w, a]) => a * Math.exp(-(((i - c) / w) ** 2))))); })();
const EQV = DDS.map((d, i) => Math.exp((i / (NG - 1)) * Math.log(SRC.acct.to / SRC.acct.from)) * (1 - d / 100));
export const Grow04: React.FC<{ t: number; bHun: number; bGo: number; bLand: number; bYr: number; bDD: number; bDDL: number }> = ({ t, bHun, bGo, bLand, bYr, bDD, bDDL }) => {
  const x = 170, y = 170, w = 1030, h = 380; const mx = Math.max(...EQV); const XX = (i: number) => x + (i / (NG - 1)) * w, YY = (v: number) => y + h - ((v - 0.8) / (mx - 0.8)) * h;
  const e = rp(t, bGo, Math.max(0.3, bLand - bGo), EIO); const shown = Math.max(2, Math.round(NG * e)); const dd = rp(t, bDD, 1.0, EIO); const UY = (d: number) => 620 + (d / 30) * 220;
  const im = DDS.indexOf(Math.max(...DDS)); const yr = rp(t, bYr, 0.4); const ddl = rp(t, bDDL, 0.4);
  return <Svg>
    {[0, 1, 2, 3].map((k) => <line key={k} x1={x} x2={x + w} y1={y + (k / 3) * h} y2={y + (k / 3) * h} stroke={W(0.07)} strokeDasharray="2 10" />)}
    <g opacity={rp(t, bHun, 0.4)}><Glow d={path(EQV.slice(0, shown).map((v, i) => [XX(i), YY(v)] as const))} c={POS} sw={2.6} /></g>
    <MoneyRing x={1540} y={340} r={230} t={t} show={bHun} go={bGo} land={bLand} from={SRC.acct.from} to={SRC.acct.to} size={72} />
    {yr > 0 && <g opacity={yr}><Big x={1540} y={720} s={`${SRC.acct.cagr}%`} size={110} c={POS} /><Lb x={1540} y={775} s="per year" size={30} c={POS} /></g>}
    {dd > 0 && <g>
      <line x1={x} x2={x + w} y1={620} y2={620} stroke={W(0.45)} /><Lb x={x - 14} y={629} s="0%" size={26} a="end" o={0.7} />
      <line x1={x} x2={x + w} y1={UY(30)} y2={UY(30)} stroke={W(0.09)} strokeDasharray="2 9" /><Lb x={x - 14} y={UY(30) + 9} s="−30%" size={26} a="end" o={0.7} />
      <Glow d={path(DDS.slice(0, Math.max(2, Math.round(NG * dd))).map((d, i) => [XX(i), UY(d)] as const))} c={NEG} sw={2.2} />
      <Lb x={x + w} y={600} s="max drawdown" size={28} c={NEG} a="end" o={dd} />
    </g>}
    {ddl > 0 && <g opacity={ddl}><circle cx={XX(im)} cy={UY(DDS[im])} r={9} fill="none" stroke={NEG} strokeWidth={2.4} /><Pill x={XX(im) + 150} y={UY(DDS[im]) - 4} s={`−${SRC.acct.dd}%`} bg={NEG} size={34} /></g>}
  </Svg>;
};

// ── y22 · a ring of years 2020 → 2026: the other years mint on "twenty-two", 2022 coral on "only"; "−16.6%" lands on "sixteen".
export const Years04: React.FC<{ t: number; bOther: number; bOnly: number; b166: number }> = ({ t, bOther, bOnly, b166 }) => {
  const cx = 960, cy = 450, R = 300; const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026]; const on = rp(t, bOnly, 0.5); const ot = rp(t, bOther, 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={R - 90} t={t} n={84} major={12} o={0.45} e={rp(t, 0, 0.6)} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.16)} strokeDasharray="2 8" />
    {yrs.map((y, i) => { const a = (i / 7) * Math.PI * 2 - Math.PI / 2; const px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R; const bad = y === 2022; const e = rp(t, i * 0.06, 0.4);
      const col = bad ? (on > 0 ? NEG : W(0.8)) : ot > 0 ? POS : W(0.8);
      return <g key={y} opacity={e}>
        <circle cx={px} cy={py} r={bad ? 58 + 6 * on : 52} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={bad ? 2.4 + on : 2} />
        <text x={px} y={py + 10} textAnchor="middle" fill={col} fontFamily={display} fontSize={28}>{y}</text>
        {bad && <Rings x={px} y={py} t={t} at={bOnly} c={NEG} R={140} n={2} />}
      </g>; })}
    <g opacity={rp(t, b166, 0.4)}><Big x={cx} y={cy + 44} s={`${SRC.acct.y2022}%`.replace("-", "−")} size={120} c={NEG} /></g>
    <g opacity={on}><Lb x={cx} y={cy - 70} s="only losing year" size={28} c={NEG} /></g>
  </Svg>;
};

// ── real · every number checked: eight rings tick one by one on "didn't".
export const Real04: React.FC<{ t: number; bOn: number }> = ({ t, bOn }) => {
  const vals = [`${SRC.nq.trades}`, `${SRC.nq.win}%`, SRC.nq.pf.toFixed(2), `${SRC.btc.trades}`, `$${fm(SRC.acct.to)}`, `${SRC.acct.cagr}%`, `−${SRC.acct.dd}%`, `${SRC.acct.y2022}%`.replace("-", "−")];
  return <Svg>
    {vals.map((v, i) => { const x = 390 + (i % 4) * 380, y = 320 + Math.floor(i / 4) * 300; const e = rp(t, i * 0.05, 0.4); const ck = rp(t, bOn + i * 0.12, 0.3);
      return <g key={i} opacity={e}>
        <circle cx={x} cy={y} r={120} fill="rgba(4,9,13,0.55)" stroke={ck > 0 ? POS : W(0.35)} strokeWidth={ck > 0 ? 2.6 : 1.4} />
        <text x={x} y={y + 15} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={v.length > 6 ? 40 : 50} style={{ fontVariantNumeric: "tabular-nums" }}>{v}</text>
        <Check x={x + 86} y={y - 86} e={ck} s={1.2} />
      </g>; })}
  </Svg>;
};

// ── but · "So it works. Doesn't it?" — a big mint check on "works" dissolves into the "?" on "doesn't".
export const But04: React.FC<{ t: number; bWorks: number; bQ: number }> = ({ t, bWorks, bQ }) => {
  const w = rp(t, bWorks, 0.5) * (1 - rp(t, bQ, 0.4));
  return <Svg>
    <g opacity={w}><TickRing x={960} y={450} r={260} t={t} n={100} major={10} c={POS} o={0.6} />
      <circle cx={960} cy={450} r={220} fill="none" stroke={POS} strokeWidth={2.6} />
      <path d="M860,455 L935,530 L1075,375" fill="none" stroke={POS} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, bWorks, 0.5)} 1`} /></g>
    <QMark t={t} at={bQ} x={960} y={430} size={340} fs={false} />
  </Svg>;
};

void Strike; void Glow;
