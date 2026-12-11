// 06_data — Rung 4: fresh data (60 s). Cues: r why aqr recomp carry carryn mom sharpe gross both neg short dir def six hook.
// The Sharpe figure runs from "recomp" to "def" (one persistent zero-line axis; pills recomputed by us / gross of costs / proxies sit with the values).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Why, AqrIntro, Sharpe, Defs, Six, AddFrame } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_data"].words;
const ID = "06_data";
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const wy = { chase: R("chase", "why"), patterns: R("patterns", "why"), classic: R("classic", "why"), still: R("still", "why"), pay: R("pay", "why") };
  const aq = { aqr: R("aqr", "aqr"), large: R("large", "aqr"), free: R("free", "aqr"), two: R("two", "aqr") };
  const S0 = "recomp"; const r = (w: string, after: number) => wt(w, after) - c(S0);
  const sh = {
    rec: r("recomputed", c(S0)), recBoth: r("both", c(S0)),
    carry: c("carry") - c(S0), cStart: r("zero", c("carry")), cLand: r("seven", c("carry")) + 0.35,
    nStart: r("minus", c("carryn")), nLand: r("one", c("carryn") + 2.4) + 0.35,
    mom: c("mom") - c(S0), mStart: r("one", c("mom") + 2.3), mLand: r("two", c("mom") + 2.8) + 0.4,
    m2Start: r("zero", c("mom") + 3.9), m2Land: r("two", c("mom") + 4.5) + 0.4,
    sharpe: c("sharpe") - c(S0), gross: r("gross", c("gross")), proxies: r("proxies", c("gross")),
    both: r("both", c("both")), neg: r("negative", c("neg")), short: r("six", c("short")), years: r("years", c("short")), dec: r("decimals", c("short")),
    dir: r("direction", c("dir")), end: c("def") - c(S0),
  };
  const D = "def"; const d = (w: string, a?: string) => R(w, D, a ? c(a) : undefined);
  const df = { carry: 0, paid: R("paid", D), hold: R("hold", D), side: R("side", D), trend: R("trend", D), buying: R("buying", D), rising: R("rising", D), selling: R("selling", D), falling: R("falling", D), price: R("price-trend", D), cousins: R("cousins", D) };
  const sx = { six: R("six", "six"), senses: R("senses", "six"), w: [R("carry", "six", c("six") + 3), R("positioning", "six"), R("volatility", "six"), R("fed", "six"), R("order", "six"), R("crypto", "six")] };
  const hk = { what: R("what", "hook"), add: R("add", "hook"), est: R("estimated", "hook") };
  void d;
  return [
    // r · TRANSITION: Ladder rung 4 of 5
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={4} /> },
    // why · swarm chases two patterns; "still pay?"
    { at: c("why"), native: true, el: (t) => <Why t={t} b={wy} /> },
    // aqr · AQR logo + "AQR public data"; free sheet; two slots
    { at: c("aqr"), native: true, el: (t) => <AqrIntro t={t} b={aq} /> },
    // recomp→def · "recomputed by us"; carry 0.57 → −0.11; trend 1.12 → 0.32 on one axis; sharpe; gross + proxies; both faded; negative; 6 years; direction
    { at: c(S0), native: true, el: (t) => <Sharpe t={t} b={sh} /> },
    // def · carry glyph + trend glyph; bots' trend conditions are cousins
    { at: c(D), native: true, el: (t) => <Defs t={t} b={df} /> },
    // six · six sense glyphs land on their words
    { at: c("six"), native: true, el: (t) => <Six t={t} b={sx} /> },
    // hook · empty dashed frame + ESTIMATE tag (no numbers)
    { at: c("hook"), native: true, el: (t) => <AddFrame t={t} b={hk} /> },
  ];
} };
