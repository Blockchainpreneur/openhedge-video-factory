// AISYSTEM v1 · 05_rules — the rules of the test and the three opponents.
// learn 2020–2024 (GOLD) | freeze (lock) | settings locked | code fingerprinted (64-tick ring, no hash) | test 2025–2026 (white dashed) | ROLL "20" months never seen
// | v1…v47 fan → diary | $45 = $5 + $20 + $20 (one trade = one square) | 1 NQ contract · $20 / point (CME logo) | flat every night
// | opponents: 1 the one-line rule (SRC.rule.code typed, DayRing 10:01, 30-min look-back, hold 60) · 2 the coin (same times as the AI: paired neutral ticks, unlabelled)
// · 3 doing nothing "$0" | 765 inputs vs 1 coin, place your bet (no outcome hint).
// Printed numbers → SRC keys: 2020 / 2024 (SRC.setup.learn) · 2025 / 2026 (SRC.setup.test) · 20 months (SRC.setup.months) · v47 (narration) · $45 (SRC.setup.cost)
// · $5 (commission) · $20 + $20 (slipIn/slipOut) · 1 contract (contracts) · $20 / point (perPoint) · rule code / 10:01 / 30 / 60 (SRC.rule) · $0 (narration) · 765 (SRC.feat.total) · 1 coin.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, InputGrid, Coin, DayRing, Toll, Strike } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Glitch } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { mono } from "../../../style/tokens";
import { SRC } from "../data";

const S = SRC.setup, RU = SRC.rule;
const sec = (t: number, a: number, d: number, f: (q: number) => number = EZ) => rp(t, a, Math.max(0.05, d), f);
const ICE = "#BFE6F2";

// timeline geometry: 2020.0 → Sep 2026 (2026.75)
const TL = { x0: 220, x1: 1700, y: 520 };
const TX = (yr: number, x0 = TL.x0, x1 = TL.x1) => x0 + ((yr - 2020) / 6.75) * (x1 - x0);

/** the learn | test timeline. eL/eT draw the bars, lock 0..1 shows the lock at the boundary, k = scale (for the mini version), labels on/off. */
export const Timeline05: React.FC<{ t: number; x0?: number; x1?: number; y?: number; eL: number; eT: number; lock?: number; ice?: number; labels?: boolean; h?: number; o?: number; yearsE?: number[] }> =
  ({ t, x0 = TL.x0, x1 = TL.x1, y = TL.y, eL, eT, lock = 0, ice = 0, labels = true, h = 40, o = 1, yearsE }) => {
  const X = (yr: number) => TX(yr, x0, x1); const xb = X(2025), xe = X(2026.75);
  const LC = ice > 0 ? ICE : GOLD;
  return <g opacity={o}>
    <line x1={x0 - 20} x2={x1 + 20} y1={y + h / 2 + 10} y2={y + h / 2 + 10} stroke={W(0.45)} strokeWidth={1.6} />
    {labels && [2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr, i) => <g key={yr} opacity={yearsE ? c01(yearsE[i]) : 1}>
      <line x1={X(yr)} x2={X(yr)} y1={y + h / 2 + 2} y2={y + h / 2 + 18} stroke={W(0.6)} strokeWidth={1.6} />
      <Lb x={X(yr + (yr === 2026 ? 0.375 : 0.5))} y={y + h / 2 + 56} s={String(yr)} size={30} c={yr <= 2024 ? GOLD : "#fff"} o={0.85} /></g>)}
    {eL > 0 && <g>
      <rect x={x0} y={y - h / 2} width={(xb - x0) * c01(eL)} height={h} rx={6} fill={LC} fillOpacity={0.18} stroke={LC} strokeWidth={2.4} />
      <rect x={x0 + 6} y={y - 2} width={Math.max(0, (xb - x0) * c01(eL) - 12)} height={4} fill={LC} opacity={0.5 + 0.4 * Math.sin(t * 3)} />
    </g>}
    {eT > 0 && <rect x={xb + 6} y={y - h / 2} width={Math.max(1, (xe - xb - 6) * c01(eT))} height={h} rx={6} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth={2.4} strokeDasharray="10 7" />}
    {lock > 0 && <LockG x={xb + 3} y={y - h / 2 - 54} s={h / 40} e={lock} />}
  </g>;
};

