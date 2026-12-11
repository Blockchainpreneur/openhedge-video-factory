import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Riddle } from "../story";
import { PlugBig } from "../../carry2/figs/01";
import { Twins, RentPour, MintMade, Break, Dive, SecondQ, EightYears, OfferHit, MachineBig, Autopsy, Gauge, NoCode, WhoPays } from "../figs/01";
// 01_cold — cues q1 q2 q3 q4 q5 o1 o2 o3 o4 loop. A full-screen change every ~1 s on spoken words; hard hits on q1 q2 q4 q5 o4 loop.
export const K01: Act = { id: "01_cold", build: (c) => {
  const wt = mkWt("01_cold");
  const mach = wt("same", 0.5), exch = wt("same", mach + 0.1);
  const coll = wt("collected", c("q2")), tw = wt("twenty", c("q2")), rent = wt("rent", tw);
  const made = wt("made", c("q3"));
  const lost = wt("lost", c("q4")), fif = wt("fifteen", lost);
  const not = wt("not", c("q5"));
  const machine = wt("machine", c("o1")), greedy = wt("greedy", c("o2")), check = wt("check", c("o3"));
  const plug = wt("plug", c("o4")), people = wt("people", plug), code = wt("code", people);
  const who = wt("who", c("loop")), tw2 = wt("twenty", who);
  return [
    { at: 0, native: true, el: (t) => <Twins t={t} k={0} /> },
    { at: mach, native: true, el: (t) => <Twins t={t} k={1} /> },
    { at: exch, native: true, el: (t) => <Twins t={t} k={2} /> },
    { at: c("q2"), native: true, el: (t) => <RentPour t={t} bCollect={coll - c("q2")} b23={tw - c("q2")} bRent={rent - c("q2")} /> },
    { at: c("q3"), native: true, el: (t) => <MintMade t={t} bMade={made - c("q3")} /> },
    { at: c("q4"), native: true, el: (t) => <Break t={t} /> },
    { at: lost, native: true, el: (t) => <Dive t={t} b15={fif - lost} /> },
    { at: c("q5"), native: true, el: (t) => <SecondQ t={t} /> },
    { at: not, native: true, el: (t) => <EightYears t={t} /> },
    { at: c("o1"), native: true, el: (t) => <OfferHit t={t} on={[0.05, 0.15, 0.25, 0.35]} foc={[[0.75, 0]]} /> },
    { at: machine, native: true, el: (t) => <MachineBig t={t} /> },
    { at: c("o2"), native: true, el: (t) => <OfferHit t={t} on={[-5, 0.0, -5, -5]} foc={[[0, 1]]} /> },
    { at: greedy, native: true, el: (t) => <Autopsy t={t} /> },
    { at: c("o3"), native: true, el: (t) => <OfferHit t={t} on={[-5, -5, 0.0, -5]} foc={[[0, 2]]} /> },
    { at: check, native: true, el: (t) => <Gauge t={t} bCheck={0.55} /> },
    // o4: the plug icon snaps in ~0.2 s after the cue (on[3] = −0.6 shifts the shared Offer's snap forward)
    { at: c("o4"), native: true, el: (t) => <OfferHit t={t} on={[-5, -5, -5, -0.6]} foc={[[0, 3]]} /> },
    { at: plug, native: true, el: (t) => <PlugBig t={t} b={99} /> },
    { at: people, native: true, el: (t) => <NoCode t={t} bCode={code - people} /> },
    { at: c("loop"), native: true, el: (t) => <WhoPays t={t} bWho={who - c("loop")} /> },
    { at: tw2, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
