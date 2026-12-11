// orb2 · 09_finale — the payoff: the "?" becomes "!" (the stop size was the edge), same two cents vs two target sizes,
// the +9,350 % as a recipe (tiny stop + perfect fills + 3× leverage) whose cake becomes a crater, and the rule stamp:
// a lottery ticket with a spreadsheet attached. Printed values are SRC / narration only.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, Tag, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, Lb, Hero, W, pth, dr, P2, Strike } from "../../orb/figs/07";
import { SRC } from "../data";
import { QGlyph, QSplit, Coin, Rings, CoinDrop } from "./07";

const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
const lin = (u: number) => u;
const Rays: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = GOLD, n = 24, R = 520 }) => { const e = c01((t - at) / 0.7); if (e <= 0 || e >= 1) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; const r0 = 80 + R * e * 0.5, r1 = 80 + R * e; return <line key={k} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={4} opacity={1 - e} />; })}</g>; };
const sector = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => { const P = (r: number, a: number) => `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
  return `M${P(r0, a0)} L${P(r1, a0)} A${r1},${r1} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${P(r1, a1)} L${P(r0, a1)} A${r0},${r0} 0 ${a1 - a0 > Math.PI ? 1 : 0} 0 ${P(r0, a0)} Z`; };

// ═════════ answer · the "?" from the cold open becomes "!" over the faded fork; "strategy" is struck, "edge" lights.  b = [strategy, never, edge]
export const QBang: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const m = rp(t, 0.15, 0.6, EIO); const cx = 960, cy = 610;
  return <Svg>
    <QSplit t={t + 3} top={-9} bot={-9} q={99} o={0.22} />
    {Array.from({ length: 4 }, (_, k) => { const e = c01((t - 0.2 - k * 0.12) / 1.1); return e > 0 && e < 1 ? <circle key={k} cx={cx} cy={cy - 90} r={60 + 620 * e} fill="none" stroke={GOLD} strokeWidth={6 * (1 - e) + 1} opacity={1 - e} /> : null; })}
    <Rays x={cx} y={cy - 90} t={t} at={0.45} n={32} R={700} />
    <QGlyph x={cx} y={cy} s={lerp(2.3, 2.1, m)} t={t} bang={m} />
    <g opacity={rp(t, b[0])}><Pill x={420} y={420} s="strategy" size={40} /><Strike t={t} at={b[1]} x={420} y={420} s={110} /></g>
    <Pill x={1500} y={420} s="edge" bg={GOLD} size={44} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ sametwo / target · the same two coral coins fly at two targets: a 15¢ ring and a 60¢ ring; they eat 27 % of one, 7 % of the other.  b = [target]
export const SameTwo: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const k = 4.2; const T = [{ x: 560, n: SRC.stopCents, p: SRC.riskShareTQQQ, tk: "TQQQ" }, { x: 1340, n: SRC.survStopCents, p: SRC.riskShareQQQ, tk: "QQQ" }]; const cy = 470;
  const grow = rp(t, b[0] - 0.2, 0.7, EIO); const fly = rp(t, 0.1, 0.9, EIO);
  return <Svg>
    {T.map((g, i) => { const R = lerp(150, g.n * k, grow); const eat = (4 / g.n) * Math.PI * 2; const a0 = -Math.PI / 2;
      return <g key={g.tk}>
        {[1, 0.75, 0.5, 0.25].map((f) => <circle key={f} cx={g.x} cy={cy} r={R * f} fill="none" stroke={i ? POS : NEG} strokeOpacity={0.25 + 0.4 * f} strokeWidth={f === 1 ? 3 : 1.5} />)}
        {Array.from({ length: g.n }, (_, j) => { const a = a0 + (j / g.n) * Math.PI * 2; return <line key={j} x1={g.x + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={g.x + Math.cos(a) * (R + (j % 5 ? 10 : 20))} y2={cy + Math.sin(a) * (R + (j % 5 ? 10 : 20))} stroke={W(0.5)} strokeWidth={1.5} opacity={grow} />; })}
        <path d={sector(g.x, cy, 0, R, a0, a0 + eat)} fill={NEG} fillOpacity={0.75 * grow} />
        <Pill x={g.x} y={cy + Math.max(R, 150 * (1 - grow) + 70) + 60} s={`${g.n}¢ stop`} bg={i ? POS : "#fff"} o={rp(t, 0.3)} />
        <Hero x={g.x} y={cy - R - 40} s={`${g.p}%`} size={110} c={NEG} o={grow} />
        {[0, 1].map((c) => { const tx = g.x + Math.cos(a0 + eat * (c ? 0.75 : 0.25)) * R * 0.75, ty = cy + Math.sin(a0 + eat * (c ? 0.75 : 0.25)) * R * 0.75;
          const sx = 960 + (c ? 40 : -40), sy = 120; return <Coin key={c} x={lerp(sx, tx, fly)} y={lerp(sy, ty, fly) - Math.sin(fly * Math.PI) * 80} r={34} t={t + c} s="2¢" size={26} col={NEG} o={1 - grow} />; })}
        <Rings x={g.x} y={cy} t={t} at={1.0} c={NEG} R={R + 80} n={2} />
      </g>; })}
    <Pill x={960} y={80} s="same 2¢ + 2¢" bg={NEG} size={32} o={rp(t, 0.05)} />
  </Svg>;
};

// ═════════ headline · "+9,350 % wasn't a discovery": a discovery starburst around the number collapses; the word is struck.  b = [discovery]
export const Discovery: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 460; const col = rp(t, b[0] - 0.3, 0.7, EIO); const e = rp(t, 0, 0.5);
  return <Svg>
    {Array.from({ length: 48 }, (_, k) => { const a = (k / 48) * Math.PI * 2 + t * 0.12; const L = (k % 2 ? 160 : 300) * e * (1 - col); return <line key={k} x1={cx + Math.cos(a) * 330} y1={cy - 40 + Math.sin(a) * 210} x2={cx + Math.cos(a) * (330 + L)} y2={cy - 40 + Math.sin(a) * (210 + L * 0.64)} stroke={GOLD} strokeWidth={k % 2 ? 2 : 3.5} opacity={0.75 * (1 - col)} />; })}
    {[1, 2, 3].map((k) => <ellipse key={k} cx={cx} cy={cy - 40} rx={330 + k * 40 * (1 - col)} ry={210 + k * 26 * (1 - col)} fill="none" stroke={GOLD} strokeOpacity={0.25 * (1 - col)} strokeDasharray="3 9" />)}
    <Hero x={cx} y={cy} s={`+${SRC.paperTightPct.toLocaleString("en-US")}%`} size={200} c={GOLD} o={e} />
    <g opacity={rp(t, b[0] - 0.3)}><Pill x={cx} y={cy + 230} s="discovery" size={44} /><Strike t={t} at={b[0] + 0.4} x={cx} y={cy + 230} s={130} /></g>
  </Svg>;
};

// ═════════ recipe · three ingredients (tiny stop, perfect fills, 3× leverage) pour into a three-tier cake; +9,350 % on top.  b = [tiny, perfect, three]
// ═════════ remove · the same scene, then the perfect-fills ingredient is swapped for two 2¢ coins and the cake caves into a crater (−96 %).  crater = [ingredient, crater]
const ING = [{ x: 480, s: "tiny stop", c: NEG }, { x: 960, s: "perfect fills", c: GOLD }, { x: 1440, s: "3× leverage", c: TEAL }];
const IngIcon: React.FC<{ i: number; x: number; y: number; t: number; o: number }> = ({ i, x, y, t, o }) => <g opacity={o} transform={`translate(${x},${y})`}>
  <circle r={78} fill="rgba(4,9,13,0.5)" stroke={ING[i].c} strokeWidth={3} />
  {i === 0 && <g><line x1={-48} x2={48} y1={-6} y2={-6} stroke="#fff" strokeWidth={3} /><line x1={-48} x2={48} y1={8} y2={8} stroke={NEG} strokeWidth={4} strokeDasharray="6 5" /><text y={52} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={26}>{`${SRC.stopCents}¢`}</text></g>}
  {i === 1 && <text y={22} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={62} fontWeight={300}>0¢</text>}
  {i === 2 && <text y={22} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={62} fontWeight={300}>3×</text>}
</g>;
export const Recipe: React.FC<{ t: number; b: [number, number, number]; crater?: [number, number] }> = ({ t, b, crater }) => {
  const cx = 960, base = 820; const tiers = [{ w: 760, h: 130 }, { w: 580, h: 120 }, { w: 400, h: 110 }];
  const add = (k: number) => crater ? 1 : rp(t, b[k] + 0.35, 0.6, EIO); const top = crater ? 1 : rp(t, b[2] + 1.0, 0.5);
  const sw = crater ? rp(t, crater[0], 0.5, EIO) : 0; const cav = crater ? rp(t, crater[1] - 0.5, 0.9, EIO) : 0;
  let y = base;
  return <Svg>
    {ING.map((g, i) => { const on = crater ? 1 : rp(t, b[i] - 0.15, 0.4); const pour = crater ? 0 : rp(t, b[i] + 0.05, 0.4) * (1 - rp(t, b[i] + 0.6, 0.3));
      return <g key={g.s}>
        <circle cx={g.x} cy={200} r={78} fill="none" stroke={W(0.35)} strokeWidth={2} strokeDasharray="6 8" opacity={rp(t, 0, 0.4) * (1 - on)} />
        <IngIcon i={i} x={g.x} y={200} t={t} o={on * (i === 1 ? 1 - sw : 1) * (1 - 0.6 * cav)} />
        <Pill x={g.x} y={320} s={g.s} bg={g.c} o={on * (i === 1 ? 1 - sw : 1) * (1 - 0.6 * cav)} size={28} />
        {pour > 0 && <line x1={g.x} y1={290} x2={lerp(g.x, cx, 0.8)} y2={lerp(290, 560, pour)} stroke={g.c} strokeWidth={6} strokeLinecap="round" opacity={pour} />}
      </g>; })}
    {crater && <g opacity={sw}>{[0, 1].map((k) => <Coin key={k} x={920 + k * 80} y={200} r={44} t={t + k} s="2¢" size={34} col={NEG} />)}<Pill x={960} y={320} s="2¢ fills" bg={NEG} size={28} /></g>}
    {crater && <Rings x={960} y={200} t={t} at={crater[0] + 0.2} c={NEG} R={180} />}
    {!crater && <Hero x={cx} y={600} s={`+${SRC.paperTightPct.toLocaleString("en-US")}%`} size={150} c={GOLD} o={0.5 * rp(t, 0, 0.4) * (1 - add(0))} />}
    <ellipse cx={cx} cy={base + 14} rx={460} ry={30} fill="none" stroke={W(0.45)} strokeWidth={2.5} opacity={rp(t, 0, 0.4) * (1 - cav)} />
    <g opacity={1 - cav}>{tiers.map((tr, k) => { const e = add(k); const h = tr.h * e; const yy = y - h; y = yy; const col = ING[k].c;
      return <g key={k} transform={`translate(${(crater ? Math.sin(t * 40) * 6 * rp(t, crater[0] + 0.3, 0.3) : 0)},0)`}>
        <rect x={cx - tr.w / 2} y={yy} width={tr.w} height={h} rx={14} fill={col} fillOpacity={0.16} stroke={col} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${cx - tr.w / 2 + 20 + j * (tr.w - 40) / 5},${yy + 6} q${(tr.w - 40) / 10},${26 * e} ${(tr.w - 40) / 5},0`} fill="none" stroke={col} strokeOpacity={0.6} strokeWidth={2} opacity={e} />)}
      </g>; })}
      <Hero x={cx} y={y - 40} s={`+${SRC.paperTightPct.toLocaleString("en-US")}%`} size={96} c={GOLD} o={top} />
    </g>
    {cav > 0 && <g opacity={cav}>
      {Array.from({ length: 7 }, (_, k) => { const f = 1 - k / 7; const rx = 600 * f, ry = 120 * f; const dy = (1 - f) * 230 * cav; return <ellipse key={k} cx={cx} cy={560 + dy} rx={rx} ry={ry} fill="none" stroke={NEG} strokeOpacity={0.25 + 0.6 * (1 - f)} strokeWidth={2 + (1 - f) * 2} />; })}
      {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const q = rng(k + 3)(); return <line key={k} x1={cx + Math.cos(a) * 600} y1={560 + Math.sin(a) * 120} x2={cx + Math.cos(a) * (640 + q * 120)} y2={560 + Math.sin(a) * (128 + q * 30)} stroke={NEG} strokeWidth={2.5} opacity={0.7} />; })}
      <Hero x={cx} y={855} s={`−${Math.abs(SRC.dd2c)}%`} size={110} c={NEG} />
    </g>}
  </Svg>;
};