/** padlock glyph (closed). */
export const LockG: React.FC<{ x: number; y: number; s?: number; e?: number; c?: string }> = ({ x, y, s = 1, e = 1, c = "#fff" }) => {
  const k = c01(e); if (k <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={k}>
    <path d="M-22,-6 V-26 A22,22 0 0 1 22,-26 V-6" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
    <rect x={-32} y={-8} width={64} height={52} rx={9} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={3} />
    <circle cx={0} cy={13} r={6} fill={c} /><line x1={0} x2={0} y1={15} y2={28} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </g>;
};

/** fingerprint ring: 64 radial ticks (lengths from a fixed glyph pattern, not a hash), e = draw-on. */
const FP = (() => { const r = rng(64); return Array.from({ length: 64 }, () => 10 + r() * 34); })();
export const FingerRing: React.FC<{ t: number; x: number; y: number; r: number; e: number; c?: string }> = ({ t, x, y, r, e, c = TEAL }) => {
  const k = Math.round(64 * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${t * 6})`}>
    <circle r={r - 8} fill="rgba(4,9,13,0.5)" stroke={c} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="2 6" />
    {FP.slice(0, k).map((L, i) => { const a = (i / 64) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={c} strokeWidth={2.2} strokeLinecap="round" />; })}
  </g>;
};

// ── learn → v47 · learn 2020–2024, freeze (lock), settings locked (6 knobs stop), code fingerprinted, test 2025–2026, ROLL "20" months never seen.
// b = [learn, y20, y24, freeze, froze, lock, locked, sha, finger, test, trade, y25, y26, m20, months, never, seen]
export const Freeze05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [learn, y20, y24, freeze, froze, lock, locked, sha, finger, test, trade, y25, y26, m20, months, never, seen] = b;
  const eL = sec(t, y20 - 0.1, Math.max(0.6, y24 - y20 + 0.4), EIO); const eT = sec(t, y25 - 0.1, Math.max(0.6, y26 - y25 + 0.4), EIO);
  const lk = back(t, freeze - 0.05, 0.4); const lockY = lerp(-300, 0, c01(lk)) + (lk > 1 ? (lk - 1) * -40 : 0);
  const sx = shake(t, freeze, 18); const ice = sec(t, froze, 0.6);
  const knobsStop = locked; const land = m20 + 1.0; const v = Math.round(count(t, m20, 1.0, S.months));
  const yearsE = [0, 1, 2, 3, 4].map((i) => sec(t, lerp(y20, y24, i / 4) - 0.05, 0.25)).concat([sec(t, y25 - 0.05, 0.25), sec(t, y26 - 0.05, 0.25)]);
  const xb = TX(2025), xt = (TX(2025) + TX(2026.75)) / 2;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Timeline05 t={t} eL={eL} eT={eT} ice={ice} yearsE={yearsE.map((e) => 0.35 + 0.65 * e)} />
    <g opacity={sec(t, 0, 0.4)}>
      <InputGrid t={t} x={1560} y={250} cols={45} cell={6} gap={2} lit={[1, 1, 1, 1]} o={0.8} />
      <Lb x={1560} y={335} s="765 inputs" size={28} c={W(0.7)} />
    </g>
    <Link x1={TX(2022.5)} y1={TL.y - 30} x2={1420} y2={290} t={t} at={0.15} d={0.5} c={GOLD} bend={-0.12} o={1 - 0.6 * ice} />
    {t < freeze && <Pulse x={TX(2020) + (TX(2025) - TX(2020)) * eL} y={TL.y} t={t} at={0.1} c={GOLD} R={120} n={2} />}
    <Pop x={TX(2022.5)} y={440} t={t} at={learn + 0.1}><Pill x={TX(2022.5)} y={440 + drift(t, 0, 2)} s="learn" size={40} bg={ice > 0.5 ? ICE : GOLD} /></Pop>
    {t >= y24 && <Pulse x={TX(2025)} y={TL.y} t={t} at={y24} c={GOLD} R={160} n={2} />}
    {/* freeze: the lock slams onto the boundary */}
    <Charge x={xb} y={TL.y} t={t} end={freeze} d={0.7} c={ICE} R={300} />
    <g transform={`translate(0,${lockY})`}><LockG x={xb + 3} y={TL.y - 84} s={1.3} e={sec(t, freeze - 0.3, 0.1)} /></g>
    {t >= freeze && <><Rings x={xb} y={TL.y - 60} t={t} at={freeze} c={ICE} R={520} n={4} /><WHalo x={xb} y={TL.y - 70} w={110} h={110} t={t} at={freeze + 0.05} c="#fff" R={80} /></>}
    {/* settings locked: six knobs spin, then stop */}
    <g opacity={sec(t, lock - 0.1, 0.3)}>
      {Array.from({ length: 6 }, (_, i) => { const x = 230 + i * 92, y = 240; const ang = t < knobsStop ? (t * (160 + i * 40)) % 360 : (knobsStop * (160 + i * 40)) % 360;
        const st = t >= knobsStop; return <g key={i}>
          <circle cx={x} cy={y} r={32} fill="rgba(4,9,13,0.6)" stroke={st ? "#fff" : W(0.6)} strokeWidth={2.2} />
          <line x1={x} y1={y} x2={x + Math.cos((ang * Math.PI) / 180) * 24} y2={y + Math.sin((ang * Math.PI) / 180) * 24} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
          {st && <LockG x={x + 26} y={y - 30} s={0.42} e={sec(t, knobsStop + i * 0.06, 0.2)} />}
        </g>; })}
      <Pop x={460} y={330} t={t} at={locked - 0.05}><Pill x={460} y={330} s="settings locked" size={36} /></Pop>
    </g>
    {t >= locked && <Rings x={460} y={240} t={t} at={locked} c="#fff" R={300} n={2} />}
    {/* code fingerprinted */}
    <g opacity={sec(t, sha - 0.1, 0.3)}>
      <FingerRing t={t} x={1180} y={250} r={70} e={sec(t, sha, Math.max(0.5, finger - sha + 0.5), EIO)} />
      <text x={1180} y={262} textAnchor="middle" fill={TEAL} fontFamily={mono} fontSize={28}>{"</>"}</text>
      <Pop x={1180} y={405} t={t} at={finger - 0.05}><Pill x={1180} y={405} s="code fingerprinted" size={34} bg={TEAL} /></Pop>
    </g>
    {t >= finger && <Pulse x={1180} y={250} t={t} at={finger} c={TEAL} R={200} n={2} />}
    {/* test: the dashed white bar */}
    <Pop x={xt} y={440} t={t} at={test + 0.05}><Pill x={xt} y={440 + drift(t, 1, 2)} s="test" size={40} /></Pop>
    {t >= trade && <Link x1={xb + 40} y1={TL.y - 70} x2={xt - 60} y2={TL.y - 30} t={t} at={trade} d={0.3} c={W(0.6)} bend={-0.2} />}
    {t >= y26 && <Pulse x={TX(2026.75)} y={TL.y} t={t} at={y26} c="#fff" R={160} n={2} />}
    {/* ROLL 20 months */}
    <Charge x={xt} y={740} t={t} end={m20} d={0.7} c="#fff" R={320} />
    {t >= m20 && <Rings x={xt} y={720} t={t} at={m20} c="#fff" R={420} n={3} />}
    <g opacity={sec(t, m20 - 0.05, 0.12)} transform={`translate(${xt},720) scale(${t >= land ? 1 + 0.15 * Math.exp(-(t - land) * 7) : 1}) translate(${-xt},-720)`}>
      <Big x={xt - 40} y={780} s={String(v)} size={170} c="#fff" a="end" />
      <Lb x={xt - 20} y={770} s="months" size={44} c="#fff" a="start" o={sec(t, months - 0.05, 0.2)} />
    </g>
    {t >= land && <WHalo x={xt} y={720} w={420} h={140} t={t} at={land} c="#fff" R={80} />}
    <Pop x={xt - 470} y={740} t={t} at={never - 0.05}><Pill x={xt - 470} y={740 + drift(t, 2, 2)} s="never seen" size={42} bg={POS} /></Pop>
    {t >= seen && <Link x1={xt - 330} y1={730} x2={xt - 170} y2={720} t={t} at={seen} d={0.3} c={POS} />}
  </g></Svg>;
};

// ── v47 → cost · v1 … v47 fan out (counter), "backtest" struck, collapse into a diary. The timeline + lock + "20 months" stay small on top.
// b = [v47, version, n47, v47b, backtest, v47c, diary]
export const Diary05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [v47, version, n47, v47b, backtest, v47c, diary] = b; const N = 47;
  const k = Math.round(count(t, v47, Math.max(0.6, n47 - v47 + 0.1), N, 1)); const col = sec(t, v47c, 0.45, EIO);
  const PX = 960, PY = 860;
  return <Svg>
    <g opacity={sec(t, 0, 0.3)}>
      <Timeline05 t={t} x0={560} x1={1360} y={130} h={22} eL={1} eT={1} lock={1} ice={1} labels={false} />
      <Pill x={1500} y={130} s={`${S.months} months`} size={30} />
    </g>
    {/* the fan of versions */}
    {Array.from({ length: k }, (_, i) => { const a = lerp(-62, 62, N > 1 ? i / (N - 1) : 0) * (1 - col); const isLast = i === k - 1;
      const rr = lerp(1, 0.15, col); const fall = t >= v47b ? Math.sin(i * 7.3) * 6 * Math.sin((t - v47b) * 10) * (1 - col) : 0;
      return <g key={i} transform={`translate(${PX},${PY}) rotate(${a + fall}) scale(${rr}) translate(${-PX},${-PY})`} opacity={1 - col}>
        <rect x={PX - 90} y={PY - 520} width={180} height={250} rx={10} fill="rgba(4,9,13,0.75)" stroke={isLast ? "#fff" : W(0.35)} strokeWidth={isLast ? 2.6 : 1.2} />
        {isLast && <Lb x={PX} y={PY - 380} s={`v${i + 1}`} size={44} c="#fff" />}
      </g>; })}
    <g opacity={1 - col}><Big x={PX} y={250} s={`v${k}`} size={120} c={k >= N ? "#fff" : W(0.85)} /></g>
    {t >= n47 && t < v47c && <Rings x={PX} y={210} t={t} at={n47} c="#fff" R={300} n={2} />}
    {/* not a backtest */}
    <Pop x={1610} y={480} t={t} at={v47b - 0.05}><g opacity={1 - 0.6 * col}><Pill x={1610} y={480} s="backtest" size={44} /></g></Pop>
    <Strike x={1610} y={480} w={260} t={t} at={backtest} c={NEG} />
    {/* → a diary (notebook glyph) */}
    {t >= v47c && <g opacity={col} transform={`translate(${PX},500) scale(${0.6 + 0.4 * c01(back(t, v47c, 0.5))}) translate(${-PX},-500)`}>
      <rect x={PX - 140} y={340} width={280} height={340} rx={16} fill="rgba(4,9,13,0.75)" stroke={C.peach} strokeWidth={3} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={PX - 140} cy={370 + i * 40} r={9} fill="none" stroke={C.peach} strokeWidth={2.4} />)}
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={PX - 100} x2={PX + 110 - (i % 3) * 30} y1={410 + i * 42} y2={410 + i * 42} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray={i === 5 ? "4 6" : undefined} />)}
      <Lb x={PX} y={650} s="v1 … v47" size={30} c={C.peach} />
    </g>}
    {t >= v47c && <Rings x={PX} y={500} t={t} at={v47c} c={C.peach} R={420} n={3} />}
    <Pop x={1610} y={620} t={t} at={diary - 0.05}><Pill x={1610} y={620 + drift(t, 1, 2)} s="diary" size={48} bg={C.peach} /></Pop>
  </Svg>;
};

// ── cost → opp · one trade = one square paying $45 = $5 commission + $20 slip in + $20 slip out; 1 NQ contract (CME) · $20 / point; flat every night.
// b = [cost, fortyfive, comm, slip, point, each, way, nq, nasdaq, contract, pt, point2, flat, night]
export const Cost05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cost, fortyfive, comm, slip, point, each, way, nq, nasdaq, contract, pt, point2, flat, night] = b;
  const sl = slam(t, cost); const k45 = sl > 0 ? lerp(1, 1.35, (sl - 1) / 1.2) : 1; const sx = shake(t, cost, 12);
  const top = 1 - 0.45 * sec(t, nq, 0.5);
  const EY = 520;
  const terms = [{ s: `$${S.commission}`, k: "commission", at: comm, x: 520 }, { s: `$${S.slipIn}`, k: "1 pt in", at: point, x: 860 }, { s: `$${S.slipOut}`, k: "1 pt out", at: each, x: 1200 }];
  return <><Svg><g transform={`translate(${sx},0)`}>
    <g opacity={top}>
      {/* one trade = one square */}
      <Pop x={420} y={300} t={t} at={cost - 0.1}><g>
        <Toll t={t} n={1} x={420} y={290} cols={1} cell={90} gap={0} c={NEG} />
        <Lb x={420} y={385} s="1 trade" size={32} c={W(0.8)} />
      </g></Pop>
      <Link x1={480} y1={290} x2={760} y2={290} t={t} at={cost + 0.1} d={0.3} c={NEG} />
      <g opacity={sec(t, cost - 0.05, 0.1)} transform={`translate(1000,290) scale(${k45}) translate(-1000,-290)`}><Big x={1000} y={340} s={`$${S.cost}`} size={150} c="#fff" /></g>
      {t >= cost && <><Rings x={1000} y={290} t={t} at={cost} c={NEG} R={520} n={4} /><WHalo x={1000} y={290} w={300} h={140} t={t} at={cost + 0.05} c={NEG} R={80} /></>}
      {t >= fortyfive && t < comm && <Pulse x={1000} y={290} t={t} at={fortyfive} c={NEG} R={260} n={2} />}
      <Lb x={1270} y={315} s="per trade" size={36} c={W(0.75)} a="start" o={sec(t, fortyfive + 0.3, 0.3)} />
      {/* the equation */}
      {terms.map((q, i) => <g key={i}>
        <Pop x={q.x} y={EY} t={t} at={q.at - 0.05}><g><Big x={q.x} y={EY + 30} s={q.s} size={84} c={i === 0 ? "#fff" : C.peach} /><Lb x={q.x} y={EY + 80} s={q.k} size={30} c={W(0.75)} /></g></Pop>
        {i > 0 && <text x={(terms[i - 1].x + q.x) / 2} y={EY + 22} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={60} opacity={sec(t, q.at - 0.05, 0.2)}>+</text>}
        {t >= q.at && <Pulse x={q.x} y={EY} t={t} at={q.at} c={i === 0 ? "#fff" : C.peach} R={140} n={1} />}
      </g>)}
      <g opacity={sec(t, way - 0.05, 0.25)}><text x={1360} y={EY + 22} textAnchor="middle" fill={W(0.6)} fontFamily={display} fontSize={60}>=</text>
        <Big x={1510} y={EY + 30} s={`$${S.cost}`} size={84} c={NEG} /></g>
      {t >= way && <WHalo x={1510} y={EY} w={200} h={100} t={t} at={way} c={NEG} R={60} />}
      {t >= slip && <Link x1={860} y1={EY - 50} x2={1000} y2={360} t={t} at={slip} d={0.3} c={C.peach} o={0.6} bend={0.1} />}
    </g>
    {/* the instrument: 1 NQ contract · $20 / point */}
    <Pop x={420} y={750} t={t} at={contract - 0.05}><Pill x={420} y={750 + drift(t, 0, 2)} s={`${S.contracts} NQ contract`} size={42} bg={GOLD} /></Pop>
    {t >= nq && <Rings x={420} y={700} t={t} at={nq} c={GOLD} R={300} n={2} />}
    <g opacity={sec(t, pt - 0.1, 0.3)}>
      <line x1={760} x2={1180} y1={780} y2={780} stroke={W(0.6)} strokeWidth={2} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={780 + i * 55} x2={780 + i * 55} y1={770} y2={790} stroke={W(0.6)} strokeWidth={1.6} />)}
      <path d={`M${890},${750} Q${917},${715} ${945},${750}`} fill="none" stroke={GOLD} strokeWidth={3} />
      <Lb x={917} y={825} s="1 point" size={30} c={W(0.75)} />
      <Big x={1000} y={720} s={`$${S.perPoint}`} size={96} c={GOLD} a="start" />
    </g>
    {t >= point2 && <Pulse x={917} y={760} t={t} at={point2} c={GOLD} R={160} n={2} />}
    {/* flat every night */}
    <g opacity={sec(t, flat - 0.1, 0.3)}>
      <path d={arc(1560, 760, 110, -0.25, 0.25)} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="4 6" />
      {(() => { const u = sec(t, flat, 0.9, EIO); const a = -Math.PI + u * Math.PI; const mx = 1560 + Math.cos(a) * 110, my = 760 + Math.sin(a) * 110;
        return <g><circle cx={mx} cy={my} r={26} fill={C.peach} opacity={0.9} /><circle cx={mx + 11} cy={my - 7} r={22} fill="#04090D" /></g>; })()}
      <line x1={1430} x2={1690} y1={760} y2={760} stroke="#fff" strokeWidth={3} />
    </g>
    <Pop x={1560} y={830} t={t} at={night - 0.05}><Pill x={1560} y={830 + drift(t, 2, 2)} s="flat overnight" size={38} /></Pop>
    {t >= night && <Pulse x={1560} y={760} t={t} at={night} c={C.peach} R={180} n={2} />}
  </g></Svg>
  <LogoAt slug="cme-group" t={t} at={nq - 0.05} x={420} y={665} h={40} /></>;
};

// the one-line rule, typed in segments (highlight follows the narration)
const CODE_SEG = ["if ", "first_30_min > 0", ": ", "buy()", " else: ", "sell()", "; ", "hold(60)"];
const CODE = CODE_SEG.join("");
export const CodeLine: React.FC<{ t: number; x: number; y: number; size: number; typed: number; hl?: number; o?: number; caret?: boolean }> = ({ t, x, y, size, typed, hl = -1, o = 1, caret = true }) => {
  const n = Math.round(CODE.length * c01(typed)); const cw = size * 0.6; const x0 = x - (CODE.length * cw) / 2; let off = 0;
  const hc = (i: number) => (i === 1 ? GOLD : i === 3 ? POS : i === 5 ? NEG : i === 7 ? "#fff" : W(0.7));
  return <g opacity={o}>
    <rect x={x0 - 24} y={y - size * 1.05} width={CODE.length * cw + 48} height={size * 1.6} rx={12} fill="rgba(4,9,13,0.7)" stroke={W(0.3)} strokeWidth={1.4} />
    <text x={x0} y={y} fontFamily={mono} fontSize={size} style={{ whiteSpace: "pre" }}>
      {CODE_SEG.map((sg, i) => { const vis = sg.slice(0, Math.max(0, n - off)); off += sg.length; const on = hl === i;
        return <tspan key={i} fill={on ? hc(i) : i % 2 === 1 ? W(0.92) : W(0.55)} fontWeight={on ? 500 : 400}>{vis}</tspan>; })}
    </text>
    {hl >= 0 && (() => { let s = 0; for (let i = 0; i < hl; i++) s += CODE_SEG[i].length; return <line x1={x0 + s * cw} x2={x0 + (s + CODE_SEG[hl].length) * cw} y1={y + 12} y2={y + 12} stroke={hc(hl)} strokeWidth={3} strokeLinecap="round" />; })()}
    {caret && n < CODE.length + 1 && Math.floor(t * 3) % 2 === 0 && <rect x={x0 + n * cw + 2} y={y - size * 0.8} width={size * 0.5} height={size * 0.95} fill={GOLD} opacity={0.85} />}
  </g>;
};
export { CODE };

// ── opp → bet · three opponent slots; 1 the code line types in + DayRing 10:01 + 30-min look-back + up→buy / down→sell + hold 60;
// 2 the coin flips at the AI's exact times (paired neutral ticks); 3 doing nothing → "$0".
// b = [opp, opponents, o1, single, line, code, o1b, ten, first, up, buy, o1c, down, sell, o1d, hour, o2, coin, flip, o2b, ais, exact, times, o3, doing, nothing, zero, dollars]
export const Opp05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [opp, opponents, o1, single, line, code, o1b, ten, first, up, buy, o1c, down, sell, o1d, hour, o2, coin, flip, o2b, ais, exact, times, o3, doing, nothing, zero, dollars] = b;
  const SX = [480, 960, 1440]; const slotAt = [o1, o2, o3]; const cur = slotAt.filter((x) => t >= x).length - 1;
  const typed = sec(t, o1 + 0.05, Math.max(0.8, code - o1 + 0.3), (q) => q);
  const hl = t >= hour - 0.4 ? 7 : t >= sell - 0.1 ? 5 : t >= o1c ? 1 : t >= buy - 0.1 ? 3 : t >= first - 0.1 ? 1 : -1;
  const st1 = 1 - sec(t, o2 - 0.1, 0.4); const st2 = sec(t, o2 - 0.05, 0.3) * (1 - sec(t, o3 - 0.1, 0.4)); const st3 = sec(t, o3 - 0.05, 0.3);
  const DX = 640, DY = 640, DR = 170; const P = (m: number, rr: number) => { const a = -Math.PI / 2 + (m / 390) * Math.PI * 2; return [DX + Math.cos(a) * rr, DY + Math.sin(a) * rr] as const; };
  const lb = sec(t, first, 0.6, EIO); const hd = sec(t, o1d, Math.max(0.6, hour - o1d + 0.3), EIO);
  const pairs = (() => { const r = rng(505); return Array.from({ length: 14 }, (_, i) => 440 + (i + 0.15 + 0.7 * r()) * (1040 / 14)); })();
  const cs = t < coin ? 1.0 : t < flip + 0.6 ? 2.4 : 1.2;
  const z = slam(t, zero); const kz = z > 0 ? lerp(1, 1.35, (z - 1) / 1.2) : 1;
  return <Svg>
    {/* the three opponent slots */}
    {SX.map((x, i) => { const e = back(t, opp + 0.1 + i * 0.15, 0.45); if (e <= 0.001) return null; const on = cur === i; const col = i === 0 ? GOLD : i === 1 ? LILAC : "#fff";
      return <g key={i} opacity={c01(e * 3) * (on ? 1 : cur > i ? 0.55 : 0.4)} transform={`translate(${x},150) scale(${e * (on ? 1.08 : 1)}) translate(${-x},-150)`}>
        <circle cx={x} cy={150} r={46} fill="rgba(4,9,13,0.6)" stroke={on ? col : W(0.5)} strokeWidth={on ? 3 : 1.6} />
        {on && <circle cx={x} cy={150} r={46} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={14} />}
        <Big x={x} y={170} s={String(i + 1)} size={56} c={on ? col : "#fff"} />
        <Lb x={x} y={236} s={["one line of code", "coin flip", "do nothing"][i]} size={30} c={on ? "#fff" : W(0.7)} />
      </g>; })}
    {SX.map((x, i) => t >= slotAt[i] ? <Rings key={i} x={x} y={150} t={t} at={slotAt[i]} c={i === 0 ? GOLD : i === 1 ? LILAC : "#fff"} R={260} n={3} /> : null)}
    {t >= opponents && t < o1 && <Pulse x={960} y={150} t={t} at={opponents} c={W(0.7)} R={420} n={2} />}
    {/* 1 · the one-line rule */}
    <CodeLine t={t} x={960} y={350} size={36} typed={typed} hl={hl} o={t < o2 ? 1 : 1 - 0.65 * sec(t, o2 - 0.1, 0.4)} caret={t < o2} />
    {t >= o1 && t < o1 + 0.5 && <Glitch t={t} at={o1} c={GOLD} />}
    {t >= line && t < o1b && <Pulse x={960} y={340} t={t} at={line} c={GOLD} R={380} n={2} />}
    <g opacity={st1 * (0.45 * sec(t, o1 + 0.2, 0.5) + 0.55 * sec(t, o1b - 0.1, 0.4))}>
      <DayRing t={t} x={DX} y={DY} r={DR} slots={0.2} lit={[t >= buy ? 1 : 0]} hand={lerp(0, 31, sec(t, ten - 0.1, 0.6, EIO)) + 60 * hd} />
      {lb > 0 && <><path d={arc(DX, DY, DR + 22, 0, (30 / 390) * lb)} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
        <path d={arc(DX, DY, DR + 22, 0, (30 / 390) * lb)} fill="none" stroke={GOLD} strokeOpacity={0.16} strokeWidth={22} /></>}
      {hd > 0 && <path d={arc(DX, DY, DR + 44, 31 / 390, (31 + 60 * hd) / 390)} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
      <Pop x={380} y={450} t={t} at={first}><Pill x={380} y={450} s={`${RU.look} min`} size={32} bg={GOLD} /></Pop>
      <Pop x={990} y={500} t={t} at={hour - 0.05}><Pill x={990} y={500} s={`hold ${RU.hold} min`} size={32} /></Pop>
    </g>
    {t >= ten && t < o2 && <Rings x={P(31, DR + 40)[0]} y={P(31, DR + 40)[1]} t={t} at={ten} c={GOLD} R={200} n={3} />}
    <g opacity={st1}>
      {/* up → buy */}
      <g opacity={sec(t, up - 0.1, 0.25)}>
        <path d="M1180,690 V560 M1150,592 L1180,560 L1210,592" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Lb x={1180} y={735} s="up" size={34} c={POS} />
      </g>
      <Pop x={1180} y={800} t={t} at={buy - 0.05}><Pill x={1180} y={800} s="buy" size={44} bg={POS} /></Pop>
      {t >= buy && <Rings x={1180} y={800} t={t} at={buy} c={POS} R={200} n={2} />}
      <g opacity={sec(t, down - 0.1, 0.25)}>
        <path d="M1460,560 V690 M1430,658 L1460,690 L1490,658" fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Lb x={1460} y={735} s="down" size={34} c={NEG} />
      </g>
      <Pop x={1460} y={800} t={t} at={sell - 0.05}><Pill x={1460} y={800} s="sell" size={44} bg={NEG} /></Pop>
      {t >= sell && <Rings x={1460} y={800} t={t} at={sell} c={NEG} R={200} n={2} />}
    </g>
    {/* 2 · the coin, at the AI's exact times */}
    <g opacity={st2}>
      <Coin t={t} x={960} y={570} r={130} spin={cs} e={back(t, o2 - 0.05, 0.5)} />
      {t >= o2 && <Rings x={960} y={570} t={t} at={o2} c={LILAC} R={420} n={4} />}
      {t >= flip && t < o2b && <Pulse x={960} y={570} t={t} at={flip} c={LILAC} R={260} n={2} />}
      <g opacity={sec(t, ais - 0.1, 0.3)}>
        <Lb x={390} y={790} s="AI" size={30} c="#fff" a="end" />
        <Lb x={390} y={870} s="coin" size={30} c={LILAC} a="end" />
        <line x1={420} x2={1500} y1={780} y2={780} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 7" />
        <line x1={420} x2={1500} y1={860} y2={860} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 7" />
        {pairs.map((x, i) => { const a1 = sec(t, ais + i * 0.04, 0.2), a2 = sec(t, exact + i * 0.04, 0.2), a3 = sec(t, times + i * 0.03, 0.25);
          return <g key={i}><line x1={x} x2={x} y1={765} y2={795} stroke="#fff" strokeWidth={3} opacity={a1} />
            <line x1={x} x2={x} y1={845} y2={875} stroke={LILAC} strokeWidth={3} opacity={a2} />
            <line x1={x} x2={x} y1={800} y2={800 + 40 * a3} stroke={W(0.45)} strokeWidth={1.2} strokeDasharray="2 4" /></g>; })}
      </g>
      <Pop x={1680} y={820} t={t} at={times - 0.05}><Pill x={1680} y={820 + drift(t, 1, 2)} s="same times" size={38} bg={LILAC} /></Pop>
    </g>
    {/* 3 · doing nothing → $0 */}
    <g opacity={st3}>
      <circle cx={960} cy={560} r={160} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="6 9" pathLength={1} />
      <path d={arc(960, 560, 160, 0, Math.max(0.001, sec(t, doing, 0.8, EIO) * 0.999))} fill="none" stroke="#fff" strokeWidth={2.6} />
      <line x1={lerp(960, 560, sec(t, nothing - 0.1, 0.5, EIO))} x2={lerp(960, 1360, sec(t, nothing - 0.1, 0.5, EIO))} y1={720} y2={720} stroke="#fff" strokeWidth={3} />
      <line x1={560} x2={1360} y1={720} y2={720} stroke="#fff" strokeOpacity={0.12} strokeWidth={12} opacity={sec(t, nothing, 0.4)} />
      <g opacity={sec(t, zero - 0.05, 0.1)} transform={`translate(960,560) scale(${kz}) translate(-960,-560)`}><Big x={960} y={625} s="$0" size={190} c="#fff" /></g>
      {t >= zero && <><Rings x={960} y={560} t={t} at={zero} c="#fff" R={480} n={4} /><WHalo x={960} y={560} w={300} h={170} t={t} at={zero + 0.05} c="#fff" R={80} /></>}
      {t >= dollars && <Pulse x={960} y={560} t={t} at={dollars} c="#fff" R={300} n={2} />}
    </g>
  </Svg>;
};

// ── bet → end · 765 inputs vs 1 coin, heartbeat, place your bet (faint "?", ≤ 1 s). No outcome hint.
// b = [bet, inputs, against, coin, bet2, betW]
export const Bet05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bet, inputs, against, coin, bet2, betW] = b;
  const hb = (ph: number) => { if (t < bet2 + ph) return 1; const u = (t - bet2 - ph) % 0.9; return 1 + 0.06 * Math.exp(-u * 18) + (u > 0.22 ? 0.04 * Math.exp(-(u - 0.22) * 18) : 0); };
  const v = Math.round(count(t, bet, 0.8, SRC.feat.total));
  const GXc = 540, GYc = 450, CXc = 1420;
  return <Svg>
    <g transform={`translate(${GXc},${GYc}) scale(${hb(0)}) translate(${-GXc},${-GYc})`}><InputGrid t={t} x={GXc} y={GYc} cell={12} gap={4} lit={[1, 1, 1, 1]} o={sec(t, 0, 0.5)} /></g>
    <circle cx={CXc} cy={GYc} r={150 + 3 * Math.sin(t * 2)} fill="none" stroke={LILAC} strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="4 8" opacity={1 - sec(t, against, 0.3)} />
    <g transform={`translate(${CXc},${GYc}) scale(${hb(0.2)}) translate(${-CXc},${-GYc})`}><Coin t={t} x={CXc} y={GYc} r={150} spin={0.8} e={back(t, against - 0.05, 0.5)} /></g>
    {t >= coin && <Rings x={CXc} y={GYc} t={t} at={coin} c={LILAC} R={420} n={3} />}
    {t >= bet && <Rings x={GXc} y={GYc} t={t} at={bet} c={GOLD} R={560} n={3} />}
    <g opacity={sec(t, bet - 0.05, 0.12)}><Big x={GXc} y={760} s={String(v)} size={130} c="#fff" /></g>
    <Pop x={GXc} y={825} t={t} at={inputs - 0.05}><Lb x={GXc} y={835} s="inputs" size={38} c={W(0.8)} /></Pop>
    <g opacity={sec(t, against, 0.2)}><Big x={CXc} y={760} s="1" size={130} c={LILAC} /><Lb x={CXc} y={835} s="coin" size={38} c={W(0.8)} /></g>
    <Pop x={980} y={450} t={t} at={against - 0.05}><g opacity={1 - sec(t, betW - 0.15, 0.3)}><Big x={980} y={480} s="vs" size={80} c={W(0.85)} /></g></Pop>
    {t >= against && <Link x1={GXc + 380} y1={GYc} x2={CXc - 170} y2={GYc} t={t} at={against} d={0.4} c={W(0.6)} />}
    {t >= bet2 && <><Pulse x={GXc} y={GYc} t={t} at={bet2} c={NEG} R={420} n={2} /><Pulse x={CXc} y={GYc} t={t} at={bet2 + 0.2} c={NEG} R={300} n={2} /></>}
    {t >= betW - 0.15 && <QMark t={t} x={980} y={450} size={150} at={betW - 0.15} fs={false} />}
  </Svg>;
};
