// BN v1 · 11_dennis — native figures (thin luminous line art; no CSS filters). Price paths and curves are ILLUSTRATIVE;
// every printed number comes from SRC or the narration (≈ −$50M reportedly 1987–88, > $2.5M 1990 settlement without admission, 2000 fund closed, $100,000 → $684,862).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, fm, TickRing, Pulse, Monogram, Shell, Breakout, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

type P = readonly [number, number];
/** Specs must be strictly ordered and start at 0. */
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
const win = (t: number, a: number, b: number, f = 0.35) => rp(t, a, f) * (1 - rp(t, b - f * 0.6, f));
const D = SRC.dennisLater;

// ═════════ lost … taught · Dennis's later chapter as a timeline gauge (1983 → 2000, open at the bottom); RD monogram on the left.
//   b = { rep, lost, fifty, y87, stop, managing, money, y90, two, settle, complaints, followed, admit, y2000, closed, losses }
export type DB = { rep: number; lost: number; fifty: number; y87: number; stop: number; managing: number; money: number; y90: number; two: number; settle: number; complaints: number; followed: number; admit: number; y2000: number; closed: number; losses: number };
export const DennisRing: React.FC<{ t: number; b: DB }> = ({ t, b }) => {
  const cx = 1180, cy = 440, R = 280; const ang = (y: number) => ((-240 + ((y - 1983) / 17) * 300) * Math.PI) / 180;
  const pt = (y: number, r = R): P => [cx + Math.cos(ang(y)) * r, cy + Math.sin(ang(y)) * r];
  // focus year moves 1983 → 1987.5 (lost) → 1990 (y90) → 2000 (y2000)
  const fy = lerp(lerp(lerp(1983, 1987.5, rp(t, b.lost, 0.9, EIO)), 1990, rp(t, b.y90, 0.9, EIO)), 2000, rp(t, b.y2000, 0.9, EIO));
  const arc = (y0: number, y1: number, r = R) => { const n = Math.max(2, Math.round((y1 - y0) * 6)); return path(Array.from({ length: n + 1 }, (_, k) => pt(y0 + ((y1 - y0) * k) / n, r))); };
  const ring = rp(t, 0.05, 0.9, EIO);
  const nodes: { y: number; s: string; c: string; at: number }[] = [
    { y: 1983, s: "1983", c: GOLD, at: 0.2 }, { y: 1987.5, s: "1987–88", c: NEG, at: b.y87 }, { y: 1990, s: "1990", c: "#fff", at: b.y90 }, { y: 2000, s: "2000", c: NEG, at: b.y2000 }];
  const A = win(t, 0, b.stop), Bm = win(t, b.stop, b.y90), Cc = win(t, b.y90, b.y2000), E = rp(t, b.y2000, 0.4);
  const v50 = count(t, b.fifty - 0.25, 0.55, D.lost / 1e6); const v25 = count(t, b.two - 0.2, 0.6, D.settle / 1e6);
  const flow = rp(t, b.managing, Math.max(0.6, b.money - b.managing), EIO); const R2 = rng(11);
  const money = Array.from({ length: 28 }, (_, k) => { const a = (k / 28) * Math.PI * 2 + R2() * 0.2; return { a, sp: 0.7 + R2() * 0.6 }; });
  const fall = rp(t, b.losses - 0.1, 0.7, EIO);
  const fund = Array.from({ length: 30 }, (_, k) => { const u = k / 29; return [cx - 160 + u * 320, cy + 30 - Math.sin(u * 2.6) * 60 - u * 40 + (u > 0.6 ? fall * (u - 0.6) * 380 : 0)] as P; });
  return <Svg>
    <Monogram x={330} y={400} r={110} t={t} ini="RD" name="Richard Dennis" />
    <TickRing x={cx} y={cy} r={R + 34} t={t} n={150} major={10} c={W(0.4)} e={ring} spin={1.2} />
    <path d={arc(1983, 2000)} fill="none" stroke={W(0.25)} strokeWidth={1.6} strokeDasharray="3 8" />
    {Array.from({ length: 18 }, (_, k) => { const [x0, y0] = pt(1983 + k, R - 12), [x1, y1] = pt(1983 + k, R + 12); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.45)} strokeWidth={1.4} opacity={ring} />; })}
    {fy > 1983.05 && <Glow d={arc(1983, fy)} c={C.peach} sw={2.6} />}
    {rp(t, b.lost) > 0 && <g opacity={rp(t, b.lost, 0.5)}><Glow d={arc(1987, 1988.2, R - 26)} c={NEG} sw={3} /></g>}
    {nodes.map((n) => { const e = rp(t, n.at, 0.45); if (e <= 0) return null; const [x, y] = pt(n.y); const [lx, ly] = pt(n.y, R + 76);
      return <g key={n.s} opacity={e}><circle cx={x} cy={y} r={11} fill="rgba(4,9,13,0.9)" stroke={n.c} strokeWidth={2.6} /><circle cx={x} cy={y} r={4} fill={n.c} />
        <Pulse x={x} y={y} t={t} at={n.at} c={n.c} r={10} /><Lb x={lx} y={ly + 10} s={n.s} c={n.c} size={30} /></g>; })}
    {/* A · ≈ −$50M, reportedly (the pill sits under the number for the whole phase) */}
    {A > 0 && <g opacity={A}>
      <Big x={cx} y={cy + 30} s={`≈ −$${Math.round(v50)}M`} size={120} c={NEG} o={rp(t, b.fifty - 0.25, 0.3)} />
      <Pill x={cx} y={cy + 120} s="reportedly" size={30} o={rp(t, b.rep, 0.4)} />
    </g>}
    {/* B · stopped managing other people's money: the client dots leave the ring */}
    {Bm > 0 && <g opacity={Bm}>
      {money.map((m, k) => { const r = 120 + flow * 260 * m.sp; return <circle key={k} cx={cx + Math.cos(m.a) * r} cy={cy + Math.sin(m.a) * r * 0.9} r={7} fill={POS} opacity={0.9 * (1 - flow * 0.92)} />; })}
      <circle cx={cx} cy={cy} r={100} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="3 7" />
      <Big x={cx} y={cy + 38} s="$" size={110} c="#fff" o={1 - 0.6 * flow} />
      <Pill x={cx} y={cy + 160} s="clients' money" size={30} o={rp(t, b.managing - 0.3)} />
    </g>}
    {/* C · 1990: > $2.5M settlement; complaints; his own rules; without admitting anything */}
    {Cc > 0 && <g opacity={Cc}>
      <Big x={cx} y={cy + 40} s={`> $${v25.toFixed(1)}M`} size={120} c="#fff" o={rp(t, b.two - 0.2, 0.3)} />
      {[0, 1, 2].map((k) => { const e = rp(t, b.complaints + k * 0.15, 0.4); const a = t * 0.6 + (k * Math.PI * 2) / 3; const x = cx + Math.cos(a) * 205, y = cy - 40 + Math.sin(a) * 120;
        return <g key={k} opacity={e}><circle cx={x} cy={y} r={26} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={2} /><circle cx={x} cy={y} r={14} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.4} /></g>; })}
      <g opacity={rp(t, b.followed - 0.1)}>
        {dr(`M${cx - 80},${cy - 92} L${cx - 40},${cy - 92} L${cx - 40},${cy - 112} L${cx},${cy - 112} L${cx},${cy - 132} L${cx + 80},${cy - 132}`, rp(t, b.followed - 0.1, 0.5), GOLD, 2.4)}
        <line x1={cx - 70} x2={cx + 70} y1={cy - 152} y2={cy - 82} stroke={NEG} strokeWidth={2.4} strokeDasharray="5 6" opacity={rp(t, b.followed + 0.3)} />
      </g>
      <Pill x={cx} y={cy + 130} s="settlement" size={30} o={rp(t, b.settle - 0.1) * (1 - rp(t, b.admit - 0.1, 0.3))} />
      <Pill x={cx} y={cy + 130} s="no admission" size={30} o={rp(t, b.admit, 0.35)} />
    </g>}
    {/* E · 2000: his later fund closed after losses */}
    {E > 0 && <g opacity={E}>
      <Glow d={path(fund)} c={fall > 0.3 ? NEG : W(0.85)} sw={2.6} e={rp(t, b.y2000 + 0.1, 0.7)} />
      <circle cx={cx} cy={cy} r={150} fill="none" stroke={W(0.35)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${rp(t, b.closed - 0.1, 0.6, EIO)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      <Pill x={cx} y={cy + 140} s="fund closed" size={30} o={rp(t, b.closed)} />
    </g>}
  </Svg>;
};

// ═════════ taught · the man who proved trading can be taught: the 23-cell shell lights (21 + 2 gold).  b = [proved, taught]
export const Taught: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <Shell x={960} y={440} r={300} t={t} at={b[0] - 0.2} gap={0.045} />
  <Monogram x={300} y={260} r={70} t={t} ini="RD" />
  <Big x={1560} y={470} s={`${SRC.dennis.turtles}`} size={130} c={POS} o={rp(t, b[0] + 0.6)} />
  <Pill x={960} y={830} s="taught" bg={POS} size={32} o={rp(t, b[1])} />
</Svg>;

// ═════════ had trouble following his own system: the price breaks out, falls through its own stop — and the stop dissolves.  b = [following, system]
const SI = (() => { const q = rng(83); const N = 120; let v = 0; const px: number[] = [];
  for (let i = 0; i < N; i++) { const d = i < 46 ? 0 : i < 66 ? 1.1 : -1.25; v += d + (q() - 0.5) * (i < 46 ? 2.4 : 1.4) + (i < 46 ? Math.sin(i / 5) * 0.4 : 0); px.push(v); }
  const hi = px.map((_, i) => Math.max(...px.slice(Math.max(0, i - 20), Math.max(1, i))));
  let entry = 50; for (let i = 46; i < N; i++) if (px[i] > hi[i]) { entry = i; break; }
  const stop = px[entry] - 6; let cross = N - 20; for (let i = entry + 5; i < N; i++) if (px[i] < stop) { cross = i; break; }
  return { N, px, hi, entry, stop, cross, mn: Math.min(...px), mx: Math.max(...px) }; })();
export const StopIgnored: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1460, y0 = 220, y1 = 760; const S = SI; const X = (i: number) => x0 + (i / (S.N - 1)) * (x1 - x0); const Y = (v: number) => y1 - ((v - S.mn + 3) / (S.mx - S.mn + 6)) * (y1 - y0);
  const n = t < b[0] ? lerp(10, S.cross, rp(t, 0, Math.max(0.5, b[0] - 0.05), (x) => x)) : lerp(S.cross, S.N - 1, rp(t, b[0], Math.max(0.6, b[1] + 0.5 - b[0]), (x) => x));
  const shown = Math.max(2, Math.round(n)); const pre = S.px.slice(0, Math.min(shown, S.cross + 1)).map((v, i) => [X(i), Y(v)] as P); const post = shown > S.cross ? S.px.slice(S.cross, shown).map((v, k) => [X(S.cross + k), Y(v)] as P) : [];
  const step = (() => { let d = ""; for (let i = 21; i < Math.min(shown, S.entry + 1); i++) d += `${i === 21 ? "M" : "L"}${X(i).toFixed(1)},${Y(S.hi[i]).toFixed(1)} L${X(i + 1).toFixed(1)},${Y(S.hi[i]).toFixed(1)} `; return d; })();
  const bought = shown > S.entry; const ys = Y(S.stop); const diss = rp(t, b[1] - 0.1, 1.0, EIO); const crossed = shown > S.cross;
  const segs = 22; const sx0 = X(S.entry), sx1 = X(S.N - 1); const R = rng(5);
  return <Svg>
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x0} x2={x1} y1={y0 + (k / 4) * (y1 - y0)} y2={y0 + (k / 4) * (y1 - y0)} stroke={W(0.07)} strokeDasharray="2 10" />)}
    {step && dr(step, 1, GOLD, 1.8, { strokeOpacity: 0.85 })}
    <Glow d={path(pre)} c={W(0.9)} sw={2.4} />
    {post.length > 1 && <Glow d={path(post)} c={NEG} sw={2.6} />}
    {bought && <g><circle cx={X(S.entry)} cy={Y(S.px[S.entry])} r={13} fill="none" stroke={POS} strokeWidth={3} /><circle cx={X(S.entry)} cy={Y(S.px[S.entry])} r={4.5} fill={POS} />
      <Pill x={X(S.entry) - 10} y={Y(S.px[S.entry]) - 60} s="BUY" bg={POS} size={26} /></g>}
    {bought && Array.from({ length: segs }, (_, k) => { const u0 = k / segs, u1 = (k + 0.55) / segs; const dy = diss * (40 + R() * 160), rot = diss * (R() - 0.5) * 50;
      const xa = lerp(sx0, sx1, u0), xb = lerp(sx0, sx1, u1); return <line key={k} x1={xa} x2={xb} y1={ys + dy} y2={ys + dy} stroke={NEG} strokeWidth={2.4} opacity={(1 - diss) * rp(t, 0.3 + k * 0.02, 0.3)} transform={`rotate(${rot} ${(xa + xb) / 2} ${ys + dy})`} />; })}
    {bought && <Lb x={sx0 + 20} y={ys + 44} s="stop" c={NEG} size={28} a="start" o={1 - diss} />}
    {crossed && <Pulse x={X(S.cross)} y={ys} t={t} at={b[0]} c={NEG} r={14} />}
    {crossed && <circle cx={X(S.cross)} cy={ys} r={12} fill="none" stroke={NEG} strokeWidth={2.6} />}
    <Monogram x={1660} y={300} r={80} t={t} at={0.1} ini="RD" />
    <text x={1660} y={560} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={130} fontWeight={300} opacity={rp(t, b[1] + 0.2)}>?</text>
  </Svg>;
};

