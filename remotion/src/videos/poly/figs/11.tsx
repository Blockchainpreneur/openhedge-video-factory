// POLY v1 · 11_finale — native figures (thin luminous line art; no CSS/SVG filters).
// Printed numbers (SRC / narration only): $15.35M, $1.03M (ReplayBars), 96% both sides, 1.5% excluded, 66.6%, 92.3%, top 1%, +1.2%, +1.5%, 49 · 52 · 54%.
// Layout-only (never labelled as data): ledger rows, order-book rungs (equal length, no depth), wallet lattices, bet tokens without prices.
// swisstony = GOLD pill (no logo). Never "insiders" without "?"; "nobody accused".
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, EIO, EZ, GOLD, POS, NEG, C, display, SRC, Pulse, Link, DelayClock, ReplayBars, WalletLattice, arc, Strike } from "../motifs";
import { QMark, Promises4 } from "../story";
import { Check } from "../../exits1/figs/10";

type P = readonly [number, number];
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };

/** Thin-line football (World Cup glyph): circle, central pentagon, 5 seams. */
const Ball: React.FC<{ x: number; y: number; r: number; t: number; o?: number }> = ({ x, y, r, t, o = 1 }) => {
  const rot = t * 0.4; const pv = Array.from({ length: 5 }, (_, k) => { const a = rot - Math.PI / 2 + (k / 5) * Math.PI * 2; return [x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36, a] as const; });
  return <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} />
    <circle cx={x} cy={y} r={r + 12} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} />
    <path d={pv.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ") + " Z"} fill="none" stroke="#fff" strokeWidth={2} />
    {pv.map((p, k) => <line key={k} x1={p[0]} y1={p[1]} x2={x + Math.cos(p[2]) * r} y2={y + Math.sin(p[2]) * r} stroke="#fff" strokeOpacity={0.7} strokeWidth={1.6} />)}
  </g>;
};
/** Drawn "≠" (Geist lacks the glyph). */
const NotEq: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 40, c = "#fff", o = 1 }) =>
  <path d={`M${x - s},${y - s * 0.3} H${x + s} M${x - s},${y + s * 0.3} H${x + s} M${x + s * 0.45},${y - s * 0.85} L${x - s * 0.45},${y + s * 0.85}`} stroke={c} strokeWidth={4} strokeLinecap="round" fill="none" opacity={o} />;
/** Node ring with radial ticks. */
const Node: React.FC<{ x: number; y: number; r: number; t: number; c: string; e?: number; spin?: number }> = ({ x, y, r, t, c, e = 1, spin = 6 }) => <g opacity={e}>
  <TickRing x={x} y={y} r={r} t={t} n={48} major={6} c={c} spin={spin} e={e} />
  <circle cx={x} cy={y} r={r - 18} fill="rgba(4,9,13,0.5)" stroke={c} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="2 6" />
</g>;

// ═════════ answer + notk · "Here's the answer" ("?" → "!"), the "!" retires to the corner; Swiss Tony doesn't know more about the World Cup than you:
//   World Cup ball linked equally to swisstony (gold) and you (white); the pill is struck on "more"; "=" lands on "you".  b = [answer, swiss, more, you]
export const Answer11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const mv = rp(t, 0.45, 0.6, EIO); const nk = rp(t, b[1] - 0.05, 0.5);
  return <Svg>
    <QMark t={t} fs={false} at={-0.7} bang={b[0] - 0.1} x={lerp(960, 200, mv)} y={lerp(430, 230, mv)} size={lerp(380, 150, mv)} />
    <g opacity={nk}>
      <Ball x={960} y={330} r={88} t={t} />
      <Pill x={960} y={180} s="World Cup" size={36} />
      <Strike x={960} y={180} w={260} t={t} at={b[2]} />
      <Node x={600} y={600} r={130} t={t} c={GOLD} e={rp(t, b[1], 0.5)} />
      <Node x={1320} y={600} r={130} t={-t} c="#fff" e={rp(t, b[1] + 0.4, 0.5)} />
      <circle cx={600} cy={600} r={14} fill={GOLD} /><circle cx={1320} cy={600} r={14} fill="#fff" />
      <Link x1={900} y1={390} x2={690} y2={510} t={t} at={b[1] + 0.2} c={GOLD} bend={-0.1} />
      <Link x1={1020} y1={390} x2={1230} y2={510} t={t} at={b[1] + 0.5} c={W(0.8)} bend={0.1} />
      <Pill x={600} y={790} s="swisstony" bg={GOLD} size={34} o={rp(t, b[1])} />
      <Pill x={1320} y={790} s="you" size={34} o={rp(t, b[1] + 0.4)} />
      <Big x={960} y={640} s="=" size={130} c="#fff" o={rp(t, b[3] - 0.15, 0.3)} />
      <Lb x={960} y={720} s="same info" size={32} c={W(0.8)} o={rp(t, b[3], 0.4)} />
    </g>
  </Svg>;
};

