// LEGENDS v1 · 02_context — real dated artifacts as thin-line cards: SEC 13F rule ($100M, 13F, every quarter, 45 days, public & free);
// 2008 paper (Martin & Puthenpurackal, Berkshire copy +10.75%/yr, 1976–2006); SPIVA 2025 (79% trailed); Buffett → Greg Abel (Jan 1, 2026);
// Burry deregistered (Nov 2025) + "?"; school ✕ vs Wall Street mailing receipts every quarter.
import React from "react";
import { PersonBadge } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { MonthRing } from "../../bots/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, GOLD, C, pct, growth, Legends25, legendPos, Receipt } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { pop, IDX, LogoOr, Card, MiniReceipt } from "./01";

// Berkshire Q2 2026 13F (numbers.md, frame 03:00) — value in $B.
export const BRK_Q2 = [["Apple", 66.0], ["American Express", 51.3], ["Coca-Cola", 32.5], ["Alphabet", 28.2], ["Bank of America", 27.5], ["Chevron", 14.0], ["Occidental", 12.9]] as const;

// ── sec · the field dims; the SEC seal and a 13F receipt draw in; links from every node into the receipt on "possible".
export const SecOpen: React.FC<{ t: number; T: number; bPos: number }> = ({ t, T, bPos }) => <>
  <Svg>
    <Legends25 t={T} x={960} y={470} R={360} o={0.45} lines={{ to: [960, 560], e: rp(t, bPos - 0.2, 0.8, EZ) * 0.7, c: W(0.35) }} />
    <Receipt t={T} x={960} y={570} s={0.75} e={rp(t, 0.2, 1.0, EIO)} />
    <Rings x={960} y={300} t={t} at={0.15} c="#fff" R={300} n={3} />
  </Svg>
  <LogoOr slug="sec" name="SEC" t={t} at={0.1} x={960} y={250} h={130} />
</>;

// ── rule A · "$100M" counts on "hundred" → lands on "dollars" inside a filling gauge; "US stocks" pill; every node links to the gauge.
export const Threshold: React.FC<{ t: number; T: number; bFund: number; bHun: number; bDol: number; bUS: number }> = ({ t, T, bFund, bHun, bDol, bUS }) => {
  const v = count(t, bHun, bDol - bHun, 100); const landed = t >= bDol; const gx = 1380, gy = 460;
  return <Svg>
    <Legends25 t={T} x={480} y={480} R={250} o={0.7} lines={{ to: [gx - 250, gy], e: rp(t, bUS, 0.8, EZ), c: W(0.35) }} />
    <circle cx={gx - 250} cy={gy} r={6} fill="#fff" opacity={rp(t, bUS, 0.4)} />
    <TickRing x={gx} y={gy} r={240} t={T} n={100} major={10} c={W(0.3)} spin={0} />
    <g style={pop(t, bFund)}><TickRing x={gx} y={gy} r={240} t={T} n={100} major={10} c={landed ? GOLD : "#fff"} e={v / 100} spin={0} /></g>
    <g opacity={rp(t, bHun - 0.1, 0.25)} transform={`translate(${gx},${gy + 50}) scale(${landed ? 0.9 + 0.1 * slam(t, bDol) : 1})`}><Big x={0} y={0} s={`$${Math.round(v)}M`} size={150} c={landed ? GOLD : "#fff"} /></g>
    {landed && <Rings x={gx} y={gy} t={t} at={bDol} c={GOLD} R={320} n={3} />}
    <g opacity={rp(t, bFund, 0.3) * 0.7}><Lb x={gx} y={gy - 110} s="more than" size={30} c={W(0.8)} /></g>
    <g style={pop(t, bUS)}><Pill x={gx} y={gy + 140} s="in US stocks" size={32} /></g>
  </Svg>;
};

