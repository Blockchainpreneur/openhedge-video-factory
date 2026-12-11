// 09_close — CTA + part 2 + like/follow LAST. Wiring from ../../tn2/acts/W09.tsx (CTA Lab vs .xyz, link in description, founder + not financial advice, part-2 intention, like/follow). No referral code, no Hyperliquid.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { ordered } from "../../bots/figs/10";
import { Pill, Svg, rp } from "../../bots/motifs";
import { Fork09, Part2_09, Ten09, Int09 } from "../../bots3/figs/09";
import { Q09, Fwd3 } from "../figs/09";

const ID = "09_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Fork09 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <Part2_09 t={t} b={{ part: 0.05, want: R("want", "part2") }} /> },
    { at: c("fwd"), native: true, el: (t) => <Fwd3 t={t} b={{ fresh: R("fresh", "fwd"), costs: R("costs,", "fwd"), month: R("month", "fwd") }} /> },
    { at: c("ten"), native: true, el: (t) => <Ten09 t={t} b={{ bigger: R("bigger", "ten") }} /> },
    { at: c("int"), native: true, el: (t) => <Int09 t={t} b={{ built: R("built", "int"), intention: R("intention.", "int") }} /> },
    { at: c("q"), native: true, el: (t) => <Q09 t={t} b={{ table: R("table", "q"), win: R("win", "q") }} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
