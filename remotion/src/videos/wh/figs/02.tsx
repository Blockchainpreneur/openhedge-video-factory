// WH v1 · 02_setup — everything public (4 orbit rings around the Hyperliquid logo), the simple plan (radar over the field → gold winners),
// Telegram bots / dashboards, two struck needs, follow the leader, "minus the hedge, minus the fund, minus anybody checking",
// the test (Lissajous scope), the download (field filling from a history ring) and the best traders lit.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { Svg, Lb, Pill, dr, Glow, path, TickRing, WalletField, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { Ptr } from "./01";

// ── pub/every/bal · logo core; broadcast rings on "public"; ring 1 trades, 2 positions, 3 liquidations (coral), 4 balances; "live" blink; blocks on "blockchain".
const RINGS = [{ r: 165, c: "#fff", s: "trades" }, { r: 235, c: TEAL, s: "positions" }, { r: 305, c: NEG, s: "liquidations" }, { r: 375, c: POS, s: "balances" }];
export const PubOrbits: React.FC<{ t: number; bPub: number; on: number[]; bLive: number; bChain: number }> = ({ t, bPub, on, bLive, bChain }) => {
  const cx = 860, cy = 460; const ch = rp(t, bChain, 0.8, EIO);
  return <Svg>
    <TickRing x={cx} y={cy} r={105} t={t} n={60} major={5} o={0.6} e={rp(t, 0, 0.6)} />
    {t >= bPub && <Rings x={cx} y={cy} t={t} at={bPub} c={W(0.8)} R={460} n={3} />}
    {RINGS.map((R0, k) => { const e = rp(t, on[k], 0.6, EIO); if (e <= 0) return null; const n = 10 + k * 4; const sp = (k % 2 ? -1 : 1) * (0.25 - k * 0.03);
      const lx = 1420, ly = 250 + k * 135; const [ax, ay] = Ptr(cx, cy, R0.r, -0.9 + k * 0.42);
      return <g key={k}>
        <circle cx={cx} cy={cy} r={R0.r} fill="none" stroke={R0.c} strokeOpacity={0.55} strokeWidth={1.6} pathLength={1} strokeDasharray={`${e} 1`} transform={`rotate(-90,${cx},${cy})`} />
        {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * sp; const [x, y] = Ptr(cx, cy, R0.r, a); const blk = k === 3 && ch > 0;
          return <g key={i} opacity={e}>{blk ? <rect x={x - 9} y={y - 9} width={18} height={18} rx={3} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={1.8} opacity={c01(ch * n - i)} />
            : <><circle cx={x} cy={y} r={9} fill={R0.c} opacity={0.12} /><circle cx={x} cy={y} r={4} fill={R0.c} /></>}</g>; })}
        <line x1={ax} y1={ay} x2={lx - 110} y2={ly} stroke={R0.c} strokeOpacity={0.45 * e} strokeDasharray="2 6" />
        <g opacity={e}><Pill x={lx} y={ly} s={R0.s} size={30} /></g>
      </g>; })}
    {t >= bLive && <g opacity={rp(t, bLive, 0.3)}><circle cx={1580} cy={655} r={9} fill={NEG} opacity={0.5 + 0.5 * Math.sin((t - bLive) * 9)} /><Lb x={1600} y={665} s="live" size={30} c={NEG} a="start" /></g>}
    {ch > 0 && <g opacity={ch}><Lb x={1420} y={725} s="on-chain" size={30} c={POS} /></g>}
  </Svg>;
};

