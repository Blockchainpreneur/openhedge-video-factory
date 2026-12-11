// 08_coins — Q3 "Skill or luck?" (dur 34.9 s). Spec boundaries sit 0.15 s before hard cues.
// SFX → visual: s3 big_reveal (Ladder Q3 lit + rings) · k10 pop_bubble_multi + data_stream (1,000 dots pop, "10,000" ROLLS and lands) · guess heartbeat ("?" + pulses)
// · p88 riser_reverse→impact (LILAC charge into the dial, LuckDial slams and rolls to 88 %, the dots right of the AI light up) · sub2 drop_bass ("+" slams into a coral "−", grid dims).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F8Open, F8Fair, F8Field, F8Coin } from "../figs/08";

const ID = "08_coins";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const open = [wt("skill", 0), wt("luck", 0)];
  const f0 = c("fair") - L; const fr = (v: number) => v - f0;
  const fair = [wt("test", c("fair")), c("t1254"), wt("fifty-four", c("t1254")), wt("trades", c("t1254")), c("same"), wt("minutes", c("same")), c("same2"), wt("holding", c("same2")),
    c("coin"), wt("picks", c("coin")), wt("buy", c("coin")), wt("sell", c("coin"))].map(fr);
  const k0 = c("k10") - L; const kr = (v: number) => v - k0;
  const field = [c("k10"), wt("thousand", c("k10")), wt("times", c("k10")), c("cost"), wt("pays", c("cost")), wt("forty-five", c("cost")), c("most"), wt("lose", c("most")),
    c("guess"), wt("lands", c("guess")), c("ai"), c("p88"), wt("percent", c("p88")), wt("better", c("p88"))].map(kr);
  const n0 = c("nodata") - L; const nr = (v: number) => v - n0;
  const coin = [c("nomod"), c("beat"), wt("robot", c("beat")), c("sub"), wt("intelligence", c("sub")), wt("anything", c("sub")), c("sub2"), wt("subtracted", c("sub2")), c("hook"),
    wt("money", c("hook"))].map(nr);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3}><F8Open t={t} b={open} /></Ladder> },
    { at: f0, native: true, el: (t) => <F8Fair t={t} b={fair} /> },
    { at: k0, native: true, el: (t) => <F8Field t={t} b={field} /> },
    { at: n0, native: true, el: (t) => <F8Coin t={t} b={coin} /> },
  ]);
} };
