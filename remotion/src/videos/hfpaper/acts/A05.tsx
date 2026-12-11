// 05_test — Q3 "Every deal" (dur 44.7 s). Spec boundaries sit 0.15 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: q transition (Ladder Q3 lit + TEAL rings) · k4212b ROLL 1.2 s → 4,212 (lattice fills 1 cell = 1 deal, ring closes) + impact halo · pp pill_up (GOLD arc 3,577 + value)
// · rdo pill_up (TEAL arc 635 + value) · slip pill_down (−0.25% drops + shake + coral rings) · k915 ROLL 1.0 s → 915 on a 915-tick ring + ding halo
// · guess3 riser→end (peach charge converges into the fan origin, rings on the hit) · then up / flat / down light white in turn; "?" from guess.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F5Open, F5Filings, F5Rule, F5Guess } from "../figs/05";

const ID = "05_test";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const open = [c("q2"), wt("every", c("q2")), c("q2b"), wt("famous", c("q2b"))];
  const S2 = c("sec") - L;
  const fil = rel(S2, [c("sec"), wt("public", c("sec")), c("sec2"), wt("file", c("sec2")), wt("s", wt("with", c("sec2"))), c("k4212"), wt("filings", c("k4212")), c("k4212b"),
    c("pp"), wt("placements", c("pp")), c("rdo"), wt("offerings", c("rdo"))]);
  const S3 = c("rule") - L;
  const rule = rel(S3, [c("rule"), wt("dumb", c("rule")), c("r1"), wt("filed", c("r1")), c("r2"), wt("open", c("r2")), c("r3"), wt("twenty", c("r3")), c("r4"),
    c("cost"), wt("pays", c("cost")), c("slip"), c("slip2"), c("borrow"), wt("borrow", c("borrow") + 0.5), wt("year", c("borrow"))]);
  const S4 = c("k915") - L;
  const guess = rel(S4, [c("k915"), wt("total", c("k915")), wt("nine", c("k915")), wt("trades", c("k915")), c("guess"), wt("show", c("guess")), c("guess2"),
    wt("average", c("guess2")), wt("twenty", c("guess2")), c("guess3"), wt("up", c("guess3")), wt("flat", c("guess3")), wt("down", c("guess3"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3}><F5Open t={t} b={open} /></Ladder> },
    { at: S2, native: true, el: (t) => <F5Filings t={t} b={fil} /> },
    { at: S3, native: true, el: (t) => <F5Rule t={t} b={rule} /> },
    { at: S4, native: true, el: (t) => <F5Guess t={t} b={guess} /> },
  ]);
} };