// ═════════ faster · "It's faster than you": their mint hand runs ahead on the dial; a log-time axis puts swisstony at 0 s and you at 1 min.  b = [faster, you]
const LOGX = (s: number) => s <= 0 ? 1000 : 1090 + ((Math.log10(s) - 1) / (Math.log10(3600) - 1)) * 660;
export const Faster11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 520, cy = 450, R = 220; const run = rp(t, 0.1, 1.4, EIO); const am = -Math.PI / 2 + run * Math.PI * 1.6, ac = -Math.PI / 2 + run * Math.PI * 0.35;
  const H = (a: number, r: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; const [mx, my] = H(am, R * 0.84), [kx, ky] = H(ac, R * 0.7);
  const ay = 520; const ax = rp(t, 0.1, 0.6, EIO);
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={t} n={60} major={5} c={W(0.55)} spin={0} />
    <path d={arc(cx, cy, R * 0.84, run * 0.175, run * 0.8)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={14} />
    <line x1={cx} y1={cy} x2={mx} y2={my} stroke={POS} strokeWidth={4} strokeLinecap="round" /><circle cx={mx} cy={my} r={11} fill={POS} />
    <line x1={cx} y1={cy} x2={kx} y2={ky} stroke={NEG} strokeWidth={3} strokeLinecap="round" /><circle cx={kx} cy={ky} r={8} fill={NEG} />
    <circle cx={cx} cy={cy} r={7} fill="#fff" />
    <Pill x={cx} y={cy + R + 80} s="faster" bg={POS} size={40} o={rp(t, b[0] - 0.15)} />
    <g opacity={ax}>
      <line x1={980} x2={lerp(980, 1790, ax)} y1={ay} y2={ay} stroke={W(0.6)} strokeWidth={1.5} />
      {[0, 10, 60, 600, 3600].map((s, i) => <g key={s}><line x1={LOGX(s)} x2={LOGX(s)} y1={ay - 10} y2={ay + 10} stroke={W(0.6)} strokeWidth={1.5} />
        <Lb x={LOGX(s)} y={ay + 50} s={["0 s", "10 s", "1 min", "10 min", "1 h"][i]} size={28} c={i === 0 ? GOLD : i === 2 ? NEG : W(0.6)} /></g>)}
      <Lb x={1385} y={ay + 95} s="log time" size={28} c={W(0.45)} />
    </g>
    <circle cx={LOGX(0)} cy={ay} r={14} fill={GOLD} opacity={rp(t, 0.3)} /><Pill x={LOGX(0) + 20} y={ay - 70} s="swisstony" bg={GOLD} size={30} o={rp(t, 0.35)} />
    <circle cx={LOGX(60)} cy={ay} r={12} fill={NEG} opacity={rp(t, b[1] - 0.2)} /><Pill x={LOGX(60)} y={ay - 70} s="you" bg={NEG} size={30} o={rp(t, b[1] - 0.2)} />
    <Link x1={LOGX(0)} y1={ay - 4} x2={LOGX(60)} y2={ay - 4} t={t} at={b[1] - 0.2} d={0.5} c={NEG} bend={0.18} />
  </Svg>;
};

// ═════════ price · "it's the price other people come to": equal-length price rungs (layout only), swisstony quoting both sides AT the mid (gold),
//   other people's orders flow into it; 96% both sides ring (SRC.tony.bothPct).  b = [price, other, come]
export const Book11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const bx = 720, mid = 470, st = 44; const e = rp(t, 0, 0.6, EIO); const pr = rp(t, b[0] - 0.15, 0.4);
  return <Svg>
    {Array.from({ length: 13 }, (_, k) => { const i = k - 6; if (i === 0) return null; const y = mid + i * st; const c = i < 0 ? NEG : POS;
      return <g key={k} opacity={e * (0.55 + 0.4 * (1 - Math.abs(i) / 6))}>
        <line x1={bx - 220} x2={bx + 220} y1={y} y2={y} stroke={c} strokeWidth={2} strokeDasharray="6 6" />
        <circle cx={bx - 236} cy={y} r={3} fill={c} /></g>; })}
    <Lb x={bx - 290} y={mid - 4 * st + 10} s="ask" a="end" size={30} c={NEG} o={e} />
    <Lb x={bx - 290} y={mid + 4 * st + 10} s="bid" a="end" size={30} c={POS} o={e} />
    <line x1={bx - 260} x2={bx + 260} y1={mid} y2={mid} stroke={GOLD} strokeWidth={2.6} opacity={pr} />
    <line x1={bx - 260} x2={bx + 260} y1={mid} y2={mid} stroke={GOLD} strokeOpacity={0.18} strokeWidth={12} opacity={pr} />
    <Lb x={bx - 290} y={mid + 10} s="mid" a="end" size={30} c={GOLD} o={pr} />
    <circle cx={bx} cy={mid - st / 2} r={8} fill={NEG} opacity={pr} /><circle cx={bx} cy={mid + st / 2} r={8} fill={POS} opacity={pr} />
    <circle cx={bx} cy={mid} r={16} fill={GOLD} opacity={pr} /><Pulse x={bx} y={mid} t={t} at={b[0]} c={GOLD} R={160} />
    <Pill x={bx} y={170} s="the price" bg={GOLD} size={40} o={pr} />
    {[0, 1, 2, 3, 4].map((k) => { const sy = 250 + k * 110; return <g key={k}>
      <circle cx={1560} cy={sy} r={9} fill="#fff" opacity={rp(t, b[1] - 0.2 + k * 0.08)} />
      <Link x1={1545} y1={sy} x2={bx + 30} y2={mid} t={t} at={b[1] + k * 0.1} d={0.6} c={W(0.6)} bend={(k - 2) * 0.06} /></g>; })}
    <Pill x={1560} y={140} s="other people" size={32} o={rp(t, b[1] - 0.1)} />
    <g opacity={rp(t, b[2] - 0.2, 0.5) * 0.8}>
      <circle cx={1190} cy={780} r={62} fill="none" stroke={W(0.2)} strokeWidth={6} />
      <path d={arc(1190, 780, 62, 0, (SRC.tony.bothPct / 100) * rp(t, b[2] - 0.2, 0.8, EIO))} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <Big x={1290} y={798} s={`${SRC.tony.bothPct}%`} size={56} c={GOLD} a="start" />
      <Lb x={1450} y={790} s="both sides" size={28} c={W(0.7)} a="start" />
    </g>
  </Svg>;
};

