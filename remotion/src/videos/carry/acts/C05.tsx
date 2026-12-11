import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { OtherSide, SpotLong, PerpShort, PayoffUp, Balance, Crash, DeltaV, Vectors, FlatScatter, Stairs3, Landlord, RentClock, FutCurves, EtfLaunch, CmeShort, BasisGap } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_trade"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((v) => v[0] >= after - 0.01 && v[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`05_trade: word ${w} after ${after} missing`); return x[0]; };
// 05_trade — cues: step other norisk buy short up coins loses crash lose5 make5 delta plus minus zero price left predict landlord you rent wall etf cme gap same
export const C05: Act = { id: "05_trade", build: (c) => {
  const rel = (at: number, ...xs: number[]) => xs.map((x) => x - at);
  const idea = wt("idea", c("other")), three = wt("three", c("left"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={3} /> },
    { at: idea, native: true, el: (t) => <OtherSide t={t} beats={rel(idea, c("norisk"))} /> },
    { at: c("buy"), native: true, el: (t) => <SpotLong t={t} beats={rel(c("buy"), wt("real", c("buy")))} /> },
    { at: c("short"), native: true, el: (t) => <PerpShort t={t} beats={rel(c("short"), wt("short", c("short")))} /> },
    { at: c("up"), native: true, el: (t) => <PayoffUp t={t} beats={[...rel(c("up"), wt("up", c("up")), c("coins")), 99, 99]} /> },
    { at: c("loses"), native: true, el: (t) => <Balance t={t} beats={rel(c("loses"), wt("loses", c("loses")), wt("two", wt("loses", c("loses"))))} /> },
    { at: c("crash"), native: true, el: (t) => <Crash t={t} beats={rel(c("crash"), wt("lose", c("lose5")), wt("makes", c("make5")))} /> },
    { at: c("delta"), native: true, el: (t) => <DeltaV t={t} beats={rel(c("delta"), wt("delta", c("delta")))} /> },
    { at: c("plus"), native: true, el: (t) => <Vectors t={t} beats={rel(c("plus"), c("minus"), c("zero"))} /> },
    { at: c("price"), native: true, el: (t) => <FlatScatter t={t} /> },
    { at: three, native: true, el: (t) => <Stairs3 t={t} beats={rel(three, wt("predict", c("predict")))} /> },
    { at: c("landlord"), native: true, el: (t) => <Landlord t={t} beats={rel(c("landlord"), wt("landlord", c("you")))} /> },
    { at: c("rent"), native: true, el: (t) => <RentClock t={t} /> },
    { at: c("wall"), native: true, el: (t) => <FutCurves t={t} /> },
    { at: c("etf"), native: true, el: (t) => <EtfLaunch t={t} beats={rel(c("etf"), wt("etfs", c("etf")), wt("january", c("etf")))} /> },
    { at: c("cme"), native: true, el: (t) => <CmeShort t={t} beats={rel(c("cme"), wt("bought", c("cme")), wt("shorted", c("cme")), wt("cme", c("cme") + 1))} /> },
    { at: c("gap"), native: true, el: (t) => <BasisGap t={t} beats={rel(c("gap"), c("same"))} /> },
  ];
} };
