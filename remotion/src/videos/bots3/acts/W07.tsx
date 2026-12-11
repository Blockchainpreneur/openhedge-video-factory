// 07_estimates — Rung 5 "What to expect" (65.6 s). EVERYTHING is an estimate: ranges only (Band7), ESTIMATE tag on every band figure, 0–34% dashed + empty slot,
// the REAL 9-month card in its own panel. SFX cues: r transition, label stamp, how flow, e1 tick, range scan, zero ping, e2, e3, nopub, hon, why strike, cmp, less, hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Label7, How7, E1_07, E23_07, Hon07, Why07, Cmp07, Hook07 } from "../figs/07";

const ID = "07_estimates";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const lb = { est: R("estimate.", "label"), desk: R("desk", "label"), calc: R("calculation", "label"), no: R("no", "label"), run: R("run", "label") };
  const hw = { take: R("take", "how"), earned: R("earned", "how"), assume: R("assume", "how"), decays: R("decays", "how"), weigh: R("weigh", "how"), noisy: R("noisy", "how"), nine: R("nine", "how") };
  const e1 = { est: R("estimated", "e1"), avg: R("average", "e1"), twin: R("twin", "e1"), mid: R("nineteen", "e1"), hund: R("hundred", "e1"), year: R("year", "e1"),
    range: c("range") - c("e1"), zero0: wt("zero", c("range")) - c("e1"), to: wt("to", wt("zero", c("range"))) - c("e1"), land: wt("hundred", wt("thirty-three", c("range"))) - c("e1"),
    yes: c("zero") - c("e1"), zero: wt("zero", c("zero")) - c("e1") };
  const E = c("e2");
  const e23 = { six: wt("six", E) - E, senses: wt("senses", E) - E, est2: wt("estimated", E) - E, z2: wt("zero", wt("between", E)) - E, bw2: wt("and", wt("zero", wt("between", E))) - E,
    f2: wt("five", wt("between", E)) - E, land2: wt("five", wt("between", E)) - E + 0.0, third: c("e3") - E, trading: wt("trading", c("e3")) - E, fewer: wt("fewer", c("e3")) - E,
    closes: wt("closes", c("e3")) - E, reopens: wt("reopens", c("e3")) - E, est3: wt("estimated", c("e3")) - E, z3: wt("zero", wt("between", c("e3"))) - E,
    bw3: wt("and", wt("zero", wt("between", c("e3")))) - E, land3: wt("thirty-four", c("e3")) - E, middle: wt("middle", c("e3")) - E, nopub: c("nopub") - E,
    depends: wt("depends", c("nopub")) - E, pub: wt("published", c("nopub")) - E };
  // the % bands grow between the word before the number and the number itself (lands exactly on the spoken word)
  e23.bw2 = e23.land2 - 0.7; e23.bw3 = e23.land3 - 0.7; e23.land2 += 0.3; e23.f2 = e23.land2 + 0.1;
  const hn = { ranges: R("ranges", "hon"), not: R("not", "hon"), results: R("results.", "hon"), valid: R("validate", "hon"), nothing: R("nothing", "hon"), oh: R("openhedge", "hon") };
  const wy = { why: R("why", "why"), single: R("single", "why"), number: R("number", "why"), look: R("look", "why"), isnt: R("isnt", "why") };
  const cp = { cmp: 0, y26: R("twenty", "cmp"), nine: R("nine", "cmp"), five: R("five", "cmp"), land: R("dollars", "cmp"), less: c("less") - c("cmp"), much: R("much", "cmp", c("less")) };
  const hk = [R("one,", "hook"), R("a", "hook", wt("one,", c("hook"))), R("all", "hook")] as [number, number, number];
  hk[1] = R("hundred,", "hook");
  return [
    // r · TRANSITION: Rung 5 of 5
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={5} /> },
    // label · STAMP: ESTIMATE slams on "estimate"; calculator on "desk"; the struck bot on "no bot was run"
    { at: c("label"), native: true, el: (t) => <Label7 t={t} b={lb} /> },
    // how · earned → decays → noisy (+ nine months)
    { at: c("how"), native: true, el: (t) => <How7 t={t} b={hw} /> },
    // e1/range/zero · the $/year range: mid tick on "nineteen hundred", band grows to $3,300 on "thirty-three hundred", "zero is possible"
    { at: c("e1"), native: true, el: (t) => <E1_07 t={t} b={e1} /> },
    // e2/e3/nopub · one shared % axis: 0–5% (six senses), 0–34% DASHED, the EMPTY "trade counts: not published" slot
    { at: c("e2"), native: true, el: (t) => <E23_07 t={t} b={e23} /> },
    // hon · ranges · not results · validates nothing (OpenHedge mark alone, check struck out)
    { at: c("hon"), native: true, el: (t) => <Hon07 t={t} b={hn} /> },
    // why · ghost single bar struck out beside the band
    { at: c("why"), native: true, el: (t) => <Why07 t={t} b={wy} /> },
    // cmp/less · the separate REAL card $5,726 (lands on "dollars"); tapering arrow toward the ranges "much less"
    { at: c("cmp"), native: true, el: (t) => <Cmp07 t={t} b={cp} /> },
    // hook · RISER: 1 · 100 · ALL + "?"
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={hk} /> },
  ];
} };
