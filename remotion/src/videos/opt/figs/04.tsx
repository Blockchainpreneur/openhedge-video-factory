// OPT v1 · 04_puts — Strategy 2, cash-secured puts (paid to buy the dip; strike below; 7.2 vs 11.3 / 11.0; COVID −29 / −34, +27 / +46);
// Strategy 3, the wheel (orbit with 4 stations; θ gang; the waiting clock); put-call parity (csp ≡ covered call, the two curves MORPH into one [pop]);
// the wheel = both glued + commissions; tier landings; selling hurts → the insurance floor + "?".
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, TollGate, W, rp, lerp, c01, EIO, EZ, GOLD, TEAL, POS, NEG, display, pct } from "../motifs";
import { Board, STRATS, QMark } from "../story";
import { SRC } from "../data";
import { StratHead, Curve, Cmp, Hit, Coin, SX, slam, shake, Rings } from "./03";

const mx = (v: number) => Math.max(0, v);
const CSP = (S: number) => 0.41 - mx(0.25 - S);
const CCv = (S: number) => S + 0.16 - mx(S - 0.25);
export const Head04: React.FC<{ t: number; bCash: number }> = ({ t, bCash }) => <StratHead t={t} k={2} f={(S) => 0.16 - mx(-0.25 - S)} id="h04" sc={300} bDraw={bCash} />;

// dip · "paid to buy the dip": an illustrative smooth dip (no values), a premium coin drops into it
export const Dip04: React.FC<{ t: number; bGet: number; bPaid: number; bDip: number }> = ({ t, bGet, bPaid, bDip }) => {
  const pts = Array.from({ length: 121 }, (_, i) => { const u = i / 120; const x = lerp(280, 1640, u); return [x, 380 + 260 * Math.exp(-Math.pow((x - 960) / 230, 2)) - 60 * u] as const; });
  const cn = rp(t, bPaid - 0.2, 0.9, EZ); const yb = 380 + 260 - 30;
  return <Svg>
    <Glow d={path(pts)} c={W(0.9)} sw={2.6} e={rp(t, 0, 1.2, EIO)} />
    <g opacity={rp(t, bGet, 0.4)}><Pill x={960} y={220} s="paid to buy the dip" size={36} bg={GOLD} /></g>
    {cn > 0 && <Coin x={960} y={lerp(260, yb - 26, cn)} r={22} />}
    <Hit x={960} y={yb} t={t} at={bPaid + 0.7} c={GOLD} R={220} />
    <g opacity={rp(t, bDip, 0.4)}><circle cx={960} cy={yb + 30} r={9} fill={POS} /><circle cx={960} cy={yb + 30} r={22 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.6} /><Lb x={960} y={yb + 100} s="the dip" size={30} c={POS} /></g>
  </Svg>;
};

