import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { taped } from "../figs/01";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { DayTrade, Shrink, Untouched, Moved, Pulled, LaptopQ, LoopQ } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1…q6 o1…o4 loop (dur 29.4 s). A change every ~1 s; SFX: q1 boom, q2 crash, q4 whoosh, q5 tick, o4 plug, loop riser.
const ID = "01_cold";
export const H01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  // all word times resolved here (never inside el); values = local s after the cue
  const q1 = { aug: R("fourth", "q1"), trade: R("trade", "q1"), every: R("every", "q1"), day: R("day", "q1") }; // 0.52 1.42 2.32 3.21
  const q2 = { four: R("four", "q2"), small: R("smaller", "q2"), night: R("overnight", "q2") }; // 0.67 1.38 2.28
  const q3 = { touch: R("touched", "q3"), trade: R("trade", "q3") }; // 0.26 0.86
  const q4 = { moved: R("moved", "q4"), comp: R("computers", "q4"), two: R("two", "q4"), km: R("kilometers", "q4") }; // 0.74 1.19 1.75 3.10
  const q5 = { pulled: R("pulled", "q5"), land: R("million", "q5"), btc: R("bitcoin", "q5") }; // 0.11 1.57 1.95
  const q6 = { lap: R("laptop", "q6"), take: R("take", "q6"), money: R("money", "q6") }; // 0.60 1.31 1.64
  const o1 = { free: R("free", "o1"), dies: R("dies", "o1") }; // 1.34 2.01
  const o2 = { cust: R("customer", "o2"), loses: R("loses", "o2") }; // 1.05 1.80
  const o3 = { really: R("really", "o3"), paid: R("paid", "o3") }; // 0.30 1.24
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // 1.19 2.47
  const lp = { pay: R("paying", "loop") }; // 0.91
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return taped([
    // q1 · BOOM: 24-h ring + rays at 0; "4 Aug 2026" on "fourth"; StepPair window on "trade"; daily comb lights "every" → "day"
    { at: 0, native: true, el: (t) => <DayTrade t={t} bAug={q1.aug} bTrade={q1.trade} bEvery={q1.every} bDay={q1.day} /> },
    // q2 · CRASH: shake + 2.54 bar at 0; "about 4×" on "four"; shrinks to 0.60 on "smaller"; night arc on "overnight"
    { at: c("q2"), native: true, el: (t) => <Shrink t={t} bFour={q2.four} bSmall={q2.small} bNight={q2.night} /> },
    // q3 · untouched StepPair; check ring on "touched"; "same rule" on "trade"
    { at: c("q3"), native: true, el: (t) => <Untouched t={t} bTouch={q3.touch} bTrade={q3.trade} /> },
    // q4 · WHOOSH: Hong Kong slides out at 0; arc draws from "moved"; servers on "computers"; "2,879 km" by "two thousand"; pulse on "kilometers"
    { at: c("q4"), native: true, el: (t) => <Moved t={t} bMoved={q4.moved} bComp={q4.comp} bTwo={q4.two} bKm={q4.km} /> },
    // q5 · TICK: 190,530,063 + 300,756,402 count from "pulled", land on "million" (hold 1.2 s); "almost 500 million"; Bitcoin logo on "bitcoin"
    { at: c("q5"), native: true, el: (t) => <Pulled t={t} b0={q5.pulled} bLand={q5.land} bBtc={q5.btc} /> },
    // q6 · laptop on "laptop"; mint packet on "take"; "?" on "money"
    { at: c("q6"), native: true, el: (t) => <LaptopQ t={t} bLap={q6.lap} bTake={q6.take} bMoney={q6.money} /> },
    // o1 · four promises land; focus #1 from "free", hit on "dies"
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1.free - 0.2 ? 0 : undefined} /><PromiseHit t={t} i={0} at={o1.dies} /></> },
    // o2 · promise #2 + hits at 0 and on "loses"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2.loses} /></> },
    // o3 · promise #3 + hits at 0 and on "paid"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3.paid} /></> },
    // o4 · PLUG clicks at 0.22; mint line on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop · RISER: StepPair window with a big "?" between the steps; pulse on "paying"
    { at: c("loop"), native: true, el: (t) => <LoopQ t={t} bPay={lp.pay} /> },
  ]);
} };
