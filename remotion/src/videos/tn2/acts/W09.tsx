// 09_close — CTA + part 2 + like/follow LAST. Wiring copied from ../../bots3/acts/W09.tsx minus every Hyperliquid / on-chain / v2-frozen beat. No referral code.
// SFX cues: two transition (fork), lab, xyz plug click, desc (link pill, NO code), part2 riser, fwd ice (empty months), ten, int, q riser ("?"), like pop (LikeFollow), bye.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { ordered } from "../../bots/figs/10";
import { Pill, Svg, rp } from "../../bots/motifs";
import { Fork09, Part2_09, Fwd09, Ten09, Int09 } from "../../bots3/figs/09";
import { BoxQ09 } from "../figs/09";

const ID = "09_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    // two · the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork09 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away; "set and forget" on "set"
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    // desc · link in the description (NO code)
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    // part2 · RISER: "Part 2"
    { at: c("part2"), native: true, el: (t) => <Part2_09 t={t} b={{ part: 0.05, want: R("want", "part2") }} /> },
    // fwd · EMPTY dashed months roll out one by one (never filled); logged; month by month; bad months included
    { at: c("fwd"), native: true, el: (t) => <Fwd09 t={t} b={{ forward: R("forward", "fwd"), test: R("test", "fwd"), logged: R("logged", "fwd"), month: R("month", "fwd"), bad: R("bad", "fwd") }} /> },
    // ten · ten rings, "10×"
    { at: c("ten"), native: true, el: (t) => <Ten09 t={t} b={{ bigger: R("bigger", "ten") }} /> },
    // int · dashed, not built
    { at: c("int"), native: true, el: (t) => <Int09 t={t} b={{ built: R("built", "int"), intention: R("intention.", "int") }} /> },
    // q · RISER: the crowd and the "?"
    { at: c("q"), native: true, el: (t) => <BoxQ09 t={t} b={{ box: R("box", "q"), pay: R("pay", "q") }} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act (bye)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
