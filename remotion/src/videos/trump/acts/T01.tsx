// 01_cold — cues q1…q15 o1…o4 loop loop2 (dur 29.4 s). An event every ~0.7–1 s, ≥ 4 live elements per beat. Zero failure spoilers.
// Spec boundaries sit 0.2–0.3 s BEFORE hard cues so every hit lands inside a fully faded-in scene.
// SFX → visual: q1 slam (post dot slams + rings) · q2 whoosh+punch (gold link → NQ ×1 ring pops) · q3 riser_1s end (rings converge) + ROLL 2.6 s
// "+$41,575" lands q3+2.6 (rect halo) · q5 cash (white halo + coin burst + time arc) · q6 riser_2s end (sun reaches 4:00 pm) + paper card/shutter
// · q8 crash (shake + coral rings + dashed fall glyph) · q9 clock_ticking (clock ticks to 9:37) · q10 big_reveal (card types, mint rings)
// · q11 whoosh_slow (3 h 41 min gold sweep) · q12 pill_up (90-day card rises) · q13 data_stream (streams) · q14 ROLL 1.6 s "12,045"
// · o1 pill_up (promises rise) · o2 impact_metal · o3 glitch+blip · o4 plug click · loop riser_reverse end + tension_pulse ("?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { C1Post, C3Cash, C6Day, C13Field, PostsTop, PromExtra, RevCharge, C9Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("q3") - 0.3, S3 = c("q6") - 0.3, S4 = c("q13") - 0.2, S5 = c("o1") - 0.25, S6 = c("o2") - 0.25, S7 = c("o3") - 0.25, S8 = c("o4") - 0.25, S9 = c("loop") - 0.3;
  const b1 = [wt("post", c("q1")), c("q2"), wt("nasdaq", c("q2")), wt("future", c("q2")), c("q3")]; // 0.30 1.01 1.42 1.94 2.84
  const b2 = rel(S2, [c("q3"), wt("thousand", c("q3")), c("q4"), wt("seventy", c("q4")), wt("dollars", c("q4")), c("q5"), wt("one", c("q5")), wt("afternoon", c("q5")), c("q6")]); // abs 2.84 3.36 3.89 4.49 5.08 5.61 5.91 6.21 7.25
  const b3 = rel(S3, [c("q6"), wt("ninth", c("q6")), c("q7"), c("q8"), wt("free", c("q8")), wt("fall", c("q8")), c("q9"), wt("thirty-seven", c("q9")), c("q10"), wt("great", c("q10")), wt("buy", c("q10")),
    c("q11"), wt("hours", c("q11")), wt("later", c("q11")), c("q12"), wt("ninety-day", c("q12")), wt("tariff", c("q12")), wt("pause", c("q12")), c("q13")]); // abs 7.25 7.55 8.19 9.57 10.17 10.47 11.21 11.44 12.41 12.79 13.53 14.28 14.51 14.80 15.44 15.63 16.30 16.67 17.57
  const b4 = rel(S4, [c("q13"), wt("tested", c("q13")), c("q14"), wt("thousand", c("q14")), c("q15"), wt("forty-five", c("q15")), c("q14") + 1.6, wt("posts", c("q15"))]); // abs 17.57 18.02 18.32 18.69 19.07 19.40 19.92 19.96
  const b5 = rel(S5, [c("o1"), wt("word", c("o1")), wt("markets", c("o1")), wt("obey", c("o1"))]); // abs 20.71 21.16 21.61 22.06
  const b6 = rel(S6, [c("o2"), wt("markets", c("o2")), wt("never", c("o2")), wt("flinch", c("o2"))]); // abs 22.88 23.03 23.78 24.07
  const b7 = rel(S7, [c("o3"), wt("every", c("o3")), wt("does", c("o3"))]); // abs 24.90 25.50 26.09
  const pp = wt("plug-and-play", c("o4")) - S8; // abs 27.21
  const b9 = rel(S9, [c("loop"), c("loop2")]); // abs 28.56 28.86
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <C1Post t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <C3Cash t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <C6Day t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <C13Field t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <><Promises4 t={t} on={[0.25, 0.37, 0.49, 0.61]} focus={t > b5[1] - 0.2 ? 0 : undefined} /><PromiseHit t={t} i={0} at={b5[1]} /><PromExtra t={t} i={0} b={b5} /><PostsTop t={t} fly /></> },
    { at: S6, native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={b6[0]} /><PromExtra t={t} i={1} b={b6} /><PostsTop t={t} /></> },
    { at: S7, native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={b7[0]} /><PromExtra t={t} i={2} b={b7} /><PostsTop t={t} /></> },
    { at: S8, native: true, el: (t) => <><Plug t={t} click={0.25} bRun={pp} bCode={pp + 0.6} /><RevCharge t={t} end={S9 + 0.3 - S8} /></> },
    { at: S9, native: true, el: (t) => <C9Loop t={t} b={b9} /> },
  ]);
} };
