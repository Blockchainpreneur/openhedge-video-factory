import React from "react";
import { Act } from "./index";
import { ZipfACF, LetterRose, LotkaVolterra, Predictors97, DecaySpaghetti, ScalingHope, TooBig, GPUCube, RiskConstraint, TSFMFail, wordT } from "../figs/A12";
import { Funds, Homework } from "../figs/A07";
import { DuoHero, NextMinute, PipelineOH, ConvexRules, ReadNotRepeat, OHMark } from "../figs/V6_A12";
import { LogoAt } from "../media";
const w = wordT("12_why");
// 12_why (v6) — cues: why lose grammar pattern traded erased mclean study oos pub big limit xtx bw humans tsfm instead homework agent funds filter asym rules paid readit
export const A12: Act = { id: "12_why", build: (c) => { const d = (a: string, b: string) => c(b) - c(a); const pont = w("pontiff", c("study")); return [
  { at: 0, native: true, el: (t) => <ZipfACF t={t} bL={c("lose") + 0.15} /> },
  { at: c("grammar"), native: true, el: (t) => <LetterRose t={t} bE={0.35} bC={w("doesn", c("grammar")) - c("grammar")} /> },
  { at: c("pattern"), native: true, el: (t) => <LotkaVolterra t={t} bT={d("pattern", "traded")} bE={d("pattern", "erased")} /> },
  { at: c("mclean"), native: true, el: (t) => <DuoHero t={t} /> },
  { at: pont, native: true, el: (t) => <Predictors97 t={t} bS={0.2} bN={w("ninety-seven", pont) - pont} /> },
  { at: c("oos"), native: true, el: (t) => <DecaySpaghetti t={t} b26={w("twenty-six", c("oos")) - c("oos")} bP={d("oos", "pub")} b58={w("fifty-eight", c("pub")) - c("oos")} /> },
  { at: c("big"), native: true, el: (t) => <ScalingHope t={t} bD={0.5} bB={w("bigger", c("big")) - c("big")} /> },
  { at: c("limit"), native: true, el: (t) => <TooBig t={t} bY={w("seven", c("limit")) - c("limit")} bR={w("ten", c("limit")) - c("limit")} /> },
  { at: c("xtx"), native: true, el: (t) => <><GPUCube t={t} bN={w("gpus", c("xtx")) - c("xtx")} /><LogoAt slug="xtx-markets" t={t} at={0.1} x={1330} y={200} h={60} /></> },
  { at: c("bw"), native: true, el: (t) => <><RiskConstraint t={t} bB={w("two", c("bw")) - c("bw")} bY={w("twenty", c("bw")) - c("bw")} bH={d("bw", "humans")} /><LogoAt slug="bridgewater-associates" t={t} at={0.1} x={330} y={160} h={56} /></> },
  { at: c("tsfm"), native: true, el: (t) => <TSFMFail t={t} bR={w("review", c("tsfm")) - c("tsfm")} bO={w("off-the-shelf", c("tsfm")) - c("tsfm")} bF={w("foundation", c("tsfm")) - c("tsfm")} bP={w("poorly", c("tsfm")) - c("tsfm")} /> },
  { at: c("instead"), native: true, el: (t) => <NextMinute t={t} b={[w("next", c("instead")) - c("instead")]} /> },
  { at: c("homework"), native: true, el: (t) => <Homework t={t} b={[2.2]} /> },
  { at: c("agent"), native: true, el: (t) => <PipelineOH t={t} b={[1.0, w("openhedge", c("agent")) - c("agent")]} /> },
  { at: c("funds"), native: true, el: (t) => <><Funds t={t} b={[d("funds", "filter")]} /><OHMark t={t} x={960} y={90} h={44} /></> },
  { at: c("asym"), native: true, el: (t) => <ConvexRules t={t} b={[d("asym", "rules")]} /> },
  { at: c("paid"), native: true, el: (t) => <ReadNotRepeat t={t} b={[d("paid", "readit")]} /> },
]; } };
