// 09_cta (25.9 s) — the ONLY CTA of the video. Locked stop → loop → OpenHedge logo alone + SRC.product lines → openhedge.xyz → link in description (NO code)
// → founder · not financial advice → like & follow LAST (local LikeFollow copy without A13's "Part 2" pill). No Lab, no part 2, no Hyperliquid, no indicators.
// SFX: hard lock thud, copy glitch, algo loop ticks, sp big_reveal, opt/lev pill_up (+ dial whir), tgt tick-roll → land, risk soft, apply typing + plug click, link pill, fnd, like pop.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Hard09, Loop09, Product09, Apply09, LikeFollow09 } from "../figs/09";

const ID = "09_cta";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, cue: string, after?: number) => wt(w, after ?? c(cue)) - c(cue);
  const SP = c("sp"), AP = c("apply"), L = c("like");
  const S = (w: string, after: number) => wt(w, after) - SP; const A = (w: string, after: number) => wt(w, after) - AP;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Hard09 t={t} b={{ disc: R("discipline", "hard"), hardest: R("hardest", "hard"), copy: R("copy", "hard"), end: c("algo") }} /> },
    { at: c("algo"), native: true, el: (t) => <Loop09 t={t} b={{ algorithm: R("algorithm", "algo"), doit: R("it.", "algo") }} /> },
    { at: SP, native: true, el: (t) => <Product09 t={t} b={{ oh: S("openhedge", SP), s: S("s", SP + 0.5), strategy: S("strategy", SP), opt: c("opt") - SP, lev: c("lev") - SP, levw: S("leverage", c("lev")),
      tgt: c("tgt") - SP, fortytwo: S("forty-two", c("tgt")), percent: S("percent", c("tgt")), risk: c("risk") - SP, target2: S("target", c("risk")), promise: S("promise", c("risk")),
      levw2: S("leverage", c("risk")), lose: S("lose", c("risk")) }} /> },
    { at: AP, native: true, el: (t) => <Apply09 t={t} b={{ apply: A("apply", AP), xyz: A("z.", AP), link: A("link", c("link")), desc: A("description", c("link")),
      fnd: c("fnd") - AP, founder: A("founder", c("fnd")), advice: A("advice", c("fnd")) }} /> },
    { at: L, native: true, el: (t) => <LikeFollow09 t={t} bL={R("like", "like") + 0.35} bF={R("follow", "like")} /> },
  ]);
} };
