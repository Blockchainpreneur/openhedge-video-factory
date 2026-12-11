import React from "react";
import { Act } from "./index";
import { Roadmap } from "../story";
import { Rose, PairClouds, YieldCurve, YearSpiral, MinuteWord, TickLattice, MovesToWords, FatTails, PolarDay, Raster, BookYears } from "../figs/A02";
// 03_language — cues: step markets eq com fx bonds years tick move ticks up down flat vocab range day total short human
// Word times (cues.json words): Nasdaq 4.04 · S&P 4.81 · Dow 6.30 · Russell 7.01 · euro 9.42 · ten-year 10.97 · thirty-year 11.82
// twenty-six 16.50 · word 18.80 · silence 33.67 · ninety 38.31
export const A03: Act = { id: "03_language", build: (c) => { const n = (at: number) => ({ native: true as const, at }); const d = (a: string, b: string) => c(b) - c(a);
  const r0 = Math.max(c("markets"), 2.2);
  return [
    { ...n(0), el: (t: number) => <Roadmap t={t} step={2} /> },
    { ...n(r0), el: (t: number) => <Rose t={t} on={[4.04, 4.81, 6.30, 7.01].map((x) => x - r0)} /> },
    { ...n(c("com")), el: (t: number) => <PairClouds t={t} b={9.42 - c("com")} /> },
    { ...n(c("bonds")), el: (t: number) => <YieldCurve t={t} b={[10.97 - c("bonds"), 11.82 - c("bonds")]} /> },
    { ...n(c("years")), el: (t: number) => <YearSpiral t={t} b={[16.5 - c("years") - 0.1, 2.3]} /> },
    { ...n(c("tick")), el: (t: number) => <MinuteWord t={t} b={[18.8 - c("tick"), d("tick", "move")]} /> },
    { ...n(c("ticks")), el: (t: number) => <TickLattice t={t} /> },
    { ...n(c("up")), el: (t: number) => <MovesToWords t={t} b={[0, d("up", "down"), d("up", "flat")]} /> },
    { ...n(c("vocab")), el: (t: number) => <FatTails t={t} b={33.67 - c("vocab")} /> },
    { ...n(c("day")), el: (t: number) => <PolarDay t={t} b={38.31 - c("day")} /> },
    { ...n(c("total")), el: (t: number) => <Raster t={t} /> },
    { ...n(c("short")), el: (t: number) => <BookYears t={t} b={d("short", "human")} /> },
  ]; } };