// ═════════ rulestamp · a guilloche seal slams down: the rule.
export const RuleStamp: React.FC<{ t: number }> = ({ t }) => {
  const s = rp(t, 0, 0.32, EIO); const cx = 960, cy = 470; const k = lerp(1.9, 1, s);
  return <Svg>
    <g transform={`translate(${cx},${cy}) scale(${k}) rotate(${-8 + 8 * s})`} opacity={s}>
      {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2 + t * 0.3; return <ellipse key={i} cx={Math.cos(a) * 30} cy={Math.sin(a) * 30} rx={230} ry={230} fill="none" stroke={C.peach} strokeOpacity={0.14} strokeWidth={1.2} />; })}
      <circle r={300} fill="none" stroke={C.peach} strokeWidth={5} /><circle r={270} fill="none" stroke={C.peach} strokeWidth={2} strokeDasharray="2 8" />
      {Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 282} y1={Math.sin(a) * 282} x2={Math.cos(a) * 296} y2={Math.sin(a) * 296} stroke={C.peach} strokeWidth={i % 6 ? 1.5 : 3} />; })}
    </g>
    <Rings x={cx} y={cy} t={t} at={0.32} R={520} n={4} />
    <Pill x={cx} y={cy} s="the rule" size={52} o={rp(t, 0.3, 0.3)} />
  </Svg>;
};

