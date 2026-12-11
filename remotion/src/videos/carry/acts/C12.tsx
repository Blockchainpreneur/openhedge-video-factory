import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Sieve, Dipole, Sankey, OrderBook, PatternGone, NoForecast, CrowdHeat, Boltzmann, Settled, OneNumber, RentClock, TbillGauge, NowRace, ExNet, CrossSpread, RiskPriced, GreedyRebuilt } from "../figs/12";
import { LikeFollow } from "../../gpt2/figs/A13";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["12_works"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 12_works — cues: what found pays here provide jane spread pattern predict high low question check rent today tbill below eth hl hleth part2 ten exch cross risk fixed like
export const C12: Act = { id: "12_works", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  return [
    { at: 0, native: true, el: (t) => <Sieve t={t} bF={c("found")} /> },
    { at: c("pays"), native: true, el: (t) => <Dipole t={t} bS={r("pays", "someone")} bP={r("pays", "paying")} bY={r("pays", "you")} /> },
    { at: c("here"), native: true, el: (t) => <Sankey t={t} bB={r("here", "borrow")} bP={c("provide") - c("here")} /> },
    { at: c("jane"), native: true, el: (t) => <OrderBook t={t} bJ={r("jane", "jane")} bS={c("spread") - c("jane")} bN={wt("now", c("spread")) - c("jane")} bP={wt("pay", c("spread")) - c("jane")} /> },
    { at: c("pattern"), native: true, el: (t) => <PatternGone t={t} bD={r("pattern", "chart")} /> },
    { at: c("predict"), native: true, el: (t) => <NoForecast t={t} bP={r("predict", "predict")} /> },
    { at: c("high"), native: true, el: (t) => <CrowdHeat t={t} bE={r("high", "euphoric")} b21={r("high", "twenty")} /> },
    { at: c("low"), native: true, el: (t) => <Boltzmann t={t} bS={r("low", "sober")} bN={r("low", "now")} /> },
    { at: c("question"), native: true, el: (t) => <Settled t={t} bA={r("question", "isn't")} /> },
    { at: c("check"), native: true, el: (t) => <OneNumber t={t} bN={r("check", "one")} bR={c("rent") - c("check") + 0.35} bT={wt("t-bills", c("rent")) - c("check")} /> },
    { at: c("today"), native: true, el: (t) => <RentClock t={t} bB={r("today", "bitcoin")} bD={r("today", "thirty")} bV={r("today", "three")} bY={r("today", "year")} /> },
    { at: c("tbill"), native: true, el: (t) => <TbillGauge t={t} bT={r("tbill", "t-bill")} bV={r("tbill", "four")} bB={c("below") - c("tbill")} /> },
    { at: c("eth"), native: true, el: (t) => <NowRace t={t} b1={r("eth", "four")} bH={c("hl") - c("eth")} b2={wt("eight", c("hl")) - c("eth")} b3={wt("nine", c("hleth")) - c("eth")} /> },
    { at: c("part2"), native: true, el: (t) => <ExNet t={t} bP={r("part2", "part")} bT={wt("ten", c("ten")) - c("part2")} bE={c("exch") - c("part2")} bH={wt("hour", c("exch")) - c("part2")} /> },
    { at: c("cross"), native: true, el: (t) => <CrossSpread t={t} bA={r("cross", "against")} bH={r("cross", "hyperliquid")} /> },
    { at: c("risk"), native: true, el: (t) => <RiskPriced t={t} bR={r("risk", "risk")} bP={r("risk", "priced")} /> },
    { at: c("fixed"), native: true, el: (t) => <GreedyRebuilt t={t} bR={r("fixed", "rebuilt")} bS={r("fixed", "survives")} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.55} bF={wt("follow", c("like")) - c("like") + 0.3} /> },
  ];
} };