// ── rule B · every node links into a 13F receipt that draws on "file"; "13F" slams on "F"; "form" pill.
export const FileForm: React.FC<{ t: number; T: number; bFile: number; bForm: number; b13: number; bF: number }> = ({ t, T, bFile, bForm, b13, bF }) => <Svg>
  <Legends25 t={T} x={480} y={480} R={250} o={0.6} lines={{ to: [960, 480], e: rp(t, bFile - 0.2, 0.8, EZ), c: W(0.35) }} />
  <Receipt t={T} x={1100} y={480} s={1} e={rp(t, bFile - 0.1, 0.9, EIO)} />
  <g style={pop(t, bForm)}><Pill x={1100} y={240} s="the form" size={32} /></g>
  <g opacity={rp(t, b13, 0.25)} transform={`translate(1580,540) scale(${t >= bF ? 0.88 + 0.12 * slam(t, bF) : 1})`}><Big x={0} y={0} s={t >= bF ? "13F" : "13"} size={170} c={t >= bF ? C.peach : "#fff"} /></g>
  {t >= bF && <Rings x={1580} y={480} t={t} at={bF} c={C.peach} R={260} n={3} />}
</Svg>;

// ── rule C · the SEC seal lands beside the receipt; a 4-arc quarter ring lights around it on "every quarter".
export const SecQuarter: React.FC<{ t: number; T: number; bEvery: number; bQ: number }> = ({ t, T, bEvery, bQ }) => <>
  <Svg>
    <Legends25 t={T} x={480} y={480} R={250} o={0.35} />
    <Receipt t={T} x={1100} y={480} s={1} />
    <MonthRing x={1100} y={480} r={260} n={4} k={4 * rp(t, bEvery - 0.1, bQ - bEvery + 0.5, EIO)} c={C.peach} />
    {["Q1", "Q2", "Q3", "Q4"].map((q, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 4) * Math.PI * 2; return <g key={q} opacity={rp(t, bEvery + i * 0.12, 0.3)}><Lb x={1100 + Math.cos(a) * 310} y={480 + Math.sin(a) * 310 + 10} s={q} size={30} c={C.peach} /></g>; })}
    <g opacity={0.45}><Big x={1600} y={560} s="13F" size={110} c={C.peach} /></g>
    <g style={pop(t, bEvery)}><Pill x={1600} y={700} s="every quarter" size={34} /></g>
    <Rings x={1600} y={300} t={t} at={0} c="#fff" R={200} n={2} />
  </Svg>
  <LogoOr slug="sec" name="SEC" t={t} at={0} x={1600} y={300} h={130} />
</>;

