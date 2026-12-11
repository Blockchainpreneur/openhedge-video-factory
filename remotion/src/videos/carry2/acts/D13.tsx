import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Offer } from "../story";
import { SRC } from "../data";
import { Lever } from "../figs/12";
import { MachineVec, Receipts, BuiltBroken, FollowNet, Fork2, LabBuild, XyzPlug, XyzNoCode, TwoPaths, Part2Mark } from "../figs/13";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["13_close"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
const N = SRC.now;
// 13_close — cues: recap d1 d2 d3 d4 follow two lab xyz desc bye
export const D13: Act = { id: "13_close", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  const CHECK = ["d1", "d2", "d3", "d4"].map((k) => c(k) + 0.35);
  const offer = (at: number, focus?: number, on = [0, 0, 0, 0]) => ({ at, native: true, el: (t: number) => <Offer t={t + at} on={on} check={CHECK} focus={focus} /> });
  const lng = wt("long", c("d1")), one = wt("one", c("d2")), rent = wt("rent", c("d3")), fol = wt("follow", c("follow") + 1), noth = wt("nothing", c("xyz"));
  return [
    offer(0),
    offer(c("d1"), 0),
    { at: lng, native: true, el: (t) => <MachineVec t={t} b={[wt("short", lng) - lng, wt("delta", lng) - lng, wt("collect", lng) - lng]} /> },
    offer(c("d2"), 1),
    { at: one, native: true, el: (t) => <Receipts t={t} b={[wt("eighty", one) - one, wt("drawdown", one) - one, wt("two", one) - one]} /> },
    offer(c("d3"), 2),
    { at: rent, native: true, el: (t) => <Lever t={t} L={[N.binanceBTC, N.binanceETH]} on={[0.05, 0.3, 0.55]} lab={["BTC", "ETH"]} logo="binance" verdict={wt("cash", rent) - rent} vtext="cash wins" /> },
    offer(c("d4"), 3, [0, 0, 0, c("d4")]),
    { at: c("follow"), native: true, el: (t) => <BuiltBroken t={t} b={[r("follow", "built"), r("follow", "broken"), r("follow", "measured")]} /> },
    { at: fol, native: true, el: (t) => <FollowNet t={t} b={[wt("quant", fol) - fol, wt("model", fol) - fol]} /> },
    { at: c("two"), native: true, el: (t) => <Fork2 t={t} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild t={t} b={[r("lab", "program"), r("lab", "yourself"), r("lab", "openhedge")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[r("xyz", "plug"), r("xyz", "set")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("desc"), native: true, el: (t) => <TwoPaths t={t} /> },
    { at: c("bye"), native: true, el: (t) => <Part2Mark t={t} b={[r("bye", "founder"), r("bye", "not"), r("bye", "see")]} /> },
  ];
} };
