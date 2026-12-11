// Acts 10–14: bankroll and variance, payouts can be refused, why a coin, his own result + verdict, the one CTA.
import React from "react";
import { staticFile } from "remotion";
import { ActDef, Sc, In, Pill, Note, Txt, Card, Burst, Flow, Coin, Squares, Cross, Check, Stamp, Doc,
  rp, lerp, c01, rng, spr, pk, Big, Glow, TickRing, W, path, EIO, POS, NEG, GOLD, TEAL, LILAC, C } from "./kit";
import { SRC } from "./data";

/** Chip stacks (concept drawing). */
const Chips: React.FC<{ T: number; at: number; cols: number[]; c?: string }> = ({ T, at, cols, c = POS }) =>
  <g>{cols.map((n, i) => Array.from({ length: n }, (_, k) => { const e = spr(T, at + i * 0.08 + k * 0.05); return <ellipse key={`${i}-${k}`} cx={(i - (cols.length - 1) / 2) * 84} cy={-k * 20 - (1 - e) * 60} rx={36} ry={14} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2.5} opacity={c01(e * 2)} />; }))}</g>;

const Person: React.FC<{ c?: string }> = ({ c = "#fff" }) => <g><circle cy={-62} r={34} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={4} /><path d="M-62,70 C-62,-30 62,-30 62,70 Z" fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={4} /></g>;

