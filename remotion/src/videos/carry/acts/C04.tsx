import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import { WhoPays, LevBands, LevHyper, Premium, LongsPay, CalmSpring, Clock8h, YearRing, Eleven, Borrowed, Drips, DripSum, BlindBands, OHGrowBands, OHRule, OHRegimeIO } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_rent"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((v) => v[0] >= after - 0.01 && v[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`04_rent: word ${w} after ${after} missing`); return x[0]; };
// 04_rent — cues: who love lev fifty hundred reg demand mostly binance rate tiny times eleven paid small often total oh blind founder rule avg out back
export const C04: Act = { id: "04_rent", build: (c) => {
  const b = (from: string, ...to: string[]) => to.map((x) => c(x) - c(from));
  const paidAt = wt("paid", c("paid"));
  return [
    { at: 0, native: true, el: (t) => <WhoPays t={t} beats={b("who", "love")} /> },
    { at: c("lev"), native: true, el: (t) => <LevBands t={t} beats={b("lev", "fifty", "hundred")} /> },
    { at: c("reg"), native: true, el: (t) => <LevHyper t={t} beats={[0.35, wt("regulator", c("reg")) - c("reg")]} /> },
    { at: c("demand"), native: true, el: (t) => <Premium t={t} beats={[wt("pushes", c("demand")) - c("demand"), wt("above", c("demand")) - c("demand")]} /> },
    { at: c("mostly"), native: true, el: (t) => <LongsPay t={t} /> },
    { at: c("binance"), native: true, el: (t) => <><CalmSpring t={t} /><LogoAt slug="binance" t={t} at={0.1} x={960} y={190} h={84} /></> },
    { at: c("rate"), native: true, el: (t) => <><Clock8h t={t} /><LogoAt slug="binance" t={t} at={0} x={1500} y={190} h={56} /></> },
    { at: c("tiny"), native: true, el: (t) => <YearRing t={t} beats={[c("times") - c("tiny"), wt("three", c("times") + 0.5) - c("tiny")]} /> },
    { at: c("eleven"), native: true, el: (t) => <Eleven t={t} /> },
    { at: paidAt, native: true, el: (t) => <Borrowed t={t} /> },
    { at: c("small"), native: true, el: (t) => <Drips t={t} /> },
    { at: c("often"), native: true, el: (t) => <DripSum t={t} beats={[wt("very", c("often")) - c("often"), c("total") - c("often")]} /> },
    { at: c("oh"), native: true, el: (t) => <BlindBands t={t} beats={b("oh", "blind")} /> },
    { at: c("founder"), native: true, el: (t) => <OHGrowBands t={t} beats={[wt("leveraged", c("founder")) - c("founder"), wt("openhedge", c("founder")) - c("founder")]} /> },
    { at: c("rule"), native: true, el: (t) => <OHRule t={t} beats={b("rule", "avg")} /> },
    { at: c("out"), native: true, el: (t) => <OHRegimeIO t={t} beats={[wt("out", c("out")) - c("out"), wt("volume", c("out")) - c("out"), wt("volatility", c("out")) - c("out"), wt("back", c("back")) - c("out")]} /> },
  ];
} };
