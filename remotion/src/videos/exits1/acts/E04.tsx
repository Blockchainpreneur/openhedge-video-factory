import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { RuleVsDie, HoldShuffle, Spokes152, Nine, ThumbHalf, TooPerfect, Dating, PlaceboEnd } from "../figs/04";
// 04_v1 — cues: q1 v1 shuf sellr guess res nine late thumb vind nerv date placebo. Hits: res (ding → counter 108 + burst), placebo (riser → capsule burst + "?").
const ID = "04_v1";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const E04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const ex = wt("exit", 0), v1 = c("v1"), g = c("guess"), n = c("nine"), th = c("thumb"), nv = c("nerv"), d = c("date"), p = c("placebo");
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={1} /> },
    { at: ex, native: true, el: (t) => <RuleVsDie t={t} b={[wt("random", ex) - ex]} /> },
    { at: v1, native: true, el: (t) => <HoldShuffle t={t} b={[wt("holding", v1) - v1, c("shuf") - v1, c("sellr") + 0.2 - v1, wt("random", c("sellr")) - v1]} /> },
    { at: g, native: true, el: (t) => <Spokes152 t={t} b={[wt("hundred", g) - g, c("res") - g]} /> },
    { at: n, native: true, el: (t) => <Nine t={t} b={[wt("significance", n) - n, c("late") - n, wt("twenty-three", c("late")) - n]} /> },
    { at: th, native: true, el: (t) => <ThumbHalf t={t} b={[wt("half", th) - th, c("vind") - th, wt("vindicated", c("vind")) - th]} /> },
    { at: nv, native: true, el: (t) => <TooPerfect t={t} b={[wt("good", nv) - nv, wt("nervous", nv) - nv]} /> },
    { at: d, native: true, el: (t) => <Dating t={t} b={[wt("profile", d) - d, wt("only", d) - d, wt("flattering", d) - d]} /> },
    { at: p, native: true, el: (t) => <PlaceboEnd t={t} b={[wt("uploading", p) - p, wt("gave", p) - p, wt("placebo", p) - p]} /> },
  ];
} };