export const A10: ActDef = { id: "10_bankroll", chapter: "Bankroll", el: (T, q) => {
  const [not, could, orr, mine, vari, bank, five, thou, fifty, big, oh, casino, player, close, edge, time, wait] =
    ["not", "could", "or", "mine", "var", "bank", "five", "thou", "fifty", "big", "oh", "casino", "player", "close", "edge", "time", "wait"].map(q);
  const wave = path(Array.from({ length: 120 }, (_, i) => [360 + i * 10, 560 + 150 * Math.sin(i * 0.13 + T * 2) * Math.sin(i * 0.031 + 1)] as [number, number]));
  return <>
    <Sc T={T} a={0} b={could}>
      <In T={T} at={0.1} x={960} y={200}><Pill s={`${SRC.costs.p} ≈ one payout every 7 accounts`} size={46} /></In>
      <In T={T} at={0.8} x={960} y={500}><Squares T={T} at={0.8} n={7} size={170} gap={36} state={(i) => (T < not ? (i === 3 && T > 2 ? "win" : "idle") : i < 6 ? "fail" : "q")} /></In>
      <In T={T} at={not + 0.8} x={1578} y={720} from="down"><Pill s="not guaranteed" size={40} bg={GOLD} /></In>
      <Burst T={T} at={not + 0.8} x={1578} y={500} c={GOLD} />
    </Sc>
    <Sc T={T} a={could} b={vari}>
      <In T={T} at={could} x={960} y={160}><Txt s="buy 7 …" size={50} /></In>
      <In T={T} at={could + 0.2} x={960} y={280}><Squares T={T} at={could + 0.2} n={7} size={100} state={(i) => (T > could + 0.8 + i * 0.14 ? "win" : "idle")} stagger={0.03} /></In>
      <In T={T} at={could + 1.6} x={1580} y={280} from="right"><Pill s="paid 7 times" size={40} bg={POS} /></In>
      <In T={T} at={orr} x={960} y={440}><Txt s="… or buy 20" size={50} /></In>
      <In T={T} at={orr + 0.2} x={960} y={590}><Squares T={T} at={orr + 0.2} n={20} per={10} size={86} gap={14} stagger={0.03} state={(i) => (T > orr + 0.9 + i * 0.06 ? "fail" : "idle")} /></In>
      <In T={T} at={orr + 1.6} x={1650} y={590} from="right"><Pill s="paid 0" size={40} bg={NEG} /></In>
      <In T={T} at={mine} x={760} y={820}><Pill s={`20 fails in a row: ${SRC.calc.twentyFail}`} size={44} /></In>
      <In T={T} at={mine + 0.5} x={1460} y={820} from="right"><Note s="MY ARITHMETIC, AT 14.17%" size={28} col={GOLD} /></In>
    </Sc>
    <Sc T={T} a={vari} b={bank}>
      <In T={T} at={vari} x={960} y={230} from="pop"><Big x={0} y={0} s="variance" size={170} c={GOLD} /></In>
      <Glow d={wave} c={GOLD} sw={3} />
      <line x1={360} x2={1550} y1={560} y2={560} stroke="#fff" strokeDasharray="8 8" strokeWidth={2} />
      <g transform="translate(1670,860)"><Note /></g>
    </Sc>
    <Sc T={T} a={bank} b={big}>
      <In T={T} at={bank} x={960} y={160}><Pill s="BANKROLL: money only for this" size={44} /></In>
      <In T={T} at={bank + 0.4} x={960} y={500} float={0}><rect x={-700} y={-80} width={1400 * rp(T, bank + 0.4, 0.9)} height={160} rx={18} fill="rgba(166,235,197,0.2)" stroke={POS} strokeWidth={3.5} />
        {T >= fifty && Array.from({ length: 20 }, (_, i) => <rect key={i} x={-700 + i * 70 + 4} y={-72} width={62} height={144} rx={8} fill={i === 0 ? GOLD : POS} opacity={0.75 * rp(T, fifty + i * 0.05, 0.25)} />)}
        {T >= five && T < fifty && <rect x={-700} y={-80} width={70} height={160} rx={10} fill={GOLD} opacity={rp(T, five, 0.4)} />}</In>
      <In T={T} at={five} x={330} y={340} from="down"><Pill s={`max ${SRC.bankroll.pct} per account`} size={42} bg={GOLD} /></In>
      <In T={T} at={thou} x={960} y={720} from="pop"><Big x={0} y={0} s={SRC.bankroll.total} size={130} /></In>
      <In T={T} at={fifty + 0.2} x={500} y={720} from="left"><Big x={0} y={0} s={SRC.bankroll.perAccount} size={130} c={GOLD} /><Txt s="per account, tops" y={70} size={34} /></In>
      <In T={T} at={fifty + 1.1} x={1440} y={700} from="right"><Txt s="20 shots" size={70} c={POS} /></In>
    </Sc>
    <Sc T={T} a={big} b={casino}>
      <In T={T} at={big} x={960} y={170}><Pill s="now apply that to his own example" size={42} /></In>
      <In T={T} at={big + 0.6} x={520} y={460} from="left"><Card w={520} h={230} col={NEG}><Txt s={SRC.ftmo.feeUsd} size={106} y={16} c={NEG} /><Txt s="one $200k account" size={32} y={78} c={W(0.75)} /></Card></In>
      <In T={T} at={big + 1.8} x={960} y={460} from="pop"><Txt s="÷ 5%" size={76} y={24} /></In>
      <In T={T} at={big + 3.2} x={1440} y={460} from="right"><Card w={620} h={260} col={GOLD} hot={pk(T, big + 3.2, 1)}><Txt s={SRC.calc.bankrollNeeded} size={92} y={16} c={GOLD} /><Txt s="bankroll needed" size={36} y={82} /></Card></In>
      <Burst T={T} at={big + 3.2} x={1440} y={460} c={GOLD} R={400} />
      <In T={T} at={big + 3.8} x={1440} y={680}><Note s="MY ARITHMETIC" size={28} col={GOLD} /></In>
      <In T={T} at={oh} x={960} y={840} from="pop"><Pill s="that part doesn't make the thumbnail" size={40} /></In>
      {Array.from({ length: 14 }, (_, i) => <In key={i} T={T} at={big + 3.4 + i * 0.07} x={200 + i * 60} y={690}><circle r={22} fill="rgba(233,199,123,0.2)" stroke={GOLD} strokeWidth={2.5} /><Txt s="$" size={24} y={9} c={GOLD} /></In>)}
    </Sc>
    <Sc T={T} a={casino}>
      <In T={T} at={casino} x={960} y={150}><Pill s="think like a casino" size={46} /></In>
      <In T={T} at={casino + 0.2} x={400} y={560}><rect x={-190} y={-210} width={380} height={380} rx={20} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3.5} /><rect x={-60} y={20} width={120} height={150} rx={50} fill="none" stroke={GOLD} strokeWidth={3} />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-160 + i * 36} cy={-175} r={9} fill={GOLD} opacity={(Math.floor(T * 6) + i) % 2 ? 1 : 0.25} />)}<Txt s={T >= close ? "STILL OPEN" : "CASINO"} y={-80} size={48} c={T >= close ? POS : "#fff"} /></In>
      <In T={T} at={casino + 0.5} x={960} y={700}><Chips T={T} at={casino + 0.5} cols={[6, 9, 11, 8, 10, 7]} /></In>
      <In T={T} at={player} x={1540} y={560} from="right"><Person /></In>
      <In T={T} at={player + 0.4} x={1740} y={660} from="right"><Chips T={T} at={player + 0.4} cols={[3]} c={GOLD} /></In>
      <Flow T={T} a={[1150, 520]} b={[1680, 470]} t0={player + 1} t1={edge} c={GOLD} />
      <In T={T} at={edge} x={960} y={330}><Pill s="positive EV + deep pockets" size={40} bg={POS} /></In>
      <In T={T} at={time} x={960} y={850}><Pill s="so it just waits" size={40} /></In>
      <In T={T} at={casino + 1} x={200} y={900}><Note /></In>
      <In T={T} at={wait + 2.6} x={960} y={560}><Stamp T={T} at={wait + 2.6} s="PAYOUT REFUSED?" size={96} /></In>
    </Sc>
  </>;
} };

