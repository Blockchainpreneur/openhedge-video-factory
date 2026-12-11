import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { POS, NEG } from "../../../style/tokens";
import { Svg, Pill, TrendHero, Paradox, W, rp } from "../motifs";
import { SRC } from "../data";
import { MinuteEntry, PFAxis, Trades, SameDay, Resolution, Sizing, Equity, ZeroSlip, SeerLine, pct } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_minute"].words;
// 08_minute — cues: entry five stop mm guess n win pf same res one thirty mkt in out both port start end yr worst ndx zero still line knew worse.
// SFX: pf boom (gold hit on the 1.00 line at the cue), end crash (coral hit as the curve starts falling), worse → Paradox.
const ID = "08_minute";
export const Q08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const g = c("guess"), n = c("n"), pf = c("pf"), same = c("same"), res = c("res"), one = c("one"), th = c("thirty");
  const mkt = wt("market", c("mkt")), ins = c("in"), port = c("port"), st = c("start"), zero = wt("zero", c("zero")), line = c("line");
  const minuteM = wt("minute", c("mm") + 0.3);
  return [
    // entry · minute candles; 5-min box on "first"/"five"; BUY above the high; stop = running low so far, frozen at that minute; checked minute by minute
    { at: 0, native: true, el: (t) => <MinuteEntry t={t} b={[wt("buy", 0), wt("first", 0), wt("five", 0), wt("low", c("stop")), wt("far", c("stop")), wt("exact", c("stop")), c("mm"), minuteM]} /> },
    // guess · a "?" dot wobbling around 1.00 — above (mint) / below (coral)
    { at: g, native: true, el: (t) => <PFAxis t={t} rows={[]} head={{ s: "profit factor", at: 0.2 }} q={{ at: 0, above: wt("above", g) - g, below: wt("below", g) - g }} /> },
    // n · 4,621 trades (lands on "twenty-one"); win · 25.8 % winners (lands on "eight")
    { at: n, native: true, el: (t) => <Trades t={t} b={[wt("twenty-one", n) - n, c("win") - n, wt("eight", c("win")) - n]} /> },
    // pf · BOOM on the cue; 0.83 lands on "three", CI 0.72–0.94
    { at: pf, native: true, el: (t) => <PFAxis t={t} hits={[0]} head={{ s: "profit factor", at: 0 }} zone={wt("three", pf) - pf + 0.2}
      rows={[{ v: SRC.minute.pf, at: wt("three", pf) - pf, c: NEG, ci: [SRC.minute.ci[0], SRC.minute.ci[1]], ciAt: wt("three", pf) - pf - 0.15, ciLab: true, size: 120, label: "5-min range" }]} /> },
    // same · 28.5 % stopped out the same day (lands on "five"; "PF 0.83" stays in view)
    { at: same, native: true, el: (t) => <SameDay t={t} b={[wt("five", same) - same, wt("same", same + 0.5) - same]} /> },
    // res · New Year's resolutions: January lights, the resolution arc breaks on "resolutions"
    { at: res, native: true, el: (t) => <Resolution t={t} b={[wt("new", res) - res, wt("resolutions", res) - res]} /> },
    // one · 1-minute range 0.85 (on "five."), 5-min 0.83 faint, 30-min 0.81 (on "one.")
    { at: one, native: true, el: (t) => <PFAxis t={t} head={{ s: "opening range", at: 0 }} zone={wt("one.", th) - one + 0.3}
      rows={[{ v: SRC.minute.or1, at: wt("five.", one) - one, c: "#fff", label: "1 min", labelAt: wt("one-minute", one) - one, size: 64 },
        { v: SRC.minute.pf, at: 0.4, c: W(0.55), label: "5 min", size: 48, dim: 0.7 },
        { v: SRC.minute.or30, at: wt("one.", th) - one, c: "#fff", label: "30 min", labelAt: th - one, size: 64 }]} /> },
    // mkt · the hero: momentum market (shade on "filter"), "market filter" pill on "helps"
    { at: mkt, native: true, el: (t) => <Svg><TrendHero x={900} y={470} w={1250} h={400} t={t} e={rp(t, 0, 0.9)} shade={rp(t, wt("filter", mkt) - mkt, 0.6)} />
      <Pill x={900} y={800} s="market filter" bg={POS} o={rp(t, wt("helps", mkt) - mkt, 0.35)} /></Svg> },
    // in · inside 0.91 (on "one"), outside 0.72 (on "two"); both below 1.00 on "both" / "lose"
    { at: ins, native: true, el: (t) => <PFAxis t={t} head={{ s: "momentum market", at: 0 }} zone={wt("both", ins) - ins} hits={[wt("lose", ins) - ins]}
      pill={{ s: "both < 1.00", at: wt("lose", ins) - ins, bg: "#FF9B8F" }}
      rows={[{ v: SRC.minute.inside, at: wt("one", ins) - ins, c: POS, label: "inside", size: 80 }, { v: SRC.minute.outside, at: wt("two", c("out")) - ins, c: NEG, label: "outside", labelAt: c("out") - ins, size: 80 }]} /> },
    // port · same portfolio (20 % max), same sizing (0.25 % risk)
    { at: port, native: true, el: (t) => <Sizing t={t} b={[wt("portfolio", port) - port, wt("sizing", port) - port]} /> },
    // start → ndx · $100,000 → $30,620 (CRASH on "became", lands on "twenty."), −13.9 %/yr, worst −72.8 %, Nasdaq-100 +18.8 %/yr
    { at: st, native: true, el: (t) => <Equity t={t} end={SRC.realPortfolio.end} from={c("end") - st} land={wt("twenty.", c("end")) - st} hit={c("end") - st} c={NEG}
      peak={1.13} pu={0.2} lo={0.2} hi={5.5} seed={8}
      dd={{ at: wt("eight.", c("worst")) - st, s: "" }}
      bench={{ end: 100_000 * Math.pow(1 + SRC.ndx.cagr / 100, 8.4), from: wt("nasdaq", c("ndx")) - st, land: wt("eight.", c("ndx")) - st, label: "Nasdaq-100", labAt: wt("nasdaq", c("ndx")) - st }}
      tags={[{ s: `${pct(SRC.realPortfolio.cagr)} / yr`, at: wt("nine", c("yr")) - st, y: 440, c: NEG },
        { s: `worst ${pct(SRC.realPortfolio.worst)}`, at: wt("eight.", c("worst")) - st, y: 530, c: NEG, size: 52 },
        { s: "Nasdaq-100", at: wt("nasdaq", c("ndx")) - st, y: 640, pill: true },
        { s: `${pct(SRC.ndx.cagr)} / yr`, at: wt("eight.", c("ndx")) - st, y: 740, c: "#fff" }]} /> },
    // zero · bites vanish; "Citadel Securities" (joke pill) on "Citadel", "$0" on "free"; still −1.9 %/yr on "nine"
    { at: zero, native: true, el: (t) => <ZeroSlip t={t} b={[wt("citadel", zero) - zero, wt("free", zero) - zero, c("still") - zero, wt("nine", c("still")) - zero]} /> },
    // line / knew · $376,922 struck on "seventy-six", </> on "line", the seer candle reveals on "knew"
    { at: line, native: true, el: (t) => <SeerLine t={t} b={[wt("seventy-six", line) - line, wt("line", line) - line, wt("knew", line) - line]} /> },
    // worse · the paradox
    { at: c("worse"), native: true, el: (t) => <Paradox t={t} /> },
  ];
} };
void NEG;
