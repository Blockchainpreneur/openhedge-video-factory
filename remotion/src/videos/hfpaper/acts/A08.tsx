// 08_date — clue 2: the registration date (dur 41.9 s). Spec boundaries sit 0.15–0.2 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: lock impact_metal (padlock slams at 0.03) · reg seal_press (registration card stamps) · after riser (charge converges into the pin, rings on the cue)
// · k14 slam (−14% endpoint + counter) · why3 reveal (the sellers gate opens) · k60 crash (">60%" slams, shake, spiral draws).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { F8Lock, F8Date, F8Flat, F8Same, F8Hcti, F8Joke, F8End } from "../figs/08";

const ID = "08_date";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("day") - 0.2, S3 = c("before") - 0.15, S4 = c("why") - 0.15, S5 = c("hcti") - 0.2, S6 = c("joke") - 0.2, S7 = c("end") - 0.2;
  const b1 = [wt("fund", 0), wt("stock", 0), wt("private", 0), c("lock2"), wt("cant", c("lock2")), wt("sell", c("lock2")), wt("away", c("lock2")), c("reg"), wt("register", c("reg")), wt("shares", c("reg"))];
  const b2 = rel(S2, [c("day"), wt("registration", c("day")), wt("live", c("day")), wt("date", c("day")), c("day2"), wt("known", c("day2")), wt("public", c("day2")), wt("date", c("day2"))]);
  const b3 = rel(S3, [c("before"), wt("twenty", c("before")), wt("before", c("before") + 0.5), c("flat"), wt("flat", c("flat")), c("after"), wt("days", c("after")), c("k14"), wt("fourteen", c("k14")), wt("percent", c("k14"))]);
  const b4 = rel(S4, [c("why"), wt("company", c("why")), c("why1"), wt("news", c("why1")), c("why2"), wt("changed", c("why2")), c("why3"), wt("allowed", c("why3")), wt("sell", c("why3"))]);
  const b5 = rel(S5, [c("hcti"), wt("triangles", c("hcti")), wt("date", c("hcti")), c("dec"), wt("twenty-second", c("dec")), c("after2"), wt("days", c("after2")), c("k60"), wt("lost", c("k60")), wt("sixty", c("k60")), wt("percent", c("k60"))]);
  const b6 = rel(S6, [c("joke"), wt("calendar", c("joke")), wt("did", c("joke")), wt("talking", c("joke"))]);
  const b7 = rel(S7, [c("end"), wt("running", c("end")), c("end1"), wt("sell", c("end1")), c("end2"), wt("free", c("end2")), wt("money", c("end2")), c("end3"), wt("five", c("end3")), c("end4"), wt("take", c("end4"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <F8Lock t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <F8Date t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <F8Flat t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <F8Same t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <F8Hcti t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <F8Joke t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <F8End t={t} b={b7} /> },
  ]);
} };
