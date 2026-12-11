// 04_rule — Rung 2: the rule he never breaks (74.8 s). Ladder5 step 2, stop/hand, oil crash, −$37.63, $49,630 (ESTIMATE), stop first then size, OpenHedge logo alone (mid CTA), plug.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Scene } from "../kit";
import { Rule, Sick, Red, Oil, Cheap, Bought, Brk, Closed, Apr, Calc, Planned, Order, Bridge, Agent, RuleHook } from "../figs/04";

const ID = "04_rule";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const ru = { never: R("never", "rule"), move: R("move", "rule"), room: R("room", "rule") };
  const sk = { nears: R("nears", "sick"), push: R("push", "sick") };
  const rd = { moment: R("moment", "red"), profit: R("profitable", "red") };
  const oi = { covid: R("covid", "oil"), crash: R("crash", "oil"), twelve: R("twelve", "oil"), thirteen: R("thirteen", "oil") };
  const ch = { cost: R("cost", "cheap"), ten: R("ten", "cheap"), times: R("times", "cheap"), years: R("years", "cheap"), back: R("back", "cheap") };
  const bo = { twelve: R("twelve", "bought"), ten: R("ten", "bought"), eight: R("eight", "bought"), five: R("five", "bought"), again: R("again", "bought") };
  const bk = { breaking: R("breaking", "brk"), rules: R("rules", "brk") };
  const pg = { asked: R("asked", "plug"), real: R("real", "plug"), closed: R("closed", "plug"), same: R("same", "plug"), day: R("day", "plug") };
  const ap = { april: R("april", "apr"), settled: R("settled", "apr"), may: R("may", "apr"), minus: R("minus", "apr"), cents: R("cents", "apr") };
  const ca = { thousand: R("thousand", "calc"), est: R("estimated", "calc") - 0.4, bought: R("bought", "calc"), fifty: R("fifty", "calc"), dollars: R("dollars", "calc"), per: R("per", "calc") };
  const pl = { planned: R("planned", "planned"), few: R("few", "planned") };
  const od = { stop: R("stop", "order"), structure: R("structure", "order"), sizes: R("sizes", "order"), fit: R("fit", "order") };
  const bg = { without: R("without", "bridge"), rule: R("rule", "bridge") };
  const ag = { logo: Math.max(0.2, R("openhedge", "agent") - 0.1), lev: R("leveraged", "agent"), ninety: R("ninety-day", "agent"), out: R("out", "agent"), back: R("back", "agent"), in_: R("in", "agent", c("agent") + 6.5), volume: R("volume", "agent"), vola: R("volatility", "agent") };
  const p2 = { code: R("code", "plug2"), click: R("in", "plug2", c("plug2") + 1.5) + 0.1 };
  const hk = { fixed: R("fixed", "hook"), how: R("how", "hook"), entry: R("entry", "hook") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={2} /> },
    // rule · the nervous hand pushes the stop away; it snaps back with a lock
    { at: c("rule"), native: true, el: (t) => <Rule t={t} b={ru} /> },
    // sick · price drifts to the stop, it trembles
    { at: c("sick"), native: true, el: (t) => <Sick t={t} b={sk} /> },
    // red · red flag, profit curve flattens
    { at: c("red"), native: true, el: (t) => <Red t={t} b={rd} /> },
    // oil · barrel, crash, $12 / $13 counters
    { at: c("oil"), native: true, el: (t) => <Oil t={t} b={oi} /> },
    // cheap · short $12 bar vs tall dashed ghost (10x)
    { at: c("cheap"), native: true, el: (t) => <Cheap t={t} b={ch} /> },
    // bought · four buys $12, $10, $8, $5
    { at: c("bought"), native: true, el: (t) => <Bought t={t} b={bo} /> },
    // brk · four rules struck out
    { at: c("brk"), native: true, el: (t) => <Brk t={t} b={bk} /> },
    // plug · the switch goes off, dots vanish, closed the same day
    { at: c("plug"), native: true, el: (t) => <Closed t={t} b={pg} /> },
    // apr · plunge through $0 to −$37.63 (coral only here)
    { at: c("apr"), native: true, el: (t) => <Apr t={t} b={ap} /> },
    // calc · 1 contract = 1,000 barrels → $49,630 (ESTIMATE tag)
    { at: c("calc"), native: true, el: (t) => <Calc t={t} b={ca} /> },
    // planned · dashed small bar next to the big one
    { at: c("planned"), native: true, el: (t) => <Planned t={t} b={pl} /> },
    // order · 1 stop, 2 size
    { at: c("order"), native: true, el: (t) => <Order t={t} b={od} /> },
    // bridge · leverage dial clamped by a rule ring
    { at: c("bridge"), native: true, el: (t) => <Bridge t={t} b={bg} /> },
    // agent · OpenHedge logo ALONE + 90-day average rule on a leveraged S&P 500 (mid CTA, no code)
    { at: c("agent"), native: true, el: (t) => <Agent t={t} b={ag} /> },
    // plug2 · plug clicks in; "</>" struck out
    { at: c("plug2"), native: true, el: (t) => <><Scene t={t} seed={96} /><Plug t={t} click={p2.click} bRun={p2.click + 0.2} bCode={p2.code + 0.1} /></> },
    // hook · box + entry arrow + "?"
    { at: c("hook"), native: true, el: (t) => <RuleHook t={t} b={hk} /> },
  ]);
} };
