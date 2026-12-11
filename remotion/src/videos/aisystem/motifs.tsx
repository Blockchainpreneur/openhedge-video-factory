// AISYSTEM v1 — shared motifs (orchestrator-owned; act agents import, never edit; copy under a new name into your figs file for variants).
// Style: thin luminous line art (1.5–3 px). POS (mint) = profit / the hero (the right to do nothing, timing), NEG (coral) = losses, GOLD = the Nasdaq / the machine's own data,
// TEAL = the other 9 markets, LILAC = luck tests / coins, C.peach = volatility. No CSS filter and no SVG <filter> anywhere. Glow = stacked strokes.
// NO INVENTED DATA: only SRC/EXT/narration numbers; unknown paths dashed neutral or omitted.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots,
  LuckDial, vc, sm, ZeroBars, Clock, NewsCard } from "../news830/motifs";
export { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, fmtN, Pulse, Link, Fly, GA, arc, Strike, POS, NEG, C, display, MINUS, money, pct, xr, XMeter, MinuteRing, Slots,
  LuckDial, vc, sm, ZeroBars, Clock, NewsCard };
import { SRC } from "./data";

/** feature-group colours (765 = 69 Nasdaq GOLD + 660 other markets TEAL + 17 mood LILAC + 19 volatility peach). */
export const GROUPS = [
  { k: "Nasdaq", n: SRC.feat.nasdaq, c: GOLD },
  { k: "other markets", n: SRC.feat.others, c: TEAL },
  { k: "mood", n: SRC.feat.mood, c: LILAC },
  { k: "volatility", n: SRC.feat.vol, c: C.peach },
] as const;

/** THE MACHINE — the 765 inputs as a lattice of small squares (cols × rows, filled group by group in order). `lit[g]` = 0..1 fill of group g (staggered pop-in),
 *  `hl` dims other groups to 25 %, `scramble` 0..1 jitters every cell then snaps back (the leak test: nothing moves in the end), `shimmer` idle twinkle. */
export const InputGrid: React.FC<{ t: number; x?: number; y?: number; cols?: number; cell?: number; gap?: number; lit?: number[]; hl?: number; scramble?: number; o?: number }> =
  ({ t, x = 960, y = 470, cols = 45, cell = 14, gap = 5, lit = [1, 1, 1, 1], hl, scramble = 0, o = 1 }) => {
  const N = SRC.feat.total; const rows = Math.ceil(N / cols); const st = cell + gap; const x0 = x - (cols * st) / 2, y0 = y - (rows * st) / 2;
  let base = 0; const out: React.ReactNode[] = [];
  GROUPS.forEach((g, gi) => { const f = c01(lit[gi] ?? 0); const show = Math.round(g.n * f); const dim = hl === undefined || hl === gi ? 1 : 0.25;
    for (let j = 0; j < show; j++) { const i = base + j; const cx = x0 + (i % cols) * st, cy = y0 + Math.floor(i / cols) * st;
      const jx = scramble > 0 ? Math.sin(i * 12.9898 + t * 23) * 9 * scramble : 0, jy = scramble > 0 ? Math.cos(i * 78.233 + t * 19) * 9 * scramble : 0;
      const tw = 0.55 + 0.45 * Math.sin(t * 2.1 + i * 0.73);
      out.push(<rect key={i} x={cx + jx} y={cy + jy} width={cell} height={cell} rx={2} fill={g.c} fillOpacity={0.18 + 0.5 * tw * dim} stroke={g.c} strokeOpacity={dim} strokeWidth={1.2} />); }
    base += g.n; });
  return <g opacity={o}>{out}</g>;
};

/** THE BRAIN — the committee: 4 specialist nodes on an arc (Nasdaq GOLD · other markets TEAL · mood LILAC · volatility peach) → a judge node above;
 *  the GIANT (one big ring, all 765) to the right. e = [specialists, judge, giant] 0..1; `champ` 0..1 crowns the giant (mint ring + "CHAMPION" pill); `pulse` = packets flow. */
