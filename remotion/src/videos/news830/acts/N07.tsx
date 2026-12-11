// 07_direction — Q4 "Does minute 1 call the day?" (dur 51.5 s).
// SFX: s4 big_reveal (Ladder Q4 lit + rings) · p47/p48/p40 pill_down (category pills drop; bars land on the spoken numbers) · coin coin+ding (coin flips, lands "50%")
// · joke record_scratch (coin jolts, "Bloomberg terminal") · m03 glass_crack (needle snaps to −0.3, cracks, hero slams) · back whoosh_reverse (seesaw tips back)
// · two ticking (Fed clock hand steps to 2:00) · twothirty transition (2:30 mark + rings) · p73 ROLL 1.0 s → heavy (ring 0 → 73 %) · x2 pill_up ("×2")
// · opp glitch (TwoReads jitter + flip) · joke3 soft (stamp TRAILER ≠ MOVIE) · hook riser (end: dot field slams in + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Pulse, Clock, rp, LILAC, NEG, POS, GOLD, lerp, EIO } from "../motifs";
import { D7Match, D7Corr, D7Fed, D7Presser, D7Twice, D7Trailer, D7Hook } from "../figs/07";

const ID = "07_direction";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25;
  const S1 = c("five") - L; const m = [c("five"), wt("five", c("five")), wt("hour", c("five")), c("p47"), wt("forty-seven", c("p47")), c("p48"), wt("forty-eight", c("p48")),
    c("p40"), wt("forty", c("p40")), c("coin"), wt("fifty", c("coin")), c("joke"), wt("bloomberg", c("joke"))].map((x) => x - S1);
  const S2 = c("corr") - L; const co = [wt("jobs", c("corr")), wt("fed", c("corr")), wt("correlation", c("corr")), wt("negative", c("corr")), c("m03"), wt("three", c("m03")),
    c("back"), wt("partly", c("back"))].map((x) => x - S2);
  const S3 = c("fed") - L; const fe = [wt("fed", c("fed")), c("two"), wt("two", c("two")), c("twothirty"), wt("thirty", c("twothirty"))].map((x) => x - S3);
  const S4 = c("n52") - L; const pr = [wt("fifty-two", c("n52")), wt("decisions", c("n52")), c("p73"), wt("bigger", c("p73")), wt("seventy-three", c("p73"))].map((x) => x - S4);
  const S5 = c("x2") - L; const tw = [c("x2"), wt("twice", c("x2")), wt("big", c("x2")), c("opp"), wt("opposite", c("opp")), wt("nearly", c("opp"))].map((x) => x - S5);
  const S6 = c("joke2") - L; const tr = [wt("trailer", c("joke2")), c("joke3"), wt("movie", c("joke3")), c("hook")].map((x) => x - S6);
  const S7 = c("hook") - L; const hk = [c("hook"), wt("strategies", c("hook")), wt("news", c("hook"))].map((x) => x - S7);
  const q = wt("does", 0), fm = wt("first", q);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={4}>
      <Rings x={560} y={500} t={t} at={0.05} c={LILAC} R={600} n={4} />
      <Pulse x={560} y={500} t={t} at={0.3} c={LILAC} R={220} n={3} />
      <g opacity={0.4}><Clock t={t} x={560} y={500} r={300} e={Math.min(1, t / 1.0)} time={false} hand={lerp(10, 30, rp(t, q, 1.2, EIO))}
        arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, fm, 0.5) }, { a: 35, b: 95, c: POS, e: rp(t, fm + 0.4, 1.2, EIO), w: 3 }]} marks={[{ m: 30, k: "", c: GOLD }]} /></g>
    </Ladder> },
    { at: S1, native: true, el: (t) => <D7Match t={t} b={m} /> },
    { at: S2, native: true, el: (t) => <D7Corr t={t} b={co} /> },
    { at: S3, native: true, el: (t) => <D7Fed t={t} b={fe} /> },
    { at: S4, native: true, el: (t) => <D7Presser t={t} b={pr} /> },
    { at: S5, native: true, el: (t) => <D7Twice t={t} b={tw} /> },
    { at: S6, native: true, el: (t) => <D7Trailer t={t} b={tr} /> },
    { at: S7, native: true, el: (t) => <D7Hook t={t} b={hk} /> },
  ]);
} };