// ── lists/days · receipt rows light; Berkshire's Q2 2026 holdings fly out (names on "stock", $ values on "share");
// days: a 45-tick clock ring sweeps to "45" (lands on "days").
export const ListsDays: React.FC<{ t: number; T: number; bStock: number; bShare: number; bDays0: number; bFortyFive: number; bDays: number }> = ({ t, T, bStock, bShare, bDays0, bFortyFive, bDays }) => {
  const rx = 980, ry = 470; const clk = rp(t, bDays0, bDays - bDays0 + 0.15, EIO); const listO = t > bDays0 ? lerp(1, 0.5, rp(t, bDays0, 0.5)) : 1;
  return <>
    <Svg>
      <Receipt t={T} x={rx} y={ry} s={1.05} />
      {BRK_Q2.map(([n, v], i) => { const yy = 200 + i * 78; const e = rp(t, bStock - 0.3 + i * 0.08, 0.45, EZ); const ve = rp(t, bShare - 0.15 + i * 0.07, 0.35);
        const rowY = ry - 178 * 1.05 + 92 * 1.05 + i * 24 * 1.05;
        return <g key={n} opacity={listO}>
          {dr(`M${rx - 130},${rowY} C${rx - 250},${rowY} ${700},${yy - 12} ${620},${yy - 12}`, e, W(0.3), 1.2)}
          <g opacity={e}><Lb x={140} y={yy} s={n} size={30} c={W(0.85)} a="start" /></g>
          <g opacity={ve}><Lb x={600} y={yy + 4} s={`$${v.toFixed(1)}B`} size={44} c={i === 0 ? GOLD : "#fff"} a="end" w={400} /></g>
        </g>; })}
      <g opacity={rp(t, 0, 0.4) * listO}><Lb x={140} y={130} s="Berkshire · Q2 2026" size={30} c={C.peach} a="start" /></g>
      <g style={pop(t, bDays0 - 0.1)}>
        <TickRing x={1540} y={470} r={200} t={T} n={45} major={15} c={W(0.45)} spin={0} />
        <path d={`M1540,270 A200,200 0 ${clk > 0.5 ? 1 : 0} 1 ${1540 + Math.sin(clk * Math.PI * 2 * 0.999) * 200},${470 - Math.cos(clk * Math.PI * 2 * 0.999) * 200}`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
        <g transform={`translate(1540,530) scale(${t >= bDays ? 0.9 + 0.1 * slam(t, bDays) : 1})`}><Big x={0} y={0} s={`${Math.round(count(t, bFortyFive - 0.3, bDays - bFortyFive + 0.3, SRC.fileDays))}`} size={170} c={t >= bDays ? C.peach : "#fff"} /></g>
        <g style={pop(t, bDays)}><Lb x={1540} y={600} s="days to file" size={34} c={W(0.85)} /></g>
      </g>
      {t >= bDays && <Rings x={1540} y={470} t={t} at={bDays} c={C.peach} R={300} n={3} />}
      <g opacity={rp(t, bStock, 0.3) * (1 - rp(t, bDays0, 0.3))}><Pill x={1540} y={300} s="every stock" size={32} /></g>
      <g opacity={rp(t, bShare, 0.3) * (1 - rp(t, bDays0, 0.3))}><Pill x={1540} y={400} s="every share" size={32} /></g>
    </Svg>
  </>;
};

// ── free · copies of the receipt fly from the centre to all 25 nodes on "public"; "$0" mint on "free".
export const PublicFree: React.FC<{ t: number; T: number; bPub: number; bFree: number }> = ({ t, T, bPub, bFree }) => <Svg>
  <Legends25 t={T} x={760} y={470} R={330} o={0.8} />
  <Receipt t={T} x={760} y={470} s={0.5} />
  {SRC.names.map((_, i) => { const p = legendPos(i, 760, 470, 330, T); const e = rp(t, bPub - 0.1 + i * 0.015, 0.7, EZ); return e > 0 && e < 1 && <MiniReceipt key={i} x={lerp(760, p.x, e)} y={lerp(470, p.y, e)} s={1.1} o={1 - e * 0.4} />; })}
  <g style={pop(t, bPub)}><Pill x={1560} y={300} s="public" size={36} /></g>
  <g opacity={rp(t, bFree, 0.25)} transform={`translate(1560,560) scale(${t >= bFree ? 0.88 + 0.12 * slam(t, bFree) : 1})`}><Big x={0} y={0} s="$0" size={190} c={POS} /></g>
  <g style={pop(t, bFree)}><Lb x={1560} y={630} s="free" size={40} c={POS} /></g>
  {t >= bFree && <Rings x={1560} y={490} t={t} at={bFree} c={POS} R={260} n={3} />}
</Svg>;

// ── paper A · PAPER SLIDE: the 2008 paper card slides in ("2008" lands on "eight"); two author rings on "professors"; a portfolio ring on "portfolio".
export const PaperCard: React.FC<{ t: number; bEight: number; bProf: number; bPort: number }> = ({ t, bEight, bProf, bPort }) => {
  const sl = rp(t, 0, 0.7, EZ);
  return <Svg>
    <g transform={`translate(${(1 - sl) * -500},0)`}><Card x={120} y={220} w={840} h={440} e={rp(t, 0, 0.9, EIO)}>
      <Lb x={50} y={70} s="working paper" size={28} c={W(0.6)} a="start" />
      <Lb x={50} y={140} s="Imitation is the Sincerest" size={40} c="#fff" a="start" w={500} />
      <Lb x={50} y={192} s="Form of Flattery" size={40} c="#fff" a="start" w={500} />
      <Lb x={50} y={260} s="Martin & Puthenpurackal" size={30} c={W(0.75)} a="start" />
      <g style={pop(t, bEight - 0.2)}><Big x={50} y={395} s="2008" size={120} c={C.peach} a="start" /></g>
    </Card></g>
    {t >= bEight && <Rings x={260} y={575} t={t} at={bEight} c={C.peach} R={220} n={2} />}
    {[["GM", 1260], ["JP", 1500]].map(([s, x], i) => { const e = rp(t, bProf - 0.3 + i * 0.15, 0.5, EZ); return <g key={s} opacity={e}>
      <circle cx={x as number} cy={330} r={66} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.2} /><TickRing x={x as number} y={330} r={80} t={t} n={24} major={6} c={W(0.35)} spin={i ? -6 : 6} />
      <Lb x={x as number} y={346} s={s as string} size={44} c={C.peach} w={300} />
      {dr(`M960,${300 + i * 40} L${(x as number) - 70},330`, e, W(0.3), 1.2, { strokeDasharray: "3 6" })}</g>; })}
    <g style={pop(t, bProf)}><Lb x={1380} y={460} s="2 finance professors" size={30} c={W(0.75)} /></g>
    <g style={pop(t, bPort - 0.2)}>
      <TickRing x={1380} y={700} r={130} t={t} n={60} major={5} c={W(0.5)} e={rp(t, bPort - 0.2, 0.8)} spin={5} />
      <circle cx={1380} cy={700} r={90} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="6 8" />
      <Lb x={1380} y={712} s="copy" size={34} c={POS} />
      {[1260, 1500].map((x, i) => dr(`M${x},${400} Q${x},620 ${1380 + (i ? 60 : -60)},590`, rp(t, bPort, 0.6), W(0.3), 1.2, { key: x }))}
    </g>
  </Svg>;
};

