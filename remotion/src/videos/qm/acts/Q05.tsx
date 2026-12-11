import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { Svg, TrendHero, rp } from "../motifs";
import { Scanner, WinGauge, OtherSide, Beam, Burn, Winners3, Few21 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_first"].words;
// 05_first — cues: q1 scan n win said honest guru but avg pf dollar back burn big ostk ff aeva few n21 pay unless.
// Hard hit (SFX): back (coins drop into the losers' pan ON the cue). Holds: 5,398 / 31% / −0.19% / 0.93 each stay ≥ 1 s in the same spec.
const ID = "05_first";
export const Q05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const scan = c("scan"), win = c("win"), but = c("but"), pf = c("pf"), burn = c("burn"), big = c("big"), few = c("few"), unless = c("unless");
  const r = (w: string, from: number, base: number) => wt(w, from) - base;
  return [
    // q1 · roadmap, step 1 lit; "?" over the node on "says?"
    { at: 0, native: true, el: (t) => <><Roadmap5 t={t} step={1} /><QMark t={t} at={r("says", 0, 0)} x={300} y={250} size={110} /></> },
    // scan / n · radar sweep; all stocks on "every"; day ring on "day"; 5,398 lands on "ninety-eight"; "breakouts"
    { at: scan, native: true, el: (t) => <Scanner t={t} b={[r("every", scan, scan), r("day", scan, scan), c("n") - scan, r("ninety-eight", c("n"), scan), r("breakouts", c("n"), scan)]} /> },
    // win / said / honest / guru · 31% lands on "percent"; 25–30 band; check on "honest"; guru 80% pill struck on "eighty"
    { at: win, native: true, el: (t) => <WinGauge t={t} b={[0, r("percent", win, win), r("winners", win, win), r("twenty-five", c("said"), win), r("thirty", c("said"), win), r("enough", c("said"), win),
      r("honest", c("honest"), win), r("guru", c("guru"), win), r("eighty", c("guru"), win)]} /> },
    // but / avg · coral side lights on "other"; equal stakes on "same"; mean line on "average"; −0.19% lands on "nine"
    { at: but, native: true, el: (t) => <OtherSide t={t} b={[r("other", but, but), r("same", c("avg"), but), r("average", c("avg"), but), r("zero", c("avg"), but), r("nine", c("avg"), but)]} /> },
    // pf / dollar / back · 0.93 lands on "three."; $1.00 on "dollar"; coins drop on the back cue (SFX); tips on "back"; $1.08 on "eight"
    { at: pf, native: true, el: (t) => <Beam t={t} b={[r("zero", pf, pf), r("three.", pf, pf), r("dollar", c("dollar"), pf), c("back") - pf, r("back", c("back"), pf), r("eight", c("back"), pf)]} /> },
    // burn · the draining ring, "burn rate" on "burn"
    { at: burn, native: true, el: (t) => <Burn t={t} b={[r("burn", burn, burn)]} /> },
    // big … aeva · three winners land on "eighty" / "sixty-two" / "forty-eight"
    { at: big, native: true, el: (t) => <Winners3 t={t} b={[
      c("ostk") - big, r("twenty", c("ostk"), big), r("plus", c("ostk"), big), r("eighty", c("ostk"), big),
      c("ff") - big, r("twenty", c("ff"), big), r("plus", c("ff"), big), r("sixty-two", c("ff"), big),
      c("aeva") - big, r("twenty", c("aeva"), big), r("plus", c("aeva"), big), r("forty-eight", c("aeva"), big),
      r("real", big, big)]} /> },
    // few / n21 / pay · 5,398 lands on "ninety-eight"; 21 gold on "twenty-one"; "over +50%" on "fifty"; coral loss ticks on "small"
    { at: few, native: true, el: (t) => <Few21 t={t} b={[r("five", few, few), r("ninety-eight", few, few), r("trades", few, few), c("n21") - few, r("twenty-one", c("n21"), few), r("fifty", c("n21"), few), r("small", c("pay"), few)]} /> },
    // unless · the hero (momentum market) faint; "?" on "rule"
    { at: unless, native: true, el: (t) => <><Svg><g opacity={0.55}><TrendHero x={960} y={600} w={1200} h={320} t={t} e={rp(t, 0, 1.6)} shade={rp(t, r("extra", unless, unless), 0.6)} /></g></Svg>
      <QMark t={t} at={r("rule", unless, unless) - 0.2} x={960} y={250} size={190} /></> },
  ];
} };
