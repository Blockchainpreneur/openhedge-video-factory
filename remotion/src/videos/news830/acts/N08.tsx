// 08_switch — Q5 "What to switch off?" (dur 79.4 s).
// SFX: s5 big_reveal (Ladder Q5) · k1000 pop_bubble_multi (1,000 dots pop, counter) · cmp whoosh_tick (scan line + "news days vs other days") · p78 pill_up (mint bars + pill rise)
// · p62 pill_down ("worse" pill drops, coral bars) · surv swell_air (one dot → crowned ORB ring) · three glass_crack (3 chips crack) · m52 crash (−$52,270 bar + shake)
// · p149 cash (+$149,095 bar + rays) · k96 ROLL 1.2 s ($96,825) · k149 riser end (counter rolls on to $149,095) · p54 slam (+54%) · none gavel (Fed day card slams)
// · joke pop (meeting card) · luck confirm (LuckDial 1.8 %) · hook riser (end: first-move arrow + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Pulse, NEG, W } from "../motifs";
import { Sun } from "../figs/07";
import { D8Set, D8Bars, D8Surv, D8Money, D8Skip, D8None, D8Luck, D8Cal, D8Hook } from "../figs/08";

const ID = "08_switch";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25; const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S1 = c("k1000") - L; const set = rel(S1, [c("k1000"), wt("thousand", c("k1000")), wt("settings", c("k1000")), c("nine"), wt("types", c("nine")), wt("ten", c("nine")), c("cmp"), wt("other", c("cmp")), c("clean")]);
  const S2 = c("mr") - L; const w62 = wt("sixty-two", c("p62"));
  const bars = rel(S2, [wt("stretched", c("mr")), c("vwap"), wt("rsi", c("vwap")), wt("bollinger", c("vwap")), c("p78"), wt("seventy-eight", c("p78")), c("orb"), wt("gap", c("orb")), c("p62"), w62, wt("seventy", w62 + 0.1)]);
  const S3 = c("surv") - L; const sv = rel(S3, [c("surv"), wt("survived", c("surv")), wt("study", c("surv")), c("three"), wt("kinds", c("three")), wt("lost", c("three"))]);
  const S4 = c("m52") - L; const mo = rel(S4, [c("m52"), wt("minus", c("m52")), wt("dollars", c("m52")), c("p149"), wt("plus", c("p149")), wt("ninety-five", c("p149"))]);
  const S5 = c("skip") - L; const sk = rel(S5, [wt("skipping", c("skip")), c("k96"), wt("ninety-six", c("k96")), c("k149"), wt("ninety-five", c("k149")), c("p54")]);
  const S6 = c("none") - L; const no = rel(S6, [c("none"), wt("fed", c("none")), wt("no", c("none")), c("joke"), wt("business", c("joke")), wt("like", c("joke"))]);
  const S7 = c("y67") - L; const lk = rel(S7, [wt("lost", c("y67")), wt("six", c("y67")), c("luck"), wt("random", c("luck")), wt("badly", c("luck")), wt("less", c("luck"))]);
  const S8 = c("cal") - L; const ca = rel(S8, [wt("filter", c("cal")), wt("calendar", c("cal")), c("hook")]);
  const S9 = c("hook") - L; const hk = rel(S9, [c("hook"), wt("back", c("hook")), wt("bet", c("hook"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5}>
      <Rings x={560} y={500} t={t} at={0.05} c={NEG} R={600} n={4} />
      <Pulse x={560} y={500} t={t} at={0.3} c={NEG} R={220} n={3} />
      <Sun t={t} x={560} y={500} r={330} n={1000} e={Math.min(1, t / 2.5)} c={W(0.5)} dot={1.4} o={0.35} />
    </Ladder> },
    { at: S1, native: true, el: (t) => <D8Set t={t} b={set} /> },
    { at: S2, native: true, el: (t) => <D8Bars t={t} b={bars} /> },
    { at: S3, native: true, el: (t) => <D8Surv t={t} b={sv} /> },
    { at: S4, native: true, el: (t) => <D8Money t={t} b={mo} /> },
    { at: S5, native: true, el: (t) => <D8Skip t={t} b={sk} /> },
    { at: S6, native: true, el: (t) => <D8None t={t} b={no} /> },
    { at: S7, native: true, el: (t) => <D8Luck t={t} b={lk} /> },
    { at: S8, native: true, el: (t) => <D8Cal t={t} b={ca} /> },
    { at: S9, native: true, el: (t) => <D8Hook t={t} b={hk} /> },
  ]);
} };
