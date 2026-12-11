// 08_exit (29.3 s) — the same SCHEMATIC chart ends: the climb, the itch (cursor greys out), "previous low" steps, the exit, "+6%", −1% −1% +6% → "+4%",
// then the chart tiles into markets × years and folds into a napkin card with 4 rule glyphs + "?" (hand-off to 09's recap cards).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Exit08, mkB08 } from "../figs/08";
import { mkB07 } from "../figs/07";

const ID = "08_exit";
type CF = Record<string, { dur: number; cues: Record<string, number>; words: [number, string][] }>;
const CU = CUES as unknown as CF;
export const A08: Act = { id: ID, build: (c) => {
  const wt = mkWt(CU[ID].words, ID);
  const b = mkB08(wt, c);
  const P = CU["07_stop"]; const b7 = mkB07(mkWt(P.words, "07_stop"), (n) => P.cues[n]);
  return [{ at: 0, native: true, el: (t) => <Exit08 T={t} b={b} b7={b7} dur7={P.dur} /> }];
} };
