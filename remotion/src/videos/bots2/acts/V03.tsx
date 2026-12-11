// 03_referee — Upgrade 1: a referee (69.3 s). SFX: r transition, crown sparkle, m38 cash, guess heartbeat, live crash, pbo paper,
// neg pill_down, nocrown stamp, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder8 } from "../story";
import { Skipped, Crowned, BackLive, Born0, PboCard, RwNeg, Referee, T3, NoCrown, Resume, Relatives, Crowd } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_referee"].words;
const ID = "03_referee";
export const V03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const sk = { last: R("last", "skip"), skip: R("skipped", "skip") };
  const cr = { cnt: R("thirty-seven", "crown"), land: R("million", "crown"), crown: R("crowned", "crown"), champ: R("champion", "crown") };
  const B = "bt";
  const bl = { two5: R("twenty-five", B), m38: c("m38") - c(B), land38: R("eighty-eight", B, c("m38")), guess: c("guess") - c(B), live: c("live") - c(B), land3: R("thirty-five", B, c("live")) };
  const bn = { born: R("born", "born"), last: R("last", "born"), zero: c("zero") - c("born"), months: R("months", "born", c("zero")) };
  const pb = { lopez: R("lpez", "pbo"), test: R("test", "pbo"), exactly: R("exactly", "pbo") };
  const W2 = "rw";
  const rn = { every: R("every", W2), pos: R("positive", W2), neg: c("neg") - c(W2), land: R("fifty-three", W2, c("neg")) + 0.35, negW: R("negative", W2, c("neg")) };
  const F = "fix";
  const rf = { adds: R("adds", F), ref: R("referee", F), log: c("log") - c(F), dsr: c("dsr") - c(F), tried: R("tried", F, c("dsr")), rc: c("rc") - c(F), twin: R("twin", F, c("rc")), check: R("check", F, c("rc")) };
  const t3 = { harvey: R("harvey", "t3"), bar: R("bar", "t3"), three: R("three", "t3") };
  const nc = { crown: R("crown", "nocrown"), fwd: R("forward", "nocrown"), months: R("months", "nocrown") };
  const jk = { noLive: R("no", "joke"), res: R("rsum", "joke"), ref: R("references", "joke") };
  const ct = { rel: R("relatives", "catch"), count: R("counting", "catch"), ind: R("independent", "catch"), hard: R("hard", "catch") };
  const hk = { ref: R("referee", "hook"), crowd: R("crowd", "hook"), alike: R("alike", "hook") };
  return [
    // r · TRANSITION: Ladder, upgrade 1 of 8 lit (gold)
    { at: 0, native: true, el: (t) => <Ladder8 t={t} step={1} /> },
    // skip · gold referee ring around the v1 swarm; coral strike + "no referee" on "skipped"
    { at: c("skip"), native: true, el: (t) => <Skipped t={t} bLast={sk.last} bSkip={sk.skip} /> },
    // crown · SPARKLE at 0 on the champion dot; 37,000,000 lands on "million"; crown on "crowned"; "#1 of 37,000,000" on "champion"
    { at: c("crown"), native: true, el: (t) => <Crowned t={t} bCnt={cr.cnt} bLand={cr.land} bCrown={cr.crown} bChamp={cr.champ} /> },
    // bt/m38/guess/live · "2025"; CASH: "+$38,988" lands on "eighty-eight"; HEARTBEAT "?"; CRASH: "−$3,335" on "thirty-five", crown falls
    { at: c(B), native: true, el: (t) => <BackLive t={t} bTwo5={bl.two5} bM38={bl.m38} bLand38={bl.land38} bGuess={bl.guess} bLive={bl.live} bLand3={bl.land3} /> },
    // born/zero · timeline to "Dec 2025" on "last"; EMPTY "0 live months" ring on "zero"
    { at: c("born"), native: true, el: (t) => <Born0 t={t} bBorn={bn.born} bLast={bn.last} bZero={bn.zero} bMonths={bn.months} /> },
    // pbo · PAPER: PBO card; López de Prado badge on "López"; lucky fan on "test", gold line on "exactly"
    { at: c("pbo"), native: true, el: (t) => <PboCard t={t} bLopez={pb.lopez} bTest={pb.test} bExactly={pb.exactly} /> },
    // rw/neg · in-sample fan all above zero, "Sharpe > 0 · all" on "positive"; PILL DOWN: OOS divider at neg; "53%" lands on "fifty-three"; coral on "negative"
    { at: c(W2), native: true, el: (t) => <RwNeg t={t} bRw={0} bEvery={rn.every} bPos={rn.pos} bNeg={rn.neg} bLand={rn.land} bNegW={rn.negW} /> },
    // fix/log/dsr/rc · referee ring draws on "referee"; slots light at log / dsr / rc; best vs twin; White 2000
    { at: c(F), native: true, el: (t) => <Referee t={t} bAdds={rf.adds} bRef={rf.ref} bLog={rf.log} bDsr={rf.dsr} bTried={rf.tried} bRc={rf.rc} bTwin={rf.twin} bCheck={rf.check} /> },
    // t3 · bell curve; card on "Harvey"; threshold slides from "bar" to 3 on "three" ("t > 3.0" on the card)
    { at: c("t3"), native: true, el: (t) => <T3 t={t} bHarvey={t3.harvey} bBar={t3.bar} bThree={t3.three} /> },
    // nocrown · STAMP: padlock seal over the crown; EMPTY forward-month slots on "forward"; "forward months" pill
    { at: c("nocrown"), native: true, el: (t) => <NoCrown t={t} bCrown={nc.crown} bFwd={nc.fwd} bMonths={nc.months} /> },
    // joke · "0 live months" ring; résumé outline on "résumé"; empty references line blinks coral on "references"
    { at: c("joke"), native: true, el: (t) => <Resume t={t} bNoLive={jk.noLive} bRes={jk.res} bRef={jk.ref} /> },
    // catch · family tree links on "relatives"; "independent trials = ?" on "counting"; sibling clusters on "independent"
    { at: c("catch"), native: true, el: (t) => <Relatives t={t} bRel={ct.rel} bCount={ct.count} bInd={ct.ind} bHard={ct.hard} /> },
    // hook · RISER: swarm turns all one colour on "crowd"; referee ring flickers; "?" on "alike"
    { at: c("hook"), native: true, el: (t) => <Crowd t={t} bRef={hk.ref} bCrowd={hk.crowd} bAlike={hk.alike} /> },
  ];
} };