// ── paper B · the card shrinks; Berkshire's filings feed the copy portfolio; a 1976 → 2006 year axis draws on "from … six".
export const PaperCopy: React.FC<{ t: number; T: number; bBrk: number; bFrom: number; b76: number; b06: number }> = ({ t, T, bBrk, bFrom, b76, b06 }) => {
  const ax = rp(t, bFrom, b06 - bFrom + 0.2, EIO); const yrs = 31; const x0 = 300, x1 = 1620;
  return <>
    <Svg>
      <g opacity={0.45}><Card x={120} y={90} w={520} h={150}><Lb x={30} y={62} s="Imitation is the Sincerest…" size={28} c="#fff" a="start" /><Lb x={30} y={115} s="2008" size={44} c={C.peach} a="start" /></Card></g>
      {[0, 1, 2].map((k) => <Receipt key={k} t={T} x={560 + k * 30} y={500 - k * 14} s={0.42} e={rp(t, 0.1 + k * 0.1, 0.5)} o={0.5 + k * 0.25} />)}
      {[0, 1, 2, 3].map((k) => dr(`M${680},${480 + k * 12} C850,${430 + k * 20} 960,${470} 1090,${500}`, rp(t, bBrk - 0.3 + k * 0.1, 0.6), POS, 1.4, { key: k, strokeOpacity: 0.7 }))}
      <TickRing x={1250} y={500} r={150} t={T} n={60} major={5} c={W(0.5)} spin={5} />
      <circle cx={1250} cy={500} r={104} fill="none" stroke={POS} strokeWidth={2.6} strokeDasharray="6 8" />
      <Lb x={1250} y={512} s="copy" size={38} c={POS} />
      <Rings x={1250} y={500} t={t} at={bBrk} c={POS} R={220} n={2} />
      <line x1={x0} x2={lerp(x0, x1, ax)} y1={840} y2={840} stroke={W(0.6)} strokeWidth={1.5} />
      {Array.from({ length: yrs }, (_, i) => { const x = lerp(x0, x1, i / (yrs - 1)); return i / (yrs - 1) <= ax + 1e-6 && <line key={i} x1={x} x2={x} y1={840} y2={i % 5 === 4 || i === 0 ? 812 : 826} stroke={W(0.6)} strokeWidth={1.3} />; })}
      <g style={pop(t, b76)}><Big x={x0} y={920} s="1976" size={64} c="#fff" /></g>
      <g style={pop(t, b06)}><Big x={x1} y={920} s="2006" size={64} c="#fff" /></g>
      {t >= b06 && <Rings x={x1} y={840} t={t} at={b06} c="#fff" R={160} n={2} />}
    </Svg>
    <LogoOr slug="berkshire-hathaway" name="Berkshire Hathaway" t={t} at={bBrk - 0.4} x={600} y={310} h={46} />
  </>;
};