// ═════════ lottery · the scratch: a coral 2¢ coin scratches the foil (the SFX) and reveals a backtest rocket; "tiny stop", "perfect fills"; "strategy" struck.  b = [tiny, perfect, strategy]
const ROCKET = (() => { const q = rng(950); let w = 0; return Array.from({ length: 120 }, (_, i) => { w = w * 0.85 + (q() - 0.5) * 14; const u = i / 119; return [560 + u * 800, 700 - 420 * u ** 2.2 + w] as P2; }); })();
const TX = 500, TY = 250, TW = 920, TH = 520;
export const Scratch: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sc = rp(t, 0.05, 1.5, lin); const n = 7; const zig = Array.from({ length: 90 }, (_, k) => { const u = k / 89; const row = u * n; const fr = row % 1; const dir = Math.floor(row) % 2 ? -1 : 1;
    return [TX + 60 + (dir > 0 ? fr : 1 - fr) * (TW - 120), TY + 70 + (row / n) * (TH - 140)] as P2; }); const done = zig.slice(0, Math.max(2, Math.round(zig.length * sc))); const tip = done[done.length - 1];
  return <Svg>
    <defs><clipPath id="o2-scr"><path d={pth(done)} fill="none" /></clipPath>
      <mask id="o2-foil"><rect x={0} y={0} width={1920} height={1080} fill="#fff" /><path d={pth(done)} fill="none" stroke="#000" strokeWidth={130} strokeLinecap="round" strokeLinejoin="round" /></mask></defs>
    <rect x={TX} y={TY} width={TW} height={TH} rx={24} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} />
    {dr(pth(ROCKET), 1, GOLD, 6)}
    <circle cx={ROCKET[119][0]} cy={ROCKET[119][1]} r={12} fill={GOLD} />
    <g mask="url(#o2-foil)" opacity={1 - rp(t, 1.6, 0.4)}>
      <rect x={TX + 10} y={TY + 10} width={TW - 20} height={TH - 20} rx={18} fill="#C9CED6" fillOpacity={0.9} />
      {Array.from({ length: 40 }, (_, k) => <line key={k} x1={TX + 10 + k * 24} y1={TY + 10} x2={TX + 10 + k * 24 - 200} y2={TY + TH - 10} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />)}
    </g>
    {sc < 1 && <Coin x={tip[0]} y={tip[1]} r={44} t={t} s="2¢" size={34} col={NEG} />}
    <Pill x={TX + 200} y={TY - 50} s="backtest" o={rp(t, 0.2)} />
    <Pill x={420} y={TY + TH + 70} s="tiny stop" bg={NEG} o={rp(t, b[0])} />
    <Pill x={760} y={TY + TH + 70} s="perfect fills" bg={GOLD} o={rp(t, b[1])} />
    <g opacity={rp(t, b[2] - 0.5)}><Pill x={1400} y={TY + TH + 70} s="strategy" size={40} /><Strike t={t} at={b[2]} x={1400} y={TY + TH + 70} s={100} /></g>
  </Svg>;
};

