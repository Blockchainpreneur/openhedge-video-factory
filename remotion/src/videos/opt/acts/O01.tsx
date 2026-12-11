import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { TenYears, SoldOne, SameSecond, Bets, OneWins, BothLost, Gone, Wins93, Lost19, WhereQ } from "../figs/01";
// 01_cold — cues q1…q9 o1…o4 loop (dur 29.9 s). A change every ~1 s; SFX: q1 boom, q6 crash, q7 coins, q9 scratch, o4 plug.
const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const O01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  // all word times resolved here (never inside el); values = local s after the cue
  const sold = wt("sold", c("q1"));
  const q1: [number, number, number] = [R("day", "q1"), R("ten", "q1"), R("years", "q1")]; // 0.37 0.97 1.35
  const q2: [number, number, number] = [R("second", "q2"), R("bought", "q2"), R("exact", "q2")]; // 0.60 1.43 1.80
  const q3: [number, number] = [R("bets", "q3"), R("moves", "q3")]; // 0.60 1.34
  const q4: [number, number] = [R("bets", "q4"), R("won", "q4")]; // 0.67 1.05
  const q5: [number] = [R("win", "q5")]; // 0.89
  const q6: [number] = [R("lost", "q6")]; // 0.30
  const q7: [number, number, number] = [R("two", "q7"), R("thousand", "q7"), R("gone", "q7")]; // 0 1.12 2.47
  const q8: [number, number, number] = [R("wins", "q8"), R("ninety-three", "q8"), R("percent", "q8")]; // 0.67 0.89 1.49
  const o1 = R("ties", "o1"), o2 = R("trap", "o2"), o3 = R("money", "o3"), o4 = R("option", "o4");
  const lp: [number] = [R("where", "loop")];
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return ordered(ID, [
    // q1 · BOOM: decade ring of 120 month ticks sweeps; "every day"; "10" slams on "ten", "years"
    { at: 0, native: true, el: (t) => <TenYears t={t} b={q1} /> },
    // "sold an option": the GOLD seller Λ draws on
    { at: sold, native: true, el: (t) => <SoldOne t={t} /> },
    // q2 · clock hand ticks → both flash on "second"; TEAL V on "bought"; "=" on "exact"
    { at: c("q2"), native: true, el: (t) => <SameSecond t={t} b={q2} /> },
    // q3 · buyer V pulses; the price dot swings wide; "bets it moves"
    { at: c("q3"), native: true, el: (t) => <Bets t={t} who="buyer" b={q3} /> },
    // q4 · seller Λ pulses; the dot calms; "bets it won't move"
    { at: c("q4"), native: true, el: (t) => <Bets t={t} who="seller" b={q4} /> },
    // q5 · "?" between them; they pulse in turn on "win"
    { at: c("q5"), native: true, el: (t) => <OneWins t={t} b={q5} /> },
    // q6 · CRASH: both coral, sagging; "both lost"
    { at: c("q6"), native: true, el: (t) => <BothLost t={t} b={q6} /> },
    // q7 · COINS: −$212,554 counts from "two", lands on "thousand" (holds 2.1 s); dots drain from both sides; "gone"
    { at: c("q7"), native: true, el: (t) => <Gone t={t} b={q7} /> },
    // q8 · 1,951-dot field blooms; colours + 93% count on "ninety-three", lands on "percent"
    { at: c("q8"), native: true, el: (t) => <Wins93 t={t} b={q8} /> },
    // q9 · SCRATCH: the coral dots flare; −$19,942 "lost too"
    { at: c("q9"), native: true, el: (t) => <Lost19 t={t} /> },
    // o1 · four promises land; focus #1 + hit on "ties"
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1 - 0.3 ? 0 : undefined} /><PromiseHit t={t} i={0} at={o1} /></> },
    // o2 · the 93% trap + hit on "trap"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2} /></> },
    // o3 · who took the money + hit on "money"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3} /></> },
    // o4 · PLUG clicks at 0.22; mint line on "option"; </> struck (nothing to code)
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4 - 0.2} bCode={o4 + 0.3} /> },
    // loop · both bets draining into a big pulsing "?" ("where did it go?")
    { at: c("loop"), native: true, el: (t) => <WhereQ t={t} b={lp} /> },
  ]);
} };
