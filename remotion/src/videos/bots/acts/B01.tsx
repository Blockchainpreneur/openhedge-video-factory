import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Bloom, BestOne, HalfDies, Elite, Unseen, Ndq22, ChampLost, PopMade, BothTrue, Trust } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1…q9 o1…o4 loop (dur 29.8 s). A change every ~1 s; SFX: q1 boom, q2 crash, q4 pop, q8 cash, q9 riser, o4 plug.
const ID = "01_cold";
export const B01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  // all word times resolved here (never inside el); values = local s after the cue
  const q1 = { cnt: R("thirty-seven", "q1"), land: R("million", "q1"), bots: R("trading", "q1") }; // 0.52 1.50 1.94
  const q2 = { best: R("best", "q2"), lost: R("lost", "q2") }; // 0.30 1.05
  const q3 = { month: R("month", "q3"), worst: R("worst", "q3"), died: R("died", "q3") }; // 0.30 0.98 1.57
  const q4 = { ten: R("ten", "q4"), kids: R("children", "q4") }; // 0.59 1.49
  const q5 = { year: R("year", "q5"), never: R("never", "q5"), seen: R("seen", "q5") }; // 1.13 1.76 2.02
  const q6 = { ndq: R("nasdaq", "q6"), rose: R("rose", "q6"), pct: R("twenty-two", "q6") }; // 0.11 0.75 0.97
  const q7 = { lost: R("lost", "q7") }; // 0.83
  const q8 = { made: R("made", "q8") }; // 1.04
  const lp = { which: R("which", "loop"), trust: R("trust", "loop") }; // 0.34 0.93
  const o1 = { trap: R("trap", "o1") }; // 0.90
  const o2 = { luck: R("luck", "o2") }; // 1.12
  const o3 = { rec: R("record", "o3") }; // 1.42
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // 0.89 1.72
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · BOOM: swarm blooms at 0; 37,000,000 counts from "thirty-seven" and lands on "million" (holds 1.5 s); "trading bots"
    { at: 0, native: true, el: (t) => <Bloom t={t} bCnt={q1.cnt} bLand={q1.land} bBots={q1.bots} /> },
    // q2 · CRASH: swarm shakes + dims, gold #1 slams at 0; "#1 of 37,000,000" on "best"; tips coral + ↓ on "lost"
    { at: c("q2"), native: true, el: (t) => <BestOne t={t} bBest={q2.best} bLost={q2.lost} /> },
    // q3 · 12-month ring lights by "month"; worst half → coral from "worst" to "died"
    { at: c("q3"), native: true, el: (t) => <HalfDies t={t} bMonth={q3.month} bWorst={q3.worst} bDied={q3.died} /> },
    // q4 · POP: best 10% mint at 0; "10%" on "ten"; children bud on "children"
    { at: c("q4"), native: true, el: (t) => <Elite t={t} bTen={q4.ten} bKids={q4.kids} /> },
    // q5 · 2026 on "year"; padlock opens + 9 month arcs on "never"; "never seen" pill
    { at: c("q5"), native: true, el: (t) => <Unseen t={t} bYear={q5.year} bNever={q5.never} bSeen={q5.seen} /> },
    // q6 · Nasdaq logo; mint line on "rose"; +22% on "twenty-two"
    { at: c("q6"), native: true, el: (t) => <Ndq22 t={t} bNdq={q6.ndq} bRose={q6.rose} bPct={q6.pct} /> },
    // q7 · champion crown; tips coral + ↓ on "lost"
    { at: c("q7"), native: true, el: (t) => <ChampLost t={t} bLost={q7.lost} /> },
    // q8 · CASH: population floods mint at 0; "+" on "made"
    { at: c("q8"), native: true, el: (t) => <PopMade t={t} bMade={q8.made} /> },
    // q9 · RISER: champion ↓ | ? | population ↑ (all on at 0)
    { at: c("q9"), native: true, el: (t) => <BothTrue t={t} /> },
    // o1 · four promises land; focus #1 + hit on "trap"
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1.trap - 0.3 ? 0 : undefined} /><PromiseHit t={t} i={0} at={o1.trap} /></> },
    // o2 · promise #2 (the twin) + hit on "luck"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2.luck} /></> },
    // o3 · promise #3 (the champion) + hit on "record"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3.rec} /></> },
    // o4 · PLUG clicks at 0.22; mint line on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop · crown vs swarm; big "?" on "which"; rings on "trust"
    { at: c("loop"), native: true, el: (t) => <Trust t={t} bWhich={lp.which} bTrust={lp.trust} /> },
  ];
} };
