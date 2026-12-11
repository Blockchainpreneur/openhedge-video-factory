// 10_cta (28.6 s) — the ONLY CTA of TN1B. Figures take ACT-local time T (el: t => <Fig T={t + at} />).
// OpenHedge globe (LogoAt) + "S&P 500", "optimized algorithmically", "variable leverage", "target 42%/yr" + "target, not a promise", openhedge.xyz, like/follow LAST.
// No indicators, no referral code, no "done for you", no Hyperliquid.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import { Hard10, Algo10, Cta10 } from "../figs/10";

const ID = "10_cta";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const w = (word: string, cue: string) => wt(word, c(cue));
  const b = {
    hard: w("hard", "hard"), every: w("every", "hard"), day: w("day", "hard"), flinch: w("flinching", "hard"),
    algo: c("algo"), algorithm: w("algorithm", "algo"), end: c("sp"),
    sp: c("sp"), oh: w("openhedge", "sp"), snp: wt("s", w("an", "sp")),
    opt: c("opt"), lev: c("lev"), tgt: c("tgt"), risk: c("risk"), apply: c("apply"), link: c("link"), fnd: c("fnd"),
    like: c("like"), follow: w("follow", "like"),
  };
  return [
    // hard · daily calendar ring + steady line vs flinch
    { at: 0, native: true, el: (t) => <Hard10 T={t} b={b} /> },
    // algo · the four rules flow into a circuit chip
    { at: b.algo, native: true, el: (t) => <Algo10 T={t + b.algo} b={b} /> },
    // sp … like · the CTA (globe logo is HTML, layered over the SVG)
    { at: b.sp, native: true, el: (t) => <><Cta10 T={t + b.sp} b={b} /><LogoAt slug="openhedge" t={t + b.sp} at={b.oh} x={802} y={120} h={90} /></> },
  ];
} };
