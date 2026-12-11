// 07_fanclub — cues s2…hook2 (dur 56.1 s). Second surprise: 89% of the profit from buys, shorts −$3,095 in the never-seen years, shorting gravity on a ski jump,
// "NASDAQ FAN CLUB" with a stop-loss, riding until the bull market ends, trend ✓ / exit rule ?, MID CTA (OpenHedge logo ALONE + abstract index glyph), plug, hook "?".
// SFX: b89 pill_up ("from buys" pill rises, 89% arc counts) · sh3 pill_down (coral "shorts" pill drops onto the GOLD half, −$3,095 counts)
// · club stamp ("NASDAQ FAN CLUB" slams) · oh big_reveal (OpenHedge logo + rings/rays, index glyph draws) · plug switch (plug clicks in) · hook2 transition ("?" over the rectangle).
// OH frames (oh → hook): no third-party names/logos, no numbers, no returns, no code; the bridge spec before them carries no "Nasdaq" text.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { F1Buys, F2Gravity, F3Club, F4Car, F5Bridge, F6OH, F7Plug, F8Hook } from "../figs/07";

const ID = "07_fanclub";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (t0: number, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - t0);
  const tOH = wt("is", c("bridge2")); const tPlug = wt("comes", c("vol2"));
  const b1 = B(0, [["surprise", "s2"], ":b89", ["came", "b89b"], ["buying", "b89b"], ":sh", ["nothing", "sh"], ":sh2", ["unseen", "sh2"], ":sh3", ["three", "sh3"]]);
  const b2 = B(c("grav"), [["nasdaq", "grav"], ["decade", "grav"], ":grav2", ["gravity", "grav2"], ":grav3", ["ski", "grav3"], ["jump", "grav3"]]);
  const b3 = B(c("gen"), [["rectangle", "gen"], ["genius", "gen"], ":club", ["fan", "club"], ":club2", ["stop-loss", "club2"]]);
  const b4 = B(c("car"), [["waits", "car"], ["prove", "car"], ["up", "car"], ":car2", ["car", "car2"], ["works", "until"], ":until2", ["bull", "until2"], ["ends", "until2"]]);
  const b5 = B(c("bridge"), [["trend", "bridge"], ["problem", "bridge"], ":bridge2", ["without", "bridge2"], ["exit", "bridge2"], ["rule", "bridge2"]]);
  const b6 = B(tOH, [":oh", ["founded", "oh2"], ":rule", ["in.", "rule"], ":vol", ["out", "vol"], ":vol2"]);
  const b8 = B(c("hook"), [["internet", "hook"], ["swears", "hook"], ["rectangle", "hook"], ["smarter", "hook"], ":hook2", ["tested", "hook2"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <F1Buys t={t} b={b1} /> },
    { at: c("grav"), native: true, el: (t) => <F2Gravity t={t} b={b2} /> },
    { at: c("gen"), native: true, el: (t) => <F3Club t={t} b={b3} /> },
    { at: c("car"), native: true, el: (t) => <F4Car t={t} b={b4} /> },
    { at: c("bridge"), native: true, el: (t) => <F5Bridge t={t} b={b5} /> },
    { at: tOH, native: true, el: (t) => <F6OH t={t} b={b6} /> },
    { at: tPlug, native: true, el: (t) => <F7Plug t={t} click={c("plug") - tPlug} code={wt("code", c("plug")) - tPlug} /> },
    { at: c("hook"), native: true, el: (t) => <F8Hook t={t} b={b8} /> },
  ]);
} };
