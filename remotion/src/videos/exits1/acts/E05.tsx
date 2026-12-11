import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { SRC } from "../data";
import { Trial, PillDays, PlaceboBars, DiceBeat, Broken, TwoLives, FakeEdge, SelfMeasure, Crumple } from "../figs/05";
// 05_placebo — cues: q2 med pill pills rnd know zero f10 fine f3 f1 f03 f01 dice broken why life a a12 b b3 mis fake typ self fix.
// Hits: f01 (crash → zero line shakes + coral burst), fix (crumple → ring crumples away, "?").
const ID = "05_placebo";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const E05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const med = c("med"), pl = c("pills"), kn = c("know"), dc = c("dice"), br = c("broken"), wy = c("why"), fk = c("fake"), sf = wt("benchmark", c("self")), fx = c("fix");
  const slots = ["f10", "f3", "f1", "f03", "f01"].map((k) => c(k) - kn);
  const land = [wt("minus", c("f10")), wt("plus", c("f3")), wt("plus", c("f1")), wt("plus", c("f03")), wt("plus", c("f01"))].map((x) => x - kn);
  const L = (w: string, cue: string) => wt(w, c(cue)) - wy;
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={2} /> },
    { at: med, native: true, el: (t) => <Trial t={t} b={[wt("sugar", c("pill")) - med, wt("heals", c("pill")) - med, wt("drug", c("pill")) - med, wt("trial", c("pill")) - med]} /> },
    { at: pl, native: true, el: (t) => <PillDays t={t} b={[c("rnd") - pl, wt("fire", c("rnd")) - pl, wt("random", c("rnd")) - pl]} /> },
    { at: kn, native: true, el: (t) => <PlaceboBars t={t} vals={SRC.placeboV1.map((p) => p.v)} slot={slots} land={land} caps={0.2} zero={wt("against", c("zero")) - kn} must={wt("zero", c("zero")) - kn} fine={c("fine") - kn} crack={c("f01") - kn} /> },
    { at: dc, native: true, el: (t) => <DiceBeat t={t} b={[wt("beating", dc) - dc, wt("dice", wt("beating", dc)) - dc]} /> },
    { at: br, native: true, el: (t) => <Broken t={t} b={[wt("broken", br) - br]} /> },
    { at: wy, native: true, el: (t) => <TwoLives t={t} b={[L("shuffled", "life"), L("life", "life"), c("a") - wy, L("delisted", "a"), L("three", "a"), c("a12") - wy, L("twelve-month", "a12"), c("b") - wy, c("b3") - wy, L("three", "b3"), c("mis") - wy, L("fit", "mis")]} /> },
    { at: fk, native: true, el: (t) => <FakeEdge t={t} b={[wt("zero", fk) - fk, c("typ") - fk, wt("fair", c("typ")) - fk, wt("zero", c("typ")) - fk]} /> },
    { at: sf, native: true, el: (t) => <SelfMeasure t={t} b={[wt("exits", sf) - sf, wt("itself", sf) - sf]} /> },
    { at: fx, native: true, el: (t) => <Crumple t={t} /> },
  ];
} };