// right/up/fall · a put strike below the price; market stays up → keep the premium; it falls through the strike → you buy (assignment dot)
export const Mech04: React.FC<{ t: number; bBuyer: number; bLower: number; bStays: number; bPrem: number; bFalls: number; bBuy: number }> = ({ t, bBuyer, bLower, bStays, bPrem, bFalls, bBuy }) => {
  const X = 960, Y = 520, Wd = 1100, sc = 300, K = -0.25; const f = (S: number) => 0.16 - mx(K - S);
  const Sd = t < bFalls ? lerp(0.05, 0.45, rp(t, bStays, 0.9, EIO)) + 0.02 * Math.sin(t * 3) : lerp(0.45, -0.7, rp(t, bFalls, 1.1, EIO));
  const xd = SX(X, Wd, Sd), yd = Y - f(Sd) * sc; const xK = SX(X, Wd, K); const crossed = Sd < K;
  return <Svg>
    <Curve t={t} f={f} id="m04" x={X} y={Y} w={Wd} sc={sc} e={rp(t, 0, 1, EIO)} />
    <g opacity={rp(t, bBuyer, 0.4)}><circle cx={300} cy={260} r={11} fill={TEAL} /><Lb x={300} y={222} s="buyer" size={28} c={TEAL} /><Pill x={300} y={320} s="right to sell" size={28} bg={TEAL} /></g>
    <g opacity={rp(t, bLower, 0.4)}>
      <line x1={xK} x2={xK} y1={Y + 80} y2={Y - 260} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" />
      <Pill x={xK} y={Y + 120} s="strike · lower" size={30} bg={GOLD} />
    </g>
    <Rings x={xK} y={Y - 0.16 * sc} t={t} at={bLower} c={GOLD} R={140} />
    <g opacity={rp(t, bStays, 0.4)}><circle cx={xd} cy={yd} r={10} fill="#fff" /><circle cx={xd} cy={yd} r={20 + 3 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.5} /></g>
    <g opacity={rp(t, bPrem, 0.4) * (1 - rp(t, bFalls, 0.4))}><Pill x={SX(X, Wd, 0.45)} y={Y - 0.16 * sc - 80} s="keep the premium" size={30} bg={GOLD} /></g>
    {crossed && <><circle cx={xK} cy={Y - 0.16 * sc} r={12} fill={NEG} /><Rings x={xK} y={Y - 0.16 * sc} t={t} at={bFalls + 0.55} c={NEG} R={180} /></>}
    <g opacity={rp(t, bBuy, 0.4)}><Pill x={SX(X, Wd, -0.62)} y={Y + 230} s="you buy" size={34} bg={NEG} /></g>
  </Svg>;
};

const MM37 = 56;
// puty · 2% below the price: 7.2% / yr since 1989 vs the S&P 11.3
export const Puty04: React.FC<{ t: number; bTwo: number; o1: [number, number]; bYear: number }> = ({ t, bTwo, o1, bYear }) =>
  <Cmp t={t} id="p04" years={37} from="1989" bYear={bYear} maxMult={MM37} lines={[
    { rate: SRC.spx.since1989, c: POS, bDraw: 0.1, bLand: 1.3, tag: "S&P 500" },
    { rate: SRC.csp.otm2, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "put 2% below", tagAt: bTwo },
  ]}><g opacity={rp(t, bTwo, 0.4)}><Pill x={560} y={300} s="strike −2%" size={30} bg={GOLD} /></g></Cmp>;
// put/mkt · at the price: also 7.2, since 2007, against 11.0 for the market
export const Put04: React.FC<{ t: number; bRight: number; o1: [number, number]; bYear: number; o2: [number, number]; bMkt: number }> = ({ t, bRight, o1, bYear, o2, bMkt }) =>
  <Cmp t={t} id="q04" years={19} from="2007" bYear={bYear} maxMult={7.6} lines={[
    { rate: SRC.csp.atm, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "put at the price", tagAt: bRight },
    { rate: SRC.spx.since2007, c: POS, bDraw: o2[0], bLand: o2[1], tag: "the market", tagAt: bMkt },
  ]}><g opacity={rp(t, o1[1] - 0.4, 0.4)}><Pill x={560} y={300} s="also 7.2" size={30} bg={GOLD} /></g></Cmp>;

