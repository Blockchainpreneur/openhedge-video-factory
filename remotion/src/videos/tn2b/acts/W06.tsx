// 06_chart (44.1 s) — the trade on a schematic chart (no prices). Three continuous figures: zoom (4-hour → 15-minute), the trade (push … next box), all-time high → flip.
// SFX: real frame draw, zoom whoosh out, fifteen whoosh in, push draw, box, t 1-2-3 ticks, break crash, would riser, no hit, inside ding, enter click, sl thud, run rise, target ding, done blocks, where/fair rings, ath, flip whoosh.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Zoom06, Trade06, Ath06 } from "../figs/06";

const ID = "06_chart";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const z = { chart: wt("chart", 0), zoom: c("zoom"), out: wt("zoom", c("zoom")), four: wt("four", c("zoom")), heading: wt("heading", c("zoom")), up: wt("up.", c("zoom")),
    fifteen: c("fifteen"), drop: wt("drop", c("fifteen")), fift: wt("fifteen", c("fifteen")), minutes: wt("minutes", c("fifteen")) };
  const P = c("push"); const L = (w: string, after: number) => wt(w, after) - P;
  const tr = { up: L("up.", P), side: c("box") - P, p: L("p.", c("box")), t1: L("one", c("t")), t2: L("two", c("t")), t3: L("three", c("t")),
    brk: c("break") - P, smash: L("smashes", c("break")), would: c("would") - P, sell: L("sell", c("would")), no: c("no") - P,
    closes: L("closes", c("inside")), inside: L("inside", c("inside")), enter: c("enter") - P, edge: L("edge", c("enter")), sl: c("sl") - P, low: L("low", c("sl")),
    run: c("run") - P, top: L("top", c("run")), target: c("target") - P, next: L("next", c("target")), done: c("done") - P, risk: L("risk", c("done")), big: L("big", c("done")), reward: L("reward", c("done")),
    where: c("where") - P, fair: L("next", c("fair")), rides: L("rides", c("fair")), fairv: L("fair", c("fair")), nextb: L("next.", c("fair")) };
  const A = c("ath"); const LA = (w: string) => wt(w, A) - A;
  const at = { all: LA("all-time"), nobox: LA("no"), above: LA("above"), measures: LA("measures"), first: LA("first"), projects: LA("projects"), forward: LA("forward"),
    one: LA("one"), flip: c("flip") - A, down: wt("down", c("flip")) - A, short: wt("short", c("flip")) - A };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Zoom06 t={t} b={z} /> },
    { at: P, native: true, el: (t) => <Trade06 t={t} b={tr} /> },
    { at: A, native: true, el: (t) => <Ath06 t={t} b={at} /> },
  ]);
} };