// ═════════ bets · "The bets were never the edge": an arc of bet tokens (YES/NO rings, no prices), "the bets" struck on "never"; ≠ the gold "edge" ring.  b = [bets, never, edge]
export const Bets11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 620, cy = 470; const ed = rp(t, b[2] - 0.2, 0.5); const nv = rp(t, b[1], 0.4);
  return <Svg>
    {Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (0.15 + (k / 8) * 0.7) + Math.PI; const r = 250; const x = cx + Math.cos(a) * r * 1.15, y = cy + 120 + Math.sin(a) * r; const yes = k % 3 !== 1; const c = yes ? POS : NEG;
      return <g key={k} opacity={rp(t, k * 0.05, 0.35) * (1 - 0.6 * nv)} transform={`translate(${x},${y + Math.sin(t * 1.5 + k) * 6})`}>
        <circle r={44} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.2} /><circle r={54} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={8} />
        <text y={10} textAnchor="middle" fill={c} fontFamily={display} fontSize={28} letterSpacing="0.06em">{yes ? "YES" : "NO"}</text></g>; })}
    <Pill x={cx} y={560} s="the bets" size={40} o={rp(t, b[0] - 0.1)} />
    <Strike x={cx} y={560} w={240} t={t} at={b[1]} />
    <NotEq x={1060} y={500} s={42} o={rp(t, b[1] + 0.2, 0.3)} />
    <g opacity={ed}>
      <TickRing x={1420} y={490} r={200} t={t} n={72} major={6} c={GOLD} spin={5} e={ed} />
      <circle cx={1420} cy={490} r={170} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeOpacity={0.35} strokeDasharray="2 7" />
      {[0, 1, 2].map((k) => { const ph = (t * 0.6 + k / 3) % 1; return <circle key={k} cx={1420} cy={490} r={200 + ph * 120} fill="none" stroke={GOLD} strokeOpacity={0.35 * (1 - ph)} strokeWidth={1.5} />; })}
      <Pill x={1420} y={505} s="the edge" bg={GOLD} size={44} />
    </g>
  </Svg>;
};

