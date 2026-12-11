// 11_trade (v6) — new native figures: eight markets → round-trip cost ladder, the lever with short labels, and the Rule #2 stamp.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, fmt, Tag, EIO, GOLD } from "../hooks";
import { SRC, MKTS10 } from "../data";
import { Svg, L, Big, P, W } from "./A05";
import { TickLadder } from "./A11";

const Abs: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;

// 1 · Eight markets (K₈ on a decagon, bonds struck out) shrinks into a corner glyph while the round-trip cost ladder builds.
//    b = [slip, out, comm] offsets from the figure start.
export const EightRound: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 760, cy = 500, R = 320; const pos = MKTS10.map((_, i) => P(-Math.PI / 2 + (i / 10) * Math.PI * 2, R, cx, cy)); const out = rp(t, 0.55, 0.5, EIO);
  const m = rp(t, b[0] - 0.1, 0.8, EIO); const s = lerp(1, 0.34, m); const tx = lerp(cx, 1665, m), ty = lerp(cy, 660, m);
  const chords: React.ReactNode[] = []; let k = 0; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const e = rp(t, 0.05 + k * 0.016, 0.35, EIO); k++; chords.push(<path key={`${i}-${j}`} d={`M${pos[i][0]},${pos[i][1]} Q${cx},${cy} ${lerp(pos[i][0], pos[j][0], e)},${lerp(pos[i][1], pos[j][1], e)}`} fill="none" stroke={C.peach} strokeOpacity={lerp(0.35, 0.6, m)} strokeWidth={lerp(1.6, 3.5, m)} />); }
  return <>
    <Abs o={rp(t, b[0], 0.5)}><TickLadder t={t - b[0]} b={[b[1] - b[0], b[2] - b[0]]} /></Abs>
    <Abs><Svg>
      <g transform={`translate(${tx} ${ty}) scale(${s}) translate(${-cx} ${-cy})`}>
        {chords}
        {MKTS10.map((mk, i) => { const bond = i >= 8; const [x, y] = pos[i]; const [lx, ly] = P(-Math.PI / 2 + (i / 10) * Math.PI * 2, R + 62, cx, cy);
          return <g key={mk} opacity={bond ? lerp(1, lerp(0.35, 0.15, m), out) : 1}><circle cx={x} cy={y} r={30} fill={bond ? "none" : C.peach} fillOpacity={0.9} stroke={bond ? NEG : C.peach} strokeWidth={3} />
            <L x={lx} y={ly + 10} s={mk} c={bond ? NEG : "#fff"} size={32} w={500} o={1 - m} />
            {bond && <path d={`M${x - 24},${y - 24} L${x + 24},${y + 24} M${x + 24},${y - 24} L${x - 24},${y + 24}`} stroke={NEG} strokeWidth={5} opacity={out} strokeLinecap="round" />}</g>; })}
      </g>
      <g opacity={1 - m}><Big x={1300} y={460} s="8" size={220} c={C.peach} /><L x={1430} y={460} s="/ 10" a="start" size={60} c={W(0.6)} />
        <L x={1306} y={540} s="markets · bonds out" a="start" size={30} o={out} /></g>
      <L x={1665} y={660 + 150} s="8 markets" c={C.peach} size={28} o={m} />
    </Svg></Abs>
  </>;
};

