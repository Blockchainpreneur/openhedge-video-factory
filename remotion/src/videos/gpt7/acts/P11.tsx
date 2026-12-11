import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Promises4, QMark } from "../story";
import { FewerCalls, Doubt } from "../../gpt2/figs/A11";
import { ZipfACF, LetterRose, LotkaVolterra, Predictors97, DecaySpaghetti, HeatEdge, ScalingHope, TooBig, Svg, Pill } from "../../gpt2/figs/A12";
import { TenSecond, YearRings, VolClock } from "../../gpt2/figs/A13";
import { ReadChart } from "../../gpt2/figs/V6_A01";
import { PersonBadge } from "../../gpt2/media";
import { RuleStamp } from "../../orb2/figs/09";
import { PromiseHit } from "../figs/01";
import { CubeOpen, TollStream, AgiHorizon, RuleLang, RuleFees, RuleSkip, Pivot, QBang7 } from "../figs/11";
import { ordered, mkWt7d as mkWt } from "../figs/10";
import { C } from "../../../style/tokens";
import { GOLD } from "../../gpt2/hooks";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["11_finale"].words;
const wt = mkWt(WORDS, "11_finale");
const ON = [-9, -9, -9, -9];
// 11_finale — cues: answer doubt conf fewer toll edge skip only | qmark wasans | whyw lose grammar fight kills mp oos pub | fixb already first traded agi
// | rule rule1 rule2 rule3 | test ask year pivot | recap d1 d2 d2b d3 d4.   Hard hits: answer wasans d1.
export const P11: Act = { id: "11_finale", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const studied = wt("studied", c("mp")), bigger = wt("bigger", c("fixb")), ticks = wt("ticks", c("d1")), how = wt("how", c("d2")), theYear = wt("year", c("d3"));
  // promise i is ticked at its own spec; earlier ones stay ticked
  const tick = (i: number, at: number, hit = false) => ({ at, native: true, el: (t: number) => <>
    <Promises4 t={t} on={ON} focus={i} check={[0, 1, 2, 3].map((k) => (k < i ? -9 : k === i ? 0.15 : 99))} />
    {hit && <PromiseHit t={t} i={i} at={0.1} />}
    {i === 3 && <QMark t={t} at={0.6} bang={0.6} x={1740} y={170} size={130} />}
  </> });
  return ordered("11_finale", [
    { at: 0, native: true, el: (t) => <CubeOpen t={t} b={[c("doubt")]} /> },
    { at: c("conf"), native: true, el: (t) => <FewerCalls t={t} b={[0.35, c("fewer") - c("conf")]} /> },
    { at: c("toll"), native: true, el: (t) => <TollStream t={t} b={[R("three", "toll"), c("edge") - c("toll"), c("skip") - c("toll"), R("kept", "skip", "toll")]} /> },
    { at: c("only"), native: true, el: (t) => <Doubt t={t} /> },
    { at: c("qmark"), native: true, el: (t) => <QBang7 t={t} b={[c("wasans") - c("qmark"), R("answer", "wasans", "qmark")]} /> },
    { at: c("whyw"), native: true, el: (t) => <ZipfACF t={t} bL={R("lose", "whyw")} /> },
    { at: c("grammar"), native: true, el: (t) => <LetterRose t={t} bE={0.35} bC={R("doesn", "grammar")} /> },
    { at: c("fight"), native: true, el: (t) => <LotkaVolterra t={t} bT={R("trades", "fight")} bE={c("kills") - c("fight") + R("kills", "kills")} /> },
    { at: c("mp"), native: true, el: (t) => <>
      <Svg>{[0, 1].map((k) => <circle key={k} cx={k ? 1240 : 680} cy={420} r={250} fill="none" stroke={C.peach} strokeOpacity={0.25} strokeDasharray="3 9" />)}</Svg>
      <PersonBadge slug="david-mclean" name="David McLean" t={t} at={0} x={680} y={420} r={190} />
      <PersonBadge slug="jeffrey-pontiff" name="Jeffrey Pontiff" t={t} at={R("jeffrey", "mp")} x={1240} y={420} r={190} />
    </> },
    // +0.3: the counter reaches 97 as "ninety-seven" is said
    { at: studied, native: true, el: (t) => <Predictors97 t={t + 0.3} bS={0.2} bN={wt("ninety", studied) - studied + 0.3} /> },
    // −26 % and −58 % land ~0.45 s early so each holds ≥1 s
    { at: c("oos"), native: true, el: (t) => <DecaySpaghetti t={t} b26={R("twenty-six", "oos") - 0.45} bP={c("pub") - c("oos")} b58={R("fifty-eight", "pub", "oos") - 0.45} /> },
    { at: bigger, native: true, el: (t) => <ScalingHope t={t} bD={0.4} bB={wt("fix", bigger) - bigger} /> },
    { at: c("already"), native: true, el: (t) => <TooBig t={t} bY={R("seven", "already")} bR={R("ten", "already")} /> },
    // the edge diffuses as the fund trades it away (stretched ×1/0.6); the fund is there first, "you" arrive last
    { at: c("first"), native: true, el: (t) => <>
      <HeatEdge t={t * 0.6} />
      <Svg>
        <g opacity={Math.min(1, Math.max(0, (t - 0.3) / 0.4))}><circle cx={960} cy={200} r={16} fill={GOLD} /><Pill x={1330} y={170} s="fund · first" bg={GOLD} /><line x1={1230} y1={176} x2={980} y2={196} stroke={GOLD} strokeWidth={2} /></g>
        <g opacity={Math.min(1, Math.max(0, (t - (R("you", "traded", "first") - 0.1)) / 0.4))}><circle cx={1700} cy={720} r={16} fill="#fff" /><Pill x={1700} y={660} s="you" /></g>
      </Svg></> },
    { at: c("agi"), native: true, el: (t) => <AgiHorizon t={t} b={[R("two", "agi"), R("longer", "agi")]} /> },
    { at: c("rule"), native: true, el: (t) => <RuleStamp t={t} /> },
    { at: c("rule1"), native: true, el: (t) => <RuleLang t={t} b={[R("smarter", "rule1")]} /> },
    { at: c("rule2"), native: true, el: (t) => <RuleFees t={t} b={[R("confident", "rule2"), R("fees", "rule2")]} /> },
    { at: c("rule3"), native: true, el: (t) => <RuleSkip t={t} b={[R("no", "rule3"), R("don", "rule3")]} /> },
    { at: c("test"), native: true, el: (t) => <TenSecond t={t} bQ={c("ask") - c("test")} /> },
    { at: c("year"), native: true, el: (t) => <YearRings t={t} bV={99} bE={99} /> },
    { at: c("pivot"), native: true, el: (t) => <Pivot t={t} b={[R("agentic", "pivot")]} /> },
    { at: c("recap"), native: true, el: (t) => <Promises4 t={t} on={[0.1, 0.3, 0.5, 0.7]} /> },
    tick(0, c("d1"), true),
    { at: ticks, native: true, el: (t) => <ReadChart t={t} b={[0.15, wt("probabilities", ticks) - ticks - 0.6, 99]} /> },
    tick(1, c("d2")),
    { at: how, native: true, el: (t) => <VolClock t={t} bD={c("d2b") - how} /> },
    tick(2, c("d3")),
    { at: theYear, native: true, el: (t) => <YearRings t={t * 1.6} bV={99} bE={99} /> },
    tick(3, c("d4")),
  ]);
} };