export const A11: ActDef = { id: "11_trust", chapter: "Will they pay?", el: (T, q) => {
  const [offers, money, no, why, model, refuse, gone, tft, tff, never, dd, ask] = ["offers", "money", "no", "why", "model", "refuse", "gone", "tft", "tff", "never", "dd", "ask"].map(q);
  const Mail = () => <g><rect x={-80} y={-50} width={160} height={100} rx={12} fill="rgba(4,9,13,0.75)" stroke="#fff" strokeWidth={3} /><path d="M-76,-44 L0,14 L76,-44" fill="none" stroke="#fff" strokeWidth={3} /></g>;
  return <>
    <Sc T={T} a={0} b={money}>
      <In T={T} at={0.1} x={960} y={190}><Pill s="here he gets blunt" size={46} /></In>
      {Array.from({ length: 9 }, (_, i) => <In key={i} T={T} at={offers * 0.4 + i * 0.22} x={420 + (i % 5) * 270} y={440 + Math.floor(i / 5) * 230 + (i % 2) * 30} from="right"><Mail /></In>)}
      <In T={T} at={offers + 0.4} x={960} y={850}><Pill s="sponsorship offers from prop firms" size={40} /></In>
    </Sc>
    <Sc T={T} a={money} b={model}>
      <In T={T} at={money} x={960} y={420}><Card w={1100} h={460} col={GOLD}>
        <Txt s="sponsorship proposal (shown in his video)" y={-170} size={32} c={W(0.7)} />
        <Txt s={SRC.offer.fixed} y={-30} size={130} c={GOLD} />
        <Txt s="fixed, for one video" y={30} size={34} c={W(0.8)} />
        <Txt s={`+ ${SRC.offer.cut} on every purchase via his link`} y={140} size={52} c={POS} />
      </Card></In>
      <Burst T={T} at={money + 0.1} x={960} y={420} c={GOLD} R={520} />
      <In T={T} at={no} x={960} y={720} float={0}><Stamp T={T} at={no} s="TURNED DOWN" size={100} rot={-4} /></In>
      <In T={T} at={why} x={960} y={875}><Pill s="he says: I don't trust them" size={44} /></In>
      <Flow T={T} a={[300, 700]} b={[560, 480]} t0={money + 0.5} t1={no} c={GOLD} /><Flow T={T} a={[1620, 700]} b={[1360, 480]} t0={money + 0.5} t1={no} />
    </Sc>
    <Sc T={T} a={model} b={gone}>
      <In T={T} at={model} x={960} y={330}><Txt s="“Their entire business model is based" size={66} /><Txt s="on you failing the challenges.”" size={66} y={90} c={GOLD} /><Txt s="Revelio Trading" size={34} y={170} c={W(0.7)} /></In>
      {Array.from({ length: 10 }, (_, i) => <In key={i} T={T} at={model + 0.8 + i * 0.12} x={420 + i * 120} y={640}><rect x={-42} y={-42} width={84} height={84} rx={14} fill="rgba(255,155,143,0.22)" stroke={NEG} strokeWidth={2.5} /><Txt s="fee" size={28} y={9} c={NEG} /></In>)}
      <In T={T} at={refuse} x={760} y={830} from="pop"><g><circle r={62} fill="rgba(233,199,123,0.25)" stroke={GOLD} strokeWidth={4} /><Txt s="$" size={72} y={26} c={GOLD} /><g transform="translate(55,-50)"><Check r={30} ok={false} /></g></g></In>
      <In T={T} at={refuse + 0.4} x={1140} y={830}><Pill s="payout can be refused" size={42} bg={NEG} /></In>
    </Sc>
    <Sc T={T} a={gone} b={dd}>
      <In T={T} at={gone} x={960} y={170}><Pill s="and some firms just disappear" size={44} /></In>
      <In T={T} at={tft} x={570} y={460} from="down"><Card w={660} h={320} col={NEG} hot={pk(T, tft)}><Txt s="The Funded Trader" size={58} y={-60} /><Txt s="halted payouts and operations," size={34} y={-4} c={W(0.8)} /><Txt s="then announced a relaunch" size={34} y={40} c={W(0.8)} /><Txt s="March 2024" size={52} y={115} c={NEG} /></Card></In>
      <In T={T} at={tff} x={1350} y={460} from="down"><Card w={660} h={320} col={NEG} hot={pk(T, tff)}><Txt s="True Forex Funds" size={58} y={-60} /><Txt s="shut down, citing insolvency" size={34} y={15} c={W(0.8)} /><Txt s="May 2024" size={52} y={100} c={NEG} /></Card></In>
      <In T={T} at={tff + 0.7} x={960} y={670}><Txt s="as reported by FinanceFeeds and Finance Magnates" size={28} c={W(0.65)} /></In>
      <In T={T} at={never} x={960} y={820}><Pill s="your payout is never guaranteed" size={46} bg={GOLD} /></In>
    </Sc>
    <Sc T={T} a={dd} b={ask}>
      <In T={T} at={dd} x={960} y={160}><Pill s="do your own due diligence" size={46} /></In>
      <In T={T} at={dd + 0.2} x={960} y={540}><Doc T={T} w={400} h={500} title="account rules" scan /></In>
      {[0, 1, 2, 3].map((i) => <In key={i} T={T} at={dd + 0.6 + i * 0.4} x={690} y={430 + i * 85} from="pop"><Check r={28} /></In>)}
      <In T={T} at={dd + 0.4} x={1440} y={540} from="right"><Person c={GOLD} /><Txt s="you" y={140} size={40} /></In>
      <Flow T={T} a={[1340, 520]} b={[1180, 520]} t0={dd + 0.8} c={GOLD} />
    </Sc>
    <Sc T={T} a={ask}>
      <g transform="translate(960,460)"><Coin T={T} r={220} flipAt={[ask, ask + 1.8]} idle={3} /></g>
      <In T={T} at={ask + 1.4} x={960} y={830}><Pill s="so why flip a coin?" size={56} /></In>
      <Burst T={T} at={ask + 1.4} x={960} y={460} c={GOLD} R={440} />
    </Sc>
  </>;
} };

