import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { ordered } from "../figs/11";
import { Date09, Arc09, Strip09, Dial09, Bars09, Routes09, Move09, GhostArc, GhostStep } from "../figs/09";
import { Svg, rp } from "../motifs";
// 09_morning — cues: back hk tk km m14 | m19 clock ann exact guess u7 u10 since | w19 w1 night | p10 b254 b060 | years next truck tell.
// SFX hits: w1 (boom → MsDial snaps 19 → 1 ms, the StepPair window collapses, rings + rays + shake, inside the w19 spec),
// truck (whoosh → the route bundle is swept left→right and turns coral, GOLD rays at Tokyo, inside the `next` spec).
// One continuous figure for m19 → since (dot strip → zoom into the 4-Aug 24-h ring → back to the strip with the drop to 1–2 ms).
const ID = "09_morning";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const H09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const S = c("m19"); const s = (w: string, after: string) => wt(w, c(after)) - S; const sc = (n: string) => c(n) - S;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Date09 t={t} b={[R("august", "back"), R("fourth", "back")]} /> },
    { at: c("hk"), native: true, el: (t) => <Arc09 t={t} b={[R("okx", "hk"), R("engine", "hk"), R("hong", "hk"), c("tk") - c("hk"), R("tokyo", "hk", "tk"), c("km") - c("hk"),
      R("two", "hk", "km"), R("kilometers", "hk", "km"), R("news", "hk", "m14"), R("fourteen", "hk", "m14"), R("perfect", "hk", "m14"), R("reach", "hk", "m14")]} /> },
    { at: S, native: true, el: (t) => <Strip09 t={t} b={{
      data: s("data", "m19"), june: s("june", "m19"), august: s("august", "m19"), okx: s("okx", "m19"), n19: s("nineteen", "m19"), half: s("half", "m19"), jump: s("jump", "m19"),
      every: sc("clock"), clockwork: s("clockwork", "clock"),
      ann: sc("ann"), announced: s("announced", "ann"), move: s("move", "ann"), tokyo: s("tokyo", "ann"),
      data2: s("data", "exact"), exact: s("exact", "exact"), morning: s("morning", "exact"), guess: sc("guess"),
      aug: s("august", "u7"), seven: s("seven", "u7"), lag: s("lag", "u7"), twenty: s("twenty", "u7"),
      ten: s("ten", "u10"), few: s("few", "u10"), since: sc("since"), one: s("one", "since"), two: s("two", "since"), since2: s("since", "since") + 0.3,
    }} /> },
    { at: c("w19"), native: true, el: (t) => <Dial09 t={t} b={[R("window", "w19"), R("nineteen", "w19"), c("w1") - c("w19"), R("one", "w19", "w1"), c("night") - c("w19")]} /> },
    { at: c("p10"), native: true, el: (t) => <Bars09 t={t} b={[R("trader", "p10"), R("ten", "p10"), R("behind", "p10"), c("b254") - c("p10"), R("profit", "p10", "b254"), R("four", "p10", "b254"),
      c("b060") - c("p10"), R("six", "p10", "b060"), wt("zero", wt("six", c("b060"))) - c("p10")]} /> },
    { at: c("years"), native: true, el: (t) => <Routes09 t={t} b={[R("years", "years"), R("shaving", "years"), R("route", "years"), R("tokyo", "years")]} /> },
    { at: c("next"), native: true, el: (t) => <Move09 t={t} b={[R("exchange", "next"), R("moved", "next"), R("door", "next"), R("binance", "next"), c("truck") - c("next"), R("beaten", "next", "truck"), R("moving", "next", "truck")]} /> },
    { at: c("tell"), native: true, el: (t) => <><Svg><GhostArc t={t} x={960} y={800} s={0.5} o={0.35} pair={1} /><GhostStep t={t} x={960} y={150} w={600} lag={20} o={0.3 * rp(t, 0, 0.5)} /></Svg><QMark t={t} y={440} size={300} /></> },
  ]);
} };
