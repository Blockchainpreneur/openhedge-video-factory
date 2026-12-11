// 03_letters — Rung 1: what are P and B? (52.2 s) Ladder5 step 1, then ranges / liquidity / push / P / B / job / timeframes / three touches / wait / day / few / hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { ordered } from "../../bots/figs/10";
import { Ranges, Why, PushNext, Letter, Job, Dial15, Frame4h, Three, Wait, Day, Few, BoxHook } from "../figs/03";

const ID = "03_letters";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const rg = { seventy: R("seventy", "ranges"), pct1: R("percent", "ranges"), twenty: R("twenty", "ranges"), thirty: R("thirty", "ranges"), rng: R("ranges", "ranges"), trend: R("trending", "ranges") };
  const wy = { liq: R("liquidity", "why"), big: R("players", "why"), rg: R("range", "why") };
  const ps = { dries: R("dries", "push"), pushes: R("pushes", "push"), pool: R("pool", "push"), rf: R("forms", "push") };
  const pp = { push: R("push", "p"), rng: R("range", "p"), letter: R("thats", "p") };
  const bb = { push: R("push", "b"), rng: R("range", "b"), letter: R("thats", "b") };
  const jb = { pred: R("predicting", "job"), moving: R("moving", "job"), fv: R("fair", "job") };
  const tf = { fif: R("fifteen", "tf") };
  const t4 = { picture: R("picture", "tf4") };
  const th = { t1: 0.7, t2: 1.2, three: R("three", "three"), touches: R("touches", "three") };
  const wa = { waits: R("waits", "wait"), miss: R("misses", "wait"), fine: R("fine", "wait") };
  const dy = { half: R("half", "day"), full: R("full", "day"), form: R("form", "day"), gp: R("good", "day") };
  const fw = { one: R("one", "few"), two: R("two", "few"), not: R("not", "few"), twenty: R("twenty", "few") };
  const hk = { box: R("box", "hook"), q: R("what", "hook"), leaves: R("leaves", "hook") };
  return ordered(ID, [
    // r · transition: Ladder, rung 1 lit
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={1} /> },
    // ranges · gauge to 70% on "percent"; lilac 20–30% trends arc; chop band
    { at: c("ranges"), native: true, el: (t) => <Ranges t={t} b={rg} /> },
    // why · liquidity pools; big circles absorb small dots; a range gives it
    { at: c("why"), native: true, el: (t) => <Why t={t} b={wy} /> },
    // push · pool dries, price pushes to the next pool, a new box forms
    { at: c("push"), native: true, el: (t) => <PushNext t={t} b={ps} /> },
    // p · push up + range + giant P on "that's"
    { at: c("p"), native: true, el: (t) => <Letter t={t} b={pp} dir="up" /> },
    // b · push down + range + giant B
    { at: c("b"), native: true, el: (t) => <Letter t={t} b={bb} dir="down" /> },
    // job · from one fair value to the next
    { at: c("job"), native: true, el: (t) => <Job t={t} b={jb} /> },
    // tf · 15-minute dial
    { at: c("tf"), native: true, el: (t) => <Dial15 t={t} b={tf} /> },
    // tf4 · 4-hour frame with the 15-min frame nested
    { at: c("tf4"), native: true, el: (t) => <Frame4h t={t} b={t4} /> },
    // three · touches 1,2,3 → solid box
    { at: c("three"), native: true, el: (t) => <Three t={t} b={th} /> },
    // wait · ghost price leaves, he waits
    { at: c("wait"), native: true, el: (t) => <Wait t={t} b={wa} /> },
    // day · half a day, a full day
    { at: c("day"), native: true, el: (t) => <Day t={t} b={dy} /> },
    // few · 2 lit vs 20 crossed-out
    { at: c("few"), native: true, el: (t) => <Few t={t} b={fw} /> },
    // hook · the box, the price leaves, "?"
    { at: c("hook"), native: true, el: (t) => <BoxHook t={t} b={hk} /> },
  ]);
} };
