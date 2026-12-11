import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { TICKS, wordOf, MKTS, PNL } from "../data";
import { SpiralGrid, NoiseCone, Galton, TXT, HW, HH } from "../../gpt2/hooks";
import { LabReal, TopPct, Threshold, OneContract, EightMkts, TickLadder } from "../../gpt2/figs/A11";
import { LossGap, Paradox } from "../figs/01";
import { ordered, mkWt7d as mkWt, Under50, PoliteCoin, Costs52, Toll3, Total53, GiantBack, PredictScale } from "../figs/10";
import { NEG } from "../../../style/tokens";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_money"].words;
const wt = mkWt(WORDS, "10_money");
const hp = { ticks: TICKS, wordOf };
// 10_money — cues: q5 locked top1 thr one hold eight slip comm | trades half before six manners | costs c52 three vs6 total | giant worst predict more less l37 fifteen why whyq
// hard hits: c52 total l37 whyq
export const P10: Act = { id: "10_money", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const most = wt("most", c("locked")), onePct = wt("one", c("top1"));
  const out = wt("one", c("slip") + 0.5), dollar = wt("dollar", c("comm"));
  return ordered("10_money", [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={5} /> },
    { at: c("locked"), native: true, el: (t) => <LabReal t={t} b={[R("took", "locked")]} /> },
    // sped ×2: the 99th-percentile cut lands on "one percent"
    { at: most, native: true, el: (t) => <TopPct t={t * 2} b={[(onePct + 0.2 - most) * 2]} /> },
    { at: c("thr"), native: true, el: (t) => <Threshold t={t} /> },
    { at: c("one"), native: true, el: (t) => <OneContract t={t} b={[R("hold", "one", "one")]} /> },
    { at: c("eight"), native: true, el: (t) => <EightMkts t={t} /> },
    { at: c("slip"), native: true, el: (t) => <TickLadder t={t} b={[out - c("slip"), dollar - c("slip")]} /> },
    // ×1.4: the counter reaches 17,096 on "ninety-six trades" and holds >1 s
    { at: c("trades"), el: (t) => <SpiralGrid t={t * 1.4} beats={[99]} mkts={MKTS} {...hp} /> },
    { at: c("half"), native: true, el: (t) => <Under50 t={t} b={[R("fewer", "half"), R("won", "half")]} /> },
    { at: c("before"), el: (t) => <>
      <NoiseCone t={t * 1.25} gross={PNL.gross} {...hp} />
      <svg width={HW} height={HH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g opacity={Math.min(1, Math.max(0, (t - (R("nine", "before") - 0.1)) / 0.3))}><TXT x={120} y={96} s="−$979" c={NEG} size={78} a="start" w={300} /><TXT x={124} y={130} s="before costs" a="start" size={22} /></g>
      </svg></> },
    // the board keeps falling (t + 1.5) and "−$0.06 · the model" is already up when "six cents" is said
    { at: c("six"), dx: 110, k: 1.1, el: (t) => <Galton t={t + 1.5} beats={[1.55]} {...hp} /> },
    { at: c("manners"), native: true, el: (t) => <PoliteCoin t={t} b={[R("manners", "manners")]} /> },
    { at: c("costs"), native: true, el: (t) => <Costs52 t={t} b={[c("c52") - c("costs"), R("forty", "c52", "costs")]} /> },
    { at: c("three"), native: true, el: (t) => <Toll3 t={t} b={[c("vs6") - c("three"), R("minus", "vs6", "three")]} /> },
    { at: c("total"), native: true, el: (t) => <Total53 t={t} b={[R("minus", "total")]} /> },
    { at: c("giant"), native: true, el: (t) => <GiantBack t={t} b={[c("worst") - c("giant")]} /> },
    { at: c("predict"), native: true, el: (t) => <PredictScale t={t} b={[c("more") - c("predict"), c("less") - c("predict")]} /> },
    { at: c("l37"), native: true, el: (t) => <LossGap t={t} bGap={c("fifteen") - c("l37")} bLess={R("less", "fifteen", "l37")} /> },
    { at: c("why"), native: true, el: (t) => <Paradox t={t} bLoss={R("lost", "why")} bQ={c("whyq") - c("why")} /> },
  ]);
} };
