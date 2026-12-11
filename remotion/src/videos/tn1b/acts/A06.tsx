// 06_break (39.2 s) — ONE continuous SCHEMATIC chart (figs/chart.tsx, shared with 07/08): wall touched 3×, bracket over exactly 20 candles, breakout, buy, 200 average, 20 → 55.
// A single spec on purpose: the chart never cross-fades inside the act. All beats land on word times resolved here.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Break06, mkB06 } from "../figs/06";

const ID = "06_break";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const b = mkB06(wt, c);
  return [{ at: 0, native: true, el: (t) => <Break06 T={t} b={b} /> }];
} };
