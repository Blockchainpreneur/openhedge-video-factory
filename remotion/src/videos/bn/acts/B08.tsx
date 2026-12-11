import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5, QMark } from "../story";
import { DayClock, SwapFee, Cfd5pm, CoFounder, FlatHold, Futures, Ten10, AcctDay, Fills, Window, BreakEven, Broker, PropQ } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_day"].words;
// 08_day — cues: t4 close back why swap cfd cof detail flat night lunch fut worse acct d161 d50 two fills spread window paid sells be broker prop.
// SFX: close (tick → the 4:30 mark lands), d161 (crash → 16.1% lands). One 24-h New York clock ring carries the act.
const ID = "08_day";
export const B08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const close = c("close"), back = c("back"), why = c("why"), swap = c("swap"), cfd = c("cfd"), cof = c("cof"), detail = c("detail"), flat = c("flat"), night = c("night"), lunch = c("lunch");
  const fut = c("fut"), worse = c("worse"), acct = c("acct"), d161 = c("d161"), d50 = c("d50"), two = c("two"), fills = c("fills"), spread = c("spread"), window = c("window"), paid = c("paid"), sells = c("sells");
  const be = c("be"), broker = c("broker"), prop = c("prop");
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  const dt = wt("day-trading", 0); // TEST 4 OF 5 holds ~1.35 s, then the clock draws
  return [
    // t4 · TEST 4 OF 5
    { at: 0, native: true, el: (t) => <Tests5 t={t} step={4} /> },
    // close / back / why · 4:30 pm sell → 6:00 pm buy back, the 90-min gap, "price > stop", "?"
    { at: dt, native: true, el: (t) => <DayClock t={t} b={[close - dt, L("four", close, dt), L("new", close, dt), L("six", back, dt), L("stop.", back, dt), why - dt]} /> },
    // swap · Revelio: ≈ $500,000 lands on "million", 11 year-arcs eaten
    { at: swap, native: true, el: (t) => <SwapFee t={t} b={[L("swap", swap, swap), L("million", swap, swap), L("eleven", swap, swap)]} /> },
    // cfd · CFD broker, "%" interest, every position, 5 pm tick
    { at: cfd, native: true, el: (t) => <Cfd5pm t={t} b={[L("interest", cfd, cfd), L("every", cfd, cfd), L("five", cfd, cfd)]} /> },
    // cof · "fee" struck → co-founder vesica
    { at: cof, native: true, el: (t) => <CoFounder t={t} b={[L("size", cof, cof), L("fee.", cof, cof), L("co-founder", cof, cof)]} /> },
    // detail / flat / night / lunch · 90 min flat vs 22.5 h hold; "day trading" struck; "lunch break"
    { at: detail, native: true, el: (t) => <FlatHold t={t} b={[L("flat", flat, detail), L("half", flat, detail), L("hold", night, detail), L("night", night, detail), lunch - detail, L("trading.", lunch, detail), L("lunch", lunch, detail)]} /> },
    // fut · futures: no swap, financing in the price
    { at: fut, native: true, el: (t) => <Futures t={t} b={[L("futures", fut, fut), L("no", fut, fut), L("financing", fut, fut), L("price.", fut, fut)]} /> },
    // worse · 10 markets crossed, 10 / 10
    { at: worse, native: true, el: (t) => <Ten10 t={t} b={[L("worse", worse, worse), L("ten", worse, worse)]} /> },
    // acct / d161 / d50 · 33.5% → 16.1%, drawdown −50%
    { at: acct, native: true, el: (t) => <AcctDay t={t} b={[L("thirty-three", acct, acct), d161 - acct + 0.3, L("drawdown", d50, acct), L("fifty", d50, acct)]} /> },
    // two / fills / spread · "2" → Bitcoin 1,358 vs 67 fills, every fill pays the spread
    { at: two, native: true, el: (t) => <Fills t={t} b={[L("bitcoin", fills, two), L("fills", fills, two), L("fifty-eight", fills, two), L("sixty-seven", fills, two), L("every", spread, two), L("spread.", spread, two)]} /> },
    // window / paid / sells · the wrong 90 minutes lit gold; gold + Bitcoin rose there beyond chance; it sells right before
    { at: window, native: true, el: (t) => <Window t={t} b={[L("skips", window, window), L("wrong", window, window), L("ninety", window, window), L("gold", paid, window), L("bitcoin", paid, window), L("up", paid, window), L("chance", paid, window), L("sells", sells, window), L("paid.", sells, window)]} /> },
    // be · break-even ≈ 17%/yr
    { at: be, native: true, el: (t) => <BreakEven t={t} b={[L("day", be, be), L("holding", be, be), L("five", be, be), L("cost", be, be), L("seventeen", be, be)]} /> },
    // broker · broker ≠ strategy
    { at: broker, native: true, el: (t) => <Broker t={t} b={[L("broker,", broker, broker), L("strategy.", broker, broker)]} /> },
    // prop · one more reason → "prop firms" + "?"
    { at: prop, native: true, el: (t) => <><PropQ t={t} b={[L("one", prop, prop), L("prop", prop, prop)]} /><QMark t={t} at={L("prop", prop, prop) - 0.3} x={960} y={450} size={300} /></> },
  ];
} };