// ═════════ when · "The edge was when, and at what price": "edge" pill links into two dials — a ticking clock (when) and a price ring with the mid (price).  b = [when, price]
export const When11: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const lx = 600, rx = 1320, y = 520, R = 175; const wh = rp(t, b[0] - 0.15, 0.4); const pr = rp(t, b[1] - 0.15, 0.4); const sec = Math.floor(t * 2) / 2;
  const sa = -Math.PI / 2 + (sec / 30) * Math.PI * 2 * 3;
  return <Svg>
    <Pill x={960} y={160} s="the edge" bg={GOLD} size={42} o={rp(t, 0.05)} />
    <Link x1={900} y1={200} x2={lx + 40} y2={y - R - 20} t={t} at={b[0] - 0.4} c={POS} bend={0.12} />
    <Link x1={1020} y1={200} x2={rx - 40} y2={y - R - 20} t={t} at={b[1] - 0.4} c={GOLD} bend={-0.12} />
    <g opacity={0.35 + 0.65 * wh}>
      <TickRing x={lx} y={y} r={R} t={t} n={60} major={5} c={wh > 0.5 ? POS : W(0.5)} spin={0} />
      <line x1={lx} y1={y} x2={lx + Math.cos(sa) * R * 0.85} y2={y + Math.sin(sa) * R * 0.85} stroke={POS} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={lx} cy={y} r={7} fill="#fff" /><circle cx={lx} cy={y - R * 0.86} r={10} fill={POS} />
      <Pill x={lx} y={y + R + 80} s="when" bg={POS} size={44} o={wh} />
    </g>
    <g opacity={0.35 + 0.65 * pr}>
      <TickRing x={rx} y={y} r={R} t={t} n={100} major={10} c={pr > 0.5 ? GOLD : W(0.5)} spin={-3} />
      <line x1={rx - R * 0.8} x2={rx + R * 0.8} y1={y} y2={y} stroke={GOLD} strokeWidth={2.4} />
      {[-3, -2, -1, 1, 2, 3].map((i) => <line key={i} x1={rx - R * 0.55} x2={rx + R * 0.55} y1={y + i * 30} y2={y + i * 30} stroke={i < 0 ? NEG : POS} strokeOpacity={0.5} strokeDasharray="3 6" />)}
      <circle cx={rx} cy={y} r={13} fill={GOLD} /><Pulse x={rx} y={y} t={t} at={b[1]} c={GOLD} R={140} />
      <Pill x={rx} y={y + R + 80} s="what price" bg={GOLD} size={44} o={pr} />
    </g>
  </Svg>;
};

// ═════════ call / sec / point · CALLBACK "every trade on Polymarket is public, to the second": a seconds dial stepping each second; a public ledger of fills
//   (layout only) whose timestamp column lights up on "second"; a link from the dial into that column; "the whole point" pulses one timestamp.  b = [polymarket, public, second, point]
export const Second11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 500, cy = 450, R = 230; const s = Math.floor(t); const fr = t - s; const step = s + c01(fr / 0.12); const ang = -Math.PI / 2 + (step / 60) * Math.PI * 2;
  const sc = rp(t, b[2] - 0.1, 0.4); const pt = rp(t, b[3] - 0.3, 0.5); const lx = 1000, lw = 760, rh = 64; const off = (t * 26) % rh;
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={t} n={60} major={5} c={sc > 0.5 ? C.peach : W(0.55)} spin={0} />
    <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * R * 0.88} y2={cy + Math.sin(ang) * R * 0.88} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
    <circle cx={cx + Math.cos(ang) * R * 0.88} cy={cy + Math.sin(ang) * R * 0.88} r={8} fill={C.peach} /><circle cx={cx} cy={cy} r={7} fill="#fff" />
    {sc > 0 && <Pulse x={cx} y={cy} t={t} at={b[2]} c={C.peach} R={200} n={2} />}
    <Pill x={cx} y={cy + R + 90} s="to the second" bg={C.peach} size={40} o={sc} />
    <defs><clipPath id="p11-led"><rect x={lx - 30} y={230} width={lw + 60} height={rh * 8} /></clipPath></defs>
    <g clipPath="url(#p11-led)" opacity={rp(t, 0.1, 0.5)}>{Array.from({ length: 9 }, (_, i) => { const y = 230 + i * rh - off + rh / 2; const hot = i === 4 && pt > 0;
      return <g key={i}>
        <circle cx={lx + 12} cy={y} r={8} fill="#fff" opacity={0.7} />
        <rect x={lx + 40} y={y - 9} width={150} height={18} rx={9} fill="none" stroke={W(0.45)} strokeWidth={1.5} />
        <rect x={lx + 210} y={y - 9} width={240} height={18} rx={9} fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="3 5" />
        <rect x={lx + 480} y={y - 13} width={250} height={26} rx={13} fill={sc > 0.5 ? (hot ? GOLD : C.peach) : "none"} fillOpacity={hot ? 0.5 : 0.18 * sc} stroke={hot ? GOLD : sc > 0.5 ? C.peach : W(0.45)} strokeWidth={hot ? 3 : 1.6} />
        {[0, 1, 2].map((k) => <circle key={k} cx={lx + 530 + k * 75} cy={y} r={3.5} fill={sc > 0.5 ? "#fff" : W(0.4)} />)}
      </g>; })}</g>
    <line x1={lx - 30} x2={lx + lw + 30} y1={230} y2={230} stroke={W(0.3)} /><line x1={lx - 30} x2={lx + lw + 30} y1={230 + rh * 8} y2={230 + rh * 8} stroke={W(0.3)} />
    <Lb x={lx + 605} y={210} s="time" size={28} c={sc > 0.5 ? C.peach : W(0.6)} o={rp(t, 0.3)} />
    <Pill x={lx + 300} y={160} s="Polymarket" size={34} o={rp(t, b[0] - 0.1)} />
    <Pill x={lx + 380} y={820} s="public" bg={POS} size={38} o={rp(t, b[1] - 0.1)} />
    <Link x1={cx + R + 20} y1={cy - 20} x2={lx + 470} y2={cy - 10} t={t} at={b[2]} d={0.5} c={C.peach} bend={-0.15} />
    {pt > 0 && <Pulse x={lx + 605} y={230 + 4 * rh - off + rh / 2} t={t} at={b[3] - 0.3} c={GOLD} R={120} n={2} />}
  </Svg>;
};

