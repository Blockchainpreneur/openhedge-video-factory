// 09_finale — the answer (dur 56.4 s). SFX hits: answer big_reveal + ding (+0.3: "?" → "!"), open impact_heavy (week clock slams in, mint rings),
// cant impact_metal (padlock slams on the Weekends tile), stamp riser end + seal_press (seal ring slams; the spec starts at `rule`),
// p1–p3 blip_confirm (promise checks + rings), p4 switch_click+blip (plug promise rings).
// Numbers: 41 hours; Iran odds 35% / 79% / 98.5% (SRC.iran.odds) on the thermometer; verdict pills match 03/04/05/08 ("markets closed" as in 08).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Answer09, Recap09, Callback09, Thermo09, Poll09, Stamp09, Prom09 } from "../figs/09";
const ID = "09_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s0: number, xs: number[]) => xs.map((x) => x - s0);
  const bAns = [wt("doesn", 0), wt("know", 0), c("open"), wt("open", c("open")), wt("first", c("open"))];
  const bRec = rel(c("fed"), [wt("bonds", c("fed")), wt("together", c("fed")), c("elec"), wt("futures", c("elec")), wt("ahead", c("elec")), c("war"), wt("same", c("war")), wt("coin", c("war")),
    c("wknd"), wt("closed", c("wknd")), c("cant"), wt("trade", c("cant"))]);
  const bCall = rel(c("call"), [wt("hours", c("call")), wt("early", c("call")), c("asleep"), wt("market", c("asleep")), wt("asleep", c("asleep"))]);
  const bTh = rel(c("thermo"), [wt("thermometer", c("thermo")), wt("believe", c("plain")), wt("every", c("plain")), wt("second", c("plain")), wt("plain", c("plain")), wt("numbers", c("plain"))]);
  const bPoll = rel(c("poll"), [wt("honest", c("poll")), wt("poll", c("poll")), wt("everyone", c("poll")), wt("pays", c("poll")), wt("answer", c("poll")), c("crystal"), wt("dont", c("crystal")), wt("ball", c("crystal"))]);
  const bSt = rel(c("rule"), [c("stamp"), wt("knowing", c("stamp")), wt("nothing", c("stamp")), wt("trade", c("stamp"))]);
  const bPr = rel(c("prom"), [c("p1"), c("p2"), c("p3"), c("p4"), wt("futures", c("p1")), wt("one", c("p2")), wt("weekends", c("p3")), c("next")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Answer09 t={t} b={bAns} /> },
    { at: c("fed"), native: true, el: (t) => <Recap09 t={t} b={bRec} /> },
    { at: c("call"), native: true, el: (t) => <Callback09 t={t} b={bCall} /> },
    { at: c("thermo"), native: true, el: (t) => <Thermo09 t={t} b={bTh} /> },
    { at: c("poll"), native: true, el: (t) => <Poll09 t={t} b={bPoll} /> },
    { at: c("rule"), native: true, el: (t) => <Stamp09 t={t} b={bSt} /> },
    { at: c("prom"), native: true, el: (t) => <Prom09 t={t} b={bPr} /> },
  ]);
} };
