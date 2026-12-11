// 10_fade — Q6 "Bet against it" (dur 48.9 s).
// SFX: s6 big_reveal (Ladder Q6) · rule ticking (hand steps to 8:30) · against whoosh_reverse (mint arrow the opposite way) · hold whoosh_tick (POS arc to 9:30)
// · n75 pop_bubble_multi (75 dots) · p22 riser→cash ("+$22,795" slams) · y67/halves confirm (6 of 7 chips · both halves ✓) · ctrl transition ("control" clock)
// · draws data_stream (10,000-dot uniform grid fills) · med pill_down (median pin drops on −$7,375) · two riser→verdict (+$22,795 pin + "2 in 10,000")
// · joke glitch (magnifier jitters) · three stamp ("CHECKED ×3") · hook tension (clock hand hovers + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Pulse, Clock, rp, NEG, POS, GOLD, C, lerp, EIO } from "../motifs";
import { D10Rule, D10Setup, D10Result, D10Ctrl, D10Dist, D10Hook } from "../figs/10";

const ID = "10_fade";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25; const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S1 = c("rule") - L; const ru = rel(S1, [c("rule"), wt("jobs", c("rule")), wt("thirty", c("rule")), c("wait"), wt("five", c("wait")), c("against"), wt("opposite", c("against")),
    c("hold"), wt("nine", c("hold")), wt("thirty", c("hold")), wt("opens", c("hold"))]);
  const S2 = c("setup") - L; const se = rel(S2, [c("setup"), wt("nasdaq", c("setup")), wt("contract", c("setup")), wt("two", c("setup")), wt("slippage", c("setup")), wt("plus", c("setup"))]);
  const S3 = c("n75") - L; const re = rel(S3, [c("n75"), wt("reports", c("n75")), c("p22"), wt("dollars", c("p22")), c("y67"), wt("six", c("y67")), c("halves"), wt("both", c("halves"))]);
  const S4 = c("ctrl") - L; const ct = rel(S4, [c("ctrl"), wt("identical", c("ctrl")), wt("eight", c("ctrl")), wt("no", c("ctrl")), c("draws"), wt("ten", c("draws")), wt("times", c("draws"))]);
  const S5 = c("med") - L; const di = rel(S5, [c("med"), wt("minus", c("med")), wt("seventy-five", c("med")), c("two"), wt("baskets", c("two")), wt("well", c("two")),
    c("joke"), wt("bug", c("joke")), c("three"), wt("times", c("three"))]);
  const S6 = c("hook") - L; const hk = rel(S6, [c("hook"), wt("when", c("hook")), wt("money", c("hook"))]);
  const fm = wt("first", 0);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={6}>
      <Rings x={560} y={500} t={t} at={0.05} c={C.peach} R={600} n={4} />
      <Pulse x={560} y={500} t={t} at={0.3} c={C.peach} R={220} n={3} />
      <g opacity={0.4}><Clock t={t} x={560} y={500} r={300} e={Math.min(1, t / 1.0)} time={false} hand={lerp(10, 35, rp(t, 0.3, fm, EIO))}
        arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, fm - 0.3, 0.5) }, { a: 35, b: 90, c: POS, e: rp(t, fm + 0.3, 1.2, EIO), w: 3 }]} marks={[{ m: 30, k: "", c: GOLD }, { m: 90, k: "", c: POS }]} /></g>
    </Ladder> },
    { at: S1, native: true, el: (t) => <D10Rule t={t} b={ru} /> },
    { at: S2, native: true, el: (t) => <D10Setup t={t} b={se} /> },
    { at: S3, native: true, el: (t) => <D10Result t={t} b={re} /> },
    { at: S4, native: true, el: (t) => <D10Ctrl t={t} b={ct} /> },
    { at: S5, native: true, el: (t) => <D10Dist t={t} b={di} /> },
    { at: S6, native: true, el: (t) => <D10Hook t={t} b={hk} /> },
  ]);
} };
