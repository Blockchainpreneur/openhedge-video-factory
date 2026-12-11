// 10_agent — mid CTA (dur 22.0 s). Wiring adapted from aisystem A10 (hfpaper cues: no top100 cue → the 100 dots start on "reads").
// SFX → visual: bridge impact_soft (fund + copy rings slam at 0.03) · oh big_reveal (OpenHedge globe alone + mint rings/rays) · asym zap_link (kept dots zap into the filter)
// · plug click (exits1 Plug clicks; second hit on "plug it in") · back transition (Q5 ring returns + small "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { F10Bridge, F10Agent, F10PlugHit, F10Back } from "../figs/10";

const ID = "10_agent";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25; const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const br = [wt("problem", 0), c("bridge2"), wt("rule", c("bridge2")), wt("risk", c("bridge2")), wt("is", c("bridge2") + 1.5)];
  const S2 = c("oh") - L; const ag = rel(S2, [c("oh"), wt("openhedge", c("oh")), wt("founded", c("oh")), c("agent"), wt("reads", c("agent")), wt("hundred", c("agent")), wt("funds", c("agent")),
    c("asym"), wt("asymmetric", c("asym")), c("rules"), wt("hard", c("rules"))]);
  const P0 = c("plug") - 0.5; const code = wt("code", c("plug")) - P0; const plugW = wt("plug", c("plug2")) - P0;
  const S4 = c("back") - L; const bk = rel(S4, [c("back"), wt("back", c("back")), wt("question", c("back")), wt("five", c("back"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <F10Bridge t={t} b={br} /> },
    { at: S2, native: true, el: (t) => <F10Agent t={t} b={ag} /> },
    { at: P0, native: true, el: (t) => <><Plug t={t} click={0.5} bRun={99} bCode={code} /><F10PlugHit t={t} b={[plugW]} /></> },
    { at: S4, native: true, el: (t) => <F10Back t={t} b={bk} /> },
  ]);
} };
