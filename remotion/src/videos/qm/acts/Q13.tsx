import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { LikeFollow, Part2 } from "../../orb/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered } from "../../exits1/figs/10";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { EarningsGap } from "../figs/11";
import { Untested3, P2Code, MinuteRing, StopFirst, PastCone13 } from "../figs/13";
// 13_close — cues: two lab xyz real chain promise desc founder | part2 setup gap p2 min stop x10 like bye.  Hard hits: xyz (plug), like (pop).
// Order fixed by the narration: Lab vs .xyz (plug and play) → Hyperliquid +1,600% (small) + on-chain → past results ≠ promise → link in the description
// (NO code) → founder + not financial advice → part 2 (earnings gap ≥ 10%, one-minute data, stop first, 10×) → like and follow LAST → bye.
// CTA figures = filter-free copies from exits1/figs/11 (inline OpenHedge globe). The QM monogram never appears in this act.
const ID = "13_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const Q13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1.4 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain11 t={t} b={[R("linked", "chain"), R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <PastCone13 t={t} b={[99]} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <Untested3 t={t} b={[R("didn", "part2")]} /> },
    { at: c("setup"), native: true, el: (t) => <EarningsGap t={t} b={[R("earnings", "setup"), R("ten", "setup", "gap"), R("news", "setup", "gap"), 99]} tag={{ s: "setup 2", at: R("second", "setup") }} /> },
    { at: c("p2"), native: true, el: (t) => <P2Code t={t} b={[R("part", "p2"), R("same", "p2")]} /> },
    { at: c("min"), native: true, el: (t) => <MinuteRing t={t} b={[R("first", "min")]} /> },
    { at: c("stop"), native: true, el: (t) => <StopFirst t={t} b={[R("stop", "stop"), R("checked", "stop"), R("before", "stop")]} /> },
    { at: c("x10"), native: true, el: (t) => <Ten10 t={t} b={[R("further", "x10")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
    { at: c("bye"), native: true, el: (t) => <><Part2 t={t} /><QMark t={t} at={0.3} x={1290} y={330} size={170} /></> },
  ]);
} };
