// 10_close — the CTA close (dur 47.7 s), wired like ../../prop/acts/P12.tsx. SFX hits: lab type_burst (the terminal types), xyz switch_click (plug clicks at +0.45),
// real data_stream (ledger streams from the cue), founder impact_soft (ring burst), part2 swell_cinematic (gold ring burst at the cue, rings expand on "ten"),
// posts ROLL 1.40 s ("12,045" rolls from the cue, lands, holds ≥ 1.5 s; spec starts 0.35 s early), like pop (heart + ring burst).
// Closing order: Lab vs .xyz → Hyperliquid +1,600% (own public account, the only logo pair) → on-chain → past results aren't a promise →
// link in the description (NO code) → founder + not financial advice → part 2 (10×, 12,045 posts, to the second, 10 futures) → like & follow LAST.
// Reused CTA figures (checked): no code; they print only "+1,600%", "Part 2", "10×", labels. RealHL12's rising curve is prop's schematic to the spoken +1,600%.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Fork12, RealHL12, HitRings } from "../../prop/figs/12";
import { Pill, Svg, rp, NEG, GOLD } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Part2Data10, Q10 } from "../figs/10";
const ID = "10_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
const ROLL = 1.4;
export const K10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const sP = c("posts") - 0.35;
  const bP = [0.35, wt("trump", c("posts")), c("sec"), wt("second", c("sec")), c("mk10"), wt("ten", c("mk10")), wt("minute", c("mk10"))].map((x, i) => (i ? x - sP : x));
  const L = c("like");
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Fork12 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL12 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: c("part2"), native: true, el: (t) => <><Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /><HitRings t={t} x={960} y={450} c={GOLD} R={420} /></> },
    { at: sP, native: true, el: (t) => <Part2Data10 t={t} b={bP} roll={ROLL} /> },
    { at: c("q"), native: true, el: (t) => <Q10 t={t} b={[R("posts", "q"), R("before", "q")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.4} bF={wt("follow", L) - L} /><HitRings t={t} x={760} y={470} c={NEG} R={280} />
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></Svg></> },
  ]);
} };
