// 07_stop (36.3 s) — the same SCHEMATIC chart continues: ATR sub-pane, double it, 2 × ATR stop, "647.2", "× 2 = 1,294.4", two −1% stop-outs, the third entry runs.
// A single spec (no cross-fade inside the act); act 06's end state is redrawn at t = 0 so the hand-off is seamless.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Stop07, mkB07 } from "../figs/07";
import { mkB06 } from "../figs/06";

const ID = "07_stop";
type CF = Record<string, { dur: number; cues: Record<string, number>; words: [number, string][] }>;
const CU = CUES as unknown as CF;
export const A07: Act = { id: ID, build: (c) => {
  const wt = mkWt(CU[ID].words, ID);
  const b = mkB07(wt, c);
  const P = CU["06_break"]; const b6 = mkB06(mkWt(P.words, "06_break"), (n) => P.cues[n]);
  return [{ at: 0, native: true, el: (t) => <Stop07 T={t} b={b} b6={b6} dur6={P.dur} /> }];
} };
