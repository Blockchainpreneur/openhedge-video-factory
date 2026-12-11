// 05_markets — Q2 "Which markets listen?" (dur 45.8 s).
// SFX: s2 big_reveal (Ladder Q2 lit) · fair data_scan (10 market rows pop in sequence, each with its white own-normal ring) · cpi whoosh_tick (INFLATION chip,
// stock rows tint) · x25 ROLL 0.9 s (needle 1.0 → 2.5×, lands, holds) · fed transition (Fed logo + FED DECISION chip, needle swings back) · fx/zn laser_zap
// (TEAL lasers from the Fed logo to euro / 10y) · x45 riser→slam (ruler charges, needle slams to 4.5×) · x2 pill_down ("stocks · 2×" drops + white needle)
// · verdict ("RATES + CURRENCY" stamp) · gold pill_up (> 3×) · oil tension ("?" on oil) · oil2 tapestop (needle falls to a DASHED 1.0, no number)
// · joke4 pop ("doesn't look up") · hook riser (charge → "?" + MinuteRing).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { M5Open, M5Board, M5Hook } from "../figs/05";

const ID = "05_markets";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const open = [wt("markets", 0), wt("listen", 2)];
  const f0 = c("fair"); const w = (s: string, a: string) => wt(s, c(a)) - f0; const k = (n: string) => c(n) - f0;
  const board = [w("each", "fair"), w("own", "fair"), w("time", "fair"), k("cpi"), w("stocks", "cpi"), k("nq"), w("nasdaq", "nq"), w("russell", "nq"), k("x25"),
    k("fed"), k("fx"), w("euro", "fx"), w("yen", "fx"), k("zn"), w("ten-year", "zn"), k("x45"), k("stocks"), k("x2"), w("twice", "x2"), k("verdict"), w("currency", "verdict"),
    k("joke"), k("joke2"), k("gold"), w("three", "gold"), k("oil"), k("oil2"), w("three", "oil2"), w("ordinary", "oil2"), k("joke3"), w("speaks", "joke3"), k("joke4"), w("up", "joke4"), k("hook")];
  const h0 = c("hook"); const hook = [wt("part", h0) - h0, wt("trade", h0) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2}><M5Open t={t} b={open} /></Ladder> },
    { at: f0, native: true, el: (t) => <M5Board t={t} b={board} /> },
    { at: h0, native: true, el: (t) => <M5Hook t={t} b={hook} /> },
  ]);
} };