// ── p1075 · CASH: Berkshire-copy line (mint) pulls away from the S&P line; "+10.75%" counts on "ten" → lands on "five"; "/ yr" on "year".
export const Beat1075: React.FC<{ t: number; T: number; bTen: number; bFive: number; bYear: number }> = ({ t, T, bTen, bFive, bYear }) => {
  const cp = growth(260, 1200, 820, 470, 80), sp = growth(260, 1200, 820, 290, 80); const e = rp(t, 0, 1.4, EIO); // pure geometric shapes (no noise = no fake history)
  const v = count(t, bTen, bFive - bTen + 0.2, 10.75); const landed = t >= bFive + 0.2;
  return <Svg>
    <Rings x={1450} y={200} t={t} at={0} c={POS} R={300} n={3} />
    <line x1={230} x2={1240} y1={820} y2={820} stroke={W(0.3)} strokeWidth={1.2} />
    <Glow d={path(sp)} c={W(0.85)} sw={2.2} e={e} /><Glow d={path(cp)} c={POS} sw={2.6} e={e} />
    <g style={pop(t, 1.2)}><Lb x={1222} y={cp[80][1] + 10} s="Berkshire copy" size={30} c={POS} a="start" /><Lb x={1222} y={sp[80][1] + 10} s="S&P 500" size={30} c={W(0.8)} a="start" /></g>
    <g style={pop(t, bTen)}>{dr(`M1205,${sp[80][1] - 8} L1205,${cp[80][1] + 8}`, rp(t, bTen, 0.6), POS, 3)}</g>
    <g opacity={rp(t, bTen - 0.1, 0.25)} transform={`translate(1440,250) scale(${landed ? 0.9 + 0.1 * slam(t, bFive + 0.2) : 1})`}><Big x={0} y={0} s={`+${v.toFixed(2)}%`} size={140} c={landed ? POS : "#fff"} /></g>
    <g style={pop(t, bYear)}><Lb x={1440} y={318} s="a year" size={44} c={POS} /></g>
    <g opacity={0.6}><Lb x={260} y={870} s="1976" size={30} c={W(0.7)} /><Lb x={1200} y={870} s="2006" size={30} c={W(0.7)} /></g>
  </Svg>;
};

// ── spiva · BIG REVEAL: SPIVA card; 100-dot waffle fills coral to 79 as "79%" counts; dots sink under the index line on "trailed"; "2025" ring.
export const Spiva79: React.FC<{ t: number; T: number; b79: number; bPct: number; bActive: number; bTrail: number; b2025: number }> = ({ t, T, b79, bPct, bActive, bTrail, b2025 }) => {
  const v = count(t, b79, bPct - b79 + 0.25, 79); const landed = t >= bPct + 0.25; const sink = rp(t, bTrail, 0.6, EZ);
  return <Svg>
    <Rings x={960} y={470} t={t} at={0} c={NEG} R={420} n={3} />
    <Card x={110} y={170} w={500} h={300} e={rp(t, 0, 0.8, EIO)}>
      <Lb x={40} y={90} s="SPIVA" size={72} c="#fff" a="start" w={300} />
      <Lb x={40} y={150} s="S&P Dow Jones Indices" size={30} c={W(0.75)} a="start" />
      <Lb x={40} y={200} s="US scorecard" size={30} c={W(0.6)} a="start" />
      <Lb x={40} y={260} s="active large-cap" size={30} c={W(0.6)} a="start" />
    </Card>
    <g style={pop(t, bTrail - 0.2)}><line x1={760} x2={1170} y1={262} y2={262} stroke="#fff" strokeWidth={2} /><Lb x={1180} y={272} s="index" size={30} c="#fff" a="start" /></g>
    {Array.from({ length: 100 }, (_, i) => { const cx = 780 + (i % 10) * 40, cy = 300 + Math.floor(i / 10) * 40; const lit = c01(v - i); const yy = cy + (lit > 0 ? sink * 14 : 0);
      return <g key={i}><circle cx={cx} cy={yy} r={13} fill="none" stroke={lit > 0 ? NEG : W(0.35)} strokeWidth={1.6} />{lit > 0 && <circle cx={cx} cy={yy} r={8 * lit} fill={NEG} opacity={0.85} />}</g>; })}
    <g opacity={rp(t, b79 - 0.1, 0.25)} transform={`translate(1560,520) scale(${landed ? 0.9 + 0.1 * slam(t, bPct + 0.25) : 1})`}><Big x={0} y={0} s={`${Math.round(v)}%`} size={180} c={landed ? NEG : "#fff"} /></g>
    <g style={pop(t, bActive)}><Lb x={1560} y={600} s="of active funds" size={34} c={W(0.85)} /></g>
    <g style={pop(t, bTrail)}><Pill x={1560} y={690} s="trailed the index" size={32} /></g>
    <g style={pop(t, b2025 - 0.2)}><MonthRing x={360} y={700} r={150} k={12 * rp(t, b2025 - 0.2, 0.8, EIO)} c={NEG} /><Big x={360} y={735} s="2025" size={96} c="#fff" /><Lb x={360} y={900} s="one year" size={30} c={W(0.7)} /></g>
  </Svg>;
};

