import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { TwoArcs, Trio, Camps, Pooled, Asterisk, Fresh, Rose9 } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_split"].words;
// 08_split — cues: q4 str exs weak exw bb sto rsi ma don kel pool plus rules yrs minus r53 neg honest after fresh q covid.
// Hard hit (SFX): plus (shock on the strength ring on the cue). Ends on the weakness rose with "?" → 2020 (hands off to 09).
const ID = "08_split";
export const E08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const str = c("str"), weak = c("weak"), exs = c("exs"), exw = c("exw");
  const sStr = wt("strength", str), sWeak = wt("weakness", weak);
  const bS = [wt("rsi", exs), wt("stochastic", exs), wt("close", exs)].map((x) => x - exs);
  const bW = [wt("below", exw), wt("crossovers", exw), wt("new", exw), wt("fifty-two-week", exw)].map((x) => x - exw);
  const bb = c("bb");
  const on = ["bb", "sto", "rsi", "ma", "don", "kel"].map((k) => c(k) - bb);
  const land = [wt("six", wt("of", bb)), wt("six", wt("of", c("sto"))), wt("fifteen", c("rsi")), wt("thirty", c("ma")), wt("five", c("don")), wt("three", c("kel"))].map((x) => x - bb);
  const pl = wt("together", c("pool"));
  const plus0 = wt("plus", c("plus")), minus0 = wt("minus", c("minus"));
  const pb = { plus0, plusLand: wt("eight", plus0), rules36: c("rules"), weeks: wt("five", c("rules")), yrs: c("yrs"), yrsLand: wt("nine", c("yrs")),
    minus0, minusLand: wt("four", minus0), r53: c("r53"), neg: c("neg"), negLand: wt("nine", c("neg")), hit: c("plus") };
  const PB = Object.fromEntries(Object.entries(pb).map(([k, v]) => [k, v - pl])) as typeof pb;
  const honest = c("honest"), after = wt("after", c("after")), fresh = c("fresh"), q = c("q"), covid = c("covid"), pay = wt("pay", q);
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={4} /> },
    // str · the hero arc; the sell dot fires at the top on "strength"
    { at: str, native: true, el: (t) => <TwoArcs t={t} mode={0} b={[sStr - str]} /> },
    // exs · RSI dial · stochastic over 80 · Bollinger upper band
    { at: exs, native: true, el: (t) => <Trio t={t} side="str" b={bS} /> },
    // weak · the mirrored drop arc; the breakdown sell fires at the bottom on "weakness"
    { at: weak, native: true, el: (t) => <TwoArcs t={t} mode={1} b={[sWeak - weak]} /> },
    // exw · below the average · crossovers · new 20-day / 52-week lows
    { at: exw, native: true, el: (t) => <Trio t={t} side="weak" b={bW} /> },
    // bb…kel · the two dotted lattices fill dot by dot; each fraction lands on its spoken denominator
    { at: bb, native: true, el: (t) => <Camps t={t} on={on} land={land} /> },
    // pool · +0.38% (36 rules, ~5 weeks, 7 of 9) vs −0.34% (53 rules, 7 of 9 negative) with the per-year lollipops
    { at: pl, native: true, el: (t) => <Pooled t={t} b={PB} /> },
    // honest · the asterisk; "found after looking"
    { at: honest, native: true, el: (t) => <Asterisk t={t} b={[after - honest]} /> },
    // fresh · seen data 2018 → 2026 | fresh data beyond the line
    { at: fresh, native: true, el: (t) => <Fresh t={t} b={[wt("fresh", fresh + 1) - fresh, wt("counts", fresh) - fresh]} /> },
    // q · the per-year rose of selling weakness, "?" on "pay"; covid · 2020 lights up (09 continues on the same rose)
    { at: q, native: true, el: (t) => <><Rose9 t={t} focus={[[2, covid - q]]} tag={{ s: "2020", at: covid - q, i: 2, bg: "#A6EBC5" }} shock={[[covid - q, "#A6EBC5"]]} />
      {t < covid - q + 0.3 && <QMark t={t} at={pay - q - 0.3} x={400} y={430} size={200} />}</> },
  ];
} };
