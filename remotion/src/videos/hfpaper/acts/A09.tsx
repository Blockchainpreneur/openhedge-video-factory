// 09_catch — Q5 "Can you actually copy it?" (dur 51.1 s). Ladder step 5 at the start. Spec boundaries 0.15–0.2 s before hard cues.
// SFX → visual: q transition (Ladder Q5 + peach rings at 0.03) · zcar / vvos pill_up (coral spikes shoot up, +214% / +213% count and hold) · twenty impact_heavy
// (20-day clock slams, shake) · fund transition (split screen: fund | you).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F9Open, F9Ride, F9Borrow, F9Zero, F9Fund } from "../figs/09";

const ID = "09_catch";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("vol") - 0.15, S3 = c("borrow") - 0.2, S4 = c("zero") - 0.2, S5 = c("fund") - 0.2;
  const open = [c("q2"), wt("copy", c("q2"))];
  const ride = rel(S2, [c("vol"), wt("ride", c("vol")), c("dd"), wt("account", c("dd")), wt("down", c("dd")), c("k149"), wt("nine", c("k149")), c("two"), wt("short", c("two")),
    c("zcar"), wt("rose", c("zcar")), wt("fourteen", c("zcar")), c("vvos"), wt("thirteen", c("vvos")), c("twenty"), wt("days", c("twenty")), c("joke"), wt("numbers", c("joke"))]);
  const bor = rel(S3, [c("borrow"), wt("borrow", c("borrow") + 0.5), c("sim"), wt("fifteen", c("sim")), wt("year", c("sim")), wt("simulated", c("sim")), c("real"), wt("fees", c("real")),
    wt("broker", c("real")), c("real2"), wt("hard-to-borrow", c("real2")), wt("climb", c("real2")), wt("fast", c("real2"))]);
  const zero = rel(S4, [c("zero"), wt("zero", c("zero")), wt("shares", c("zero")), wt("all", c("zero")), c("halt"), wt("halted", c("halt")), c("halt2"), wt("pay", c("halt2")), wt("fee", c("halt2")),
    wt("every", c("halt2")), wt("day", c("halt2")), wt("door", c("halt2")), wt("shut", c("halt2"))]);
  const fund = rel(S5, [c("fund"), wt("notice", c("fund")), wt("difference", c("fund")), c("fund2"), wt("edge", c("fund2")), wt("written", c("fund2")), wt("contract", c("fund2")), c("fund3"),
    wt("discount", c("fund3")), c("fund4"), wt("lowest-price", c("fund4")), wt("reset", c("fund4")), c("you"), wt("short", c("you")), c("you2"), wt("rent", c("you2")), wt("day", c("you2")),
    c("q3"), wt("dead", c("q3"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5}><F9Open t={t} b={open} /></Ladder> },
    { at: S2, native: true, el: (t) => <F9Ride t={t} b={ride} /> },
    { at: S3, native: true, el: (t) => <F9Borrow t={t} b={bor} /> },
    { at: S4, native: true, el: (t) => <F9Zero t={t} b={zero} /> },
    { at: S5, native: true, el: (t) => <F9Fund t={t} b={fund} /> },
  ]);
} };