// ── plan/find · the field appears; "simple plan" → find / copy pills; radar sweep on "find"; the winners light gold on "winning".
export const Radar02: React.FC<{ t: number; bPlan: number; bFind: number; bWin: number }> = ({ t, bPlan, bFind, bWin }) => {
  const cx = 960, cy = 480, r = 320; const sw = rp(t, bFind, 0.4) > 0 ? (t - bFind) * 3.2 - Math.PI / 2 : -Math.PI / 2; const so = rp(t, bFind, 0.3);
  const gold = Math.round(30 * rp(t, bWin - 0.4, 0.8)); const [tx, ty] = Ptr(cx, cy, r + 10, sw); const [bx, by] = Ptr(cx, cy, r + 10, sw - 0.6);
  return <Svg>
    <WalletField x={cx} y={cy} r={r} t={t} n={850} e={rp(t, 0, 0.9)} gold={gold} spin={1} />
    <TickRing x={cx} y={cy} r={r + 30} t={t} n={120} major={10} o={0.45} e={rp(t, 0.2, 0.8)} />
    {so > 0 && <g opacity={so}><path d={`M${cx},${cy} L${tx},${ty} A${r + 10},${r + 10} 0 0 0 ${bx},${by} Z`} fill={GOLD} fillOpacity={0.09} /><line x1={cx} y1={cy} x2={tx} y2={ty} stroke={GOLD} strokeWidth={2.4} /></g>}
    <g opacity={rp(t, bPlan, 0.35)}><Pill x={820} y={110} s="find" size={32} /><Lb x={960} y={122} s="→" size={40} c={C.peach} /><Pill x={1100} y={110} s="copy" size={32} /></g>
    {t >= bWin && <><Rings x={cx} y={cy} t={t} at={bWin} c={GOLD} R={260} n={2} /><g opacity={rp(t, bWin, 0.3)}><Pill x={cx} y={cy + r + 80} s="winning" size={32} bg={GOLD} /></g></>}
  </Svg>;
};

// ── bots/dash · a paper-plane outline (Telegram bots, straight segments) on "Telegram" with message ticks on "bots"; three gauge rings on "dashboards", needles swing on "for".
export const Bots02: React.FC<{ t: number; bTg: number; bBots: number; bDash: number; bNeedle: number }> = ({ t, bTg, bBots, bDash, bNeedle }) => {
  const px = 560, py = 420; const tg = rp(t, bTg, 0.6, EIO); const ds = rp(t, bDash, 0.6, EIO); const nd = rp(t, bNeedle, 0.8, EIO);
  const plane = `M${px - 120},${py + 10} L${px + 130},${py - 90} L${px + 60},${py + 110} L${px - 5},${py + 40} Z M${px - 5},${py + 40} L${px + 130},${py - 90} M${px - 5},${py + 40} L${px - 5},${py + 95} L${px + 25},${py + 65}`;
  return <Svg>
    {tg > 0 && <><Glow d={plane} c="#fff" sw={2.4} e={tg} /><TickRing x={px} y={py} r={200} t={t} n={60} major={6} o={0.4 * tg} /></>}
    {t >= bBots && Array.from({ length: 6 }, (_, i) => { const ph = ((t - bBots) * 0.9 + i / 6) % 1; const [x, y] = [px + 130 + ph * 260, py - 90 - ph * 120 + Math.sin(ph * 9 + i) * 20];
      return <circle key={i} cx={x} cy={y} r={5} fill={POS} opacity={(1 - ph) * rp(t, bBots, 0.3)} />; })}
    <g opacity={tg}><Pill x={px} y={py + 250} s="Telegram bots" size={32} /></g>
    {[0, 1, 2].map((k) => { const gx = 1180 + k * 230, gy = 420; const e = rp(t, bDash + k * 0.12, 0.5, EIO); const a = -Math.PI * 0.9 + (Math.PI * 0.8) * (0.25 + 0.6 * nd * [0.9, 0.7, 1][k]) + Math.sin(t * 3 + k) * 0.05 * nd;
      const [nx, ny] = Ptr(gx, gy, 72, a);
      return e > 0 && <g key={k} opacity={e}>
        <path d={`M${Ptr(gx, gy, 90, -Math.PI * 0.95)[0]},${Ptr(gx, gy, 90, -Math.PI * 0.95)[1]} A90,90 0 1 1 ${Ptr(gx, gy, 90, -Math.PI * 0.05)[0]},${Ptr(gx, gy, 90, -Math.PI * 0.05)[1]}`} fill="none" stroke={[POS, GOLD, LILAC][k]} strokeWidth={2.4} />
        {Array.from({ length: 11 }, (_, i) => { const aa = -Math.PI * 0.95 + (i / 10) * Math.PI * 0.9; const [x0, y0] = Ptr(gx, gy, 76, aa), [x1, y1] = Ptr(gx, gy, 86, aa); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={1.2} />; })}
        <line x1={gx} y1={gy} x2={nx} y2={ny} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><circle cx={gx} cy={gy} r={6} fill="#fff" />
      </g>; })}
    <g opacity={ds}><Pill x={1410} y={py + 250} s="smart-money dashboards" size={32} /></g>
  </Svg>;
};

