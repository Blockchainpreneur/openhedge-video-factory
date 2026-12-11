// 14_finale (dur 71.1 s) — the twist, the answer, the callback, the bouncer, the caveats, the rule stamp, what helped, the promises kept.
// SFX hits: twist swell (ring draws + rings) · p170 pill_up (+$170 lands + rings) · p109 riser→cash ("+$10,900" lands ON the cue, rolled from dr)
// · m155 crash (axis zooms out, −$155,655 drops + shake) · timing impact_heavy ("only the timing changed" slams, slots light) · ans2 ding ("?" → "!")
// · cb3 ding_reveal ("WHEN" slams) · bouncer2 impact_heavy+sub (the Door slams) · lead stamp ("A LEAD, NOT A STRATEGY") · stamp seal_press+sub (seal ring on the 765 grid)
// · rec blip_confirm (promise 1 checked).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { TwistA14, OtherB14, AnswerC14, BouncerD14, CaveatE14, StampF14, HelpG14, RecapH14 } from "../figs/14";

const ID = "14_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A14: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: number[]) => xs.map((x) => x - c(from));
  const A = rel("twist", [wt("moments", 0), c("ign"), c("dumb"), c("f30"), c("aid"), c("p170"), c("dr"), c("p109")]);
  const B = rel("other", [c("same"), c("m155"), c("smk"), c("smk2"), c("timing")]);
  const Cc = rel("ans", [c("ans2"), c("cb"), c("cb1"), c("cb2"), c("cb3")]);
  const D = rel("bouncer", [wt("teller", c("bouncer")), c("bouncer2")]);
  const E = rel("honest", [wt("signal", c("honest")), c("n264"), wt("small", c("n264")), c("zero"), wt("includes", c("zero")), c("back"), wt("looking", c("back")), c("lead")]);
  const F = rel("stamp", [wt("without", c("stamp")), c("stamp2")]);
  const G = rel("help", [wt("boring", c("help")), c("h1"), c("h2"), c("h3"), c("h4")]);
  const H = rel("rec", [c("rec2"), c("rec3"), c("rec4")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <TwistA14 t={t} b={A} /> },
    { at: c("other"), native: true, el: (t) => <OtherB14 t={t} b={B} /> },
    { at: c("ans"), native: true, el: (t) => <AnswerC14 t={t} b={Cc} /> },
    { at: c("bouncer"), native: true, el: (t) => <BouncerD14 t={t} b={D} /> },
    { at: c("honest"), native: true, el: (t) => <CaveatE14 t={t} b={E} /> },
    { at: c("stamp"), native: true, el: (t) => <StampF14 t={t} b={F} /> },
    { at: c("help"), native: true, el: (t) => <HelpG14 t={t} b={G} /> },
    { at: c("rec"), native: true, el: (t) => <RecapH14 t={t} b={H} /> },
  ]);
} };
