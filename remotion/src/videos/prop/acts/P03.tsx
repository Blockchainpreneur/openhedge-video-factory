// 03_coin — TEST 1: a coin (dur 51.5 s). SFX: s1 big_reveal (ladder + rings), walk data_stream (path draws), hit impact_metal (limit hit + shake),
// paid cash (payout dot + "paid" slam), rand data_scan (scan line over walks), p12 pill_down ("12%" drops), p86 riser + ROLL 1.37 s ("86%" counts),
// joke pop (pill), but drop_tapestop (fields sag, commission coin drops).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Test1, Wander, Sim, Knob, TwoVol, ButReal } from "../figs/03";
const ID = "03_coin";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const L = (cue: string, from: string) => c(cue) - c(from);
  const s1: [number, number] = [c("why"), wt("coin", 0)];
  const WA = "wander";
  const wa = [R("edge", WA), R("costs", WA), L("walk", WA), L("hit", WA), L("new", WA), L("paid", WA), L("small", WA), R("fixed", WA, "small"), L("big", WA), R("wins", WA, "big")];
  const RA = "rand";
  const sim = [R("random", RA), L("nodata", RA), R("data", RA, "nodata"), R("costs", RA, "nodata")];
  const oneW = wt("one", c("one") + 0.5);
  const kn = [oneW - c("one"), wt("thing", oneW) - c("one"), L("risk", "one"), wt("day", c("risk")) - c("one")];
  const S = "s250";
  const tv = [R("two", S), L("p12", S), L("s600", S), R("six", S, "s600"), L("p86", S), L("careless", S), L("joke", S)];
  const B = "but";
  const br = [R("commissions", B), L("real", B), R("data", B, "real")];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Test1 t={t} b={s1} /> },
    { at: c(WA), native: true, el: (t) => <Wander t={t} b={wa} /> },
    { at: c(RA), native: true, el: (t) => <Sim t={t} b={sim} /> },
    { at: c("one"), native: true, el: (t) => <Knob t={t} b={kn} /> },
    { at: c(S), native: true, el: (t) => <TwoVol t={t} b={tv} /> },
    { at: c(B), native: true, el: (t) => <ButReal t={t} b={br} /> },
  ]);
} };