// ═════════ lottery ticket · the same panel becomes a perforated ticket; a spreadsheet clips onto it.  b = [ticket, spreadsheet, attached]
export const Ticket: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const tk = rp(t, b[0] - 0.2, 0.5, EIO); const ss = rp(t, b[1] - 0.3, 0.6, EIO); const clip = rp(t, b[2] - 0.1, 0.3);
  const tx = lerp(TX, 340, ss), ty = TY; const sx = lerp(1900, 1210, ss);
  const holes = Array.from({ length: 13 }, (_, k) => ty + 20 + k * (TH - 40) / 12);
  return <Svg>
    <g transform={`translate(${tx - TX},0) rotate(${-4 * ss} ${TX + TW / 2} ${TY + TH / 2})`}>
      <path d={`M${TX + 24},${TY} L${TX + TW - 24},${TY} Q${TX + TW},${TY} ${TX + TW},${TY + 24} L${TX + TW},${TY + TH / 2 - 40 * tk} A${40 * tk},${40 * tk} 0 0 0 ${TX + TW},${TY + TH / 2 + 40 * tk} L${TX + TW},${TY + TH - 24} Q${TX + TW},${TY + TH} ${TX + TW - 24},${TY + TH} L${TX + 24},${TY + TH} Q${TX},${TY + TH} ${TX},${TY + TH - 24} L${TX},${TY + TH / 2 + 40 * tk} A${40 * tk},${40 * tk} 0 0 0 ${TX},${TY + TH / 2 - 40 * tk} L${TX},${TY + 24} Q${TX},${TY} ${TX + 24},${TY} Z`} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={3 + 2 * tk} />
      {holes.map((y, k) => <circle key={k} cx={TX + 200} cy={y} r={7} fill="none" stroke={GOLD} strokeOpacity={0.6 * tk} strokeWidth={2} />)}
      {dr(pth(ROCKET), 1, GOLD, 6)}
      {Array.from({ length: 6 }, (_, k) => <g key={k} opacity={tk}><circle cx={TX + 100} cy={TY + 70 + k * 76} r={26} fill="none" stroke={GOLD} strokeWidth={2} />
        <circle cx={TX + 100} cy={TY + 70 + k * 76} r={8 + 6 * ((k * 7) % 3)} fill={GOLD} fillOpacity={0.35} /></g>)}
    </g>
    <g transform={`translate(${sx},${TY + 40})`} opacity={ss}>
      <rect x={0} y={0} width={480} height={440} rx={10} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.5} />
      {Array.from({ length: 11 }, (_, r) => <line key={`r${r}`} x1={0} x2={480} y1={r * 40} y2={r * 40} stroke={W(0.25)} />)}
      {Array.from({ length: 5 }, (_, c) => <line key={`c${c}`} x1={c * 96} x2={c * 96} y1={0} y2={440} stroke={W(0.25)} />)}
      {Array.from({ length: 40 }, (_, i) => { const r = 1 + Math.floor(i / 4), c = 1 + (i % 4); const q = rng(i + 9)(); return <rect key={i} x={c * 96 - 86 + (1 - q) * 30} y={r * 40 + 14} width={56 * q + 20} height={12} rx={6} fill={c === 4 ? GOLD : "#fff"} opacity={0.55} />; })}
      <rect x={0} y={0} width={480} height={40} fill={W(0.12)} />
    </g>
    <g opacity={clip} transform={`translate(${1225},${TY + 20})`}><path d="M0,90 L0,10 Q0,-10 20,-10 Q40,-10 40,10 L40,110 Q40,140 10,140 Q-20,140 -20,110 L-20,30" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
    <Rings x={1225} y={TY + 80} t={t} at={b[2] + 0.1} c={"#fff"} R={160} />
    <Pill x={tx + TW / 2 - 40} y={TY + TH + 70} s="lottery ticket" bg={GOLD} size={40} o={tk} />
    <Pill x={sx + 240} y={TY + TH + 70} s="spreadsheet" size={36} o={ss} />
  </Svg>;
};
