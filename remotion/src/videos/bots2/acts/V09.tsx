// 09_calendar — still Upgrade 6: senses 4–6 (dur 71.5 s). SFX: r transition, fed clock, lm paper, bp pill_up, e80 ding, guess heartbeat, gone crash, hook2 riser.
// Study numbers only on cards (EXT.lm, EXT.kwg, EXT.cks). Counter-evidence (gone after 2015, retired, same moment ≠ next) gets its own hero beats. No v2 result.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder09, Fed09, Lm09, Fit09, Kwg09, Retire09, Sense09, Flow09, Same09, Bin09, Abl09, Hook09 } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_calendar"].words;
const ID = "09_calendar";
export const V09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const fe = { fed: R("fed", "fed"), b8: R("eight", "fed"), year: R("year", "fed"), sched: R("schedule", "fed") };
  const L = "lm";
  const lm = { b94: R("ninety-four", L), sp: R("sp", L), b49: [c("bp") - c(L), R("forty-nine", L)] as [number, number], h24: R("twenty-four", L), e80: R("eighty", L, c("e80")) };
  const F = "fit";
  const fi = { fifteen: R("fifteen", F), day: R("day", F), fit: R("perfect", F), guess: c("guess") - c(F) };
  const K = "kwg";
  const kw = { ext: R("extended", K), b19: R("nineteen", K), gone: c("gone") - c(K), b15: R("fifteen", K, c("gone")) };
  const jk = { famous: R("famous", "joke"), ret: R("retired", "joke") };
  const S = "sense";
  const se = { sense: R("sense", S), strat: R("strategy", S), hrs: c("hrs") - c(S), oil: c("oil") - c(S) };
  const O = "of";
  const of = { flow: R("flow", O), card: c("cks") - c(O), b50: [c("cks") - c(O) + 0.4, R("fifty", O)] as [number, number], short: R("short", O), imb: R("order-flow", O, c("imb")) };
  const sa = { same: R("same", "same"), next: R("next", "same") };
  const B = "bin";
  const bi = { crypto: R("crypto", B), bin: R("binance", B), taker: R("taker-buy", B), dl: R("download", B) };
  const A = "abl";
  const ab = { block: R("block", A), with: R("with", A), without: R("without", A) };
  const hk = { lot: R("lot", "hook"), q: c("hook2") - c("hook") };
  return [
    // r · TRANSITION: Ladder8 upgrade 6 (still)
    { at: 0, native: true, el: (t) => <Ladder09 t={t} /> },
    // fed · CLOCK: Fed logo; 8-tick year ring, "8" on "eight", meetings light to "year"; hand sweeps "on a schedule"
    { at: c("fed"), native: true, el: (t) => <Fed09 t={t} bFed={fe.fed} b8={fe.b8} bYear={fe.year} bSched={fe.sched} /> },
    // lm/bp/h24/e80 · PAPER: Lucca · Moench card; since 1994; PILL_UP "+49 bp" on "forty-nine"; 24 h window sweeps; DING "≈ 80% of annual excess returns"
    { at: c(L), native: true, el: (t) => <Lm09 t={t} b94={lm.b94} bSp={lm.sp} b49={lm.b49} bH24={lm.h24} bE80={lm.e80} /> },
    // fit/fit2/guess · 24 h window ring meets v1's 15 min – 1 day ring: "perfect fit"; HEARTBEAT "?"
    { at: c(F), native: true, el: (t) => <Fit09 t={t} bFifteen={fi.fifteen} bDay={fi.day} bFit={fi.fit} bGuess={fi.guess} /> },
    // kwg/gone · Kurov · Wolfe · Gilbert card; 1994 → 2019 axis; CRASH: after 2015 coral, "gone after 2015"
    { at: c(K), native: true, el: (t) => <Kwg09 t={t} bExt={kw.ext} b19={kw.b19} bGone={kw.gone} b15={kw.b15} /> },
    // joke · TAPESTOP: "+49 bp" walks off its card, empty dashed slot, "retired early"
    { at: c("joke"), native: true, el: (t) => <Retire09 t={t} bFamous={jk.famous} bRet={jk.ret} /> },
    // sense/hrs/oil · sense ✓ strategy ✕; "hours to Fed" countdown ring; "oil inventory days" weekly calendar
    { at: c(S), native: true, el: (t) => <Sense09 t={t} bSense={se.sense} bStrat={se.strat} bHrs={se.hrs} bOil={se.oil} /> },
    // of/cks/imb · sense 5 order flow: bid/ask ladder; Cont · Kukanov · Stoikov card 50 on "fifty"; imbalance moves price in the same moment
    { at: c(O), native: true, el: (t) => <Flow09 t={t} bFlow={of.flow} bCard={of.card} b50={of.b50} bShort={of.short} bImb={of.imb} /> },
    // same · "now" = "now"; the "next" clock struck coral — not a forecast
    { at: c("same"), native: true, el: (t) => <Same09 t={t} bSame={sa.same} bNext={sa.next} /> },
    // bin · SHUTTER: sense 6 crypto; Binance logo; taker-buy volume streams into a file; download arrow
    { at: c(B), native: true, el: (t) => <Bin09 t={t} bCrypto={bi.crypto} bBin={bi.bin} bTaker={bi.taker} bDl={bi.dl} /> },
    // abl · CLICK: sense blocks enter one at a time; A/B switch with → without (no outcome drawn)
    { at: c(A), native: true, el: (t) => <Abl09 t={t} bBlock={ab.block} bWith={ab.with} bWithout={ab.without} /> },
    // hook/hook2 · many new condition ticks around v1's 136-tick ring; RISER → "?"
    { at: c("hook"), native: true, el: (t) => <Hook09 t={t} bLot={hk.lot} bQ={hk.q} /> },
  ];
} };