// ═════════ copy / cant · "You can copy every trade. You can't copy the second it happened": their fill rows (gold) duplicated into my rows (mint dashed),
//   every field copied by a link — except the time field: struck coral, "+1 min" on the DelayClock.  b = [copy, every, cant, second]
const COLS = [{ k: "side", x: 470, w: 120 }, { k: "size", x: 660, w: 200 }, { k: "market", x: 920, w: 240 }, { k: "time", x: 1210, w: 200 }];
export const CopyRow11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const top = [250, 320, 390], bot = [560, 630, 700]; const cp = (i: number) => rp(t, (i === 0 ? b[0] : b[1]) + i * 0.15, 0.4, EIO); const ct = rp(t, b[2] + 0.1, 0.4);
  const row = (y: number, col: string, dash: boolean, e: number, tm: boolean) => <g opacity={e}>
    {COLS.map((c, j) => { const isT = j === 3; const cc = isT && tm ? NEG : col;
      return <rect key={j} x={c.x - c.w / 2} y={y - 15} width={c.w} height={30} rx={15} fill={cc} fillOpacity={isT && tm ? 0.12 : 0.1} stroke={cc} strokeWidth={2} strokeDasharray={dash ? "6 5" : undefined} />; })}
  </g>;
  return <Svg>
    {COLS.map((c) => <Lb key={c.k} x={c.x} y={190} s={c.k} size={28} c={c.k === "time" ? GOLD : W(0.6)} o={rp(t, 0.1)} />)}
    <Pill x={250} y={320} s="theirs" bg={GOLD} size={32} o={rp(t, 0.05)} />
    <Pill x={250} y={630} s="mine" bg={POS} size={32} o={rp(t, b[0])} />
    {top.map((y, i) => <g key={i}>{row(y, GOLD, false, rp(t, i * 0.08, 0.3), false)}<Lb x={1210} y={y + 10} s="t₀" size={28} c="#fff" /></g>)}
    {bot.map((y, i) => { const e = cp(i); return <g key={i}>
      {COLS.map((c, j) => <Link key={j} x1={c.x} y1={top[i] + 18} x2={c.x} y2={y - 18} t={t} at={(i === 0 ? b[0] : b[1]) + i * 0.15 - 0.1} d={0.4} c={j === 3 ? (ct > 0.5 ? NEG : W(0.5)) : POS} o={0.45 * (1 - 0.6 * rp(t, b[2] + 0.3, 0.5))} />)}
      {row(y, POS, true, e, ct > 0.5)}
      <Strike x={1210} y={y} w={180} t={t} at={b[2] + 0.1 + i * 0.12} />
    </g>; })}
    <Big x={700} y={850} s="copy: every trade" size={44} c={POS} o={rp(t, b[1], 0.4) * (1 - ct)} />
    <Big x={700} y={850} s="copy: the second" size={44} c={NEG} o={ct} />
    <Strike x={700} y={835} w={380} t={t} at={b[3]} />
    <DelayClock x={1610} y={500} r={140} t={t} lag={1 / 60} at={b[2] + 0.1} d={0.7} label="+1 min" e={rp(t, b[2] - 0.3, 0.4)} />
  </Svg>;
};