// 2 · Lever (native, short labels): a 6-cent edge against a $3.05 cost; then the edge needed to break even
export const LeverV6: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const fx = 900, fy = 700, Ln = 560; const drop = rp(t, 0.5, 0.8, EIO); const need = rp(t, b[0], 0.8, EIO); const ang = lerp(0, 16, drop) * (1 - need) * (Math.PI / 180);
  const R = (x: number, y: number) => [fx + x * Math.cos(ang) - y * Math.sin(ang), fy - 46 + x * Math.sin(ang) + y * Math.cos(ang)] as const; const a = R(-Ln, 0), bb = R(Ln, 0);
  const cs = 220, es = Math.sqrt(-SRC.perTradeEdge / SRC.perTradeCost) * cs; const cb = R(Ln - cs / 2 - 30, -8), eb = R(-Ln + 90, -8); const deg = (ang * 180) / Math.PI;
  const ratio = Math.round(SRC.perTradeCost / -SRC.perTradeEdge);
  return <Svg>
    <path d={`M${fx - 64},${fy + 64} L${fx},${fy - 40} L${fx + 64},${fy + 64} Z`} fill={W(0.85)} /><line x1={fx - 460} x2={fx + 460} y1={fy + 64} y2={fy + 64} stroke={W(0.3)} />
    <line x1={a[0]} y1={a[1]} x2={bb[0]} y2={bb[1]} stroke="#fff" strokeWidth={11} strokeLinecap="round" />
    <g transform={`translate(${cb[0]},${cb[1]}) rotate(${deg})`} opacity={rp(t, 0.3, 0.3)}><g transform={`translate(0 ${-(1 - drop) * 160})`}><rect x={-cs / 2} y={-cs} width={cs} height={cs} rx={24} fill={NEG} />
      <text x={0} y={-cs / 2 + 10} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={58} fontWeight={500}>$3.05</text><text x={0} y={-cs / 2 + 56} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={30}>cost</text></g></g>
    <g transform={`translate(${eb[0]},${eb[1]}) rotate(${deg})`} opacity={rp(t, 0.1, 0.3)}><rect x={-es / 2} y={-es} width={es} height={es} rx={4} fill="#fff" />
      <rect x={-cs / 2} y={-cs} width={cs * need} height={cs} rx={24} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={3} strokeDasharray="10 8" opacity={need} /><L x={0} y={-cs / 2 + 14} s="+$3.05" c={POS} size={50} o={need} /></g>
    <g opacity={(1 - need) * rp(t, 0.3)}><line x1={eb[0]} y1={eb[1] - es - 12} x2={eb[0] - 30} y2={eb[1] - 170} stroke={W(0.45)} /><L x={eb[0] - 30} y={eb[1] - 190} s="−$0.06 edge" c="#fff" size={36} /></g>
    <L x={fx} y={190} s="per trade" size={30} o={rp(t, 0.2)} />
    <Big x={fx} y={330} s={need > 0.5 ? "edge ≥ cost" : `cost ≈ ${ratio} × |edge|`} size={86} a="middle" c={need > 0.5 ? POS : "#fff"} o={rp(t, 1.0) * (need > 0.5 ? rp(t, b[0] + 0.3, 0.4) : 1 - rp(t, b[0] - 0.1, 0.3))} />
    <L x={eb[0]} y={fy + 130} s="break-even edge" c={POS} size={32} o={need} />
  </Svg>;
};

