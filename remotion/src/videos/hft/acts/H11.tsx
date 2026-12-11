import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { PastCone } from "../../orb2/figs/10";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { Pill, Svg, rp, POS } from "../motifs";
import { ordered, Gap11, Odds11, Q11 } from "../figs/11";
// 11_close — cues: two lab xyz real chain promise desc founder | part2 hours poly jump oil ten q like bye.  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration (wiring copied from bots/B11): Lab vs .xyz → Hyperliquid +1,600% (small, own public account, on-chain ledger)
// → every trade on-chain → past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2
// (5 ms vs 41 h, Polymarket 35% → 98% in 50 min, oil closed) → 10× → "?" → like and follow LAST (through "see you in part two").
// Reused CTA figures are filter-free and print NO code (Fork2, XyzPlug, exits1/11 copies, PastCone with its "≠" pill covered, LikeFollow).
// Hyperliquid logo only inside RealHL11 (the own-account line). OpenHedge mark never next to an exchange/fund logo otherwise.
const ID = "11_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const H11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like");
  const P2 = c("part2"), PO = c("poly");
  return ordered(ID, [
    // the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain11 t={t} b={[0.1, R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, // PastCone's own pill prints "≠" which Geist lacks: cover it with the spelled-out pill
      el: (t) => <><PastCone t={t} b={[99]} /><Svg><Pill x={1400} y={170} s="past results aren't a promise" size={30} o={rp(t, 0.2)} /></Svg></> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: P2, native: true, el: (t) => <Gap11 t={t} b={[R("part", "part2"), R("gap", "part2"), R("five", "part2"), R("forty-one", "part2", "hours"), R("hours", "part2", "hours")]} /> },
    { at: PO, native: true, el: (t) => <Odds11 t={t} b={[0, R("priced", "poly"), R("thirty-five", "poly", "jump"), R("ninety-eight", "poly", "jump"), R("fifty", "poly", "jump"),
      R("minutes", "poly", "jump"), R("oil", "poly", "oil"), R("closed", "poly", "oil")]} /> },
    { at: c("ten"), native: true, el: (t) => <><Ten10 t={t} b={[R("further", "ten")]} /><Svg><Pill x={960} y={110} s="Part 2" size={30} o={rp(t, 0.1)} />
      <path d="M140,760 C300,760 360,560 520,560" fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="6 6" />
      <circle cx={1680} cy={640} r={60} fill="none" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 6" /></Svg></> },
    { at: c("q"), native: true, el: (t) => <Q11 t={t} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
