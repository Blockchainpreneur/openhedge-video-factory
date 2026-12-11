import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../orb/figs/11";
import { LabBuild11, XyzNoCode11, OnChain11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered } from "../figs/11";
import { Late12, Part12, Crowd12, PM12, Ten12, Q12, RealHLP, PastP } from "../figs/12";
// 12_close — cues: two lab xyz real chain late promise desc founder | part2 lead crowd pm ten q like bye.  SFX hits: xyz (plug), like (pop).
// Order fixed by the narration: Lab vs .xyz → Hyperliquid +1,600% (small, own public account) → every trade on-chain → "copy it a minute late" (DelayClock)
// → past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2 (single wallets → whole crowd → Polymarket ↔ Wall Street
// → 10× → "?") → like and follow LAST (stays on through "see you in part two").
// Reused CTA figures are filter-free and print NO code (checked): Fork2, XyzPlug (carry2/13), exits1/11 copies, PastCone (its "≠" pill covered), LikeFollow.
// OpenHedge mark is never next to a fund/Polymarket logo; the Hyperliquid logo appears only on the own-account line (RealHL11).
const ID = "12_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz"));
  const lnk = wt("linked", c("chain")) - 0.1;
  const L = c("like");
  return ordered(ID, [
    // the fork lives ~1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHLP t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: lnk, native: true, el: (t) => <OnChain11 t={t} b={[0.1, wt("on-chain", lnk) - lnk]} /> },
    { at: c("late"), native: true, el: (t) => <Late12 t={t} b={[R("after", "late"), R("copy", "late"), R("minute", "late"), R("late", "late")]} /> },
    { at: c("promise"), native: true, // PastCone's own pill prints "≠" which Geist lacks: cover it with the spelled-out pill
      el: (t) => <PastP t={t} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    { at: c("part2"), native: true, el: (t) => <Part12 t={t} b={[R("part", "part2")]} /> },
    { at: c("lead"), native: true, el: (t) => <Crowd12 t={t} b={[R("ignored", "lead"), R("single", "lead"), c("crowd") - c("lead"), R("whole", "lead", "crowd")]} /> },
    { at: c("pm"), native: true, el: (t) => <PM12 t={t} b={[R("polymarkets", "pm"), R("moves", "pm"), R("wall", "pm"), R("follow", "pm")]} /> },
    { at: c("ten"), native: true, el: (t) => <Ten12 t={t} b={[R("bigger", "ten"), R("not", "ten"), R("entire", "ten"), R("price", "ten"), R("stock", "ten")]} /> },
    { at: c("q"), native: true, el: (t) => <Q12 t={t} b={[R("polymarket", "q"), R("knows", "q"), R("first", "q")]} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end of the act ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