// ═════════ human · the most human sentence: the system (a perfectly straight mint line) and a human heartbeat crossing it.  b = [sentence]
export const Human: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 160, x1 = 1760, yc = 470; const beat = (u: number) => { const p = u % 1; const g = (c: number, w: number, a: number) => a * Math.exp(-(((p - c) / w) ** 2)); return g(0.18, 0.04, 18) - g(0.36, 0.012, 40) + g(0.4, 0.014, 210) - g(0.44, 0.014, 70) + g(0.66, 0.06, 36); };
  const n = 320; const pts = Array.from({ length: n }, (_, k) => { const x = x0 + (k / (n - 1)) * (x1 - x0); return [x, yc - beat((x - x0) / 320) * (1 + 0.25 * rp(t, b[0], 0.4))] as P; });
  const e = rp(t, 0, 1.4, (x) => x); const head = pts[Math.min(n - 1, Math.round((n - 1) * e))]; const scan = (t * 420) % (x1 - x0);
  return <Svg>
    <line x1={x0} x2={x1} y1={yc + 120} y2={yc + 120} stroke={POS} strokeWidth={2.4} opacity={rp(t, 0.1)} />
    <Lb x={x0} y={yc + 170} s="system" c={POS} size={28} a="start" o={rp(t, 0.3)} />
    <Glow d={path(pts.slice(0, Math.max(2, Math.round(n * e))))} c={C.peach} sw={2.6} />
    <circle cx={head[0]} cy={head[1]} r={7} fill={C.peach} opacity={1 - rp(t, 1.4, 0.3)} />
    {e >= 1 && <circle cx={x0 + scan} cy={pts[Math.round((scan / (x1 - x0)) * (n - 1))][1]} r={8} fill="#fff" />}
    <Pill x={960} y={250} s="human" bg={C.peach} size={34} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ back · k684 · where — the hero chart redraws, the cold-open counter returns ($100,000 → $684,862, lands on "eighty-four"), then the big "?".
