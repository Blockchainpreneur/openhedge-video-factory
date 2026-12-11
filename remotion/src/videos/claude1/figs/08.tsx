// claude1 · 08_needle — the needle in a pile of needles, then the mid CTA (OpenHedge agent), then the question that kept me up.
//  · NeedleFan: the 8 neighbours of the pick (SRC.nudges, source order = descending) as needles on a gauge; 0.76 · chosen 0.64 · lookback 31 → 0.39.
//  · NeedlePile: a sunflower (golden-angle) of near-identical needles; the coral one is the winner.
//  · PastSearch: a lens sweeping the past always finds a needle.
//  · AgentCore: an old chart, struck; the agent (OpenHedge) does not hunt patterns.
//  · FundsPhyllo: 100 fund nodes on a phyllotaxis disc → filter → a few kept (no fund logos: OpenHedge stays separate).
//  · VaultQ: the vault dimmed, code ✓, then the coral memory arc and the "?".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath, Vault, QBang } from "../story";
import { SRC, BTC_PATH } from "../data";

const W = (a: number) => `rgba(255,255,255,${a})`;
const f1 = (v: number) => v.toFixed(1);
const Burst: React.FC<{ t: number; at: number; x: number; y: number; r0?: number; r1?: number; c?: string; d?: number }> = ({ t, at, x, y, r0 = 30, r1 = 160, c = NEG, d = 0.8 }) => {
  const u = c01((t - at) / d); if (u <= 0 || u >= 1) return null; return <circle cx={x} cy={y} r={lerp(r0, r1, u)} fill="none" stroke={c} strokeWidth={4 * (1 - u) + 1} opacity={1 - u} />;
};
const XStrike: React.FC<{ t: number; at: number; x: number; y: number; s: number }> = ({ t, at, x, y, s }) => { const a = rp(t, at, 0.22, EIO), b = rp(t, at + 0.12, 0.22, EIO);
  return <g>{a > 0 && glowPath(`M${x - s},${y - s} L${lerp(x - s, x + s, a)},${lerp(y - s, y + s, a)}`, NEG, 4)}{b > 0 && glowPath(`M${x + s},${y - s} L${lerp(x + s, x - s, b)},${lerp(y - s, y + s, b)}`, NEG, 4)}</g>; };