// ── need/strat · two glyphs struck one by one: market knowledge (candles) on the first "needed", strategy (decision lattice) on the second.
export const NoNeed: React.FC<{ t: number; bS1: number; bG2: number; bS2: number }> = ({ t, bS1, bG2, bS2 }) => {
  const g1 = rp(t, 0, 0.5), g2 = rp(t, bG2, 0.5); const s1 = rp(t, bS1, 0.3, EIO), s2 = rp(t, bS2, 0.3, EIO); const ax = 600, bx = 1320, y = 430;
  const nodes = [[0, -110], [-90, -20], [90, -20], [-140, 80], [-40, 80], [40, 80], [140, 80]] as const; const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return <Svg>
    <circle cx={ax} cy={y} r={200} fill="none" stroke={W(0.22)} strokeDasharray="2 7" opacity={g1} />
    <g opacity={g1 * (1 - 0.5 * s1)}>{Array.from({ length: 7 }, (_, i) => { const x = ax - 150 + i * 50; const up = [1, 0, 1, 1, 0, 1, 1][i]; const m = y + 30 - i * 14 + (up ? 0 : -10); const h = 30 + ((i * 37) % 4) * 10;
      return <g key={i} opacity={c01(g1 * 8 - i)}><line x1={x} x2={x} y1={m - h - 18} y2={m + h + 18} stroke={up ? POS : NEG} strokeWidth={1.4} /><rect x={x - 11} y={m - h} width={22} height={h * 2} fill="none" stroke={up ? POS : NEG} strokeWidth={2} /></g>; })}</g>
    <g opacity={g1}><Pill x={ax} y={y + 270} s="market knowledge" size={32} /></g>
    <Strike x0={ax - 210} y0={y + 150} x1={ax + 210} y1={y - 150} e={s1} />
    <circle cx={bx} cy={y} r={200} fill="none" stroke={W(0.22)} strokeDasharray="2 7" opacity={g2} />
    <g opacity={g2 * (1 - 0.5 * s2)}>{edges.map(([a, b], i) => <line key={i} x1={bx + nodes[a][0]} y1={y + nodes[a][1]} x2={bx + nodes[b][0]} y2={y + nodes[b][1]} stroke={TEAL} strokeWidth={1.8} opacity={c01(g2 * 6 - i * 0.5)} />)}
      {nodes.map(([x, yy], i) => <circle key={i} cx={bx + x} cy={y + yy} r={11} fill="rgba(4,9,13,0.7)" stroke={i ? TEAL : "#fff"} strokeWidth={2} />)}</g>
    <g opacity={g2}><Pill x={bx} y={y + 270} s="strategy" size={32} /></g>
    <Strike x0={bx - 210} y0={y + 150} x1={bx + 210} y1={y - 150} e={s2} />
  </Svg>;
};