// ── buff · CAMERA: NPR-style news card; Buffett badge; "Jan 1, 2026"; an arc hands Berkshire to the "Greg Abel" ring.
export const BuffAbel: React.FC<{ t: number; bJan: number; b26: number; bHand: number; bBrk: number; bGreg: number }> = ({ t, bJan, b26, bHand, bBrk, bGreg }) => {
  const arc = rp(t, bHand - 0.1, 0.8, EIO);
  return <>
    <Svg>
      <Rings x={420} y={500} t={t} at={0} c="#fff" R={320} n={3} />
      <Card x={540} y={60} w={840} h={170} e={rp(t, 0, 0.7, EIO)}>
        <Lb x={40} y={60} s="NPR" size={30} c={W(0.65)} a="start" w={600} />
        <Lb x={40} y={125} s="Buffett retires as Berkshire CEO" size={40} c="#fff" a="start" />
      </Card>
      <Glow d="M570,470 Q960,250 1350,470" c={C.peach} sw={2.4} e={arc} />
      {arc > 0.95 && <path d="M1350,470 l-30,-6 m30,6 l-10,-28" stroke={C.peach} strokeWidth={3} fill="none" strokeLinecap="round" />}
      <g style={pop(t, bGreg - 0.2)}>
        <circle cx={1500} cy={500} r={118} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={2.4} />
        <TickRing x={1500} y={500} r={134} t={t} n={36} major={6} c={W(0.35)} spin={5} />
        <Lb x={1500} y={524} s="GA" size={72} c={C.peach} w={300} />
        <Pill x={1500} y={680} s="Greg Abel" size={34} />
        <Lb x={1500} y={750} s="CEO" size={32} c={W(0.75)} />
      </g>
      {t >= bGreg && <Rings x={1500} y={500} t={t} at={bGreg} c={C.peach} R={220} n={2} />}
      <g opacity={rp(t, bJan - 0.1, 0.3) * lerp(0.5, 1, rp(t, b26, 0.2))} transform={`translate(960,890) scale(${t >= b26 ? 0.92 + 0.08 * slam(t, b26) : 1})`}><Big x={0} y={0} s="Jan 1, 2026" size={110} c="#fff" /></g>
    </Svg>
    <LogoOr slug="berkshire-hathaway" name="Berkshire Hathaway" t={t} at={bBrk - 0.2} x={960} y={430} h={44} />
    <PersonBadge slug="warren-buffett" name="Warren Buffett" t={t} at={0.05} x={420} y={480} r={140} />
  </>;
};

