import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Fork2, XyzPlug } from "../../carry2/figs/13";
import { PastCone } from "../../orb2/figs/10";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, RealHL11, OnChain11, TwoPaths11, Founder11, Ten10 } from "../../exits1/figs/11";
import { Pill, Svg, rp } from "../motifs";
import { ordered, Congress12, Q12 } from "../figs/12";
// 12_close — cues: two lab xyz real chain promise desc founder | part2 cong k33 late ten q like bye.  SFX hits: xyz (plug), k33 (roll), late (clock), like (pop).
// ORDER (blocking): Lab vs .xyz → Hyperliquid +1,600% (small, own public account, on-chain ledger) → every trade on-chain → past results aren't a promise →
// link in the description (NO code) → founder + not financial advice → Part 2 (US House, 33,000+ trades, 45-day delay, 10×) → "?" → LikeFollow LAST.
// Reused CTA figures are filter-free and print NO code. Hyperliquid logo only inside RealHL11 (own-account line). No fund logo / legend photo in this act.
const ID = "12_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const L12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const noth = wt("nothing", c("xyz")); // 8.52
  const P2 = c("part2"); const L = c("like");
  return ordered(ID, [
    // the fork lives ~1.1 s: run it ×1.8 so both branches are drawn
    { at: 0, native: true, el: (t) => <Fork2 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    // plug SFX on {xyz}: the plug clicks right away
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL11 t={t} b={[R("openhedge", "real"), R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <OnChain11 t={t} b={[0.1, R("on-chain", "chain")]} /> },
    { at: c("promise"), native: true, // PastCone's own pill prints "≠" (not in Geist): covered by the spelled-out pill
      el: (t) => <><PastCone t={t} b={[99]} /><Svg><Pill x={1400} y={170} s="past results aren't a promise" size={30} o={rp(t, 0.2)} /></Svg></> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <Founder11 t={t} b={[R("not", "founder")]} /> },
    // part2 → cong → k33 (counter lands on "thousand", holds) → late (45-day clock) in ONE figure
    { at: P2, native: true, el: (t) => <Congress12 t={t} b={[R("part", "part2"), R("rules", "part2"), R("us", "part2", "cong"), R("twenty", "part2", "cong"),
      R("over", "part2", "k33"), R("thousand", "part2", "k33"), R("trades", "part2", "k33"), R("forty-five-day", "part2", "late"), R("delay", "part2", "late")]} /> },
    { at: c("ten"), native: true, el: (t) => <Ten10 t={t} b={[R("further", "ten")]} /> },
    { at: c("q"), native: true, el: (t) => <Q12 t={t} b={[R("market", "q"), R("deadline", "q")]} /> },
    // pop SFX on {like}: LikeFollow is LAST and stays to the end ("see you in part two" = its Part 2 pill)
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.5} bF={wt("follow", L) - L} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
