// 02_context — the paper trail (dur 62.7 s; the first ~46 s are inside THE FIRST MINUTE: an event every ~0.7–1 s, ≥ 4 live elements, no failure framing).
// Persistent motif: a to-scale year trail 2003 → 2025 at the top; each artifact lights its year (packet travels between years).
// SFX → visual: ctx transition (trail draws, blank papers fan) · sw paper_slide (JFQA 2013 card + shutter) · bp114 ROLL 1.0 s "11.4 bp" (ding: halo) · bp11 pill_down "1.1 bp" bar (to scale)
// · p60 riser→cash (rings converge into the yearly-premium ring, it fills to 60 %, coins burst, ">60%") · lm paper_slide (Journal of Finance 2015) · bp49 ROLL 0.9 s "+49 bp"
// · h24 ticking (24 h arc sweeps to the GOLD Fed mark) · abdv paper_slide (AER 2003) · jump punch (step glyph jumps + shake) · bad glass_crack (coral step + cracks)
// · ap transition (packet back to 2022, the dashed day returns) · usd cash (coin ring, "$7,585" rolls on "seven…", 1 contract · 60 s) · low ticking+blip (hand ticks 8:30 → 9:33, "low 9:33")
// · rally riser→pill_up ("+596 pts off the low") · comeback paper_slide (AP card) · m24 pill_down (S&P 500 −2.4% bar) · p26 pill_up (+2.6% bar) · pc shutter+impact (Bond Buyer card)
// · shut impact_metal (AP 2025 card + shake) · d43 ROLL 0.9 s "43 days" → stamp "SHUTDOWN" · miss glitch (October slot) · joke2 record_scratch ("SKIPPED" stamp) · why tension ("?" over the 8:30 clock).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { X0Trail, X1Savor, X2Lucca, X3Abdv, X4Oct, X5Comeback, X6Presser, X7Shut, X8Why } from "../figs/02";

const ID = "02_context";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S1 = c("sw") - 0.25, S2 = c("lm") - 0.25, S3 = c("abdv") - 0.25, S4 = c("ap") - 0.25, S5 = c("ap2") - 0.25, S6 = c("pc") - 0.25, S7 = c("shut") - 0.25, S8 = c("why") - 0.25;
  const b0 = [wt("paper", 0), wt("trail", 0)];
  const b1 = rel(S1, [c("sw"), wt("thirteen", c("sw")), c("sw2"), wt("wilson", c("sw2")), c("bp114"), wt("days", c("bp114")), wt("stocks", c("bp114")), wt("eleven", c("bp114")), wt("points", c("bp114")),
    c("bp11"), wt("one", c("bp11")), c("p60"), wt("percent", c("p60")), c("p60b"), wt("yearly", c("p60b"))]);
  const b2 = rel(S2, [c("lm"), wt("fifteen", c("lm")), c("lm2"), wt("journal", c("lm2")), c("bp49"), wt("points", c("bp49")), c("h24"), wt("twenty-four", c("h24")), c("h24b"), wt("fed", c("h24b"))]);
  const b3 = rel(S3, [c("abdv"), wt("currencies", c("abdv")), c("jump"), wt("news", c("jump")), c("bad"), c("bad2"), wt("harder", c("bad2"))]);
  const b4 = rel(S4, [c("ap"), wt("october", c("ap")), c("usd"), wt("contract", c("usd")), wt("drop", c("usd")), wt("seven", c("usd")), wt("dollars", c("usd")),
    c("low"), wt("low", c("low")), wt("nine", c("low")), c("rally"), wt("five", c("rally")), wt("ninety-six", c("rally")), wt("back", c("rally"))]);
  const b5 = rel(S5, [c("ap2"), c("comeback"), wt("years", c("comeback")), c("m24"), wt("down", c("m24")), c("p26"), wt("six", c("p26"))]);
  const b6 = rel(S6, [c("pc"), wt("nineteen", c("pc")), c("pc2"), wt("decision", c("pc2")), wt("live", c("pc2")), wt("press", c("pc2"))]);
  const b7 = rel(S7, [c("shut"), c("d43"), wt("shutdown", c("d43")), c("miss"), wt("october", c("miss")), wt("jobs", c("miss")), wt("never", c("miss")), c("joke"), wt("month", c("joke")), c("joke2")]);
  const b8 = rel(S8, [c("why"), wt("eight", c("why"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <X0Trail t={t} b={b0} /> },
    { at: S1, native: true, el: (t) => <X1Savor t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <X2Lucca t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <X3Abdv t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <X4Oct t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <X5Comeback t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <X6Presser t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <X7Shut t={t} b={b7} /> },
    { at: S8, native: true, el: (t) => <X8Why t={t} b={b8} /> },
  ]);
} };
