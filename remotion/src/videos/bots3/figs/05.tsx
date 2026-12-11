// BOTS v3 · 05_luck — Rung 3: is it luck? Shapes only; the only numbers are the ones the narration says ($368 / month, 1 in 50, 2021–2025, 2026, nine months).
// All timing props are act-local seconds RELATIVE to the spec start (word times from cues.json).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, Swarm, Twin, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../story";

const pop = (t: number, a: number, d = 0.4) => 0.72 + 0.28 * rp(t, a, d);
const ping = (t: number, a: number, x: number, y: number, R: number, col: string, n = 2) => <g>{Array.from({ length: n }, (_, k) => { const e = rp(t, a + k * 0.18, 0.7); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={R * (0.3 + e)} fill="none" stroke={col} strokeWidth={2.4} opacity={1 - e} /> : null; })}</g>;
const Check: React.FC<{ x: number; y: number; t: number; at: number; r?: number; col?: string }> = ({ x, y, t, at, r = 26, col = POS }) => { const e = rp(t, at, 0.35); if (e <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${0.4 + 0.6 * e})`} opacity={c01(e * 2)}><circle r={r} fill={col} /><path d={`M${-r * 0.42},${r * 0.02} L${-r * 0.1},${r * 0.36} L${r * 0.5},${-r * 0.34}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>; };
const Drift: React.FC<{ t: number; n?: number; seed?: number; y0?: number; y1?: number; col?: string; o?: number }> = ({ t, n = 26, seed = 3, y0 = 120, y1 = 900, col = W(0.5), o = 0.35 }) => {
  const R = rng(seed); return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = 80 + R() * 1760, y = y0 + R() * (y1 - y0), sp = 6 + R() * 14, ph = R() * 6; return <circle key={i} cx={x + 14 * Math.sin(t * 0.7 + ph)} cy={y0 + (((y - y0) - t * sp) % (y1 - y0) + (y1 - y0)) % (y1 - y0)} r={1.6 + R() * 2} fill={col} />; })}</g>; };

