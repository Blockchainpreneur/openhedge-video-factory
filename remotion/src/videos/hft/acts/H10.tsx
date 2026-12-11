import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { GhostArc } from "../figs/09";
import { Svg } from "../motifs";
import { ordered } from "../figs/11";
import { Answer10, Speed10, Callback10, Seal10, Cards10, Servers10, Laptop10, Own10, Tokyo10, Prom10 } from "../figs/10";
// 10_finale — cues: answer paying dist fiber close | rule stamp stamp2 | four c2 c5 c92 c500 c810 | test servers laptop own tokyo | prom p1–p4.
// SFX hits: answer (riser → the "?" is fully drawn at t=0 and turns into "!" on "answer"), stamp (the first seal slams exactly on the cue;
// the second on stamp2, same spec). CALLBACK dist → fiber → close in ONE spec (LagArc "2,879 km" redraws → "distance" → 19 ms of fibre between
// two buildings → collapse: the buildings move together, the mint window closes, the money flows to the merged building).
const ID = "10_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const H10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const D = c("dist"), F = c("four") + 0.4, T = c("test"), P = c("prom");
  const d = (w: string, after: string) => wt(w, c(after)) - D; const f = (w: string, after: string) => wt(w, c(after)) - F;
  const tt = (w: string, after: string) => wt(w, c(after)) - T; const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <><Svg><GhostArc t={t} x={960} y={830} s={0.5} o={0.5} /></Svg><Answer10 t={t} b={[wt("question", 0), wt("start", 0)]} /><QMark t={t} at={-0.7} bang={wt("answer", 0)} y={420} size={300} /></> },
    { at: c("paying"), native: true, el: (t) => <Speed10 t={t} b={[R("paying", "paying"), R("speed", "paying"), R("trade", "paying")]} /> },
    { at: D, native: true, el: (t) => <Callback10 t={t} b={[d("distance", "dist"), c("fiber") - D, d("fiber", "fiber"), d("buildings", "fiber"), c("close") - D, d("moved", "close"),
      d("together", "close"), d("money", "close"), d("them", "close")]} /> },
    { at: c("rule"), native: true, el: (t) => <Seal10 t={t} b={[c("stamp") - c("rule"), R("strategy", "rule", "stamp"), c("stamp2") - c("rule"), c("stamp2") - c("rule"), R("rule", "rule")]} /> },
    { at: F, native: true, el: (t) => <Cards10 t={t} b={[f("arithmetic", "four"), f("edge", "c2"), f("real", "c2"), f("two", "c2"), f("lives", "c5"), f("five", "c5"),
      f("laptop", "c92"), f("ninety-two", "c92"), f("late", "c92"), f("five", "c500"), f("bad", "c500"), f("normal", "c810"), f("eight", "c810"), f("ten", "c810"), f("try", "c810")]} /> },
    { at: T, native: true, el: (t) => <Servers10 t={t} b={[tt("test", "test"), tt("keep", "test"), tt("strategy", "servers"), tt("faster", "servers"), tt("second", "servers"), tt("ask", "servers"), tt("servers", "servers")]} /> },
    { at: c("laptop"), native: true, el: (t) => <Laptop10 t={t} b={[R("on", "laptop"), R("stop", "laptop"), R("listening", "laptop")]} /> },
    { at: c("own"), native: true, el: (t) => <Own10 t={t} b={[R("idea", "own"), R("works", "own"), R("first", "own"), R("milliseconds", "own"), R("isnt", "own"), R("yours", "own")]} /> },
    { at: c("tokyo"), native: true, el: (t) => <Tokyo10 t={t} b={[R("tokyo", "tokyo"), R("traded", "tokyo"), R("before", "tokyo"), R("laptop", "tokyo"), R("heard", "tokyo")]} /> },
    { at: P, native: true, el: (t) => <Prom10 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("dies", "p1"), pr("loses", "p2"), pr("paid", "p3"), pr("plug-and-play", "p4") + 0.3]} /> },
  ]);
} };