// ───────── 1 · the 8 needles on a gauge
const FCX = 960, FCY = 830, HUB = 120, LEN = (v: number) => HUB + 30 + v * 600;
const ANG = (i: number) => (-160 + i * 20) * Math.PI / 180;
/** b = { family, nudge, t055, t055n, chosen, chosenN, lb31, lb31N, first, last } (spec-local s). */
export const NeedleFan: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.8, EIO); const knob = rp(t, b.nudge, 0.5, EIO);
  const N = SRC.nudges; const ci = N.findIndex((n) => n[0] === "chosen"); const li = N.length - 1;
  const hiOf = (i: number) => i === 0 ? rp(t, b.t055, 0.4) : i === ci ? rp(t, b.chosen, 0.4) : i === li ? rp(t, b.lb31, 0.3) : 0;
  const pin = (i: number, rr: number) => [FCX + rr * Math.cos(ANG(i)), FCY + rr * Math.sin(ANG(i))] as const;
  return <SV>
    {/* gauge rings */}
    {[0.25, 0.5, 0.75].map((v, k) => { const r = LEN(v); return <path key={k} d={`M${FCX - r},${FCY} A${r} ${r} 0 0 1 ${FCX + r},${FCY}`} fill="none" stroke={W(0.09)} strokeDasharray="2 9" opacity={e} />; })}
    {Array.from({ length: 61 }, (_, k) => { const a = Math.PI + (k / 60) * Math.PI; const r0 = HUB + 8, r1 = HUB + (k % 5 ? 16 : 26); return <line key={k} x1={FCX + r0 * Math.cos(a)} y1={FCY + r0 * Math.sin(a)} x2={FCX + r1 * Math.cos(a)} y2={FCY + r1 * Math.sin(a)} stroke={W(0.45)} strokeWidth={1} opacity={rp(t, k * 0.008, 0.3)} />; })}
    <path d={`M${FCX - HUB},${FCY} A${HUB} ${HUB} 0 0 1 ${FCX + HUB},${FCY}`} fill="rgba(4,9,13,0.4)" stroke={W(0.6)} strokeWidth={2} opacity={e} />
    {/* the family glyph (momentum: rising chevrons) and the nudge knob */}
    <g opacity={rp(t, b.family, 0.5)} transform={`translate(${FCX},${FCY - 50})`}>
      {glowPath("M-34,14 L0,-14 L34,14", POS, 2.6)}{glowPath("M-34,34 L0,6 L34,34", POS, 1.6, 0.6)}
    </g>
    <g opacity={rp(t, b.nudge, 0.4)} transform={`rotate(${-90 + 14 * knob - 7 + 4 * Math.sin(t * 2) * knob} ${FCX} ${FCY})`}>
      <line x1={FCX + HUB - 30} y1={FCY} x2={FCX + HUB + 34} y2={FCY} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
      <circle cx={FCX + HUB + 34} cy={FCY} r={6} fill={C.peach} />
    </g>
    {/* the needles */}
    {N.map(([lab, v], i) => { const grow = rp(t, b.family + 0.1 + i * 0.12, 0.6, EIO); const hi = hiOf(i);
      let len = LEN(v) * grow;
      if (i === li) { // lookback 31: a dashed ghost at the pick's length, then the needle collapses to 0.39 at the cue
        const drop = rp(t, b.lb31, 0.3, EIO); len = lerp(LEN(SRC.claude), LEN(v), drop) * (t < b.lb31 ? grow : 1); }
      const col = i === ci && hi > 0 ? NEG : i === 0 && hi > 0 ? POS : "#fff"; const base = 0.38 + 0.62 * hi;
      const [x0, y0] = pin(i, HUB + 30), [x1, y1] = pin(i, len);
      const dimByEnd = (b.first !== undefined && t > b.first && i !== 0 && i !== li && i !== ci) ? 0.6 : 1;
      return <g key={i} opacity={grow * dimByEnd}>
        {glowPath(`M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}`, col, hi > 0 ? 3.2 : 1.6, base)}
        <circle cx={x1} cy={y1} r={hi > 0 ? 8 : 5} fill={col} opacity={base} />
      </g>; })}
    {/* lookback-31 collapse hit */}
    {(() => { const [x, y] = pin(li, LEN(N[li][1])); return <><Burst t={t} at={b.lb31 + 0.2} x={x} y={y} r0={14} r1={150} c={NEG} />
      {t > b.lb31 && t < b.lb31 + 1.4 && (() => { const [gx, gy] = pin(li, LEN(SRC.claude)); const [hx, hy] = pin(li, HUB + 30); return <line x1={hx} y1={hy} x2={gx} y2={gy} stroke={W(0.35)} strokeDasharray="3 7" strokeWidth={1.5} opacity={1 - rp(t, b.lb31 + 0.6, 0.8)} />; })()}</>; })()}
    {/* labels (only the spoken three) */}
    {([[0, b.t055n, "threshold 0.055", POS, b.t055], [ci, b.chosenN, "chosen", NEG, b.chosen], [li, b.lb31N, "lookback 31", "#fff", b.lb31]] as [number, number, string, string, number][]).map(([i, at, pl, col, pAt]) => {
      const o = rp(t, at, 0.4); const [x, y] = pin(i, LEN(N[i][1]) + 70); const pillO = rp(t, pAt + 0.2, 0.4);
      return <g key={i}>
        <Tx x={x} y={y + 18} s={N[i][1].toFixed(2)} size={64} c={col} w={300} o={o} />
        <Pill x={x} y={y - 54} s={pl} size={26} o={pillO} />
      </g>; })}
    {/* first / last rings */}
    {b.first !== undefined && (() => { const o1 = rp(t, b.first, 0.4), o2 = rp(t, b.last, 0.4); const [ax, ay] = pin(0, LEN(N[0][1])); const [lx, ly] = pin(li, LEN(N[li][1]));
      return <g>
        <circle cx={ax} cy={ay} r={22} fill="none" stroke={POS} strokeWidth={2.4} opacity={o1} /><Burst t={t} at={b.first} x={ax} y={ay} r0={16} r1={90} c={POS} />
        <circle cx={lx} cy={ly} r={22} fill="none" stroke="#fff" strokeWidth={2.4} opacity={o2} /><Burst t={t} at={b.last} x={lx} y={ly} r0={16} r1={90} c="#fff" />
      </g>; })()}
  </SV>;
};