// ── gate · a "luck?" ring that everything else sits behind. b: luck, nothing, matter, exp, checked, first
export const Gate: React.FC<{ t: number; b: { luck: number; nothing: number; matter: number; exp: number; checked: number; first: number } }> = ({ t, b }) => {
  const cx = 960, cy = 470; const sat = rp(t, b.matter - 0.1, 0.6, EIO); const sw = rp(t, b.checked, 0.9, EIO);
  const sats: [number, number, number][] = [[330, 250, 0], [1590, 250, 1], [330, 700, 2], [1590, 700, 3]];
  const icon = (k: number) => k === 0 ? <g><Crown x={0} y={14} t={t} size={44} /></g>
    : k === 1 ? <g><line x1={-60} x2={60} y1={40} y2={40} stroke={W(0.6)} strokeWidth={2} />{[-36, 0, 36].map((x, i) => <rect key={i} x={x - 12} y={40 - (50 + i * 22)} width={24} height={50 + i * 22} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={2} />)}</g>
    : k === 2 ? <Swarm x={0} y={0} r={56} n={90} t={t} />
    : <g><path d="M-62,30 C-30,-40 0,40 62,-30" fill="none" stroke={POS} strokeWidth={3} /><path d="M-62,30 C-30,0 10,10 62,-6" fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="7 6" /></g>;
  return <Svg>
    <Swarm x={cx} y={cy} r={400} n={700} t={t} o={0.2} />
    <Drift t={t} />
    {sats.map(([x, y, k]) => { const e = rp(t, b.nothing + 0.35 + k * 0.18, 0.5); const px = lerp(x, cx + (x < cx ? -150 : 150), sat), py = lerp(y, cy + (y < cy ? -90 : 90), sat);
      return <g key={k} opacity={e * lerp(1, 0.28, sat)} transform={`translate(${px},${py}) scale(${pop(t, b.nothing + 0.35 + k * 0.18) * lerp(1, 0.6, sat)})`}>
        <circle r={86} fill="rgba(4,9,13,0.55)" stroke={W(0.35)} strokeWidth={1.8} strokeDasharray="3 7" />{icon(k)}</g>; })}
    <circle cx={cx} cy={cy} r={236} fill="rgba(4,9,13,0.72)" />
    <TickRing x={cx} y={cy} r={260} t={t} n={96} major={8} c={C.peach} o={0.7} spin={9} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={236 + 5 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeWidth={3} opacity={rp(t, 0, 0.5)} />
    {ping(t, b.luck, cx, cy, 300, C.peach, 3)}
    <g transform={`translate(${cx},${cy + 38}) scale(${pop(t, b.luck, 0.4) * (1 + 0.04 * Math.sin(t * 5))})`} opacity={rp(t, 0.05, 0.4)}><text textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={116} fontWeight={300}>luck?</text></g>
    {ping(t, b.matter, cx, cy, 330, "#fff", 2)}
    {sw > 0 && <g transform={`rotate(${sw * 360 * 2 + t * 30} ${cx} ${cy})`} opacity={0.9 * (1 - 0.5 * rp(t, b.first + 0.6, 0.5))}><path d={`M${cx},${cy} L${cx + 330},${cy}`} stroke={POS} strokeWidth={3} /><path d={`M${cx},${cy} L${cx + 330},${cy - 60} A330,330 0 0 0 ${cx + 330},${cy}Z`} fill={POS} fillOpacity={0.13} /></g>}
    <Pill x={cx} y={845} s="checked first" size={44} o={rp(t, b.first - 0.1, 0.35)} />
    <Check x={cx + 250} y={845} t={t} at={b.first + 0.2} r={30} />
  </Svg>;
};

// ── twin · the random twin shadow. b: twin, for
export const TwinShadow: React.FC<{ t: number; b: { twin: number; end: number } }> = ({ t, b }) => {
  const e = rp(t, 0.05, b.end - 0.1, EIO);
  return <Svg>
    <Drift t={t} n={18} seed={8} />
    <Twin x={960} y={640} w={1300} h={360} t={t} e={e} botEnd={0.62} twinEnd={0.3} seed={9} />
    <Pill x={420} y={250} s="bot" size={40} bg={POS} o={rp(t, 0.15, 0.3)} />
    <g transform={`scale(${pop(t, b.twin - 0.1)})`} style={{ transformOrigin: "1500px 250px" }}><Pill x={1500} y={250} s="random twin" size={44} bg={C.peach} o={rp(t, b.twin - 0.1, 0.3)} /></g>
    {ping(t, b.twin, 1500, 250, 140, C.peach, 2)}
    <Pill x={960} y={860} s="same market · random times" size={34} o={rp(t, 0.8, 0.4)} />
  </Svg>;
};

// ── coin · two rows of coin dots; a streak of heads highlighted; the twin's row shows how long luck can run.
// b: flip, coin, streak, twin, streak2, luck, produce
export const Coins: React.FC<{ t: number; b: { coin: number; streak: number; twin: number; streak2: number; luck: number; produce: number } }> = ({ t, b }) => {
  const N = 16, x0 = 230, dx = 98; const R = rng(21);
  const rows = [{ y: 330, seq: Array.from({ length: N }, (_, i) => (i >= 5 && i <= 10) ? 1 : (i === 4 || i === 11) ? 0 : R() > 0.5 ? 1 : 0), at: b.coin, lab: "bot", col: POS, s0: 5, s1: 10 },
    { y: 600, seq: Array.from({ length: N }, (_, i) => (i >= 7 && i <= 14) ? 1 : (i === 6) ? 0 : R() > 0.5 ? 1 : 0), at: b.twin, lab: "twin · luck", col: C.peach, s0: 7, s1: 14 }];
  const sk = rp(t, b.streak, 0.7, EIO); const sk2 = rp(t, b.streak2, 0.7, EIO); const lk = rp(t, b.luck, 0.8, EIO);
  return <Svg>
    <Drift t={t} n={14} seed={4} />
    {rows.map((r, ri) => { const rowE = rp(t, r.at - 0.1, 0.3);
      return <g key={ri} opacity={rowE}>
        <text x={x0 - 40} y={r.y - 72} fill={W(0.8)} fontFamily={display} fontSize={34}>{r.lab}</text>
        {r.seq.map((h, i) => { const f = rp(t, r.at + i * 0.07, 0.35); const sc = Math.abs(Math.cos((1 - f) * Math.PI * 3 + (f < 1 ? 0 : 0))); const inS = i >= r.s0 && i <= r.s1; const hi = ri === 0 ? sk : sk2; const x = x0 + i * dx;
          const on = h === 1; const col = on ? r.col : W(0.4);
          return <g key={i} transform={`translate(${x},${r.y}) scale(${f < 1 ? Math.max(0.08, sc) : 1},1) translate(0,${-Math.sin(f * Math.PI) * 30})`} opacity={c01(f * 3)}>
            <circle r={36} fill={on ? col : "rgba(255,255,255,0.05)"} fillOpacity={on ? (inS ? 0.32 + 0.3 * hi : 0.14) : 1} stroke={col} strokeWidth={inS && on ? 2 + 2.5 * hi : 2} />
            <text y={13} textAnchor="middle" fill={on ? "#fff" : W(0.45)} fontFamily={display} fontSize={34} fontWeight={300}>{on ? "H" : "T"}</text></g>; })}
        {(() => { const hi = ri === 0 ? sk : sk2; const xa = x0 + r.s0 * dx - 46, xb = lerp(xa, x0 + r.s1 * dx + 46, hi);
          return hi > 0 ? <g><path d={`M${xa},${r.y + 66} L${xa},${r.y + 80} L${xb},${r.y + 80} L${xb},${r.y + 66}`} fill="none" stroke={GOLD} strokeWidth={3.4} strokeLinejoin="round" />
            <rect x={xa} y={r.y - 52} width={xb - xa} height={104} rx={52} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="6 8" strokeDashoffset={-t * 20} opacity={0.8} /></g> : null; })()}
      </g>; })}
    <Pill x={x0 + 8 * dx} y={470} s="streak" size={40} bg={GOLD} o={sk} />
    <g opacity={lk}>
      <line x1={x0 + 5 * dx - 46} x2={x0 + 14 * dx + 46} y1={760} y2={760} stroke={GOLD} strokeWidth={2} strokeDasharray="3 8" />
      <path d={`M${x0 + 7 * dx - 46},742 V778 M${x0 + 14 * dx + 46},742 V778`} stroke={GOLD} strokeWidth={3} />
    </g>
    <Pill x={960} y={850} s="how long luck can run" size={42} o={rp(t, b.luck, 0.4)} />
    {ping(t, b.produce, 960, 850, 180, GOLD, 2)}
  </Svg>;
};

// ── unseen · a 2021–2025 strip of months. b: take, y21 (first year), y25 (last year)
export const Years: React.FC<{ t: number; b: { take: number; unseen: number; y21: number; y25: number } }> = ({ t, b }) => {
  const x0 = 220, bw = 270, gp = 10; const lock = rp(t, b.unseen, 0.7, EIO);
  return <Svg>
    <Drift t={t} n={16} seed={6} />
    <g transform={`translate(960,250)`} opacity={rp(t, 0.05, 0.4)}>
      <rect x={-34} y={-8} width={68} height={52} rx={9} fill="none" stroke={GOLD} strokeWidth={3} />
      <path d={`M${-18},${-8} V${-30 - 18 * lock} a18,18 0 0 1 ${36},0 V${-8 - 10 * lock}`} fill="none" stroke={GOLD} strokeWidth={3} transform={`translate(0,${-0})`} />
      <circle cy={20} r={6} fill={GOLD} /></g>
    <Pill x={960} y={340} s="unseen months" size={40} bg={GOLD} o={rp(t, b.unseen - 0.1, 0.4)} />
    {[0, 1, 2, 3, 4].map((k) => { const at = lerp(b.y21, b.y25, k / 4); const e = rp(t, at - 0.1, 0.45); const x = x0 + k * (bw + gp);
      return <g key={k} opacity={e} transform={`translate(${x},${560}) scale(1,${0.6 + 0.4 * e})`}>
        <rect width={bw} height={150} rx={14} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.2} />
        {Array.from({ length: 12 }, (_, m) => { const lit = rp(t, at + m * 0.03, 0.2); return <rect key={m} x={14 + m * 20.2} y={28 + 12 * Math.sin(t * 2.2 + m + k)} width={13} height={94 - 24 * Math.sin(t * 2.2 + m + k)} rx={4} fill={POS} fillOpacity={0.1 + 0.5 * lit} stroke={POS} strokeOpacity={0.6} strokeWidth={1} />; })}
        <text x={bw / 2} y={-26} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={58} fontWeight={300}>{2021 + k}</text></g>; })}
    <path d={`M${x0},780 H${x0 + 5 * bw + 4 * gp}`} stroke={W(0.4)} strokeWidth={2} strokeDasharray="3 9" opacity={rp(t, b.y21, 0.4)} />
    <Pill x={960} y={850} s="2021–2025" size={44} o={rp(t, b.y25, 0.4)} />
    {ping(t, b.y25, 1700, 640, 120, POS, 2)}
  </Svg>;
};