export const Committee: React.FC<{ t: number; x?: number; y?: number; e?: number[]; champ?: number; o?: number; labels?: boolean; pulse?: boolean }> =
  ({ t, x = 700, y = 560, e = [1, 1, 1], champ = 0, o = 1, labels = true, pulse = true }) => {
  const sp = [-150, -55, 55, 150].map((a, i) => ({ px: x + a * 1.9, py: y + 150 - Math.abs(a) * 0.35, c: GROUPS[i].c, k: ["Nasdaq", "markets", "mood", "volatility"][i] }));
  const jx = x, jy = y - 170; const gx = x + 720, gy = y - 20; const es = c01(e[0] ?? 0), ej = c01(e[1] ?? 0), eg = c01(e[2] ?? 0); const ch = c01(champ);
  return <g opacity={o}>
    {sp.map((s, i) => { const k = c01(es * 4 - i); if (k <= 0) return null; const r = 46 + 3 * Math.sin(t * 2.4 + i);
      return <g key={i} opacity={k}>
        {ej > 0 && <Link x1={s.px} y1={s.py - r} x2={jx} y2={jy + 62} t={t} at={0} d={0.01} c={s.c} o={0.55 * ej} packet={pulse} />}
        <circle cx={s.px} cy={s.py} r={r * k} fill="rgba(4,9,13,0.6)" stroke={s.c} strokeWidth={2.4} />
        <circle cx={s.px} cy={s.py} r={r * 0.55} fill="none" stroke={s.c} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="2 5" transform={`rotate(${t * 40 * (i % 2 ? 1 : -1)} ${s.px} ${s.py})`} />
        {labels && <Lb x={s.px} y={s.py + r + 42} s={s.k} size={28} c={s.c} />}
      </g>; })}
    {ej > 0 && <g opacity={ej}>
      <circle cx={jx} cy={jy} r={62} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <path d={`M${jx - 30},${jy - 6} L${jx + 30},${jy - 6} M${jx},${jy - 26} L${jx},${jy + 26} M${jx - 30},${jy - 6} L${jx - 40},${jy + 16} L${jx - 20},${jy + 16} Z M${jx + 30},${jy - 6} L${jx + 20},${jy + 16} L${jx + 40},${jy + 16} Z`} fill="none" stroke="#fff" strokeWidth={2} />
      {labels && <Lb x={jx} y={jy - 84} s="judge" size={30} c="#fff" />}
    </g>}
    {eg > 0 && <g opacity={eg}>
      <TickRing x={gx} y={gy} r={190 * eg} t={t} n={120} major={10} c={ch > 0 ? POS : W(0.5)} spin={0.15} />
      <circle cx={gx} cy={gy} r={150 * eg + 4 * Math.sin(t * 1.8)} fill="rgba(4,9,13,0.55)" stroke={ch > 0 ? POS : "#fff"} strokeWidth={3} />
      {Array.from({ length: 60 }, (_, i) => { const a = i * GA + t * 0.2; const rr = Math.sqrt(i + 1) * 17 * eg; return <circle key={i} cx={gx + Math.cos(a) * rr} cy={gy + Math.sin(a) * rr} r={3.2} fill={GROUPS[i % 4].c} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />; })}
      {labels && <Lb x={gx} y={gy + 240} s="the giant · 765" size={32} c={ch > 0 ? POS : "#fff"} />}
      {ch > 0 && <g opacity={ch} transform={`translate(${gx},${gy - 230}) scale(${0.8 + 0.2 * ch})`}><Pill x={0} y={0} s="CHAMPION" size={30} /></g>}
      {ch > 0 && <circle cx={gx} cy={gy} r={150 + 60 * ((t * 0.8) % 1)} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ((t * 0.8) % 1))} strokeWidth={2} />}
    </g>}
  </g>;
};

/** THE COIN — the opponent that keeps winning: a thin-line coin spinning on its vertical axis (scaleX = |cos|). `spin` rev/s (0 = still face-on), `face` "B"/"S". */
export const Coin: React.FC<{ t: number; x?: number; y?: number; r?: number; spin?: number; e?: number; c?: string; face?: string; o?: number }> =
  ({ t, x = 960, y = 470, r = 120, spin = 1.2, e = 1, c = LILAC, face, o = 1 }) => {
  const ee = c01(e); if (ee <= 0) return null; const ph = t * spin * Math.PI * 2; const sx = spin === 0 ? 1 : Math.max(0.06, Math.abs(Math.cos(ph))); const f = face ?? (Math.cos(ph) >= 0 ? "B" : "S");
  return <g opacity={o * ee} transform={`translate(${x},${y}) scale(${sx * ee},${ee})`}>
    <circle r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3} />
    <circle r={r * 0.8} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 6" />
    {sx > 0.35 && <text y={r * 0.22} textAnchor="middle" fill={f === "B" ? POS : NEG} fontFamily={display} fontSize={r * 0.62} fontWeight={500}>{f === "B" ? "BUY" : "SELL"}</text>}
  </g>;
};

