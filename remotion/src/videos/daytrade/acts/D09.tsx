// 09_human — cues r5…hook (dur 71.2 s). Round 5, the human test: v2 loses in 4+ of 10 months; the original lost 7 months in a row, 9 days in a row;
// 2026 the deepest hole, −$93,465 since June; "scam?" → probably wrong; broken = resting from inside; SIZE: micro = 1/10; −$93,465 / −$9,410 / −$3,840; the rule; hook "?".
// SFX: r5 big_reveal (Ladder round 5 + rings/rays) · sev impact_heavy (giant coral "7" slams, shake) · n93 riser→crash (depth gauge lowers, slams to bottom, −$93,465 counts)
// · size slam ("SIZE" slams) · m38b pill_up (micro v2 bar −$3,840 + LILAC "version 2" pill rises) · rule2 gavel (gavel strikes, SIZE row shakes).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { H1Ladder, H2Months, H3Seven, H4Nine, H5Hole, H6Scam, H7Feel, H8Size, H9Micro, H10Bars, H11Rule, H12Hook } from "../figs/09";

const ID = "09_human";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b1 = B("r5", [["human", "r5b"]]);
  const b2 = B("v2m", [["version", "v2m"], ["loses", "v2m"], ["more", "v2m2"], ["four", "v2m2"], ["ten", "v2m2"]]);
  const b3 = B("seven", [["original", "seven"], ":seven2", ":sev", ":gym", ["memberships", "gym"]]);
  const b4 = B("nine", [["nine", "nine"], ":del", ["nine", "del"], ":del2", ["deleted", "del2"], ":del3", ["shopping", "del3"]]);
  const b5 = B("now", [["data", "now"], ["twenty-six", "now2"], ":hole", ["deepest", "hole"], ":n93", ":jun"]);
  const b6 = B("scam", [["start", "scam"], ["summer", "scam"], ["swear", "scam2"], ["scam", "scam2"], ["probably", "wrong"], ["wrong", "wrong"]]);
  const b7 = B("feel", [["broken", "feel"], ["resting", "feel"], ":feel2", ["exactly", "feel2"], ["same", "feel2"]]);
  const b8 = B("surv", [["normal", "surv"], ["survive", "surv"], ":size"]);
  const b9 = B("mic", [["micro", "mic"], ["contract", "mic"], ":mic2", ["tenth", "mic2"], ["size", "mic2"]]);
  const b10 = B("m94", [["worst", "m94"], ["nine", "m94b"], ":m38", ":m38b", ["edge", "tenth"], ["heartburn", "tenth2"]]);
  const b11 = B("rule", [["edge", "rule"], ["works", "rule"], ":rule2", ["still", "rule2"], ["does", "rule3"]]);
  const b12 = B("hook", [["ruin", "hook"], ["result", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <H1Ladder t={t} b={b1} /> },
    { at: c("v2m"), native: true, el: (t) => <H2Months t={t} b={b2} /> },
    { at: c("seven"), native: true, el: (t) => <H3Seven t={t} b={b3} /> },
    { at: c("nine"), native: true, el: (t) => <H4Nine t={t} b={b4} /> },
    { at: c("now"), native: true, el: (t) => <H5Hole t={t} b={b5} /> },
    { at: c("scam"), native: true, el: (t) => <H6Scam t={t} b={b6} /> },
    { at: c("feel"), native: true, el: (t) => <H7Feel t={t} b={b7} /> },
    { at: c("surv"), native: true, el: (t) => <H8Size t={t} b={b8} /> },
    { at: c("mic"), native: true, el: (t) => <H9Micro t={t} b={b9} /> },
    { at: c("m94"), native: true, el: (t) => <H10Bars t={t} b={b10} /> },
    { at: c("rule"), native: true, el: (t) => <H11Rule t={t} b={b11} /> },
    { at: c("hook"), native: true, el: (t) => <H12Hook t={t} b={b12} /> },
  ]);
} };
