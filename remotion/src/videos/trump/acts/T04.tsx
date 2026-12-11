// 04_listen — Q1 "Does it listen?" (dur 48.8 s).
// SFX: s1 big_reveal (Ladder Q1 + rings) · guess heartbeat (heartbeat line + "?" meters pulse) · m101 ROLL 1.00 s (mint needle rolls to 1.01×, lands, holds;
// second accent when "one point zero one" is spoken) · m099 pill_down ("random minute" pill drops; needle lands on "nine") · round record_scratch (meters jolt, 0.02 bracket)
// · p9 pill_down (9.1% drops onto the post bar) · p13 pill_up (12.7% bar rises) · less glass_crack (coral crack + shake) · chips pop_bubble_multi (1.00× grid)
// · joke stamp ("HEARD IT ALL") · hook riser_2s(end) (dashed card charges → April 9 card slams back).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Pulse, XMeter } from "../motifs";
import { L4Meters, L4Bars, L4Eve, L4Chips, L4Hook } from "../figs/04";

const ID = "04_listen";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const g0 = c("guess") - 0.25; const gw = (w: string, from: string) => wt(w, c(from)) - g0;
  const met = [c("guess") - g0, c("typ") - g0, c("m101") - g0, gw("one", "m101"), c("m099") - g0, wt("nine", wt("point", c("m099")) + 0.1) + 0.3 - g0, c("round") - g0, gw("rounding", "round")];
  const b0 = c("big") - 0.25; const bw = (w: string, from: string) => wt(w, c(from)) - b0;
  const bars = [c("big") - b0, bw("three", "big"), c("p9") - b0, bw("nine", "p9"), c("p13") - b0, bw("thirteen", "p13"), c("less") - b0, bw("nothing", "less")];
  const ev = c("eve"); const eve = [wt("evening", ev) - ev, wt("weekends", ev) - ev, wt("asleep", ev) - ev];
  const tp = c("topics"); const tw = (w: string, from: string) => wt(w, c(from)) - tp;
  const chips = [tw("polls", "topics"), tw("tv", "topics"), tw("politics", "topics"), c("chips") - tp, tw("nicknames", "chips"), tw("one", "chips"), c("joke") - tp, tw("none", "joke"), c("hook") - tp];
  const h0 = c("hook") - 0.25; const hook = [0.25, wt("april", c("hook")) - h0, c("next") - h0, wt("words", c("next")) - h0, wt("different", c("next")) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}>
      <Rings x={560} y={500} t={t} at={0.05} c="#7FD1D9" R={600} n={4} />
      <Pulse x={560} y={500} t={t} at={0.3} c="#7FD1D9" R={200} n={3} />
      <g opacity={0.45}><XMeter t={t} x={560} y={500} r={330} v={1} e={Math.min(1, t / 1.2)} c="#fff" showVal={false} /></g>
    </Ladder> },
    { at: g0, native: true, el: (t) => <L4Meters t={t} b={met} /> },
    { at: b0, native: true, el: (t) => <L4Bars t={t} b={bars} /> },
    { at: ev, native: true, el: (t) => <L4Eve t={t} b={eve} /> },
    { at: tp, native: true, el: (t) => <L4Chips t={t} b={chips} /> },
    { at: h0, native: true, el: (t) => <L4Hook t={t} b={hook} /> },
  ]);
} };