/** THE GAUGE — the model's one output: expected move over the next 60 min on a half-dial. Left SELL (coral), centre band DO NOTHING (white, ±2× cost), right BUY (mint).
 *  `v` −1..1 needle (schematic, never a number), `band` 0..1 draw of the do-nothing band. */
export const Gauge: React.FC<{ t: number; x?: number; y?: number; r?: number; v?: number; band?: number; e?: number; o?: number; labels?: boolean }> =
  ({ t, x = 960, y = 620, r = 300, v = 0, band = 1, e = 1, o = 1, labels = true }) => {
  const ee = c01(e); const A = (u: number) => Math.PI + ((u + 1) / 2) * Math.PI; const P = (u: number, rr: number) => [x + Math.cos(A(u)) * rr, y + Math.sin(A(u)) * rr] as const;
  const seg = (u0: number, u1: number, col: string, w: number) => { const [a, b] = P(u0, r), [c, d] = P(u1, r); return <path d={`M${a},${b} A${r},${r} 0 0 1 ${c},${d}`} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" />; };
  const nv = Math.max(-1, Math.min(1, v + 0.02 * Math.sin(t * 5))); const [nx, ny] = P(nv, r * 0.86);
  return <g opacity={o * ee}>
    {seg(-1, -0.28, NEG, 6)}{seg(0.28, 1, POS, 6)}
    {band > 0 && seg(-0.27 * c01(band), 0.27 * c01(band), "#fff", 10)}
    {Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; const [a, b] = P(u, r + 14), [c, d] = P(u, r + (i % 5 ? 26 : 40)); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={W(0.4)} strokeWidth={1.4} />; })}
    <line x1={x} y1={y} x2={nx} y2={ny} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" /><circle cx={x} cy={y} r={12} fill={GOLD} />
    {labels && <><Lb x={P(-0.8, r + 80)[0]} y={P(-0.8, r + 80)[1]} s="SELL" size={34} c={NEG} /><Lb x={x} y={y - r - 70} s="DO NOTHING" size={34} c="#fff" /><Lb x={P(0.8, r + 80)[0]} y={P(0.8, r + 80)[1]} s="BUY" size={34} c={POS} /></>}
  </g>;
};

/** THE TOLL (villain) — trades as a waffle of small squares, each one paying $45. `n` squares (to scale: 1 square = 1 trade), `lit` 0..1 fill in reading order (coral = paid). */
export const Toll: React.FC<{ t: number; n: number; x?: number; y?: number; cols?: number; cell?: number; gap?: number; lit?: number; c?: string; o?: number }> =
  ({ t, n, x = 960, y = 470, cols = 50, cell = 11, gap = 4, lit = 1, c = NEG, o = 1 }) => {
  const st = cell + gap; const rows = Math.ceil(n / cols); const x0 = x - (cols * st) / 2, y0 = y - (rows * st) / 2; const k = Math.round(n * c01(lit));
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const on = i < k; return <rect key={i} x={x0 + (i % cols) * st} y={y0 + Math.floor(i / cols) * st} width={cell} height={cell} rx={1.5}
    fill={on ? c : "none"} fillOpacity={on ? 0.35 + 0.3 * Math.sin(t * 3 + i * 0.5) : 0} stroke={on ? c : W(0.18)} strokeWidth={1} />; })}</g>;
};

/** THE TRADING DAY — a ring from 9:30 to 16:00 (390 minute-ticks). `slots` marks the five entry times 10:01…14:01 (GOLD), `lit[i]` lights slot i (mint = taken, coral/white otherwise),
 *  `skip` greys the 10:01 slot (version 2 skipped the open). `hand` minutes after 9:30. */