// ── m368 · mint bar over the twin's zero baseline; "$368 / month" lands. b: bots, twin, count0, land
export const Month368: React.FC<{ t: number; b: { bots: number; twin: number; count0: number; land: number } }> = ({ t, b }) => {
  const base = 770; const v = count(t, b.count0, b.land - b.count0, 368); const g = rp(t, b.bots, b.land - b.bots, EIO); const hh = 330 * g; const landed = t >= b.land;
  const sl = landed ? 1 + 0.06 * Math.max(0, 1 - (t - b.land) * 4) : 1;
  return <Svg>
    <Drift t={t} n={20} seed={12} />
    <line x1={300} x2={1620} y1={base} y2={base} stroke={C.peach} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 24} opacity={rp(t, b.twin - 0.2, 0.4)} />
    <Pill x={420} y={base + 56} s="twin · zero" size={36} bg={C.peach} o={rp(t, b.twin - 0.1, 0.35)} />
    {Array.from({ length: 12 }, (_, i) => { const ph = ((t * 0.5 + i / 12) % 1); return <circle key={i} cx={960 - 190 + (i % 2) * 380} cy={base - ph * 360} r={4} fill={POS} opacity={g * (1 - ph) * 0.8} />; })}
    <rect x={800} y={base - hh} width={320} height={hh} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} opacity={rp(t, b.bots, 0.3)} />
    <Pill x={960} y={base + 56} s="bots" size={36} bg={POS} o={rp(t, b.bots, 0.35)} />
    <g transform={`translate(960,${base - hh - 150}) scale(${sl})`} opacity={rp(t, b.count0 - 0.1, 0.3)}>
      <text textAnchor="middle" y={0} fill={landed ? "#fff" : POS} fontFamily={display} fontSize={168} fontWeight={300} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{`$${Math.round(v)}`}</text></g>
    <g opacity={rp(t, b.count0, 0.4)}><Big x={1360} y={base - hh - 160} s="/ month" size={64} c={W(0.85)} a="start" /></g>
    {landed && ping(t, b.land, 960, base - hh / 2, 330, POS, 3)}
    {ping(t, b.twin, 960, base, 200, C.peach, 2)}
  </Svg>;
};

