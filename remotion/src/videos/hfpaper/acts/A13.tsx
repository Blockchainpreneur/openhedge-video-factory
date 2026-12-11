// 13_close (dur 41.9 s) — the CTA close, wired like aisystem/acts/A15.tsx (verified, filter-free CTA figures). Order (as narrated): two ways → Lab → .xyz (plug and play,
// set and forget, nothing to code) → Hyperliquid public account +1,600% → every trade on-chain → past results aren't a promise → link in the description (NO code on screen)
// → founder + not financial advice → part 2 (10×, further) → both clues stacked on every deal + real borrow quotes vs the simulated 15%/yr fee → like & follow LAST → bye.
// SFX hits: two transition (the fork draws) · xyz switch_click + blip (plug clicks right after the cue, switch on "set") · part2 riser→big_reveal (gold rings + "Part 2").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { XyzPlug } from "../../carry2/figs/13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Fork12, HitRings } from "../../prop/figs/12";
import { Like15, RealHL15 } from "../../aisystem/figs/15";
import { Hit13, P2Clues13 } from "../figs/13";

const ID = "13_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const P2 = c("part2") - 0.1;
  const S9 = c("p2a") - 0.15; const Q = (x: number) => x - S9;
  const L = c("like");
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Fork12 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.1, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL15 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: P2, native: true, el: (t) => <><Part2Ten t={t} b={[wt("ten", c("part2")) - P2, wt("further", c("part2")) - P2]} /><Hit13 t={t} at={0.12} x={960} y={450} /></> },
    { at: S9, native: true, el: (t) => <P2Clues13 t={t} b={[Q(wt("stacked", c("p2a"))), Q(wt("every", c("p2a"))), Q(c("p2b")), Q(wt("real", c("p2b"))), Q(wt("simulated", c("p2b")))]} /> },
    { at: L, native: true, el: (t) => <Like15 t={t} b={[wt("follow", L) - L, wt("quant", L) - L, wt("model", L) - L, c("bye") - L]} /> },
  ]);
} };
