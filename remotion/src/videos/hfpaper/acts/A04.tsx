// 04_deal — Ladder Q2 "One real deal" (dur 53.2 s). Spec boundaries sit 0.15 s before hard cues so every hit lands in a fully faded-in scene.
// SFX → visual: q transition (Ladder Q2 lit + GOLD rings) · pay cash ("$6,000,000" bar grows to scale + investors rings) · oid pill_down ("20%" pill drops by the gap,
// 20 % arc + "20%" slams) · shares ROLL 1.5 s → impact_heavy (39,473,684 counts, slams, shake, rings) · k33 pill_down ("−33%" slams at day 20)
// · y1 riser→end (coral charge converges) · k99 crash (">99%" slams, shake, ring drains) · all transition (GOLD deal field bursts, "every deal").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { F4Open, F4Filing, F4Conv, F4Shares, F4Clock, F4End } from "../figs/04";

const ID = "04_deal";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID); const L = 0.15;
  const open = [c("q2"), wt("real", 0), wt("like", 0)];
  const s1 = c("hcti") - L; const r1 = (v: number) => v - s1;
  const fil = [c("hcti"), wt("triangle", c("hcti")), c("date"), wt("twenty", c("date")), c("pay"), wt("six", c("pay")), wt("dollars", c("pay")), c("note"), wt("seven", c("note")),
    wt("million", c("note")), c("oid"), wt("off", c("oid")), wt("before", c("oid")), wt("happens", c("oid"))].map(r1);
  const s2 = c("conv") - L; const r2 = (v: number) => v - s2;
  const conv = [c("conv"), wt("eighty", c("conv")), c("conv2"), wt("lowest", c("conv2")), wt("closing", c("conv2")), c("conv3"), wt("five", c("conv3")), wt("days", c("conv3")),
    c("low"), c("low2"), wt("average", c("low2")), c("low3"), c("more"), wt("dip", c("more")), wt("prints", c("more")), wt("shares", c("more"))].map(r2);
  const s3 = c("shares") - L; const r3 = (v: number) => v - s3;
  const sh = [c("shares"), c("shares") + 1.5, wt("million", c("shares")), wt("thousand", c("shares")), wt("eighty-four", c("shares")), wt("shares", c("shares") + 1),
    c("joke"), wt("footnote", c("joke")), wt("forecast", c("joke"))].map(r3);
  const s4 = c("short") - L; const r4 = (v: number) => v - s4;
  const clk = [c("short"), wt("morning", c("short")), c("d20"), c("k33"), c("y1"), c("k99"), c("joke2"), wt("up", c("joke2")), wt("all", c("joke2")), wt("it", wt("all", c("joke2")) + 0.1)].map(r4);
  const s5 = c("one") - L; const r5 = (v: number) => v - s5;
  const end = [c("one"), wt("stock", c("one")), wt("nothing", c("one")), c("one2"), wt("chart", c("one2")), wt("agrees", c("one2")), wt("them", c("one2")),
    c("all"), wt("every", c("all")), wt("deal", c("all"))].map(r5);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2}><F4Open t={t} b={open} /></Ladder> },
    { at: s1, native: true, el: (t) => <F4Filing t={t} b={fil} /> },
    { at: s2, native: true, el: (t) => <F4Conv t={t} b={conv} /> },
    { at: s3, native: true, el: (t) => <F4Shares t={t} b={sh} /> },
    { at: s4, native: true, el: (t) => <F4Clock t={t} b={clk} /> },
    { at: s5, native: true, el: (t) => <F4End t={t} b={end} /> },
  ]);
} };