// ── follow · a gold leader climbs a mint track; followers queue behind on "follow"; a track-record tick ring + check on "proved".
const TRK = Array.from({ length: 101 }, (_, i) => { const u = i / 100; return [lerp(260, 1660, u), 700 - u * 380 - Math.sin(u * 11) * 34] as const; });
export const Follow02: React.FC<{ t: number; bFol: number; bProv: number; bDo: number }> = ({ t, bFol, bProv, bDo }) => {
  const p = 0.35 + 0.45 * rp(t, 0, 3.2, EIO); const at = (q: number) => TRK[Math.max(0, Math.min(100, Math.round(q * 100)))]; const L = at(p); const pv = rp(t, bProv, 0.6, EIO);
  return <Svg>
    <Glow d={path(TRK.slice(0, Math.round(p * 100) + 1))} c={POS} sw={2.4} />
    {dr(path(TRK.slice(Math.round(p * 100))), 1, W(0.2), 1.6, { strokeDasharray: "2 8" })}
    {Array.from({ length: 7 }, (_, k) => { const e = rp(t, bFol + k * 0.12, 0.4); const F = at(p - 0.06 * (k + 1)); return e > 0 && <circle key={k} cx={F[0]} cy={F[1] + 34} r={7} fill="none" stroke="#fff" strokeWidth={2} opacity={e * (1 - k * 0.1)} />; })}
    <circle cx={L[0]} cy={L[1]} r={13} fill={GOLD} /><circle cx={L[0]} cy={L[1]} r={28} fill="none" stroke={GOLD} strokeOpacity={0.5} />
    {pv > 0 && <TickRing x={L[0]} y={L[1]} r={80} t={t} n={36} major={6} c={GOLD} e={pv} o={0.8} />}
    {pv >= 1 && <g transform={`translate(${L[0] + 70},${L[1] - 70})`}><circle r={24} fill={POS} /><path d="M-10,1 L-2,9 L11,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>}
    {t >= bDo && <Rings x={L[0]} y={L[1]} t={t} at={bDo} c={GOLD} R={200} n={2} />}
    <g opacity={rp(t, bFol, 0.3)}><Lb x={at(p - 0.42)[0] + 40} y={at(p - 0.42)[1] + 100} s="followers" size={28} c={W(0.8)} a="middle" /></g>
  </Svg>;
};

// ── fund/check · "the hedge fund model": three rings (hedge = two mirrored curves, fund = a dot lattice, checks = a magnifier), struck one by one.
export const Minus3: React.FC<{ t: number; on: number[]; strike: number[] }> = ({ t, on, strike }) => {
  const xs = [500, 960, 1420], y = 440; const labels = ["hedge", "fund", "checks"];
  const icon = (k: number, x: number) => {
    if (k === 0) { const a = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [x - 90 + u * 180, y - Math.sin(u * Math.PI * 2) * 50] as const; }); const b = a.map(([xx, yy]) => [xx, 2 * y - yy] as const);
      return <><Glow d={path(a)} c={POS} sw={2.2} /><Glow d={path(b)} c={NEG} sw={2.2} /><line x1={x - 100} x2={x + 100} y1={y} y2={y} stroke={W(0.4)} strokeDasharray="2 6" /></>; }
    if (k === 1) return <>{Array.from({ length: 25 }, (_, i) => <circle key={i} cx={x - 80 + (i % 5) * 40} cy={y - 80 + Math.floor(i / 5) * 40} r={5} fill={GOLD} opacity={0.85} />)}</>;
    return <><circle cx={x - 15} cy={y - 15} r={60} fill="none" stroke="#fff" strokeWidth={2.6} /><line x1={x + 28} y1={y + 28} x2={x + 85} y2={y + 85} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></>;
  };
  return <Svg>
    {xs.map((x, k) => { const e = rp(t, on[k], 0.5); const s = rp(t, strike[k], 0.3, EIO);
      return e > 0 && <g key={k} opacity={e}>
        <TickRing x={x} y={y} r={160} t={t} n={48} major={6} c={s > 0 ? NEG : W(0.5)} o={0.6} />
        <g opacity={1 - 0.6 * s}>{icon(k, x)}</g>
        <Lb x={x} y={y + 245} s={(s > 0 ? "− " : "") + labels[k]} size={34} c={s > 0 ? NEG : "#fff"} />
        <Strike x0={x - 170} y0={y + 130} x1={x + 170} y1={y - 130} e={s} />
        {s > 0 && <Rays x={x} y={y} t={t} at={strike[k]} c={NEG} n={14} r0={165} r1={40} />}
      </g>; })}
  </Svg>;
};

