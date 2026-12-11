import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { mkWt, ETFWrap, FundsBuy, CMEShort, TwoBuildings, Rival, TBillSpiral, ZeroFloor, TideRise, AboveWater } from "../figs/08";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["08_wallst"].words);
// 08_wallst — cues: step etf blackrock cme gap building rival nothing tbills zero t23 t24 beat closing
export const D08: Act = { id: "08_wallst", build: (c) => {
  const r = (n: string) => c(n);
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={5} /> },
    { at: r("etf"), native: true, el: (t) => <ETFWrap t={t} b={[wt("bitcoin", r("etf")) - r("etf"), wt("etfs", r("etf")) - r("etf"), wt("launch", r("etf")) - r("etf")]} /> },
    { at: r("blackrock"), native: true, el: (t) => <FundsBuy t={t} b={[wt("blackrock", r("blackrock")) - r("blackrock")]} /> },
    { at: r("cme"), native: true, el: (t) => <CMEShort t={t} b={[r("gap") - r("cme"), wt("between", r("gap")) - r("cme")]} /> },
    { at: r("building"), native: true, el: (t) => <TwoBuildings t={t} b={[wt("dollar", r("building")) - r("building"), wt("nicer", r("building")) - r("building")]} /> },
    { at: r("rival"), native: true, el: (t) => <Rival t={t} b={[wt("rival", r("rival")) - r("rival"), r("nothing") - r("rival")]} /> },
    { at: r("tbills"), native: true, el: (t) => <TBillSpiral t={t} b={[wt("treasury", r("tbills")) - r("tbills"), wt("interest", r("tbills")) - r("tbills")]} /> },
    { at: r("zero"), native: true, el: (t) => <ZeroFloor t={t} b={[wt("twenty-one", r("zero")) - r("zero"), wt("zero", r("zero") + 1) - r("zero")]} /> },
    { at: r("t23"), native: true, el: (t) => <TideRise t={t} b={[wt("five", r("t23")) - r("t23"), wt("five", r("t24")) - r("t23")]} /> },
    { at: r("beat"), native: true, el: (t) => <AboveWater t={t} b={[wt("six", r("beat")) - r("beat"), wt("nine", r("beat")) - r("beat"), r("closing") - r("beat")]} /> },
  ];
} };
