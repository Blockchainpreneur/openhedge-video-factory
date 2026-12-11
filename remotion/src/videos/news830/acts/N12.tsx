// 12_drift (dur 55.2 s) — for investors: jobs days −0.25 % vs other Fridays +0.06 % (luck 1.7 %), not consistent (year bars), NOT A LAW, the pre-Fed drift
// (49 bp, still visible, 1 in 10, lost 2025 · 2026), retires to Connecticut, hook = Oct 2022 anchors + "?".
// SFX hits: inv transition (scene in, "for investors") · m025 pill_down ("Nasdaq · daily average" pill + axis; bar drops on "minus") · fri pill_up ("other Fridays"
// chip; bar rises on "plus") · luck confirm (lilac dial + rings) · but glass_crack (the average pill cracks + shake) · neg pluck_down (coral bars on each year)
// · isnt stamp ("NOT A LAW") · drift paper_slide (JoF 2015 card) · vis ding_soft (✓ "still visible") · lost pill_down ("lost money" + 2025/2026 chips)
// · joke3 pop ("Connecticut") · hook riser (anchors return, "?"). NOTE: BRIEF's pos / fedd / p8 cues do not exist in cues.json (no beat built).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Inv12, Avg12, Years12, Drift12, Retire12, Hook12 } from "../figs/12";

const ID = "12_drift";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s: number) => (x: number) => x - s;
  const inv = [wt("never", 0), c("n74"), wt("seventy", c("n74")), wt("jobs", c("n74"))];
  const a0 = c("m025"), rA = rel(a0);
  const avg = [wt("minus", a0), c("fri"), wt("plus", c("fri")), c("luck"), wt("one", c("luck")), wt("weak", c("luck"))].map(rA);
  const y0 = c("but"), rY = rel(y0); const ng = c("neg");
  const years = [wt("consistent", y0), wt("twenty", ng), wt("twenty-two", ng), wt("twenty-five", ng), wt("twenty-six", ng), c("half"), wt("without", c("joke")), wt("law", c("joke")), c("isnt")].map(rY);
  const d0 = c("drift"), rD = rel(d0);
  const drift = [c("paper"), wt("forty-nine", c("paper")), c("vis"), c("p10"), wt("ten", c("p10")), c("lost"), wt("twenty-five", c("lost")), wt("twenty-six", c("lost"))].map(rD);
  const j0 = c("joke2"), rJ = rel(j0);
  const ret = [wt("retire", j0), wt("after", j0), wt("connecticut", c("joke3"))].map(rJ);
  const h0 = c("hook"), rH = rel(h0);
  const hook = [wt("bad", h0), wt("market", h0), wt("what", h0)].map(rH);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Inv12 t={t} b={inv} /> },
    { at: a0, native: true, el: (t) => <Avg12 t={t} b={avg} /> },
    { at: y0, native: true, el: (t) => <Years12 t={t} b={years} /> },
    { at: d0, native: true, el: (t) => <Drift12 t={t} b={drift} /> },
    { at: j0, native: true, el: (t) => <Retire12 t={t} b={ret} /> },
    { at: h0, native: true, el: (t) => <Hook12 t={t} b={hook} /> },
  ]);
} };