// ── fifty · 50-dot grid, ONE lit. b: odds, luck, one, fifty
export const Fifty: React.FC<{ t: number; b: { odds: number; luck: number; one: number; fifty: number } }> = ({ t, b }) => {
  const cols = 10, dx = 92, x0 = 960 - 4.5 * dx, y0 = 300, dy = 92; const lit = 23; const R = rng(5);
  const flick = (i: number) => { const ph = Math.floor(t * 9 + i * 7.3); return (Math.sin(ph * 12.9898 + i) * 43758.5453) % 1; };
  return <Svg>
    <Drift t={t} n={14} seed={13} />
    {Array.from({ length: 50 }, (_, i) => { const e = rp(t, 0.05 + i * 0.018, 0.3); const x = x0 + (i % cols) * dx, y = y0 + Math.floor(i / cols) * dy; const isL = i === lit; const L = rp(t, b.one, 0.4);
      const f = Math.abs(flick(i)) > 0.94 && t < b.one && t > b.luck - 0.2; const dim = lerp(1, 0.4, L);
      if (isL) return <g key={i} opacity={e}><circle cx={x} cy={y} r={lerp(15, 30, L)} fill={lerp(0, 1, L) > 0 ? GOLD : W(0.7)} fillOpacity={0.35 + 0.65 * L} />{ping(t, b.one, x, y, 120, GOLD, 3)}<circle cx={x} cy={y} r={46 * L} fill="none" stroke={GOLD} strokeWidth={3} opacity={L} /></g>;
      return <circle key={i} cx={x} cy={y} r={f ? 20 : 14} fill={f ? C.peach : "#fff"} fillOpacity={(f ? 0.9 : 0.4) * e * dim} />; })}
    <g opacity={rp(t, b.fifty - 0.1, 0.3)} transform={`translate(960,${850}) scale(${pop(t, b.fifty - 0.1, 0.35)})`}><Pill x={0} y={0} s="1 in 50" size={70} /></g>
    {ping(t, b.fifty, 960, 850, 260, "#fff", 2)}
    <Pill x={420} y={850} s="odds of luck" size={36} bg={C.peach} o={rp(t, b.odds, 0.4)} />
  </Svg>;
};

