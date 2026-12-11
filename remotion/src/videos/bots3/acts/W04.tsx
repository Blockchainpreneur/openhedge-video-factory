// 04_champion — Rung 2: the champion (70.5 s). Neutral gold crown until `live`; coral crash only at `live` (first coral for the champion).
// SFX: r transition, crown sparkle, bt cash, guess heartbeat, live crash, nas gauge, joke blink, breed riser, plug click, hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Gauge, Tiles } from "../figs/03";
import { Crowned, Back, Born, Resume, Fan, Both, Bridge, Agent, Funds, Asym, NoSay, BackHook } from "../figs/04";
import { Plug } from "../../exits1/figs/01";
import { Scene } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_champion"].words;
const ID = "04_champion";
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const cr = { one: R("one", "crown"), cnt: R("thirty-seven", "crown"), land: R("million", "crown"), champ: R("number", "crown") };
  const bt = { m: R("thirty-eight", "bt"), land: R("dollars", "bt") + 0.1 };
  const btt = { m: R("fourteen", "btt"), land: R("eighty-three", "btt") + 0.5 };
  const bn = { born: R("born", "born"), last: R("last", "born"), zero: R("zero", "born") };
  const gs = { nine: R("nine", "guess"), months: R("months", "guess") };
  const lv = { m: 0.05, land: R("dollars", "live") + 0.1 };
  const tw = { m: R("two", "twin", c("twin") + 0.6), land: R("ninety-three", "twin") + 0.6 };
  const ns = { at: R("rose", "nas"), land: R("percent", "nas") + 0.25, word: R("nasdaq", "nas") };
  const jk = { best: R("best", "joke"), list: R("list", "joke"), worst: R("worst", "joke"), ref: R("reference", "joke") };
  const wy = { picked: R("picked", "why") };
  const br = { breed: R("breed", "breed"), cnt: R("thirty-seven", "breed"), land: R("million", "breed"), brill: R("brilliant", "breed") };
  const bo = { avg: R("average", "both") - 0.2, champ: R("champion", "both") - 0.2, t1: R("are", "both"), t2: R("true", "both") };
  const bg = { story: R("story", "bridge"), hundred: R("hundred", "bridge"), pattern: R("pattern", "bridge") };
  const ag = { agent: R("agent", "agent"), logo: R("openhedge", "agent") - 0.2, founded: R("founded", "agent") - 0.8, star: R("follow", "agent") - 0.3, one: R("star", "agent") - 0.4 };
  const fd = { reads: R("reads", "funds"), filter: R("filters", "funds") };
  const as = { takes: R("takes", "asym"), asym: R("asymmetric", "asym") };
  const pg = { code: R("code", "plug"), click: R("in", "plug", c("plug") + 1.8) + 0.1, run: R("in", "plug", c("plug") + 1.8) + 0.3 };
  const ns2 = { agent: R("agent", "nosay"), nothing: R("nothing", "nosay") };
  const hk = { group: R("group", "hook"), lucky: R("lucky", "hook") };
  const nums = Array.from({ length: 9 }, (_, i) => gs.nine + 0.05 + i * 0.09);
  return [
    // r · TRANSITION: Ladder, rung 2 lit
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={2} /> },
    // crown · gold champion dot out of the swarm on "number one"; 37,000,000 lands on "million"; neutral gold crown rises; "#1 of 37,000,000"
    { at: c("crown"), native: true, el: (t) => <Crowned t={t} b={cr} /> },
    // bt · 2025 backtest bar counts to +$38,988, lands on "dollars" (gold, neutral)
    { at: c("bt"), native: true, el: (t) => <Back t={t} b={bt} mode="bt" /> },
    // btt · its twin: $1,483 (tiny blue bar, same scale)
    { at: c("btt"), native: true, el: (t) => <Back t={t} b={btt} mode="btt" /> },
    // born · timeline 2020→Dec 2025; champion on the last tick; EMPTY dashed ring "0 unseen months" on "zero"
    { at: c("born"), native: true, el: (t) => <Born t={t} b={bn} /> },
    // guess · nine empty "?" tiles, heartbeat
    { at: c("guess"), native: true, el: (t) => <Tiles t={t} b={gs} mode="q" at={nums} /> },
    // live · CRASH: coral bar −$3,335, shake + flash, crown falls (first coral for the champion)
    { at: c("live"), native: true, el: (t) => <Back t={t} b={lv} mode="live" /> },
    // twin · +$2,093 blue bar beside it
    { at: c("twin"), native: true, el: (t) => <Back t={t} b={tw} mode="twin" /> },
    // nas · Nasdaq ring gauge sweeps to +22%
    { at: c("nas"), native: true, el: (t) => <Gauge t={t} at={ns.at} land={ns.land} word={ns.word} lab="Nasdaq · a year" /> },
    // joke · résumé fills (#1 stamp on "list"); references line blinks empty on "reference"
    { at: c("joke"), native: true, el: (t) => <Resume t={t} b={jk} /> },
    // why · fan of trial lines, one gold on top, loop arrow "picked on judged data"
    { at: c("why"), native: true, el: (t) => <Fan t={t} b={wy} /> },
    // breed · the fan multiplies, 37,000,000 counter, the gold line brilliant on "brilliant"
    { at: c("breed"), native: true, el: (t) => <Fan t={t} b={br} breed /> },
    // both · +$5,726 average (mint) and −$3,335 champion (coral) side by side, ✓✓ on "are true"
    { at: c("both"), native: true, el: (t) => <Both t={t} b={bo} /> },
    // bridge · one dot "a story" vs a ring of 100 "a pattern"
    { at: c("bridge"), native: true, el: (t) => <Bridge t={t} b={bg} /> },
    // agent · OpenHedge logo alone on a ring of dots; one star struck out
    { at: c("agent"), native: true, el: (t) => <Agent t={t} b={ag} /> },
    // funds · 100 dots into a filter funnel (no fund logos)
    { at: c("funds"), native: true, el: (t) => <Funds t={t} b={fd} /> },
    // asym · convex payoff curve (shape only)
    { at: c("asym"), native: true, el: (t) => <Asym t={t} b={as} /> },
    // plug · plug clicks into the socket on "in"; "</>" struck on "code"
    { at: c("plug"), native: true, el: (t) => <><Scene t={t} seed={44} /><Plug t={t} click={pg.click} bRun={pg.run} bCode={pg.code} /></> },
    // nosay · two circles "experiment" and "agent" apart, "no link"
    { at: c("nosay"), native: true, el: (t) => <NoSay t={t} b={ns2} /> },
    // hook · swarm returns, "lucky?"
    { at: c("hook"), native: true, el: (t) => <BackHook t={t} b={hk} /> },
  ];
} };
