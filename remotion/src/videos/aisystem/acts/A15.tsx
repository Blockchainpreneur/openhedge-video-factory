// 15_close (dur 46.5 s) — the CTA close, wired like ../../news830/acts/N14.tsx with our part-2 beat. Order (as narrated): two ways → Lab → .xyz (plug and play, nothing to code)
// → Hyperliquid +1,600% (public account) → on-chain → past results aren't a promise → link in the description (NO code) → founder + not financial advice
// → part 2 (10×) → 1,000 day-trading strategies · 3.58M trades · 10 futures markets, settings frozen · one survives · not AI → like & follow LAST → bye.
// SFX hits: lab type_burst (terminal types from 0.2) · xyz click+confirm (plug clicks right after the cue, switch on "set") · real data_stream (ledger streams)
// · part2 swell (gold rings + "Part 2") · k1000 ROLL 1.0 s ("1,000" counts, lands + rings = impact_soft) · surv ding (the survivor crowned) · like pop (heart + rings).
// Reused CTA figures (checked 2026-12-03, filter-free, no code, no other video's numbers): Fork12 ("two ways", Lab, .xyz) · LabBuild11 · XyzPlug · XyzNoCode11 · Chain10
// · NoPromise10 · TwoPaths11 ("link in the description") · Founder11 (OpenHedge mark alone + "founder" + "not financial advice") · Part2Ten ("Part 2", "10×", "further").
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
import { RealHL15, Part2Study15, Like15 } from "../figs/15";

const ID = "15_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A15: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const k0 = c("k1000"); const K = (x: number) => x - k0;
  const study = [K(c("m358")), K(c("frz")), K(wt("frozen", c("frz"))), K(c("surv")), K(c("notai"))];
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
    { at: c("part2"), native: true, el: (t) => <><Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /><HitRings t={t} x={960} y={450} c={GOLD} R={420} /></> },
    { at: k0, native: true, el: (t) => <Part2Study15 t={t} b={study} /> },
    { at: L, native: true, el: (t) => <Like15 t={t} b={[wt("follow", L) - L, wt("quant", L) - L, wt("model", L) - L, c("bye") - L]} /> },
  ]);
} };