// ── second · two cards: design 1 / design 2 (quoted). b: second, two
export const Designs: React.FC<{ t: number; b: { second: number; two: number } }> = ({ t, b }) => {
  const card = (x: number, k: number) => { const on = k === 1 ? rp(t, b.second, 0.4) : 0; const e = rp(t, 0.1 + k * 0.15, 0.5); const col = k === 1 ? GOLD : W(0.6);
    return <g key={k} transform={`translate(${x},${470}) scale(${pop(t, 0.1 + k * 0.15, 0.5) * (1 + 0.03 * on)})`} opacity={e * lerp(k === 1 ? 1 : 0.8, 1, on)}>
      <rect x={-270} y={-190} width={540} height={380} rx={26} fill="rgba(4,9,13,0.62)" stroke={col} strokeWidth={k === 1 ? 2 + 2 * on : 2} strokeDasharray={k === 1 ? undefined : "10 8"} />
      <text y={-90} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={60} fontWeight={300}>{`design ${k + 1}`}</text>
      {k === 1 ? <g><text y={-30} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={40}>(quoted)</text>
        <g opacity={on}><Pill x={0} y={90} s="1 in 50" size={54} /></g></g>
        : <g><rect x={-120} y={30} width={240} height={50} rx={25} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 8" /></g>}
    </g>; };
  const tw = rp(t, b.two, 0.5, EIO);
  return <Svg>
    <Drift t={t} n={14} seed={2} />
    {card(520, 0)}{card(1400, 1)}
    <g opacity={rp(t, b.second, 0.3)}><TickRing x={1400} y={470} r={300} t={t} n={72} major={6} c={GOLD} o={0.6} spin={8} e={rp(t, b.second, 0.7)} /></g>
    <path d={`M780,470 H${lerp(780, 1130, tw)}`} stroke={W(0.55)} strokeWidth={2.4} strokeDasharray="3 8" />
    <Big x={960} y={500} s="2" size={110} c={W(0.9)} o={tw} />
    <Pill x={960} y={850} s="two designs" size={42} o={rp(t, b.two, 0.4)} />
  </Svg>;
};

// ── pick · two coins spin; the better is picked; 1-in-50 is "generous". b: report, better, two, tries, fifty, gen
export const Pick: React.FC<{ t: number; b: { better: number; two: number; tries: number; fifty: number; gen: number } }> = ({ t, b }) => {
  const sel = rp(t, b.tries, 0.5, EIO); const wob = t >= b.gen ? Math.sin((t - b.gen) * 24) * 8 * (1 - rp(t, b.gen, 0.7)) : 0; const gdim = rp(t, b.gen, 0.5);
  const coin = (x: number, k: number) => { const spin = t < b.two ? Math.cos(t * (7 + k * 1.7)) : 1; const win = k === 1 ? sel : 0; const lift = -60 * win;
    return <g key={k} transform={`translate(${x},${480 + lift}) scale(${(1 + 0.18 * win) * 1},1)`} opacity={lerp(1, k === 1 ? 1 : 0.4, sel)}>
      <g transform={`scale(${Math.max(0.06, Math.abs(spin))},1)`}>
        <circle r={130} fill={k === 1 && win > 0 ? GOLD : "rgba(4,9,13,0.6)"} fillOpacity={k === 1 && win > 0 ? 0.28 : 1} stroke={k === 1 ? GOLD : W(0.7)} strokeWidth={4} />
        <circle r={104} fill="none" stroke={k === 1 ? GOLD : W(0.4)} strokeWidth={1.8} strokeDasharray="4 7" />
        <text y={26} textAnchor="middle" fill={k === 1 ? GOLD : "#fff"} fontFamily={display} fontSize={88} fontWeight={300}>{k === 1 ? "H" : "T"}</text></g>
      {win > 0 && ping(t, b.tries, 0, 0, 200, GOLD, 3)}
    </g>; };
  return <Svg>
    <Drift t={t} n={14} seed={9} />
    {coin(620, 0)}{coin(1300, 1)}
    <Check x={1300} y={300} t={t} at={b.tries + 0.2} r={36} col={GOLD} />
    <Pill x={960} y={170} s="pick the better of two" size={44} o={rp(t, 0.1, 0.4)} />
    <g transform={`translate(${960 + wob},${790}) scale(${lerp(1, 0.78, gdim)})`} opacity={rp(t, b.fifty - 0.1, 0.35) * lerp(1, 0.6, gdim)}><Pill x={0} y={0} s="1 in 50" size={64} bg={lerp(0, 1, gdim) > 0.5 ? C.peach : "#fff"} /></g>
    {t >= b.gen && <Lb x={960} y={870} s="generous" size={40} c={C.peach} o={gdim} />}
    {ping(t, b.fifty, 960, 790, 200, "#fff", 2)}
  </Svg>;
};

// ── nine · 2026: nine tiles light one by one. b: tw (2026), only, nine
export const NineTiles: React.FC<{ t: number; b: { tw: number; only: number; nine: number } }> = ({ t, b }) => {
  const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S"]; const x0 = 960 - 4 * 180;
  return <Svg>
    <Drift t={t} n={14} seed={17} />
    <g transform={`translate(960,250) scale(${pop(t, b.tw, 0.5)})`} opacity={rp(t, b.tw, 0.4)}><text textAnchor="middle" fill="#fff" fontFamily={display} fontSize={150} fontWeight={300} letterSpacing="-0.03em">2026</text></g>
    {M.map((m, i) => { const at = lerp(0.35, b.nine - 0.05, i / 8); const e = rp(t, at, 0.3); const x = x0 + i * 180; const last = i === 8;
      return <g key={i} transform={`translate(${x},${560}) scale(${0.7 + 0.3 * e})`} opacity={rp(t, 0.1 + i * 0.03, 0.3)}>
        <rect x={-70} y={-100} width={140} height={200} rx={20} fill={POS} fillOpacity={0.06 + 0.28 * e} stroke={POS} strokeWidth={2 + 1.6 * e} />
        <rect x={-70} y={100 - 200 * (0.35 + 0.1 * Math.sin(t * 2 + i)) * e} width={140} height={200 * (0.35 + 0.1 * Math.sin(t * 2 + i)) * e} rx={0} fill={POS} fillOpacity={0.25 * e} />
        <text y={20} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={64} fontWeight={300}>{m}</text>
        {ping(t, at, 0, 0, 110, POS, 1)}{last && ping(t, b.nine, 0, 0, 180, GOLD, 3)}
      </g>; })}
    <path d={`M${x0 - 70},740 H${x0 + 8 * 180 + 70}`} stroke={W(0.4)} strokeWidth={2.4} />
    <g opacity={rp(t, b.only, 0.3)}><Pill x={960} y={830} s="only 9 months" size={54} /></g>
  </Svg>;
};

// ── rep · four clusters agree, but they're the same kind of test. b: rep, agreed, but, same
export const Repeats: React.FC<{ t: number; b: { rep: number; agreed: number; but: number; same: number } }> = ({ t, b }) => {
  const xs = [360, 760, 1160, 1560]; const y = 460; const lk = rp(t, b.but, 0.6, EIO); const rg = rp(t, b.same - 0.1, 0.7, EIO);
  return <Svg>
    <Drift t={t} n={14} seed={19} />
    {xs.slice(0, 3).map((x, i) => <path key={i} d={`M${x + 120},${y} H${lerp(x + 120, xs[i + 1] - 120, lk)}`} stroke={GOLD} strokeWidth={3} strokeDasharray="4 8" strokeDashoffset={-t * 20} />)}
    {xs.map((x, k) => { const e = rp(t, b.rep - 0.1 + k * 0.1, 0.45); const R = rng(30 + k);
      return <g key={k} opacity={e} transform={`translate(${x},${y}) scale(${pop(t, b.rep + k * 0.1, 0.45)})`}>
        <circle r={125} fill="rgba(4,9,13,0.4)" stroke={W(0.35)} strokeWidth={1.8} />
        {Array.from({ length: 42 }, (_, i) => { const a = R() * 6.283 + t * 0.15, r = 112 * Math.sqrt(R()); return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={3.4} fill={POS} fillOpacity={0.5 + 0.3 * Math.sin(t * 3 + i)} />; })}
        <text y={190} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={34}>{`repeat ${k + 1}`}</text>
      </g>; })}
    {xs.map((x, k) => <Check key={k} x={x + 92} y={y - 100} t={t} at={b.agreed + k * 0.16} r={30} />)}
    <rect x={150} y={y - 190} width={1620} height={390} rx={195} fill="none" stroke={GOLD} strokeWidth={3.4} strokeDasharray="14 10" strokeDashoffset={-t * 26} opacity={rg} />
    <Pill x={960} y={800} s="same kind of test" size={50} bg={GOLD} o={rg} />
    {ping(t, b.same, 960, 800, 220, GOLD, 2)}
  </Svg>;
};

// ── verdict · edge probably real, probably smaller, short ruler. b: edge, real, smaller, fwd, ruler
export const Verdict: React.FC<{ t: number; b: { edge: number; probably: number; prob2: number; real: number; smaller: number; fwd: number; ruler: number; shortW: number } }> = ({ t, b }) => {
  const base = 600; const sm = rp(t, b.smaller, 0.8, EIO); const hh = lerp(300, 150, sm); const rl = rp(t, b.ruler - 0.2, 0.6, EIO);
  const tk = (x0: number, w: number, n: number, col: string, o: number) => <g opacity={o}><line x1={x0} x2={x0 + w} y1={0} y2={0} stroke={col} strokeWidth={3} />{Array.from({ length: n + 1 }, (_, i) => <line key={i} x1={x0 + (w / n) * i} x2={x0 + (w / n) * i} y1={-14 - (i % 5 === 0 ? 10 : 0)} y2={0} stroke={col} strokeWidth={2} />)}</g>;
  return <Svg>
    <Drift t={t} n={16} seed={23} />
    <line x1={200} x2={1000} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2} />
    <rect x={420} y={base - hh} width={260} height={hh} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} opacity={rp(t, b.edge, 0.5)} />
    <rect x={420} y={base - 300} width={260} height={300} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="8 8" opacity={sm} />
    <path d={`M760,${base - 290} V${base - 290 + 140 * sm}`} stroke={C.peach} strokeWidth={5} strokeLinecap="round" opacity={sm} />
    <path d={`M740,${base - 290 + 140 * sm - 26} L760,${base - 290 + 140 * sm} L780,${base - 290 + 140 * sm - 26}`} fill="none" stroke={C.peach} strokeWidth={5} strokeLinecap="round" opacity={sm} />
    <Lb x={550} y={base + 56} s="edge" size={40} c="#fff" o={rp(t, b.edge, 0.3)} />
    <g transform={`translate(1280,330)`}>
      <g opacity={rp(t, b.probably, 0.3)}><Pill x={0} y={0} s="probably real" size={44} bg={POS} /></g>
      <g opacity={rp(t, b.prob2, 0.3)} transform="translate(0,110)"><Pill x={0} y={0} s="probably smaller" size={44} bg={C.peach} /></g>
      <g transform="translate(0,220)" opacity={rp(t, b.fwd, 0.3)}><path d={`M-170,0 H${lerp(-170, 170, rp(t, b.fwd, 0.6, EIO))}`} stroke="#fff" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" /><path d="M150,-20 L172,0 L150,20" fill="none" stroke="#fff" strokeWidth={4} opacity={rp(t, b.fwd + 0.4, 0.2)} /><Lb x={0} y={-24} s="going forward" size={36} c="#fff" /></g>
    </g>
    <Check x={1560} y={330} t={t} at={b.real + 0.2} r={32} />
    <g transform={`translate(200,${800})`}>{tk(0, 1520 * rl, 38, W(0.35), 1)}<Lb x={0} y={54} s="long ruler" size={34} c={W(0.55)} a="start" o={rl} /></g>
    <g transform={`translate(1180,${800})`} opacity={rp(t, b.shortW, 0.3)}>{tk(0, 420 * rp(t, b.shortW, 0.5, EIO), 10, C.peach, 1)}<Lb x={420} y={54} s="short ruler" size={38} c={C.peach} a="end" /></g>
    {ping(t, b.shortW, 1390, 800, 160, C.peach, 2)}
  </Svg>;
};

