// 12_exams — version 2's quarterly exams + the final scores (dur 55.4 s). Everything labelled "v2 · retrospective".
// SFX: q15 pop_bubble_multi (15 tiles pop + "15" rolls) · t9 blip_confirm (9 mint tokens pop, "9") · f6 blip_error (6 tokens flash coral → white, "6")
// · home asmr_snap_magnet (the Door snaps shut on the Apr–Jun 2025 tile) · r28 pill_down (rule's bar drops, "−$28,560" slams on the cue)
// · pred heartbeat (4 hidden "?" slots pulse) · p170 riser→ding (charge → hairline + big mint "+$170" pill + sparkle).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Exams12, Final12 } from "../figs/12";

const ID = "12_exams";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const exams = [c("yrs"), wt("twenty-three", 1.89), wt("twenty-six", 3.09), c("t9"), wt("nine", 4.96), c("f6"), wt("six", 6.01), wt("failed", 6.9), wt("exam", 7.84),
    c("ref"), wt("refused", 8.4), c("aware"), wt("self", 10.49), c("apr"), wt("look", 11.91), c("apr2"), wt("june", 13.18), wt("twenty-five", 13.86),
    c("tar"), wt("tariff", 15.09), wt("crash", 15.43), c("home"), wt("stayed", 17.0), wt("home", 17.45), c("rule"), wt("code", 18.57), wt("through", 19.65),
    c("r28"), wt("lost", 20.44), wt("sixty", 22.16)];
  const f0 = c("final"); const fw = (w: string, a: number) => wt(w, a) - f0; const fc = (n: string) => c(n) - f0;
  const fin = [fw("scores", 23.4), fc("pred"), fw("order", 24.74), fc("coin"), fw("flip", 25.79), fc("coinv"), fw("five", 29.53), fc("rul"), fw("code", 30.87), fc("rulv"), fw("eighty", 34.46),
    fc("buy"), fw("hoping", 36.85), fc("buyv"), fw("ninety", 39.85), fc("ai"), fw("committee", 41.12), fc("p170"), fw("dollars", 43.28), fc("years"), fw("four", 44.63),
    fc("dinner"), fw("wine", 47.85), fc("but"), fw("lost", 50.2), fw("figures", 51.21), fc("be"), fw("sixty-four", 53.53), fw("trades", 54.12), fw("interesting", 54.95), fc("hook"), fw("opened", 56.59)];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Exams12 t={t} b={exams} /> },
    { at: f0, native: true, el: (t) => <Final12 t={t} b={fin} /> },
  ]);
} };
