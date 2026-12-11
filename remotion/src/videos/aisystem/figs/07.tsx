// AISYSTEM v1 · 07_models — Q2 "Which brain?": every version on the same frozen test (SRC.q2), as a horizontal bar ladder TO SCALE around one $0 axis.
// Printed numbers (SRC.q2 / SRC.feat): +$9,995 linear · −$86,075 trees Nasdaq only (69 inputs) · −$79,940 + other markets · −$37,050 + mood · −$145,575 the giant
// (765 inputs, champion) · −$154,360 committee + judge · −$28,515 line of code (faint reference). The slope shows ONLY the two labelled points (69 → 765 inputs), dashed.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, count, sm, vc, Coin, Committee, GA } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { shake } from "../../exits1/figs/01";
import { Stamp } from "../../trump/figs/03";
import { WHalo } from "../../trump/figs/01";
import { SRC } from "../data";

const M = SRC.q2;

// ── s2 → kept · Ladder children (Q2 lit): rings on the reveal, a halo on "bad", a pulse on "brain".  b = [bad, brain]
export const F7Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0.03} c={GOLD} R={620} n={4} />
  <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.22)} spin={-3} e={rp(t, 0.1, 1)} />
  {t >= b[0] && <Halo x={560} y={500} t={t} at={b[0]} c={NEG} r0={110} R={140} />}
  <Pulse x={560} y={500} t={t} at={b[1]} c={GOLD} R={320} n={3} />
</g>;

// ── kept → lin · the committee + the giant assemble; "every version" = six dashed version slots spring in on the right; guess = tension: the slots each get a "?"
// and a big "?" pulses.  b = [every, version, guess, money]
export const F7Kept: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [every, ver, guess, money] = b; const dim = 1 - 0.55 * rp(t, guess, 0.4);
  return <>
    <Svg>
      <Committee t={t} x={540} y={600} e={[rp(t, 0, 0.8), rp(t, 0.3, 0.5), rp(t, 0.5, 0.6)]} o={dim} />
      {Array.from({ length: 6 }, (_, i) => { const y = 230 + i * 100;
        return <Pop key={i} x={1690} y={y} t={t} at={every + i * 0.12}><g>
          <rect x={1590} y={y - 30} width={200} height={60} rx={30} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.8} strokeDasharray="6 6" />
          <Icon i={i} x={1650} y={y} t={t} on={0.4} />
          {t >= guess && <text x={1735} y={y + 12} textAnchor="middle" fill={C.peach} fontSize={38} fontFamily={display} opacity={rp(t, guess + i * 0.08, 0.3)}>?</text>}
        </g></Pop>; })}
      <Pop x={1690} y={860} t={t} at={ver}><Pill x={1690} y={860} s="every version kept" size={28} /></Pop>
      {t >= guess && <QMark t={t} x={960} y={250} size={190} at={guess} fs={false} />}
      {t >= guess && <Pulse x={960} y={250} t={t} at={guess} c={C.peach} R={260} n={3} />}
      {t >= money && <Halo x={1690} y={230} t={t} at={money} c={POS} r0={40} R={110} />}
    </Svg>
  </>;
};