// ═════════ rule / stamp / stamp2 · the seal stamps "trades: free" (mint), then a coral strike "timestamp: not". A ring of chain blocks orbits the seal.
//   b = [stamp, blockchain, free, stamp2, isnt]
export const Seal11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const hv = rp(t, 0, 0.6); const hit = c01((t - b[0]) / 0.16); const sc = t < b[0] ? 1.28 + 0.02 * Math.sin(t * 4) : lerp(1.28, 1, hit * hit);
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const sh = shk(b[0], 6) + shk(b[3], 4); const op = t < b[0] ? 0.35 * hv : 1; const s2 = rp(t, b[3] - 0.05, 0.5, EIO);
  const rings = (t0: number, col: string) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}${k}`} cx={cx} cy={cy} r={280 + ph * 260} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });
  const ch = rp(t, b[1] - 0.3, 0.8, EIO);
  return <Svg>
    <Pill x={960} y={110} s="the rule" size={34} o={rp(t, 0.1)} />
    {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2 + t * 0.12; const x = cx + Math.cos(a) * 395, y = cy + Math.sin(a) * 330; const s = 22; const a2 = ((k + 1) / 14) * Math.PI * 2 + t * 0.12;
      return <g key={k} opacity={ch * 0.75}>
        <path d={`M${x},${y - s} L${x + s},${y - s / 2} L${x + s},${y + s / 2} L${x},${y + s} L${x - s},${y + s / 2} L${x - s},${y - s / 2} Z`} fill="none" stroke={C.peach} strokeWidth={1.6} />
        <line x1={x} y1={y} x2={cx + Math.cos(a2) * 395} y2={cy + Math.sin(a2) * 330} stroke={C.peach} strokeOpacity={0.3} strokeWidth={1.2} strokeDasharray="2 6" /></g>; })}
    {rings(b[0], POS)}{rings(b[3], NEG)}
    <g transform={`translate(${cx + sh},${cy}) scale(${sc}) translate(${-cx},${-cy})`} opacity={op}>
      <TickRing x={cx} y={cy} r={280} t={t} n={96} major={8} c={C.peach} spin={1.5} />
      <circle cx={cx} cy={cy} r={250} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={232} fill="none" stroke={C.peach} strokeWidth={1.2} strokeDasharray="2 6" />
      <circle cx={cx} cy={cy} r={300} fill="none" stroke={NEG} strokeWidth={2.5} pathLength={1} strokeDasharray={`${s2} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      <Lb x={cx} y={cy - 120} s="public chain" size={30} c={C.peach} o={rp(t, b[1] - 0.2, 0.4)} />
      <Lb x={cx} y={cy - 10} s="trades: free" size={56} c={POS} w={400} o={rp(t, b[2] - 0.15, 0.35)} />
      <Lb x={cx} y={cy + 80} s="timestamp: not" size={52} c={NEG} w={400} o={rp(t, b[4] - 0.15, 0.35)} />
    </g>
  </Svg>;
};

