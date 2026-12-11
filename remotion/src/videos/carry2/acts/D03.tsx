import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { PersonHero } from "../../gpt2/media";
import { ProductMap, ExpiryCone, Sawtooth, NeverCone, Span20, Orbit2016, Exchanges, Tether, FundingBill, Comb8h, AboveBelow, Well, LevGrid, LiqFloors, Skew, OneBp, Year1095, Eleven, Crowd, BrazilDays, Grid97, Taiwan15, Under1, Gym, NoSum } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_bill"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 03_bill — cues: step notbtc perp expiry settle never shiller bitmex every leash funding eight above below spring lev x100 longspay rate ticks eleven who crowd brazil taiwan gym
export const D03: Act = { id: "03_bill", build: (c) => {
  const a = { settle: wt("settles", c("settle")), span: wt("twenty", c("shiller")), b97: wt("ninety-seven", c("brazil")), few: wt("fewer", c("taiwan")), often: wt("very", c("gym")) };
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={1} /> },
    { at: c("notbtc"), native: true, el: (t) => <ProductMap t={t} b={[wt("isn't", c("notbtc")) - c("notbtc"), wt("perpetual", c("perp")) - c("notbtc")]} /> },
    { at: c("expiry"), native: true, el: (t) => <ExpiryCone t={t} b={[wt("expiry", c("expiry")) - c("expiry")]} /> },
    { at: a.settle, native: true, el: (t) => <Sawtooth t={t} b={[wt("wander", a.settle) - a.settle]} /> },
    { at: c("never"), native: true, el: (t) => <NeverCone t={t} /> },
    { at: c("shiller"), native: true, el: (t) => <PersonHero slug="robert-shiller" name="Robert Shiller" role="Nobel 2013" year="1993" logo="nobel-prize" t={t} /> },
    { at: a.span, native: true, el: (t) => <Span20 t={t} /> },
    { at: c("bitmex"), native: true, el: (t) => <Orbit2016 t={t} b={[wt("crypto", c("bitmex")) - c("bitmex")]} /> },
    { at: c("every"), native: true, el: (t) => <Exchanges t={t} /> },
    { at: c("leash"), native: true, el: (t) => <Tether t={t} b={[wt("leash", c("leash")) - c("leash")]} /> },
    { at: c("funding"), native: true, el: (t) => <FundingBill t={t} /> },
    { at: c("eight"), native: true, el: (t) => <Comb8h t={t} b={[wt("one", c("eight")) - c("eight")]} /> },
    { at: c("above"), native: true, el: (t) => <AboveBelow t={t} b={[wt("above", c("above")) - c("above"), wt("longs", c("above")) - c("above"), c("below") - c("above"), wt("shorts", c("below")) - c("above")]} /> },
    { at: c("spring"), native: true, el: (t) => <Well t={t} b={[wt("further", c("spring")) - c("spring"), wt("pulls", c("spring")) - c("spring")]} /> },
    { at: c("lev"), native: true, el: (t) => <LevGrid t={t} /> },
    { at: c("x100"), native: true, el: (t) => <LiqFloors t={t} b={[wt("fifty", c("x100")) - c("x100"), wt("hundred", c("x100")) - c("x100")]} /> },
    { at: c("longspay"), native: true, el: (t) => <Skew t={t} /> },
    { at: c("rate"), native: true, el: (t) => <OneBp t={t} b={[wt("zero", c("rate")) - c("rate"), wt("every", c("rate")) - c("rate")]} /> },
    { at: c("ticks"), native: true, el: (t) => <Year1095 t={t} b={[wt("three", c("ticks") + 0.5) - c("ticks")]} /> },
    { at: c("eleven"), native: true, el: (t) => <Eleven t={t} /> },
    { at: c("who"), native: true, el: (t) => <Crowd t={t} b={[c("crowd") - c("who"), wt("research", c("crowd")) - c("who")]} /> },
    { at: c("brazil"), native: true, el: (t) => <BrazilDays t={t} b={[wt("three", c("brazil")) - c("brazil")]} /> },
    { at: a.b97, native: true, el: (t) => <Grid97 t={t} /> },
    { at: c("taiwan"), native: true, el: (t) => <Taiwan15 t={t} /> },
    { at: a.few, native: true, el: (t) => <Under1 t={t} /> },
    { at: c("gym"), native: true, el: (t) => <Gym t={t} b={[wt("small", c("gym")) - c("gym"), 99]} /> },
    { at: a.often, native: true, el: (t) => <NoSum t={t} b={[wt("nobody", a.often) - a.often]} /> },
  ];
} };