// crash/m34/reb/m46/paid/else · COVID: put writing −29% vs S&P −34%; rebound +27% vs +46%; the rebound bars glow, the market's is bigger
export const Bars04: React.FC<{ t: number; land: number[]; bReb: number; bPaid: number; bElse: number }> = ({ t, land, bReb, bPaid, bElse }) => {
  const y0 = 540, k = 5.6; const vals = [SRC.covid.putFall, SRC.covid.spxFall, SRC.covid.putRebound, SRC.covid.spxRebound];
  const xs = [520, 760, 1160, 1400]; const lab = ["put writing", "S&P", "put writing", "S&P"]; const gl = rp(t, bPaid, 0.5) * (0.7 + 0.3 * Math.sin(t * 5));
  return <Svg>
    <line x1={360} x2={1560} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={1.5} />
    <g opacity={rp(t, 0, 0.4)}><Pill x={640} y={120} s="COVID crash" size={32} /></g>
    <g opacity={rp(t, bReb, 0.4)}><Pill x={1280} y={120} s="rebound" size={32} /></g>
    {vals.map((v, i) => { const e = rp(t, land[i] - 0.5, 0.5, EZ); const h = v * k * e; const col = i % 2 === 0 ? GOLD : v < 0 ? NEG : POS; const hl = (i === 3 && t >= bElse) || (i >= 2 && gl > 0);
      const v1 = count(t, land[i] - 0.5, 0.5, v);
      return e > 0 && <g key={i}>
        {i >= 2 && gl > 0 && <rect x={xs[i] - 50} y={y0 - h - 8} width={100} height={h + 8} rx={6} fill="none" stroke={col} strokeOpacity={0.35 * gl} strokeWidth={8} />}
        <rect x={xs[i] - 42} y={h < 0 ? y0 : y0 - h} width={84} height={Math.abs(h)} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={hl ? 3.4 : 2} />
        <Lb x={xs[i]} y={h < 0 ? y0 - h + 62 : y0 - h - 22} s={pct(v1, 0, "+")} size={52} c={col} w={400} />
        <Lb x={xs[i]} y={h < 0 ? y0 - 18 : y0 + 44} s={lab[i]} size={27} c={W(0.75)} />
      </g>; })}
    <g opacity={rp(t, bPaid, 0.4)}><Pill x={1160} y={y0 + 110} s="paid to buy the dip" size={28} bg={GOLD} /></g>
    <g opacity={rp(t, bElse, 0.4)}><Lb x={1460} y={y0 - SRC.covid.spxRebound * k + 60} s="everyone else" size={30} c={POS} a="start" /></g>
    {t >= bElse && <Rings x={1400} y={y0 - SRC.covid.spxRebound * k} t={t} at={bElse} c={POS} R={160} />}
  </Svg>;
};

// s3/c1/c2/c3 · the wheel: an orbit with 4 stations lit as named (sell puts → assigned → sell calls → called away), the dot orbits, then repeats
const ST = ["sell puts", "get the shares", "sell calls", "called away"];
export const Wheel04: React.FC<{ t: number; bWheel: number; st: number[]; bRep: number }> = ({ t, bWheel, st, bRep }) => {
  const cx = 960, cy = 560, rx = 440, ry = 220; const P = (a: number) => [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as const;
  const ang = [Math.PI, -Math.PI / 2, 0, Math.PI / 2];
  // dot phase: travels station to station on the beats; after "repeat" keeps spinning
  let ph = 0; for (let i = 1; i < 4; i++) ph += rp(t, st[i] - 0.4, 0.7, EIO); ph += rp(t, bRep - 0.3, 0.7, EIO); if (t > bRep + 0.4) ph += (t - bRep - 0.4) * 1.1;
  const a = Math.PI + ph * (Math.PI / 2); const [dx, dy] = P(a); const eo = rp(t, bWheel, 1.2, EIO);
  const liss = path(Array.from({ length: 241 }, (_, i) => { const u = (i / 240) * Math.PI * 2; return [cx + Math.sin(u * 2 + 0.4) * (rx + 70), cy + Math.sin(u * 3) * (ry + 50)] as const; }));
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}>
      <text x={960} y={118} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={30} letterSpacing="0.08em">STRATEGY 3 OF 8</text>
      <text x={960} y={176} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300}>{STRATS[2]}</text>
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={960 + (i - 3.5) * 34} cy={222} r={i === 2 ? 7 : 4} fill={i < 3 ? POS : "none"} stroke={i < 3 ? POS : W(0.45)} strokeWidth={1.4} />)}
    </g>
    {dr(liss, eo, W(0.14), 1.2)}
    {eo > 0 && <Glow d={`M${cx - rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx - rx},${cy}`} c={W(0.6)} sw={1.8} e={eo} />}
    {ST.map((s, i) => { const e = rp(t, st[i], 0.4); const [x, y] = P(ang[i]); const col = i === 0 || i === 2 ? GOLD : i === 1 ? TEAL : POS; const lx = x + (i === 0 ? -40 : i === 2 ? 40 : 0), ly = y + (i === 1 ? -44 : i === 3 ? 66 : 10);
      return <g key={s} opacity={0.25 + 0.75 * e}>
        <circle cx={x} cy={y} r={14} fill="rgba(4,9,13,0.8)" stroke={col} strokeWidth={2.4} />
        {e > 0 && <circle cx={x} cy={y} r={6} fill={col} />}
        <Rings x={x} y={y} t={t} at={st[i]} c={col} R={110} />
        <g opacity={e}><Lb x={lx} y={ly} s={s} size={30} c={col} a={i === 0 ? "end" : i === 2 ? "start" : "middle"} /></g>
      </g>; })}
    {t >= st[0] && <circle cx={dx} cy={dy} r={10} fill="#fff" />}
    <g opacity={rp(t, bRep, 0.4)}><Big x={cx} y={cy + 30} s="↻" size={110} c={W(0.85)} /></g>
  </Svg>;
};

