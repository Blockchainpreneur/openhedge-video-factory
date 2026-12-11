// 02_context — the montage (ctx … post) is ONE continuous scene so every card / slam / stamp hits inside a live frame (event every ≤ 1 s until `oct`),
// then the archive (≈ 1–1.5 s cadence). Spec boundaries sit 0.2–0.3 s before their hard cue.
// SFX → visual: ctx whoosh_slow (timeline rail draws, gold cursor) · vol/plos/apr9/ft/oct card (paper card slides in + shutter, timeline node lights)
// · v5 clock_ticking (5-minute gold arc ticks) · neg pill_down (finding pill drops) · n122 riser_1s end (rings converge) + slam ("+12.2%" slams, rolls to 12.2)
// · sp95 pill_up ("S&P +9.5%" rises) · taco stamp+pop (T·A·C·O stamp in, all pop on "TACO") · n36 pill_down (coral dashed arrow drops) · now whoosh_digital
// (cards fly into a ring) · me impact_soft (needle twitch + pulse) · cnn2 data_scan (scan line) · n12 ROLL 1.6 s · n138 pop_bubble_multi (138 slots pop)
// · n789 ROLL 1.4 s · joke record_scratch (vinyl scratches back + shake).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Montage, Measure, Archive, Count, Record, Night, Joke } from "../figs/02";

const ID = "02_context";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
type B = Record<string, number>;
const rel = (S: number, o: B): B => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - S]));
export const T02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const M: B = { // act-local s (montage spec starts at 0)
    wall: c("ctx"), asked: wt("asked", c("ctx")), this: wt("this", c("ctx")), years: wt("years", c("ctx")), // 0 0.82 1.20 1.65
    vol: c("vol"), y2019: wt("nineteen", c("vol")), jpm: wt("jpmorgan", c("vol")), built: wt("built", c("vol")), volfefe: wt("volfefe", c("vol")), // 2.77 3.14 4.04 4.79 5.23
    v5: c("v5"), treasury: wt("treasury", c("v5")), yields: wt("yields", c("v5")), five: wt("five", c("v5")), pres: wt("presidential", c("v5")), // 6.54 6.95 7.40 8.15 9.27
    plos: c("plos"), y2020: wt("twenty", wt("twenty", c("plos")) + 0.05), paper: wt("paper", c("plos")), plosw: wt("plos", c("plos")), under: wt("under", c("plos")), thumb: wt("thumb", c("plos")), // 10.69 11.14 12.11 12.45 13.61 14.28
    neg: c("neg"), negative: wt("negative", c("neg")), tweets: wt("tweets", c("neg")), company: wt("company", c("neg")), came: wt("came", c("neg")), lower: wt("lower", c("neg")), market: wt("market", c("neg")), value: wt("value", c("neg")), // 15.03 16.07 16.45 17.27 17.64 18.62 18.92 19.29
    apr9: c("apr9"), apr9n: wt("ninth", c("apr9")), nas122: wt("twenty", c("apr9")), n122: c("n122"), closes: wt("closes", c("n122")), n122land: wt("two", c("n122")) + 0.05, // 20.41 20.79 21.35 22.65 23.25 24.57
    sp95: c("sp95"), third: wt("third-best", c("sp95")), day: wt("day", c("sp95")), y1940: wt("nineteen", c("sp95")), // 25.53 26.84 27.44 28.04
    ft: c("ft"), weeks: wt("weeks", c("ft")), may: wt("later", c("ft")), fin: wt("financial", c("ft")), robert: wt("robert", c("ft")), // 29.46 29.68 30.09 30.80 32.22
    taco: c("taco"), street: wt("street", c("taco")), newW: wt("new", c("taco")), acronym: wt("acronym", c("taco")), tacoW: wt("taco", c("taco")), // 33.27 33.72 34.24 34.47 35.44
    oct: c("oct"), octn: wt("tenth", c("oct")), n36: c("n36"), worst: wt("worst", c("n36")), april: wt("april", c("n36")), minus: wt("minus", c("n36")), pct36: wt("percent", c("n36")), // 36.49 36.94 37.76 38.51 39.40 40.15 41.27
    post: c("post"), another: wt("another", c("post")), postW: wt("post", c("post")), // 42.02 42.32 42.77
  };
  const S2 = c("now") - 0.25, S3 = c("cnn2") - 0.25, S4 = c("n12") - 0.3, S5 = c("rec") - 0.2, S6 = c("n789") - 0.3, S7 = c("joke") - 0.25;
  const b2 = rel(S2, { now: c("now"), theory: wt("theory", c("now")), nobody: c("nobody"), measured: wt("measured", c("nobody")), all: wt("all", c("nobody")), minute: wt("minute", c("nobody")),
    me: c("me"), did: wt("did", c("me")), cnn: c("cnn"), data: wt("data", c("cnn")) }); // abs 43.26 44.46 45.65 46.59 47.07 47.82 49.39 50.06 51.29 51.71
  const b3 = rel(S3, { cnn2: c("cnn2"), archive: wt("archive", c("cnn2")), every: wt("every", c("cnn2")), truth: wt("truth", c("cnn2")), sec: c("sec"), second: wt("second", c("sec")),
    range: c("range"), from: wt("twenty", c("range")), to: wt("to", c("range")), oct5: wt("october", c("range")), y26: wt("twenty-six", c("range")) }); // abs 52.42 53.84 54.66 55.03 56.38 57.50 58.40 59.37 60.47 60.56 61.91
  const b4 = rel(S4, { n12: c("n12"), posts: wt("posts", c("n12")), n19: c("n19"), day: wt("day", c("n19")) }); // abs 63.03 65.16 65.72 66.96
  const b5 = rel(S5, { rec: c("rec"), march: wt("march", c("rec")), tenth: wt("tenth", c("rec")), y25: wt("twenty", c("rec")), n138: c("n138"), posts: wt("posts", c("n138")), oneday: wt("one", wt("posts", c("n138")) + 0.05) }); // abs 67.42 68.34 68.64 69.09 70.43 71.71 72.30
  const b6 = rel(S6, { n789: c("n789"), eighty: wt("eighty-nine", c("n789")), midnight: wt("midnight", c("n789")), six: wt("six", c("n789")), am: wt("a.m.", c("n789")) }); // abs 73.35 74.10 75.18 75.86 76.04
  const b7 = rel(S7, { joke: c("joke"), three: wt("three", c("joke")), nasdaq: wt("nasdaq", c("joke")), never: wt("never", c("joke")), noticed: wt("noticed", c("joke")) }); // abs 76.86 77.72 78.92 79.78 80.23
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Montage t={t} b={M} /> },
    { at: S2, native: true, el: (t) => <Measure t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <Archive t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <Count t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <Record t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <Night t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <Joke t={t} b={b7} /> },
  ]);
} };
