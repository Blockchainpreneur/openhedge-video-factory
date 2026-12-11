// 10_agent — mid CTA (dur 22.4 s). Wiring copied from news830 N09 (+ its figs under new names in figs/10.tsx).
// SFX: bridge gavel (giant slams + empty door slot) · oh big_reveal (OpenHedge logo ALONE + mint ring + rays) · top100 data_stream (100 abstract dots count in)
// · asym ding_reveal (5 dots → filter ring, payoff shapes) · plug click (Plug clicks on the cue; second hit on "plug it in") · back transition (committee returns).
// Logo frame: no other logo, no fund names, no code, no returns, never "done for you".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { A10Bridge, Agent10, PlugHit10, A10Back } from "../figs/10";

const ID = "10_agent";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25; const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const br = [wt("problem", 0), c("bridge2"), wt("rule", c("bridge2")), wt("out", c("bridge2")), wt("was", c("bridge2") + 1)];
  const S2 = c("oh") - L; const ag = rel(S2, [c("oh"), wt("openhedge", c("oh")), wt("founded", c("oh")), c("agent"), wt("guess", c("agent")), wt("hour", c("agent")),
    c("top100"), wt("hundred", c("top100")), wt("funds", c("top100")), c("asym"), wt("asymmetric", c("asym")), c("rules"), wt("hard", c("rules"))]);
  const P0 = c("plug") - 0.5; const code = wt("code", c("plug")) - P0; const plugW = wt("plug", c("plug2")) - P0;
  const S4 = c("back") - L; const bk = rel(S4, [c("back"), wt("back", c("back")), wt("robot", c("back"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <A10Bridge t={t} b={br} /> },
    { at: S2, native: true, el: (t) => <Agent10 t={t} b={ag} /> },
    { at: P0, native: true, el: (t) => <><Plug t={t} click={0.5} bRun={99} bCode={code} /><PlugHit10 t={t} b={[plugW]} /></> },
    { at: S4, native: true, el: (t) => <A10Back t={t} b={bk} /> },
  ]);
} };
