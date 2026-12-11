// 14_close (dur 50.4 s) — the CTA close, wired like ../../trump/acts/T13.tsx. Order (as narrated): Lab vs .xyz → Hyperliquid +1,600% (own public account)
// → on-chain → past results aren't a promise → link in the description (NO code) → founder + not financial advice → part 2 (10×) → study (9 · 1,000 · 3.58M,
// the survivor) → "?" → like & follow LAST → bye.
// SFX hits: lab type_burst (terminal types) · xyz click+confirm+ding (plug clicks at +0.45, toggle on "set") · real data_stream (ledger streams from the cue)
// · promise pop · founder soft (ring burst) · part2 swell_cinematic (gold rings, "10×" on "ten") · set ROLL 1.0 s ("1,000" counts, lands + rings)
// · m358 heavy ("3.58M" slams) · q tension ("?") · like pop (heart + rings) · bye ding (rings on the follow ring + "see you in Part 2").
// Reused CTA figures (checked 2026-12-02): print no code and no other video's numbers — only "Lab", ".xyz", "two ways", "OpenHedge Lab", "OpenHedge.xyz",
// "plug and play", "set and forget", "nothing to code", "every trade", "on-chain", "no trust needed", "now", "past results aren't a promise",
// "link in the description", "founder", "not financial advice", "Part 2", "10×", "further", "like", "follow". RealHL is a local copy without the OpenHedge mark.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { XyzPlug } from "../../carry2/figs/13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Fork12, HitRings } from "../../prop/figs/12";
import { GOLD } from "../motifs";
import { RealHL14, Study14, Q14, Like14 } from "../figs/14";

const ID = "14_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N14: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const s0 = c("study"); const S = (w: string, from: string) => wt(w, c(from)) - s0;
  const study = [S("five", "study"), c("n9") - s0, S("strategies", "n9"), c("set") - s0, S("settings", "set"), c("m358") - s0, S("trades", "m358"), c("surv") - s0, S("survivor", "surv")];
  const L = c("like");
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Fork12 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL14 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: c("part2"), native: true, el: (t) => <><Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /><HitRings t={t} x={960} y={450} c={GOLD} R={420} /></> },
    { at: s0, native: true, el: (t) => <Study14 t={t} b={study} /> },
    { at: c("q"), native: true, el: (t) => <Q14 t={t} b={[R("built", "q"), R("now", "q")]} /> },
    { at: L, native: true, el: (t) => <Like14 t={t} b={[wt("follow", L) - L, wt("quant", L) - L, wt("model", L) - L, c("bye") - L]} /> },
  ]);
} };
