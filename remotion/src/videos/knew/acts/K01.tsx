// 01_cold — cues q1…q7 o1…o4 loop (dur 29.9 s). A change every ~1 s.
// SFX: q1 slam (week clock slams in, mint rings) · q2 pill_down ("first" pill drops) · q4 pill_up ("+10 min" rises) · q5 riser_1s (slot charges, ends on q5)
// + big_reveal (rings burst at the 2:00 am slot) · q6 impact_metal (hand on the Sunday open, white rings) · q7 crash (coral shock + shake)
// · o1 pill_up (promise icons rise) · o3 swell_air (promise 3 rings) · o4 layers (Plug) · loop tension_pulse ("?" pulses).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { C1Clock, C2Lost, C3Odds, C6Oil, C7Open, C9Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const q1: [number, number, number, number, number] = [R("priced", "q1"), R("iran", "q1"), R("forty-one", "q1"), R("oil", "q1"), R("trade", "q1")]; // 0.67 1.12 2.09 3.59 4.22
  const q2: [number, number, number] = [R("it", "q2"), R("lost", "q2"), R("money", "q2")]; // 0.68 1.28 1.57
  const q3: [number, number, number, number, number, number] = [R("one", "q3"), R("thirty-five", "q3"), c("q4") - c("q3"), R("seventy-nine", "q3"), c("q5") - c("q3"), R("ninety-eight", "q3")]; // 0.82 1.98 3.44 4.56 5.76 6.35
  const q6: [number, number] = [R("opened", "q6"), R("eight", "q6")]; // 0.30 0.68
  const q7: [number, number, number] = [R("buying", "q7"), R("open", "q7"), R("lost", "q7")]; // 0.19 1.01 1.61
  const o1 = R("who", "o1"), o2 = R("almost", "o2"), o3 = R("polymarket", "o3"), o4 = R("plug", "o4"); // 0.67 0.73 0.82 0.26
  const lp: [number, number, number] = [R("lose", "loop"), R("following", "loop"), R("first", "loop")]; // 0.42 0.87 1.99
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <C1Clock t={t} b={q1} /> },
    { at: c("q2"), native: true, el: (t) => <C2Lost t={t} b={q2} /> },
    { at: c("q3"), native: true, el: (t) => <C3Odds t={t} b={q3} /> },
    { at: c("q6"), native: true, el: (t) => <C6Oil t={t} b={q6} /> },
    { at: c("q7"), native: true, el: (t) => <C7Open t={t} b={q7} /> },
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1 - 0.3 ? 0 : undefined} /><PromiseHit t={t} i={0} at={0} /><PromiseHit t={t} i={0} at={o1} /></> },
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2} /></> },
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3} /></> },
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.15} bRun={o4} bCode={o4 + 0.6} /> },
    { at: c("loop"), native: true, el: (t) => <C9Loop t={t} b={lp} /> },
  ]);
} };
