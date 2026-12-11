import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { PersonHero } from "../../gpt2/media";
import { ProductMap, ExpiryCone, NeverCone, Span20, Orbit2016, Tether, FundingBill, AboveBelow, Skew, OneBp, BrazilDays, Grid97, Taiwan15, Under1 } from "../../carry2/figs/03";
import { EightClock } from "../../carry/figs/03";
import { CalmSpring } from "../../carry/figs/04";
import { NoEndDate, LevLattice, Year11, Wilder, Tenants, CareHook } from "../figs/03";
// 03_rent — cues: step perp expiry never relate shiller bitmex leash funding eight above below lev usually calm year wilder who brazil taiwan optimism care.
// Strong hit on {eight} (the 8-hour clock). Ends on the Riddle.
const wt = mkWt("03_rent");
export const K03: Act = { id: "03_rent", build: (c) => {
  const R = (w: string, from: number) => wt(w, from) - from;
  const span = wt("ninety-three", c("shiller")), quiet = wt("binance", c("calm")), few = wt("one", c("taiwan") + 2), without = wt("without", c("care"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={1} /> },
    { at: c("perp"), native: true, el: (t) => <ProductMap t={t} b={[R("isn't", c("perp")), R("perpetual", c("perp"))]} /> },
    { at: c("expiry"), native: true, el: (t) => <ExpiryCone t={t} b={[R("expiry", c("expiry"))]} /> },
    { at: c("never"), native: true, el: (t) => <NeverCone t={t} /> },
    { at: c("relate"), native: true, el: (t) => <NoEndDate t={t} b={[R("founder", c("relate")), R("relatable", c("relate"))]} /> },
    { at: c("shiller"), native: true, el: (t) => <PersonHero slug="robert-shiller" name="Robert Shiller" role="Nobel 2013" year="1993" logo="nobel-prize" t={t} /> },
    { at: span, native: true, el: (t) => <Span20 t={t} /> },
    { at: c("bitmex"), native: true, el: (t) => <Orbit2016 t={t} b={[R("crypto", c("bitmex"))]} /> },
    { at: c("leash"), native: true, el: (t) => <Tether t={t} b={[R("leash", c("leash"))]} /> },
    { at: c("funding"), native: true, el: (t) => <FundingBill t={t} /> },
    { at: c("eight"), native: true, el: (t) => <EightClock t={t} b={R("one", c("eight"))} /> },
    { at: c("above"), native: true, el: (t) => <AboveBelow t={t} b={[R("above", c("above")), wt("longs", c("above")) - c("above"), c("below") - c("above"), wt("shorts", c("below")) - c("above")]} /> },
    { at: c("lev"), native: true, el: (t) => <LevLattice t={t} b={[R("love", c("lev")), R("twenty", c("lev")), R("fifty", c("lev")), R("hundred", c("lev"))]} /> },
    { at: c("usually"), native: true, el: (t) => <Skew t={t} /> },
    { at: c("calm"), native: true, el: (t) => <CalmSpring t={t} /> },
    { at: quiet, native: true, el: (t) => <OneBp t={t} b={[R("zero", quiet), R("every", quiet)]} /> },
    { at: c("year"), native: true, el: (t) => <Year11 t={t} b={[R("every", c("year")), R("about", c("year")), R("eleven", c("year"))]} /> },
    { at: c("wilder"), native: true, el: (t) => <Wilder t={t} b={[R("fifty", c("wilder")), R("hundred", c("wilder")), c("who") - c("wilder")]} /> },
    { at: c("brazil"), native: true, el: (t) => <BrazilDays t={t} b={[R("three", c("brazil"))]} /> },
    { at: wt("ninety-seven", c("brazil")), native: true, el: (t) => <Grid97 t={t} /> },
    { at: c("taiwan"), native: true, el: (t) => <Taiwan15 t={t} /> },
    { at: few, native: true, el: (t) => <Under1 t={t} /> },
    { at: c("optimism"), native: true, el: (t) => <Tenants t={t} b={[R("reliable", c("optimism")), R("tenant", c("optimism"))]} /> },
    { at: c("care"), native: true, el: (t) => <CareHook t={t} /> },
    { at: without, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
