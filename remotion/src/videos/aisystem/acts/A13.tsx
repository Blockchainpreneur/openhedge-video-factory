// 13_habits — Q6 "What did it really learn?" (dur 51.5 s). v2 numbers carry "v2 · retrospective" in every scene that prints one.
// SFX: s6 big_reveal (Ladder Q6 lit + reveal rings) · usa impact_soft ("never bet against America" slams + rings) · buff camera_shutter (white flash + Buffett badge)
// · open clock_ticking (the DayRing hand ticks 9:30 → 10:01) · calm swell_air (the calm wave swells in) · tried type_burst ("buy 11–2 if calm" types)
// · m60 pill_down (1,655 squares turn coral + "−$60,135" drops on the cue).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Open13, Buys13, Open10, Calm13, Three13, OneLiner13, Real13 } from "../figs/13";

const ID = "13_habits";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A13: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (t0: number) => ({ w: (w: string, a: number) => wt(w, a) - t0, c: (n: string) => c(n) - t0 });
  const open = [wt("really", 1.9), wt("learn", 2.3)];
  const i0 = c("insult"); const I = rel(i0);
  const buys = [I.w("insulting", 3.6), I.c("buys"), I.w("two", 5.2), I.w("sixty-four", 5.8), I.w("buys", 7), I.c("zero"), I.w("sells", 8.3), I.c("conc"), I.c("usa"), I.w("america", 11.5), I.c("buff"), I.w("free", 13.6)];
  const o0 = c("open"); const O = rel(o0);
  const opn = [O.w("skipped", 14.3), O.w("ten", 14.9), O.w("opening", 15.5), O.w("chaos", 15.9), O.c("p4"), O.w("four", 17.3), O.w("trades", 18.3), O.c("p20"), O.w("twenty", 19.6), O.w("chances", 20.4)];
  const k0 = c("calm"); const Kc = rel(k0);
  const calm = [Kc.w("calm", 22), Kc.w("moments", 22.4), Kc.c("s67"), Kc.w("stop", 23.7), Kc.w("sixty-seven", 24.3), Kc.w("points", 25), Kc.c("s87"), Kc.w("eighty-seven", 26.1), Kc.w("skipped", 27.3)];
  const h0 = c("three"); const H = rel(h0);
  const three = [H.c("three2"), H.w("open", 29.4), H.c("three3"), H.w("calm", 30.9), H.c("line"), H.w("copy", 32.9), H.w("that", 33.2), H.c("tried")];
  const r0 = c("rule"); const Rr = rel(r0);
  const one = [Rr.w("eleven", 35.4), Rr.w("twelve", 36.1), Rr.w("one", 36.8), Rr.w("two", 37.6), Rr.c("rule2"), Rr.w("calmer", 39.2), Rr.w("usual", 39.8), Rr.c("n1655"),
    Rr.w("fifty-five", 41.8), Rr.w("trades", 42.4), Rr.c("m60"), Rr.w("thirty-five", 45), Rr.c("humb")];
  const s0 = c("some"); const S = rel(s0);
  const real = [S.w("learned", 47.3), S.w("one-liner", 48.1), S.w("fake", 49.3), S.c("hook"), S.w("found", 50.5), S.w("was", 51.1)];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={6}><Open13 t={t} b={open} /></Ladder> },
    { at: i0, native: true, el: (t) => <Buys13 t={t} b={buys} /> },
    { at: o0, native: true, el: (t) => <Open10 t={t} b={opn} /> },
    { at: k0, native: true, el: (t) => <Calm13 t={t} b={calm} /> },
    { at: h0, native: true, el: (t) => <Three13 t={t} b={three} /> },
    { at: r0, native: true, el: (t) => <OneLiner13 t={t} b={one} /> },
    { at: s0, native: true, el: (t) => <Real13 t={t} b={real} /> },
  ]);
} };
