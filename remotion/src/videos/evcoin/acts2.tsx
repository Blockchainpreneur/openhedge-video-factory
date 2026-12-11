// Acts 06–09: how to trade it, the rules that kill the edge, trading costs, the AI agent.
import React from "react";
import { ActDef, Sc, In, Pill, Note, Txt, Card, Burst, Flow, Coin, Squares, Cross, Check, Stamp, Robot, Doc, Formula,
  rp, lerp, c01, spr, pk, count, fmtN, Big, Glow, TickRing, W, EIO, POS, NEG, GOLD, TEAL, LILAC } from "./kit";
import { SRC } from "./data";

const RULES = ["Risk 2% per trade", "Aim for 4%  (1 : 2)", "One trade a day", "Close it the same day", "Failed fast? Pause that firm"];

export const A06: ActDef = { id: "06_trade", chapter: "How he trades it", el: (T, q) => {
  const [no1, r1, r2, r3, close, less, r4, gold, stop, tp, scalp, swing, r5, fast, pause, angry, terms, read, ban, voidd, next] =
    ["no1", "r1", "r2", "r3", "close", "less", "r4", "gold", "stop", "tp", "scalp", "swing", "r5", "fast", "pause", "angry", "terms", "read", "ban", "void", "next"].map(q);
  const ats = [r1, r2, r3, r4, r5]; const cur = ats.filter((a) => T >= a).length - 1;
  const px = (v: number) => 590 - v * 7; // gold sketch: $1 = 7 px
  return <>
    <Sc T={T} a={0} b={r1}>
      <In T={T} at={0.1} x={960} y={160}><Pill s="trade it without looking like a gambler" size={44} /></In>
      <In T={T} at={0.5} x={600} y={540} from="left"><Coin T={T} r={150} idle={2.5} /></In>
      <In T={T} at={no1} x={1300} y={540} from="pop"><Card w={560} h={420} col={NEG}><Txt s="ONE GIANT" size={72} y={-20} /><Txt s="ALL-IN BET" size={72} y={70} c={NEG} /></Card></In>
      <In T={T} at={no1 + 0.9} x={1300} y={540}><Cross T={T} at={no1 + 0.9} w={560} h={420} /></In>
      <Flow T={T} a={[780, 540]} b={[1000, 540]} t0={no1} c={NEG} />
      <In T={T} at={no1 + 1.6} x={1300} y={850}><Txt s="firms flag it" size={38} c={W(0.85)} /></In>
    </Sc>
    <Sc T={T} a={r1} b={terms}>
      <In T={T} at={r1} x={430} y={130}><Pill s="HIS TRADING RULES" size={36} /></In>
      {RULES.map((s, i) => <In key={s} T={T} at={ats[i]} x={430} y={260 + i * 116} from="left" o={i === cur ? 1 : 0.55} float={2}><Card w={640} h={94} col={i === cur ? GOLD : W(0.3)} hot={pk(T, ats[i], 0.8)}><Txt s={String(i + 1)} x={-270} y={16} size={46} c={GOLD} /><Txt s={s} x={-220} a="start" y={14} size={38} /></Card></In>)}
      {/* rule 1–2: risk vs reward */}
      <In T={T} at={r1 + 0.2} x={1130} y={640} out={r3}><rect x={-80} y={0} width={160} height={110 * rp(T, r1 + 0.2, 0.6)} rx={12} fill="rgba(255,155,143,0.25)" stroke={NEG} strokeWidth={3} /><Txt s="risk 2%" y={180} size={48} c={NEG} /></In>
      <In T={T} at={r2} x={1460} y={640} out={r3}><rect x={-80} y={-220 * rp(T, r2, 0.7)} width={160} height={220 * rp(T, r2, 0.7)} rx={12} fill="rgba(166,235,197,0.25)" stroke={POS} strokeWidth={3} /><Txt s="reward 4%" y={-258} size={48} c={POS} /></In>
      <In T={T} at={r1 + 0.4} x={1300} y={640} out={r3} float={0}><line x1={-300} x2={300} y1={0} y2={0} stroke={W(0.7)} strokeWidth={2.5} strokeDasharray="8 8" /></In>
      <In T={T} at={r2 + 1.2} x={1710} y={560} out={r3} from="pop"><Pill s="1 : 2" size={46} /></In>
      {/* rule 3: calendar */}
      <In T={T} at={r3} x={1320} y={420} out={close}>{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${(i % 5 - 2) * 150},${(Math.floor(i / 5) - 0.5) * 150})`} opacity={c01(spr(T, r3 + i * 0.08))}><rect x={-60} y={-60} width={120} height={120} rx={16} fill="rgba(4,9,13,0.65)" stroke={W(0.4)} strokeWidth={2} /><circle r={18} fill={GOLD} opacity={T > r3 + 0.3 + i * 0.16 ? 1 : 0.12} /></g>)}</In>
      <In T={T} at={r3 + 0.6} x={1320} y={700} out={close}><Txt s="one shot per day" size={46} /></In>
      {/* only 2% to go */}
      <In T={T} at={close} x={1320} y={440} out={r4}><g>
        <rect x={-420} y={-40} width={840} height={80} rx={16} fill="rgba(4,9,13,0.65)" stroke={W(0.45)} strokeWidth={2.5} />
        <rect x={-420} y={-40} width={700 * 0.8 * rp(T, close, 0.8)} height={80} rx={16} fill={POS} opacity={0.85} />
        {T >= less && <rect x={140} y={-40} width={140 * rp(T, less, 0.5)} height={80} fill={GOLD} />}
        <line x1={280} x2={280} y1={-80} y2={70} stroke="#fff" strokeWidth={4} />
        <Txt s="target 10%" x={280} y={-102} size={38} />
        <Txt s="you're at +8%" x={-200} y={120} size={44} c={POS} />
      </g></In>
      <In T={T} at={less} x={1470} y={680} out={r4} from="pop"><Pill s="only risk what you need: 2% to go" size={34} bg={GOLD} /></In>
      {/* rule 4: gold example (levels are his example) */}
      <In T={T} at={r4} x={1330} y={500} out={gold} from="pop"><circle r={150} fill="rgba(4,9,13,0.65)" stroke={GOLD} strokeWidth={3} /><TickRing x={0} y={0} r={170} t={T} n={60} major={5} c={GOLD} spin={25} /><Txt s="same day" size={54} y={0} c={GOLD} /><Txt s="in and out" size={36} y={60} /></In>
      <In T={T} at={r4 + 0.3} x={1320} y={190} out={scalp}><Pill s="his example: gold moves ≈ $80 a day" size={36} /></In>
      <Sc T={T} a={gold} b={scalp}>
        <Glow d={`M1000,${px(50)} V${px(-30)}`} c={GOLD} sw={3} e={rp(T, gold, 0.8)} />
        <rect x={975} y={px(50)} width={50} height={560 * rp(T, gold, 0.8)} fill="rgba(233,199,123,0.12)" stroke={GOLD} strokeWidth={2} />
        <Txt s="$80 range" x={960} y={px(10)} a="end" size={36} c={GOLD} />
        <line x1={1060} x2={1520} y1={px(0)} y2={px(0)} stroke="#fff" strokeWidth={3} /><Txt s="entry" x={1545} y={px(0) + 12} a="start" size={36} />
        {T >= stop && <g><Glow d={`M1060,${px(-20)} H1520`} c={NEG} sw={3} e={rp(T, stop, 0.4)} /><Txt s="stop −$20" x={1545} y={px(-20) + 22} a="start" size={40} c={NEG} /></g>}
        {T >= tp && <g><Glow d={`M1060,${px(40)} H1520`} c={POS} sw={3} e={rp(T, tp, 0.4)} /><Txt s="target +$40" x={1545} y={px(40) + 12} a="start" size={40} c={POS} /></g>}
        <circle cx={1290 + 190 * Math.sin(T * 1.3)} cy={px(8 * Math.sin(T * 2.7))} r={11} fill="#fff" />
      </Sc>
      {([["Scalping", "huge size gets flagged", scalp, 1060, NEG], ["Intraday", "his pick", scalp + 0.5, 1360, POS], ["Overnight", "extra rules", swing, 1660, NEG]] as const).map(([n, s, at, x, col]) => <In key={n} T={T} at={at} x={x} y={460} out={r5} from="pop"><Card w={280} h={230} col={col} hot={pk(T, at, 0.8)}><Txt s={n} size={48} y={-18} /><Txt s={s} size={s.length > 14 ? 23 : 32} y={44} c={col} /></Card><g transform="translate(0,170)"><Check r={34} ok={col === POS} /></g></In>)}
      {/* rule 5 */}
      <In T={T} at={fast} x={1130} y={430} from="pop"><TickRing x={0} y={0} r={160} t={T} n={60} major={6} c={NEG} spin={20} /><circle r={150} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={3} /><Txt s="< 10" size={96} y={12} c={NEG} /><Txt s="days" size={40} y={70} /></In>
      <In T={T} at={fast + 0.4} x={1130} y={660}><Txt s="blew an account that fast?" size={36} /></In>
      <In T={T} at={pause} x={1560} y={430} from="right"><circle r={120} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={4} /><rect x={-44} y={-52} width={30} height={104} rx={8} fill={GOLD} /><rect x={14} y={-52} width={30} height={104} rx={8} fill={GOLD} /></In>
      <In T={T} at={pause + 0.4} x={1560} y={620}><Txt s="buy elsewhere for a while" size={34} /></In>
      <In T={T} at={angry} x={1340} y={820} from="pop"><Pill s="don't lose too enthusiastically" size={38} /></In>
      <Flow T={T} a={[1300, 430]} b={[1430, 430]} t0={pause} c={GOLD} />
    </Sc>
    <Sc T={T} a={terms}>
      <In T={T} at={terms} x={960} y={140}><Pill s="the warning he doesn't give" size={46} bg={NEG} /></In>
      <In T={T} at={terms + 0.8} x={390} y={540} from="left" out={next}><Doc T={T} w={380} h={500} title="FTMO rules" col={NEG} scan /></In>
      <In T={T} at={read} x={1220} y={420} from="right" out={next}><Card w={1060} h={320} col="#fff" hot={pk(T, read, 1)}>
        <Txt s="ftmo.com, its own article:" y={-100} size={30} c={W(0.7)} />
        <Txt s="“…form of gambling specific to" y={-25} size={54} />
        <Txt s="prop trading firms is account rolling.”" y={52} size={54} />
        <Txt s="rolling = buying one evaluation after another" y={122} size={30} c={GOLD} />
      </Card></In>
      <In T={T} at={read + 1.5} x={1220} y={720} out={ban} from="right"><Squares T={T} at={read + 1.5} n={8} size={90} gap={28} stagger={0.4} state={(i) => (i === 5 ? "win" : "fail")} /></In>
      <In T={T} at={ban} x={1220} y={720} out={next} float={0}><Stamp T={T} at={ban} s="LISTED AS FORBIDDEN" size={62} rot={-5} /></In>
      <Burst T={T} at={ban} x={1220} y={720} c={NEG} R={440} />
      <In T={T} at={voidd + 0.5} x={1220} y={870} out={next}><Pill s="the firm can cancel your reward" size={38} /></In>
      <In T={T} at={next} x={960} y={540} from="pop"><g transform="translate(0,-40)"><Coin T={T} r={170} face="?" /></g><Txt s="and it's not even the rule he fears most" y={250} size={48} /></In>
    </Sc>
  </>;
} };

export const A07: ActDef = { id: "07_killers", chapter: "Rules that kill the edge", el: (T, q) => {
  const [fine, trail, stat, win, moves, nw, punish, skip, days, three, five, keep, consist, best, step, four, eighty, news, cal, costs] =
    ["fine", "trail", "static", "win", "moves", "new", "punish", "skip", "days", "three", "five", "keep", "consist", "best", "step", "four", "eighty", "news", "cal", "costs"].map(q);
  const bal = lerp(300, 200, rp(T, win, 0.8, EIO)); const floor = lerp(720, 620, rp(T, moves + 0.4, 1.0, EIO));
  return <>
    <Sc T={T} a={0} b={trail}>
      <In T={T} at={0.1} x={960} y={180}><Pill s="daily loss limit: 3% or 5%" size={46} /></In>
      <In T={T} at={0.4} x={960} y={480}><rect x={-600} y={-55} width={1200} height={110} rx={18} fill="rgba(4,9,13,0.65)" stroke={W(0.45)} strokeWidth={2.5} />
        <rect x={-600} y={-55} width={400 * rp(T, 1.0, 0.8)} height={110} rx={18} fill={GOLD} opacity={0.85} />
        {[[0, "3%"], [400, "5%"]].map(([x, l]) => <g key={String(l)}><line x1={x as number} x2={x as number} y1={-95} y2={80} stroke="#fff" strokeWidth={4} /><Txt s={String(l)} x={x as number} y={-115} size={48} /></g>)}</In>
      <In T={T} at={1.2} x={560} y={640}><Txt s="your worst day: 2%" size={50} c={GOLD} /></In>
      <In T={T} at={fine} x={1300} y={720} from="pop"><Stamp T={T} at={fine} s="IRRELEVANT" c={POS} size={78} /></In>
      <Burst T={T} at={fine} x={1300} y={720} />
      <In T={T} at={fine + 0.7} x={560} y={800} from="pop"><Check r={56} /></In>
    </Sc>
    <Sc T={T} a={trail} b={days}>
      <In T={T} at={trail} x={960} y={120}><Pill s="THE KILLER: TRAILING MAX LOSS" size={46} bg={NEG} /></In>
      {T >= trail + 0.4 && <g>
        <Glow d={`M300,${bal} H1200`} c={GOLD} sw={4} e={rp(T, trail + 0.4, 0.6)} />
        <Txt s={T >= win + 0.5 ? "balance  $208,000" : "balance  $200,000"} x={1240} y={bal + 14} a="start" size={44} c={GOLD} />
        <line x1={300} x2={1200} y1={720} y2={720} stroke="#fff" strokeWidth={3.5} opacity={rp(T, stat + 0.5, 0.4)} />
        <Txt s="fixed floor  $180,000" x={1240} y={756} a="start" size={40} o={rp(T, stat + 0.5, 0.4)} />
      </g>}
      {T >= moves && <g opacity={rp(T, moves, 0.4)}>
        <line x1={300} x2={1200} y1={floor} y2={floor} stroke={NEG} strokeWidth={5} strokeDasharray="22 14" strokeDashoffset={-T * 40} />
        <Txt s={T >= nw ? "trailing floor  $188,000" : "trailing floor"} x={1240} y={floor + (T >= nw ? 0 : -14)} a="start" size={44} c={NEG} />
        <rect x={300} y={floor} width={900} height={Math.max(0, 720 - floor)} fill="rgba(255,155,143,0.16)" />
      </g>}
      <In T={T} at={win} x={520} y={420} from="pop" out={punish}><Pill s="you win: +$8,000" size={42} bg={POS} /></In>
      <Flow T={T} a={[760, 660]} b={[760, floor]} t0={moves} t1={punish} c={NEG} lift={-10} />
      <In T={T} at={punish} x={640} y={430} from="pop" out={skip}><Pill s="punished for winning" size={48} bg={NEG} /></In>
      <In T={T} at={skip} x={720} y={470}><Stamp T={T} at={skip} s="SKIP IT" size={130} /></In>
      <Burst T={T} at={skip} x={720} y={470} c={NEG} R={430} />
      <In T={T} at={trail + 0.8} x={330} y={860}><Txt s="$200,000 account, 10% max loss" a="start" size={34} c={W(0.8)} /></In>
    </Sc>
    <Sc T={T} a={days} b={consist}>
      <In T={T} at={days} x={960} y={160}><Pill s="TRAP 2: MINIMUM PROFITABLE DAYS" size={44} /></In>
      {[0, 1, 2, 3, 4].map((i) => { const won = T >= three + i * 0.18 && i < 3; const req = T >= five && i >= 3; return <In key={i} T={T} at={days + 0.2 + i * 0.14} x={480 + i * 240} y={500} from="down"><Card w={200} h={230} col={won ? POS : req ? NEG : W(0.4)} fill={won ? "rgba(166,235,197,0.22)" : undefined} hot={pk(T, i < 3 ? three + i * 0.18 : five)}><Txt s={`Day ${i + 1}`} size={46} y={-30} />{won && <g transform="translate(0,48)"><Check r={34} /></g>}{req && <Txt s="?" size={80} y={72} c={NEG} />}</Card></In>; })}
      <In T={T} at={three + 0.5} x={720} y={730}><Pill s="target already reached" size={38} bg={POS} /></In>
      <In T={T} at={five + 0.3} x={1320} y={730}><Pill s="still 2 green days owed" size={38} bg={NEG} /></In>
      <In T={T} at={keep} x={960} y={870} from="pop"><g transform="translate(-430,-6)"><Coin T={T} r={44} idle={5} /></g><Txt s="keep flipping on a challenge you already won" x={40} y={12} size={42} /></In>
    </Sc>
    <Sc T={T} a={consist} b={news}>
      <In T={T} at={consist} x={960} y={170}><Pill s="TRAP 3: THE CONSISTENCY RULE" size={44} /></In>
      <In T={T} at={best} x={960} y={300}><Txt s="best day ≤ 50% of total profit" size={52} c={GOLD} /></In>
      <In T={T} at={consist + 0.6} x={960} y={520}><rect x={-600} y={-70} width={1200} height={140} rx={20} fill="rgba(4,9,13,0.65)" stroke={W(0.45)} strokeWidth={2.5} />
        {T >= four && <rect x={-600} y={-70} width={960 * rp(T, four, 0.8)} height={140} rx={20} fill={T >= eighty ? NEG : GOLD} opacity={0.85} />}
        <line x1={0} x2={0} y1={-115} y2={110} stroke="#fff" strokeWidth={5} /><Txt s="50% limit" y={-130} size={38} /></In>
      <In T={T} at={step} x={620} y={690}><Txt s="step 2 needs +5%" size={46} /></In>
      <In T={T} at={four} x={1300} y={690}><Txt s="one winner = +4%" size={46} c={GOLD} /></In>
      <In T={T} at={eighty} x={720} y={830} from="pop"><Big x={0} y={20} s="80%" size={130} c={NEG} /></In>
      <In T={T} at={eighty + 1.4} x={1180} y={815}><Stamp T={T} at={eighty + 1.4} s="REJECTED" size={72} /></In>
    </Sc>
    <Sc T={T} a={news} b={costs}>
      <In T={T} at={news} x={960} y={170}><Pill s="TRAP 4: NEWS TRADING BANS" size={44} /></In>
      <Glow d="M260,500 H1660" c="#fff" sw={3} e={rp(T, news, 0.8)} />
      {[560, 980, 1400].map((x, i) => <In key={x} T={T} at={news + 0.6 + i * 0.4} x={x} y={500} from="down" float={0}><rect x={-80} y={-110} width={160} height={220} rx={16} fill="rgba(255,155,143,0.2)" stroke={NEG} strokeWidth={3} /><Txt s="NEWS" y={-140} size={38} c={NEG} /><Txt s="no trade" y={170} size={32} /></In>)}
      <circle cx={260 + (((T - news) * 190) % 1400)} cy={500} r={14} fill={GOLD} />
      <In T={T} at={cal} x={960} y={820} from="pop"><Pill s="keep an economic calendar open" size={44} /></In>
      <In T={T} at={news + 1.8} x={1680} y={860}><Note /></In>
    </Sc>
    <Sc T={T} a={costs}>
      <In T={T} at={costs} x={960} y={430}><Txt s="and the one rule nobody negotiates with" size={50} /></In>
      <In T={T} at={costs + 1.5} x={960} y={630}><Stamp T={T} at={costs + 1.5} s="COSTS" size={150} /></In>
      <Burst T={T} at={costs + 1.5} x={960} y={630} c={NEG} R={520} />
      <In T={T} at={costs + 0.2} x={960} y={230}><Coin T={T} r={80} idle={5} /></In>
    </Sc>
  </>;
} };

export const A08: ActDef = { id: "08_costs", chapter: "Trading costs", el: (T, q) => {
  const [com, l, w, both, est, tests, pess, drop, p14, run, pred, still, ev, on, cheap, fee] =
    ["com", "l", "w", "both", "est", "tests", "pess", "drop", "p14", "run", "pred", "still", "ev", "on", "cheap", "fee"].map(q);
  const v = count(T, ev, 1.0, SRC.costs.ev);
  const sx = lerp(660, 1260, rp(T, pess, 0.9, EIO));
  return <>
    <Sc T={T} a={0} b={est}>
      <In T={T} at={0.1} x={960} y={150}><Pill s="one trade" size={44} /></In>
      <In T={T} at={0.6} x={560} y={380} from="left"><Card w={480} h={170} col={NEG}><Txt s="lose" x={-190} a="start" size={40} y={14} c={W(0.75)} /><Txt s="−$4,000" x={200} a="end" size={76} y={26} c={NEG} /></Card></In>
      <In T={T} at={1.8} x={560} y={620} from="left"><Card w={480} h={170} col={POS}><Txt s="win" x={-190} a="start" size={40} y={14} c={W(0.75)} /><Txt s="+$8,000" x={200} a="end" size={76} y={26} c={POS} /></Card></In>
      <In T={T} at={com} x={990} y={500} from="pop"><circle r={115} fill="rgba(233,199,123,0.14)" stroke={GOLD} strokeWidth={4} /><Txt s="$100" size={64} y={8} c={GOLD} /><Txt s="commission" size={28} y={52} /></In>
      <In T={T} at={l} x={1420} y={380} from="right"><Card w={420} h={170} col={NEG} hot={pk(T, l)}><Txt s="−$4,100" size={86} y={30} c={NEG} /></Card></In>
      <In T={T} at={w} x={1420} y={620} from="right"><Card w={420} h={170} col={POS} hot={pk(T, w)}><Txt s="+$7,900" size={86} y={30} c={POS} /></Card></In>
      <Flow T={T} a={[820, 380]} b={[1190, 380]} t0={l} c={NEG} /><Flow T={T} a={[820, 620]} b={[1190, 620]} t0={w} />
      <In T={T} at={both} x={960} y={830}><Pill s="lose more, win less" size={46} /></In>
    </Sc>
    <Sc T={T} a={est} b={still}>
      <In T={T} at={est} x={960} y={160} out={tests}><Pill s="the one input you can't calculate" size={42} /></In>
      <In T={T} at={tests} x={960} y={160}><Pill s="his estimate, from his own tests" size={42} bg={GOLD} /></In>
      <In T={T} at={est + 0.3} x={960} y={520} out={tests}><Formula T={T} size={84} hot={1} /></In>
      <In T={T} at={est + 0.9} x={500} y={740} out={tests} from="left"><Pill s="spread" size={44} bg={NEG} /></In>
      <In T={T} at={est + 1.5} x={960} y={740} out={tests}><Pill s="commission" size={44} bg={NEG} /></In>
      <In T={T} at={est + 2.1} x={1420} y={740} out={tests} from="right"><Pill s="market conditions" size={44} bg={NEG} /></In>
      <In T={T} at={tests + 0.5} x={960} y={270}><Txt s="costs cut your payout odds by" size={42} /></In>
      <In T={T} at={tests + 1.4} x={960} y={420} float={0}><line x1={-300} x2={300} y1={0} y2={0} stroke={W(0.6)} strokeWidth={10} strokeLinecap="round" /><Txt s={SRC.costs.lo} x={-380} y={20} size={64} /><Txt s={SRC.costs.hi} x={395} y={20} size={64} c={T >= pess ? GOLD : "#fff"} /></In>
      {T >= tests + 1.8 && <circle cx={sx} cy={420 + 4 * Math.sin(T * 1.7)} r={30 + 3 * Math.sin(T * 5)} fill={GOLD} />}
      <In T={T} at={pess + 0.5} x={1560} y={330} from="pop"><Pill s="worst case: 15" size={34} /></In>
      <In T={T} at={drop} x={560} y={650} from="left"><Big x={0} y={20} s={SRC.odds.all} size={120} c={W(0.75)} /></In>
      <In T={T} at={drop + 0.6} x={940} y={640} from="pop"><Glow d="M-100,0 H90 M45,-45 L95,0 L45,45" c="#fff" sw={6} /></In>
      <In T={T} at={p14} x={1330} y={650} from="right"><Big x={0} y={20} s={SRC.costs.p} size={140} c={GOLD} /></In>
      <Burst T={T} at={p14} x={1330} y={620} c={GOLD} />
      <In T={T} at={run} x={960} y={830}><Formula T={T} size={54} hot={1} /></In>
      <In T={T} at={pred} x={1690} y={820} from="pop"><Coin T={T} r={70} face="?" /></In>
    </Sc>
    <Sc T={T} a={still} b={cheap}>
      <In T={T} at={still} x={960} y={230} from="pop"><Stamp T={T} at={still} s="IT SURVIVES" c={POS} size={84} /></In>
      <In T={T} at={ev} x={960} y={560} from="pop"><Big x={0} y={0} s={`≈ +$${fmtN(v)}`} size={220} c={POS} /></In>
      <Burst T={T} at={ev + 1.0} x={960} y={490} R={500} />
      <In T={T} at={ev + 0.6} x={960} y={690}><Pill s="expected value per account, with costs" size={36} /></In>
      <In T={T} at={on} x={960} y={830} from="pop"><Note s="ON PAPER · HIS COST ESTIMATE" size={32} col={GOLD} /></In>
      <In T={T} at={still + 0.4} x={270} y={520} from="left"><Coin T={T} r={90} idle={2} /></In>
      <In T={T} at={still + 0.7} x={1660} y={520} from="right"><Squares T={T} at={still + 0.7} n={7} per={4} size={60} gap={14} state={(i) => (i === 3 ? "win" : "fail")} /></In>
    </Sc>
    <Sc T={T} a={cheap}>
      <In T={T} at={cheap} x={620} y={330} from="left"><Card w={520} h={180} col={POS}><Txt s="tight spreads" size={58} y={20} /></Card></In>
      <In T={T} at={cheap + 0.8} x={1300} y={330} from="right"><Card w={520} h={180} col={POS}><Txt s="cheap commissions" size={52} y={18} /></Card></In>
      <In T={T} at={cheap + 0.4} x={910} y={250} from="pop"><Check r={36} /></In><In T={T} at={cheap + 1.2} x={1590} y={250} from="pop"><Check r={36} /></In>
      <g transform="translate(960,650)"><Formula T={T} size={92} hot={T >= fee + 1 ? 3 : -1} /></g>
      <In T={T} at={fee + 1.2} x={1360} y={820} from="down"><Pill s="not attacked yet" size={36} bg={NEG} /></In>
      <Burst T={T} at={fee + 1.2} x={1340} y={650} c={NEG} />
    </Sc>
  </>;
} };

export const A09: ActDef = { id: "09_agent", chapter: "The AI agent", el: (T, q) => {
  const [lower, disc, build, scan, every, read, trail, cons, pay, nf, assume, copy, but] =
    ["lower", "disc", "build", "scan", "every", "read", "trail", "cons", "pay", "nf", "assume", "copy", "but"].map(q);
  const nodes: [number, number, string][] = [[1180, 250, "FTMO"], [1580, 330, "Topstep"], [1640, 640, "FundedNext"], [1260, 760, "The5ers"]];
  return <>
    <Sc T={T} a={0} b={build}>
      <g transform="translate(960,420)"><Formula T={T} size={96} hot={3} /></g>
      <In T={T} at={lower} x={1385} y={580} from="down"><Glow d="M0,-45 V70 M-34,35 L0,75 L34,35" c={POS} sw={7} /><Txt s="fee lower" y={135} size={44} c={POS} /></In>
      <In T={T} at={lower + 0.9} x={475} y={260}><Glow d="M0,45 V-70 M-34,-35 L0,-75 L34,-35" c={GOLD} sw={7} /><Txt s="EV higher" y={-105} size={44} c={GOLD} /></In>
      {[0, 1, 2, 3].map((i) => <In key={i} T={T} at={disc + i * 0.3} x={420 + i * 330} y={820 + (i % 2) * 30} from="pop"><path d="M-110,-48 H62 L112,0 L62,48 H-110 Z" fill="rgba(233,199,123,0.16)" stroke={GOLD} strokeWidth={3} /><Txt s="SALE" x={-14} y={15} size={40} c={GOLD} /></In>)}
    </Sc>
    <Sc T={T} a={build} b={nf}>
      <In T={T} at={build} x={520} y={540} from="pop" s={1.25}><Robot T={T} armR={rp(T, scan, 0.5)} armL={rp(T, read, 0.5)} /></In>
      <In T={T} at={build + 0.2} x={520} y={160}><Pill s="HIS AI AGENT" size={44} /></In>
      <Sc T={T} a={scan} b={read}>
        {[130, 250, 370].map((r) => <circle key={r} cx={1400} cy={500} r={r} fill="none" stroke={TEAL} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="4 8" />)}
        <line x1={1400} y1={500} x2={1400 + 370 * Math.cos(T * 3)} y2={500 + 370 * Math.sin(T * 3)} stroke={TEAL} strokeWidth={4} />
        {nodes.map(([x, y, n], i) => <In key={n} T={T} at={scan + 0.2 + i * 0.35} x={x} y={y} from="pop"><Pill s={n} size={36} /></In>)}
        <Flow T={T} a={[680, 500]} b={[1120, 500]} t0={scan} c={TEAL} />
      </Sc>
      <In T={T} at={every} x={520} y={850}><Pill s="repeats every 2 days" size={38} bg={GOLD} /></In>
      <In T={T} at={read} x={1050} y={520} from="right"><Doc T={T} w={340} h={460} title="fine print" scan /></In>
      {([["trailing limit?", trail, 300], ["consistency rule?", cons, 500], ["smaller payout?", pay, 700]] as const).map(([s, at, y]) => <In key={s} T={T} at={at} x={1520} y={y} from="right"><Card w={460} h={120} col={NEG} hot={pk(T, at)}><Txt s={s} size={42} y={14} /></Card></In>)}
    </Sc>
    <Sc T={T} a={nf} b={but}>
      <In T={T} at={nf} x={960} y={150}><Pill s="the best line in his prompt" size={40} /></In>
      <In T={T} at={nf + 0.6} x={960} y={390} out={copy}><Card w={1240} h={300} col={W(0.5)}><Txt s="“If a rule cannot be verified, write" y={-50} size={52} /><Txt s="NOT FOUND IN SOURCES CHECKED.”" y={50} size={58} c={GOLD} w={500} /></Card></In>
      <In T={T} at={assume} x={960} y={660} out={copy}><Pill s="missing information ≠ permission" size={46} bg={NEG} /></In>
      <In T={T} at={copy} x={960} y={480}><Card w={1240} h={470} col={GOLD}>
        <Txt s="excerpt of the prompt (full text in his description)" y={-180} size={30} c={W(0.7)} />
        {["“Find and assess current prop-firm deals from [LIST OF FIRMS].”", "“Exclude accounts with trailing overall drawdown.”", "“Use official sources only.”", "“Do not invent payout probabilities.”"].map((s, i) => <Txt key={i} s={s} x={-560} a="start" y={-80 + i * 76} size={38} o={rp(T, copy + 0.2 + i * 0.3, 0.3)} />)}
      </Card></In>
      <In T={T} at={nf + 1.2} x={230} y={800} from="left"><Robot T={T} /></In>
    </Sc>
    <Sc T={T} a={but}>
      <In T={T} at={but} x={960} y={300}><Txt s="even a perfect agent can't fix" size={52} /></In>
      <In T={T} at={but + 1.8} x={960} y={530} from="pop"><Big x={0} y={30} s="bad luck" size={190} c={GOLD} /></In>
      <In T={T} at={but + 0.3} x={960} y={780}><Squares T={T} at={but + 0.3} n={12} size={72} state={(i) => (T > but + 1 + i * 0.1 ? "fail" : "idle")} /></In>
      <In T={T} at={but + 0.6} x={1690} y={900}><Note /></In>
    </Sc>
  </>;
} };
