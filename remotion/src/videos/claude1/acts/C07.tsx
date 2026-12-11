import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { Scatter100, Spiral100, MeetRing } from "../figs/07";

const wt = mkWt("07_learn");
// 07_learn — cues: step scatter axes corr s76 zero none s62 s23 twist r0 first meet.  Strong hits: none, r0.
export const C07: Act = { id: "07_learn", build: (c) => {
  const S = c("scatter"); const s = (w: string, after: string) => wt(w, c(after)) - S;
  const sb = {
    axes: c("axes") - S, xlab: s("how", "axes"), ylab: s("against", "axes"), diag: s("vault", "axes"),
    corr: c("corr") - S, corrLand: s("zero", "corr"),
    s76: c("s76") - S, s76Land: s("proposals", "s76"),
    zero: c("zero") - S, none: c("none") - S,
    s62: c("s62") - S, s62Land: s("beat", "s62"),
    s23: c("s23") - S, s23Land: s("beat", "s23"),
  };
  const T = c("twist"); const tw = (w: string, after: string) => wt(w, c(after)) - T;
  const tb = { best: tw("best", "twist"), numFrom: tw("zero", "twist"), numLand: tw("one", "twist") + 0.1, refine: tw("after", "twist"), r0: c("r0") - T, first: c("first") - T, before: tw("before", "first") };
  const M = c("meet"); const mb = { think: wt("rounds", M) - M, best: wt("best", M) - M, before: wt("before", M) - M };
  const riddle = wt("i've", M);
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
    { at: S, native: true, el: (t) => <Scatter100 t={t} b={sb} /> },
    { at: T, native: true, el: (t) => <Spiral100 t={t} b={tb} /> },
    { at: M, native: true, el: (t) => <MeetRing t={t} b={mb} /> },
    { at: riddle, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
