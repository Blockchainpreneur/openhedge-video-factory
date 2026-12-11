import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Fitness07, Clock07, Species07, Loyal07, Learned07, Gap07, Coin07, Y22, Pop22, Balance07, Vault07 } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_timing"].words;
// 07_timing — Round 3, beat your twin (dur 84.6 s). SFX: m368 (cash), luck (flip), vault (riser).
const ID = "07_timing";
export const B07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const fi = { not: R("doesnt", "rule"), more: c("more") - c("rule"), rand: R("random", "rule", c("more")), twelve: R("twelve", "rule", c("more")) };
  const ck = { mkt: R("market", "right"), enough: R("enough", "right"), time: c("time") - c("right"), right: R("right", "right", c("time")) };
  const S = "m21";
  const sp = { mar: R("march", S), four: R("four", S), short: R("short", S), long: c("long") - c(S), ninety: R("ninety", S, c("long")), year: R("whole", S, c("long")),
    side: c("side") - c(S), sideways: R("sideways", S, c("side")), six: R("six", S, c("six")), ndq: R("nasdaq", S, c("six")), stay: c("stay") - c(S), y25: R("twenty-five", S, c("stay")) };
  const ly = { att: R("attachment", "loyal"), pos: R("position", "loyal"), shares: c("shares") - c("loyal"), cant: R("shares", "loyal", c("shares")) };
  const ln = R("learned", "learned");
  const G = "m239";
  const gp = { seen: R("never", G), evo: R("evolved", G), b239: [R("two", G), R("thirty-nine", G)] as [number, number], b128: [R("lost", G, c("m128")), R("twenty-eight", G, c("m128"))] as [number, number],
    gap: c("m368") - c(G), l368: R("sixty-eight", G, c("m368")), timing: R("timing", G, c("m368")) };
  const lk = { luck: R("luck", "luck"), one: R("one", "luck") };
  const Y = "y22";
  const yy = { year: R("twenty-two", Y), oil: c("oil") - c(Y), b92: R("ninety-two", Y, c("oil")), b126: R("twenty-six", Y, c("oil")), two: R("two", Y, wt("twenty-six", c("oil"))) };
  const P = "pop";
  const pp = { pop: [R("ten", P), R("twenty-one", P)] as [number, number], per: R("per", P), tw: [R("lost", P, c("tw")), R("four", P, c("tw"))] as [number, number] };
  const B = "rig";
  const bl = { rig: R("rigged", B), r1: c("r1") - c(B), cared: R("cared", B, c("r1")), m29: c("m29") - c(B), b29: R("twenty-nine", B, c("m29")), five: R("five", B, c("m29")),
    fair: c("fair") - c(B), isnt: R("isnt", B, c("fair")), honest: R("honest", B, c("fair")) };
  const vo = R("open", "vault");
  return [
    // r · Ladder, round 3 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3} /> },
    // rule/more · "fitness = profit" struck on "doesn't"; "profit − twin" on "more"; random twin curve; 12-month ring on "twelve"
    { at: c("rule"), native: true, el: (t) => <Fitness07 t={t} bNot={fi.not} bMore={fi.more} bRand={fi.rand} bTwelve={fi.twelve} /> },
    // right/time · "where" ✓ on "market", "not enough"; the clock hand sweeps on "time" into the mint "when" window on "right"
    { at: c("right"), native: true, el: (t) => <Clock07 t={t} bMkt={ck.mkt} bEnough={ck.enough} bTime={ck.time} bRight={ck.right} /> },
    // m21 → stay · species: 3 of 4 short oil (Mar 2021) → ~90% long oil (1 year ring) → oil sideways → 6 month ticks → Nasdaq → 2025
    { at: c(S), native: true, el: (t) => <Species07 t={t} b={sp} /> },
    // loyal/shares · bots' heart breaks on "attachment" ("position"); "me": intact heart tied to a falling share line
    { at: c("loyal"), native: true, el: (t) => <Loyal07 t={t} bAtt={ly.att} bPos={ly.pos} bShares={ly.shares} bCant={ly.cant} /> },
    // learned · the bot climbs above its twin
    { at: c("learned"), native: true, el: (t) => <Learned07 t={t} bLearn={ln} /> },
    // m239 → m368 · never-seen months; $239 lands on "thirty-nine"; −$128 on "twenty-eight"; CASH: gold bracket at m368, +$368 / mo on "sixty-eight"; "timing"
    { at: c(G), native: true, el: (t) => <Gap07 t={t} bSeen={gp.seen} bEvo={gp.evo} b239={gp.b239} b128={gp.b128} bGap={gp.gap} b368={gp.l368} bTiming={gp.timing} /> },
    // luck · FLIP: the coin flips at the cue, lands on "luck"; 50-dot ring, "1 in 50" on "one"
    { at: c("luck"), native: true, el: (t) => <Coin07 t={t} bLuck={lk.luck} bOne={lk.one} /> },
    // y22/oil · 2022 lights on "twenty-two"; oil $92 on "ninety-two" → $126 on "twenty-six"; "2 weeks" on "two"
    { at: c(Y), native: true, el: (t) => <Y22 t={t} bYear={yy.year} bOil={yy.oil} b92={yy.b92} b126={yy.b126} bTwo={yy.two} /> },
    // pop/tw · $10,521 lands on "twenty-one"; "per bot"; twins −$401 on "four"
    { at: c(P), native: true, el: (t) => <Pop22 t={t} bPop={pp.pop} bPer={pp.per} bTw={pp.tw} /> },
    // rig → fair · balance wobbles "rigged?"; "run 1"; struck twin on "cared"; −$29 / mo on "twenty-nine"; 5 year dots on "five"; level on "fair"; "honest"
    { at: c(B), native: true, el: (t) => <Balance07 t={t} bRig={bl.rig} bR1={bl.r1} bCared={bl.cared} bM29={bl.m29} b29={bl.b29} bFive={bl.five} bFair={bl.fair} bIsnt={bl.isnt} bHonest={bl.honest} /> },
    // vault · RISER: vault dial glows; padlock opens on "open"; "?"
    { at: c("vault"), native: true, el: (t) => <Vault07 t={t} bOpen={vo} /> },
  ];
} };
