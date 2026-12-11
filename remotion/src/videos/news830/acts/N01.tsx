// 01_cold — the impossible question (dur 27.6 s). An event every ~0.7–1 s on spoken words, ≥ 4 live elements per beat. Zero failure spoilers.
// Spec boundaries sit 0.05–0.25 s BEFORE hard cues so every hit lands inside a fully faded-in scene.
// SFX → visual: q1 slam (8:30 clock slams + huge "8:30 AM") · q1b whoosh+data (hero flies onto the chart's 8:30 anchor, Nasdaq logo, GOLD packets)
// · q2 glitch_down + ROLL 1.0 s "−379" (lands with drop_bass: halo + shake) · q2b ticking (one GOLD lap "60 s") · q3 riser (rings converge into the low)
// · q3b pill_up (mint "closed higher") · q4 transition (the day collapses into one dot) · q4b ROLL 1.0 s "210" · q5 pop_bubble_multi (210 dots, 52/80/78)
// · q6 paper_slide (calendar "OCT 13" + shutter) · q6b punch+heartbeat (GOLD "inflation" + ECG) · q7 drop_bass (coral "BAD NEWS" drops) · q7b riser→pill_up (mint "MARKET UP", swap)
// · o1 transition (promises rise) · o1b pill_up ("50× the movement") · o2 whoosh_tick · o2b pill_up (TEAL wave "really moves") · o3 riser · o3b stamp+ding ("PASSED EVERY LUCK TEST")
// · o4 plug click · loop tension ("accident?") · loop2 impact_soft ("pattern?" + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { Plug } from "../../exits1/figs/01";
import { ordered } from "../../bots/figs/10";
import { LogoAt } from "../../gpt2/media";
import { C1Open, C4Tested, C6Paradox, PromX, RelTop, C9Loop } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("q4") - 0.25, S3 = c("q6") - 0.25, S5 = c("o1") - 0.05, S6 = c("o2") - 0.25, S7 = c("o3") - 0.25, S8 = c("o4") - 0.25, S9 = c("loop") - 0.25;
  const b1 = [wt("a", 0), c("q1b"), wt("futures", c("q1b")), wt("drop", c("q1b")), c("q2"), wt("points", c("q2")), c("q2b"), wt("sixty", c("q2b")), wt("seconds", c("q2b")), c("q3"), wt("close", c("q3")), c("q3b")];
  const b2 = rel(S2, [c("q4"), wt("tested", c("q4")), c("q4b"), wt("releases", c("q4b")), c("q5"), wt("find", c("q5")), wt("out", c("q5")), wt("why", c("q5"))]);
  const b3 = rel(S3, [c("q6"), wt("twenty-two", c("q6")), c("q6b"), wt("hot", c("q6b")), c("q7"), wt("news", c("q7")), c("q7b"), wt("up", c("q7b"))]);
  const b5 = rel(S5, [c("o1"), wt("seventeen", c("o1")), wt("hours", c("o1")), c("o1b"), wt("fifty", c("o1b")), wt("times", c("o1b")), wt("movement", c("o1b"))]);
  const b6 = rel(S6, [c("o2"), wt("fed", c("o2")), c("o2b"), wt("moves", c("o2b")), c("o3")]);
  const b7 = rel(S7, [c("o3"), wt("trade", c("o3")), c("o3b"), wt("luck", c("o3b")), wt("test", c("o3b"))]);
  const pp = wt("plug-and-play", c("o4")) - S8;
  const b9 = rel(S9, [c("loop"), c("loop2"), wt("pattern", c("loop2"))]);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <C1Open t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <C4Tested t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <C6Paradox t={t} b={b3} /> },
    { at: S5, native: true, el: (t) => <><Promises4 t={t} on={[0.05, 0.17, 0.29, 0.41]} focus={t > b5[1] - 0.2 ? 0 : undefined} /><PromX t={t} i={0} b={b5} /><RelTop t={t} at={0.1} /></> },
    { at: S6, native: true, el: (t) => <>{P4(1)(t)}<PromX t={t} i={1} b={b6} /><RelTop t={t} /><LogoAt slug="federal-reserve" t={t} at={b6[1] - 0.1} x={750} y={232} h={64} /></> },
    { at: S7, native: true, el: (t) => <>{P4(2)(t)}<PromX t={t} i={2} b={b7} /><RelTop t={t} /></> },
    { at: S8, native: true, el: (t) => <><Plug t={t} click={0.25} bRun={pp} bCode={pp + 0.6} /><RelTop t={t} /></> },
    { at: S9, native: true, el: (t) => <C9Loop t={t} b={b9} /> },
  ]);
} };
