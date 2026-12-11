// 09_close — CTA + part 2 + like/follow LAST (26.4 s). Wiring copied from ../../bots3/acts/W09.tsx with tn1 cues (lab, xyz, link, fnd, part2, int, like). No code, no referral.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { ordered } from "../../bots/figs/10";
import { Pill, Svg, rp, TEAL, LILAC, POS } from "../../bots/motifs";
import { Part2T, IntT } from "../figs/09";
import { Amb, Hits } from "../figs/01";

const ID = "09_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  const amb = (t: number) => <Svg><Amb t={t} o={0.8} /></Svg>;
  return ordered(ID, [
    { at: c("lab"), native: true, el: (t) => <>{amb(t)}<LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} />
      <Svg><Hits t={t} rays list={[[R("apply", "lab"), 1440, 630, LILAC, 320], [R("lab", "lab", wt("openhedge", c("lab"))), 1440, 760, LILAC, 300]]} /></Svg></> },
    { at: c("xyz"), native: true, el: (t) => <>{amb(t)}<XyzPlug t={t} b={[0.45, R("set", "xyz")]} />
      <Svg><Hits t={t} list={[[R("plug", "xyz"), 720, 470, TEAL, 300], [R("forget", "xyz"), 1500, 470, POS, 320]]} rays /></Svg></> },
    { at: noth, native: true, el: (t) => <>{amb(t)}<XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} />
      <Svg><Hits t={t} list={[[wt("code", noth) - noth, 560, 400, "#fff", 300], [wt("openhedge", noth) - noth, 1400, 580, TEAL, 340], [wt("z.", noth) - noth, 1400, 720, TEAL, 300]]} rays /></Svg></> },
    { at: c("link"), native: true, el: (t) => <>{amb(t)}<TwoPaths11 t={t} />
      <Svg><Hits t={t} list={[[R("link", "link"), 960, 840, "#fff", 300], [R("description", "link"), 960, 840, TEAL, 360]]} rays /></Svg></> },
    { at: c("fnd"), native: true, el: (t) => <>{amb(t)}<Founder11 t={t} b={[R("not", "fnd")]} />
      <Svg><Hits t={t} list={[[R("founder", "fnd"), 960, 440, "#fff", 300], [R("advice", "fnd"), 960, 820, "#fff", 300]]} rays /></Svg></> },
    { at: c("part2"), native: true, el: (t) => <Part2T t={t} b={{ part: 0.05, two: R("two", "part2"), goes: R("goes", "part2"), ten: R("ten", "part2"), times: R("times", "part2"), further: R("further", "part2"), rules: R("rules", "part2"), shorts: R("shorts", "part2"), every: R("every", "part2"), add: R("add-on", "part2") }} /> },
    { at: c("int"), native: true, el: (t) => <IntT t={t} b={{ intention: R("intention", "int"), not: R("not", "int"), built: R("built", "int"), yet: R("yet", "int") }} /> },
    { at: L, native: true, el: (t) => <>{amb(t)}<LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
