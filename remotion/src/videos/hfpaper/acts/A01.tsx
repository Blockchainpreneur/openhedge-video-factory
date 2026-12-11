// 01_cold — THE FIRST MINUTE (dur 27.4 s): an event every ~0.7–1 s on spoken words, ≥ 4 live elements per beat, zero hint of failure.
// SFX → visual: q1 slam + cash_register(+0.3) ($6,000,000 slams + shake, GOLD rays) · q2 pill_up ("hedge fund" pill) · q3 whoosh_fast (mirror axis sweeps, ghost branch flips)
// · q3b pill_up (down branch + "stock ↓") · q4 riser(end)+reveal(+0.05) (charge → contract clock springs with rays) · q6b ROLL 1.4 s 4,212 (impact_soft: GOLD halo + shake)
// · q7b transition (short arrow slams, hand → next open) · o1 pill_up (promise 1) · o2 ROLL 0.9 s 915 (ding: GOLD halo) · o3 zap_link (zap 2 → 3) · o4 switch_click+blip (flash, mint rings +0.12)
// · loop2 riser(end) + impact_soft(+0.5) (charge into one calendar cell → it lights).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { K1Cash, K2Either, K3How, K4Deals, K5Short, K6Prom, K7Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("q2") - 0.2, S3 = c("q4") - 0.2, S4 = c("q6") - 0.2, S5 = c("q7") - 0.2, S6 = c("o1") - 0.05, S7 = c("loop") - 0.25;
  const b1 = [wt("million", 0), wt("dollars", 0), c("q1b"), wt("company", c("q1b")), wt("nearly", c("q1b")), wt("out", c("q1b")), wt("cash", c("q1b"))];
  const b2 = rel(S2, [c("q2"), wt("fund", c("q2")), wt("wins", c("q2")), c("q2b"), wt("stock", c("q2b")), wt("rises", c("q2b")), c("q3"), c("q3b"), wt("falls", c("q3b")), c("q4")]);
  const can = wt("can", c("q4b")); const you = wt("you", can); const copy = wt("copy", you);
  const b3 = rel(S3, [c("q4"), wt("how", c("q4")), c("q4b"), can, you, copy, wt("it", copy)]);
  const th = wt("thousand", c("q6b")); const two = wt("two", th); const hun = wt("hundred", two);
  const b4 = rel(S4, [c("q6"), wt("pulled", c("q6")), c("q6b"), th, two, hun, wt("twelve", hun), c("q6b") + 1.4, wt("deals", c("q6b"))]);
  const morn = wt("morning", c("q7b"));
  const b5 = rel(S5, [c("q7"), wt("shorted", c("q7")), c("q7b"), morn, wt("after", morn), wt("each", morn)]);
  const b6 = rel(S6, [c("o1"), wt("trick", c("o1")), c("o2"), wt("fifteen", c("o2")), c("o2b"), wt("ten", c("o2b")), wt("dollars", c("o2b")), c("o3"), wt("clues", c("o3")), c("o3b"),
    wt("biggest", c("o3b")), wt("drops", c("o3b")), c("o4"), wt("plug", c("o4")), wt("option", c("o4"))]);
  const sec = wt("second", c("loop"));
  const b7 = rel(S7, [c("loop"), sec, wt("clue", sec), c("loop2"), c("loop2") + 0.5, wt("on", c("loop2")), wt("calendar", c("loop2"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <K1Cash t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <K2Either t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <K3How t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <K4Deals t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <K5Short t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <K6Prom t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <K7Loop t={t} b={b7} /> },
  ]);
} };
