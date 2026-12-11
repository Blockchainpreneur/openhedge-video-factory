// 11_v2 — Q5 "What do rules change?" (dur 47.3 s).
// SFX: s5 big_reveal (Ladder Q5) · c1 impact_metal (stop line slams) · c2 clock_ticking (DayRing hand + 5 slots) · c3 swell_air (DO-NOTHING band swells + Door)
// · c4 paper_slide (exam sheet) · det pop ("detention") · warn tension_pulse (dashed frame + "honest warning"; "v2 · not a blind test" pill from `not` to the end).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { S11Open, S11Four, S11Stop, S11Slots, S11Nothing, S11Exam, S11Warn } from "../figs/11";

const ID = "11_v2";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const open = [c("s5b"), wt("rules", 0)];
  const S1 = c("v2"); const four = rel(S1, [wt("two", S1), c("four"), wt("changes", c("four"))]);
  const S2 = c("c1"); const stop = rel(S2, [wt("stop-loss", S2), wt("every", S2), wt("trade", S2), c("c1b"), wt("wild", c("c1b")), wt("market", c("c1b")), wt("is", c("c1b"))]);
  const S3 = c("c2"); const slots = rel(S3, [wt("same", S3), wt("five", S3), wt("entry", S3), wt("times", S3), wt("rule", S3), c("fair"), wt("fight", c("fair"))]);
  const S4 = c("c3"); const noth = rel(S4, [wt("permission", S4), wt("nothing", S4), c("c3b"), wt("expected", c("c3b")), wt("costs", c("c3b")), wt("clears", c("c3b")),
    c("c3c"), wt("powerful", c("c3c")), wt("indicator", c("c3c"))]);
  const S5 = c("c4"); const exam = rel(S5, [wt("exam", S5), wt("quarter", S5), c("c4b"), wt("past", c("c4b")), wt("year", c("c4b")), c("c4c"), wt("sit", c("c4c")),
    wt("three", c("c4c")), wt("cash", c("c4c")), c("det"), wt("solvent", c("det"))]);
  const S6 = c("warn"); const warn = rel(S6, [wt("warning", S6), c("warn2"), wt("history", c("warn2")), wt("seen", c("warn2")), c("blind"), wt("not", c("blind")),
    wt("test", c("blind")), wt("one", c("blind")), c("hook"), wt("pass", c("hook"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <S11Open t={t} b={open} /> },
    { at: S1, native: true, el: (t) => <S11Four t={t} b={four} /> },
    { at: S2, native: true, el: (t) => <S11Stop t={t} b={stop} /> },
    { at: S3, native: true, el: (t) => <S11Slots t={t} b={slots} /> },
    { at: S4, native: true, el: (t) => <S11Nothing t={t} b={noth} /> },
    { at: S5, native: true, el: (t) => <S11Exam t={t} b={exam} /> },
    { at: S6, native: true, el: (t) => <S11Warn t={t} b={warn} /> },
  ]);
} };