/** row icon: 0 = linear (y = w·x line), 1–3 = trees (GOLD / TEAL / LILAC group), 4 = the giant ring, 5 = committee (4 dots + judge). */
const Icon: React.FC<{ i: number; x: number; y: number; t: number; on: number }> = ({ i, x, y, t, on }) => {
  const c = i === 0 ? POS : i === 1 ? GOLD : i === 2 ? TEAL : i === 3 ? LILAC : i === 4 ? NEG : "#fff"; const o = 0.45 + 0.55 * on;
  if (i === 0) return <g opacity={o}><path d={`M${x - 22},${y + 22} H${x + 24} M${x - 22},${y + 22} V${y - 24}`} stroke={W(0.6)} strokeWidth={1.6} fill="none" /><line x1={x - 22} y1={y + 18} x2={x + 22} y2={y - 20} stroke={c} strokeWidth={3} strokeLinecap="round" /></g>;
  if (i <= 3) return <g opacity={o}><path d={`M${x},${y + 24} V${y - 4} M${x},${y - 4} L${x - 16},${y - 20} M${x},${y - 4} L${x + 16},${y - 20} M${x - 16},${y - 20} L${x - 24},${y - 30} M${x - 16},${y - 20} L${x - 8},${y - 30} M${x + 16},${y - 20} L${x + 8},${y - 30} M${x + 16},${y - 20} L${x + 24},${y - 30}`} stroke={c} strokeWidth={2.4} strokeLinecap="round" fill="none" /></g>;
  if (i === 4) return <g opacity={o}><circle cx={x} cy={y} r={26 + 2 * Math.sin(t * 2)} fill="none" stroke={c} strokeWidth={2.6} />{Array.from({ length: 12 }, (_, k) => { const a = k * GA + t * 0.3, rr = Math.sqrt(k + 1) * 6; return <circle key={k} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={2.2} fill={[GOLD, TEAL, LILAC, C.peach][k % 4]} />; })}</g>;
  return <g opacity={o}>{[-24, -8, 8, 24].map((dx, k) => <g key={k}><line x1={x + dx} y1={y + 16} x2={x} y2={y - 16} stroke={W(0.4)} strokeWidth={1.2} /><circle cx={x + dx} cy={y + 16} r={5} fill={[GOLD, TEAL, LILAC, C.peach][k]} /></g>)}<circle cx={x} cy={y - 16} r={8} fill="none" stroke="#fff" strokeWidth={2.2} /></g>;
};

