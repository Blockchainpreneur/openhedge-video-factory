import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Rule05, B100, Not05, Next05, Delay05, Fees05, Pred05, CopyBars, PriceAx05, Strange05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_copy"].words;
// 05_copy — cues: r3 rule b100 not see next d1 d10 d60 fees hold pred p12 but long cut p02 err h1 m13 hobby strange.
// SFX hits: b100 (cash → "$100" lands ON the cue), p12 (ding → the +1.2% bar starts ON the cue), m13 (crash → shake + the −1.3% bar drops ON the cue). Ends on "?".
const ID = "05_copy";
export const P05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rule = c("rule"), b100 = c("b100"), not = c("not"), see = c("see"), next = c("next"), d1 = c("d1"), d10 = c("d10"), d60 = c("d60"), fees = c("fees"), hold = c("hold"),
    pred = c("pred"), p12 = c("p12"), but = c("but"), long = c("long"), cut = c("cut"), p02 = c("p02"), err = c("err"), h1 = c("h1"), m13 = c("m13"), hobby = c("hobby"), strange = c("strange");
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  return [
    // r3 · TEST 3 OF 5
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3} /> },
    // rule · a top wallet opens new positions in 2026
    { at: rule, native: true, el: (t) => <Rule05 t={t} b={[L("top", rule, rule), L("position", rule, rule), L("twenty", rule, rule)]} /> },
    // b100 (cash) · $100 per position, same thing
    { at: b100, native: true, el: (t) => <B100 t={t} b={[L("hundred", b100, b100), L("same", b100, b100)]} /> },
    // not / see · their price (struck) · you only see it after
    { at: not, native: true, el: (t) => <Not05 t={t} b={[L("price", not, not), L("cant", not, not), see - not, L("after", see, not)]} /> },
    // next · the next real buyer's price
    { at: next, native: true, el: (t) => <Next05 t={t} b={[L("next", next, next), L("buyer", next, next), L("actually", next, next)]} /> },
    // d1 / d10 / d60 · DelayClock +1 min → +10 min → +1 h on a log-time axis
    { at: d1, native: true, el: (t) => <Delay05 t={t} b={[d10 - d1, d60 - d1]} /> },
    // fees / hold · fees included, held to resolution ($1 / $0)
    { at: fees, native: true, el: (t) => <Fees05 t={t} b={[L("fees", fees, fees), hold - fees, L("decided", hold, fees)]} /> },
    // pred · guess: one minute late, up or down?
    { at: pred, native: true, el: (t) => <Pred05 t={t} b={[L("guess", pred, pred), L("one", pred, pred), L("up", pred + 2, pred), L("down", pred, pred)]} /> },
    // p12 (ding) · +1.2% grows ON the cue, lands on "two" (held > 1 s)
    { at: p12, native: true, el: (t) => <CopyBars t={t} cols={[[0, L("two", p12, p12)], [-1, -1], [-1, -1]]} hl={0} clk="1m" /> },
    // but / long · where it comes from: long shots at 1–2¢ that hit
    { at: but, native: true, el: (t) => <PriceAx05 t={t} b={[L("look", but, but), long - but, L("cents", long, but), L("hit", long, but), -1, -1, -1]} /> },
    // cut · remove < 5¢ and > 95¢ → the 5¢–95¢ band
    { at: cut, native: true, el: (t) => <PriceAx05 t={t} b={[0, -5, -5, -5, L("below", cut, cut), L("above", cut, cut), L("ninety-five", cut, cut)]} /> },
    // p02 / err · +0.2% lands on "two"; dashed neutral whisker crossing 0 on "error"; "includes 0"
    { at: p02, native: true, el: (t) => <CopyBars t={t} cols={[[-5, -5], [0, L("two", p02, p02)], [-1, -1]]} hl={1} clk="1m" err={L("error", err, p02)} inc={L("include", err, p02)} /> },
    // h1 / m13 (crash) / hobby · +1 h: −1.3% drops ON the cue (shake), lands on "three", held through "hobby"
    { at: h1, native: true, el: (t) => <CopyBars t={t} cols={[[-5, -5], [-5, -5], [m13 - h1, L("three", m13, h1)]]} hl={2} clk="1h" clkAt={0} err={-5} shk={m13 - h1} hobby={hobby - h1} /> },
    // strange · a test I almost didn't bother with → "?"
    { at: strange, native: true, el: (t) => <Strange05 t={t} b={[L("test", strange, strange), L("almost", strange, strange)]} /> },
  ];
} };