// ── test · "So I tested it": a Lissajous trace (3:2) drawing inside a scope ring; "test" pill + check on "tested".
const LIS = Array.from({ length: 301 }, (_, i) => { const a = (i / 300) * Math.PI * 2; return [960 + Math.sin(3 * a + Math.PI / 2) * 230, 460 + Math.sin(2 * a) * 230] as const; });
export const Tested: React.FC<{ t: number; bTest: number }> = ({ t, bTest }) => {
  const e = rp(t, 0, 1.4, EIO); const ok = rp(t, bTest, 0.4);
  return <Svg>
    <TickRing x={960} y={460} r={300} t={t} n={120} major={10} o={0.55} />
    <line x1={640} x2={1280} y1={460} y2={460} stroke={W(0.15)} /><line x1={960} x2={960} y1={140} y2={780} stroke={W(0.15)} />
    <Glow d={path(LIS)} c={ok > 0 ? POS : "#fff"} sw={2.2} e={e} />
    <g opacity={ok}><Pill x={960} y={850} s="test" size={34} /></g>
    {t >= bTest && <Rings x={960} y={460} t={t} at={bTest} c={POS} R={260} n={2} />}
  </Svg>;
};

// ── dl/best · inflow rays fill the wallet field from "downloaded"; a history ring sweeps on "history"; flash on "every"; Hyperliquid slot + pill on "leaderboard";
// the best traders light gold on "best", ring on "exchange".
const INF = (() => { const R = rng(41); return Array.from({ length: 48 }, (_, i) => ({ a: (i / 48) * Math.PI * 2, ph: R() })); })();
export const Download02: React.FC<{ t: number; bDl: number; bHist: number; bEvery: number; bLb: number; bBest: number; bEx: number }> = ({ t, bDl, bHist, bEvery, bLb, bBest, bEx }) => {
  const cx = 960, cy = 460; const fill = rp(t, bDl, 4.6, EIO); const h = rp(t, bHist, 1.2, EIO); const fl = t >= bEvery && t < bEvery + 0.6 ? 1 - (t - bEvery) / 0.6 : 0;
  const gold = Math.round(40 * rp(t, bBest, 0.7)); const inflow = t < bLb + 0.8 ? rp(t, bDl, 0.4) : 1 - rp(t, bLb + 0.8, 0.5);
  return <Svg>
    {inflow > 0 && INF.map((d, i) => { const ph = ((t * 0.8 + d.ph) % 1); const r0 = 430 - ph * 110; const [x, y] = Ptr(cx, cy, r0, d.a);
      return <circle key={i} cx={x} cy={y} r={3} fill={TEAL} opacity={inflow * (1 - ph) * 0.9} />; })}
    <WalletField x={cx} y={cy} r={300} t={t} n={900} e={fill} gold={gold} tint={1} />
    {fl > 0 && <circle cx={cx} cy={cy} r={305} fill="none" stroke="#fff" strokeWidth={3} opacity={fl} />}
    {h > 0 && <><circle cx={cx} cy={cy} r={355} fill="none" stroke={W(0.2)} />{dr(`M${cx},${cy - 355} A355,355 0 1 1 ${cx - 0.1},${cy - 355}`, h * 0.999, C.peach, 2.6)}
      <g opacity={h}><Lb x={cx + 380} y={cy - 300} s="full history" size={28} c={C.peach} a="start" /></g></>}
    {t >= bEvery && <Rings x={cx} y={cy} t={t} at={bEvery} c={W(0.8)} R={380} n={2} />}
    <g opacity={rp(t, bLb, 0.35)}><Pill x={cx} y={cy + 420} s="public leaderboard" size={32} /></g>
    {t >= bBest && <g opacity={rp(t, bBest, 0.3)}><Lb x={cx - 380} y={cy - 300} s="best traders" size={30} c={GOLD} a="end" /></g>}
    {t >= bEx && <Rings x={cx} y={cy} t={t} at={bEx} c={GOLD} R={200} n={3} />}
  </Svg>;
};

void display; void lerp;
