import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { SRC } from "../data";
import { Roadmap } from "../story";
import { Legs, Transfer, Phasor } from "../../carry2/figs/04";
import { Caliper, GapHist, GapPolar } from "../../carry2/figs/05";
import { RentClock } from "../../carry/figs/05";
import { MirrorF, Offended, PaperPromise, Works, PointHook } from "../figs/04";
// 04_machine — cues: step buy short up down zero left offend doubt within widest greedy highest point.
// Strong hits on {zero} (the +1/−1 phasors) and {point} (the machine turns to the highest rent; the coral price tag). Ends on that hook.
const wt = mkWt("04_machine");
export const K04: Act = { id: "04_machine", build: (c) => {
  const R = (w: string, from: number) => wt(w, from) - from;
  const upC = wt("coins", c("up")), dnC = wt("lose", c("down")), measured = wt("so", c("doubt")), works = wt("works", c("greedy"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={2} /> },
    { at: c("buy"), native: true, el: (t) => <Legs t={t} b={[0, c("short") - c("buy"), wt("perpetual", c("short")) - c("buy")]} /> },
    { at: c("up"), native: true, el: (t) => <MirrorF t={t} pct={SRC.up} dur={0.9} /> },
    { at: upC, native: true, el: (t) => <Transfer t={t} n={SRC.upPnl / 100} b={[R("short", upC)]} /> },
    { at: c("down"), native: true, el: (t) => <MirrorF t={t} pct={-SRC.crash} dur={0.7} /> },
    { at: dnC, native: true, el: (t) => <Transfer t={t} n={-SRC.crashPnl / 100} b={[R("short", dnC)]} /> },
    { at: c("zero"), native: true, el: (t) => <Phasor t={t} b={[R("minus", c("zero")), R("delta", c("zero"))]} /> },
    { at: c("left"), native: true, el: (t) => <RentClock t={t} /> },
    { at: c("offend"), native: true, el: (t) => <Offended t={t} b={[R("don't", c("offend")), R("crypto", c("offend")), R("offensive", c("offend"))]} /> },
    { at: c("doubt"), native: true, el: (t) => <PaperPromise t={t} b={[R("paper", c("doubt")), R("promise", c("doubt"))]} /> },
    { at: measured, native: true, el: (t) => <Caliper t={t} b={0.6} /> },
    { at: c("within"), native: true, el: (t) => <GapHist t={t} b={[R("zero", c("within")), R("ninety-eight", c("within"))]} /> },
    { at: c("widest"), native: true, el: (t) => <GapPolar t={t} b={R("years", c("widest"))} /> },
    { at: works, native: true, el: (t) => <Works t={t} b={[R("raises", works), R("dangerous", works)]} /> },
    { at: c("point"), native: true, el: (t) => <PointHook t={t} /> },
  ];
} };