// ───────── 2 · a needle in a pile of near-identical needles (golden-angle sunflower)
const GA = Math.PI * (3 - Math.sqrt(5)); const PILE_N = 260; const PILE_HERO = 41;
const PILE = (() => { const q = rng(808); return Array.from({ length: PILE_N }, (_, k) => { const r = 21 * Math.sqrt(k + 0.5); const a = k * GA; return { r, a, l: 20 + 6 * q(), w: q() }; }); })();
/** b = { pile, needles } */
export const NeedlePile: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 470; const n1 = rp(t, 0, 0.9, EIO), n2 = rp(t, b.pile, 1.2, EIO); const shimmer = rp(t, b.needles, 0.6);
  const shown = Math.round(lerp(lerp(8, 90, n1), PILE_N, n2));
  return <SV>
    {[1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={180 * k} fill="none" stroke={W(0.06)} strokeDasharray="2 9" />)}
    {PILE.slice(0, shown).map((p, k) => { const hero = k === PILE_HERO; const a = p.a + (shimmer > 0 ? 0.08 * Math.sin(t * 2 + p.w * 6) * shimmer : 0);
      const x0 = cx + p.r * Math.cos(a), y0 = cy + p.r * Math.sin(a); const x1 = cx + (p.r + p.l) * Math.cos(a), y1 = cy + (p.r + p.l) * Math.sin(a);
      const ap = c01((shown - k) / 6);
      return hero ? <g key={k}>{glowPath(`M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}`, NEG, 3)}<circle cx={x1} cy={y1} r={5} fill={NEG} /><circle cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} r={26 + 3 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={1.6} opacity={0.8} /></g>
        : <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={(0.35 + 0.3 * p.w) * ap} strokeWidth={1.4} strokeLinecap="round" />; })}
    <Tx x={cx + PILE[PILE_HERO].r * Math.cos(PILE[PILE_HERO].a) + 0} y={cy + PILE[PILE_HERO].r * Math.sin(PILE[PILE_HERO].a) - 44} s={SRC.claudeTxt} size={40} c={NEG} o={rp(t, 0.4, 0.5)} />
  </SV>;
};

// ───────── 3 · the past always has a needle: a lens sweeps the past and keeps finding one
const PAST = (() => { const q = rng(2121); return Array.from({ length: 150 }, (_, i) => ({ x: 170 + i * 9.4, h: 30 + 70 * q() * q() + 30 * q() })); })();
/** b = { past, you } */
export const PastSearch: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const base = 720, now = 1620; const e = rp(t, 0, 0.8, EIO); const lens = 170 + ((t * 0.45) % 1) * (now - 170 - 40);
  const hero = rp(t, b.you, 0.6, EIO); const hx = PAST[118].x;
  return <SV>
    {glowPath(`M170,${base} L${lerp(170, now, e)},${base}`, W(0.6), 1.6)}
    <line x1={now} x2={now} y1={base - 330} y2={base + 30} stroke="#fff" strokeWidth={2.5} opacity={e} />
    <Pill x={now} y={base - 370} s="now" size={26} o={e} />
    <g opacity={rp(t, b.past, 0.5)}><Pill x={400} y={base + 70} s="the past" size={26} /></g>
    {PAST.map((p, i) => { if (p.x > lerp(170, now, e)) return null; const near = Math.abs(p.x - lens) < 60; const isH = i === 118;
      const found = near && p.h > 82; const h = isH ? lerp(p.h, 420, hero) : p.h;
      return <line key={i} x1={p.x} x2={p.x} y1={base} y2={base - h} stroke={isH && hero > 0 ? NEG : found ? NEG : "#fff"} strokeOpacity={isH && hero > 0 ? 1 : found ? 0.95 : near ? 0.6 : 0.28} strokeWidth={isH && hero > 0 ? 3 : 1.3} />; })}
    {/* the lens */}
    {hero < 1 && <g opacity={e * (1 - hero)}>
      <circle cx={lens} cy={base - 70} r={66} fill="none" stroke={C.peach} strokeWidth={2} />
      <circle cx={lens} cy={base - 70} r={78} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeDasharray="2 6" />
      <line x1={lens + 47} y1={base - 23} x2={lens + 90} y2={base + 20} stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    </g>}
    {hero > 0 && <g>{glowPath(`M${hx},${base} L${hx},${base - 420 * hero}`, NEG, 3.2)}<circle cx={hx} cy={base - 420 * hero} r={9} fill={NEG} /><Burst t={t} at={b.you + 0.5} x={hx} y={base - 420} r0={16} r1={160} c={NEG} /></g>}
  </SV>;
};

