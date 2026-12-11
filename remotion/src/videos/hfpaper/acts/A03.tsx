// 03_trick — Ladder Q1 "Why lend to a dying company?" (dur 60.9 s). Spec boundaries sit 0.15 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: q transition (Ladder Q1 lit + LILAC rings) · swap2 zap_link (note → shares link zaps, mint rings, lattice pops) · disc pill_down ("discount" pill drops)
// · k25 cash ("+25%" slams, counts to 25 on "twenty-five", holds) · k35 riser→big_reveal ("+25%" flies into a converging charge, "+35%" slams, 25 → 35)
// · name verdict ("Death Spiral Convertibles" pill slams, shake, coral rings).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F3Open, F3Swap, F3Example, F3Either, F3Short, F3Spiral, F3End } from "../figs/03";

const ID = "03_trick";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const open = [c("q2"), wt("lend", 0), c("q2b"), wt("broke", 0)];
  const s1 = c("loan") - L; const r1 = (v: number) => v - s1;
  const swap = [c("loan"), wt("loan", c("loan") + 0.1), c("note"), wt("convertible", c("note")), c("swap"), c("swap2"), wt("shares", c("swap2")), c("disc"), wt("discount", c("disc")), wt("price", c("disc"))].map(r1);
  const s2 = c("paper") - L; const r2 = (v: number) => v - s2;
  const ex = [c("paper"), wt("paper", c("paper")), c("px"), wt("twelve", c("px")), c("k1"), wt("thousand", c("k1")), c("k20"), wt("twenty", c("k20")), c("k10"), wt("ten", c("k10")),
    c("k100"), wt("hundred", c("k100")), c("sell"), wt("twelve", c("sell")), c("k25"), wt("twenty-five", c("k25"))].map(r2);
  const s3 = c("any") - L; const r3 = (v: number) => v - s3;
  const either = [c("any"), wt("up", c("any")), wt("down", c("any")), c("same"), wt("twenty-five", c("same")), c("joke"), wt("risk", c("joke")), wt("politely", c("joke")), wt("outsourced", c("joke"))].map(r3);
  const s4 = c("short") - L; const r4 = (v: number) => v - s4;
  const sh = [c("short"), wt("add", c("short")), c("short2"), wt("shorts", c("short2")), wt("falls", c("short2")), c("k35"), wt("thirty-five", c("k35")), wt("percent", c("k35")),
    c("flip"), wt("earns", c("flip")), wt("more", c("flip")), c("flip2"), wt("worse", c("flip2"))].map(r4);
  const s5 = c("spiral") - L; const r5 = (v: number) => v - s5;
  const sp = [c("spiral"), wt("lower", c("spiral")), wt("goes", c("spiral")), c("spiral2"), wt("more", c("spiral2")), wt("shares", c("spiral2")), wt("into", c("spiral2")),
    c("name"), wt("paper", c("name")), wt("death", c("name")), wt("convertibles", c("name"))].map(r5);
  const s6 = c("end") - L; const r6 = (v: number) => v - s6;
  const end = [c("end"), wt("theory", c("end")), c("end2"), wt("wild", c("end2"))].map(r6);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}><F3Open t={t} b={open} /></Ladder> },
    { at: s1, native: true, el: (t) => <F3Swap t={t} b={swap} /> },
    { at: s2, native: true, el: (t) => <F3Example t={t} b={ex} /> },
    { at: s3, native: true, el: (t) => <F3Either t={t} b={either} /> },
    { at: s4, native: true, el: (t) => <F3Short t={t} b={sh} /> },
    { at: s5, native: true, el: (t) => <F3Spiral t={t} b={sp} /> },
    { at: s6, native: true, el: (t) => <F3End t={t} b={end} /> },
  ]);
} };