export const A12: ActDef = { id: "12_coin", chapter: "Why a coin?", el: (T, q) => {
  const [maybe, one, guru, course, months, chess, champ, sample, two, open, set, off, eve, coin, did] =
    ["maybe", "one", "guru", "course", "months", "chess", "champ", "sample", "two", "open", "set", "off", "eve", "coin", "did"].map(q);
  const R0 = rng(31); let wob = 0; const strat = path(Array.from({ length: 60 }, (_, i) => { wob = wob * 0.7 + (R0() - 0.5) * 50; return [-160 + i * 5.4, 40 - i * 1.5 + wob] as [number, number]; }));
  return <>
    <Sc T={T} a={0} b={guru}>
      <In T={T} at={0.1} x={560} y={500} from="left"><Card w={460} h={320} col={GOLD}><Glow d={strat} c={GOLD} sw={3} e={rp(T, 0.2, 1.5)} /><Txt s="your strategy" y={120} size={40} /></Card></In>
      <In T={T} at={0.6} x={960} y={500} from="pop"><Txt s="vs" size={90} y={28} c={W(0.75)} /></In>
      <In T={T} at={0.9} x={1360} y={500} from="right"><Coin T={T} r={150} idle={3} /></In>
      <In T={T} at={maybe} x={960} y={200}><Pill s="maybe." size={56} /></In>
      <In T={T} at={one} x={560} y={760}><Pill s="but is it proven?" size={46} bg={GOLD} /></In>
      <In T={T} at={0.4} x={1680} y={860}><Note /></In>
    </Sc>
    <Sc T={T} a={guru} b={chess}>
      {/* sports car, line art */}
      <In T={T} at={guru} x={760} y={600} from="left"><path d="M-360,60 C-360,10 -250,0 -190,-10 C-100,-90 60,-110 150,-30 C240,-20 340,0 360,40 L360,70 L-360,70 Z" fill="rgba(233,199,123,0.14)" stroke={GOLD} strokeWidth={4.5} /><path d="M-160,-15 C-90,-70 40,-85 110,-30 Z" fill="none" stroke={GOLD} strokeWidth={3} />{[-220, 220].map((x) => <g key={x} transform={`translate(${x},72)`}><circle r={55} fill="#0b1218" stroke={GOLD} strokeWidth={4} /><TickRing x={0} y={0} r={26} t={T} n={10} major={2} c="#fff" spin={90} /></g>)}</In>
      <In T={T} at={guru + 0.5} x={1230} y={470} from="down"><Person /></In>
      <In T={T} at={guru + 1.2} x={1460} y={280} from="pop"><Pill s="“Buy my course!”" size={52} /></In>
      <In T={T} at={guru + 0.2} x={760} y={800}><Txt s="rented, probably" size={38} c={W(0.8)} /></In>
      <In T={T} at={course} x={960} y={160}><Pill s="the money is always in the course" size={42} bg={GOLD} /></In>
      {Array.from({ length: 8 }, (_, i) => <In key={i} T={T} at={course + 0.3 + i * 0.1} x={1460 + (i % 4) * 95 - 120} y={640 + Math.floor(i / 4) * 95}><circle r={32} fill="rgba(166,235,197,0.18)" stroke={POS} strokeWidth={3} /><Txt s="$" y={13} size={36} c={POS} /></In>)}
      <In T={T} at={months} x={960} y={900}><Txt s="a few good months prove nothing" size={46} /></In>
    </Sc>
    <Sc T={T} a={chess} b={two}>
      <In T={T} at={chess} x={640} y={500}>{Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return <rect key={i} x={-270 + c * 90} y={-270 + r * 90} width={90} height={90} fill={(r + c) % 2 ? "rgba(255,255,255,0.16)" : "rgba(4,9,13,0.7)"} stroke={W(0.25)} />; })}</In>
      {([[505, 635, 685, 455], [865, 545, 685, 635], [595, 365, 775, 275]] as const).map(([x1, y1, x2, y2], i) => { const e = rp(T, chess + 0.5 + i * 0.4, 0.5, EIO); return T >= chess + 0.5 + i * 0.4 ? <g key={i}><line x1={x1} y1={y1} x2={lerp(x1, x2, e)} y2={lerp(y1, y2, e)} stroke={GOLD} strokeWidth={4} strokeDasharray="8 6" /><circle cx={lerp(x1, x2, e)} cy={lerp(y1, y2, e)} r={26} fill={GOLD} /></g> : null; })}
      <In T={T} at={chess + 0.6} x={1360} y={330} from="right"><Txt s="3 good moves" size={74} c={GOLD} /></In>
      <In T={T} at={champ} x={1360} y={510} from="pop"><Pill s="“I'm world champion!”" size={52} /></In>
      <In T={T} at={sample} x={1360} y={720}><Stamp T={T} at={sample} s="TINY SAMPLE" size={70} /></In>
    </Sc>
    <Sc T={T} a={two} b={did}>
      <In T={T} at={two} x={960} y={160}><Pill s="reason two: no emotions" size={46} /></In>
      <In T={T} at={two + 0.3} x={960} y={520} out={open} from="pop"><Coin T={T} r={170} idle={3} /></In>
      <In T={T} at={two + 0.9} x={420} y={520} out={open} from="left"><Pill s="no hunches" size={46} /></In>
      <In T={T} at={two + 1.5} x={1500} y={520} out={open} from="right"><Pill s="no second guessing" size={46} /></In>
      {([["open the trade", open], ["set stop + target", set], ["shut the laptop", off], ["check at night", eve]] as const).map(([s, at], i) => <In key={s} T={T} at={at} x={360 + i * 400} y={440} from="down"><circle r={105} fill="rgba(4,9,13,0.7)" stroke={i === 3 ? LILAC : POS} strokeWidth={3} /><TickRing x={0} y={0} r={122} t={T + i} n={44} major={11} c={i === 3 ? LILAC : POS} spin={14} />
        {i === 0 && <Txt s="↑↓" size={80} y={26} />}
        {i === 1 && <g><line x1={-55} x2={55} y1={-38} y2={-38} stroke={POS} strokeWidth={6} /><line x1={-55} x2={55} y1={0} y2={0} stroke="#fff" strokeWidth={3} /><line x1={-55} x2={55} y1={38} y2={38} stroke={NEG} strokeWidth={6} /></g>}
        {i === 2 && <g><rect x={-52} y={-40} width={104} height={66} rx={8} fill="none" stroke="#fff" strokeWidth={5} /><line x1={-72} x2={72} y1={42} y2={42} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>}
        {i === 3 && <path d="M20,-55 A60,60 0 1 0 55,30 A48,48 0 0 1 20,-55 Z" fill={LILAC} />}
        <Txt s={s} y={190} size={36} /></In>)}
      <Flow T={T} a={[480, 440]} b={[640, 440]} t0={set} /><Flow T={T} a={[880, 440]} b={[1040, 440]} t0={off} /><Flow T={T} a={[1280, 440]} b={[1440, 440]} t0={eve} />
      <In T={T} at={coin} x={960} y={800} from="pop"><g transform="translate(-480,0)"><Coin T={T} r={60} flipAt={[coin]} idle={3} /></g><Txt s="a coin has never revenge traded" x={50} y={16} size={52} c={GOLD} /></In>
    </Sc>
    <Sc T={T} a={did}>
      <In T={T} at={did} x={960} y={430} from="pop"><Big x={0} y={0} s="did he do it?" size={170} /></In>
      <g transform="translate(960,700)"><Coin T={T} r={90} face="?" /></g>
      <Burst T={T} at={did} x={960} y={500} c={GOLD} R={440} />
    </Sc>
  </>;
} };

