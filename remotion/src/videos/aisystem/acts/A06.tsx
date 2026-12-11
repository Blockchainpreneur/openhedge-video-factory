// 06_test — Q1 "Machine vs coin" (dur 80.6 s). Spec boundaries sit 0.15 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: s1 big_reveal (Ladder Q1 lit + LILAC rings) · m33 ROLL 1.3 s "+$33,890" (bar grows to scale, lands, halo, holds) · a4v pill_down ("−$11,425" drops,
// sliver turns coral) · post riser→end (white charge into the 1:18 pm anchor, Truth Social logo + "90-day pause") · vert crash (dashed path jumps, rings, shake)
// · a9v heavy ("−$27,515" slams + coral rings) · to glitch_down (bar rolls +$33,890 → −$43,180, shake, chips pass coral) · aiv slam (AI bar −$145,575 + rings + shake)
// · coinl coin_single + ding (the Coin rolls in front of the AI bar, LILAC ring + "lost to a coin").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F6Open, F6Jan, F6Apr, F6Apr9, F6Nine, F6Bars } from "../figs/06";

const ID = "06_test";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const open = [wt("machine", 0), wt("versus", 0), wt("coin", 2)];
  const j0 = c("jan") - L; const jr = (v: number) => v - j0;
  const jan = [wt("twenty-five", c("jan")), c("jan2"), wt("begins", c("jan2")), c("up"), c("up2"), c("mar"), c("m33"), wt("dollars", c("m33")), c("one")].map(jr);
  const a0 = c("apr") - L; const ar = (v: number) => v - a0;
  const apr = [c("tar"), c("a4"), c("conf"), wt("confident", c("conf")), wt("buy", c("conf")), c("top"), wt("percent", c("top")), c("a4v"), wt("thousand", c("a4v")), wt("twenty-five", c("a4v"))].map(ar);
  const n0 = c("a9") - L; const nr = (v: number) => v - n0;
  const a9 = [wt("ninth", c("a9")), c("a9b"), c("short"), wt("sells", c("short")), wt("nasdaq", c("short")), c("min17"), c("post"), wt("posted", c("post")), c("vert"),
    wt("vertical", c("vert")), c("hour"), c("hour2"), c("a9v"), wt("dollars", c("a9v"))].map(nr);
  const d0 = c("nine") - L; const dr = (v: number) => v - d0;
  const nine = [wt("trading", c("nine")), c("from"), wt("plus", c("from")), c("to"), wt("minus", c("to")), wt("eighty", c("to"))].map(dr);
  const f0 = c("full") - L; const fr = (v: number) => v - f0;
  const bars = [wt("months", c("full")), c("coin"), c("coinv"), c("rule"), c("rulev"), wt("fifteen", c("rulev")), c("ai"), c("aiv"), wt("five", c("aiv")), wt("dollars", c("aiv")),
    c("car"), wt("fire", c("car")), wt("slowly", c("car")), wt("documentation", c("car")), c("all"), wt("lost", c("all")), c("but"), wt("didn", c("but")), c("coinl"),
    wt("thousand", c("coinv")), wt("thousand", c("rulev")), wt("thousand", c("aiv")), wt("five", c("coinv"))].map(fr);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}><F6Open t={t} b={open} /></Ladder> },
    { at: j0, native: true, el: (t) => <F6Jan t={t} b={jan} /> },
    { at: a0, native: true, el: (t) => <F6Apr t={t} b={apr} /> },
    { at: n0, native: true, el: (t) => <F6Apr9 t={t} b={a9} /> },
    { at: d0, native: true, el: (t) => <F6Nine t={t} b={nine} /> },
    { at: f0, native: true, el: (t) => <F6Bars t={t} b={bars} /> },
  ]);
} };