// ── keep · a thin edge bar vs coral arcs "costs" "one bad year". b: small, edge, costs, year, eat
export const Keep: React.FC<{ t: number; b: { small: number; edge: number; costs: number; bad: number; eat: number } }> = ({ t, b }) => {
  const y = 470; const bar = rp(t, 0.05, 0.6, EIO); const c1 = rp(t, b.costs, 0.7, EIO); const c2 = rp(t, b.bad, 0.7, EIO); const eat = rp(t, b.eat, 0.8, EIO);
  const x0 = 300, w = 1320; const remain = lerp(1, 0.28, eat);
  const arc = (cx: number, r: number, e: number, k: number) => <g key={k}>{dr(`M${cx - r},${y - 10} A${r},${r * 0.9} 0 0 1 ${cx + r},${y - 10}`, e, NEG, 6, { strokeOpacity: 0.9 })}{dr(`M${cx - r},${y - 10} A${r},${r * 0.9} 0 0 1 ${cx + r},${y - 10}`, e, NEG, 22, { strokeOpacity: 0.12 })}</g>;
  return <Svg>
    <Drift t={t} n={16} seed={29} />
    <line x1={x0 - 30} x2={x0 + w + 30} y1={y + 46} y2={y + 46} stroke={W(0.25)} strokeWidth={1.6} strokeDasharray="3 8" />
    <rect x={x0} y={y - 18} width={w * bar * remain} height={36} rx={18} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3} />
    {Array.from({ length: 14 }, (_, i) => { const ph = (t * 0.4 + i / 14) % 1; return <circle key={i} cx={x0 + ph * w * remain * bar} cy={y} r={4} fill="#fff" opacity={0.8 * (1 - Math.abs(ph - 0.5) * 2)} />; })}
    <Pill x={x0 + 130} y={y + 120} s="small edge" size={44} bg={POS} o={rp(t, b.small, 0.4)} />
    {arc(1050, 330, c1, 0)}{arc(1400, 230, c2, 1)}
    <g opacity={c1}><Pill x={1050} y={y - 330} s="costs" size={44} bg={NEG} /></g>
    <g opacity={c2}><Pill x={1400} y={y - 270} s="one bad year" size={44} bg={NEG} /></g>
    {eat > 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={x0 + w * (0.3 + 0.7 * ((i * 0.37) % 1)) * (1 - 0.0) } cy={y + 20 + eat * (40 + i * 6)} r={5 - eat * 2} fill={NEG} opacity={(1 - eat) * 0.9} />)}
    {ping(t, b.eat, x0 + w * remain, y, 140, NEG, 2)}
  </Svg>;
};