//   b = [question, hundred, became, where]
export const Back684: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const k = rp(t, b[1] - 0.3, 0.5); const q = rp(t, b[3], 0.5);
  const v = t < b[2] ? SRC.acct.from : count(t, b[2], 1.15, SRC.acct.to, SRC.acct.from); const fill = (v - SRC.acct.from) / (SRC.acct.to - SRC.acct.from);
  return <><Svg>
    <Breakout x={200} y={230} w={1520} h={520} t={t} e={rp(t, 0, 1.1, (x) => x)} band={0.2} buy={0.9} labels={false} o={1 - 0.75 * k} />
    <text x={1640} y={300} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={160} fontWeight={300} opacity={rp(t, b[0]) * (1 - k)}>?</text>
    {k > 0 && <g opacity={k * (1 - q)}>
      <TickRing x={cx} y={cy} r={300} t={t} n={120} major={10} c={W(0.45)} e={k} />
      <circle cx={cx} cy={cy} r={262} fill="rgba(4,9,13,0.55)" stroke={W(0.18)} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={262} fill="none" stroke={POS} strokeWidth={4} pathLength={1} strokeDasharray={`${c01(fill)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      <Big x={cx} y={cy + 45} s={`$${fm(Math.round(v))}`} size={130} c={fill >= 1 ? POS : "#fff"} />
      <Lb x={cx} y={cy - 110} s={`from $${fm(SRC.acct.from)}`} size={30} c={W(0.7)} o={rp(t, b[2])} />
    </g>}
    {q > 0 && <g opacity={q}><Lb x={cx} y={130} s={`$${fm(SRC.acct.to)}`} size={56} c={POS} /></g>}
  </Svg>{q > 0 && <QMark t={t} at={b[3]} />}</>;
};
