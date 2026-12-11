import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { LogoAt } from "../../gpt2/media";
import { BarsRing, Timeline, Graveyard, Histories, TickerS, Slip } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_data"].words;
// 04_data — cues: data bars since dead forget clean n splits s s1 miss sells tt cost go.  Hard hit (SFX): tt (warp) → the loop + rings on the cue.
const ID = "04_data";
export const Q04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const since = c("since"), dead = c("dead"), clean = c("clean"), s = c("s"), cost = c("cost"), go = c("go");
  const r = (w: string, from: number, base: number) => wt(w, from) - base;
  return [
    // data / bars · polar bar ring; counter 19,563,017 lands on "million" and holds; "daily bars" on "daily"; Nasdaq logo on "Nasdaq's"
    { at: 0, native: true, el: (t) => <><BarsRing t={t} b={[c("bars"), wt("million", c("bars")), wt("daily", c("bars"))]} />
      <LogoAt slug="nasdaq" t={t} at={wt("nasdaq", c("bars"))} x={960} y={640} h={46} /></> },
    // since · May 2018 → Oct 2026
    { at: since, native: true, el: (t) => <Timeline t={t} b={[0, r("october", since, since)]} /> },
    // dead / forget · bankrupt dots fall, delisted dots fall, gold net on "backtest", caught back on "forget"
    { at: dead, native: true, el: (t) => <Graveyard t={t} b={[r("bankrupt", dead, dead), r("delisted", dead, dead), r("backtest", c("forget"), dead), r("forget", c("forget"), dead)]} /> },
    // clean / n / splits · 17,816 lands on "sixteen"; 1,817 lands on "seventeen" (after "splits" cue); fixed check
    { at: clean, native: true, el: (t) => <Histories t={t} b={[c("n") - clean, r("sixteen", c("n"), clean), r("stock", c("n"), clean), r("one", c("splits"), clean), r("seventeen", c("splits"), clean), r("splits", c("splits"), clean), r("ownership", c("splits"), clean), r("fixed", c("splits"), clean)]} /> },
    // s … tt · ticker S: Sprint | SentinelOne; merged history; BUY phone co. / SELL cybersecurity; time-travel loop on tt (SFX)
    { at: s, native: true, el: (t) => <TickerS t={t} b={[r("s", s, s), r("sprint", s, s), r("twenty.", s, s), c("s1") - s, r("twenty-one", c("s1"), s), r("sentinelone", c("s1"), s),
      c("miss") - s, r("buys", c("miss"), s), r("phone", c("miss"), s), r("sells", c("sells"), s), r("cybersecurity", c("sells"), s), c("tt") - s, r("trading", c("tt"), s), r("time", c("tt"), s)]} /> },
    // cost · 0.2% lands on "two"; bites on "buy" and "sell"
    { at: cost, native: true, el: (t) => <Slip t={t} b={[r("zero", cost, cost), r("two", cost, cost), r("slippage", cost, cost), r("buy", cost, cost), r("sell", cost, cost)]} /> },
    // go · "Now, the test." the ladder hint + "?"
    { at: go, native: true, el: (t) => <><div style={{ position: "absolute", inset: 0, opacity: 0.4 }}><Roadmap5 t={t} step={1} /></div><QMark t={t} at={0.1} x={960} y={210} size={170} /></> },
  ];
} };
