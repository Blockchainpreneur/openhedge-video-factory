// 11_why (dur 57.0 s) — why the jobs fade works (interpretation · not proven), stress test, waits, jobs only, hook "edge or lead?".
// SFX hits: early blip_error (15/30-min chips + ✗ on "loses") · r930 big_reveal (9:30 slams mint, rings) · interp paper_slide ("interpretation · not proven" pill,
// stays on screen through `dis`) · futonly whoosh_slow (8:30 side + CME logo) · thin ice_crack (cracks on the liquidity ring + shake) · algos laser (gold rings)
// · real swell_air (9:30 rings + crowd floods in) · dis punch (TwoReads flips, coral rings) · slip transition · sl1/sl4 pill_up (dial needle + rings)
// · sl8 riser→pill_up ("still positive", +$4,795 bar) · waits pop_bubble_multi (wait chips) · cpi blip_error (inflation ✗ + 6.5 % luck dial) · hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Exit11, Players11, Slip11, Waits11, Only11, Hook11 } from "../figs/11";

const ID = "11_why";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s: number) => (x: number) => x - s;
  const e0 = 0, rE = rel(e0);
  const exit = [wt("fifteen", 0), wt("thirty", 0), wt("loses", 0), c("r930"), wt("nine", c("r930")), wt("cash", c("r930")), c("interp"), wt("fits", c("interp")), wt("prove", c("interp"))].map(rE);
  const f0 = c("futonly"), rF = rel(f0);
  const play = [wt("futures", f0), c("thin"), c("few"), wt("move", c("few")), c("algos"), wt("fast", c("algos")), c("real"), wt("pension", c("real")), wt("mutual", c("real")),
    wt("read", c("real")), c("dis"), wt("disagree", c("dis"))].map(rF);
  const s0 = c("slip"), rS = rel(s0);
  const slip = [wt("stress", s0), c("sl1"), wt("plus", c("sl1")), c("sl4"), wt("plus", c("sl4")), c("sl8"), wt("still", c("sl8")), wt("plus", c("sl8"))].map(rS);
  const w0 = c("waits"), rW = rel(w0);
  const one = wt("one", w0), three = wt("three", one), ten = wt("ten", three), fif = wt("fifteen", ten);
  const waits = [one, three, ten, fif, wt("works", fif), wt("hold", fif), wt("hour", fif)].map(rW);
  const o0 = c("only"), rO = rel(o0);
  const only = [wt("jobs", o0), c("cpi"), wt("inflation", c("cpi")), wt("fed", c("cpi")), wt("doesn", c("cpi")), wt("pass", c("cpi"))].map(rO);
  const h0 = c("hook"), rH = rel(h0);
  const hook = [wt("edge", h0), wt("lead", h0)].map(rH);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Exit11 t={t} b={exit} /> },
    { at: f0, native: true, el: (t) => <Players11 t={t} b={play} /> },
    { at: s0, native: true, el: (t) => <Slip11 t={t} b={slip} /> },
    { at: w0, native: true, el: (t) => <Waits11 t={t} b={waits} /> },
    { at: o0, native: true, el: (t) => <Only11 t={t} b={only} /> },
    { at: h0, native: true, el: (t) => <Hook11 t={t} b={hook} /> },
  ]);
} };