// ── burry · GLITCH: Reuters card; Burry badge linked to his node in the field; "Nov 2025"; node → dashed empty ring on "deregistered" + coral pill; "?" on "remember".
export const BurryGone: React.FC<{ t: number; T: number; bMich: number; b25: number; bDereg: number; bRem: number }> = ({ t, T, bMich, b25, bDereg, bRem }) => {
  const bi = IDX("Burry"); const sx = shake(t, 0, 18) + shake(t, bDereg, 12); const p = legendPos(bi, 1440, 520, 230, T); const gone = t >= bDereg;
  return <>
    <Svg>
      <g transform={`translate(${sx},0)`}><Card x={540} y={60} w={840} h={170} e={rp(t, 0, 0.6, EIO)}>
        <Lb x={40} y={60} s="Reuters" size={30} c={W(0.65)} a="start" w={600} />
        <Lb x={40} y={125} s="Burry deregisters Scion" size={40} c="#fff" a="start" />
      </Card></g>
      <Legends25 t={T} x={1440} y={520} R={230} o={0.75} hl={bi} dim={0.45} gone={gone ? [bi] : []} col={(i) => (i === bi ? (gone ? NEG : "#fff") : undefined)} />
      {dr(`M560,480 Q900,330 ${p.x - 50},${p.y}`, rp(t, bMich, 0.6), W(0.45), 1.4, { strokeDasharray: gone ? "3 10" : "3 6" })}
      {gone && <Rings x={p.x} y={p.y} t={t} at={bDereg} c={NEG} R={200} n={3} />}
      <g style={pop(t, bDereg)}><Pill x={960} y={590} s="deregistered" size={36} bg={NEG} /></g>
      {t > bRem - 0.2 && <QMark t={t} at={bRem - 0.2} x={p.x + 90} y={p.y - 60} size={110} fs={false} />}
      <g opacity={rp(t, 0.1, 0.3) * lerp(0.5, 1, rp(t, b25, 0.2))} transform={`translate(${960 + sx},890) scale(${t >= b25 ? 0.92 + 0.08 * slam(t, b25) : 1})`}><Big x={0} y={0} s="Nov 2025" size={110} c="#fff" /></g>
    </Svg>
    <PersonBadge slug="michael-burry" name="Michael Burry" t={t} at={0.1} x={420} y={480} r={140} />
  </>;
};

// ── school/wall · RECORD SCRATCH: homework + copy card struck with a coral ✕ (left); Wall Street: receipts drop on 4 quarter ticks, "$0" mint on "free".
export const SchoolWall: React.FC<{ t: number; T: number; bExp: number; bWall: number; bQuarter: number; bFree: number }> = ({ t, T, bExp, bWall, bQuarter, bFree }) => {
  const sx = shake(t, 0, 14); const dim = lerp(1, 0.4, rp(t, bWall, 0.5)); const x1 = rp(t, bExp, 0.35, EIO), x2 = rp(t, bExp + 0.2, 0.35, EIO);
  const hw = (x: number, y: number, c: string) => <g><rect x={x - 110} y={y - 140} width={220} height={280} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2} />
    {Array.from({ length: 7 }, (_, k) => <line key={k} x1={x - 80} x2={x - 80 + [150, 110, 140, 90, 130, 100, 120][k]} y1={y - 90 + k * 32} y2={y - 90 + k * 32} stroke={c} strokeOpacity={0.55} strokeWidth={2} strokeLinecap="round" />)}</g>;
  return <Svg>
    <g opacity={dim} transform={`translate(${sx},0)`}>
      {hw(330, 470, "#fff")}{hw(620, 470, W(0.7))}
      {dr("M450,470 L500,470", 1, W(0.5), 2, { strokeDasharray: "4 6" })}
      {dr("M230,330 L720,610", x1, NEG, 5)}{dr("M720,330 L230,610", x2, NEG, 5)}
      <Lb x={475} y={720} s="school" size={40} c="#fff" />
    </g>
    <line x1={960} x2={960} y1={200} y2={800} stroke={W(0.2)} strokeDasharray="2 8" />
    <g style={pop(t, bWall - 0.1)}>
      <Lb x={1440} y={720} s="Wall Street" size={40} c="#fff" />
      <line x1={1100} x2={1800} y1={600} y2={600} stroke={W(0.6)} strokeWidth={1.5} />
      {[0, 1, 2, 3].map((k) => { const x = 1170 + k * 180; const e = rp(t, lerp(bWall + 0.2, bQuarter, k / 3), 0.4, EZ);
        return <g key={k}><line x1={x} x2={x} y1={588} y2={612} stroke={W(0.7)} strokeWidth={1.6} /><Lb x={x} y={650} s={`Q${k + 1}`} size={28} c={W(0.6)} />
          {e > 0 && <Receipt t={T} x={x} y={lerp(260, 500, e)} s={0.26} o={e} />}</g>; })}
    </g>
    <g opacity={rp(t, bFree, 0.25)} transform={`translate(1440,310) scale(${t >= bFree ? 0.88 + 0.12 * slam(t, bFree) : 1})`}><Big x={0} y={0} s="$0" size={130} c={POS} /></g>
    {t >= bFree && <Rings x={1440} y={270} t={t} at={bFree} c={POS} R={200} n={2} />}
  </Svg>;
};
void Rays; void rng; void pct; void TickRing;