// ── hook · "?" "still pays?" → pointing at the next figure (two-bar silhouette, no values). b: past, patterns, chase, pay
export const StillPays: React.FC<{ t: number; b: { past: number; patterns: number; chase: number; pay: number } }> = ({ t, b }) => {
  const e = rp(t, b.past, 0.6, EIO); const a = rp(t, b.chase, 0.7, EIO);
  return <Svg>
    <Drift t={t} n={16} seed={31} />
    <g opacity={0.9 - 0.4 * a}>{path([[160, 700], [260, 640], [360, 660], [460, 560], [560, 600]]) && dr(path([[160, 700], [260, 640], [360, 660], [460, 560], [560, 600]]), e, GOLD, 3.4)}
      <line x1={160} x2={600} y1={740} y2={740} stroke={W(0.4)} strokeWidth={2} /></g>
    <Pill x={360} y={820} s="the past" size={40} bg={GOLD} o={e} />
    <QMark t={t} x={960} y={400} size={300} at={b.past + 0.1} />
    <Pill x={960} y={700} s="still pays?" size={60} o={rp(t, b.pay - 0.1, 0.3)} />
    <path d={`M1180,470 H${lerp(1180, 1440, a)}`} stroke="#fff" strokeWidth={4} strokeDasharray="3 10" strokeLinecap="round" strokeDashoffset={-t * 30} />
    <g opacity={rp(t, b.chase, 0.5)} transform={`translate(1600,${470}) scale(${pop(t, b.chase, 0.5)})`}>
      <circle r={190} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} strokeDasharray="5 9" />
      <line x1={-130} x2={130} y1={90} y2={90} stroke={W(0.6)} strokeWidth={2} />
      <rect x={-100} y={90 - 130} width={70} height={130} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} />
      <rect x={30} y={90 - 50} width={70} height={50} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={3} />
      <path d="M-65,-50 Q0,-100 65,-10" fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="4 8" />
      <path d="M52,-26 L66,-8 L42,-6" fill="none" stroke="#fff" strokeWidth={3} />
    </g>
    <Pill x={1600} y={730} s="fresh data" size={40} o={rp(t, b.chase + 0.2, 0.4)} />
    {ping(t, b.patterns, 960, 400, 260, C.peach, 2)}
  </Svg>;
};
