import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Clock8h, TraderBurst, BillStream, Receipt, DollarFlip, SevenYears, Crash, FlatGlow, Depth, YearBurst, FeeComb, TwinGlitch, TwinDive, OfferPulse, OneNumber, PlugBig } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 01_cold — cues: bill recv crash dd years twin o1 o2 o3 o4. A full-screen change every ~1–1.5 s on spoken words.
export const D01: Act = { id: "01_cold", build: (c) => {
  const mil = wt("millions", 1), trd = wt("traders", mil), bil = wt("bill", trd), five = wt("for", c("recv")), mns = wt("minus", c("dd")), aft = wt("after", c("years")), lost = wt("lost", c("twin"));
  const says = wt("says", c("o3")), opt = wt("option", c("o4"));
  return [
    { at: 0, native: true, el: (t) => <Clock8h t={t} /> },
    { at: mil, native: true, el: (t) => <TraderBurst t={t} /> },
    { at: trd, native: true, el: (t) => <BillStream t={t} /> },
    { at: bil, native: true, el: (t) => <Receipt t={t} bRead={wt("read", bil) - bil} /> },
    { at: c("recv"), native: true, el: (t) => <DollarFlip t={t} b={wt("receiving", c("recv")) - c("recv")} /> },
    { at: five, native: true, el: (t) => <SevenYears t={t} /> },
    { at: c("crash"), native: true, el: (t) => <Crash t={t} /> },
    { at: c("dd"), native: true, el: (t) => <FlatGlow t={t} bWorst={wt("worst", c("dd")) - c("dd")} /> },
    { at: mns, native: true, el: (t) => <Depth t={t} b={wt("one", mns) - mns} /> },
    { at: c("years"), native: true, el: (t) => <YearBurst t={t} /> },
    { at: aft, native: true, el: (t) => <FeeComb t={t} /> },
    { at: c("twin"), native: true, el: (t) => <TwinGlitch t={t} /> },
    { at: lost, native: true, el: (t) => <TwinDive t={t} b={wt("fifteen", lost) - lost} /> },
    { at: c("o1"), native: true, el: (t) => <OfferPulse t={t} on={[0.05, c("o2") - c("o1"), c("o3") - c("o1"), 99]} foc={[[wt("machine", c("o1")) - c("o1"), 0], [c("o2") - c("o1"), 1], [c("o3") - c("o1"), 2]]} /> },
    { at: says, native: true, el: (t) => <OneNumber t={t} b={wt("pays", says) - says} /> },
    { at: c("o4"), native: true, el: (t) => <OfferPulse t={t} on={[-5, -5, -5, 0]} foc={[[0, 3]]} /> },
    { at: opt, native: true, el: (t) => <PlugBig t={t} b={wt("code", opt) - opt} /> },
  ];
} };
