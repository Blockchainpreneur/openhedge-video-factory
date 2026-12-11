import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5, QMark } from "../story";
import { SRC } from "../data";
import { Guess05, Rings05, Flat05, Half05, Lev05, Same05, Tie05, Falls05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_nothing"].words;
// 05_nothing — cues: t2 guess buy sleep hold strat gold g53 skill fair lev same r328 r335 tie fall h427 s277 stops worth but.
// SFX hits: hold (cash → the gold Nasdaq arc + counter start), tie (scratch → "≈" + the two arcs merge).
const ID = "05_nothing";
export const B05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const guess = c("guess"), buy = c("buy"), sleep = c("sleep"), hold = c("hold"), strat = c("strat"), gold = c("gold"), g53 = c("g53"), skill = c("skill");
  const fair = c("fair"), lev = c("lev"), same = c("same"), r328 = c("r328"), r335 = c("r335"), tie = c("tie"), fall = c("fall"), h427 = c("h427"), s277 = c("s277");
  const stops = c("stops"), worth = c("worth"), but = c("but");
  return [
    // t2 · the ladder, test 2 lit
    { at: 0, native: true, el: (t) => <Tests5 t={t} step={2} /> },
    // guess · "?" between hold and strategy; buy · one Nasdaq contract; january → Jan 2020; sleep → flat timeline, no trades
    { at: guess, native: true, el: (t) => <Guess05 t={t} b={[wt("nasdaq", buy) - guess, wt("january", buy) - guess, sleep - guess]} /> },
    // hold · Nasdaq: +$510,924 (lands on "twenty-four") vs strat +$213,617 (lands on "seventeen")
    { at: hold, native: true, el: (t) => <Rings05 t={t} market="Nasdaq" hold={SRC.hold.nqHold} strat={SRC.hold.nqStrat}
      b={[wt("five", hold) - hold, wt("twenty-four", hold) - hold, wt("two", strat) - hold, wt("seventeen", strat) - hold]} /> },
    // gold · +$334,927 (lands on "thousand") vs +$53,403 (lands on "thousand" after g53), same angular scale as Nasdaq
    { at: gold, native: true, el: (t) => <Rings05 t={t} market="Gold" mk={wt("gold", gold) - gold} hold={SRC.hold.goldHold} strat={SRC.hold.goldStrat}
      b={[wt("three", gold) - gold, wt("thousand", gold) - gold, wt("fifty-three", g53) - gold, wt("thousand", g53) - gold]} /> },
    // skill · a perfectly flat line with a gold crown; priced · "$"
    { at: skill, native: true, el: (t) => <Flat05 t={t} b={[wt("skill", skill) - skill, wt("priced", skill) - skill]} /> },
    // fair · 51 of 100 ticks lit, lands on "half"
    { at: fair, native: true, el: (t) => <Half05 t={t} b={[wt("market", fair) - fair, wt("half", fair) - fair]} /> },
    // lev · the money (one turn) → positions → 1.13× lands on "three"
    { at: lev, native: true, el: (t) => <Lev05 t={t} b={[wt("account", lev) - lev, wt("positions", lev) - lev, wt("three", lev) - lev]} /> },
    // same · four equal parts, same leverage, never touched
    { at: same, native: true, el: (t) => <Same05 t={t} b={[wt("four", same) - same, wt("equal", same) - same, wt("leverage", same) - same, wt("never", same) - same]} /> },
    // r328 · 32.8 % (lands "eight") vs r335 · 33.5 % (lands "five") → tie · "≈"
    { at: r328, native: true, el: (t) => <Tie05 t={t} b={[0, wt("eight", r328) - r328, wt("thirty-three", r335) - r328, wt("five", r335) - r328, tie - r328]} /> },
    // fall · the two falls: −42.7 % on "forty-two", −27.7 % on "twenty-seven"; stops → saved area; crashes; worth → check
    { at: fall, native: true, el: (t) => <Falls05 t={t} b={[wt("fall", fall) - fall - 0.4, wt("forty-two", h427) - fall, s277 - fall, wt("twenty-seven", s277) - fall,
      wt("stops", stops) - fall, wt("crashes", stops) - fall, wt("worth", worth) - fall]} /> },
    // but · is it skill? "?"
    { at: but, native: true, el: (t) => <QMark t={t} /> },
  ];
} };
