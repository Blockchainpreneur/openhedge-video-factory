// 06_headline — Q3 "Follow the headline?" (dur 65.7 s).
// SFX: s3 big_reveal (Ladder Q3 lit) · speed whoosh_fast (MinuteRing swoops in + "speed") · p86 ROLL 1.0 s → heavy (minute-1 bar grows, "86%" counts, lands, halo)
// · rule laser (minute-1 GOLD arc + laser) · enter whoosh_tick (8:31 + direction arrow) · hold ticking (hand sweeps 15 min on a POS dashed arc) · guess heartbeat
// ("?" + heartbeat line) · m24 riser→crash (charge → −$24,765 bar + shake) · m49 pill_down (−$49,725) · m83 crash (−$83,005 + shake) · none gavel
// ("NONE PROFITABLE") · sec data_stream (1-min data → MinuteRing) · hft laser ("high-frequency firms", Jump Trading / Virtu orbit) · liq2 verdict
// ("YOU ARE THE LIQUIDITY", the white dot streams into the GOLD packet) · hook riser (charge → Clock + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { K6Open, K6Idea, K6Bars, K6Rule, K6Slip, K6Sec, K6Hook } from "../figs/06";

const ID = "06_headline";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const open = [wt("follow", 0), wt("headline", 0)];
  const i0 = c("idea"); const idea = [wt("read", i0) - i0, wt("reaction", i0) - i0, wt("go", i0) - i0, c("speed") - i0, wt("speed", c("speed")) - i0];
  const p0 = c("p86"); const minute = wt("minute", wt("inside", p0));
  const bars = [wt("median", p0) - p0, wt("eighty-six", p0) - p0, wt("first", p0) - p0, wt("five", p0) - p0, minute - p0, wt("one", minute) - p0];
  const r0 = c("anyway"); const rk = (n: string) => c(n) - r0; const rw = (w: string, a: string) => wt(w, c(a)) - r0;
  const rule = [rk("rule"), rk("enter"), rw("direction", "enter"), rk("hold"), rw("fifteen", "hold"), rk("n208"), rw("two", "n208"), rw("releases", "n208"), rw("contract", "n208")];
  const g0 = c("guess"); const gk = (n: string) => c(n) - g0; const gw = (w: string, a: string) => wt(w, c(a)) - g0;
  const slip = [gk("sl1"), gk("m24"), gw("dollars", "m24"), gk("sl4"), gk("m49"), gw("twenty-five", "m49"), gk("sl8"), gk("m83"), gk("none"), gw("profitable", "none")];
  const s0 = c("sec"); const sk = (n: string) => c(n) - s0; const sw = (w: string, a: string) => wt(w, c(a)) - s0;
  const sec = [sw("seconds", "sec"), sk("who"), sw("doesnt", "who"), sk("head"), sw("first", "head"), sk("hft"), sw("jump", "hft"), sw("virtu", "hft"), sk("liq"), sw("not", "liq"), sk("liq2"), sw("liquidity", "liq2"), sk("hook")];
  const h0 = c("hook"); const hook = [wt("speed", h0) - h0, wt("first", h0) - h0, wt("move", h0) - h0, wt("day", h0) - h0, wt("goes", h0) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3}><K6Open t={t} b={open} /></Ladder> },
    { at: i0, native: true, el: (t) => <K6Idea t={t} b={idea} /> },
    { at: p0, native: true, el: (t) => <K6Bars t={t} b={bars} /> },
    { at: r0, native: true, el: (t) => <K6Rule t={t} b={rule} /> },
    { at: g0, native: true, el: (t) => <K6Slip t={t} b={slip} /> },
    { at: s0, native: true, el: (t) => <K6Sec t={t} b={sec} /> },
    { at: h0, native: true, el: (t) => <K6Hook t={t} b={hook} /> },
  ]);
} };