export const A13: ActDef = { id: "13_finale", chapter: "The verdict", el: (T, q) => {
  const [built, bought, mins, first, second, proof, word, luck, verdict, paper, why, iff, pays, coin, edge] =
    ["built", "bought", "mins", "first", "second", "proof", "word", "luck", "verdict", "paper", "why", "if", "pays", "coin", "edge"].map(q);
  return <>
    <Sc T={T} a={0} b={bought}>
      <In T={T} at={0.1} x={640} y={500} from="left"><Person /><Txt s="anonymous" y={140} size={40} /></In>
      <In T={T} at={0.9} x={1280} y={390} from="right"><Pill s="not a prop firm trader, he says" size={40} /></In>
      <In T={T} at={built} x={1280} y={580} from="right"><Pill s="built the model, then tried it" size={40} /></In>
      <In T={T} at={0.5} x={640} y={470}><TickRing x={0} y={0} r={220} t={T} n={80} major={8} c={GOLD} spin={8} /></In>
      <Flow T={T} a={[860, 480]} b={[1000, 480]} t0={1} c={GOLD} />
    </Sc>
    <Sc T={T} a={bought} b={verdict}>
      <In T={T} at={bought} x={960} y={150}><Pill s="what he reports" size={44} /></In>
      <In T={T} at={bought + 0.2} x={620} y={430} from="down"><Card w={420} h={330} col={T >= second ? W(0.35) : W(0.5)}><Txt s="Account 1" size={50} y={-80} /><Txt s={T >= second ? "no payout" : "?"} size={T >= second ? 52 : 100} y={55} c={T >= second ? NEG : W(0.7)} /></Card></In>
      <In T={T} at={bought + 0.5} x={1300} y={430} from="down"><Card w={420} h={330} col={T >= second ? POS : W(0.5)} hot={pk(T, second, 1.2)}><Txt s="Account 2" size={50} y={-80} /><Txt s={T >= second ? "5 figures" : "?"} size={T >= second ? 78 : 100} y={55} c={T >= second ? POS : W(0.7)} /></Card></In>
      <In T={T} at={mins} x={960} y={430} out={second} from="pop"><Coin T={T} r={90} flipAt={[mins, mins + 1.4]} idle={4} /></In>
      <In T={T} at={mins + 0.3} x={960} y={680} out={proof}><Txt s="a few minutes a day, by coin flip" size={44} /></In>
      <Burst T={T} at={second} x={1300} y={430} R={380} />
      <In T={T} at={proof} x={620} y={720}><Stamp T={T} at={proof} s="NO PROOF SHOWN" size={52} /></In>
      <In T={T} at={word} x={1300} y={720} from="pop"><Pill s="his word, not evidence" size={42} bg={GOLD} /></In>
      <In T={T} at={luck} x={960} y={870}><Pill s="2 accounts = an anecdote" size={44} /></In>
    </Sc>
    <Sc T={T} a={verdict} b={iff}>
      <In T={T} at={verdict} x={960} y={170}><Pill s="can a coin beat a prop firm?" size={52} /></In>
      <In T={T} at={paper} x={960} y={370} from="pop"><Stamp T={T} at={paper} s="ON PAPER, YES" c={POS} size={96} rot={-4} /></In>
      <Burst T={T} at={paper} x={960} y={370} R={460} />
      <In T={T} at={verdict + 0.3} x={240} y={370} from="left"><Coin T={T} r={90} flipAt={[verdict]} idle={3} /></In>
      <In T={T} at={why} x={640} y={760} from="left" float={0}><rect x={-70} y={-18} width={140} height={18} rx={4} fill="rgba(255,155,143,0.5)" stroke={NEG} strokeWidth={3} /><Txt s="most you lose" y={56} size={38} /><Txt s={SRC.ftmo.feeUsd} y={110} size={52} c={NEG} /></In>
      <In T={T} at={why + 1.8} x={1280} y={760} from="right" float={0}><rect x={-70} y={-247 * rp(T, why + 1.8, 0.8)} width={140} height={247 * rp(T, why + 1.8, 0.8)} rx={8} fill="rgba(166,235,197,0.3)" stroke={POS} strokeWidth={3} /><Txt s="a win pays" y={56} size={38} /><Txt s={SRC.payout.withRefund} y={110} size={52} c={POS} /></In>
      <In T={T} at={why + 3} x={960} y={660} from="pop"><Pill s="≈ 14×" size={52} bg={GOLD} /></In>
    </Sc>
    <Sc T={T} a={iff} b={coin}>
      <In T={T} at={iff} x={960} y={200}><Pill s="only if…" size={52} /></In>
      {([["costs stay small", iff + 0.4], ["rules stay friendly", iff + 1.9], ["the firm actually pays", pays]] as const).map(([s, at], i) => <In key={s} T={T} at={at} x={960} y={400 + i * 170} from={i % 2 ? "right" : "left"}><Card w={900} h={130} col={GOLD} hot={pk(T, at, 0.8)}><g transform="translate(-370,0)"><Txt s="?" size={70} y={25} c={GOLD} /></g><Txt s={s} size={52} x={20} y={18} /></Card></In>)}
    </Sc>
    <Sc T={T} a={coin}>
      <In T={T} at={coin} x={560} y={500} from="left" o={T >= edge ? 0.4 : 1}><Coin T={T} r={150} flipAt={[coin]} idle={2} /><Txt s="the coin was never the edge" y={280} size={44} /></In>
      <In T={T} at={edge} x={1340} y={470} from="pop"><Doc T={T} w={380} h={480} title="the contract" col={GOLD} scan /></In>
      <In T={T} at={edge + 0.1} x={1340} y={810}><Pill s="THE CONTRACT IS." size={52} bg={GOLD} /></In>
      <Burst T={T} at={edge} x={1340} y={470} c={GOLD} R={520} />
      <Flow T={T} a={[760, 480]} b={[1110, 480]} t0={edge} c={GOLD} />
    </Sc>
  </>;
} };