// ───────── 4 · the agent does not hunt old charts.  b = { oh, hunt }
export const AgentCore: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const e = rp(t, 0, 0.8, EIO); const ax = 1300, ay = 450; const ag = rp(t, b.oh - 0.4, 0.7, EIO); const hunt = rp(t, b.hunt, 0.5);
  const cx0 = 220, cx1 = 760, cy0 = 300, cy1 = 620;
  const chart = BTC_PATH.slice(0, 260).map((v, i) => `${i ? "L" : "M"}${f1(lerp(cx0 + 20, cx1 - 20, i / 259))},${f1(lerp(cy1 - 20, cy0 + 20, v / 0.7 > 1 ? 1 : v / 0.7))}`).join(" ");
  return <>
    <SV>
      <g opacity={e * (1 - 0.55 * hunt)}>
        <rect x={cx0} y={cy0} width={cx1 - cx0} height={cy1 - cy0} rx={18} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
        {Array.from({ length: 5 }, (_, k) => <line key={k} x1={cx0 + 10} x2={cx1 - 10} y1={cy0 + 60 + k * 50} y2={cy0 + 60 + k * 50} stroke={W(0.06)} strokeDasharray="2 8" />)}
        {glowPath(chart, W(0.75), 1.6, rp(t, 0.2, 0.6))}
        {/* the hunter's lens on the old chart */}
        <circle cx={lerp(cx0 + 80, cx1 - 80, (Math.sin(t * 0.9) + 1) / 2)} cy={(cy0 + cy1) / 2} r={54} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.8} />
      </g>
      <XStrike t={t} at={b.hunt} x={(cx0 + cx1) / 2} y={(cy0 + cy1) / 2} s={130} />
      {/* the agent */}
      <g opacity={ag}>
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={ax} cy={ay} r={60 + k * 46} fill={k === 0 ? "rgba(242,211,190,0.12)" : "none"} stroke={C.peach} strokeOpacity={0.85 - k * 0.2} strokeWidth={2.4 - k * 0.4} strokeDasharray={k === 3 ? "2 8" : undefined} />)}
        {Array.from({ length: 72 }, (_, k) => { const a = (k / 72) * Math.PI * 2 + t * 0.1; return <line key={k} x1={ax + 214 * Math.cos(a)} y1={ay + 214 * Math.sin(a)} x2={ax + (k % 6 ? 222 : 232) * Math.cos(a)} y2={ay + (k % 6 ? 222 : 232) * Math.sin(a)} stroke={W(0.35)} strokeWidth={1} />; })}
        {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + t * 1.1; return <circle key={k} cx={ax + 106 * Math.cos(a)} cy={ay + 106 * Math.sin(a)} r={6} fill={C.peach} />; })}
        {Array.from({ length: 3 }, (_, k) => { const a = -(k / 3) * Math.PI * 2 - t * 0.7; return <circle key={k} cx={ax + 152 * Math.cos(a)} cy={ay + 152 * Math.sin(a)} r={4} fill="#fff" />; })}
      </g>
    </SV>
    <LogoAt slug="openhedge" t={t} at={b.oh} x={ax} y={ay + 320} h={56} />
  </>;
};

