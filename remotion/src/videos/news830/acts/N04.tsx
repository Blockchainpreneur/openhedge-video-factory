// 04_minutes — Q1 "How much does it move?" (dur 76.3 s).
// SFX: s1 big_reveal (Ladder Q1 lit + rings) · h17 ROLL 1.0 s (210 glyphs gather into one ring, "17 h" counts and lands) · p004 pill_down ("0.04%" drops onto
// the hairline) · guess tension ("?" + pulses on the movement ring) · p23 riser→slam (ring charges, mint 2.3% sector + "2.3%" slams) · x50 big_reveal (XMeter
// hi 60, needle lands on "fifty") · joke2 whoosh_slow (plane flies the 7-year arc) · p55 pill_up (Fed bar shoots, "+55%" on "fifty-five") · p10 pill_up
// (inflation bar + "+10%") · fear drone (year axis) · y20 soft (2020 column lights) · nobody pop · y22 riser→slam (2022 coral bar) · x11 heavy ("11×")
// · now pluck_down (2023–26 bars + 0.3–0.4 band) · stamp ("2022 ≠ TODAY") · joke3 record_scratch ("sample" outline + shake) · hook riser (charge → "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { H4Open, H4Hours, H4Share, H4Fifty, H4Flight, H4Days, H4Years, H4Hook } from "../figs/04";

const ID = "04_minutes";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const open = [wt("news", 0), wt("move", 2)];
  const f0 = c("five"); const fw = (w: string, a: number) => wt(w, a) - f0;
  const hours = [fw("first", f0), fw("minutes", f0), fw("after", f0), fw("two", f0), fw("releases", f0), c("h17") - f0, fw("seventeen", c("h17")), fw("hours", c("h17"))];
  const s0 = c("p004"); const sw = (w: string, a: number) => wt(w, a) - s0;
  const share = [sw("minutes", s0), sw("since", s0), c("guess") - s0, sw("nasdaq", c("guess")), sw("inside", c("guess")), c("p23") - s0, sw("percent", c("p23"))];
  const x0 = c("x50"); const xw = (w: string) => wt(w, x0) - x0;
  const fifty = [xw("news"), xw("fifty"), xw("times"), xw("ordinary")];
  const j0 = c("joke"); const j2 = c("joke2"); const jw = (w: string, a: number) => wt(w, a) - j0;
  const flight = [jw("hours", j0), j2 - j0, jw("long", j2), jw("spread", j2), jw("seven", j2), jw("years", j2)];
  const d0 = c("days"); const dw = (w: string, a: number) => wt(w, a) - d0;
  const days = [dw("minutes", d0), c("p55") - d0, dw("fed", c("p55")), dw("jobs", c("p55")), dw("fifty-five", c("p55")), c("p10") - d0, dw("inflation", c("p10")), dw("ten", c("p10"))];
  const y0 = c("fear"); const yw = (w: string, a: number) => wt(w, a) - y0; const yc = (n: string) => c(n) - y0;
  const years = [yw("afraid", y0), yc("y20"), yw("fifteen", c("y20")), yw("inflation", c("y20")), yw("moved", c("y20")), yw("zero", c("y20")), yw("six", c("y20")),
    yc("nobody"), yc("y22"), yw("one", c("y22")), yw("eight", c("y22")), yc("x11"), yc("now"), yw("three", c("now")), yw("four", c("now")),
    yc("stamp"), yw("edge", c("stamp")), yw("market", c("stamp")), yw("exists", c("stamp")), yc("joke3"), yw("isnt", c("joke3")), yc("joke4"), yw("clothes", c("joke4")), yc("hook")];
  const h0 = c("hook"); const hook = [wt("markets", h0) - h0, wt("still", h0) - h0, wt("listening", h0) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}><H4Open t={t} b={open} /></Ladder> },
    { at: f0, native: true, el: (t) => <H4Hours t={t} b={hours} /> },
    { at: s0, native: true, el: (t) => <H4Share t={t} b={share} /> },
    { at: x0, native: true, el: (t) => <H4Fifty t={t} b={fifty} /> },
    { at: j0, native: true, el: (t) => <H4Flight t={t} b={flight} /> },
    { at: d0, native: true, el: (t) => <H4Days t={t} b={days} /> },
    { at: y0, native: true, el: (t) => <H4Years t={t} b={years} /> },
    { at: h0, native: true, el: (t) => <H4Hook t={t} b={hook} /> },
  ]);
} };
