import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { CHAPTERS } from "../data";
import { Pandemic, Cliff13, BillFlip, Seismo, HoldSprings, Caliper, GapHist, GapPolar, Blink, Rally, YearCoin, NoForecast, NoPattern, JustRent } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_crash"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 05_crash — cues: step pandemic mar13 flip shortspay worst hold measured within gap blink rally y2020 nof nop rent
export const D05: Act = { id: "05_crash", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const within = wt("within", c("within"));
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={2} /> },
    { at: c("pandemic"), native: true, el: (t) => <Pandemic t={t} b={R("world", "pandemic")} /> },
    { at: c("mar13"), native: true, el: (t) => <Cliff13 t={t} b={[R("bitcoin", "mar13"), R("collapses", "mar13")]} /> },
    { at: c("flip"), native: true, el: (t) => <BillFlip t={t} b={[R("flips", "flip"), R("shorts", "shortspay", "flip")]} /> },
    { at: c("worst"), native: true, el: (t) => <Seismo t={t} b={[R("eight", "worst"), R("worst", "worst")]} /> },
    { at: c("hold"), native: true, el: (t) => <HoldSprings t={t} b={R("hold", "hold")} /> },
    { at: c("measured"), native: true, el: (t) => <Caliper t={t} b={R("perpetual", "within", "measured")} /> },
    { at: within, native: true, el: (t) => <GapHist t={t} b={[wt("zero", within) - within, wt("ninety-eight", within) - within]} /> },
    { at: c("gap"), native: true, el: (t) => <GapPolar t={t} b={R("one", "gap")} /> },
    { at: c("blink"), native: true, el: (t) => <Blink t={t} b={[R("coins", "blink"), R("short", "blink"), R("blinked", "blink")]} /> },
    { at: c("rally"), native: true, el: (t) => <Rally t={t} b={[R("rally", "rally"), R("leverage", "rally")]} /> },
    { at: c("y2020"), native: true, el: (t) => <YearCoin t={t} year="2020" from={CHAPTERS[1].bal} to={CHAPTERS[2].bal} p={17.5} b={[R("seventeen", "y2020"), R("percent", "y2020")]} /> },
    { at: c("nof"), native: true, el: (t) => <NoForecast t={t} /> },
    { at: c("nop"), native: true, el: (t) => <NoPattern t={t} /> },
    { at: c("rent"), native: true, el: (t) => <JustRent t={t} /> },
  ];
} };
