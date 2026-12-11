import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LateRing, Notify, DelayClock, DelayBars, Measure, Drift, BasisPt, Bps, Days, SizeQ } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_speed"].words;
// 09_speed — test 5, speed. SFX hits: m30 tick (30-min arc sweeps on the cue), fee ding (fee row appears on the cue). Ends on "?" (big).
const ID = "09_speed";
export const W09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, base = from) => wt(w, c(from)) - c(base);
  const D = (cueName: string, base: string) => c(cueName) - c(base);
  const B = {
    late: [R("excuse", "late"), R("fails", "late"), R("late", "late")],
    alert: [R("buzzes", "alert"), R("whale", "alert"), R("good", "alert")],
    again: [R("copied", "again"), D("m1", "again"), D("m5", "again"), D("m30", "again"), D("guess", "again")],
    inst: [0, R("minus", "inst"), R("ninety-six", "inst") + 0.35,
      D("l1", "inst"), R("minus", "l1", "inst"), R("seventy-six", "l1", "inst") + 0.35,
      D("l5", "inst"), R("minus", "l5", "inst"), R("eighty-three", "l5", "inst") + 0.35,
      D("l30", "inst"), R("minus", "l30", "inst"), R("nine", "l30", "inst") + 0.3,
      R("same", "same", "inst"), R("isnt", "kill", "inst")],
    direct: [R("two", "n225", "direct"), R("twenty-seven", "n225", "direct") + 0.45, R("ninety-one", "n91", "direct"), R("active", "n91", "direct")],
    dir: [R("keep", "dir"), R("way", "dir"), R("after", "dir")],
    bp: [R("basis", "bp"), R("hundredth", "bp"), R("percent", "bp")],
    b1: [R("zero", "b1"), R("nine", "b1") + 0.3, D("b5", "b1"), R("zero", "b5", "b1"), R("six", "b5", "b1") + 0.3, D("fee", "b1"), R("four", "fee", "b1"), R("five", "fee", "b1") + 0.3,
      R("every", "fee", "b1"), R("speed", "tenth", "b1"), R("tenth", "tenth", "b1"), R("subscription", "sub", "b1"), R("same", "sub", "b1")],
    days: [R("three", "days"), R("days", "days") + 0.2, D("dec", "days"), R("decimals", "dec", "days")],
    size: [R("clear", "size"), R("small", "small", "size"), D("big", "size")],
  };
  return [
    // r5 · ladder, test 5 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5} /> },
    // late · whale vs trailing copier on a clock; coral lag on "late"
    { at: c("late"), native: true, el: (t) => <LateRing t={t} b={B.late} /> },
    // alert · bell sonar on "buzzes"; whale's good price
    { at: c("alert"), native: true, el: (t) => <Notify t={t} b={B.alert} /> },
    // again / m1 / m5 / m30 (TICK) / guess · delays on a 60-min clock, "?" on guess
    { at: c("again"), native: true, el: (t) => <DelayClock t={t} b={B.again} /> },
    // inst … kill · −$496k / −$476k / −$483k / −$509k each lands when spoken; ≈ same; "late" struck on "isn't"
    { at: c("inst"), native: true, el: (t) => <DelayBars t={t} b={B.inst} /> },
    // direct / n225 / n91 · 225,227 lands on "twenty-seven"; 91 whales on "ninety-one"
    { at: c("direct"), native: true, el: (t) => <Measure t={t} b={B.direct} /> },
    // dir · the move after the whale's trade
    { at: c("dir"), native: true, el: (t) => <Drift t={t} b={B.dir} /> },
    // bp · 1 bp = 0.01%
    { at: c("bp"), native: true, el: (t) => <BasisPt t={t} b={B.bp} /> },
    // b1 / b5 / fee (DING) / tenth / sub · 0.39 / 0.46 vs 4.5 bps; ≈ 1/10 on "tenth"
    { at: c("b1"), native: true, el: (t) => <Bps t={t} b={B.b1} /> },
    // days / dec · 3.4-day spiral; decimals struck on "decimals"
    { at: c("days"), native: true, el: (t) => <Days t={t} b={B.days} /> },
    // size / small / big · small mint ring vs fee ring; "?" on "So what's the big one"
    { at: c("size"), native: true, el: (t) => <SizeQ t={t} b={B.size} /> },
  ];
} };