// ───────── 5 · 100 funds on a phyllotaxis disc → filter → a few kept.  b = { hundred, filter, keep }
const KEEP = new Set([7, 19, 33, 48, 64, 81, 95]);
export const FundsPhyllo: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const cx = 960, cy = 480; const filt = rp(t, b.filter, 0.8, EIO); const keep = rp(t, b.keep, 0.6, EIO); const sweepR = lerp(60, 380, rp(t, b.filter, 1.0, EIO));
  return <>
    <SV>
      {[1, 2, 3].map((k) => <circle key={k} cx={cx} cy={cy} r={k * 110} fill="none" stroke={W(0.06)} strokeDasharray="2 9" />)}
      {filt > 0 && filt < 1 && <circle cx={cx} cy={cy} r={sweepR} fill="none" stroke={C.peach} strokeWidth={2.4} opacity={0.8} />}
      {Array.from({ length: 100 }, (_, k) => { const r = 33 * Math.sqrt(k + 0.6); const a = k * GA + t * 0.04; const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        const ap = rp(t, 0.1 + k * 0.012, 0.3); const kp = KEEP.has(k); const passed = r < sweepR || filt >= 1;
        const o = kp ? 1 : passed ? lerp(1, 0.18, filt) : 1; const col = kp && passed && filt > 0 ? C.peach : "#fff";
        return <g key={k} opacity={ap}>
          <line x1={x} y1={y} x2={cx} y2={cy} stroke={col} strokeOpacity={kp ? 0.1 + 0.5 * keep : 0.07 * (1 - filt)} strokeWidth={kp ? 1 + 1.4 * keep : 1} />
          {kp && keep > 0 && <circle cx={lerp(x, cx, (t * 0.7 + k * 0.13) % 1)} cy={lerp(y, cy, (t * 0.7 + k * 0.13) % 1)} r={3.5} fill={C.peach} opacity={keep} />}
          <circle cx={x} cy={y} r={kp ? 8 + 5 * keep : 7} fill={col} opacity={o} />
          {kp && keep > 0 && <circle cx={x} cy={y} r={20} fill="none" stroke={C.peach} strokeWidth={1.4} opacity={keep * 0.8} />}
        </g>; })}
      <circle cx={cx} cy={cy} r={42} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.6} />
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + t * 1.2; return <circle key={k} cx={cx + 26 * Math.cos(a)} cy={cy + 26 * Math.sin(a)} r={4} fill={C.peach} />; })}
      <Pill x={cx} y={90} s="top 100 hedge funds" size={28} o={rp(t, b.hundred, 0.4)} />
      <Pill x={cx + 460} y={cy + 260} s="filter" size={28} o={rp(t, b.filter, 0.4)} />
    </SV>
    <LogoAt slug="openhedge" t={t} at={0.3} x={1700} y={830} h={40} />
  </>;
};

// ───────── 6 · the vault dimmed: everything so far proves the code; the memory arc and the "?".  b = { code, none, question, mem }
export const VaultQ: React.FC<{ t: number; b: Record<string, number> }> = ({ t, b }) => {
  const ck = rp(t, b.code, 0.5) * (1 - rp(t, b.none, 0.5)); const q = rp(t, b.question, 0.6, EIO);
  return <SV>
    <Vault t={t} cx={960} cy={470} R={300} mem={b.mem} o={0.42 + 0.2 * ck} />
    <g opacity={ck}><Tx x={380} y={490} s="</>" size={64} c={POS} w={300} /><circle cx={380} cy={560} r={22} fill={POS} /><path d="M370,560 L377,567 L391,552" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>
    {q > 0 && <g transform={`translate(1520,470) scale(${0.55 * q})`}><QBang b={0} col={NEG} /></g>}
    {q > 0 && <circle cx={1520} cy={470} r={140 + 20 * Math.sin(t * 3)} fill="none" stroke={NEG} strokeOpacity={0.3 * q} strokeDasharray="2 8" />}
    <Burst t={t} at={b.mem} x={960} y={470 - 364} r0={10} r1={120} c={NEG} />
  </SV>;
};