export const SLOT_MIN = [31, 91, 151, 211, 271];
export const DayRing: React.FC<{ t: number; x?: number; y?: number; r?: number; e?: number; slots?: number; lit?: number[]; skip?: number; hand?: number; o?: number; slotC?: string }> =
  ({ t, x = 960, y = 470, r = 280, e = 1, slots = 1, lit = [], skip = 0, hand, o = 1, slotC = GOLD }) => {
  const A = (m: number) => -Math.PI / 2 + (m / 390) * Math.PI * 2; const P = (m: number, rr: number) => [x + Math.cos(A(m)) * rr, y + Math.sin(A(m)) * rr] as const; const ee = c01(e);
  const labs = ["10:01", "11:01", "12:01", "1:01", "2:01"];
  return <g opacity={o * c01(ee * 2)}>
    <TickRing x={x} y={y} r={r} t={t} n={130} major={10} c={W(0.3)} spin={0} e={ee} />
    <circle cx={x} cy={y} r={r * 0.7 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.12)} strokeWidth={1.2} strokeDasharray="2 9" />
    {(() => { const [a, b] = P(0, r - 44); return <text x={a} y={b + 10} textAnchor="middle" fill={W(0.5)} fontFamily={display} fontSize={28}>9:30</text>; })()}
    {(() => { const [a, b] = P(390 * 0.999, r + 40); return <text x={a - 60} y={b + 10} textAnchor="middle" fill={W(0.5)} fontFamily={display} fontSize={28}>4:00</text>; })()}
    {SLOT_MIN.map((m, i) => { const k = c01(slots * 5 - i); if (k <= 0) return null; const [a1, b1] = P(m, r - 6), [a2, b2] = P(m, r + 40), [lx, ly] = P(m, r + 92);
      const sk = i === 0 ? c01(skip) : 0; const L = c01(lit[i] ?? 0); const col = sk > 0.5 ? W(0.3) : L > 0 ? POS : slotC;
      return <g key={i} opacity={k}><line x1={a1} y1={b1} x2={a2} y2={b2} stroke={col} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={a2} cy={b2} r={(8 + 2 * Math.sin(t * 4 + i)) * (1 + 0.5 * L)} fill={col} />
        {L > 0 && <circle cx={a2} cy={b2} r={14 + 30 * ((t * 0.9 + i * 0.2) % 1)} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ((t * 0.9 + i * 0.2) % 1))} strokeWidth={2} />}
        <text x={lx} y={ly + 12} textAnchor="middle" fill={col} fontFamily={display} fontSize={32} fontWeight={500} textDecoration={sk > 0.5 ? "line-through" : undefined}>{labs[i]}</text></g>; })}
    {hand !== undefined && (() => { const [hx, hy] = P(hand, r * 0.86); return <><line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><circle cx={hx} cy={hy} r={8} fill="#fff" /></>; })()}
    <circle cx={x} cy={y} r={10} fill={GOLD} />
  </g>;
};

/** THE BOUNCER (hero, finale) — a door frame: two posts + lintel; `open` 0..1 swings the door (mint when open = "trade", white closed = "stay out"). */
export const Door: React.FC<{ t: number; x?: number; y?: number; h?: number; open?: number; e?: number; o?: number }> = ({ t, x = 960, y = 500, h = 360, open = 0, e = 1, o = 1 }) => {
  const ee = c01(e); const w = h * 0.5; const op = c01(open); const dw = w * Math.cos(op * 1.2);
  return <g opacity={o * ee}>
    <path d={`M${x - w / 2},${y + h / 2} V${y - h / 2} H${x + w / 2} V${y + h / 2}`} fill="none" stroke="#fff" strokeWidth={3} />
    <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 14} fill="none" stroke={W(0.12 + 0.06 * Math.sin(t * 2))} strokeWidth={8} />
    <path d={`M${x - w / 2},${y - h / 2} L${x - w / 2 + dw},${y - h / 2 + 20 * op} L${x - w / 2 + dw},${y + h / 2 - 20 * op} L${x - w / 2},${y + h / 2} Z`} fill={op > 0.5 ? "rgba(140,230,190,0.10)" : "rgba(255,255,255,0.05)"} stroke={op > 0.5 ? POS : W(0.8)} strokeWidth={2.4} />
    <circle cx={x - w / 2 + dw * 0.86} cy={y} r={6} fill={op > 0.5 ? POS : "#fff"} />
  </g>;
};