// ── lin → more · THE BAR LADDER (TO SCALE, one $0 axis at x 1200, 700 px = $154,360): the line of code as a faint GOLD reference; the linear model's y = w·x glyph
// draws big, then flies into row 1; l995 = pill_up (mint bar + "+$9,995" + "ONLY PROFIT"); t86 = pill_down; t79; t37; g145 = pill_down slam (the giant, 765 inputs);
// c154 (committee + judge); dead = stamp "DEAD LAST".
// mid[i] = "thousand" of row i's number (the matching Committee node lights + a link packet runs bar → node); end[i] = the number's last word (value halo).
// b = [lin2, linear, lin3, average, pr, only, l995, tree, t86, mk, t79, md, t37, gi, champion, g145, com, judge, c154, dead, ...mid(6), ...end(6)]
export const F7Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lin2, linw, lin3, avg, pr, only, l995, tree, t86, mk, t79, md, t37, gi, champ, g145, com, judge, c154, dead] = b; const mid = b.slice(20, 26), end = b.slice(26, 32);
  const AX = 1200, SC = 700 / Math.abs(M[6].v); const CS = 0.38, CMX = 90 + (700 - 415) * CS, CMY = 330 + (560 - 328) * CS;
  const CP = (x: number, y: number) => [CMX + (x - 700) * CS, CMY + (y - 560) * CS] as const;
  const CN = [CP(700, 560), CP(700 - 285, 657), CP(700 - 104.5, 690), CP(700 + 104.5, 690), CP(1420, 540), CP(700, 390)]; const rows = [1, 2, 3, 4, 5, 6].map((k) => M[k]);
  const names = ["Linear model", "Trees · Nasdaq only", "+ other markets", "+ mood", "The giant · champion", "Committee + judge"];
  const subs = ["", `${SRC.feat.nasdaq} inputs`, "", "", `${SRC.feat.total} inputs`, ""];
  const lab = [lin2, tree, mk, md, gi, com], land = [l995, t86, t79, t37, g145, c154];
  const RY = (i: number) => 230 + i * 100; const rx = AX + M[0].v * SC;
  const big = rp(t, lin2, 0.6) * (1 - rp(t, only, 0.6, EIO)); const fly = rp(t, only, 0.6, EIO);
  return <Svg>
    {/* axis + row guides */}
    <line x1={AX} x2={AX} y1={lerp(500, 180, rp(t, 0, 0.6, EZ))} y2={lerp(500, 780, rp(t, 0, 0.6, EZ))} stroke={W(0.75)} strokeWidth={2} />
    <Lb x={AX} y={160} s="$0" size={30} c={W(0.75)} o={rp(t, 0.2, 0.4)} />
    {rows.map((_, i) => <line key={i} x1={300} x2={AX + 60} y1={RY(i)} y2={RY(i)} stroke={W(0.1)} strokeWidth={1} strokeDasharray="2 8" opacity={rp(t, 0.1 + i * 0.06, 0.4)} />)}
    {/* line-of-code reference */}
    <g opacity={0.6 * rp(t, 0.4, 0.6)}>
      <line x1={rx} x2={rx} y1={190} y2={780} stroke={GOLD} strokeWidth={1.6} strokeDasharray="5 7" />
      <Lb x={rx} y={830} s={`line of code ${sm(M[0].v)}`} size={28} c={GOLD} />
    </g>
    {/* not-yet-revealed rows: dashed "?" slots */}
    {rows.map((_, i) => { const o = rp(t, 0.2 + i * 0.08, 0.4) * (1 - rp(t, lab[i] - 0.1, 0.3)); if (o <= 0.01) return null; const y = RY(i);
      return <g key={i} opacity={o}><rect x={1410} y={y - 24} width={60} height={48} rx={24} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 6" />
        <text x={1440} y={y + 11} textAnchor="middle" fill={C.peach} fontSize={30} fontFamily={display} opacity={0.6 + 0.3 * Math.sin(t * 4 + i)}>?</text></g>; })}
    {/* rows */}
    {rows.map((m, i) => { const y = RY(i); const e = rp(t, lab[i] - 0.1, 0.4); if (e <= 0) return null; const g = rp(t, land[i], 0.6, EIO); const v = count(t, land[i], 0.6, m.v);
      const len = Math.abs(t >= land[i] ? v : 0) * SC; const col = vc(m.v); const cur = (i === 5 || t < lab[i + 1] - 0.1) ? 1 : 0.7; const neg = m.v < 0; const x1 = neg ? AX - len : AX;
      return <g key={i} opacity={cur}>
        <Pop x={1440} y={y} t={t} at={lab[i] - 0.1}><Icon i={i} x={1440} y={y} t={t} on={g} /></Pop>
        <Lb x={1490} y={y + (subs[i] ? -2 : 10)} s={names[i]} size={32} c={W(0.9 * e)} a="start" />
        {subs[i] && <Lb x={1490} y={y + 32} s={subs[i]} size={28} c={i === 1 ? GOLD : NEG} a="start" o={e} />}
        {t >= land[i] && <>
          <rect x={x1} y={y - 28} width={Math.max(1, len)} height={56} rx={4} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={2.4} />
          <rect x={neg ? x1 : x1 + len - 3} y={y - 22} width={3} height={44} fill={col} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
          {neg ? <Big x={x1 - 18} y={y + 18} s={g >= 1 ? sm(m.v) : sm(Math.round(v))} size={50} c={col} a="end" />
            : <Big x={AX + len + 16} y={y - 42} s={g >= 1 ? sm(m.v) : sm(Math.round(v))} size={50} c={col} a="start" />}
          <Halo x={neg ? x1 : AX + len} y={y} t={t} at={land[i] + 0.6} c={col} r0={20} R={80} />
          <Halo x={1440} y={y} t={t} at={land[i] + 0.6} c={col} r0={24} R={60} />
          {t >= end[i] && <WHalo x={neg ? x1 - 130 : AX + len + 110} y={neg ? y : y - 58} w={260} h={64} t={t} at={end[i]} c={col} R={50} />}
          {i > 0 && t >= mid[i] && <Halo x={CN[i][0]} y={CN[i][1]} t={t} at={mid[i]} c={col} r0={14} R={60} />}
        </>}
      </g>; })}
    {/* THE BRAIN (Committee motif, scaled): each node lights as its row's number is read — trees · Nasdaq → Nasdaq specialist, + markets → markets, + mood → mood,
        giant → giant ring, committee → the 4th specialist + judge */}
    <g opacity={0.5 + 0.5 * rp(t, tree - 0.2, 0.5)} transform={`translate(${CMX},${CMY}) scale(${CS}) translate(-700,-560)`}>
      <Committee t={t} x={700} y={560} labels={false} e={[1, 1, 1]} o={0.5} pulse={false} />
      <Committee t={t} x={700} y={560} labels={false} e={[(rp(t, mid[1], 0.4) + rp(t, mid[2], 0.4) + rp(t, mid[3], 0.4) + rp(t, mid[5], 0.4)) / 4, rp(t, mid[5], 0.5), rp(t, mid[4], 0.5)]} />
    </g>
    <Lb x={320} y={300} s="every brain" size={28} c={W(0.6)} o={rp(t, 0.3, 0.4)} />
    {/* linear model glyph (big) → flies into row 1 */}
    {big > 0.01 && <g opacity={big} transform={`translate(${lerp(720, 1440, fly)},${lerp(560, RY(0), fly)}) scale(${lerp(1, 0.15, fly)})`}>
      <path d="M-220,160 H240 M-220,160 V-180" stroke={W(0.6)} strokeWidth={2} fill="none" />
      <path d="M-200,140 L220,-150" stroke={POS} strokeWidth={4} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${rp(t, linw, 0.8, EIO)} 1`} />
      <path d="M-200,140 L220,-150" stroke={POS} strokeOpacity={0.15} strokeWidth={14} fill="none" pathLength={1} strokeDasharray={`${rp(t, linw, 0.8, EIO)} 1`} />
      <text x={-20} y={-120} textAnchor="middle" fill="#fff" fontSize={58} fontWeight={300} fontFamily={display} opacity={rp(t, lin3, 0.4)}>y = Σ w·x</text>
      <Lb x={10} y={220} s="x = inputs" size={28} c={W(0.6)} o={rp(t, linw, 0.4)} />
    </g>}
    <Pop x={720} y={820} t={t} at={avg} out={only - 0.3}><Pill x={720} y={820} s="a weighted average" size={32} /></Pop>
    <Pop x={720} y={880} t={t} at={pr} out={only - 0.3}><Pill x={720} y={880} s="good PR" bg={GOLD} size={28} /></Pop>
    <Pop x={1665} y={180} t={t} at={only}><Pill x={1665} y={180 + drift(t, 0, 2)} s="ONLY PROFIT" bg={POS} size={30} /></Pop>
    {t >= l995 && <Rings x={AX + 40} y={RY(0)} t={t} at={l995} c={POS} R={300} n={3} />}
    {t >= champ && <Halo x={1440} y={RY(4)} t={t} at={champ} c={POS} r0={28} R={70} />}
    {t >= g145 && <g transform={`translate(${shake(t, g145 + 0.6, 10)},0)`}><Rings x={AX - Math.abs(M[5].v) * SC} y={RY(4)} t={t} at={g145 + 0.6} c={NEG} R={380} n={4} /></g>}
    {t >= judge && <Halo x={1440} y={RY(5)} t={t} at={judge} c="#fff" r0={28} R={70} />}
    {t >= c154 && <WHalo x={AX - 350} y={RY(5)} w={720} h={80} t={t} at={c154 + 0.6} c={NEG} R={60} />}
    <Stamp x={560} y={850} t={t} at={dead} s="DEAD LAST" c={NEG} size={44} rot={-6} />
    {t >= dead && <Pulse x={AX - Math.abs(M[6].v) * SC} y={RY(5)} t={t} at={dead} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── more → end · inputs vs loss: ONLY the two labelled points (69 inputs −$86,075 · 765 inputs −$145,575), joined by a dashed line on "confidently"; hook = the Coin rolls in
// + "?" (unlucky?).  b = [brain, gave, conf, confidently, lost, hook, unlucky]
export const F7Slope: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [brain, gave, conf, cfd, lost, hook, unl] = b;
  const X = (n: number) => 300 + n * 1.25; const Y0 = 260; const Y = (v: number) => Y0 + Math.abs(v) * 0.0034;
  const A = [X(SRC.feat.nasdaq), Y(M[2].v)] as const, B = [X(SRC.feat.total), Y(M[5].v)] as const;
  const ln = rp(t, conf, 0.8, EIO); const hk = rp(t, hook - 0.1, 0.5); const cr = rp(t, hook, 0.9, EZ);
  return <Svg>
    <g opacity={1 - 0.45 * hk}>
      <line x1={260} x2={lerp(260, 1400, rp(t, 0, 0.6, EZ))} y1={Y0} y2={Y0} stroke={W(0.7)} strokeWidth={2} />
      <Lb x={240} y={Y0 + 10} s="$0" size={30} c={W(0.75)} a="end" />
      <Lb x={1400} y={Y0 + 46} s="inputs →" size={28} c={W(0.6)} a="end" o={rp(t, brain, 0.4)} />
      {[A, B].map(([x, y], i) => { const at = i === 0 ? 0.1 : gave; const e = back(t, at, 0.45); const col = i === 0 ? GOLD : NEG;
        return <g key={i} opacity={c01(e)}>
          <line x1={x} x2={x} y1={Y0} y2={lerp(Y0, y, c01(e))} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 6" />
          <Lb x={x} y={Y0 - 26} s={`${i === 0 ? SRC.feat.nasdaq : SRC.feat.total} inputs`} size={30} c={col} />
          <circle cx={x} cy={y} r={12 * c01(e) + 2 * Math.sin(t * 4 + i)} fill={col} />
          <Big x={x} y={y + 78} s={sm(i === 0 ? M[2].v : M[5].v)} size={56} c={col} />
          <Lb x={x} y={y + 118} s={i === 0 ? "trees · Nasdaq only" : "the giant"} size={28} c={W(0.7)} />
          {t >= at && <Halo x={x} y={y} t={t} at={at} c={col} r0={14} R={80} />}
        </g>; })}
      {ln > 0 && <><path d={`M${A[0]},${A[1]} L${lerp(A[0], B[0], ln)},${lerp(A[1], B[1], ln)}`} stroke={t >= cfd ? NEG : W(0.8)} strokeWidth={t >= cfd ? 3.4 : 2.4} strokeDasharray="10 8" fill="none" />
        <path d={`M${A[0]},${A[1]} L${lerp(A[0], B[0], ln)},${lerp(A[1], B[1], ln)}`} stroke={NEG} strokeOpacity={0.12 * rp(t, cfd, 0.4)} strokeWidth={16} fill="none" /></>}
      <Pop x={760} y={500} t={t} at={cfd}><Pill x={760} y={500 + drift(t, 0, 3)} s="more brain, more loss" bg={NEG} size={32} /></Pop>
      {t >= lost && <Rings x={B[0]} y={B[1]} t={t} at={lost} c={NEG} R={300} n={3} />}
      <Link x1={X(SRC.feat.nasdaq) + 30} y1={Y0 - 60} x2={X(SRC.feat.total) - 30} y2={Y0 - 60} t={t} at={brain} d={0.6} c={W(0.6)} />
    </g>
    {/* hook: the coin rolls in + "?" */}
    {t >= hook - 0.1 && <Coin t={t} x={lerp(1960, 1620, cr)} y={330} r={110} spin={cr < 1 ? 2.2 : 0.7} e={hk} />}
    {t >= hook && <QMark t={t} x={1620} y={640} size={170} at={unl - 0.4} fs={false} />}
    {t >= hook && <Pulse x={1620} y={330} t={t} at={hook + 0.6} c={LILAC} R={260} n={3} />}
  </Svg>;
};

