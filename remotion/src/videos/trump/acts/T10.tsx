// 10_why — mid CTA (dur 33.1 s). SFX hits: pros laser_zap (white/gold laser shoots right, rings+rays where it hits) · agent big_reveal (OpenHedge logo ALONE
// + mint tick ring, rings, rays) · top pop_bubble_multi (100 dots spring in, count lands on "hundred") · filter data_scan (mint scan line sweeps the dots)
// · plug layers(click) (Plug clicks right after the cue, "</>" struck on "code") · wall riser_1s(end) (rings pull the post-dots in for 1 s → "?" bursts on "Because").
// NO PostCard / Truth Social / "DJT" in this act; no code; never "done for you".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Race10, Coffee10, Bridge10, Agent10, Back10 } from "../figs/10";

const ID = "10_why";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const race = rel("race", [["speed", "race"], ["wrong", "race"], ["race", "race"], ["jane", "pros"], ["citadel", "pros"], ["measure", "pros"], ["microseconds", "pros"], "pros"]);
  const me = rel("me", [["mine", "me"], ["coffee", "me"]]);
  const br = rel("bridge", [["edge", "bridge"], ["reading", "bridge"], ["first", "bridge"], ["holding", "bridge"], ["position", "bridge"], ["before", "bridge"]]);
  const ag = rel("agent", [["company", "agent"], ["doesn", "agent"], ["race", "agent"], "top", ["hundred", "top"], "filter", "asym", ["asymmetric", "asym"], ["hard", "asym"]]);
  const [plugW] = rel("plug", [["plug", "plug"]]); const [codeW] = rel("plug", [["code", "plug"]]);
  const bk = rel("back", [["posts", "back"], "wall", ["street", "wall"], ["one", "wall"], ["name", "wall"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Race10 t={t} b={race} /> },
    { at: c("me"), native: true, el: (t) => <Coffee10 t={t} b={me} /> },
    { at: c("bridge"), native: true, el: (t) => <Bridge10 t={t} b={br} /> },
    { at: c("agent"), native: true, el: (t) => <Agent10 t={t} b={ag} /> },
    { at: c("plug"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={plugW} bCode={codeW} /> },
    { at: c("back"), native: true, el: (t) => <Back10 t={t} b={bk} /> },
  ]);
} };
