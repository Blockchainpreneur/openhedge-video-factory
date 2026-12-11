import React from "react";
import { Act } from "./index";
import { TICKS, wordOf, PNL, MKTS } from "../data";
import { SpiralGrid, NoiseCone, Galton, Slope, Total } from "../hooks";
import { TopPct, Threshold, OneContract, LargeLoss, FewerCalls, Doubt } from "../figs/A11";
import { EightRound, LeverV6, RuleTwo } from "../figs/V6_A11";
import { Roadmap } from "../story";
const hp = { ticks: TICKS, wordOf };
// 11_trade (v6) — cues: step top pct thr one hold eight slip out comm | trades half gross six coin | costs fifty per needs total | large l37 fewer less doubt rule rule2 rule2b
export const A11: Act = { id: "11_trade", build: (c) => { const d = (a: string, b: string) => c(b) - c(a); return [
  { at: 0, native: true, el: (t) => <Roadmap t={t} step={6} /> },
  { at: c("top"), native: true, el: (t) => <TopPct t={t} b={[d("top", "pct")]} /> },
  { at: c("thr"), native: true, el: (t) => <Threshold t={t} /> },
  { at: c("one"), native: true, el: (t) => <OneContract t={t} b={[d("one", "hold")]} /> },
  { at: c("eight"), native: true, el: (t) => <EightRound t={t} b={[d("eight", "slip"), d("eight", "out"), d("eight", "comm")]} /> },
  { at: c("trades") - 0.15, el: (t) => <SpiralGrid t={t} beats={[d("trades", "half") + 0.15]} mkts={MKTS} {...hp} /> },
  { at: c("gross"), el: (t) => <NoiseCone t={t} gross={PNL.gross} {...hp} /> },
  { at: c("six"), dx: 110, k: 1.1, el: (t) => <Galton t={t} beats={[d("six", "coin")]} {...hp} /> },
  { at: c("costs"), el: (t) => <Slope t={t} net={PNL.net} gross={PNL.gross} beats={[d("costs", "fifty")]} {...hp} /> },
  { at: c("per"), native: true, el: (t) => <LeverV6 t={t} b={[d("per", "needs")]} /> },
  { at: c("total"), dy: -20, el: (t) => <Total t={t} {...hp} /> },
  { at: c("large"), native: true, el: (t) => <LargeLoss t={t} b={[d("large", "l37")]} /> },
  { at: c("fewer"), native: true, el: (t) => <FewerCalls t={t} b={[0.35, d("fewer", "less")]} /> },
  { at: c("doubt"), native: true, el: (t) => <Doubt t={t} /> },
  { at: c("rule"), native: true, el: (t) => <RuleTwo t={t} b={[d("rule", "rule2"), d("rule", "rule2b")]} /> },
]; } };
