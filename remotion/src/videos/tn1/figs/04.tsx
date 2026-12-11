// TN1 · 04_asym — Rung 2: nine losses, one win (64.4 s). Numbers: source example (−1% x9, +25%), DESK (+16%, +14.2%, break-evens) always with the DESK tag. Coral allowed from here.
import React from "react";
import { Svg, Lb, Big, Pill, dr, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, count } from "../../bots/motifs";
import { Shell, TagPill, QMark, NineOne } from "../story";
import { B, pop, ping, Check, Drift, Mono } from "./03";

// ── principles · four glyph cards. b: p1..p4 (spec-relative)
export const Principles: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590], at = [b.p1, b.p2, b.p3, b.p4], labels = ["Fixed % per trade", "Cut losses fast", "Let profits run", "Trade trends"];
  const cols = [GOLD, NEG, POS, TEAL];
  const glyph = (k: number, tt: number) => {
    const L = (tt * 0.5) % 1; const col = cols[k];
    if (k === 0) return <g>
      <circle r={64} fill="none" stroke={W(0.3)} strokeWidth={4} />
      <path d={`M0,-64 A64,64 0 0 1 ${64 * Math.sin(1.1)},${-64 * Math.cos(1.1)}`} fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" transform={`rotate(${tt * 40})`} />
      <text y={20} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={62} fontWeight={300}>%</text></g>;
    if (k === 1) { const e = rp(tt, 0.2, 0.7, EIO); return <g>
      <line x1={-70} x2={70} y1={34} y2={34} stroke={col} strokeWidth={3} strokeDasharray="8 6" />
      <path d={`M-70,-40 L-20,-10 L${lerp(-20, 6, e)},${lerp(-10, 34, e)}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <g transform={`translate(${lerp(-20, 6, e)},34) scale(${0.6 + 0.4 * e})`} opacity={e}><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke={col} strokeWidth={6} strokeLinecap="round" /></g></g>; }
    if (k === 2) { const e = rp(tt, 0.2, 1.4, EIO); return <g>
      <path d="M-72,44 L-30,10 L-10,26 L34,-20 L72,-52" fill="none" stroke={W(0.25)} strokeWidth={4} strokeLinecap="round" />
      {dr("M-72,44 L-30,10 L-10,26 L34,-20 L72,-52", e, col, 5)}
      <path d="M52,-60 L74,-54 L64,-32" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" opacity={e} />
      <circle cx={lerp(-72, 72, L)} cy={lerp(44, -52, L)} r={8} fill="#fff" /></g>; }
    return <g>
      <path d="M-72,40 L-44,-4 L-20,14 L8,-30 L34,-10 L70,-56" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <line x1={-72} x2={70} y1={56} y2={-60} stroke={W(0.4)} strokeWidth={2} strokeDasharray="4 8" />
      <circle cx={lerp(-72, 70, L)} cy={lerp(40, -56, L)} r={8} fill="#fff" /></g>;
  };
  return <Svg>
    <Shell x={960} y={500} t={t} r={110} rings={4} o={0.13} col={GOLD} />
    <Drift t={t} n={16} seed={61} />
    {xs.map((x, k) => { const tt = t - at[k]; const e = rp(t, at[k] - 0.1, 0.5, EZ);
      return <g key={k} opacity={e} transform={`translate(${x},${480 + (1 - e) * 36 + 5 * Math.sin(t * 1.6 + k)})`}>
        <circle r={150} fill="rgba(4,9,13,0.55)" stroke={cols[k]} strokeWidth={2.6} />
        <TickRing x={0} y={0} r={168} t={t} n={60} major={6} c={cols[k]} o={0.5} spin={k % 2 ? -8 : 8} />
        <text y={-196} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={44} fontWeight={300}>{k + 1}</text>
        {glyph(k, Math.max(0, tt))}
        <text y={246} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={40} fontWeight={300}>{labels[k]}</text>
        {ping(t, at[k], 0, 0, 170, cols[k], 2)}
      </g>; })}
  </Svg>;
};

// ── lose · Dennis expected to lose on most trades: coral stubs start. b: src, lose, most
export const LoseStubs: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const R = rng(77); const N = 14, x0 = 640, dx = 80;
  return <Svg>
    <Shell x={1100} y={520} t={t} r={90} rings={3} o={0.12} col={NEG} />
    <Drift t={t} n={14} seed={14} />
    <Mono x={330} y={470} t={t} at={0.1} ini="RD" name="Dennis" r={96} nameSize={44} col={GOLD} />
    <line x1={x0 - 30} x2={x0 + N * dx} y1={560} y2={560} stroke={W(0.45)} strokeWidth={1.8} />
    {Array.from({ length: N }, (_, i) => { const at = 1.0 + i * 0.22 + R() * 0.04; const e = rp(t, at, 0.4, EZ); const h = 40 + (i % 3) * 8;
      return <g key={i}>
        <rect x={x0 + i * dx} y={560} width={44} height={h * e} rx={4} fill={NEG} opacity={0.9} />
        <rect x={x0 + i * dx} y={560} width={44} height={h} rx={4} fill="none" stroke={W(0.25)} strokeDasharray="3 5" opacity={1 - e} />
        {ping(t, at, x0 + i * dx + 22, 580, 50, NEG, 1)}
      </g>; })}
    <g opacity={rp(t, b.lose - 0.1, 0.4)} transform={`translate(1100,360) scale(${pop(t, b.lose, 0.4)})`}><Pill x={0} y={0} s="expected to lose" size={52} bg={C.peach} /></g>
    <Pill x={1100} y={800} s="most trades" size={46} o={rp(t, b.most - 0.1, 0.4)} />
    {ping(t, b.most, 1100, 800, 160, NEG, 2)}
    <TagPill x={960} y={130} t={t} kind="source" e={rp(t, b.src - 0.1, 0.4)} size={34} />
  </Svg>;
};

// ── nine · NineOne + arithmetic row (−9% +25% = +16% desk) → +14.2% compounded → "wrong most of the time". b: stub0, minus, one, plus, net, win, ahead, comp, two, plan, was
export const NineBoard: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const m = count(t, b.minus, 0.6, 9), p = count(t, b.plus, 0.5, 25), n = count(t, b.net, 0.55, 16), cp = count(t, b.comp, 1.3, 14.2);
  const eq = rp(t, b.comp, 0.6, EIO); const dim = lerp(1, 0.55, eq);
  const fm = (v: number, d = 0) => v.toFixed(d);
  return <Svg>
    <Shell x={960} y={600} t={t} r={110} rings={4} o={0.1} col={POS} />
    <Drift t={t} n={20} seed={23} y0={420} y1={880} />
    <rect x={1464} y={490} width={63} height={300} rx={4} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="8 8" strokeDashoffset={-t * 16} opacity={rp(t, b.one, 0.4) * (1 - rp(t, b.plus + 0.5, 0.3))} />
    <NineOne x={330} y={790} t={t} t0={b.stub0} step={0.22} win={b.plus} w={1260} />
    {/* equation row (shrinks up at comp) */}
    <g transform={`translate(960,${300 - 125 * eq}) scale(${lerp(1, 0.55, eq)}) translate(-960,-300)`} opacity={dim}>
      <g opacity={rp(t, b.minus - 0.05, 0.3)} transform={`translate(400,0) scale(${pop(t, b.minus, 0.4)})`}><Big x={0} y={335} s={"−" + fm(m) + "%"} size={124} c={NEG} /></g>
      <g opacity={rp(t, b.plus - 0.05, 0.3)} transform={`translate(790,0) scale(${pop(t, b.plus, 0.4)})`}><Big x={0} y={335} s={"+" + fm(p) + "%"} size={124} c={POS} /></g>
      <g opacity={rp(t, b.net - 0.05, 0.3)}><Big x={1010} y={332} s="=" size={110} c={W(0.8)} /></g>
      <g opacity={rp(t, b.net - 0.05, 0.3)} transform={`translate(1330,0) scale(${pop(t, b.net, 0.4)})`}><Big x={0} y={342} s={"+" + fm(n) + "%"} size={150} c="#fff" /></g>
    </g>
    {ping(t, b.minus, 400, 290, 150, NEG, 2)}{ping(t, b.plus, 790, 290, 150, POS, 2)}{ping(t, b.net, 1330, 290, 180, "#fff", 2)}
    {/* compounded */}
    <g opacity={eq} transform={`translate(960,${350 + (1 - eq) * 30}) scale(${pop(t, b.comp, 0.5)})`}><Big x={0} y={0} s={"+" + fm(cp, 1) + "%"} size={150} c="#fff" /></g>
    <g opacity={rp(t, b.two - 0.5, 0.4)}><Pill x={1490} y={330} s="compounded" size={44} bg={GOLD} /></g>
    {ping(t, b.comp, 960, 300, 230, GOLD, 2)}
    <TagPill x={700} y={412} t={t} kind="desk" e={rp(t, b.net - 0.05, 0.4)} size={28} />
    {/* nine losses, still ahead */}
    <Check x={1700} y={300} t={t} at={b.win} r={42} />
    <Pill x={1680} y={392} s="still ahead" size={40} o={rp(t, b.win + 0.1, 0.4)} />
    {/* wrong most of the time was the plan */}
    <g opacity={rp(t, b.plan - 0.1, 0.4)} transform={`translate(860,590) scale(${pop(t, b.plan, 0.4)})`}><Pill x={0} y={0} s="wrong most of the time" size={52} bg={C.peach} /></g>
    <g opacity={rp(t, b.was - 0.1, 0.4)} transform={`translate(860,690) scale(${pop(t, b.was, 0.4)})`}><Pill x={0} y={0} s="= the plan" size={52} bg={POS} /></g>
    {ping(t, b.plan, 860, 590, 260, NEG, 2)}
  </Svg>;
};

// ── psych/nerv/most · calm dot vs jittering dot; each loss = a coral stub. b: nerv, most, src, loss[]
export const CalmNerv: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const L = [1.5, 4.1, 4.95, 5.8, 6.65, 7.5]; const X = (tt: number) => 300 + 1500 * c01((tt - 0.2) / 11.9);
  const amp = (tt: number) => L.reduce((s, l) => s + (tt > l ? 58 * Math.exp(-(tt - l) * 2.2) : 0), 0);
  const yB = (tt: number) => 700 + amp(tt) * Math.sin(tt * 41) + 4 * Math.sin(tt * 13);
  const yA = (tt: number) => 380 + 3 * Math.sin(tt * 2);
  const trail = (f: (u: number) => number) => { const pts: string[] = []; for (let u = Math.max(0.2, t - 1.4); u <= t; u += 0.035) pts.push(`${pts.length ? "L" : "M"}${X(u).toFixed(1)},${f(u).toFixed(1)}`); return pts.join(" "); };
  const most = rp(t, b.most, 0.5);
  return <Svg>
    <Shell x={960} y={540} t={t} r={110} rings={4} o={0.09} col={LILAC} />
    {[380, 700].map((y, k) => <line key={y} x1={300} x2={1800} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.8} strokeDasharray="3 9" />)}
    <Lb x={300} y={300} s="trained" size={44} c={POS} a="start" o={rp(t, 0.1, 0.4)} />
    <Lb x={300} y={610} s="untrained" size={44} c={C.peach} a="start" o={rp(t, 0.1, 0.4)} />
    {L.map((l, i) => { const e = rp(t, l, 0.35, EZ); const x = X(l); return <g key={i}>
      <rect x={x - 14} y={380} width={28} height={50 * e} rx={4} fill={NEG} opacity={0.85} /><rect x={x - 14} y={700} width={28} height={50 * e} rx={4} fill={NEG} opacity={0.85} />
      {ping(t, l, x, 700, 70, NEG, 1)}</g>; })}
    <path d={trail(yA)} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    <path d={trail(yB)} fill="none" stroke={most > 0.2 ? NEG : "#fff"} strokeWidth={3.4} strokeLinejoin="round" opacity={0.8} />
    <circle cx={X(t)} cy={yA(t)} r={20} fill={POS} /><circle cx={X(t)} cy={yB(t)} r={20} fill={most > 0.2 ? NEG : "#fff"} />
    <circle cx={X(t)} cy={yA(t)} r={34 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} />
    {ping(t, b.most, X(b.most), yB(b.most), 120, NEG, 3)}
    <g opacity={most} transform={`translate(960,550) scale(${pop(t, b.most, 0.4)})`}><Pill x={0} y={0} s="costs the most" size={56} bg={C.peach} /></g>
    <TagPill x={960} y={130} t={t} kind="source" e={rp(t, b.src - 0.1, 0.4)} size={34} />
    <Pill x={1500} y={850} s="every controlled loss" size={38} o={rp(t, b.nerv + 1.7, 0.4)} />
  </Svg>;
};

// ── rail · a mechanical rule: rails + lock + sliding dot. b: mech
export const Rail: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0.1, 0.6, EIO); const lk = rp(t, 0.55, 0.4);
  return <Svg>
    <Drift t={t} n={12} seed={5} />
    {[470, 600].map((y) => <g key={y}>{dr(`M120,${y} H1800`, e, "#fff", 3.4)}</g>)}
    {Array.from({ length: 22 }, (_, k) => { const x = 140 + ((k * 80 - t * 160) % 1760 + 1760) % 1760; return <line key={k} x1={x} x2={x - 16} y1={470} y2={600} stroke={W(0.35)} strokeWidth={4} opacity={e} />; })}
    <circle cx={lerp(160, 1760, (t * 0.55) % 1)} cy={535} r={26} fill={POS} /><circle cx={lerp(160, 1760, (t * 0.55) % 1)} cy={535} r={44} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} />
    <g transform={`translate(960,${300 - (1 - lk) * 24}) scale(${0.7 + 0.3 * lk})`} opacity={lk}>
      <rect x={-52} y={-30} width={104} height={84} rx={16} fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={3.4} />
      <path d="M-30,-30 V-52 A30,30 0 0 1 30,-52 V-30" fill="none" stroke={C.peach} strokeWidth={5} />
      <circle cy={12} r={9} fill={C.peach} />
    </g>
    {ping(t, 0.55, 960, 320, 130, C.peach, 2)}
    <g transform={`translate(960,780) scale(${pop(t, b.mech, 0.4)})`} opacity={rp(t, b.mech - 0.1, 0.35)}><Pill x={0} y={0} s="mechanical rule" size={58} bg={POS} /></g>
  </Svg>;
};

// ── guess · "?" with a thinking ring. b: guess
export const Guess: React.FC<{ t: number; b: B }> = ({ t, b }) => (
  <>
    <Svg>
      <Shell x={960} y={470} t={t} r={120} rings={3} o={0.14} col={C.peach} />
      <TickRing x={960} y={470} r={380} t={t} n={120} major={10} c={C.peach} o={0.6} spin={30} e={rp(t, 0, 0.8)} />
      <Pill x={960} y={860} s="guess first" size={50} o={rp(t, b.guess, 0.4)} />
      {ping(t, b.guess + 0.2, 960, 470, 360, C.peach, 3)}
    </Svg>
    <QMark t={t} at={0.05} size={400} x={960} y={470} />
  </>
);

// ── seesaw · payoff 1:3, what win rate breaks even? b: three, loss, win, even
export const Seesaw: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const settle = rp(t, b.even, 0.5); const th = (0.17 * Math.sin(t * 3.1) * (1 - settle) - 0.06 * (1 - settle));
  const P = [960, 650] as const; const rot = (dx: number): [number, number] => [P[0] + dx * Math.cos(th), P[1] + dx * Math.sin(th)];
  const [lx, ly] = rot(-450), [rx, ry] = rot(450);
  const blk = (x: number, y: number, k: number, col: string, at: number) => { const e = rp(t, at + k * 0.18, 0.35, EZ); return <rect key={k} x={x - 46} y={y - 6 - (k + 1) * 84 - (1 - e) * 60} width={92} height={80} rx={10} fill={col} fillOpacity={0.25 * e + 0.0} stroke={col} strokeWidth={3} opacity={e} />; };
  return <Svg>
    <Shell x={960} y={560} t={t} r={90} rings={4} o={0.1} col={LILAC} />
    <path d="M900,770 L960,650 L1020,770Z" fill="rgba(4,9,13,0.7)" stroke={W(0.5)} strokeWidth={2.4} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <circle cx={960} cy={650} r={12} fill="#fff" />
    {blk(lx, ly, 0, NEG, 0.2)}
    {[0, 1, 2].map((k) => blk(rx, ry, k, POS, b.three))}
    <Lb x={lx} y={ly + 54} s="loss" size={42} c={NEG} o={rp(t, b.loss - 0.2, 0.4)} /><Lb x={rx} y={ry + 54} s="winner" size={42} c={POS} o={rp(t, b.three, 0.4)} />
    <g transform="translate(960,300)">
      <path d="M-140,0 A140,140 0 0 1 140,0" fill="none" stroke={W(0.35)} strokeWidth={6} />
      <line x1={0} y1={0} x2={130 * Math.cos(Math.PI - (0.5 + 0.5 * Math.sin(t * 2.6) * (1 - settle) + 0.5 * settle) * Math.PI)} y2={-130 * Math.sin(Math.PI - (0.5 + 0.5 * Math.sin(t * 2.6) * (1 - settle) + 0.5 * settle) * Math.PI)} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <circle r={12} fill={GOLD} />
      <text y={-170} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={58} fontWeight={300} opacity={rp(t, b.win - 0.1, 0.4)}>win rate?</text>
    </g>
    <g opacity={rp(t, b.three - 0.1, 0.4)} transform={`translate(960,860) scale(${pop(t, b.three, 0.4)})`}><Pill x={0} y={0} s="payoff 1 : 3" size={58} /></g>
    {ping(t, b.even, 960, 650, 300, GOLD, 2)}
  </Svg>;
};

// ── table · break-even table; rows light on the spoken answers. b: a5, a1, desk, f1..f5. DESK tag all the time.
export const BETable: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const RR = ["1:1", "1:2", "1:3", "1:4", "1:5"], WR = [20, 30, 40, 50, 60]; const BEV = [50, 33.3, 25, 20, 16.7];
  const cx = (i: number) => 450 + 130 * i; const cy = (j: number) => 380 + 100 * j;
  const stage = t < b.a5 ? 2 : t < b.a1 ? 4 : t < b.desk ? 0 : -1; const litAt = [b.a1, 99, 0, 99, b.a5];
  const rowLit = (j: number) => t >= litAt[j];
  const val = t < b.a5 ? count(t, 0, 0.28, 25) : t < b.a1 ? count(t, b.a5, 0.3, 16.7, 25) : count(t, b.a1, 0.3, 50, 16.7);
  const vlab = t < b.a5 ? "1:3" : t < b.a1 ? "1:5" : "1:1";
  const xo = (v: number) => cx(0) + ((v - 20) / 10) * 130;
  const f = (k: number) => rp(t, b[`f${k}`] - 0.05, 0.35); const showF = t >= b.desk;
  void stage;
  return <Svg>
    <Shell x={960} y={560} t={t} r={90} rings={4} o={0.07} col={C.peach} />
    <TagPill x={1470} y={140} t={t} kind="desk" e={rp(t, 0, 0.4)} size={30} />
    <Lb x={cx(2)} y={250} s="win rate →" size={34} c={W(0.7)} /><Lb x={190} y={290} s="payoff" size={32} c={W(0.7)} a="middle" />
    {WR.map((w, i) => <Lb key={w} x={cx(i)} y={324} s={`${w}%`} size={34} c={W(0.85)} />)}
    {RR.map((r, j) => { const lit = rowLit(j); return <g key={r}>
      <text x={250} y={cy(j) + 14} textAnchor="end" fill={lit ? "#fff" : W(0.6)} fontFamily={display} fontSize={44} fontWeight={lit ? 400 : 300}>{r}</text>
      {WR.map((w, i) => { const be = BEV[j]; const kind = Math.abs(w - be) < 0.01 ? 1 : w < be ? 0 : 2; const col = [NEG, GOLD, POS][kind]; const e = rp(t, 0.1 + j * 0.06 + i * 0.03, 0.4);
        return <rect key={w} x={cx(i) - 60} y={cy(j) - 38} width={120} height={76} rx={12} fill={col} fillOpacity={(lit ? 0.34 : 0.1) * e} stroke={col} strokeWidth={lit ? 2.6 : 1.2} strokeOpacity={(lit ? 1 : 0.35) * e} />; })}
      {(lit || showF) && <g opacity={lit ? 1 : f(j + 1) * 0.8} transform={`translate(${xo(BEV[j])},${cy(j)})`}><path d="M0,-44 L12,0 L0,44 L-12,0Z" fill="#fff" opacity={0.9} /></g>}
      {lit && <rect x={cx(0) - 80} y={cy(j) - 46} width={cx(4) - cx(0) + 160} height={92} rx={18} fill="none" stroke={C.peach} strokeWidth={2.6} strokeDasharray="10 8" strokeDashoffset={-t * 20} />}
    </g>; })}
    <g opacity={1 - rp(t, b.desk, 0.3)}>
      <g transform={`translate(1470,330) scale(${pop(t, t < b.a5 ? 0 : t < b.a1 ? b.a5 : b.a1, 0.4)})`}><Pill x={0} y={0} s={`payoff ${vlab}`} size={46} /></g>
      <Big x={1470} y={520} s={`${val.toFixed(val % 1 === 0 || val > 49.9 ? 0 : 1)}%`} size={170} c={GOLD} />
      <Lb x={1470} y={590} s="break-even win rate" size={38} c={W(0.85)} />
      {ping(t, 0, 1470, 460, 200, GOLD, 2)}{ping(t, b.a5, 1470, 460, 200, GOLD, 2)}{ping(t, b.a1, 1470, 460, 200, GOLD, 2)}
    </g>
    <g opacity={rp(t, b.desk, 0.4)}>
      <rect x={1130} y={380} width={700} height={250} rx={28} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.4} />
      <text x={1480} y={450} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={36}>break-even win rate</text>
      <text x={1480} y={560} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={72} fontWeight={300}>
        <tspan opacity={f(1)}>1 </tspan><tspan opacity={f(2)}>÷ </tspan><tspan opacity={f(3)}>(1 </tspan><tspan opacity={f(4)}>+ </tspan><tspan opacity={f(5)}>payoff)</tspan></text>
      {ping(t, b.desk, 1480, 500, 320, C.peach, 2)}
    </g>
    {[["LOSS", NEG], ["BREAK EVEN", GOLD], ["PROFIT", POS]].map(([s, col], i) => <g key={s} opacity={rp(t, 0.5 + i * 0.1, 0.4)}><rect x={430 + i * 250} y={848} width={26} height={26} rx={6} fill={col} fillOpacity={0.5} stroke={col} /><text x={466 + i * 250} y={871} fill={W(0.85)} fontFamily={display} fontSize={28}>{s}</text></g>)}
  </Svg>;
};

// ── hook · one candle, one stop: "what does one of these trades look like?". b: trades, look
export const TradeTeaser: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const R = rng(9); const e = rp(t, b.trades - 0.2, 0.7, EZ);
  return <>
    <Svg>
      <Drift t={t} n={14} seed={19} />
      {Array.from({ length: 22 }, (_, i) => { const x = 220 + i * 44; const h = 40 + R() * 90; const y = 470 + (R() - 0.5) * 120 + Math.sin(i * 0.5 + t) * 6; const ee = rp(t, i * 0.03, 0.4);
        return <g key={i} opacity={0.18 * ee}><line x1={x} x2={x} y1={y - h * 0.8} y2={y + h * 0.8} stroke="#fff" strokeWidth={2} /><rect x={x - 9} y={y - h * 0.35} width={18} height={h * 0.7} fill="none" stroke="#fff" strokeWidth={2} /></g>; })}
      <g opacity={e}>
        <line x1={930} x2={930} y1={260} y2={lerp(560, 620, e)} stroke="#fff" strokeWidth={4} />
        <rect x={900} y={330} width={60} height={lerp(0, 190, e)} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={4} />
        {dr("M180,640 H1480", rp(t, b.trades + 0.2, 0.6), NEG, 4, { strokeDasharray: "14 10" })}
      </g>
      <Lb x={1500} y={652} s="stop" size={44} c={NEG} a="start" o={rp(t, b.trades + 0.5, 0.4)} />
      <TagPill x={1500} y={190} t={t} kind="schematic" e={rp(t, 0.3, 0.4)} size={28} />
      <Pill x={960} y={820} s="one trade" size={52} o={rp(t, b.look - 0.5, 0.4)} />
    </Svg>
    <QMark t={t} at={b.look} size={300} x={1560} y={470} />
  </>;
};