// theta/joke · "θ gang": a big θ in luminous line, a ring of members; the only activity is waiting: a clock that just ticks
export const Theta04: React.FC<{ t: number; bTheta: number; bGang: number; bOnly: number; bWait: number }> = ({ t, bTheta, bGang, bOnly, bWait }) => {
  const e = rp(t, 0.2, 1.2, EIO); const sec = Math.floor(Math.max(0, t - bOnly) * 1.0); const hand = (sec / 60) * Math.PI * 2 - Math.PI / 2;
  return <Svg>
    <Glow d="M640,300 C540,300 520,420 520,480 C520,540 540,660 640,660 C740,660 760,540 760,480 C760,420 740,300 640,300 Z" c={GOLD} sw={3} e={e} />
    <Glow d="M540,480 L740,480" c={GOLD} sw={3} e={rp(t, 0.9, 0.5)} />
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2 + t * 0.2; const o = rp(t, bGang + i * 0.03, 0.3);
      return o > 0 && <circle key={i} cx={640 + Math.cos(a) * 260} cy={480 + Math.sin(a) * 260} r={5} fill={W(0.85)} opacity={o} />; })}
    <g opacity={rp(t, bTheta, 0.4)}><Pill x={640} y={820} s="θ gang" size={40} bg={GOLD} /></g>
    <g opacity={rp(t, bOnly, 0.5)}>
      <TickRing x={1340} y={480} r={190} t={t} n={60} major={5} c={W(0.6)} spin={0} />
      <line x1={1340} y1={480} x2={1340 + Math.cos(hand) * 165} y2={480 + Math.sin(hand) * 165} stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={1340} cy={480} r={7} fill={GOLD} />
    </g>
    <g opacity={rp(t, bWait, 0.4)}><Pill x={1340} y={760} s="waiting" size={34} /></g>
  </Svg>;
};