// 3 · Rule #2: a rubber stamp + a number line of edge per trade — zero is the hobby line, the cost is the business line
export const RuleTwo: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ax = 760, ax1 = 1760, Y = (v: number) => 690 - v * 132; const st = rp(t, 0.05, 0.45, EIO); const sc = lerp(1.6, 1, st); const hob = rp(t, b[0], 0.6, EIO), bus = rp(t, b[1], 0.7, EIO);
  const scx = 370, scy = 480, Rr = 190; const ripple = c01((t - 0.35) / 0.9);
  const ticks = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const [x1, y1] = P(a, Rr - 26, 0, 0), [x2, y2] = P(a, Rr - (i % 4 ? 36 : 44), 0, 0); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.peach} strokeWidth={2} />; });
  return <Svg>
    <defs><path id="r2arc" d={`M${-Rr + 62},0 A${Rr - 62} ${Rr - 62} 0 0 1 ${Rr - 62},0`} /><path id="r2arcB" d={`M${-Rr + 40},0 A${Rr - 40} ${Rr - 40} 0 0 0 ${Rr - 40},0`} /></defs>
    {ripple > 0 && ripple < 1 && <circle cx={scx} cy={scy} r={Rr + ripple * 160} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - ripple) * 0.6} />}
    <g transform={`translate(${scx} ${scy}) rotate(${lerp(-22, -8, st)}) scale(${sc})`} opacity={st}>
      <circle r={Rr} fill="rgba(242,211,190,0.08)" stroke={C.peach} strokeWidth={6} /><circle r={Rr - 18} fill="none" stroke={C.peach} strokeWidth={2} />{ticks}
      <text fill={C.peach} fontFamily={display} fontSize={38} fontWeight={500} letterSpacing="0.3em"><textPath href="#r2arc" startOffset="50%" textAnchor="middle">RULE</textPath></text>
      <text y={70} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={210} fontWeight={300} letterSpacing="-0.04em">2</text>
      <text fill={C.peach} fontFamily={display} fontSize={26} letterSpacing="0.25em" opacity={0.8}><textPath href="#r2arcB" startOffset="50%" textAnchor="middle">$ · PER TRADE · $</textPath></text>
    </g>
    {/* number line of edge per trade */}
    <g opacity={rp(t, 0.3, 0.5)}>
      <line x1={ax} x2={ax} y1={Y(-1)} y2={Y(3.9)} stroke={W(0.45)} strokeWidth={2} /><L x={ax} y={Y(3.9) - 22} s="edge / trade" size={26} />
      {[0, 1, 2].map((v) => <L key={v} x={ax - 18} y={Y(v) + 9} s={`$${v}`} a="end" size={24} />)}
      <circle cx={ax} cy={Y(SRC.perTradeEdge)} r={13} fill={NEG} /><L x={ax - 24} y={Y(SRC.perTradeEdge) + 48} s="−$0.06" c={NEG} size={30} a="end" />
    </g>
    {/* hobby: above zero */}
    <g opacity={hob}><rect x={ax} y={Y(SRC.perTradeCost)} width={(ax1 - ax) * hob} height={Y(0) - Y(SRC.perTradeCost)} fill={GOLD} opacity={0.08} />
      <line x1={ax} x2={lerp(ax, ax1, hob)} y1={Y(0)} y2={Y(0)} stroke={GOLD} strokeWidth={4} />
      <Tag x={1260} y={Y(0) - 52} s="Beating zero is a hobby." bg={GOLD} size={34} /></g>
    {/* business: above costs */}
    <g opacity={bus}><rect x={ax} y={Y(3.9)} width={(ax1 - ax) * bus} height={Y(SRC.perTradeCost) - Y(3.9)} fill={POS} opacity={0.1} />
      <line x1={ax} x2={lerp(ax, ax1, bus)} y1={Y(SRC.perTradeCost)} y2={Y(SRC.perTradeCost)} stroke={POS} strokeWidth={4} /><L x={ax - 18} y={Y(SRC.perTradeCost) - 18} s={`$${SRC.perTradeCost.toFixed(2)}`} a="end" size={26} c={POS} />
      <path d={`M${ax + 70},${Y(0) - 8} L${ax + 70},${lerp(Y(0), Y(SRC.perTradeCost) + 10, bus)}`} stroke={POS} strokeWidth={3} strokeDasharray="6 6" />
      <path d={`M${ax + 56},${lerp(Y(0), Y(SRC.perTradeCost) + 10, bus) + 16} L${ax + 70},${lerp(Y(0), Y(SRC.perTradeCost) + 10, bus)} L${ax + 84},${lerp(Y(0), Y(SRC.perTradeCost) + 10, bus) + 16}`} fill="none" stroke={POS} strokeWidth={3} />
      <Tag x={1260} y={Y(SRC.perTradeCost) - 52} s="Beating your costs is a business." bg={POS} size={34} /></g>
    {void fmt}
  </Svg>;
};
