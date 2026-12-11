import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { SRC } from "../data";
import { CoinSide, Legs, Mirror, Transfer, Phasor, FanCollapse, BillTape, Landlord, LightCone, TaiJi, Flatten, Coin75, Margin3, Dial, Spiral314, FeeTolls, FeeCells, IdleZero, Pay15107 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_trade"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 04_trade — cues: collect simple buy short up down pm delta stop left landlord rules half nothing c75 c25 band r314 fees f1 f2 f3 idle pays
export const D04: Act = { id: "04_trade", build: (c) => {
  const upC = wt("the", c("up") + 1.5), dnC = wt("the", c("down") + 1.5), bill = wt("bill", c("left"));
  return [
    { at: 0, native: true, el: (t) => <CoinSide t={t} b={[wt("collects", 0)]} /> },
    { at: c("simple"), native: true, el: (t) => <Legs t={t} b={[wt("buy", c("buy")) - c("simple"), wt("short", c("short")) - c("simple"), wt("perpetual", c("short")) - c("simple")]} /> },
    { at: c("up"), native: true, el: (t) => <Mirror t={t} pct={SRC.up} /> },
    { at: upC, native: true, el: (t) => <Transfer t={t} n={SRC.upPnl / 100} b={[wt("short", upC) - upC]} /> },
    { at: c("down"), native: true, el: (t) => <Mirror t={t} pct={-SRC.crash} /> },
    { at: dnC, native: true, el: (t) => <Transfer t={t} n={-SRC.crashPnl / 100} b={[wt("short", dnC) - dnC]} /> },
    { at: c("pm"), native: true, el: (t) => <Phasor t={t} b={[wt("minus", c("pm")) - c("pm"), c("delta") - c("pm")]} /> },
    { at: c("stop"), native: true, el: (t) => <FanCollapse t={t} b={[wt("stops", c("stop")) - c("stop")]} /> },
    { at: bill, native: true, el: (t) => <BillTape t={t} /> },
    { at: c("landlord"), native: true, el: (t) => <Landlord t={t} b={[wt("tenants", c("landlord")) - c("landlord"), wt("landlord", c("landlord") + 1) - c("landlord")]} /> },
    { at: c("rules"), native: true, el: (t) => <LightCone t={t} b={[wt("fixed", c("rules")) - c("rules"), wt("result", c("rules")) - c("rules")]} /> },
    { at: c("half"), native: true, el: (t) => <TaiJi t={t} b={[wt("ethereum", c("half")) - c("half")]} /> },
    { at: c("nothing"), native: true, el: (t) => <Flatten t={t} b={[wt("nothing", c("nothing")) - c("nothing"), wt("overfit", c("nothing")) - c("nothing")]} /> },
    { at: c("c75"), native: true, el: (t) => <Coin75 t={t} b={[wt("coins", c("c75")) - c("c75")]} /> },
    { at: c("c25"), native: true, el: (t) => <Margin3 t={t} b={[wt("short", c("c25")) - c("c25"), wt("three", c("c25")) - c("c25")]} /> },
    { at: c("band"), native: true, el: (t) => <Dial t={t} b={[wt("five", c("band")) - c("band"), wt("reset", c("band")) - c("band")]} /> },
    { at: c("r314"), native: true, el: (t) => <Spiral314 t={t} /> },
    { at: c("fees"), native: true, el: (t) => <FeeTolls t={t} /> },
    { at: c("f1"), native: true, el: (t) => <FeeCells t={t} b={[c("f2") - c("f1"), c("f3") - c("f1")]} /> },
    { at: c("idle"), native: true, el: (t) => <IdleZero t={t} b={[wt("spare", c("idle")) - c("idle")]} /> },
    { at: c("pays"), native: true, el: (t) => <Pay15107 t={t} b={[wt("every", c("pays")) - c("pays")]} /> },
  ];
} };