// secret/same/pcp · a lock opens; [POP] the cash-secured put pops in (left), the covered call (right); same strike; slide together → ONE curve; put-call parity
export const Parity04: React.FC<{ t: number; bSame: number; bCov: number; bStrike: number; bExact: number; bOne: number; bPcp: number; bParity: number }> = ({ t, bSame, bCov, bStrike, bExact, bOne, bPcp, bParity }) => {
  const m = rp(t, bExact - 0.2, 1.0, EIO); const xl = lerp(540, 960, m), xr = lerp(1380, 960, m); const w = 640, sc = 260, y = 560;
  const lk = rp(t, 0, 0.5) * (1 - rp(t, bSame, 0.3)); const one = t >= bOne;
  return <Svg>
    {lk > 0 && <g opacity={lk}><TickRing x={960} y={500} r={110} t={t} n={40} major={4} c={W(0.6)} /><circle cx={960} cy={486} r={18} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M960,504 L960,540" stroke="#fff" strokeWidth={4} strokeLinecap="round" /><Lb x={960} y={680} s="the secret" size={30} c={W(0.75)} /></g>}
    {t >= bSame && <g opacity={rp(t, bSame, 0.3)} transform={`translate(${xl},${y}) scale(${t < bSame + 0.4 ? slam(t, bSame) * 0.9 + 0.1 : 1}) translate(${-xl},${-y})`}>
      <Curve t={t - bSame} f={CSP} id="pl04" x={xl} y={y} w={w} sc={sc} mono={one ? POS : GOLD} e={rp(t, bSame, 0.8, EIO)} />
      <g opacity={1 - m}><Pill x={xl} y={y + 170} s="cash-secured put" size={28} bg={GOLD} /></g>
    </g>}
    <Hit x={540} y={y - 0.41 * sc} t={t} at={bSame} c={GOLD} R={220} />
    {t >= bCov - 0.1 && <g opacity={rp(t, bCov - 0.1, 0.3)}>
      <Curve t={t - bCov} f={CCv} id="pr04" x={xr} y={y} w={w} sc={sc} mono={one ? POS : TEAL} e={rp(t, bCov - 0.1, 0.8, EIO)} axis={m < 0.95} />
      <g opacity={1 - m}><Pill x={xr} y={y + 170} s="covered call" size={28} bg={TEAL} /></g>
    </g>}
    <g opacity={rp(t, bStrike, 0.4) * (1 - m)}>{[xl, xr].map((xx, i) => <g key={i}><line x1={SX(xx, w, 0.25)} x2={SX(xx, w, 0.25)} y1={y + 60} y2={y - 220} stroke={W(0.6)} strokeDasharray="4 7" /><Lb x={SX(xx, w, 0.25)} y={y - 236} s="same strike" size={26} c={W(0.8)} /></g>)}</g>
    {one && <><Rings x={960} y={y - 0.41 * sc} t={t} at={bOne} c={POS} R={260} /><g opacity={rp(t, bOne, 0.4)}><Lb x={1180} y={y + 120} s="same payoff at expiry" size={30} c={POS} /></g></>}
    <g opacity={rp(t, bPcp, 0.4)}><Pill x={960} y={210} s="put-call parity" size={40} /></g>
    <g opacity={rp(t, bParity, 0.4)}><Lb x={960} y={300} s="S − C = PV(K) − P" size={44} c="#fff" w={300} /></g>
  </Svg>;
};

// glue/comm · the wheel = the two halves glued (left arc = cash-secured put, right arc = covered call) + coral commission ticks on every lap
export const Glue04: React.FC<{ t: number; bTwo: number; bGlued: number; bComm: number }> = ({ t, bTwo, bGlued, bComm }) => {
  const cx = 960, cy = 480, rx = 420, ry = 230; const gap = 120 * (1 - rp(t, bGlued, 0.6, EIO)); const e = rp(t, 0, 1, EIO);
  const half = (side: number) => `M${cx + side * gap},${cy - ry} A${rx},${ry} 0 0 ${side > 0 ? 1 : 0} ${cx + side * gap},${cy + ry}`;
  const lap = Math.max(0, t - bGlued) * 1.2; const a = -Math.PI / 2 + lap * Math.PI;
  const nC = Math.floor(Math.max(0, t - bComm) * 9);
  return <Svg>
    <Glow d={half(-1)} c={GOLD} sw={2.6} e={e} /><Glow d={half(1)} c={TEAL} sw={2.6} e={rp(t, 0.3, 1, EIO)} />
    <g opacity={rp(t, bTwo, 0.4) * (1 - rp(t, bGlued, 0.4))}><Lb x={cx - rx - gap - 30} y={cy + 10} s="cash-secured put" size={30} c={GOLD} a="end" /><Lb x={cx + rx + gap + 30} y={cy + 10} s="covered call" size={30} c={TEAL} a="start" /></g>
    {t >= bGlued && <><Rings x={cx} y={cy - ry} t={t} at={bGlued + 0.5} c="#fff" R={130} /><Rings x={cx} y={cy + ry} t={t} at={bGlued + 0.5} c="#fff" R={130} />
      <circle cx={cx + Math.cos(a) * rx} cy={cy + Math.sin(a) * ry} r={10} fill="#fff" />
      <g opacity={rp(t, bGlued, 0.4)}><Pill x={cx} y={cy + 10} s="the wheel" size={36} /></g></>}
    {Array.from({ length: Math.min(nC, 60) }, (_, i) => { const b = (i * 0.61803) % 1 * Math.PI * 2; const px = cx + Math.cos(b) * (rx + 22), py = cy + Math.sin(b) * (ry + 22);
      return <line key={i} x1={px} y1={py} x2={cx + Math.cos(b) * (rx + 44)} y2={cy + Math.sin(b) * (ry + 44)} stroke={NEG} strokeWidth={2.4} strokeLinecap="round" />; })}
    <g opacity={rp(t, bComm, 0.4)}><Pill x={cx} y={cy + ry + 120} s="+ commissions" size={32} bg={NEG} /></g>
  </Svg>;
};

// tier · chips 3 (cash-secured put 7.2%) and 4 (the wheel) land in "costs you money slowly" + the toll gate flashes
export const Tier04: React.FC<{ t: number; b3: number; b4: number; bCosts: number }> = ({ t, b3, b4, bCosts }) =>
  <Board t={t} show={[0, 1, 2]} land={[[3, b3], [4, b4]]} hl={1}>
    <TollGate x={1760} y={330} s={0.32} t={t} e={rp(t, bCosts, 0.6)} />
  </Board>;

// hook · selling hurts: the short put flashes coral and shakes; "buy the insurance" → it morphs into the protective-put floor under a thin umbrella; "?"
export const Hook04: React.FC<{ t: number; bHurts: number; bWhat: number; bIns: number }> = ({ t, bHurts, bWhat, bIns }) => {
  const u = rp(t, bIns - 0.3, 1.0, EIO); const f = (S: number) => lerp(0.16 - mx(-0.25 - S), S - 0.12 + mx(-0.3 - S), u);
  const hurt = rp(t, bHurts, 0.3) * (1 - u); const sh = shake(t, bHurts, 12);
  const ux = SX(860, 1000, -0.3);
  return <Svg><g transform={`translate(${sh},0)`}>
    <Curve t={t} f={f} id="k04" x={860} y={560} w={1000} sc={300} mono={u > 0.5 ? TEAL : hurt > 0.5 ? NEG : GOLD} e={rp(t, 0, 0.8, EIO)} />
    <g opacity={hurt}><Pill x={600} y={820} s="selling hurts" size={32} bg={NEG} /></g>
    {u > 0 && <g opacity={u}>
      <Glow d={`M${ux - 170},${430} A170,120 0 0 1 ${ux + 170},${430}`} c={TEAL} sw={2.2} e={u} />
      <path d={`M${ux},${430} L${ux},${520} Q${ux},${545} ${ux + 22},${540}`} fill="none" stroke={TEAL} strokeWidth={2} />
      <line x1={SX(860, 1000, -1)} x2={SX(860, 1000, -0.3)} y1={560 + 0.42 * 300} y2={560 + 0.42 * 300} stroke={TEAL} strokeOpacity={0.5} strokeDasharray="3 7" />
      <Pill x={600} y={820} s="buy the insurance?" size={32} bg={TEAL} />
    </g>}
    <QMark t={t} x={1580} y={330} size={240} at={bWhat} fs={false} />
  </g></Svg>;
};
export { Big };