export const A14: ActDef = { id: "14_cta", chapter: "OpenHedge", el: (T, q) => {
  const [rules, oh, plug, apply, link, fnd, risk] = ["rules", "oh", "plug", "apply", "link", "fnd", "risk"].map(q);
  return <>
    <Sc T={T} a={0} b={oh}>
      <In T={T} at={0.1} x={620} y={500} from="left"><Doc T={T} w={380} h={500} title="the fine print" scan lines={12} /></In>
      <In T={T} at={0.7} x={1290} y={300}><path d="M30,-70 A80,80 0 1 0 75,35 A64,64 0 0 1 30,-70 Z" fill={LILAC} /><Txt s="00:00" y={150} size={60} c={LILAC} /></In>
      <In T={T} at={rules} x={1290} y={650} from="right"><Pill s="clear rules, running on their own" size={42} bg={POS} /></In>
      <In T={T} at={1.4} x={1690} y={870}><Note /></In>
    </Sc>
    <Sc T={T} a={oh}>
      <In T={T} at={oh} x={960} y={250} from="pop">
        <TickRing x={-270} y={0} r={96} t={T} n={60} major={6} c={POS} spin={12} />
        <image href={staticFile("gpt3/logos/openhedge.svg")} x={-338} y={-68} width={136} height={136} />
        <Txt s="OpenHedge" x={-130} a="start" y={36} size={104} w={500} />
      </In>
      <Burst T={T} at={oh} x={690} y={250} R={340} />
      <In T={T} at={plug} x={560} y={460} from="left"><Pill s="algorithmic strategies" size={42} /></In>
      <In T={T} at={plug + 1.0} x={1310} y={460} from="right"><Pill s="plug and play · nothing to code" size={42} bg={POS} /></In>
      <In T={T} at={apply} x={960} y={620} from="pop"><Card w={820} h={140} col={POS} hot={(T * 0.8) % 1}><Txt s="openhedge.xyz" size={74} y={26} c={POS} /></Card></In>
      <In T={T} at={link} x={960} y={745}><Txt s="link in the description  ↓" size={40} /></In>
      <In T={T} at={fnd} x={960} y={825}><Txt s="I'm the founder of OpenHedge · not financial advice" size={32} c={W(0.85)} /></In>
      <In T={T} at={risk} x={960} y={880}><Txt s="any strategy can lose money" size={32} c={W(0.85)} /></In>
      <Flow T={T} a={[330, 720]} b={[540, 630]} t0={apply} /><Flow T={T} a={[1590, 720]} b={[1380, 630]} t0={apply} />
    </Sc>
  </>;
} };
