import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { LogoAt } from "../../gpt2/media";
import { EquityLog, Cagr, Underwater, YearRose, YearBars, Staircase, EightFTX, SignTree, ShapeTangents } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_result"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 07_result — cues: step dollar cagr dd btc yby y19..y26 every ftx rare shape steep flat rule
export const C07: Act = { id: "07_result", build: (c) => {
  const b = (from: string, ...to: string[]) => to.map((x) => c(x) - c(from));
  const [btc] = b("dd", "btc");
  const [y19, y20] = b("yby", "y19", "y20");
  const [y22, y23] = b("y21", "y22", "y23");
  const [y25, y26] = b("y24", "y25", "y26");
  const ftx = c("ftx") - c("every"), bBtc = wt("bitcoin", c("ftx")) - c("every"), bLost = wt("sixty-four", c("ftx")) - c("every"), bBust = wt("ftx", c("ftx")) - c("every");
  const [steep, flat, rule] = b("shape", "steep", "flat", "rule");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
    { at: c("dollar"), native: true, el: (t) => <EquityLog t={t} /> },
    { at: c("cagr"), native: true, el: (t) => <Cagr t={t} fee={wt("after", c("cagr")) - c("cagr")} /> },
    { at: c("dd"), native: true, el: (t) => <><Underwater t={t} btc={btc} lab={wt("minus", c("dd")) - c("dd")} lab2={wt("seventy-seven", c("btc")) - c("dd")} /><LogoAt slug="bitcoin" t={t} at={btc} x={1260} y={745} h={80} /></> },
    { at: c("yby"), native: true, el: (t) => <YearRose t={t} lands={[y19, y20]} /> },
    { at: c("y21"), native: true, el: (t) => <YearBars t={t} pre={2} lands={[[2, 0.1, 1.3], [3, y22, 1.1], [4, y23, 1.1]]} /> },
    { at: c("y24"), native: true, el: (t) => <Staircase t={t} lands={[0, y25, y26]} /> },
    { at: c("every"), native: true, el: (t) => <><EightFTX t={t} ftx={ftx} btc={bBtc} lost={bLost} bust={bBust} /><LogoAt slug="bitcoin" t={t} at={bBtc} x={250} y={560} h={64} /><LogoAt slug="ftx" t={t} at={bBust} x={1530} y={300} h={56} /></> },
    { at: c("rare"), native: true, el: (t) => <SignTree t={t} /> },
    { at: c("shape"), native: true, el: (t) => <ShapeTangents t={t} steep={steep} flat={flat} rule={rule} /> },
  ];
} };
