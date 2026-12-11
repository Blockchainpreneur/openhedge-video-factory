// 07_models — Q2 "Which brain?" (dur 47.7 s). Spec boundaries sit 0.15 s before hard cues.
// SFX → visual: s2 big_reveal (Ladder Q2 lit + GOLD rings) · guess tension_pulse (version slots turn "?", big "?" pulses) · l995 pill_up (mint bar + "+$9,995" rises, rings)
// · t86 pill_down (trees bar + "−$86,075") · g145 pill_down (giant bar −$145,575, coral rings + shake) · dead stamp ("DEAD LAST" slams).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F7Open, F7Kept, F7Bars, F7Slope } from "../figs/07";

const ID = "07_models";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const open = [wt("bad", 0), wt("brain", 0)];
  const k0 = c("kept") - L; const kr = (v: number) => v - k0;
  const kept = [wt("every", c("kept")), wt("version", c("kept")), c("guess"), wt("money", c("guess"))].map(kr);
  const b0 = c("lin") - L; const br = (v: number) => v - b0;
  const bars = [c("lin2"), wt("linear", c("lin2")), c("lin3"), wt("average", c("lin3")), wt("pr", c("lin3")), c("only"), c("l995"), c("tree"), c("t86"), c("mk"), c("t79"),
    c("md"), c("t37"), c("gi"), wt("champion", c("gi")), c("g145"), c("com"), wt("judge", c("com")), c("c154"), c("dead"),
    ...["l995", "t86", "t79", "t37", "g145", "c154"].map((k) => wt("thousand", c(k))),
    ...([["l995", "ninety-five"], ["t86", "seventy-five"], ["t79", "forty"], ["t37", "fifty"], ["g145", "seventy-five"], ["c154", "sixty"]] as const).map(([k, w]) => wt(w, c(k)))].map(br);
  const s0 = c("more") - L; const sr = (v: number) => v - s0;
  const slope = [wt("brain", c("more")), wt("gave", c("more")), c("conf"), wt("confidently", c("conf")), wt("lost", c("conf")), c("hook"), wt("unlucky", c("hook"))].map(sr);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2}><F7Open t={t} b={open} /></Ladder> },
    { at: k0, native: true, el: (t) => <F7Kept t={t} b={kept} /> },
    { at: b0, native: true, el: (t) => <F7Bars t={t} b={bars} /> },
    { at: s0, native: true, el: (t) => <F7Slope t={t} b={slope} /> },
  ]);
} };
