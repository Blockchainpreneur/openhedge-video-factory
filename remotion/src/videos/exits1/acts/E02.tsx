import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { GChart, GCHART_DONE, Headlines, Lattice17768, DieWins, Rewind, Trades48M, TenDays, Opposite, StayIn, Untested, RoadOver } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_cross"].words;
// 02_cross — cues: date cross name head sell after ouch anec all yrs rand num why last ten viewer fair stay above below strat never road r1..r5
// SFX hits: after (cash → the mint path takes off), num (crash → −0.77 %), road (whoosh → roadmap).
const ID = "02_cross";
export const E02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const A = (w: string, from: string) => wt(w, c(from));
  const sell = c("sell"), anec = c("anec"), rand = c("rand"), last = c("last"), ten = c("ten"), viewer = c("viewer"), stay = c("stay"), road = c("road");
  const land119 = A("nineteen", "after") + 0.1, land177 = A("sixty-eight", "all") + 0.35;
  const seven2 = wt("seven", A("seven", "num") + 0.1), per = wt("per", A("percent", "num") + 0.05);
  const land48 = A("million", "last") + 0.3;
  return [
    // date · GOOGL, "8 Apr 2025" pill; the averages draw to the cross; 50-day on "fifty-day", 200-day + cross flash on "two-hundred-day"; name pill
    { at: 0, native: true, el: (t) => <GChart t={t} b={{ ...GCHART_DONE, draw: 0.1, dd: A("two-hundred-day", "cross") - 0.2, l50: A("fifty-day", "cross"), l200: A("two-hundred-day", "cross"), hit: A("two-hundred-day", "cross") + 0.1, name: c("name") + 0.1 }} /> },
    // head · the same headline everywhere (lattice of identical cards), synchronised on "same"
    { at: c("head"), native: true, el: (t) => <Headlines t={t} bSame={A("same", "head") - c("head")} /> },
    // sell · SELL at the cross → after (CASH): the path takes off; "12 months" on "twelve"; +119% lands on "nineteen" (holds 5 s); sellers scatter; ✕ on "fatal"
    { at: sell, native: true, el: (t) => <GChart t={t} b={{ ...GCHART_DONE, sell: 0.05, after: c("after") - sell, twelve: A("twelve", "after") - sell, c0: land119 - 0.9 - sell, land: land119 - sell, ouch: c("ouch") - sell, fatal: A("fatal", "ouch") - sell }} /> },
    // anec → all → yrs · one chart ring collapses into one dot; 17,768 stocks lattice (lands on "sixty-eight", holds 4 s); crosses ✕; 2018 … 2026 axis
    { at: anec, native: true, el: (t) => <Lattice17768 t={t} bAll={c("all") - anec} bCross={A("death", "all") - anec} c0={A("seventeen", "all") - 0.1 - anec} land={land177 - anec} bStocks={A("stocks", "all") - anec} y0={A("twenty", "yrs") - anec} y1={A("twenty-six", "yrs") - anec} /> },
    // rand · the die slams on "random", wins on "better"; num (CRASH) → −0.77% lands on the 2nd "seven"; "per trade"
    { at: rand, native: true, el: (t) => <DieWins t={t} bDie={A("random", "rand") - rand} bBetter={A("better", "rand") - rand} bNum={c("num") - rand} land={seven2 + 0.05 - rand} bPer={per - rand} /> },
    // why · rewind to the last video
    { at: c("why"), native: true, el: (t) => <Rewind t={t} /> },
    // last · 48,000,000 trades through technical analysis (counter lands on "million", holds 2.5 s)
    { at: last, native: true, el: (t) => <Trades48M t={t} c0={A("pushed", "last") - last} land={land48 - last} bTA={A("technical", "last") - last} /> },
    // ten · the 10-tick clock; "10 days" on "ten"; the paths go wild on "no matter" while the brackets stay fixed
    { at: ten, native: true, el: (t) => <TenDays t={t} bTen={A("ten", "ten") - ten} bWild={A("no", "ten") - ten} /> },
    // viewer · ⇄ flips on "opposite"; entries scatter on "random"; exits snap to the rule on "real"; ✓ on "fair"
    { at: viewer, native: true, el: (t) => <Opposite t={t} bOpp={A("opposite", "viewer") - viewer} bRand={A("random", "viewer") - viewer} bReal={A("real", "viewer") - viewer} bFair={c("fair") - viewer} /> },
    // stay · price vs 200-day; in (mint) on "above", out (coral) on "below"; the strategy curve on strat; "exit = strategy"
    { at: stay, native: true, el: (t) => <StayIn t={t} bAbove={c("above") - stay} bBelow={c("below") - stay} bStrat={c("strat") - stay} bEq={A("strategy", "strat") - stay} /> },
    // never · nothing tested yet
    { at: c("never"), native: true, el: (t) => <Untested t={t} /> },
    // road (WHOOSH) · the 5 questions, one per r-cue; "?" on "why?"
    { at: road, native: true, el: (t) => <><Roadmap5 t={t} step={1} beats={["r1", "r2", "r3", "r4", "r5"].map((k) => c(k) - road)} /><RoadOver t={t} bFive={A("five", "road") - road} bR1={c("r1") - road} bQ={A("why", "r5") - road + 0.1} /></> },
  ];
} };