// ═════════ fine · the fine print: 4 chips on top (current lit, earlier checked); a hero figure per item.
//   k = 0 intro · 1 best case (ReplayBars callback + flat price line) · 2 several wallets · 3 nobody accused · 4 1.5% excluded.  b = local beats of the item.
const CHIPS = ["best case", "several wallets", "nobody accused", `${SRC.excludedPct}% excluded`]; const CX = [400, 770, 1150, 1520];
export const Fine11: React.FC<{ t: number; k: number; b: number[] }> = ({ t, k, b }) => {
  const chips = <g>{CHIPS.map((s, i) => { const cur = i === k - 1; const done = i < k - 1; const e = k === 0 ? rp(t, 0.3 + i * 0.15, 0.4) : 1;
    return <g key={s} opacity={e}><Pill x={CX[i]} y={140} s={s} size={30} bg={cur ? "#fff" : done ? POS : "rgba(255,255,255,0.35)"} o={cur ? 1 : done ? 0.7 : 0.4} />
      {done && <Check e={1} x={CX[i] + s.length * 8.4 + 38} y={115} r={18} />}</g>; })}</g>;
  if (k === 0) { const sw = rp(t, 0.2, 1.2, EIO);
    return <Svg>{chips}
      <TickRing x={960} y={500} r={230} t={t} n={72} major={6} c={W(0.5)} e={rp(t, 0, 0.8, EIO)} />
      <circle cx={960} cy={500} r={205} fill="rgba(4,9,13,0.5)" stroke={W(0.2)} strokeDasharray="2 8" />
      <Pill x={960} y={515} s="fine print" size={48} o={rp(t, 0.05)} />
      <g opacity={rp(t, 0.2, 0.3)}><circle cx={lerp(300, 1600, sw)} cy={150} r={70} fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={lerp(300, 1600, sw) + 50} y1={200} x2={lerp(300, 1600, sw) + 100} y2={250} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
    </Svg>; }
  if (k === 1) { // b = [best, no, impact]
    const ord = (j: number) => { const ph = ((t * 0.5 + j / 5) % 1); return [lerp(1120, 1760, (j + 0.5) / 5), lerp(260, 500, ph), ph] as const; };
    return <Svg>{chips}
      <ReplayBars t={t} show={[0, 3]} land={[0.05, 0.3]} x={600} y={760} w={840} hMax={430} hl={3} />
      <Pill x={600 - 420 + 140 * 3.5} y={600} s="best case" bg={POS} size={34} o={rp(t, b[0] - 0.1)} />
      <line x1={1100} x2={1780} y1={500} y2={500} stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 8" opacity={rp(t, 0.2)} />
      <Lb x={1440} y={545} s="price" size={30} c={W(0.6)} o={rp(t, 0.3)} />
      {Array.from({ length: 5 }, (_, j) => { const [x, y, ph] = ord(j); return <circle key={j} cx={x} cy={y} r={9} fill={POS} opacity={rp(t, 0.3 + j * 0.1) * (1 - ph * 0.6)} />; })}
      <Pill x={1440} y={640} s="no price impact" size={36} o={rp(t, b[1] - 0.1)} />
      {[0, 1, 2].map((j) => { const ph = rp(t, b[2] + j * 0.12, 0.6, EZ); return ph > 0 && ph < 1 ? <line key={j} x1={1100} x2={1780} y1={500} y2={500} stroke={POS} strokeOpacity={0.6 * (1 - ph)} strokeWidth={2 + 8 * ph} /> : null; })}
    </Svg>; }
  if (k === 2) { // b = [person, several, wallets]
    const px = 640, py = 500; const nodes: P[] = [[1260, 290], [1450, 430], [1450, 600], [1260, 740]];
    return <Svg>{chips}
      <Node x={px} y={py} r={150} t={t} c="#fff" e={rp(t, 0, 0.5)} />
      <circle cx={px} cy={py - 40} r={34} fill="none" stroke="#fff" strokeWidth={2.4} />
      <path d={`M${px - 70},${py + 70} Q${px},${py - 20} ${px + 70},${py + 70}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      <Lb x={px} y={py + 220} s="1 person" size={36} c="#fff" o={rp(t, b[0])} />
      {nodes.map(([x, y], j) => { const e = rp(t, b[1] - 0.1 + j * 0.12, 0.4); return <g key={j}>
        <Link x1={px + 150} y1={py} x2={x - 60} y2={y} t={t} at={b[1] - 0.2 + j * 0.12} d={0.45} c={GOLD} bend={(j - 1.5) * 0.08} />
        <g opacity={e}><circle cx={x} cy={y} r={54} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2} />
          {Array.from({ length: 9 }, (_, q) => <circle key={q} cx={x - 22 + (q % 3) * 22} cy={y - 22 + Math.floor(q / 3) * 22} r={4} fill={GOLD} opacity={0.8} />)}</g></g>; })}
      <Lb x={1660} y={525} s="wallets" size={36} c={GOLD} a="start" o={rp(t, b[2] - 0.1)} />
    </Svg>; }
  if (k === 3) { // b = [nobody, accused, insider]
    const lx = lerp(560, 960, rp(t, b[1] - 0.4, 0.8, EIO)) + Math.sin(t * 1.4) * 30 * (1 - rp(t, b[1], 0.5)); const ly = 500 + Math.cos(t * 1.1) * 60 * (1 - rp(t, b[1], 0.5));
    return <Svg>{chips}
      <WalletLattice t={t} x={960} y={520} cols={44} rows={14} step={26} o={1} />
      <g><circle cx={lx} cy={ly} r={130} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} /><circle cx={lx} cy={ly} r={142} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} />
        <line x1={lx + 92} y1={ly + 92} x2={lx + 170} y2={ly + 170} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
      <Pill x={lx} y={ly + 14} s="insiders?" size={34} o={rp(t, 0.1) * (1 - rp(t, b[1], 0.3))} />
      <Pill x={lx} y={ly + 14} s="nobody accused" size={36} o={rp(t, b[1])} />
      <Lb x={1500} y={330} s="?" size={120} c={C.peach} o={rp(t, b[2] - 0.2, 0.4)} />
    </Svg>; }
  // k === 4 · b = [onehalf, volume, left, data, polymarket]
  const cx = 720, cy = 520, R = 240; const ex = SRC.excludedPct / 100; const d = rp(t, b[1] - 0.3, 1.0, EIO);
  return <Svg>{chips}
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.15)} strokeWidth={10} />
    <path d={arc(cx, cy, R, 0, (1 - ex) * d)} fill="none" stroke={POS} strokeWidth={10} strokeLinecap="butt" />
    <path d={arc(cx, cy, R, 1 - ex, 1)} fill="none" stroke={NEG} strokeWidth={22} opacity={rp(t, b[2] - 0.1, 0.3)} />
    <circle cx={cx} cy={cy} r={R - 60} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="4 7" opacity={rp(t, b[4] - 0.2, 0.4)} />
    <circle cx={cx} cy={cy} r={R - 90} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={1.6} opacity={rp(t, b[3] - 0.2, 0.4)} />
    <Lb x={cx} y={cy - 10} s="volume" size={34} c={W(0.75)} o={rp(t, b[1] - 0.2)} />
    <Pill x={cx} y={cy + 50} s="my data" bg={POS} size={30} o={rp(t, b[3] - 0.1)} />
    <Pill x={cx} y={cy + 110} s="Polymarket" size={30} o={rp(t, b[4] - 0.1)} />
    <Link x1={cx + 30} y1={cy - R - 10} x2={1300} y2={430} t={t} at={b[2]} c={NEG} bend={-0.15} />
    <Big x={1500} y={480} s={`${SRC.excludedPct}%`} size={140} c={NEG} o={rp(t, b[0] - 0.15, 0.3)} />
    <Lb x={1500} y={545} s="of volume" size={34} c={W(0.8)} o={rp(t, b[1] - 0.1)} />
    <Pill x={1500} y={640} s="left out" bg={NEG} size={38} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ prom · the four promises with checks, each value on its words.  win = item starts, chk = check times, b = [two, ninety-two, winners, random, coin, oil, plug]
export const Prom11: React.FC<{ t: number; win: [number, number, number, number]; chk: [number, number, number, number]; b: number[] }> = ({ t, win, chk, b }) => {
  const xs = [330, 750, 1170, 1590], y = 770; const cur = win.filter((w) => t >= w).length - 1;
  return <><Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
    <Svg>
      <g opacity={rp(t, b[0] - 0.15, 0.3)}><Lb x={xs[0] - 85} y={y} s={`${SRC.lostPct}%`} size={48} c={NEG} w={300} /><Lb x={xs[0] - 85} y={y + 42} s="lose" size={28} c={W(0.75)} /></g>
      <g opacity={rp(t, b[1] - 0.15, 0.3)}><Lb x={xs[0] + 85} y={y} s={`${SRC.top1SharePct}%`} size={48} c={GOLD} w={300} /><Lb x={xs[0] + 85} y={y + 42} s="top 1%" size={28} c={W(0.75)} /></g>
      <g opacity={rp(t, b[2] - 0.15, 0.3)}><Lb x={xs[1] - 105} y={y} s={`+${SRC.copy1m}%`} size={48} c={POS} w={300} /><Lb x={xs[1] - 105} y={y + 42} s="winners" size={28} c={W(0.75)} /></g>
      <Lb x={xs[1]} y={y} s="≈" size={48} c="#fff" o={rp(t, b[3] - 0.15, 0.3)} />
      <g opacity={rp(t, b[3] - 0.15, 0.3)}><Lb x={xs[1] + 105} y={y} s={`+${SRC.random1m}%`} size={48} c="#fff" w={300} /><Lb x={xs[1] + 105} y={y + 42} s="random" size={28} c={W(0.75)} /></g>
      <g opacity={rp(t, b[4] - 0.15, 0.3)}><Lb x={xs[2]} y={y} s={`${SRC.oil.map((o) => o.p).join(" · ")}%`} size={46} c="#fff" w={300} /><Lb x={xs[2]} y={y + 42} s="coin flip · oil" size={28} c={W(0.75)} /></g>
      <g opacity={rp(t, b[6] - 0.1, 0.3)}>{[0, 1, 2].map((k) => { const ph = (Math.max(0, t - b[6]) * 0.7 + k / 3) % 1; return <circle key={k} cx={xs[3]} cy={y + 10} r={14 + ph * 50} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}
        <circle cx={xs[3]} cy={y + 10} r={10} fill={C.peach} /></g>
    </Svg></>;
};
